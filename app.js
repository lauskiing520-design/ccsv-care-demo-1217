(()=>{
const root=document.getElementById('elder-flow'), $=x=>root.querySelector(x), ui=$('.ef-ui'),dev=$('.ef-device')
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths={"check":"M4 12l5 5L20 6","tablet":"M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M11 18h2","smartphone":"M7 2h10q1 0 1 1v18q0 1-1 1H7q-1 0-1-1V3q0-1 1-1M11 19h2","wifi":"M2 8q10-9 20 0M5 12q7-6 14 0M9 16q3-3 6 0M12 19v.5","wifi-off":"M3 3l18 18M2 8l3-2M10 4q7-1 12 4M5 12l3-2M16 10l3 2M9 16q3-3 6 0M12 19v.5","list-checks":"M3 6l2 2 4-5M12 6h9M3 15l2 2 4-5M12 15h9","contact":"M2 4h20v16H2zM6 15q3-4 6 0M7 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0M15 9h4m-4 4h3","house":"M2 11l10-9 10 9M5 9v12h5v-7h4v7h5V9","eye":"M2 12Q12-4 22 12Q12 28 2 12M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0","hospital":"M4 21V3h16v18H4M12 6v6m-3-3h6m-5 12v-5h4v5","landmark":"M2 9l10-6 10 6H2M5 12v6m7-6v6m7-6v6M2 21h20","clipboard-list":"M8 5H4v16h16V5h-4M9 3h6v4H9zM8 12h8m-8 4h6","hand-heart":"M12 12L6 6Q4 0 12 4Q20 0 18 6ZM2 14h6l4 2h5q1 1-1 2h-6m7-2 4-2q3 0 0 3l-7 5-9-3H2","calculator":"M5 2h14v20H5zM8 6h8M8 11h.1m4 0h.1m4 0h.1M8 15h.1m4 0h.1m4 0v3M8 18h.1m4 0h.1","files":"M8 3h10l3 3v12H8zM4 7v15h12M11 9h6m-6 4h5","pen-line":"M3 17L17 3q4-2 4 3L7 20l-5 1zM15 5l4 4M13 21h9","footprints":"M6 5a3 3 0 0 1 6 0l-1 6H6zM6 14h5v1a2.5 2.5 0 0 1-5 0zM15 10a3 3 0 0 1 6 0l-1 6h-5zM15 19h5a2.5 2.5 0 0 1-5 0z","person-standing":"M9 4a2 2 0 1 0 4 0a2 2 0 1 0-4 0M5 21l5-7 1-6-5 2-2 4M11 8l3 4 6-1v10M10 14l5 7","accessibility":"M9 4a2 2 0 1 0 4 0a2 2 0 1 0-4 0M10 8v6h7l3 6 2-1M10 10h5M7 10a6 6 0 1 0 8 8","bed":"M2 5v15m0-4h20m0 4v-8q0-3-4-3h-7v7m-6-5a2 2 0 1 0 4 0a2 2 0 1 0-4 0","wallet":"M21 8H5q-4-1 0-4h13v4M3 6v14h18V8M21 12h-6v4h6","arrow-right":"M3 12h18m-7-7 7 7-7 7","chevron-left":"M15 5l-7 7 7 7","chevron-right":"M9 5l7 7-7 7","chevron-down":"M5 8l7 7 7-7","chevron-up":"M5 15l7-7 7 7","list":"M3 5h18M3 12h18M3 19h18","user":"M8 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21q1-13 16 0","users":"M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0M2 20q2-12 14 0M17 4q6 4 0 7m1 4 4 5","scan-line":"M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M3 12h18","cloud-off":"M2 2l20 20M7 7q-10 8 0 11h10M11 5q7-2 7 5 5 0 4 6"}
const icon=(i,n=18)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${paths[i]||paths.check}"/></svg>`
const btn=(label,a,c='',attr='')=>`<button type="button" data-do="${a}" class="cursor-interaction ${c}" ${attr}>${label}</button>`
const logo=`<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true"><rect width="36" height="36" rx="11" fill="var(--brand)"/><g fill="var(--on)"><circle cx="18" cy="10" r="4"/><path d="M6 14Q17 14 17 28Q6 27 6 14M30 14Q19 14 19 28Q30 27 30 14"/></g></svg>`
const portrait=`<svg width="45" height="45" viewBox="0 0 60 60" aria-hidden="true"><clipPath id="ef-portrait"><circle cx="30" cy="30" r="30"/></clipPath><g clip-path="url(#ef-portrait)"><path fill="#f7e3bd" d="M0 0h60v60H0z"/><circle cx="39" cy="12" r="10" fill="#97a8af"/><circle cx="30" cy="26" r="20" fill="#9eafb8"/><path fill="#32837e" d="M5 64q2-20 25-20t25 20"/><path fill="#fac99e" d="M24 41h12v5q-6 11-12 0z"/><rect x="11" y="27" width="38" height="9" rx="5" fill="#f4b991"/><rect x="15" y="12" width="30" height="34" rx="14" fill="#ffd4ad"/><path fill="#d6e0e1" d="M12 26Q10 6 29 6T48 27Q35 24 30 14Q25 24 12 26"/><g stroke="#45474b" fill="none" stroke-width="1.4"><circle cx="23" cy="30" r="5.6"/><circle cx="37" cy="30" r="5.6"/><path d="M29 30h2m-5 8q4 4 8 0"/></g><g fill="#45474b"><circle cx="23" cy="30" r="1.4"/><circle cx="37" cy="30" r="1.4"/></g></g></svg>`
const services=['眼科檢查','內地醫院參觀 / 就診','CCSV 社區券','長生津'], symbols=['eye','hospital','hand-heart','wallet'], staff=['Karen 陳','阿樂','May 林','何姑娘'], verbs=[['安排眼科覆診','聯絡長者覆核檢查結果','安排手術評估'],['安排參觀團','預約內地眼科就診','確認陪同安排'],['轉介社工安排統一評估','聯絡現有社工遞交申請','跟進服務券申請'],['補齊銀行文件','協助填寫及遞交 SSA-1','查詢申請進度']]
const day=(n=0)=>{let d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const idSample={name:'陳美蘭',eng:'CHAN MEI LAN',sex:'女',dob:'1948-04-16',id:'DEMO •••• (8)'}
let worker=staff[0]
function nextNumber(){
 const alphabet='0123456789ABCDEFGHJKMNPQRSTVWXYZ'
 const code=Array.from(crypto.getRandomValues(new Uint8Array(7)),v=>alphabet[v%32]).join('')
 return day().slice(2).replaceAll('-','')+'-'+code
}
function initial(blank,num=blank?nextNumber():'017'){
return {num,services:blank?[]:[0,2,3],sec:0,view:0,offline:false,seen:[],f:{serial:num,date:day(),rec:worker,source:'社區活動',...(blank?{}:{...idSample,mobile:'6XXX 8123',address:'九龍・示範邨',live:'與家人同住',count:'2',house:'公屋',marry:'喪偶',contact:'陳小姐',relation:'女兒',tel:'9XXX 7035',sym:['視力模糊'],left:'0.4',right:'0.6',screen:'懷疑白內障',side:'左眼',advice:'進一步檢查',allow:['高齡津貼'],assess:'未做過',worker:'沒有',wait:['沒有'],walk:'拐杖／助行架',help:['沐浴','煮食／買餸'],carer:'子女',want:['家居照顧'],follow:['轉介地區長者中心（DE/NEC）或綜合家庭服務中心（IFSC）社工進行「統一評估」及申請 CCSV'],doc0:'已收副本',doc3:'待補',doc4:'待補',doc5:'已核對',handoff:'下午致電女兒，確認上門時間。'})},jobs:{},sent:false,queue:false,who:'',opened:-1,signed:{},audit:[]}}
let s=initial(false),phone=window.innerWidth<700,modal='',msg='',timer,errors='',drafts={},which='demo'
const formTitle='長者眼科檢查及 CCSV / 長生津 通用申請資料表'
const has=i=>s.services.includes(i)
const financeNeeded=()=>has(3)||(has(2)&&!(get('allow')||[]).some(v=>['綜援','長者生活津貼'].includes(v)))
function active(){
 return [0,...(has(0)||has(1)?[1]:[]),...(has(2)||has(3)?[2]:[]),...(has(2)?[3]:[]),...(financeNeeded()?[4]:[]),...(s.services.length?[5]:[])]
}
function names(){
 return ['基本資料','眼科檢查記錄 及 內地醫院參觀 / 就診意向',has(3)?'現領津貼及銀行資料':'現領津貼','CCSV 專用評估資料','入息及資產申報','文件核對、跟進事項及私隱條款簽署']
}
const required={
 name:'中文姓名或英文姓名',sex:'性別',dob:'出生日期',id:'香港身份證號碼',home:'住宅電話或手提電話',address:'居住地址',live:'居住狀況',house:'房屋類型',count:'同住人數',marry:'婚姻狀況',spouse:'配偶姓名',sid:'配偶身份證',sdob:'配偶出生日期',
 pass:'有效回鄉證狀況',expiry:'回鄉證有效期',sym:'眼部不適症狀',other:'其他不適',history:'曾否確診白內障',historySide:'確診患眼',surgery:'是否已做白內障手術',surgerySide:'手術患眼',year:'手術年份',left:'左眼視力',right:'右眼視力',screen:'白內障篩查',side:'懷疑患眼',advice:'檢查建議',
 visit:'參與意向',escort:'陪同安排',companion:'陪同人姓名',cphone:'陪同人電話',allow:'現正領取津貼',disability:'傷殘津貼級別',bank:'銀行名稱',bankOther:'其他銀行名稱',account:'戶口號碼',
 assess:'統一評估',assessdate:'評估日期',wait:'輪候狀況',worker:'跟進社工',workername:'社工姓名',agency:'社工機構 / 醫院',workerphone:'社工電話',walk:'行動能力',carer:'主要照顧者',want:'期望服務模式',family:'同住核心家庭人數',members:'成員姓名及關係',income:'工作 / 退休金 / 長俸',rent:'租金 / 年金 / 其他',savings:'銀行存款 / 定期',stocks:'股票 / 基金 / 保險現金價值',houseval:'非自住物業'
}
function fieldKey(el){return el.dataset.key||el.dataset.do.split(':')[1]}
function checkPaper(){
 const paper=$('.paper')
 if(!paper)return
 const pending=[],keys=new Set()
 for(const el of paper.querySelectorAll('[data-key],button[data-do^="pick:"]')){
  const k=fieldKey(el)
  if(keys.has(k))continue
  keys.add(k)
  if(!required[k])continue
  const host=el.closest('label')||el.closest('.bankControl')?.querySelector('.paperLabel')||el.closest('.block').querySelector('.paperLabel')||el.closest('.block')
  if(k!=='name'&&k!=='home'&&!host.querySelector('.req')){const star=document.createElement('span');star.className='req';star.textContent=' *';star.setAttribute('aria-label','必填');const control=host.querySelector('input,select,.chips');if(control&&control.parentNode===host)host.insertBefore(star,control);else host.append(star)}
  const ok=String(valueOfField(k)).trim()||(!needsText(k)&&s.ink?.['field-'+k]?.lines?.length)||(k==='name'&&get('eng').trim())||(k==='home'&&get('mobile').trim())
  if(!ok&&!(k==='bank'&&get('bank')==='其他'))pending.push(k)
 }
 if(!s.services.length)pending.unshift('service')
 const count=$('[data-do="todo"]')
 if(count)count.textContent=pending.length?'待補 '+pending.length:'已填妥'
 return {pending,keys}
}
function reviewSections(){
 const groups=[]
 for(const [i,pane] of [...$('.paper').querySelectorAll('[data-pane]')].entries()){
  const fields=[],seen=new Set()
  let context=''
  for(const el of pane.querySelectorAll('.paperSub,[data-key],button[data-do^="pick:"]')){
   if(el.matches('.paperSub')){
    context=el.textContent.split(' *')[0]
    if(el.closest('.sharedTitle')?.querySelector('input:checked'))fields.push([context,'同第二聯絡人 · '+[get('contact'),valueOfField('relation'),get('tel')].filter(Boolean).join(' · ')])
    continue
   }
   const key=fieldKey(el)
   if(seen.has(key)||!String(get(key)).trim())continue
   seen.add(key)
   const choices=el.closest('.chips')
   let label=choices?choices.parentElement.querySelector('.paperLabel')?.textContent:el.closest('label')?.firstChild?.textContent
   if(choices?.closest('.multiGroup')){context='';label=choices.parentElement.querySelector('.paperLabel span').textContent}
   if(key==='bank')label='銀行名稱'
   if(key==='right')label='視力測試：右眼'
   if(/^doc\d+$/.test(key))label=docs()[+key.slice(3)]
   if(!label||label==='可多選')label=context||steps[i].title
   label=label.replace(/\s*\*\s*$/,'').trim()
   if(key==='address'||key==='live'||key==='pass'||key==='docNote')context=''
   if(context&&label!==context&&!label.startsWith(context))label=context+' · '+label
   let value=choices?[...choices.querySelectorAll('[aria-pressed="true"]')].map(b=>(b.querySelector('.optionText')||b).textContent.trim()).join('、'):get(key)
   if(['id','sid','account'].includes(key))value='••••'+value.slice(-3)
   if(value)fields.push([label,value])
  }
  if(fields.length)groups.push({title:steps[i].title,fields})
 }
 return groups
}
function readReview(){
 return s.review.map(g=>'<details class="reviewGroup"><summary>'+esc(g.title)+' · '+g.fields.length+'</summary>'+g.fields.map(([k,v])=>'<p><small>'+esc(k)+'</small><br>'+esc(v)+'</p>').join('')+'</details>').join('')
}
function snapshotForTeam(){
 const {keys,pending}=checkPaper(),r=copy(s)
 r.missingFields=pending.map(k=>required[k])
 const activeNotes=[...$('.paper').querySelectorAll('[data-note]')].map(b=>b.dataset.note)
 r.ink=Object.fromEntries(activeNotes.filter(k=>r.ink?.[k]).map(k=>[k,r.ink[k]]))
 for(const key of Object.keys(r.f)){
 if(!keys.has(key)&&!['source','handoff','date','rec','serial'].includes(key)&&!/^action[0-3]$/.test(key))delete r.f[key]
 }
 for(const flag of ['linkProxy','linkCompanion']){
  if(!get(flag)||!$('.paper [data-reuse="'+flag+'"]'))continue
  r.f[flag]=true
  if(flag==='linkProxy')Object.assign(r.f,{proxy:get('contact'),proxyRelation:valueOfField('relation'),proxyTel:get('tel')})
  else Object.assign(r.f,{companion:get('contact'),cphone:get('tel')})
 }
 r.f.follow=(r.f.follow||[]).filter(a=>r.services.includes(a===verbs[0][0]?0:actionRoute[actions.indexOf(a)]?.[0]))
 return r
}
const tip=t=>'<p class="paperHint">'+t+'</p>'
const sub=t=>'<h3 class="paperSub">'+t+'</h3>'
function row(k,label,options,multi=false){
const grouped=['sym','follow','want'].includes(k)
const heading=grouped?'<h3 class="paperLabel"><span>'+label+'</span><small>可多選</small></h3>':label?'<div class="paperLabel">'+label+'</div>':''
return '<div class="block'+(grouped?' multiGroup':'')+'">'+heading+'<div class="chips">'+options.map(raw=>{
 const [v,txt]=Array.isArray(raw)?raw:[raw,raw]
 const on=multi?(get(k)||[]).includes(v):get(k)===v
 return btn((on?icon('check',16):'')+txt,'pick:'+k,on?'chosen':'','aria-pressed="'+on+'" data-val="'+esc(v)+'" data-multi="'+Number(multi)+'"')
}).join('')+'</div></div>'
}
const dateName=()=>'檢查 / 探訪日期'
const submitted=r=>!!pending[r.num]||pool.some(x=>x.num===r.num)
function registration(){
 return '<label class="visitDate">'+dateName()+' <span class="req">*</span><input id="visitDay" type="date" required value="'+esc(get('date'))+'"></label>'
}
function readyForDetails(){
 if(!s.services.length){flash('請先選擇需要的服務');return false}
 if(!get('date')){flash('請選擇檢查 / 探訪日期');$('#visitDay')?.focus();return false}
 return true
}
function applyIdentity(values){
 Object.assign(s.f,values)
 showStep(steps.findIndex(p=>p.key==='details'))
 flash('已填入身份資料，請核對後繼續填寫')
}
function registrationDetails(){
 return '<div class="regMeta"><small>負責義工 / 職員</small><strong>'+esc(get('rec'))+'</strong><small>'+dateName()+'</small><strong>'+esc(get('date'))+'</strong></div>'
}
function routing(){
return '<div class="servicePick" role="group" aria-label="服務選擇，至少選一項，可多選"><div class="serviceButtons">'+services.map((v,i)=>btn(icon(symbols[i],22)+'<span>'+v+'</span><b>'+(has(i)?icon('check',14):'')+'</b>','svc:'+i,has(i)?'chosen':'','aria-pressed="'+has(i)+'"')).join('')+'</div></div>'
}
const relations=['配偶','兒子','女兒','兒媳','女婿','孫兒','孫女','兄弟','姊妹','父母','親屬','朋友','鄰居','照顧者','外傭','社工','受委人']
const people=Array.from({length:12},(_,i)=>String(i+1))
const valueOfField=k=>get(k)==='其他'?get(k+'Other'):get(k)
function choice(k,label,values,other=''){
 const val=get(k),opts=[...values]
 if(val&&val!=='其他'&&!opts.includes(val))opts.unshift(val)
 if(other)opts.push('其他')
 const selectHtml='<label>'+label+'<select data-key="'+k+'" data-choice="1" aria-label="'+esc(label)+'"><option value="">請選擇</option>'+opts.map(v=>'<option'+(v===val?' selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>'
 return val==='其他'&&other?'<div class="customChoice">'+selectHtml+input(k+'Other',other,['count','family'].includes(k)?'number':'text')+'</div>':selectHtml
}
function reuseContact(k,title){
 return '<div class="sharedTitle"><h3 class="paperSub">'+title+'</h3><label class="reuse"><input type="checkbox" data-reuse="'+k+'" '+(get(k)?'checked':'')+'>同第二聯絡人</label></div>'
}
function copiedContact(){
 return '<div class="linkedContact">'+esc([get('contact'),valueOfField('relation'),get('tel')].filter(Boolean).join(' · ')||'請在上方填寫第二聯絡人資料')+'</div>'
}
function basic(){
return routing()+registration()+quickScan()+divider('details','基本資料')+
grid(input('name','中文姓名'),input('eng','英文姓名'))+tip('<span class="req">*</span> 姓名至少填一項，必須與香港身份證完全一致。')+
grid(input('id','香港身份證號碼'),input('dob','出生日期','date'))+
 row('sex','性別 <small id="ef-age">'+age()+'</small>',['男','女'])+
 (has(3)||has(2)?tip('長生津需滿 65 歲；CCSV 需滿 60 歲'):'')+
 (has(3)?tip('長生津需居港滿 7 年及申請前連續居港 1 年'):'')+
 sub('聯絡電話 <span class="req">* 至少填一項</span>')+grid(input('home','住宅電話（固網）','tel'),input('mobile','手提電話（手機）','tel'))+
 '<div class="block">'+input('address','居住地址')+'</div>'+tip('需與水電煤 / 銀行月結單住址證明一致')+
 (has(1)?row('pass','有效回鄉證狀況',[['有效','有'],'沒有','已過期'])+(get('pass')==='有效'?input('expiry','有效期至','month'):'')+tip('跨境參觀 / 內地醫院就診必備證件'):'')+
 sub('居住及婚姻狀況')+row('live','居住狀況',['獨居','兩老同住','與家人同住'])+(get('live')==='與家人同住'?choice('count','共（人）',people.slice(1),'其他人數'):'')+
 row('house','房屋類型',['公屋','居屋','私人樓宇',['劏房／板間房','劏房 / 板間房']])+tip('影響服務編配及家庭入息計算')+
 row('marry','婚姻狀況',['單身 / 未婚','已婚','喪偶','離婚 / 分居'])+(has(3)?tip('長生津按「單身」或「夫婦」合併計算入息資產'):'')+
 (get('marry')==='已婚'?sub('配偶資料')+grid(input('spouse','姓名'),input('sid','身份證'),input('sdob','出生日期','date'),get('sdob')?ageOutput('spouseAge','年齡',spouseYears()):input('spouseAge','年齡（歲）','number'))+(has(3)?tip('即使配偶未滿 65 歲，申請長生津仍須申報配偶資料'):''):'')+
 sub('第二聯絡人 / 家屬')+grid(input('contact','姓名'),choice('relation','關係',relations,'其他關係'),input('tel','電話','tel'))+
 tip('陪同跨境參觀 / 就診或代辦申請聯絡用')+
 (has(2)||has(3)?reuseContact('linkProxy','緊急聯絡人 / 代理人')+
 (get('linkProxy')?copiedContact():grid(input('proxy','姓名'),choice('proxyRelation','關係',relations,'其他關係'),input('proxyTel','電話','tel')))+tip('如長者認知有缺損，須由受委人代辦'):'')+
 (s.ink?.family?inkButton({key:'family',title:'居住、婚姻狀況及聯絡人'}):'')
}
function vision(){
return divider('exam',names()[1])+(has(0)?row('sym','眼部不適症狀',['沒有明顯不適',['視力模糊','視力模糊 / 起霧'],'畏光 / 眩光','眼乾 / 流眼水','眼痛 / 痕癢','飛蚊 / 黑影','其他不適'],true)+((get('sym')||[]).includes('其他不適')?input('other','其他不適'):'')+
sub('既往眼疾及手術史')+row('history','曾否確診白內障？',['沒有','有'])+(get('history')==='有'?row('historySide','確診患眼',['左眼','右眼','雙眼']):'')+
row('surgery','是否已做白內障手術？',['未做','已做'])+(get('surgery')==='已做'?grid(choice('surgerySide','眼',['左眼','右眼','雙眼']),choice('year','年',Array.from({length:101},(_,i)=>String(Number(day().slice(0,4))-i)),'其他年份')):'')+
row('ill','其他眼疾 / 病史',['青光眼','黃斑病變','高血壓','糖尿病（糖尿眼風險）'],true)+input('hawait','醫管局眼科排期（年）')+
sub('現場初步眼科檢查結果')+grid(input('left','視力測試：左眼'),input('right','右眼'))+
row('screen','白內障篩查',['正常','懷疑白內障'])+(get('screen')==='懷疑白內障'?row('side','懷疑患眼',['左眼','右眼','雙眼']):'')+
row('advice','檢查建議',['定期觀察',['進一步檢查','建議進一步詳細檢查 / 手術評估']])+note('eyeNote','備註')+inkButton({key:'eyeHistory',title:'眼科檢查記錄'}):'')+
(has(1)?sub('內地醫院參觀或就診意向')+
row('visit','參與意向',['願意參加「內地醫院參觀團」','願意前往「內地醫院就診 / 手術」','兩者皆有興趣','暫不考慮'])+
(get('visit')&&get('visit')!=='暫不考慮'?row('escort','陪同安排',['可自行前往','需義工協助','需家屬陪同'])+(get('escort')==='需家屬陪同'?reuseContact('linkCompanion','陪同人資料')+(get('linkCompanion')?copiedContact():grid(input('companion','陪同人姓名'),input('cphone','電話','tel'))):''):'')+inkButton({key:'travel',title:'內地醫院參觀或就診意向'}):'')
}
const banks=["香港上海匯豐銀行 HSBC","中國銀行（香港）BOC","渣打銀行 SCB","東亞銀行 BEA","香港建設銀行 CHK","大新銀行 DSB","交通銀行（香港）BCM","恒生銀行 HSB","花旗銀行 CITI","星展銀行 DBS","創興銀行 CCB","中國工商銀行（香港）ICBC","招商永隆銀行 CMBC","其他"]
function bankPicker(){
 const value=get('bank')
 const chosen=value&&!banks.includes(value)?'其他':value
 return '<div class="bankControl"><div class="paperLabel">銀行名稱</div>'+
 btn('<span>'+esc(chosen||'選擇銀行')+'</span>'+icon('chevron-down'),'bankPicker','bankChoice','data-key="bank" aria-haspopup="dialog" aria-label="銀行名稱，'+esc(chosen||'選擇銀行')+'"')+'</div>'
}
function bankMenu(){
 return '<input type="search" autocomplete="off" aria-label="搜尋銀行名稱" id="bankSearch" placeholder="搜尋銀行名稱或英文簡稱">'+
 '<div class="bankList">'+banks.map((name,i)=>{
 const chosen=get('bank')===name
 return btn((name==='其他'?icon('pen-line'):icon('landmark'))+'<span>'+name+'</span>'+(chosen?icon('check'):''),'bankOption:'+i,chosen?'chosen':'','aria-pressed="'+chosen+'"')
 }).join('')+'</div>'
}
function benefit(){
const labels=[
'沒有領取任何津貼（→ 符合年齡及經濟條件可同時申請長生津）','高齡津貼（生果金）（→ 不可與長生津兼領，合資格可轉申請長生津）','長者生活津貼（長生津）（→ 申請 CCSV 可自動獲最高資助級別，免入息審查）','綜援（CSSA）（→ 不可申請長生津，申請 CCSV 可自動獲最高資助級別）','傷殘津貼']
const options=['沒有','高齡津貼','長者生活津貼','綜援','傷殘津貼']
const selected=get('allow')||[]
const items=options.map((v,i)=>{
 const on=selected.includes(v)
 const [name,info]=labels[i].split('（→ ')
 const hint=info?info.slice(0,-1):'不可與長生津兼領'
 return btn('<span class="tick">'+(on?icon('check',15):'')+'</span><span class="benefitText"><span class="optionText">'+name+'</span>'+(on?'<small>'+hint+'</small>':'')+'</span>','pick:allow',on?'chosen':'','aria-pressed="'+on+'" data-val="'+v+'" data-multi="1"')
}).join('')
return divider('allow',names()[2])+'<div class="block multiGroup benefitGroup"><h3 class="paperLabel"><span>現正領取社會保障津貼</span><small>可多選</small></h3><div class="chips">'+items+'</div></div>'+
(selected.includes('傷殘津貼')?'<div class="levelRow">'+row('disability','傷殘津貼',['普通','高額'])+'</div>':'')+(has(3)?
sub('長者個人銀行戶口資料')+tip('申請長生津發放津貼必填，不能用聯名戶口。')+
grid(bankPicker(),...(get('bank')==='其他'?[input('bankOther','其他銀行名稱','text','輸入銀行名稱')]:[]),input('account','戶口號碼')):'')
}
function assess(){

 const carer=()=>row('carer','現有主要照顧者',[['沒有','無（獨居）'],'配偶','子女','外傭'])+(get('carer')==='配偶'?spouseYears()?ageOutput('carerage','配偶年齡',spouseYears()):input('carerage','配偶（歲）','number'):'')
 const help=()=>row('help','自理困難（可多選）',['沐浴','穿衣','如廁','進食',['煮食／買餸','煮食 / 買餸'],['認知／健忘','認知 / 健忘']],true)
 return divider('assessment','社署「安老服務統一評估」及輪候狀況')+
 row('assess','是否已做過社署「統一評估」？',[['未做過','未做過（需轉介社工安排評估）'],'已做過'])+
 (get('assess')==='已做過'?input('assessdate','評估日期','month'):'')+
 row('wait','目前輪候資助長期護理服務',['沒有',['日間護理中心','日間護理中心'],['家居照顧服務','家居照顧服務'],['護理安老院／護養院','護理安老院 / 護養院']],true)+
 row('worker','是否有跟進社工？',['沒有','有'])+(get('worker')==='有'?grid(input('workername','姓名'),input('agency','機構 / 醫院'),input('workerphone','電話','tel')):'')+
 divider('ability','身體狀況及自理能力')+tip('供轉介統一評估用')+
 row('walk','行動能力',['自行步行',['拐杖／助行架','需用拐杖 / 助行架'],['輪椅','需坐輪椅'],['長期臥床','長期臥床']])+
 help()+carer()+
 row('want','期望使用 CCSV 服務模式',[
 ['家居照顧','家居照顧服務（上門護理、復康、沐浴、送飯、清潔）'],
 ['日間護理','日間護理中心服務（中心照顧、訓練、膳食接送）'],
 ['混合模式','混合模式（日間中心 + 家居上門服務）'],
 ['輔助科技租借','輔助科技產品租借（輪椅、護理床、防跌感應器等）']],true)
}
function finance(){

return divider('income',names()[4])+tip('註：申請「長生津」只計長者個人 / 夫婦；申請「CCSV」計同住核心家庭成員。如已領取綜援或長生津，申請 CCSV 可豁免審查。')+
(has(2)?sub('同住核心家庭成員資料')+tip('包括配偶及未婚子女')+
grid(choice('family','同住核心家庭成員總數（連申請人）：人',people,'其他人數'),input('members','成員姓名及關係')):'')+
sub('每月總入息')+
grid(input('income','工作 / 退休金 / 長俸：HK$','number'),input('rent','租金 / 年金 / 其他：HK$','number'))+
'<div class="total block">'+('每月總入息')+'：<strong id="ef-income">'+amount(['income','rent'])+'</strong></div>'+
tip('註：子女家用、政府津貼一般不計入長生津入息')+
sub('總資產淨值')+
grid(input('savings','銀行存款 / 定期：HK$','number'),input('stocks','股票 / 基金 / 保險現金價值：HK$','number'),input('houseval','非自住物業：HK$','number'))+
'<div class="total block">'+('總資產：')+'<strong id="ef-total">'+amount(['savings','stocks','houseval'])+'</strong></div>'+tip('註：自住物業及自用骨灰龕位一般獲豁免計算')
}
const docs=()=>[has(2)||has(3)?'長者（及配偶）香港身份證副本':'香港身份證','配偶香港身份證副本','回鄉證','住址證明（最近三個月水電煤 / 銀行月結單）','長者個人銀行存摺首頁 / 月結單副本（長生津必填）','眼科覆診紙','最近三個月銀行結餘紀錄','醫療報告 / 覆診紙']
const actions=['安排內地醫院參觀團','安排內地醫院眼科就診','協助填寫並遞交「長者生活津貼（長生津）」申請表（SSA-1）','轉介地區長者中心（DE/NEC）或綜合家庭服務中心（IFSC）社工進行「統一評估」及申請 CCSV','聯絡現有跟進社工遞交 CCSV 申請表']
const actionRoute=[[1,0],[1,1],[3,1],[2,0],[2,1]]
const docActive=n=>[true,get('marry')==='已婚'&&!(has(2)||has(3)),has(1),true,has(3),has(0),has(3)||has(2)&&financeNeeded(),has(2)||has(3)||has(1)][n]
const missing=()=>docs().filter((v,i)=>docActive(i)&&s.f['doc'+i]==='待補')
function paperwork(){
 return divider('documents','文件核對及跟進事項')+sub('現場已核對 / 收集副本文件')+
 docs().map((v,n)=>{if(!docActive(n))return '';const k='doc'+n,checked=['已收副本','已核對'].includes(get(k));return '<div class="doc">'+btn((checked?icon('check',16):'')+v,'checkdoc:'+n,checked?'chosen':'','aria-pressed="'+checked+'"')+select(k,'',['未核對','已核對','已收副本','待補','不適用'])+'</div>'}).join('')+
 row('follow','下一步跟進行動',[...(has(0)?[verbs[0][0]]:[]),...actions.filter((_,n)=>has(actionRoute[n][0]))],true)+note('docNote','備註')
}
const consentEye='【個人資料收集及私隱聲明】本人明白及同意上述個人、健康檢查及家庭資料，僅用於眼科跟進、內地醫院參觀 / 就診安排，以及協助評估及申請「CCSV」、「長生津」及相關社福服務，並授權機構將有關資料轉交相關醫療機構、社會福利署及跟進社工跟進。本人確認以上填報資料均屬實確無訛。'
const signaturePads=new WeakMap()
function signaturePanel(i,title){
 return '<div class="signaturePanel"><div class="row apart"><strong>'+title+'</strong>'+btn('清除重簽','resetSign:'+i,'plain','aria-label="清除'+title+'"')+'</div>'+
 '<div class="signArea"><canvas data-signature="'+i+'" width="1000" height="422" aria-label="'+title+'"></canvas><span>在此簽署</span></div></div>'
}
function closing(){
 return paperwork()+divider('sign','個人資料收集聲明及申請人簽署')+'<div class="paperConsent">'+consentEye+'</div>'+
 '<div class="signPair">'+signaturePanel(0,'申請人 / 受委人簽署')+signaturePanel(1,'見證職員 / 義工簽署')+'</div>'+
 grid(input('signdate','簽署日期','date'),choice('signrelation','如由家屬 / 受委人代簽，請註明關係',relations,'其他關係'))+
 tip('只供試用，請畫測試記號，並非正式簽署。')
}
const divider=(key,label)=>'<!--step:'+key+'|'+label+'-->'
let steps=[],currentStep=0
function buildSteps(){
 const generators=[basic,vision,benefit,assess,finance,closing]
 steps=[]
 for(const section of active()){
  const parts=generators[section]().split(/<!--step:([^|]+)\|(.+?)-->/g)
  if(parts[0].trim())steps.push({key:'main'+section,title:names()[section],section,html:parts[0]})
  for(let j=1;j<parts.length;j+=3)steps.push({key:parts[j],title:parts[j+1],section,html:parts[j+2]})
 }
 const prior={contact:'details',kin:'details',family:'details',eyeTest:'exam',eyeHistory:'exam',travel:'exam',bank:'allow',want:'ability',assets:'income',follow:'documents'}
 currentStep=Math.max(0,steps.findIndex(p=>p.key===(prior[s.step]||s.step)))
 s.step=steps[currentStep].key
 s.sec=steps[currentStep].section
}
function showStep(index){
 const next=steps[index];if(!next)return
 if(index>0&&currentStep===0&&!readyForDetails())return
 mark();s.step=next.key;s.sec=next.section;s.view=0;modal=''
 render(false)
}
function form(){
 const here=steps[currentStep]
 const first=currentStep===0
 return '<div class="paper">'+(first?'<div class="formName">'+formTitle+'</div>':'')+
 '<div class="progressHead"><small>'+(here.title===names()[here.section]?'登記':names()[here.section])+'</small><small class="progressCount"><span class="reqInfo">* 必填</span>'+(s.services.length?(currentStep+1)+' / '+steps.length:'請先選擇服務')+'</small></div>'+
 '<div class="meter"><i style="width:'+(s.services.length?(currentStep+1)/steps.length*100:0)+'%"></i></div>'+
 '<div class="row apart stageHeading"><h2>'+here.title+'</h2>'+(first?'<small>可多選</small>':'')+'</div>'+
 steps.map((p,n)=>'<section class="wizardPane" data-pane="'+n+'" '+(n===currentStep?'':'hidden')+'>'+p.html+inkButton(p)+'</section>').join('')+'</div>'
}
function nav(){
 return active().map((sec,idx)=>{
  const selected=sec===s.sec,first=steps.findIndex(x=>x.section===sec)
  const lead=btn('<span class="stageIndex">'+(idx+1)+'</span><span>'+names()[sec]+'</span>','step:'+first,'navitem '+(selected?'picked':''))
  const links=steps.map((p,i)=>{
   if(p.section!==sec||(!s.services.length&&p.key==='details'))return ''
   return (i!==first||p.title!==names()[sec]?btn(p.key==='details'?'身份、聯絡及家庭資料':p.title,'step:'+i,'stepLink '+(i===currentStep?'activeLink':'')):'')
  }).join('')
  return lead+((selected||modal==='nav')?links:'')
 }).join('')
}
function openField(k){
 const find=()=>k==='service'?$('.servicePick'):$('[data-key="'+k+'"]')||$('[data-do="pick:'+k+'"]')
 const n=find()?.closest('[data-pane]')?.dataset.pane
 if(n===undefined){modal='';render();return}
 showStep(+n)
 const el=find(),target=el?.closest('label,.block')||el
 if(target){
 const pane=$('.scroll')
 const box=target.getBoundingClientRect(),outer=pane.getBoundingClientRect()
 if(box.bottom>outer.bottom||box.top<outer.top)pane.scrollTop+=box.top-outer.top-20
 target.classList.add('attention')
 }
}
const handoffLabel=()=>offline?'暫存待交':pool.some(r=>r.num===s.num)?'更新登記':'交給主管'
function stepFoot(){
 if(currentStep===0)return btn(icon('list')+' 目錄','nav','mini plain')+btn(get('name')||get('eng')?'下一步':'下一步 · 手動填寫','next','push pill')
 const last=s.services.length>0&&currentStep===steps.length-1
 return btn(icon('list')+' 目錄','nav','mini plain')+
 (currentStep?btn('上一步','prev','pill'):'')+
 btn('待補','todo','pill')+
 (!last&&s.services.length?btn(handoffLabel(),'assign','wide plain'):'')+
 (!last?btn('下一步','next','primary push'):btn(handoffLabel(),'assign','primary push'))
}
const get=k=>s.f[k]??'',name=()=>esc(get('name')||get('eng')||'未填姓名')
function years(birth){
 const on=get('date')||day()
 if(!birth)return ''
 const n=Number(on.slice(0,4))-Number(birth.slice(0,4))-(on.slice(5)<birth.slice(5)?1:0)
 return n>=0&&n<130?String(n):''
}
function age(){const n=years(get('dob'));return n?n+' 歲':''}
function spouseYears(){
 if(get('marry')!=='已婚')return ''
 return get('sdob')?years(get('sdob')):get('spouseAge')
}
function ageOutput(key,label,value){
 return '<label>'+label+'<output data-key="'+key+'">'+(value?esc(value)+' 歲':'—')+'</output></label>'
}
function syncAges(){
 if(get('sdob'))s.f.spouseAge=years(get('sdob'))
 if(get('carer')==='配偶'&&spouseYears()){s.f.carerage=spouseYears();s.autoCarer=true}
 else if(s.autoCarer){delete s.f.carerage;s.autoCarer=false}
}
const fieldNames={left:'視力測試：左眼',right:'視力測試：右眼',eyeNote:'眼科檢查備註',docNote:'跟進事項備註',contact:'第二聯絡人姓名',relation:'第二聯絡人關係',tel:'第二聯絡人電話',proxy:'代理人姓名',proxyRelation:'代理人關係',proxyTel:'代理人電話',spouse:'配偶姓名',spouseAge:'配偶年齡',workername:'社工姓名',workerphone:'社工電話',cphone:'陪同人電話',count:'同住人數',year:'手術年份',surgerySide:'手術患眼'}
const numericFields=['income','rent','savings','stocks','houseval','spouseAge','carerage','count','family']
const needsText=k=>numericFields.includes(k)||['name','eng','home','mobile','tel','proxyTel','cphone','workerphone'].includes(k)
function writable(k,t,control,wide=false){
 const key='field-'+k,title=fieldNames[k]||t,lines=s.ink?.[key]?.lines
 const pen=btn(icon('pen-line',18),'ink','fieldPen'+(lines?' saved':''),'data-note="'+key+'" data-title="'+esc(title)+'" aria-label="手寫'+esc(title)+'"')
 return '<div class="penField'+(wide?' block longText':'')+'"><label>'+t+control+'</label>'+pen+(lines?'<div class="strokeThumb">'+previewInk(lines,true)+'</div>':'')+'</div>'
}
const input=(k,t,type='text',ph='')=>{
 const target='<input autocomplete="off" data-key="'+k+'" type="'+type+'" '+(type==='number'?'min="0" step="any"':'')+' placeholder="'+esc(ph)+'" value="'+esc(get(k))+'" maxlength="80">'
 return ['date','month'].includes(type)||['id','sid','account'].includes(k)?'<label>'+t+target+'</label>':writable(k,t,target)
}
const note=(k,t,ph='')=>{
 const target='<textarea data-key="'+k+'" rows="2" maxlength="240" placeholder="'+esc(ph)+'">'+esc(get(k))+'</textarea>'
 return k==='eyeNote'||k==='docNote'?writable(k,t,target,true):'<label class="block">'+t+target+'</label>'
}
const select=(k,t,arr,val=get(k))=>`<label>${t}<select data-key="${k}" aria-label="${t||(k.startsWith('owner')?services[+k.slice(-1)]+'負責同事':'文件狀態')}">${arr.map(x=>`<option ${x===val?'selected':''}>${esc(x)}</option>`).join('')}</select></label>`
const grid=(...items)=>`<div class="grid block">${items.join('')}</div>`
function q(k,title,values,multi=false,syms=[]){
let list=values.split('|')
return `<div class="block"><div class="qtitle">${title}${multi?'<small>可多選</small>':''}</div><div class="${syms.length?'tiles':'chips'}">${list.map((v,i)=>{
let picked=multi?(get(k)||[]).includes(v):get(k)===v
return btn((syms[i]?icon(syms[i],24):'')+v+(picked?' <span class="mark">'+icon('check',15)+'</span>':''),'pick:'+k+':'+i,picked?'chosen':'',`aria-pressed="${picked}" data-val="${v}" data-multi="${+multi}"`)
}).join('')}</div></div>`
}
const amount=(keys)=>keys.some(k=>get(k)!=='')?'HK$ '+keys.reduce((v,k)=>v+Number(get(k)),0).toLocaleString('en-HK'):'未填'
function quickScan(){
 return '<div class="scanStart">'+btn(icon('scan-line',23)+' 掃描身份證','real','primary full')+
 '<div class="row apart"><small data-ocr-status>'+HKReader.status+'</small>'+btn('試填示例','scan','plain')+'</div></div>'
}
function initJobs(){
for(let i of s.services){
if(!s.jobs[i])s.jobs[i]={logs:[],state:'待接手'}
for(let [key,val] of Object.entries({owner:'待分配',due:day(1),prio:'一般',action:verbs[i][i===2&&get('worker')==='有'?1:0]}))s.f[key+i]??=val
}}
const summary=()=>`<div class="identity">${which==='demo'?portrait:'<span class="badge">'+icon('user')+'</span>'}<div><strong>${name()}</strong><br><small>${[get('sex'),age(),'#'+s.num].filter(Boolean).join(' · ')}</small></div></div>`
const unassigned=()=>s.services.filter(i=>get('owner'+i)==='待分配')
const need=()=>[...(!s.view?checkPaper()?.pending.map(k=>required[k])||[]:s.missingFields||[]),!(s.signed[0]&&s.signed[1])?'簽署待確認':'',...missing()].filter(Boolean)
const copy=o=>JSON.parse(JSON.stringify(o))
let current='demo',filter='全部',group='',focus='',offline=!navigator.onLine,pool=[],pending={},target=-1
drafts={demo:s,blank:initial(true)}
current=which='blank';s=drafts.blank
function demoCase(num,label,service,person,days,stage,action,remark){
let old=s;s=initial(true,num);s.services=[service];Object.assign(s.f,{name:label,mobile:'6XXX ••'+num.slice(-2),handoff:remark,agree:'同意',source:'上門家訪',rec:staff[1]});s.signed={0:true,1:true}
initJobs();s.f['owner'+service]=person;s.f['due'+service]=day(days);s.f['action'+service]=verbs[service][action]
s.jobs[service]={owner:person,state:stage,logs:['已完成','跟進中'].includes(stage)?[{by:person,at:day(-2),txt:stage==='已完成'?'已完成服務安排':'已致電，等候家屬回覆'}]:[]}
pool.push(s);s=old
}
demoCase('016','黃秀蓮',2,'待分配',1,'待接手',0,'請先聯絡家人確認評估日期。')
demoCase('015','林志明',0,staff[0],-1,'跟進中',0,'下午兩點後方便接聽。')
demoCase('014','何慧敏',3,'待分配',2,'待接手',1,'等候銀行文件。')
demoCase('013','張文康',1,staff[1],0,'待接手',1,'由女兒陪同。')
demoCase('012','鄭月華',2,staff[2],2,'跟進中',2,'聯絡社工了解進度。')
demoCase('011','吳雅芳',3,staff[3],-1,'已完成',2,'已收到回覆。')
function entries(){
return pool.flatMap((r,idx)=>r.services.map(n=>{
let owner=r.f['owner'+n],due=r.f['due'+n],job=r.jobs[n],state=owner==='待分配'?owner:job.state
return {r,idx,n,owner,due,job,state,late:state!=='已完成'&&due<day()}
}))}
function board(){
let all=entries(),counts=['待分配','待接手','跟進中','已逾期','已完成']
const matches=(x,key)=>key==='全部'||(key==='已逾期'?x.late:x.state===key)
let rows=all.filter(x=>matches(x,filter)&&(!group||x.owner===group))
return `<div class="row apart top"><div><h2>主管看板</h2><small>${pool.length} 位長者 · ${all.length} 項服務</small></div>${btn('查看全部','filter:全部','pill')}</div>
<div class="stats">${counts.map(key=>btn('<span>'+key+'</span><b>'+all.filter(x=>matches(x,key)).length+'</b>','filter:'+key,(filter===key?'chosen ':'')+(key==='已逾期'?'late':''))).join('')}</div>
<div class="row apart block"><h3>同事工作量</h3><small>點選姓名查看手上任務</small></div>
<div class="staffline">${staff.map((s1,z)=>{let jobs=all.filter(x=>x.owner===s1&&x.state!=='已完成'),late=jobs.filter(x=>x.late).length;return btn(' <strong>'+s1+'</strong><small>'+jobs.length+' 項未完'+(late?' · '+late+' 逾期':'')+'</small>','staff:'+z,group===s1?'chosen':'')}).join('')}</div>
<div class="row apart block"><h3>${group||filter} · ${rows.length} 項</h3><small>逾期會同時計入原有狀態</small></div>
${rows.length?pool.map((r,idx)=>{
let groupRows=rows.filter(x=>x.idx===idx)
if(!groupRows.length)return ''
let wait=groupRows.some(x=>x.state==='待分配')
return `<div class="caseRow ${focus===r.num?'fresh':''}">
<div class="row apart"><div><strong>${esc(r.f.name||r.f.eng)}</strong> <small>#${r.num} · ${esc(r.f.rec)} 登記</small></div>${btn(wait?'分配跟進':groupRows.every(x=>x.state==='已完成')?'查看記錄':'查看／轉派','manage:'+idx,wait?'primary pill':'pill')}</div>
${groupRows.map(x=>`<div class="taskline"><span>${icon(symbols[x.n])} ${services[x.n]}</span><span>${x.owner==='待分配'?'未指派':x.owner}</span><span class="${x.late?'warning':''}">${x.due.slice(5)} ${x.late?'逾期':''}</span><span class="tag ${x.state==='待分配'?'amber':''}">${x.state}</span></div>`).join('')}</div>`
}).join(''):'<div class="note block">此範圍暫無任務。</div>'}`
}
function listTasks(){
let all=entries(),mine=all.filter(x=>x.owner===worker)
return `<div class="row apart top"><h2>我的任務</h2><small>切換示範登入帳號</small></div><div class="chips">${staff.map((x,i)=>btn(x+' · '+all.filter(t=>t.owner===x&&t.state!=='已完成').length,'person:'+i,x===worker?'chosen':'')).join('')}</div>
${mine.sort((a,b)=>(a.state==='已完成')-(b.state==='已完成')).map(x=>`<div class="box"><div class="row apart"><strong>${esc(x.r.f.name||x.r.f.eng)} · ${services[x.n]}</strong><span class="tag ${x.late?'amber':''}">${x.state}</span></div>
<div class="row apart tight"><div>${x.r.f['action'+x.n]}<br><small>${x.late?'逾期 · ':''}限期 ${x.due} · ${x.r.f['prio'+x.n]}</small></div>${btn('查看任務','job:'+x.idx+':'+x.n,'chosen')}</div></div>`).join('')||'<div class="note block">暫時沒有指派給你的任務。</div>'}`
}
function submitCase(r){
let index=pool.findIndex(x=>x.num===r.num),prev=pool[index],next=copy(r)
if(prev){
next.services=Array.from(new Set([...next.services,...prev.services]))
next.jobs=prev.jobs;next.audit=prev.audit
for(let key of Object.keys(prev.f))if(/^(owner|due|prio|action|log|next|result)[0-3]$/.test(key))next.f[key]=prev.f[key]
}
let old=s;s=next;initJobs();s=old
if(prev)pool[index]=next;else pool.unshift(next)
focus=r.num;filter='全部';group=''
}
function go(view){s=drafts[current];which=current;s.view=view;s.offline=offline;modal='';target=-1}
function assign(){
return `<div class="row apart top"><h2>分配跟進</h2>${btn(icon('clipboard-list')+' 核對登記','review','pill')}</div>
<div class="note"><div class="row apart">${summary()}<strong>${s.services.length} 項服務</strong></div>
${need().length?'<div class="warning block">待辦 · '+need().join('、')+'</div>':''}
${get('docNote')?'<div class="summary">'+esc(get('docNote'))+'</div>':''}</div>
<div class="row apart block"><h3>負責同事</h3><div class="row">${btn('按服務分配','suggest','chosen pill')}${btn('全部交給一人','all','pill')}</div></div>
${s.services.map(i=>`<div class="box"><fieldset style="margin:0;padding:0;border:0;min-width:0" ${s.jobs[i].state==='已完成'?'disabled':''}>
<div class="assignRow"><div class="row"><span class="badge">${icon(symbols[i])}</span><h3>${services[i]}</h3></div>${select('owner'+i,'',['待分配',...staff])}</div>
<div class="row apart tight">${select('action'+i,'下一步',verbs[i])}${btn(get('due'+i)+' · '+get('prio'+i)+icon('pen-line',14),'due:'+i,'pill')}</div>
${s.expanded===i?grid(input('due'+i,'跟進限期','date'),select('prio'+i,'優先度',['一般','優先','緊急'])):''}
</fieldset><div class="tight"><span class="tag">${s.jobs[i].owner&&s.jobs[i].owner!=='待分配'?s.jobs[i].state:'待分配'}</span></div>${s.jobs[i].logs.map(l=>`<div class="history"><small>${esc(l.by)} · ${esc(l.at)}</small><div class="summary">${esc(l.txt)}</div></div>`).join('')}</div>`).join('')}
${note('handoff','共用交接備註','例如，下午先聯絡女兒')}
${s.audit.length?'<div class="block hint">'+s.audit.map(esc).join('<br>')+'</div>':''}`
}
function detail(i){
let fields=[['眼部不適症狀','sym'],['左眼','left'],['右眼','right'],['白內障篩查','screen'],['檢查建議','advice'],['備註','eyeNote']]
if(i===1)fields=[['參與意向','visit'],['陪同安排','escort'],['陪同人姓名','companion'],['電話','cphone']]
if(i===2)fields=[['評估','assess'],['社工','worker'],['行動能力','walk'],['自理困難','help'],['現有主要照顧者','carer'],['期望使用 CCSV 服務模式','want'],['社工姓名','workername'],['機構 / 醫院','agency'],['電話','workerphone'],['輪候','wait']]
if(i===3)fields=[['現正領取社會保障津貼','allow'],['傷殘津貼','disability']]
fields.push(['備註','docNote']);return fields.filter(x=>String(get(x[1]))).map(([k,v])=>k+' · '+esc([get(v)].flat().join('、'))).join('<br>')||'尚未填寫此項資料'
}
function inbox(){
let ids=[target]
return `<div class="row apart"><h2>任務詳情</h2><strong>${worker}</strong></div>
${ids.map(i=>{
const j=s.jobs[i],open=s.opened===i
return `<div class="box"><div class="row apart"><div class="row"><span class="badge">${icon(symbols[i])}</span><h3>${name()} · ${services[i]}</h3></div><span class="tag ${j.state==='待接手'?'amber':''}">${s.who==='待分配'?s.who:j.state}</span></div>
<div class="block"><strong>${get('action'+i)}</strong><br><small>${get('prio'+i)} · 限期 ${esc(get('due'+i))}</small></div>
${s.who==='待分配'?btn('去分配','assign','block'):`<div class="note block summary">${esc(get('mobile')||get('home')||get('proxyTel')||'未留電話')} ${get('contact')?' · '+esc(valueOfField('relation'))+' '+esc(get('contact'))+' '+esc(get('tel')):''}<br>${esc(get('handoff')||'未留交接備註')}${need().length?'<div class="warning">待辦 · '+need().join('、')+'</div>':''}</div>
${btn((open?'收起':'查看')+'服務資料 '+icon(open?'chevron-up':'chevron-down'),'open:'+i,'plain link')}
${open?'<div class="summary">'+detail(i)+'</div>'+inkSummary(i):''}
${j.logs.map(l=>`<div class="history"><small>${esc(l.by)} · ${esc(l.at)}</small><div class="summary">${esc(l.txt)}</div>${l.next?'<strong>下次跟進 '+esc(l.next)+'</strong>':''}</div>`).join('')}
${j.state!=='已完成'?btn(icon(j.state==='待接手'?'check':'pen-line')+(j.state==='待接手'?'接手任務':'記錄跟進'),'take:'+i,'primary full block'):btn('重新跟進','take:'+i,'full block')}`}</div>`
}).join('')}`
}
const storageKey='ccsv-care-demo-1217:front-draft-v1'
const getDraft=()=>{try{return localStorage.getItem(storageKey)}catch{return null}}
function draftSheet(){
 const saved=getDraft()
 return '<p class="note">可在這部裝置儲存一份加密草稿，離線也可繼續填寫。儲存登記欄位、服務選擇及欄位筆跡，不含相片、簽署或分配記錄。請使用虛構資料。</p>'+
 '<label class="block">草稿密碼<input id="draftPass" type="password" maxlength="128" autocomplete="off" placeholder="至少 8 個字元"></label>'+
 '<p class="hint">請記住密碼。無法找回密碼，清除網站資料也會刪除草稿。</p><p id="draftErr" class="req" role="alert"></p>'+
 (saved?btn('解鎖並繼續填寫','restoreDraft','primary full block'):'')+
 (s.view===0?btn(saved?'覆蓋本機草稿':'加密儲存','saveDraft',(saved?'':'primary ')+'full block'):'')+
 (saved?btn('刪除本機草稿','removeDraft','plain full block'):'')
}
async function draftAction(op){
 const input=$('#draftPass'),err=$('#draftErr'),saved=getDraft()
 if(!input||input.disabled)return
 if(op==='removeDraft'){
  if(confirm('確定刪除這部裝置上的草稿？')){try{localStorage.removeItem(storageKey)}catch{err.textContent='此瀏覽器無法刪除草稿。';return}
   modal='';render(true);flash('已刪除本機草稿')}
  return
 }
 const write=op==='saveDraft'
 if(input.value.length<8){err.textContent='密碼至少需要 8 個字元。';input.focus();return}
 if(write&&saved&&!confirm('將用目前的資料及這次輸入的密碼覆蓋舊草稿，確定繼續？'))return
 if(!write&&!saved){err.textContent='找不到已儲存的草稿。';return}
 input.disabled=true;err.textContent='處理中…'
 try{
  const enc=new TextEncoder(),c=crypto.subtle,bytes=n=>crypto.getRandomValues(new Uint8Array(n))
  const parse=x=>Uint8Array.from(atob(x),a=>a.charCodeAt(0))
  const pack=x=>btoa(Array.from(new Uint8Array(x),n=>String.fromCharCode(n)).join(''))
  const data=write?{}:JSON.parse(saved)
  const salt=write?bytes(16):parse(data.salt),iv=write?bytes(12):parse(data.iv)
  const seed=await c.importKey('raw',enc.encode(input.value),'PBKDF2',false,['deriveKey'])
  const key=await c.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},seed,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
  if(!input.isConnected)return
  const alg={name:'AES-GCM',iv,additionalData:enc.encode(storageKey)}
  if(write){
   const {num,services,step,f,ink}=snapshotForTeam()
   delete f.signdate
   const ciphertext=await c.encrypt(alg,key,enc.encode(JSON.stringify({current,num,services,step,f,ink})))
   if(!input.isConnected)return
   if(getDraft()!==saved)throw Error()
   localStorage.setItem(storageKey,JSON.stringify({salt:pack(salt),iv:pack(iv),body:pack(ciphertext)}))
  }else{
   const d=JSON.parse(new TextDecoder().decode(await c.decrypt(alg,key,parse(data.body))))
   if(!input.isConnected)return
   const r=initial(d.current!=='demo',d.current==='demo'?'017':(/^\d{6}-[A-Z0-9]{7}$/.test(d.num)?d.num:nextNumber()))
   d.f.serial=r.num
   d.f.date||=day()
   d.f.rec=worker
   if(d.f.bank&&!banks.includes(d.f.bank)){d.f.bankOther=d.f.bank;d.f.bank='其他'}
   if(pool.some(x=>x.num===r.num)||pending[r.num]){err.textContent='這宗登記已提交或等候同步，請先重新整理再讀取草稿。';return}
   if(!submitted(drafts[d.current])&&d.current==='blank'&&(drafts.blank.services.length||drafts.blank.f.name||drafts.blank.f.eng)&&!confirm('要用草稿取代目前正在填寫的登記嗎？')){err.textContent='';return}
   if(d.ink?.main0){d.ink.details=d.ink.main0;delete d.ink.main0}
   current=d.current;drafts[current]={...r,services:d.services,step:d.step,f:d.f,ink:d.ink||{}};go(0)
  }
  modal='';render(write);flash(write?'已加密儲存，下次可在「本機草稿」繼續':'已開啟草稿，請核對後繼續填寫')
 }catch{err.textContent=write?'無法儲存，請檢查此瀏覽器的儲存空間與權限。':'解鎖失敗，請核對密碼或草稿。'}
 finally{input.disabled=false}
}
let inkEdit=null
function previewInk(lines,fit=false){
 let x=1000,y=580,u=0,v=0
 if(fit)for(const line of lines)for(let i=0;i<line.length;i+=2){x=Math.min(x,line[i]);y=Math.min(y,line[i+1]);u=Math.max(u,line[i]);v=Math.max(v,line[i+1])}
 const box=fit?[x-10,y-10,u-x+20,v-y+20].join(' '):'0 0 1000 580'
 return '<svg class="inkPreview" role="img" aria-label="手寫內容" viewBox="'+box+'" fill="none" stroke="#173858" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">'+lines.map(line=>'<polyline points="'+line.map(Number).join(' ')+'"/>').join('')+'</svg>'
}
function inkButton(p){
 if(p.key==='main0'||p.key==='sign'||p.key==='exam')return ''
 const lines=s.ink?.[p.key]?.lines
 if(!lines)return ''
 return btn('已保存的筆跡'+previewInk(lines),'ink','inkEntry written','data-note="'+p.key+'" data-title="'+esc(p.title)+'"')
}
function inkSummary(service,record=s){
 const visible={eyeHistory:[0],travel:[1],assessment:[2],ability:[2],income:[2,3],allow:[2,3]}
 const scopes=[['left','right','eyeNote','other','surgerySide','year','hawait'],['companion','cphone'],['workername','agency','workerphone','carerage','family','members'],['bankOther']]
 return Object.entries(record.ink||{}).filter(([k])=>{
  if(service===undefined)return true
  if(!k.startsWith('field-'))return !visible[k]||visible[k].includes(service)
  const key=k.slice(6)
  if(['income','rent','savings','stocks','houseval'].includes(key))return service===2||service===3
  return scopes[service]?.includes(key)||['address','name','eng','home','mobile','contact','relation','tel','proxy','proxyRelation','proxyTel','docNote'].includes(key)
 })
 .map(([,v])=>'<details class="reviewGroup"><summary>'+esc(v.title)+' · 手寫</summary>'+previewInk(v.lines)+'</details>').join('')
}
function inkSheet(){
 const k=inkEdit.key.slice(6)
 const hint=numericFields.includes(k)?'筆跡會保留，計算用的數字請另行輸入。':needsText(k)?'筆跡會保留，姓名及聯絡電話仍需輸入文字。':'可用手指或觸控筆書寫。'
 return '<div class="inkHint">'+hint+'</div>'+
 '<canvas width="1000" height="580" id="inkPad" aria-label="手寫輸入區"></canvas>'+
 '<div class="row block inkTools">'+btn('復原','inkUndo','pill')+btn('清空','inkClear','pill')+btn('完成','inkSave','primary push')+'</div>'
}
function drawInk(canvas,lines,onChange){
 const ctx=canvas.getContext('2d')
 ctx.strokeStyle='#173858';ctx.lineWidth=5;ctx.lineCap=ctx.lineJoin='round'
 const point=e=>{
  const rect=canvas.getBoundingClientRect()
  return [Math.round(1000*(e.clientX-rect.left)/rect.width),Math.round(canvas.height*(e.clientY-rect.top)/rect.height)]
 }
 const stroke=line=>{
  ctx.beginPath();ctx.moveTo(line[0],line[1])
  for(let i=2;i<line.length;i+=2)ctx.lineTo(line[i],line[i+1])
  ctx.stroke()
 }
 lines.forEach(stroke)
 let pointer=null
 canvas.onpointerdown=e=>{
  if(pointer!==null||e.button!==0)return
  e.preventDefault();pointer=e.pointerId;canvas.setPointerCapture(pointer)
  const [x,y]=point(e),line=[x,y,x,y]
  lines.push(line);stroke(line)
 }
 canvas.onpointermove=e=>{
  if(pointer!==e.pointerId)return
  const line=lines[lines.length-1],x=line[line.length-2],y=line[line.length-1],[a,b]=point(e)
  if(Math.abs(a-x)+Math.abs(b-y)<2)return
  if(line.length===4)onChange()
  line.push(a,b);stroke([x,y,a,b])
 }
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
  if(pointer!==e.pointerId)return
  if(lines[lines.length-1]?.length===4){if(canvas.hasAttribute('data-signature')){lines.pop();ctx.clearRect(0,0,canvas.width,canvas.height);lines.forEach(stroke)}else onChange()}
  pointer=null
 }
}
function overlay(){
if(!modal)return ''
let [kind,index]=modal.split(':'),i=+index,body='',title=''
switch(kind){
case 'bankPicker':title='選擇銀行';body=bankMenu();break
case 'ink':title='手寫 · '+esc(inkEdit.title);body=inkSheet();break
case 'draft':title='本機草稿';body=draftSheet();break
case 'help':title='試用說明';body='<p class="note">這是互動原型，全部資料均屬虛構。相片只在本機處理，請用本人或已獲授權的證件。重新整理會重設今次試用，如要保留登記，請先選「本機草稿」加密儲存。</p><h3 class="block">填寫資料</h3><p>個案編號自動生成，登記人沿用示範帳號。日期預設為今天，按日期可補登。「我的任務」可切換示範帳號。選擇服務後，共用資料只需填一次。按欄位旁的筆形按鈕即可手寫。簽署可在最後一頁直接落筆。點「待補」可跳到漏填的欄位。星號為示範填寫提示，資料未齊仍可交主管安排補件。</p><h3 class="block">分配跟進</h3><p>完成簽署後按「交給主管」，切換至「主管看板」，選取個案後按「按服務分配」或「全部交給一人」，亦可逐項改動同事、下一步和限期。</p><h3 class="block">接手任務</h3><p>確認分配後，選「查看前線任務」，點同事姓名和「查看任務」，再選「接手任務」和「記錄跟進」。</p><p class="hint block">「掃描身份證」支援本機 OCR，確認後會自動進入下一步。簽署、提交與同步為模擬，不會發出通知。</p>'+btn('繼續試用','close','primary full block');break
case 'submit':title='核對登記';body=summary()+registrationDetails()+inkSummary(undefined,snapshotForTeam())+sub('跟進服務')+tip(s.services.map(n=>services[n]).join('、'))+(snapshotForTeam().f.follow.length?sub('下一步跟進行動')+tip(esc(snapshotForTeam().f.follow.join('；'))):'')+'<div class="note block">待辦 · '+(need().join('、')||'無')+'<br>此為內部跟進示範，未完成資料可稍後補填。</div>'+note('handoff','交接備註')+btn(offline?'離線暫存':'確認交給主管','submit','primary full block');break
case 'todo':{
title='待補資料';const missing=checkPaper().pending
body=missing.length?missing.map(k=>btn(required[k]||'選擇服務','field:'+k,'full tight')).join(''):'目前所選服務的必填欄位已填妥。';break}
case 'nav':title='登記目錄';body=nav()+(s.services.length&&currentStep?btn(handoffLabel(),'assign','primary full block'):'');break
case 'review':title='登記核對';body=registrationDetails()+inkSummary()+`<div class="note">${summary()}<div class="block">${esc(get('mobile')||get('home'))}</div></div>`+ (s.review?.length?readReview():s.services.map(k=>`<div class="rule"><strong>${services[k]}</strong><p>${detail(k)}</p></div>`).join('')+'<div class="rule hint">前線已查看的部分</div>'+s.seen.map(n=>names()[n]).join('、')+sub('下一步跟進行動')+esc((get('follow')||[]).join('；'))+tip(esc(get('docNote'))));break
case 'scan':title='模擬辨識結果';body=`<div class="note"><div class="row">${portrait}<strong>陳美蘭　CHAN MEI LAN</strong></div><div class="block">女　1948-04-16　DEMO •••• (8)</div></div><p class="hint block">只使用虛構樣本，套用後可逐欄修正。</p>`+btn('確認填入並繼續','apply','primary full block');break
case 'all':title='所有項目交給同一人';body=staff.map(x=>btn(icon('user')+x,'give:'+x,'full block')).join('');break
case 'log':title='記錄跟進 · '+services[i];body=`<strong>${name()}　${s.who}</strong>`+q('result'+i,'本次結果','已聯絡|未接聽|等候文件|已完成')+note('log'+i,'跟進內容','例如，女兒下星期補交文件')+(get('result'+i)!=='已完成'?input('next'+i,'下次跟進日期','date'):'')+btn('儲存記錄','save:'+i,'primary full block');break
case 'confirm':title='確認分配';body=s.services.map(k=>`<div class="doc"><span>${services[k]}<br><small>${get('action'+k)}</small></span><strong>${get('owner'+k)}</strong></div>`).join('')+`<div class="note block">${unassigned().length?'有 '+unassigned().length+' 項留在待分配清單。':''}${s.offline?'離線時同事尚未收到任務。':'這次只模擬派發，不會通知真人。'}</div>`+btn(s.offline?'離線暫存安排':'確認並返回看板','send','primary full block');break
}
return `<div class="sheet"><div class="drawer${kind==='ink'?' inkDrawer':''}" role="dialog" aria-label="${title}"><div class="row apart top"><h3>${title}</h3>${btn('關閉','close','plain')}</div>${body}</div></div>`
}
function draw(){
 const fieldPad=$('#inkPad')
 if(fieldPad)drawInk(fieldPad,inkEdit.lines,()=>{inkEdit.dirty=true})
 if(s.view!==0||s.step!=='sign')return
 if(!signaturePads.has(s))signaturePads.set(s,[[],[]])
 const pads=signaturePads.get(s)
 for(const canvas of root.querySelectorAll('canvas[data-signature]')){
  const i=Number(canvas.dataset.signature)
  canvas.parentElement.classList.toggle('filled',!!pads[i].length)
  drawInk(canvas,pads[i],()=>{
   canvas.parentElement.classList.add('filled')
   s.signed[i]=true
   s.f.signdate||=day()
   $('[data-key="signdate"]').value=s.f.signdate
  })
 }
}
function flash(txt){$('.alert')?.remove();clearTimeout(timer);let el=document.createElement('div');el.className='alert';el.role='status';el.textContent=txt;ui.append(el);timer=setTimeout(()=>el.remove(),2600)}
function render(keep=false){
$('#draft').textContent=getDraft()?'本機草稿 •':'本機草稿'
document.title=s.view===0?formTitle:'同行｜長者服務互動示範'
let top=keep?$('.scroll')?.scrollTop||0:0,rail=keep?$('.rail')?.scrollTop||0:0
dev.classList.toggle('phone',phone)
let manager=[1,3].includes(s.view)
$('.ef-tools').innerHTML=`<div class="switch">${btn(icon('tablet')+' iPad','pad',!phone?'active':'')}${btn(icon('smartphone')+' 手機','phone',phone?'active':'')}</div><div class="switch roles">${btn(icon('user')+' 前線','front',manager?'':'active')}${btn(icon('landmark')+' 主管看板','board',manager?'active':'')}</div>${btn(icon(offline?'wifi-off':'wifi')+(offline?'離線':'連線'),'net','pill '+(offline?'amber':''))}${btn('說明','help','pill')}`
if(s.view===0){syncAges();buildSteps()}
let content,foot,aside=''
if(s.view===0){
aside='<div class="rail">'+summary()+'<div class="hint">登記目錄</div>'+nav()+'</div>'
content=form()
foot=stepFoot()
}else if(s.view===1){
content=assign()
foot=btn('返回看板','board')+(!s.services.every(i=>s.jobs[i].state==='已完成')?btn('確認分配 · '+(s.services.length-unassigned().length)+'/'+s.services.length,'confirm','primary push'):'')
}else if(s.view===3){
content=board()
foot=`<small>${offline?'離線 · 只可查看上次同步資料':'主管視角 · 點選數字篩選任務'}</small>`+btn('查看前線任務','tasks','chosen push')
}else if(s.view===4){
content=listTasks()
foot=btn('返回登記','front')+btn('主管看板','board','push')
}else if(s.view===5){
content=`<div class="note tint"><h2>${pending[s.num]?'已暫存，等候連線':'已提交主管'}</h2><div class="block">${summary()}</div></div><div class="block">${pending[s.num]?'請保持此頁開啟，恢復連線後會在本頁模擬同步。要關閉網頁，請先返回登記儲存本機草稿。':'主管可以在看板分配以下服務，前線同事可在「我的任務」接手。'}</div>${s.services.map(n=>'<div class="doc"><strong>'+services[n]+'</strong><span class="tag">'+(pending[s.num]?'待同步':pool.find(r=>r.num===s.num)?.f['owner'+n]||'待分配')+'</span></div>').join('')}`
foot=btn('返回登記','front')+(offline?btn('恢復連線並同步','net','primary push'):btn('切換主管看板','board','primary push'))
}else{
content=inbox()
foot=btn('我的任務','tasks')+btn('查看主管看板','board','push')
}
ui.innerHTML=`<div class="bar"><div class="brand">${logo}同行 <small class="wide">長者服務</small></div>
${manager?'<strong>主管 · 個案管理</strong>':'<div class="row subnav">'+btn('示例個案','demo','pill '+(s.view===0&&current==='demo'?'chosen':''))+btn(submitted(drafts.blank)?'新增登記':'空白登記','blank','pill '+(s.view===0&&current==='blank'?'chosen':''))+btn('我的任務','tasks','pill '+([2,4].includes(s.view)?'chosen':''))+'</div>'}</div>
<div class="frame">${aside}<div class="main">${!s.view?`<div class="mini identity apart"><strong>${name()} · #${s.num}</strong><small>${pending[s.num]?'待同步':submitted(s)?'已提交':offline?'離線草稿':'示範草稿'}</small></div>`:''}
<div class="scroll"><div class="pad">${content}</div></div><div class="actions">${foot}</div></div></div>${overlay()}`
$('.scroll').scrollTop=top
if(s.view===0){
checkPaper()
const railEl=$('.rail'),item=$('.rail .activeLink')||$('.rail .picked')
if(railEl&&item){
 railEl.scrollTop=rail
 const rr=railEl.getBoundingClientRect(),ir=item.getBoundingClientRect()
 if(ir.top<rr.top||ir.bottom>rr.bottom)railEl.scrollTop+=ir.top-rr.top-84
}
}
draw()
}
function mark(){if(!s.seen.includes(s.sec))s.seen.push(s.sec)}


root.addEventListener('input',e=>{
let el=e.target,k=el.dataset.key
if(el.dataset.reuse){s.f[el.dataset.reuse]=el.checked;render(true);return}
if(el.id==='bankSearch'){
 const normalize=x=>x.replaceAll('滙','匯').replaceAll('恆','恒').replace(/\s/g,'').toLowerCase()
 const query=normalize(el.value)
 for(const option of root.querySelectorAll('.bankList button'))option.hidden=option.textContent!=='其他'&&!normalize(option.textContent).includes(query)
 return
}
if(el.id==='visitDay'){
 s.f.date=el.value;syncAges()
 return
}
if(!k)return
s.f[k]=el.value
if(['contact','relation','relationOther','tel'].includes(k)){
 for(const item of root.querySelectorAll('.linkedContact'))item.outerHTML=copiedContact()
}
if(!s.view)checkPaper()
if($('#ef-age'))$('#ef-age').textContent=age()||'（　歲）'
if(k==='sdob'||k==='spouseAge'){
 if(k==='sdob')s.f.spouseAge=years(el.value)
 syncAges()
 const field=$('[data-key=spouseAge]')
 if(k==='sdob'&&field)(field.closest('.penField')||field.closest('label')).outerHTML=el.value?ageOutput('spouseAge','年齡',spouseYears()):input('spouseAge','年齡（歲）','number')
}
if(k==='name'||k==='eng'||k==='dob'){
const identity=$('.rail .identity');if(identity)identity.outerHTML=summary()
const mini=$('.identity.mini strong');if(mini)mini.textContent=(get('name')||get('eng')||'未填姓名')+' · #'+s.num
}
if($('#ef-income')){$('#ef-income').textContent=amount(['income','rent']);$('#ef-total').textContent=amount(['savings','stocks','houseval'])}
})
root.addEventListener('change',e=>{let k=e.target.dataset.key;if(e.target.dataset.choice){s.f[k]=e.target.value;render(true);if(get(k)==='其他')$('[data-key="'+k+'Other"]')?.focus();return}
if(/^(owner|due|prio|doc\d)/.test(k))render(true)})
root.addEventListener('click',e=>{
let b=e.target.closest('button[data-do]');if(!b)return
let [op,k]=b.dataset.do.split(':'),i=+k,keep=true,toast=''
switch(op){
case 'bankPicker':modal='bankPicker';break
case 'bankOption':
 s.f.bank=banks[i];modal=''
 if(s.f.bank!=='其他'){delete s.f.bankOther;if(s.ink)delete s.ink['field-bankOther']}
 render(true)
 if(s.f.bank==='其他')$('[data-key="bankOther"]')?.focus()
 return
case 'ink':{
 const {note:key,title}=b.dataset
 inkEdit={key,title,lines:copy(s.ink?.[key]?.lines||[]),dirty:false}
 modal='ink';break
}
case 'inkUndo':if(inkEdit.lines.pop())inkEdit.dirty=true;break
case 'inkClear':if(inkEdit.lines.length&&confirm('清除此欄的手寫內容？')){inkEdit.lines=[];inkEdit.dirty=true}break
case 'inkSave':{
 const {key,title,lines}=inkEdit
 s.ink||={}
 if(lines.length)s.ink[key]={title,lines};else delete s.ink[key]
 toast=lines.length?'已保存至「'+title+'」':'已清除此欄的筆跡'
 inkEdit=null;modal='';break
}
case 'person':
 worker=staff[i]
 for(const draft of Object.values(drafts))if(!submitted(draft))draft.f.rec=worker
 keep=false
 break
case 'draft':if(s.view!==0&&!getDraft())return flash('請返回前線登記儲存草稿');modal='draft';break
case 'saveDraft':case 'restoreDraft':case 'removeDraft':draftAction(op);return
case 'scan':case 'real':
 if(!readyForDetails())return
 if(submitted(s))return flash('此個案已提交，請使用「新增登記」')
 if(op==='scan'){modal='scan';break}
 if(current==='demo'&&!submitted(drafts.blank)&&(drafts.blank.services.length||drafts.blank.f.name||drafts.blank.f.eng))return flash('請切換到「空白登記」繼續，以保留已填資料')
 HKReader.start(vals=>{
  if(current==='demo'){
   const {services, f}=s
   drafts.blank=initial(true)
   current='blank';go(0);s.services=[...services];s.f.date=f.date
   s.step='main0';buildSteps()
  }
  applyIdentity(vals)
 });return
case 'phone':case 'pad':phone=op==='phone';break
case 'demo':case 'blank':{
 current=op==='demo'?'demo':'blank'
 if(current==='blank'&&submitted(drafts.blank))drafts.blank=initial(true)
 go(0)
 if(!submitted(s))s.f.rec=worker
 s.step='main0';keep=false;break
}
case 'front':go(0);keep=false;break
case 'board':filter='全部';group='';go(3);keep=false;break
case 'tasks':go(4);keep=false;break
case 'filter':filter=k;group='';break
case 'staff':group=group===staff[i]?'':staff[i];filter='全部';break
case 'job':target=Number(b.dataset.do.split(':')[2]);s=pool[i];which=s.num==='017'?'demo':'blank';s.who=worker;s.view=2;s.opened=-1;s.offline=offline;keep=false;break
case 'manage':if(offline)return flash('請先恢復連線再管理任務');s=copy(pool[i]);which=s.num==='017'?'demo':'blank';s.view=1;s.offline=false;s.expanded=-1;keep=false;break
case 'net':if(!navigator.onLine)return flash('裝置目前離線，連線後會自動更新');setOffline(!offline);return
case 'field':openField(k);return
case 'todo':case 'help':case 'nav':case 'all':case 'review':modal=op;break
case 'close':if(modal==='ink'&&inkEdit?.dirty&&!confirm('放棄尚未儲存的筆跡？'))return
inkEdit=null;modal='';break
case 'resetSign':
 signaturePads.get(s)[i]=[];s.signed[i]=false
 if(!s.signed[0]&&!s.signed[1])s.f.signdate=''
 break
case 'apply':applyIdentity(idSample);return
case 'pick':{
let v=b.dataset.val
if(b.dataset.multi==='1'){
let a=get(k)||[],ex=['沒有','暫無困難','沒有明顯不適']
s.f[k]=a.includes(v)?a.filter(x=>x!==v):ex.includes(v)?[v]:[...a.filter(x=>!ex.includes(x)),v]
}else s.f[k]=get(k)===v?'':v
if(k==='sex'&&s.view===0&&!s.seen.includes(0))s.seen.push(0)
if(k==='follow'&&v!==verbs[0][0]){
 const [n,j]=actionRoute[actions.indexOf(v)]
 if(s.f.follow.includes(v))s.f['action'+n]=verbs[n][j]
 else {const other=s.f.follow.map(a=>actionRoute[actions.indexOf(a)]).find(p=>p&&p[0]===n)
 if(other)s.f['action'+n]=verbs[n][other[1]];else delete s.f['action'+n]}
}
break}
case 'checkdoc':s.f['doc'+i]=['已收副本','已核對'].includes(get('doc'+i))?'未核對':'已核對';break
case 'next':showStep(currentStep+1);return
case 'prev':showStep(currentStep-1);return
case 'step':showStep(i);return

case 'svc':if(pool.some(r=>r.num===s.num&&r.services.includes(i))||s.jobs[i]?.logs.length)return flash('已提交主管，請保留這項服務')
s.services=has(i)?s.services.filter(x=>x!==i):[...s.services,i].sort();s.seen=s.seen.filter(n=>active().includes(n));s.sec=0;break

case 'assign':
if(!readyForDetails())return
if(!get('name').trim()&&!get('eng').trim()){openField('name');return flash('請先填寫姓名，或拍攝身份證')}
mark();modal='submit';break
case 'submit':{
if(!s.services.length)return flash('請選擇需要分配的跟進服務')
const record=snapshotForTeam()
record.f.rec=pool.find(x=>x.num===record.num)?.f.rec||pending[record.num]?.f.rec||worker
record.f.serial=record.num
record.review=reviewSections()
if(offline)pending[s.num]=record;else submitCase(record)
modal='';s.view=5;keep=false;break}
case 'back':s.view=0;keep=false;break
case 'due':s.expanded=s.expanded===i?-1:i;break
case 'suggest':s.services.filter(n=>s.jobs[n].state!=='已完成').forEach(n=>s.f['owner'+n]=staff[n]);toast='已按服務選好同事，仍可逐項修改';break
case 'give':s.services.filter(n=>s.jobs[n].state!=='已完成').forEach(n=>s.f['owner'+n]=k);modal='';break
case 'confirm':
if(offline)return flash('請先恢復連線')
if(!get('name').trim()&&!get('eng').trim())return flash('請先填寫姓名')
if(get('agree')==='不同意')return flash('長者未同意，暫停分配')
if(s.services.some(n=>!get('due'+n)))return flash('請填寫跟進限期')
modal='confirm';break
case 'send':
s.services.forEach(n=>{let j=s.jobs[n],owner=get('owner'+n);if(j.owner&&j.owner!==owner){j.state='待接手';s.audit.push(services[n]+' · '+j.owner+' → '+owner)}j.owner=owner})
if(offline)return flash('請先恢復連線')
pool[pool.findIndex(r=>r.num===s.num)]=s;focus=s.num;group='';filter='全部';go(3);toast='分配已更新 · 可切換前線查看任務';keep=false;break
case 'who':s.who=k;s.opened=-1;keep=false;break
case 'open':s.opened=s.opened===i?-1:i;break
case 'take':{if(offline)return flash('請先恢復連線再接手或更新任務')
let j=s.jobs[i]
if(j.state!=='跟進中'){j.logs.push({by:s.who,at:day(),txt:j.state==='待接手'?'已接手任務':'重新跟進'});j.state='跟進中';toast='已接手，可記錄跟進結果'}
else{modal='log:'+i;s.f['next'+i]||=day(2)}
break}
case 'save':{
let result=get('result'+i),j=s.jobs[i]
if(!result)return flash('請選擇本次結果')
if(result!=='已完成'&&!get('next'+i))return flash('請選擇下次跟進日期')
j.logs.push({by:s.who,at:day(),txt:[result,get('log'+i)].filter(Boolean).join(' · '),next:result==='已完成'?'':get('next'+i)})
if(result==='已完成')j.state=result
else s.f['due'+i]=get('next'+i)
for(let a of ['result','log','next'])delete s.f[a+i]
modal='';toast='已加入跟進記錄';break}
}
render(keep);if(toast)flash(toast)
})
function setOffline(value){
 if(offline===value)return
 offline=value;s.offline=value
 const n=Object.keys(pending).length
 if(!offline){Object.values(pending).forEach(submitCase);pending={}}
 render(true)
 flash(offline?'已離線 · 可用「本機草稿」儲存':n?'已模擬同步 '+n+' 份登記':'已恢復連線')
}
window.addEventListener('offline',()=>setOffline(true))
window.addEventListener('online',()=>setOffline(false))
function wipeAll(){inkEdit=null;s=initial(false);current=which='blank';drafts={demo:s,blank:initial(true)};s=drafts.blank;pending={};pool=[];modal='';render()}
$('#wipe').onclick=()=>{if(confirm('清除本頁全部試用資料、記錄及本機草稿，重新載入示例？')){try{localStorage.removeItem(storageKey)}catch{}wipeAll();location.reload()}}
window.addEventListener('pagehide',wipeAll)
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
render()
})()
