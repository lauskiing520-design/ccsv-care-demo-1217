'use strict';
window.HKReader=(()=>{
const $=id=>document.getElementById(id)
let status='正在準備離線套件（約 9 MB）',ready=false,installing,pack
const inform=txt=>{status=txt;document.querySelectorAll('[data-ocr-status]').forEach(el=>el.textContent=txt)}
async function install(){
 if(installing)return installing
 installing=(async()=>{
 try{
 const reg=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'})
 const active=await navigator.serviceWorker.ready
 const channel=new MessageChannel()
 const saved=new Promise(res=>{channel.port1.onmessage=e=>res(e.data);setTimeout(()=>res(false),8000)})
 active.active.postMessage('check',[channel.port2])
 ready=await saved;channel.port1.close()
 if(!ready)await reg.update()
 }catch{ready=false}
 inform(ready?'離線辨識已就緒':'未能確認離線快取，請保持連線')
 })()
 return installing
}
install()
setTimeout(()=>{if(!ready)inform('離線套件尚未就緒，請保持連線')},30000)
async function files(){
 if(!pack)pack=Promise.all(['worker.min.js','tesseract-core-lstm.wasm.js','eng.bin','chi_tra.bin'].map(async n=>{
 const res=await fetch('./ocr/'+n,{credentials:'omit',referrerPolicy:'no-referrer'})
 if(!res.ok)throw Error('asset')
 return res.blob()
 })).catch(e=>{pack=null;throw e})
 return pack
}
function limit(p,ms){
 let timer
 return Promise.race([p,new Promise((_,reject)=>timer=setTimeout(()=>reject(Error('timeout')),ms))]).finally(()=>clearTimeout(timer))
}
// The OCR worker receives only in-memory code and model blobs. Its loader
// can read exactly two local model URLs and never needs a remote endpoint.
async function engine(assets,session){
 const [worker,core,eng,chi]=assets
 const obj=b=>{const u=URL.createObjectURL(b);session.urls.push(u);return u}
 const langs={eng:obj(eng),chi_tra:obj(chi)}
 const guard='const models='+JSON.stringify(langs)+';const readLocal=self.fetch.bind(self);self.fetch=path=>{if(String(path).startsWith("data:application/octet-stream;base64,"))return Promise.resolve(new Response(Uint8Array.from(atob(path.split(",")[1]),c=>c.charCodeAt(0))));const m=String(path).match(/\\/(eng|chi_tra)\\.traineddata\\.gz$/);if(!m)throw Error("Local models only "+String(path).slice(0,89));return readLocal(models[m[1]])};self.XMLHttpRequest=undefined;self.WebSocket=undefined;\n'
 const url=obj(new Blob([guard,core,'\n;',worker],{type:'text/javascript'}))
 const w=await Tesseract.createWorker('eng+chi_tra',1,{workerBlobURL:false,workerPath:url,corePath:'./ocr/',langPath:'./ocr/',cacheMethod:'none',errorHandler:()=>{}})
 if(session.closed){await w.terminate();throw Error('closed')}
 session.worker=w
 return w
}
const fields=['name','eng','dob','sex','id']
const labels=['中文姓名','英文姓名','出生日期','性別','身份證號碼']
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function dateValue(raw){
 const d=raw.replace(/[Oo]/g,'0').replace(/[Il]/g,'1').replace(/\D/g,'')
 if(d.length!==8)return ''
 const v=d.slice(4)+'-'+d.slice(2,4)+'-'+d.slice(0,2)
 const dt=new Date(v+'T00:00:00Z')
 return !isNaN(dt)&&dt.getUTCFullYear()>=1900&&dt<=new Date()&&dt.toISOString().startsWith(v)?v:''
}
function idValue(raw){
 let t=raw.toUpperCase().replace(/[^A-Z0-9]/g,'')
 // Numeric-looking initial glyphs can occur in the OCR-B typeface.
 if(t.length===8)t=t.replace(/^[012568]/,c=>({'0':'O','1':'I','2':'Z','5':'S','6':'G','8':'B'})[c])
 const m=t.match(/^([A-Z]{1,2})([0-9OILSB]{6})([0-9AOILSB])$/)
 if(!m)return ''
 const nums=x=>x.replace(/[OILSB]/g,c=>({O:'0',I:'1',L:'1',S:'5',B:'8'})[c])
 return m[1]+nums(m[2])+'('+nums(m[3])+')'
}
function validId(raw){
 const m=raw.trim().toUpperCase().match(/^([A-Z]{1,2})(\d{6})\(?(\d|A)\)?$/)
 if(!m)return false
 const digits=[...m[1].padStart(2,' ')].map(x=>x===' '?36:x.charCodeAt(0)-55).concat([...m[2]].map(Number),m[3]==='A'?10:+m[3])
 return digits.reduce((a,n,i)=>a+n*(9-i),0)%11===0
}
function english(raw){
 const val=raw.replace(/[^A-Za-z ,'-]/g,' ').trim().replace(/\s+,/g,',').replace(/[, ]+/g,' ').toUpperCase()
 return val.replace(/[^A-Z]/g,'').length>2&&!/IDENTITY|PERMANENT|SAMPLE|HONG KONG/.test(val)?val:''
}
// Normalised card coordinates. Limit each read to its text band.
const boxes={name:[.052,.184,.43,.267],eng:[.051,.267,.90,.361],dob:[.38,.552,.63,.64],sex:[.673,.559,.715,.634],id:[.64,.84,.965,.935]}
function band(card,key,mode=0){
 const [x,y,r,b]=boxes[key]
 const w=Math.round(card.width*(r-x)),h=Math.round(card.height*(b-y))
 const tmp=canvas(w,h),g=tmp.getContext('2d',{willReadFrequently:true})
 g.drawImage(card,Math.round(x*card.width),Math.round(y*card.height),w,h,0,0,w,h)
 const input=g.getImageData(0,0,w,h),data=input.data,gray=new Uint8Array(w*h),sat=new Uint32Array((w+1)*(h+1))
 const stride=w+1
 for(let j=0;j<h;j++){
 let s=0
 for(let i=0;i<w;i++){
 const k=j*w+i,d=4*k
 gray[k]=(data[d]+2*data[d+1]+data[d+2])>>2
 s+=gray[k];sat[(j+1)*stride+i+1]=sat[j*stride+i+1]+s
 }}
 const row=new Uint32Array(h),col=new Uint32Array(w)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
 const k=j*w+i,d=k*4
 const a=Math.max(0,i-24),c=Math.min(w,i+25),u=Math.max(0,j-23),v=Math.min(h,j+24)
 const mean=(sat[v*stride+c]-sat[u*stride+c]-sat[v*stride+a]+sat[u*stride+a])/((c-a)*(v-u))
 const diff=(mean-gray[k])*200/Math.max(mean,65)
 const out=Math.max(0,Math.min(255,255-((diff-(mode?17:28))*(mode?4:6))))
 data[d]=data[d+1]=data[d+2]=out
 if(out<145){row[j]++;col[i]++}
 }
 g.putImageData(input,0,0)
 let left=0,right=w-1,top=0,bottom=h-1
 const threshold=key==='sex'?1:4
 while(top<bottom&&row[top]<threshold)top++
 while(bottom>top&&row[bottom]<threshold)bottom--
 while(left<right&&col[left]<3)left++
 while(right>left&&col[right]<3)right--
 if(bottom-top<12||right-left<6){top=0;bottom=h-1;left=0;right=w-1}
 const cw=right-left+1,ch=bottom-top+1,scale=Math.min(2,54/ch)
 const out=canvas(Math.ceil(cw*scale)+34,Math.ceil(ch*scale)+32),ctx=out.getContext('2d')
 ctx.fillStyle='#fff';ctx.fillRect(0,0,out.width,out.height)
 ctx.drawImage(tmp,left,top,cw,ch,17,16,cw*scale,ch*scale)
 tmp.width=0
 return out
}
async function read(w,card,update,spouse){
 const vals={variants:[]},checks={id:idValue,dob:dateValue,eng:english,name:t=>t.replace(/[^\u3400-\u9fff]/g,'').slice(0,8),sex:t=>({M:'男',F:'女'})[t.trim().toUpperCase()]||''}
 for(const key of ['id','dob','sex','eng','name']){
 if(spouse&&key==='sex')continue
 update('正在本機辨識'+labels[fields.indexOf(key)]+'…')
 if(key==="name")await w.reinitialize("chi_tra",1);else if(key==="id")await w.reinitialize("eng",1)
 const whitelist={id:'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789()',dob:'0123456789-/',sex:'MF',eng:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz, '-",name:''}
 await w.setParameters({tessedit_pageseg_mode:key==='sex'?'10':'7',tessedit_char_whitelist:whitelist[key],user_defined_dpi:'300'})
 let best=-1
 for(let i=0;i<(key==='name'?4:2);i++){
 const piece=band(card,key,i);
 if(i===1&&(key==='name'||key==='id'))await w.setParameters({tessedit_pageseg_mode:'13'})
 if(i>=2){
 await w.setParameters({tessedit_pageseg_mode:i===2?'6':'7'})
 const c=canvas(piece.width,Math.round(piece.height*.85))
 const g=c.getContext('2d')
 g.fillStyle='white';g.fillRect(0,0,c.width,c.height)
 g.drawImage(piece,0,0,piece.width*(i===2?.7:.82),c.height)
 piece.width=c.width;piece.height=c.height
 piece.getContext('2d').drawImage(c,0,0)
 }
 const {data}=await w.recognize(piece)
 piece.width=0
 const value=checks[key](data.text)
 if(key==='name'&&value.length>=2&&!vals.variants.includes(value))vals.variants.push(value)
 const score=data.confidence+(key==='name'&&i===1?12:0)
 if(value&&(key!=='name'||value.length>=2)&&(score>best||key==='id'&&validId(value))){vals[key]=value;best=score}
 if(key!=='name'&&value&&(key!=='id'||validId(value)))break
 }
 }
 return vals
}
let current=null
function start(apply,{spouse=false,applicantId=''}={}){
 if(current)return
 const session={urls:[],closed:false,worker:null}
 current=session
 let stream=null,picture=null,assets,dx=0,dy=0,scale=1,rotation=0,turn=0,request=0
 const dlg=document.createElement('dialog')
 dlg.id='hk-dialog';dlg.lang='zh-HK'
 const heading=spouse?'配偶身份證 · 本機辨識':'香港身份證 · 本機辨識'
 dlg.setAttribute('aria-label',heading)
 dlg.innerHTML='<header><strong>'+heading+'</strong><button id="hk-close">關閉</button></header><section></section>'
 document.body.append(dlg)
 const body=dlg.querySelector('section')
 const stop=()=>{request++;stream?.getTracks().forEach(t=>t.stop());stream=null}
 const release=()=>{stop();if(picture){picture.width=0;picture=null}body.querySelectorAll('canvas').forEach(c=>c.width=0)}
 const done=()=>{if(session.closed)return;session.closed=true;release();session.worker?.terminate();session.urls.forEach(u=>URL.revokeObjectURL(u));current=null;dlg.close();dlg.remove();document.removeEventListener('visibilitychange',hide)}
 const hide=()=>{if(document.hidden&&stream){stop();choices('相機已關閉，返回後可重新開啟。')}}
 document.addEventListener('visibilitychange',hide)
 session.done=done;$('hk-close').onclick=done;dlg.oncancel=e=>{e.preventDefault();done()};dlg.showModal()
 function msg(t){if(!session.closed&&$('hk-progress'))$('hk-progress').textContent=t}
 const busy=t=>{body.innerHTML='<p role="status" id="hk-progress"></p><progress></progress>';msg(t)}
 async function prepare(){
 busy('準備繁中及英文識別引擎…')
 try{
 await Promise.race([install(),new Promise(r=>setTimeout(r,8500))])
 if(session.closed)return
 assets=await limit(files(),60000)
 if(!session.closed)choices()
 }catch{if(!session.closed){pack=null;body.innerHTML='<p>無法讀取離線套件。請先連網重試，或關閉後手動填寫。</p><button id="retry">重試</button>';$('retry').onclick=prepare}}
 }
 function choices(warning=''){
 release()
 body.innerHTML=`<div class="hk-tip">${warning||'只限本人或獲授權的證件。請用新智能身份證正面，避開反光。'}</div>
 <p>相片只在本機記憶體處理，不會上傳。請核對後才填入，試完請清除本頁資料。</p>
 <button class="hk-main" id="hk-live">開啟後置相機</button>
 <label class="hk-file">選取相片<input type="file" accept="image/*" id="hk-photo"></label>
 <label class="hk-file alt">使用系統相機<input type="file" accept="image/*" capture="environment" id="hk-system"></label>
 <small>系統相機可能在裝置相簿保留原圖。建議優先用上方網頁相機。<br><span data-ocr-status>${status}</span></small>`
 $('hk-live').onclick=camera
 for(const el of body.querySelectorAll('input'))el.onchange=async e=>{
 const file=e.target.files[0]
 e.target.value=''
 if(!file)return
 const url=URL.createObjectURL(file)
 try{
 busy('正在本機讀取相片…')
 const img=new Image()
 img.src=url;await img.decode()
 if(!session.closed)snapshot(img,img.naturalWidth,img.naturalHeight,false)
 }catch{if(!session.closed)choices('未能讀取相片，請用 JPEG、PNG 或直接拍攝。')}
 finally{URL.revokeObjectURL(url)}
 }
 }
 async function camera(){
 const n=++request
 busy('請允許瀏覽器使用相機…')
 try{
 const cam=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:2560},height:{ideal:1600}},audio:false})
 if(session.closed||n!==request){cam.getTracks().forEach(t=>t.stop());return}
 stream=cam
 body.innerHTML='<p>把身份證橫放，四邊貼齊綠框，保持文字清晰。</p><div class="hk-frame"><video muted autoplay playsinline></video></div><button class="hk-main" id="hk-shot" disabled>拍攝正面</button><button id="hk-cancel">改用相片</button>'
 const v=body.querySelector('video')
 $('hk-cancel').onclick=()=>choices()
 v.muted=true;v.srcObject=cam;await v.play()
 if(session.closed||n!==request)return
 $('hk-shot').disabled=false
 $('hk-shot').onclick=()=>{try{snapshot(v,v.videoWidth,v.videoHeight,true)}catch{choices('影像未就緒，請重新拍攝。')}}
 }catch{if(!session.closed&&n===request)choices('相機無法啟動。可用系統相機或選取相片，亦可在 Safari／Chrome 允許相機後重試。')}
 }
 function snapshot(src,w,h,live){
 if(!w||!h)throw Error('empty')
 const k=Math.min(1,2800/Math.max(w,h))
 picture=canvas(w*k,h*k)
 picture.getContext('2d').drawImage(src,0,0,picture.width,picture.height)
 stop()
 turn=0;rotation=0;dx=dy=0;scale=live?1/.92:1
 adjust()
 }
 function paint(){
 const el=$('hk-view'),g=el.getContext('2d')
 const w=picture.width,h=picture.height,swap=turn%2
 const z=scale*Math.max(el.width/(swap?h:w),el.height/(swap?w:h))
 g.fillStyle='#d6e0dd';g.fillRect(0,0,el.width,el.height);g.save()
 g.translate(el.width/2+dx,el.height/2+dy)
 g.rotate((turn*90+rotation)*Math.PI/180);g.scale(z,z)
 g.drawImage(picture,-w/2,-h/2);g.restore()
 }
 function adjust(){
 body.innerHTML=`<p><b>拖動相片，讓卡面填滿框內。</b> 姓名、出生日期及右下角證號應落在虛線內。</p>
 <div class="hk-card"><canvas width="1600" height="1008" id="hk-view"></canvas>
 ${Object.values(boxes).map(([x,y,r,b])=>`<i style="left:${x*100}%;top:${y*100}%;width:${(r-x)*100}%;height:${(b-y)*100}%"></i>`).join('')}</div>
 <label>縮放<input type="range" min=".65" max="4" step=".005" value="${scale}" id="hk-scale"></label>
 <label>微調角度<input type="range" min="-15" max="15" step=".1" value="${rotation}" id="hk-angle"></label>
 <div class="hk-row"><button id="hk-rotate">旋轉 90°</button><button id="hk-back">重拍／換相</button></div>
 <button class="hk-main" id="hk-read">開始本機辨識</button>`
 const view=$('hk-view')
 let origin
 view.onpointerdown=e=>{view.setPointerCapture(e.pointerId);origin=[e.clientX,e.clientY,dx,dy]}
 view.onpointermove=e=>{if(!origin||!view.hasPointerCapture(e.pointerId))return;dx=origin[2]+(e.clientX-origin[0])*view.width/view.clientWidth;dy=origin[3]+(e.clientY-origin[1])*view.height/view.clientHeight;paint()}
 $('hk-scale').oninput=e=>{scale=+e.target.value;paint()}
 $('hk-angle').oninput=e=>{rotation=+e.target.value;paint()}
 $('hk-rotate').onclick=()=>{turn++;scale=1;dx=dy=rotation=0;adjust()}
 $('hk-back').onclick=()=>choices()
 $('hk-read').onclick=async()=>{
 const card=canvas(1600,1008);card.getContext('2d').drawImage(view,0,0)
 busy('啟動本機識別引擎…')
 try{
 const w=session.worker||await limit(engine(assets,session),42000)
 const vals=await limit(read(w,card,msg,spouse),55000)
 if(!session.closed)review(vals)
 }catch{if(!session.closed){session.worker?.terminate();session.worker=null;choices('此裝置未能完成辨識。請關閉其他分頁後重試，或改為手填。')}}
 finally{card.width=0}
 }
 paint()
 }
 function review(vals){
 const keys=spouse?['name','dob','id']:fields
 const titles=spouse?['配偶姓名','出生日期','身份證號碼']:labels
 if(spouse){
  vals.name=vals.name||vals.eng||''
  vals.variants=[...new Set([vals.name,...vals.variants,vals.eng].filter(Boolean))]
 }
 const count=keys.filter(k=>vals[k]).length
 body.innerHTML=`<div class="hk-tip">${count?'讀到 '+count+' 項候選資料，請逐項核對。':'未讀到清晰資料，請調整卡面或重拍。'} 未讀到的欄位會留空。</div>
 <canvas width="960" height="605" id="hk-view"></canvas>
 <div class="hk-fields">${keys.map((key,i)=>`<label>${titles[i]}${key==='sex'?'<select id="hk-sex"><option value="">未辨識</option><option>男</option><option>女</option></select>':`<input autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" type="${key==='dob'?'date':'text'}" id="hk-${key}" placeholder="未辨識">`}</label>`).join('')}</div>
 <div id="hk-candidates"></div><small id="hk-hint"></small>
 <div class="hk-row"><button id="hk-adjust">重新對齊</button><button id="hk-new">重拍</button></div>
 <label class="hk-check"><input type="checkbox" id="hk-ok">${spouse?'已核對，僅替換配偶姓名、出生日期及身份證號碼':'已核對，填入空白登記並替換身份欄位'}</label>
 <button id="hk-use" class="hk-main" disabled>${spouse?'確認填入配偶資料':'確認填入登記表'}</button>`
 paint()
 for(const key of keys)$('hk-'+key).value=vals[key]||''
 if(vals.variants.length>1){
 const list=$('hk-candidates')
 list.textContent=spouse?'選擇配偶姓名，或在上方更正。':'姓名讀法不一致，請選擇或手動更正。'
 for(const variant of vals.variants){
 const button=document.createElement('button')
 button.textContent=variant;button.type='button'
 button.style.cssText='width:auto;display:inline-flex;margin:4px;font-size:15px;min-height:44px'
 button.onclick=()=>{$('hk-name').value=variant;$('hk-ok').checked=false;check()}
 list.appendChild(button)
 }
 }
 const check=()=>{
 const value=$('hk-id').value.trim()
 const duplicate=spouse&&value&&idValue(value)&&idValue(value)===idValue(applicantId)
 $('hk-hint').textContent=duplicate?'這是長者本人的證號，請核對配偶身份證。':value&&!validId(value)?'證號格式或校驗碼不符，請對照原證更正，或留空手填。':'此版不會查驗證件真偽。'
 $('hk-use').disabled=!$('hk-ok').checked||!!duplicate||!keys.some(k=>$('hk-'+k).value.trim())||!!(value&&!validId(value))
 }
 body.oninput=e=>{if($('hk-use')){if(e.target.id!=='hk-ok')$('hk-ok').checked=false;check()}}
 check()
 $('hk-adjust').onclick=adjust;$('hk-new').onclick=()=>choices()
 $('hk-use').onclick=()=>{
 if($('hk-use').disabled)return
 const v=Object.fromEntries(keys.map(k=>[k,$('hk-'+k).value.trim()]))
 v.id=idValue(v.id)
 done();apply(v)
 }
 }
 prepare()
}
window.addEventListener('pagehide',()=>{current?.done()})
return {start,get status(){return status}}
})()

