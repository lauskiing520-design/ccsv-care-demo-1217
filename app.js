(()=>{
const root=document.getElementById('elder-flow'), $=x=>root.querySelector(x), ui=$('.ef-ui'),dev=$('.ef-device')
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths={"check":"M4 12l5 5L20 6","tablet":"M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M11 18h2","smartphone":"M7 2h10q1 0 1 1v18q0 1-1 1H7q-1 0-1-1V3q0-1 1-1M11 19h2","wifi":"M2 8q10-9 20 0M5 12q7-6 14 0M9 16q3-3 6 0M12 19v.5","wifi-off":"M3 3l18 18M2 8l3-2M10 4q7-1 12 4M5 12l3-2M16 10l3 2M9 16q3-3 6 0M12 19v.5","list-checks":"M3 6l2 2 4-5M12 6h9M3 15l2 2 4-5M12 15h9","contact":"M2 4h20v16H2zM6 15q3-4 6 0M7 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0M15 9h4m-4 4h3","house":"M2 11l10-9 10 9M5 9v12h5v-7h4v7h5V9","eye":"M2 12Q12-4 22 12Q12 28 2 12M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0","hospital":"M4 21V3h16v18H4M12 6v6m-3-3h6m-5 12v-5h4v5","landmark":"M2 9l10-6 10 6H2M5 12v6m7-6v6m7-6v6M2 21h20","clipboard-list":"M8 5H4v16h16V5h-4M9 3h6v4H9zM8 12h8m-8 4h6","hand-heart":"M12 12L6 6Q4 0 12 4Q20 0 18 6ZM2 14h6l4 2h5q1 1-1 2h-6m7-2 4-2q3 0 0 3l-7 5-9-3H2","calculator":"M5 2h14v20H5zM8 6h8M8 11h.1m4 0h.1m4 0h.1M8 15h.1m4 0h.1m4 0v3M8 18h.1m4 0h.1","files":"M8 3h10l3 3v12H8zM4 7v15h12M11 9h6m-6 4h5","pen-line":"M3 17L17 3q4-2 4 3L7 20l-5 1zM15 5l4 4M13 21h9","footprints":"M6 5a3 3 0 0 1 6 0l-1 6H6zM6 14h5v1a2.5 2.5 0 0 1-5 0zM15 10a3 3 0 0 1 6 0l-1 6h-5zM15 19h5a2.5 2.5 0 0 1-5 0z","person-standing":"M9 4a2 2 0 1 0 4 0a2 2 0 1 0-4 0M5 21l5-7 1-6-5 2-2 4M11 8l3 4 6-1v10M10 14l5 7","accessibility":"M9 4a2 2 0 1 0 4 0a2 2 0 1 0-4 0M10 8v6h7l3 6 2-1M10 10h5M7 10a6 6 0 1 0 8 8","bed":"M2 5v15m0-4h20m0 4v-8q0-3-4-3h-7v7m-6-5a2 2 0 1 0 4 0a2 2 0 1 0-4 0","wallet":"M21 8H5q-4-1 0-4h13v4M3 6v14h18V8M21 12h-6v4h6","arrow-right":"M3 12h18m-7-7 7 7-7 7","chevron-left":"M15 5l-7 7 7 7","chevron-right":"M9 5l7 7-7 7","chevron-down":"M5 8l7 7 7-7","chevron-up":"M5 15l7-7 7 7","list":"M3 5h18M3 12h18M3 19h18","user":"M8 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21q1-13 16 0","users":"M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0M2 20q2-12 14 0M17 4q6 4 0 7m1 4 4 5","scan-line":"M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M3 12h18","cloud-off":"M2 2l20 20M7 7q-10 8 0 11h10M11 5q7-2 7 5 5 0 4 6"}
const icon=(i,n=18)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${paths[i]||paths.check}"/></svg>`
const btn=(label,a,c='',attr='')=>`<button type="button" data-do="${a}" class="cursor-interaction ${c}" ${attr}>${label}</button>`
const logo=`<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true"><rect width="36" height="36" rx="11" fill="var(--brand)"/><g fill="var(--on)"><circle cx="18" cy="10" r="4"/><path d="M6 14Q17 14 17 28Q6 27 6 14M30 14Q19 14 19 28Q30 27 30 14"/></g></svg>`
const portrait=`<svg width="45" height="45" viewBox="0 0 60 60" aria-hidden="true"><clipPath id="ef-portrait"><circle cx="30" cy="30" r="30"/></clipPath><g clip-path="url(#ef-portrait)"><path fill="#f7e3bd" d="M0 0h60v60H0z"/><circle cx="39" cy="12" r="10" fill="#97a8af"/><circle cx="30" cy="26" r="20" fill="#9eafb8"/><path fill="#32837e" d="M5 64q2-20 25-20t25 20"/><path fill="#fac99e" d="M24 41h12v5q-6 11-12 0z"/><rect x="11" y="27" width="38" height="9" rx="5" fill="#f4b991"/><rect x="15" y="12" width="30" height="34" rx="14" fill="#ffd4ad"/><path fill="#d6e0e1" d="M12 26Q10 6 29 6T48 27Q35 24 30 14Q25 24 12 26"/><g stroke="#45474b" fill="none" stroke-width="1.4"><circle cx="23" cy="30" r="5.6"/><circle cx="37" cy="30" r="5.6"/><path d="M29 30h2m-5 8q4 4 8 0"/></g><g fill="#45474b"><circle cx="23" cy="30" r="1.4"/><circle cx="37" cy="30" r="1.4"/></g></g></svg>`
const services=['眼科檢查','內地就醫','CCSV 社區券','長生津'], symbols=['eye','hospital','hand-heart','wallet'], staff=['Karen 陳','阿樂','May 林','何姑娘'], verbs=[['安排眼科覆診','聯絡長者覆核檢查結果','安排手術評估'],['安排參觀團','預約內地眼科就診','確認陪同安排'],['轉介社工安排統一評估','聯絡現有社工遞交申請','跟進服務券申請'],['補齊銀行文件','協助填寫及遞交 SSA-1','查詢申請進度']]
const names=['辦理項目','身份及聯絡','家庭及住址','眼科檢查','內地就醫','津貼及銀行','統一評估','照顧需要','入息及資產','文件核對','聲明及簽署'],icons=['list-checks','contact','house','eye','hospital','landmark','clipboard-list','hand-heart','calculator','files','pen-line']
const day=(n=0)=>{let d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const idSample={name:'陳美蘭',eng:'CHAN MEI LAN',sex:'女',dob:'1948-04-16',id:'DEMO •••• (8)'}
function initial(blank){
return {num:blank?'018':'017',services:blank?[]:[0,2,3],sec:blank?0:7,view:0,offline:false,seen:blank?[]:[0,1,2,3,5,6],f:{date:day(),rec:staff[0],source:'社區活動',...(blank?{}:{...idSample,mobile:'6XXX 8123',address:'九龍・示範邨',live:'與家人同住',count:'2',house:'公屋',marry:'喪偶',contact:'陳小姐',relation:'女兒',tel:'9XXX 7035',sym:['視力模糊'],left:'0.4',right:'0.6',screen:'懷疑白內障',side:'左眼',advice:'進一步檢查',allow:['高齡津貼'],assess:'未做過',worker:'沒有',wait:['沒有'],walk:'拐杖／助行架',help:['沐浴','煮食／買餸'],carer:'子女',want:['家居照顧'],doc0:'已收副本',doc3:'待補',doc4:'待補',doc5:'已核對',handoff:'下午致電女兒，確認上門時間。'})},jobs:{},sent:false,queue:false,who:'',opened:-1,signed:{},audit:[]}}
let s=initial(false),phone=window.innerWidth<700,modal='',msg='',timer,errors='',drafts={},which='demo'
const has=i=>s.services.includes(i), active=()=>[0,1,2,...(has(0)?[3]:[]),...(has(1)?[4]:[]),...(has(2)||has(3)?[5]:[]),...(has(2)?[6,7]:[]),...(has(2)||has(3)?[8]:[]),9,10]
const docs=()=>['長者身份證',s.f.marry==='已婚'?'配偶身份證':null,has(1)?'回鄉證':null,'住址證明（近三個月）',has(3)?'銀行存摺首頁':null,has(0)?'眼科覆診紙':null,has(3)||has(2)?'近三個月銀行月結單':null,has(2)?'醫療報告':null]
const missing=()=>docs().filter((v,i)=>v&&s.f['doc'+i]==='待補')
const get=k=>s.f[k]??'',name=()=>esc(get('name')||get('eng')||'未填姓名')
function age(){let a=get('dob');if(!a)return '';let n=+day().slice(0,4)-Number(a.slice(0,4))-(day().slice(5)<a.slice(5)?1:0);return n>=0&&n<130?n+' 歲':''}
const input=(k,t,type='text',ph='')=>`<label>${t}<input autocomplete="off" data-key="${k}" type="${type}" ${type==='number'?'min="0" step="any"':''} placeholder="${ph}" value="${esc(get(k))}" maxlength="80"></label>`
const note=(k,t,ph='')=>`<label class="block">${t}<textarea data-key="${k}" rows="2" maxlength="240" placeholder="${ph}">${esc(get(k))}</textarea></label>`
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
function quickScan(){return '<div class="ocrQuick">'+btn(icon('scan-line')+' 拍攝身份證','real','primary')+'<small data-ocr-status>'+HKReader.status+'</small></div>'}
function form(){
let f=s.f
switch(s.sec){
case 0:return `<div class="qtitle">本次辦理項目 <small>可多選，共用同一份基本資料</small></div><div class="tiles">${services.map((x,i)=>btn(icon(symbols[i])+x+(has(i)?'<span class="mark">'+icon('check')+'</span>':''),'svc:'+i,has(i)?'chosen':'','aria-pressed="'+has(i)+'"')).join('')}</div>`+q('source','登記場景','社區活動|上門家訪|電話跟進')+grid(input('date','檢查／探訪日期','date'),select('rec','負責職員／義工',staff))+note('event','地點／活動名稱')
case 1:return quickScan()+(s.services.length?'':btn('選擇辦理項目','sec:0','chosen pill')+' ')+btn('試填虛構示例','scan','pill')+grid(input('name','中文姓名'),input('eng','英文姓名'),input('id','香港身份證號碼'),input('dob','出生日期','date'))+q('sex','性別 <small id="ef-age">'+age()+'</small>','男|女')+grid(input('mobile','手提電話','tel'),input('home','住宅電話','tel'))+q('pass','回鄉證狀況','有效|沒有|已過期')+(f.pass==='有效'?input('expiry','有效期至','month'):'')
case 2:return input('address','居住地址','text','屋苑、大廈、樓層及單位')+q('live','居住狀況','獨居|兩老同住|與家人同住')+(f.live==='與家人同住'?input('count','同住總人數','number'):'')+q('house','房屋類型','公屋|居屋|私人樓宇|劏房／板間房')+q('marry','婚姻狀況','單身／未婚|已婚|喪偶|離婚／分居')+(f.marry==='已婚'?grid(input('spouse','配偶姓名'),input('sid','配偶身份證'),input('sdob','配偶出生日期','date')):'')+'<h3 class="rule">第二聯絡人／代理人</h3>'+grid(input('contact','姓名'),input('relation','關係'),input('tel','聯絡電話','tel'))
case 3:return q('sym','眼部不適','沒有明顯不適|視力模糊|畏光／眩光|眼乾／流眼水|眼痛／痕癢|飛蚊／黑影|其他',true)+(f.sym?.includes('其他')?input('other','其他不適'):'')+grid(input('left','左眼視力','text','例如 0.5'),input('right','右眼視力','text','例如 0.5'))+q('screen','白內障篩查','正常|懷疑白內障')+(f.screen==='懷疑白內障'?q('side','懷疑患眼','左眼|右眼|雙眼'):'')+q('advice','檢查建議','定期觀察|進一步檢查|手術評估')+q('history','曾確診白內障','沒有|左眼|右眼|雙眼')+q('surgery','曾做白內障手術','沒有|左眼|右眼|雙眼')+(f.surgery&&f.surgery!=='沒有'?input('year','手術年份'):'')+q('ill','其他病史','青光眼|黃斑病變|高血壓|糖尿病',true)+input('hawait','醫管局眼科排期（年）','number')+note('eyeNote','檢查備註')
case 4:return q('visit','參與意向','醫院參觀團|就診／手術|兩者都有興趣|暫不考慮')+(f.visit==='暫不考慮'?'':q('escort','陪同安排','自行前往|義工協助|家屬陪同')+(f.escort==='家屬陪同'?grid(input('companion','陪同人姓名'),input('cphone','電話','tel')):'')+note('hospital','醫院及預約要求'))
case 5:return q('allow','現正領取津貼','沒有|高齡津貼|長者生活津貼|綜援|傷殘津貼',true)+(f.allow?.includes('傷殘津貼')?q('disability','傷殘津貼級別','普通|高額'):'')+(has(3)?'<h3 class="rule">長者個人銀行戶口</h3>'+grid(input('bank','銀行名稱'),input('account','戶口號碼','text','只用虛構資料')):'')+note('allowNote','津貼備註')
case 6:return q('assess','曾做社署統一評估？','未做過|已做過|不確定')+(f.assess==='已做過'?input('assessdate','評估日期','month'):'')+q('wait','目前輪候服務','沒有|日間護理中心|家居照顧服務|護理安老院／護養院',true)+q('worker','有跟進社工嗎？','沒有|有')+(f.worker==='有'?grid(input('workername','社工姓名'),input('agency','機構／醫院'),input('workerphone','社工電話','tel')):'')+note('referral','轉介備註')
case 7:return q('walk','行動能力','自行步行|拐杖／助行架|輪椅|長期臥床',false,['footprints','person-standing','accessibility','bed'])+q('help','哪些活動需要協助？','沐浴|穿衣|如廁|進食|煮食／買餸|認知／健忘|暫無困難',true)+q('carer','主要照顧者','沒有|配偶|子女|外傭|其他')+(f.carer==='配偶'?input('carerage','配偶年齡','number'):f.carer==='其他'?input('carerother','其他照顧者'):'')+q('want','期望的服務模式','家居照顧|日間護理|混合模式|輔助科技租借',true)+((f.want||[]).some(x=>['家居照顧','混合模式'].includes(x))?q('homehelp','上門服務項目','護理|復康|沐浴|送飯|清潔',true):'')+note('careNote','其他照顧需要')
case 8:return (has(2)?grid(input('family','同住核心家庭人數（含本人）','number'),input('members','成員姓名及關係')):'')+'<h3 class="rule">每月入息 · 港元</h3>'+grid(input('income','工作／退休金／長俸','number'),input('rent','租金／年金／其他','number'))+'<div class="note block">每月合計　<strong id="ef-income">'+amount(['income','rent'])+'</strong></div><h3 class="rule">資產淨值 · 港元</h3>'+grid(input('savings','銀行存款／定期','number'),input('stocks','股票／基金／保險現金價值','number'),input('houseval','非自住物業','number'))+'<div class="note block">資產合計　<strong id="ef-total">'+amount(['savings','stocks','houseval'])+'</strong></div>'
case 9:return '<div class="note">標記「待補」的文件會列入交接清單。</div>'+docs().map((x,i)=>x?`<div class="doc"><span>${x}</span>${select('doc'+i,'',['未核對','已核對','已收副本','待補','不適用'])}</div>`:'').join('')+note('docNote','文件備註')
case 10:return '<div class="note">示範聲明 · 只供試用<br>本人同意服務團隊就所選項目使用本人提供的個人、健康及家庭資料作評估、申請和跟進。此示範不構成正式授權。</div>'+q('agree','已向長者說明資料用途','同意|稍後確認|不同意')+q('signer','簽署人','長者本人|家屬／受委人')+(f.signer==='家屬／受委人'?input('signrelation','代簽人與長者關係'):'')+grid(input('signdate','簽署日期','date'),input('witness','見證職員／義工'))+['申請人／受委人','見證人'].map((x,i)=>`<div class="block">${btn(icon('pen-line')+x+(s.signed[i]?' · 已試簽':' · 模擬簽署'),'sign:'+i,'full '+(s.signed[i]?'chosen':''))}</div>`).join('')
}}
function initJobs(){
for(let i of s.services){
if(!s.jobs[i])s.jobs[i]={logs:[],state:'待接手'}
for(let [key,val] of Object.entries({owner:'待分配',due:day(1),prio:'一般',action:verbs[i][i===2&&get('worker')==='有'?1:0]}))s.f[key+i]??=val
}}
const summary=()=>`<div class="identity">${which==='demo'?portrait:'<span class="badge">'+icon('user')+'</span>'}<div><strong>${name()}</strong><br><small>${[get('sex'),age(),'#'+s.num].filter(Boolean).join(' · ')}</small></div></div>`
function nav(){return active().map((v,i)=>btn(icon(icons[v])+names[v]+(s.seen.includes(v)?'<span class="done">'+icon('check',15)+'</span>':''),'sec:'+v,'navitem '+(v===s.sec?'picked':''))).join('')}
const assignees=()=>[...new Set(s.services.map(i=>get('owner'+i)).filter(x=>x&&x!=='待分配'))]
const unassigned=()=>s.services.filter(i=>get('owner'+i)==='待分配')
const need=()=>[!get('name')&&!get('eng')?'姓名':'',!get('mobile')&&!get('home')&&!get('tel')?'聯絡電話':'',!s.signed[0]||!s.signed[1]||get('agree')!=='同意'?'簽署待確認':'',...missing()].filter(Boolean)
const copy=o=>JSON.parse(JSON.stringify(o))
let current='demo',worker=staff[0],filter='全部',group='',focus='',offline=false,pool=[],pending={},target=-1
drafts={demo:s,blank:initial(true)}
function demoCase(num,label,service,person,days,stage,action,remark){
let old=s;s=initial(true);s.num=num;s.services=[service];Object.assign(s.f,{name:label,mobile:'6XXX ••'+num.slice(-2),handoff:remark,agree:'同意',source:'上門家訪',rec:staff[1]});s.signed={0:true,1:true}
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
return `<div class="row apart top"><h2>我的任務</h2><small>選擇前線同事試用</small></div><div class="chips">${staff.map((x,i)=>btn(x+' · '+all.filter(t=>t.owner===x&&t.state!=='已完成').length,'person:'+i,x===worker?'chosen':'')).join('')}</div>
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
let fields=[['症狀','sym'],['左眼','left'],['右眼','right'],['篩查','screen'],['建議','advice'],['備註','eyeNote']]
if(i===1)fields=[['意向','visit'],['陪同','escort'],['預約','hospital']]
if(i===2)fields=[['評估','assess'],['社工','worker'],['行動','walk'],['需要協助','help'],['照顧者','carer'],['服務模式','want'],['上門項目','homehelp'],['備註','careNote']]
if(i===3)fields=[['現領津貼','allow'],['備註','allowNote']]
return fields.filter(x=>String(get(x[1]))).map(([k,v])=>k+' · '+esc([get(v)].flat().join('、'))).join('<br>')||'尚未填寫此項資料'
}
function inbox(){
let ids=[target]
return `<div class="row apart"><h2>任務詳情</h2><strong>${worker}</strong></div>
${ids.map(i=>{
const j=s.jobs[i],open=s.opened===i
return `<div class="box"><div class="row apart"><div class="row"><span class="badge">${icon(symbols[i])}</span><h3>${name()} · ${services[i]}</h3></div><span class="tag ${j.state==='待接手'?'amber':''}">${s.who==='待分配'?s.who:j.state}</span></div>
<div class="block"><strong>${get('action'+i)}</strong><br><small>${get('prio'+i)} · 限期 ${esc(get('due'+i))}</small></div>
${s.who==='待分配'?btn('去分配','assign','block'):`<div class="note block summary">${esc(get('mobile')||get('home')||'未留電話')} ${get('contact')?' · '+esc(get('relation'))+' '+esc(get('contact'))+' '+esc(get('tel')):''}<br>${esc(get('handoff')||'未留交接備註')}${need().length?'<div class="warning">待辦 · '+need().join('、')+'</div>':''}</div>
${btn((open?'收起':'查看')+'服務資料 '+icon(open?'chevron-up':'chevron-down'),'open:'+i,'plain link')}
${open?'<div class="summary">'+detail(i)+'</div>':''}
${j.logs.map(l=>`<div class="history"><small>${esc(l.by)} · ${esc(l.at)}</small><div class="summary">${esc(l.txt)}</div>${l.next?'<strong>下次跟進 '+esc(l.next)+'</strong>':''}</div>`).join('')}
${j.state!=='已完成'?btn(icon(j.state==='待接手'?'check':'pen-line')+(j.state==='待接手'?'接手任務':'記錄跟進'),'take:'+i,'primary full block'):btn('重新跟進','take:'+i,'full block')}`}</div>`
}).join('')}`
}
function overlay(){
if(!modal)return ''
let [kind,index]=modal.split(':'),i=+index,body='',title=''
switch(kind){
case 'help':title='試用說明';body='<p class="note">這是互動原型，全部資料均屬虛構。相片只在本機處理，請用本人或已獲授權的證件。重新整理會重設今次試用。</p><h3 class="block">填寫資料</h3><p>用示例個案試選照顧需要，或選「空白登記」從頭開始。可隨時用目錄跳到其他部分。</p><h3 class="block">分配跟進</h3><p>前線按「交給主管」，切換至「主管看板」，選取個案後按「按服務分配」或「全部交給一人」，亦可逐項改動同事、下一步和限期。</p><h3 class="block">接手任務</h3><p>確認分配後，選「查看前線任務」，點同事姓名和「查看任務」，再選「接手任務」和「記錄跟進」。</p><p class="hint block">「拍攝身份證」支援本機 OCR。簽署、提交與同步為模擬，不會發出通知。</p>'+btn('繼續試用','close','primary full block');break
case 'submit':title='核對登記';body=summary()+s.services.map(n=>'<div class="doc">'+services[n]+'</div>').join('')+'<div class="note block">待辦 · '+(need().join('、')||'無')+'<br>此為內部跟進示範，未完成資料可稍後補填。</div>'+note('handoff','交接備註')+btn(offline?'離線暫存':'確認交給主管','submit','primary full block');break
case 'nav':title='跳至其他部分';body=nav();break
case 'review':title='登記核對';body=`<div class="note">${summary()}<div class="block">${esc(get('mobile')||get('home'))}</div></div>`+s.services.map(k=>`<div class="rule"><strong>${services[k]}</strong><p>${detail(k)}</p></div>`).join('')+'<div class="rule hint">前線已查看的部分</div>'+s.seen.map(n=>names[n]).join('、');break
case 'scan':title='模擬辨識結果';body=`<div class="note"><div class="row">${portrait}<strong>陳美蘭　CHAN MEI LAN</strong></div><div class="block">女　1948-04-16　DEMO •••• (8)</div></div><p class="hint block">只使用虛構樣本，套用後可逐欄修正。</p>`+btn('確認並填入 5 項','apply','primary full block');break
case 'all':title='所有項目交給同一人';body=staff.map(x=>btn(icon('user')+x,'give:'+x,'full block')).join('');break
case 'sign':title='模擬簽署 · 請畫記號';body='<canvas width="900" height="300" aria-label="試畫記號"></canvas><div class="row apart block">'+btn('清除','clear')+btn('確認試簽','signed:'+i,'primary')+'</div>';break
case 'log':title='記錄跟進 · '+services[i];body=`<strong>${name()}　${s.who}</strong>`+q('result'+i,'本次結果','已聯絡|未接聽|等候文件|已完成')+note('log'+i,'跟進內容','例如，女兒下星期補交文件')+(get('result'+i)!=='已完成'?input('next'+i,'下次跟進日期','date'):'')+btn('儲存記錄','save:'+i,'primary full block');break
case 'confirm':title='確認分配';body=s.services.map(k=>`<div class="doc"><span>${services[k]}<br><small>${get('action'+k)}</small></span><strong>${get('owner'+k)}</strong></div>`).join('')+`<div class="note block">${unassigned().length?'有 '+unassigned().length+' 項留在待分配清單。':''}${s.offline?'離線時同事尚未收到任務。':'這次只模擬派發，不會通知真人。'}</div>`+btn(s.offline?'離線暫存安排':'確認並返回看板','send','primary full block');break
}
return `<div class="sheet"><div class="drawer" role="dialog" aria-label="${title}"><div class="row apart top"><h3>${title}</h3>${btn('關閉','close','plain')}</div>${body}</div></div>`
}
let drawn=false
function draw(){
let canvas=$('canvas');if(!canvas)return
let ctx=canvas.getContext('2d'),down=false;drawn=false
ctx.lineWidth=5;ctx.strokeStyle=getComputedStyle(root).getPropertyValue('color');ctx.lineCap='round'
canvas.onpointerdown=e=>{down=true;canvas.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(e.offsetX*900/canvas.clientWidth,e.offsetY*300/canvas.clientHeight)}
canvas.onpointermove=e=>{if(down){drawn=true;ctx.lineTo(e.offsetX*900/canvas.clientWidth,e.offsetY*300/canvas.clientHeight);ctx.stroke()}}
canvas.onlostpointercapture=()=>down=false
}
function flash(txt){$('.alert')?.remove();clearTimeout(timer);let el=document.createElement('div');el.className='alert';el.role='status';el.textContent=txt;ui.append(el);timer=setTimeout(()=>el.remove(),2600)}
function render(keep=false){
let top=keep?$('.scroll')?.scrollTop||0:0,rail=keep?$('.rail')?.scrollTop||0:0
dev.classList.toggle('phone',phone)
let manager=[1,3].includes(s.view)
$('.ef-tools').innerHTML=`<div class="switch">${btn(icon('tablet')+' iPad','pad',!phone?'active':'')}${btn(icon('smartphone')+' 手機','phone',phone?'active':'')}</div><div class="switch roles">${btn(icon('user')+' 前線','front',manager?'':'active')}${btn(icon('landmark')+' 主管看板','board',manager?'active':'')}</div>${btn(icon(offline?'wifi-off':'wifi')+(offline?'離線':'連線'),'net','pill '+(offline?'amber':''))}${btn('說明','help','pill')}`
let list=active(),pos=list.indexOf(s.sec),end=pos===list.length-1
let content,foot,aside=''
if(s.view===0){
aside=`<div class="rail">${summary()}<div class="hint">登記目錄 <span>已看 ${list.filter(n=>s.seen.includes(n)).length} / ${list.length}</span></div>${nav()}</div>`
content=(s.sec===0||(current==='demo'&&s.sec===7)?quickScan():'')+`<div class="row apart top"><h2>${names[s.sec]}</h2><span class="tag">${s.sec===7||s.sec===6?'CCSV · ':''}${pos+1} / ${list.length}</span></div>${form()}`
foot=btn('目錄','nav','mini plain')+(pos?btn('上一節','prev','wide'):'')+(!end?btn('下一節','next','push'):'')+btn(offline?'暫存待交':pool.some(r=>r.num===s.num)?'更新登記':'交給主管','assign','primary '+(end?'push':''))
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
content=`<div class="note tint"><h2>${pending[s.num]?'已暫存，等候連線':'已提交主管'}</h2><div class="block">${summary()}</div></div><div class="block">${pending[s.num]?'目前離線，恢復連線後才會出現在主管看板。':'主管可以在看板分配以下服務，前線同事可在「我的任務」接手。'}</div>${s.services.map(n=>'<div class="doc"><strong>'+services[n]+'</strong><span class="tag">'+(pending[s.num]?'待同步':pool.find(r=>r.num===s.num)?.f['owner'+n]||'待分配')+'</span></div>').join('')}`
foot=btn('返回登記','front')+(offline?btn('恢復連線並同步','net','primary push'):btn('切換主管看板','board','primary push'))
}else{
content=inbox()
foot=btn('我的任務','tasks')+btn('查看主管看板','board','push')
}
ui.innerHTML=`<div class="bar"><div class="brand">${logo}同行 <small class="wide">長者服務</small></div>
${manager?'<strong>主管 · 個案管理</strong>':'<div class="row subnav">'+btn('示例個案','demo','pill '+(s.view===0&&current==='demo'?'chosen':''))+btn('空白登記','blank','pill '+(s.view===0&&current==='blank'?'chosen':''))+btn('我的任務','tasks','pill '+([2,4].includes(s.view)?'chosen':''))+'</div>'}</div>
<div class="frame">${aside}<div class="main">${!s.view?`<div class="mini identity apart"><strong>${name()} · #${s.num}</strong><small>${offline?'離線 · ':''}示範草稿</small></div>`:''}
<div class="scroll"><div class="pad">${content}</div></div><div class="actions">${foot}</div></div></div>${overlay()}`
$('.scroll').scrollTop=top
if($('.rail')){$('.rail').scrollTop=rail;const item=$('.rail .picked');if(item&&item.offsetTop+item.clientHeight>$('.rail').clientHeight+$('.rail').scrollTop+55)$('.rail').scrollTop=item.offsetTop-220}
draw()
}
function mark(){if(!s.seen.includes(s.sec))s.seen.push(s.sec)}

function goto(i){mark();s.sec=i;s.view=0;modal=''}
root.addEventListener('input',e=>{
let el=e.target,k=el.dataset.key;if(!k)return
s.f[k]=el.value
if($('#ef-age'))$('#ef-age').textContent=age()
if($('#ef-income')){$('#ef-income').textContent=amount(['income','rent']);$('#ef-total').textContent=amount(['savings','stocks','houseval'])}
})
root.addEventListener('change',e=>{let k=e.target.dataset.key;if(/^(owner|due|prio)/.test(k))render(true)})
root.addEventListener('click',e=>{
let b=e.target.closest('button[data-do]');if(!b)return
let [op,k]=b.dataset.do.split(':'),i=+k,keep=true,toast=''
switch(op){
case 'real':
if(pool.some(r=>r.num==='018')||pending['018'])return flash('已有個案提交，請先清除本頁資料再試新證件')
HKReader.start(vals=>{
 current='blank';go(0);Object.assign(s.f,vals);s.sec=1;s.seen=s.seen.filter(n=>n!==1)
 render();flash('已填入空白登記，請核對並選擇辦理項目')
});return
case 'phone':case 'pad':phone=op==='phone';break
case 'demo':case 'blank':current=op;go(0);keep=false;break
case 'front':go(0);keep=false;break
case 'board':filter='全部';group='';go(3);keep=false;break
case 'tasks':go(4);keep=false;break
case 'person':worker=staff[i];keep=false;break
case 'filter':filter=k;group='';break
case 'staff':group=group===staff[i]?'':staff[i];filter='全部';break
case 'job':target=Number(b.dataset.do.split(':')[2]);s=pool[i];which=s.num==='017'?'demo':'blank';s.who=worker;s.view=2;s.opened=-1;s.offline=offline;keep=false;break
case 'manage':if(offline)return flash('請先恢復連線再管理任務');s=copy(pool[i]);which=s.num==='017'?'demo':'blank';s.view=1;s.offline=false;s.expanded=-1;keep=false;break
case 'net':offline=!offline;s.offline=offline;if(!offline){let n=Object.keys(pending).length;Object.values(pending).forEach(submitCase);pending={};toast=n?'已同步 '+n+' 份登記':'已恢復模擬連線'}else toast='模擬離線 · 登記可暫存';break
case 'help':case 'nav':case 'scan':case 'all':case 'review':modal=op;break
case 'close':modal='';break
case 'sign':modal='sign:'+i;break
case 'clear':drawn=false;$('canvas').getContext('2d').clearRect(0,0,900,300);return
case 'signed':if(!drawn)return flash('請先畫一個測試記號');s.signed[i]=true;s.f.signdate||=day();modal='';break
case 'apply':Object.assign(s.f,idSample);modal='';toast='已填入 5 項示範資料，請核對';break
case 'pick':{
let v=b.dataset.val
if(b.dataset.multi==='1'){
let a=get(k)||[],ex=['沒有','暫無困難','沒有明顯不適']
s.f[k]=a.includes(v)?a.filter(x=>x!==v):ex.includes(v)?[v]:[...a.filter(x=>!ex.includes(x)),v]
}else s.f[k]=get(k)===v?'':v
break}
case 'svc':if(pool.some(r=>r.num===s.num&&r.services.includes(i))||s.jobs[i]?.logs.length)return flash('已提交主管，請保留這項服務')
s.services=has(i)?s.services.filter(x=>x!==i):[...s.services,i].sort();break
case 'prev':case 'next':case 'sec':
if(op==='next'&&s.sec===0&&!s.services.length)return flash('請先選擇辦理項目')
goto(op==='sec'?i:active()[active().indexOf(s.sec)+(op==='next'?1:-1)]);keep=false;break
case 'assign':
if(!s.services.length){goto(0);render();return flash('請先選擇辦理項目')}
if(!get('name').trim()&&!get('eng').trim()){goto(1);render();return flash('請先填寫姓名，或拍攝身份證')}
if(get('agree')==='不同意')return flash('長者未同意，暫停提交')
mark();modal='submit';break
case 'submit':if(offline)pending[s.num]=copy(s);else submitCase(s);modal='';s.view=5;keep=false;break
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
pool[pool.findIndex(r=>r.num===s.num)]=s;focus=s.num;worker=assignees()[0]||worker;group='';filter='全部';go(3);toast='分配已更新 · 可切換前線查看任務';keep=false;break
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
function wipeAll(){s=initial(false);current=which='demo';drafts={demo:s,blank:initial(true)};pending={};pool=[];modal='';render()}
$('#wipe').onclick=()=>{if(confirm('清除本頁全部試用資料及記錄，重新載入示例？')){wipeAll();location.reload()}}
window.addEventListener('pagehide',wipeAll)
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
render()
})()
