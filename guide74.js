const tr63=(z,e,h=e,a=e,v=e)=>({zh:z,en:e,hi:h,ar:a,vi:v}[lang]||e)
const cats63=()=>[tr63('步骤不清楚','Unclear steps','अस्पष्ट चरण'),tr63('技术内容错误','Technical error','तकनीकी त्रुटि'),tr63('动画问题','Animation','एनिमेशन'),tr63('模拟器问题','Simulator','सिम्युलेटर'),tr63('翻译问题','Translation','अनुवाद'),tr63('资料缺失','Missing information','अधूरी जानकारी'),tr63('卡顿或加载失败','Slow or broken page','धीमा पेज'),tr63('其他建议','Other suggestions','अन्य सुझाव','اقتراحات أخرى','Góp ý khác')]
const fbName=()=>tr63('意见反馈','Feedback','प्रतिक्रिया','ملاحظات','Phản hồi')
const live70=typeof location!=='undefined'&&false&&location.search!=='?preview'
const api63=async(path,opts={})=>{if(location.protocol==='file:')throw Error('offline')
let res=await fetch((location.hostname==='maxsahong-arch.github.io'?'https://senergy-installer-inbox-max.energeticdock512.chatgpt.site/api/':live70&&path!=='team'?'/api/live/':'/api/')+path,{...opts,...(location.hostname==='maxsahong-arch.github.io'?{}:{headers:{'x-guide':'63'},cache:'no-store'})});if(!res.ok)throw Error(res.status);return res.json()}
function context63(){return [route,system(),method?stage():route.startsWith('quick')?page+1:route==='kit'?tab:window.proStep63||''].join(' / ').slice(0,140)}
function panel63(html){let d=$('#dlg');if(d.open){d.onclose?.();d.onclose=null}d.onclose=null;d.className='panel63';d.innerHTML='<button class="x63" aria-label="Close" onclick="this.parentNode.close()">×</button>'+html;if(!d.open)d.showModal();return d}
function feedback63(){
 let d=panel63(`<form id="fb63" class="stack"><h2>${fbName()}</h2><small dir="ltr">V7.4 · ${esc(context63())} · ${lang}</small>
 <b>${tr63('这一步对你有帮助吗？','How helpful was this step?','यह चरण कितना उपयोगी था?','هل كانت هذه الخطوة مفيدة؟','Bước này hữu ích không?')}</b>
 <div class="rate63">${[1,2,3,4,5].map(i=>`<label><input type="radio" name="score" value="${i}" required><span>${i} ★</span></label>`).join('')}</div>
 <select name="category">${cats63().map((x,i)=>`<option value="${i}" ${i===7?'selected':''}>${x}</option>`).join('')}</select>
 <textarea name="message" rows="3" maxlength="1500" placeholder="${tr63('哪里遇到了困难？希望如何改进？','What happened? What would help?','क्या सुधार किया जा सकता है?')}"></textarea>
 <input name="contact" maxlength="120" placeholder="${tr63('联系方式（选填）','Contact (optional)','संपर्क (वैकल्पिक)')}">
 <small>${tr63('最多 3 张截图。请遮挡密码、序列号和客户信息。仅管理员可见。','Up to 3 screenshots. Hide passwords, serial numbers and customer data. Admin only.','अधिकतम 3 चित्र। पासवर्ड व निजी जानकारी छिपाएँ।')}</small>
 <input type="file" accept="image/png,image/jpeg,image/webp" multiple>
 <output role="status"></output><button class="primary">${tr63('提交反馈','Send feedback','भेजें','إرسال','Gửi')}</button></form>`)
 let form=d.querySelector('form'),out=form.querySelector('output'),btn=form.querySelector('.primary'),chapter=context63()
 if(location.protocol==='file:'){btn.disabled=true;out.textContent=tr63('离线版无法提交，请打开在线版。','Open the online guide to submit.');return}
 form.onsubmit=async e=>{e.preventDefault();btn.disabled=true;out.textContent='…'
 try{let f=new FormData(form),files=form.querySelector('[type=file]').files
 if(files.length>3)throw Error('image')
 for(let file of files){
 if(file.size>12582912||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('image')
 let im=await createImageBitmap(file),c=document.createElement('canvas'),k=Math.min(1,1600/Math.max(im.width,im.height))
 c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);im.close()
 let jpg=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.82));if(!jpg||jpg.size>2097152)throw Error('image');f.append('image',jpg,'capture.jpg')}
 f.set('locale',lang);f.set('chapter','V7.4 · '+chapter)
 let r=await api63('feedback',{method:'POST',body:f});if(!r.id)throw Error()
 form.innerHTML='<h2>✓ '+tr63('已收到反馈，谢谢！','Feedback received. Thank you!','धन्यवाद! प्रतिक्रिया मिली।')+'</h2>#'+esc(r.id.slice(0,8))
 }catch(ex){btn.disabled=false;out.textContent=ex.message==='image'?tr63('最多 3 张 PNG/JPEG/WebP，每张不超过 12 MB','Up to 3 PNG/JPEG/WebP files, 12 MB each'):tr63('未确认提交成功，请检查网络与登录状态。','Submission unconfirmed. Check your connection and sign-in.')}}}



const hi63={'Home':'होम','Quick installation':'त्वरित स्थापना','Quick install':'त्वरित स्थापना','Professional':'पेशेवर','Single':'एकल','Single unit':'एकल इकाई','Single-phase parallel':'एकल फेज़ समानांतर','Parallel':'समानांतर','Battery':'बैटरी','Grid':'ग्रिड','Password':'पासवर्ड','Time':'समय','Next':'अगला','Back':'वापस','Previous':'पिछला','Tools':'औज़ार','Accessories':'सहायक सामग्री','Safety & PPE':'सुरक्षा उपकरण','Setup method':'सेटअप विधि','Required here':'आवश्यक','As needed':'वैकल्पिक','Yes':'हाँ','No':'नहीं','Installation report':'स्थापना रिपोर्ट','Pause':'रोकें','Play':'चलाएँ','Guided practice':'निर्देशित अभ्यास','Auto demo':'स्वचालित प्रदर्शन','Restart':'दोबारा','Lithium':'लिथियम','Inverter':'इन्वर्टर','Bracket':'ब्रैकेट','Documents':'दस्तावेज़','Troubleshooting':'समस्या निवारण','Verification':'सत्यापन','Settings':'सेटिंग्स','Power On':'चालू करें','Overview':'अवलोकन','Wiring':'वायरिंग','Start-up':'प्रारंभ','Installation preparation':'स्थापना की तैयारी','System overview':'सिस्टम अवलोकन','Need help?':'मदद चाहिए?','For installation or commissioning questions, ask our after-sales engineers in your technical support group.':'मदद के लिए सहायता समूह में इंजीनियर से संपर्क करें।'}
function demo63(i=0,host=null){
 if(!host)log66("demo",i+1)
 stop()
 const head64=(host?'':demoMarkup64(i))+(i<4?range64(i):warning64()+rangeList64())
 const html64=head64+(i===4&&forced64?blocked64(i,host):`<div id="scene63" dir="ltr"></div><h3 id="cue63" aria-live="polite"></h3><div id="ops63" class="row demos63"></div><p id="msg63" role="status"></p><div class="row demos63"><button id="run63">Ⅱ</button><button id="again63">↺</button><select id="speed63" aria-label="Speed"><option>0.5</option><option selected>1</option><option>1.5</option><option>2</option></select>× <small>${tr63('仅模拟，不计入现场验收','Simulation only · never counts as field verification','केवल अभ्यास')}</small></div><p class="risk63">⚠ ${tr63('仅限合格人员。按机型手册和现场规程操作。误操作可能导致触电、短路或设备损坏。软件关机不等于隔离。','Qualified personnel only. Follow model and site procedures. Errors may cause shock, short circuit or damage. Software OFF does not isolate power.','केवल योग्य तकनीशियन। गलत संचालन से बिजली का झटका या क्षति हो सकती है। सॉफ्टवेयर OFF से विद्युत अलग नहीं होती।')} </p>`)
 let d=host||panel63(html64)
 if(host){d.classList.remove("theatre65");d.innerHTML=html64} theatre65(d,host)
 if(i===4&&forced64)return
 const query=selector=>d.querySelector(selector)
 let power=i>3,off=i===5,ac=i>1,keys=['PV','BAT','GRID','BACKUP','ON/OFF'],order=off?[4,3,2,1,0]:parallel?[1,2,3,4]:[0,1,2,3,4],k=0,timerId,auto=!host,mode=['V⎓','V⎓','V~','Hz'][i],ops=power?keys:['V⎓','V~','Hz',tr63('测点','Points','बिंदु'),tr63('读数','Read','रीडिंग')],seq=power?order:[i<2?0:i-1,3,4],end=seq.length
 const wait=()=>{clearTimeout(timerId);if(auto&&k<end&&d.isConnected)timerId=setTimeout(()=>{if(d.isConnected){k++;draw()}},2500/+query('#speed63').value)}
 function draw(){
 let done=k===end,now=seq[k],v=['360.0','51.2','230.0','50.0'][i],on=n=>off?!order.slice(0,k).includes(n):order.slice(0,k).includes(n)||parallel&&n===0
 let svg=power?`<path d="M58 140H380V94H425" stroke="${on(4)?'#26ebbf':'#57728a'}" stroke-width="4" fill="none" stroke-dasharray="9 5" class="${on(4)?'flow63':''}"/>
 ${keys.slice(0,4).map((x,n)=>`<g transform="translate(${22+n*90},55)"><rect width="70" height="149" rx="8" fill="url(#metal)" stroke="${now===n?'#00caff':'#8fa5bb'}" stroke-width="4"/><text x="35" y="22" fill="#113754">${x}</text><rect x="14" y="34" width="42" height="77" rx="6" fill="#0f2030"/><rect x="9" y="${on(n)?37:82}" width="52" height="27" rx="5" fill="${on(n)?'#08ae8c':'#657a8e'}">${seq[k-1]===n?`<animate attributeName="y" from="${off?37:82}" to="${off?82:37}" dur=".45s"/>`:''}</rect><text x="35" y="134" fill="#12314d">${on(n)?'ON':'OFF'}</text></g>`).join('')}
 <rect x="398" y="32" width="159" height="184" fill="url(#metal)" rx="17"/><rect x="427" y="60" width="102" height="64" rx="7" fill="${on(4)?'#045890':'#1c3144'}"/><text x="478" y="98">${on(4)?'RUN':'OFF'}</text><circle cx="478" cy="160" r="7" fill="${on(4)?'#0cb284':'#8399ac'}"/><rect x="554" y="130" width="12" height="35" rx="4" fill="${now===4?'#0ccaff':'#7690a3'}">${seq[k-1]===4?'<animate attributeName="x" values="554;548;554" dur=".7s"/>':''}</rect><text x="478" y="250">${parallel?cfg.n+' × INV':'INV'}</text>`:
 meterScene71(i,k,v,mode)
 query('#scene63').innerHTML=`<svg viewBox="0 0 590 275" text-anchor="middle" fill="white" font-weight="bold" font-size="13"><defs><linearGradient id="metal" x2=".85" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#a0bad1"/></linearGradient></defs>${svg}</svg>`
 query('#cue63').textContent=done?'✓ '+(power?(off?'OFF':'ON'):v+' '+mode):k+1+' / '+end+' · '+ops[now]+(power?(off?' → OFF':' → ON'):'')
 query('#msg63').textContent=!power?tr63('确认仪表与表笔额定值、档位及测点。示例读数不能判定现场合格。','Verify meter and probe ratings, mode and test points. Sample readings are not pass criteria.','मीटर और प्रोब की रेटिंग जाँचें। रीडिंग केवल उदाहरण है।'):off?tr63('先卸载。全部电源隔离、上锁挂牌后至少等待 10 分钟，验明无电后才可拆线。','Unload first. Isolate and lock/tag all sources, wait at least 10 min and verify absence of voltage before disconnecting cables.'):parallel?tr63('SOP 8 · PV 已接通，各机设置完成且输出关闭，负载断开。合 BACKUP 前排除反送电，异常立即停。各机无告警再开机。','SOP 8 · PV stable, setup complete, outputs and loads off. Exclude backfeed before BACKUP. Stop on any fault.'):tr63('首次开机完成 LCD / App 快速设置后点开机。后续启动可长按侧键 5 秒。','First start via LCD / App after Quick Settings. Later starts can use the side button for 5 s.')
 if(!power&&!done)query('#cue63').textContent=(k+1)+' / 3 · '+[W70('选择挡位','Select mode','اختر الوضع','Chọn thang','मोड चुनें')+' '+mode,W70('核对测点','Check probe points','تحقق من النقاط','Kiểm tra điểm đo','बिंदु जाँचें'),W70('查看示例读数','Read example','قراءة المثال','Xem kết quả','रीडिंग देखें')][k];query('#ops63').innerHTML=ops.map((x,j)=>`<button class="${now===j?'primary':''}" data-i="${j}" ${done?"disabled":""}>${x}</button>`).join('')
 query('#run63').textContent=auto&&!done?'Ⅱ '+text64('暂停','Pause'):'▶ '+text64('自动演示','Play')
 if(done&&host)host.dispatchEvent(new Event('complete64'))
 wait()}
 query('#ops63').onclick=e=>{if(!e.target.matches('button'))return;auto=false;clearTimeout(timerId);if(+e.target.dataset.i!==seq[k]){ query('#run63').textContent='▶';query('#cue63').textContent='⚠ '+tr63('顺序或档位有误，停止并核对高亮项','Stop. Check the highlighted step or mode.','रुकें। हाइलाइट किए गए चरण की जाँच करें।');return}k++;draw()}
 query('#run63').onclick=()=>{if(k===end){k=0;auto=true}else auto=!auto;draw()};query('#again63').onclick=()=>{k=0;draw()};query('#speed63').onchange=wait;d.stop64=()=>{auto=false;clearTimeout(timerId)};if(!host)d.onclose=d.stop64;draw()
}
function accept63(){if(validSim())return bad(validSim());if(document.body)finish70(method,lab.i);jump(lab.i+1)}
function help63(s){
 const notes={
 grid:['电网标准决定并网保护。IN (IEC61727) 为逆变器出厂默认值。只选当地批准的标准，缺项请联系售后。','Grid code sets protection limits. IN (IEC61727) is the inverter factory default. Only use a locally approved profile. If absent, contact support.'],
 limit:['工作模式决定能量优先级。馈网功率以 W 计，按并网许可及 CT / 电表方案核对。','Mode determines power priority. Check the export cap in watts against the utility approval and CT / meter setup.'],
 battery:['电池类型与 BMS 协议应匹配实物。SOC 是剩余电量百分比，按电池厂家要求设置。','Match chemistry and BMS protocol to the pack. SOC is remaining charge in percent. Use battery supplier limits.'],
 par:['并机使能用于多机协同。相别与共用或独立电池须匹配接线，逐台核对。','Enable links the units. Phase and shared or independent batteries must match wiring. Check each inverter.'],
 wifi:['SSID 是网络名称。密码区分大小写、空格和特殊字符。仅输入练习数据。','SSID is the network name. Match password case, spaces and special characters. Use demo data only.'],
 time:['同步日期和时间供定时策略和日志使用，核对现场时区。','Sync the clock for schedules and event logs. Check the site time zone.']}
 let note=notes[s]
 return `<details class="help63"><summary>ⓘ ${tr63('作用与选择建议','Purpose & selection','विवरण और विकल्प')}</summary>${note?tr63(...note):T(hint63(s,method==='app'))}<p>${tr63('示例值不代表出厂默认值。未确认参数请保留已核实的配置并咨询售后。','Examples are not factory defaults. Keep verified settings and ask support if unsure.','ये उदाहरण हैं। संदेह होने पर सहायता लें।')}</p></details>`}
function search63(){
 let d=panel63(`<h2>${tr63('搜索安装指导','Search guide','खोजें')}</h2><input type="search" placeholder="PV · BAT · Wi-Fi · CT …"><div class="stack" id="results63"></div>`)
 let entries=[['PV BAT GRID Hz 万用表 Multimeter','demo63(0)'],['开机 关机 Power on / off','demo63(4)'],...['kit','ct','battery','faults','report'].map(r=>[t(r)+' '+r,"nav('"+r+"')"]),...[...toolList,...parts].map((x,i)=>[T(x)+' '+x.split('|')[1],"tab="+(i<toolList.length?0:1)+";nav('kit')"]),...steps70().map((v,i)=>[v.name,"save('page70'+key(),"+i+");nav('quick-'+system())"])]
 for(let m of ['lcd','app']){let old=method;method=m;pathSim().forEach((x,j)=>entries.push([m.toUpperCase()+' · '+drawSteps()[j]+' '+x,"nav('"+m+"');setTimeout(()=>jump("+j+"),80)"]));method=old}
 let input=d.querySelector('input');input.oninput=()=>$('#results63').innerHTML=entries.filter(([x])=>x.toLowerCase().includes(input.value.toLowerCase())).map(([x,a])=>B(esc(x),"document.querySelector('#dlg').close();"+a)).join('');input.oninput();input.focus()}
function toolbar63(){
 if(!document.body)return
 let node=$('#dock63');if(!node){node=document.createElement('div');node.id='dock63';document.querySelector("header").after(node)}
 dock65(node)
 const header67=document.querySelector("header");if(matchMedia("(max-width:600px)").matches&&route.startsWith("pro-"))header67.querySelector('.head').lastElementChild.before(node);else if(header67.contains(node))header67.after(node)
}
function add63(){if(document.body)layout65()}
function prep63(){if(route==='config')return config();return '<details class="box pad" '+(route==='config'?'open':'')+'><summary>'+t('config')+' · '+L(system())+'</summary>'+config()+'</details>'+kit()}
function photo63(i){return books['part'+i]}
function proKit63(){window.guideBack65='pro-'+system()+'-'+window.proStep63;tab=2;nav('kit')}

const $=s=>document.querySelector(s), langs=['zh','en','ar','vi','hi'],languageNames=['中文','English','العربية','Tiếng Việt','हिन्दी'];
function read(k){try{return localStorage.getItem('se62.'+k)}catch{return null}}
function save(k,v){try{localStorage.setItem('se62.'+k,v)}catch{}}
let lang=read('lang')||navigator.language.split('-')[0];if(!langs.includes(lang))lang='en';
let parallel=read('system')==='1', pos=0,ref=0;
function T(x){let a=x.split('|');return lang==='hi'?(a[4]||hi63[a[1]]||a[1]||a[0]):a[langs.indexOf(lang)]||a[0]}
const paths={home:'M3 11L12 3l9 8M5 10v11h5v-7h4v7h5V10',quick:'M14 2L4 14h7l-1 8 10-12h-7z',pro:'M12 3L2 8l10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5',arrow:'M4 12h16m-7-7 7 7-7 7',ct:'M9 3H6a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3h-3v4h2v6H7V7h2zM12 17v5M12 1v10',battery:'M2 6h18v13H2zM22 10v5M6 12h3M7.5 10.5v3M14 12h3',parallel:'M2 4h8v11H2zM14 4h8v11h-8zM5 8h2m10 0h2M6 15v5h12v-5',app:'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2M10 18h4M9 6h6',lcd:'M2 4h20v14H2zM6 11h3l2-4 3 8 2-4h2M8 21h8',faults:'M14 4a6 6 0 0 0-7 7l-5 6 5 5 6-6a6 6 0 0 0 7-7l-4 4-5-5z'};
const icon=k=>`<svg class="icon ${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`;
const labels={single:'单机|Single inverter|عاكس واحد|Máy đơn',parallel:'单相并机|Single-phase parallel|التوازي|Ghép song song',ct:'CT 与防逆流|CT & export limit|CT ومنع التصدير|CT và giới hạn phát',battery:'电池与 BMS|Battery & BMS|البطارية و BMS|Pin và BMS',app:'App 教学|App tutorial|شرح التطبيق|Hướng dẫn App',lcd:'LCD 教学|LCD tutorial|شرح الشاشة|Hướng dẫn LCD',faults:'故障排查|Troubleshooting|استكشاف الأعطال|Xử lý lỗi',quick:'快速安装|Quick guide|الدليل السريع|Hướng dẫn nhanh',pro:'专业指导|Pro guide|الدليل المتقدم|Chuyên sâu',home:'首页|Home|الرئيسية|Trang chủ'};
const L=k=>T(labels[k]||extra[k]||k),system=()=>parallel?'parallel':'single';
const glyph={
 pv:'<g stroke="#e3920f" stroke-width="2.6"><circle cx="55" cy="16" r="9" fill="#ffc84d"/><path d="M55 1v3M38 16h4m26 0h4M44 5l3 3m16 0 3-3"/></g><path d="M52 64v9m-12 0h29M22 30h66l15 34H7z" fill="#315a83"/><path d="M19 40h72M14 52h82M39 30l-8 34m24-34v34m16-34 8 34" stroke="#daeeff" stroke-width="1.6"/>',
 battery:'<rect x="26" y="6" width="58" height="68" rx="8" fill="#edf5fb"/><path d="M31 13v54h48V13" stroke="#b8cbdc"/><rect x="37" y="15" width="36" height="12" rx="4" fill="#183652"/><path d="M42 20h3m4 0h3m4 0h3m4 0h3" stroke="#56dfb9" stroke-width="3"/><path class="bolt67" d="M58 34L46 49h8l-2 10 12-15h-8z" stroke="none" fill="#138579"/>',
 grid:'<path d="M10 72h90M21 72L46 10l9-7 9 7 25 62M8 19h94M15 37h80M44 20l26 17-40 18h50L40 37l26-17M30 55l59 17M80 55L21 72M8 19v9m94-9v9M15 37v8m80-8v8"/>',
 load:'<path d="M20 39L55 12l35 27v33H20z" fill="#eff5fc"/><path d="M10 43L55 7l45 36M16 72h78M63 72V44h15v28"/><path d="M31 43h20v16H31z" fill="#93ceff"/>'
};
const inverter=`<g stroke="#213d5b" stroke-width="2" fill="white"><rect x="10" y="9" width="110" height="112" rx="10" fill="#bdcede"/><rect x="5" y="5" width="111" height="112" rx="9" fill="#f7fafc"/><path d="M5 82H116M11 13v62" stroke="#aabed3"/><rect x="37" y="23" width="48" height="41" rx="5" fill="#15334f"/><rect x="42" y="30" width="38" height="24" rx="2" fill="#8ddaf7"/><path class="wave67" d="M47 42h6l4-7 6 14 5-7h7" fill="none"/><path d="M60 59h4" stroke="#6fffc9"/><path d="M23 120v8m13-8v8m17-8v8m16-8v8m19-8v8m12-8v8" stroke-width="7"/></g>`;
function device(k,title,watts,link){
const inv=k==='inv';
return `<a class="dev ${k}" href="#${link}" ${inv?'':''}><svg viewBox="${inv?'0 0 155 137':'0 0 110 80'}" stroke="#193b5c" fill="none" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">${inv?(parallel?'<g transform="translate(56 0) scale(.77)">'+inverter+'</g><g transform="translate(0 28) scale(.77)">'+inverter+'</g>':'<g transform="translate(16 0)">'+inverter+'</g>'):glyph[k]}</svg>${title}<strong>${watts}</strong></a>`}
function home(){
 const n=parallel?+cfg.n:1,kw=v=>(v*n).toFixed(2)+' kW';
 const wire=(d,c)=>`<path d="${d}" stroke="${c}" opacity=".3" stroke-width="2" vector-effect="non-scaling-stroke"/><path class="power" d="${d}" stroke="${c}" vector-effect="non-scaling-stroke"/>`;
 return `<div class="wrap"><div class="top"><h1>${T('安装与技术支持|Installation & support|التركيب والدعم|Lắp đặt và hỗ trợ')}</h1><div class="switch">${['single','parallel'].map((k,i)=>`<button onclick="pick(${i})" class="${system()===k?'on':''}" aria-pressed="${system()===k}">${L(k)}</button>`).join('')}</div></div>
 <div class="box chart"><div class="spread"><b dir="ltr">SE 3–6KHB-D1 / LV-ECO-II</b><span class="live">${T('功率模拟|Simulated power|محاكاة القدرة|Công suất mô phỏng')}</span></div>
 <div class="map"><svg viewBox="0 0 1000 300" fill="none" preserveAspectRatio="none">${wire('M150 75H325Q340 75 340 90V119Q340 134 355 134H500','#d58a0d')+wire('M500 166H355Q340 166 340 181V210Q340 225 325 225H150','#0d9a79')+wire('M850 75H675Q660 75 660 90V119Q660 134 645 134H500','#0675cf')+wire('M500 166H645Q660 166 660 181V210Q660 225 675 225H850','#8052bf')}</svg>
 ${device('pv','PV',kw(3.2),'pro-'+system()+'-'+(parallel?1:3))+device('inv',parallel?'' +cfg.n+' × INV':'SE 6K','LCD ›','lcd')+device('grid','GRID · CT',kw(.6),'ct')+device('battery','Lithium Battery',kw(.8),'battery')+device('load','BACKUP',kw(3),'pro-'+system()+'-'+(parallel?1:3))}
 </div></div><div class="guides">
 ${['quick','pro'].map((k,i)=>`<a class="box item ${i?'':'primary'}" href="#${k}-${system()}"><div class="row"><span class="badge">${icon(k)}</span><div><b>${L(k)}</b><small>${T(i?'参数、接线与验收|Settings, wiring and checks|المعلمات والأسلاك والفحص|Thông số, đấu dây và kiểm tra':'7 步图解 · 逐项查看|7 illustrated steps|سبع خطوات مصورة|7 bước minh họa')}</small></div></div>${icon('arrow')}</a>`).join('')}
 </div><h2>${T('常用工具|Installer tools|أدوات الفني|Công cụ lắp đặt')}</h2><div class="links">${['lcd','app','faults','report'].map(k=>`<a class="box" href="#${k}" ${k==='lcd'?'':''}>${icon(k)}${L(k)}</a>`).join('')}</div>
 ${parallel?sopLink():''}${support()}<div class="line"><span>SE EN-UM-1.2　·　SolarVolt V02-11　·　SOP 3.3</span><span>V7.4　/　${T('安装指导|Installer Guide|دليل التركيب|Hướng dẫn lắp đặt|स्थापना गाइड')}</span></div></div>`
}
function pick(i){parallel=!!i;save('system',i);render()}


const safe='仅供合格人员。接线前隔离所有电源、上锁挂牌并验电。拆线或检修前完全断电后至少等待 10 分钟并确认无电压。|Qualified personnel only. Isolate, lock out, tag and verify before wiring. Before cable removal or service, wait at least 10 min after full isolation and verify zero voltage.|للمؤهلين فقط. اعزل كل المصادر واقفلها وعلّمها وتحقق من غياب الجهد. قبل نزع الأسلاك أو الصيانة انتظر 10 دقائق على الأقل بعد العزل الكامل وتحقق من غياب الجهد.|Chỉ dành cho người đủ chuyên môn. Cách ly, khóa, treo thẻ và kiểm tra hết điện. Khi tháo dây hoặc bảo trì, chờ ít nhất 10 phút sau khi cách ly hoàn toàn và xác nhận hết điện áp.';

const seq={
 single:[
 ['安装准备|Prepare the site|التحضير|Chuẩn bị','核对装箱清单、安装环境和散热空间。|Check the packing list, installation location and clearances.|تحقق من المحتويات والموقع ومسافات التهوية.|Kiểm tra phụ kiện, vị trí và khoảng thoáng.','s10 s11 s13','pro-single-1'],
 ['固定逆变器|Mount the inverter|تثبيت العاكس|Gắn máy','对照挂板图确认安装方向及固定位置。|Check orientation and fixing points against the bracket drawing.|راجع اتجاه الحامل ومواضع التثبيت.|Đối chiếu hướng và các điểm cố định trên giá đỡ.','s14 s13','pro-single-7'],
 ['识别端子|Identify terminals|تحديد الأطراف|Nhận diện đầu nối','按机身标识逐项核对接地、交流、电池和光伏端子。|Match PE, AC, battery and PV terminals to the unit markings.|طابق أطراف الأرضي والتيار المتردد والبطارية والألواح مع العلامات.|Đối chiếu PE, AC, pin và PV với nhãn máy.','s26 s29 s34 s36','pro-single-3'],
 ['计量与电池通信|Metering & BMS|القياس والبطارية|Đo lường và BMS','先确认 CT 在电网侧还是负载侧，再对照对应图示。核实锂电池通信接口。|Identify grid-side or load-side CT placement before using its diagram. Verify the lithium BMS interface.|حدد موضع CT على جانب الشبكة أو الحمل وراجع المخطط ومنفذ BMS.|Xác định CT phía lưới hay tải, xem đúng sơ đồ và kiểm tra cổng BMS.','s39 s40 s49','battery'],
 ['上电前检查|Pre-start inspection|فحص قبل التشغيل|Kiểm tra trước khi bật','逐项核对安装、接线及安全条件。网页的模拟读数无法代替现场测量。|Review mounting, wiring and safety. Simulated readings cannot replace site measurements.|تحقق من التثبيت والتوصيلات والسلامة. المحاكاة لا تغني عن القياس الميداني.|Kiểm tra lắp đặt, dây và an toàn. Mô phỏng không thay phép đo tại chỗ.','s69 s72','pro-single-4'],
 ['首次快速设置|First-time setup|الإعداد الأولي|Cài đặt lần đầu','根据实际设备和当地要求核对并网标准、功率限制和电池参数。|Review grid code, power limits and battery settings against local requirements and actual equipment.|راجع معيار الشبكة وحدود القدرة والبطارية حسب الموقع.|Đối chiếu chuẩn lưới, giới hạn và thông số pin theo yêu cầu địa phương.','s70 s75 s76 a35','lcd'],
 ['运行验收|Verify operation|التحقق من التشغيل|Nghiệm thu','对照调试清单检查告警及运行状态。如有异常，先排查。|Use the commissioning checklist to verify alarms and operation. Investigate abnormalities first.|راجع قائمة التشغيل والإنذارات وعالج أي خلل أولًا.|Kiểm tra cảnh báo và trạng thái theo danh sách chạy thử. Xử lý bất thường trước.','s72 s77','faults']],
 parallel:[
 ['系统配置|System configuration|تكوين النظام|Cấu hình hệ thống','选择台数和电池连接方式，核对 CT 与电表方案。|Select unit count and battery topology. Verify metering.|حدد العدد وتوصيل البطارية وراجع القياس.|Chọn số máy, kiểu pin và đo lường.','p1 p2','pro-parallel-0'],
 ['电力接线|Power connections|توصيل القدرة|Đấu dây nguồn','对照原图核查各机接地、独立光伏组串及 GRID、BACKUP 母线。|Check PE, separate PV strings and GRID and BACKUP buses against the original diagram.|تحقق من التأريض والسلاسل المستقلة وقضبان GRID وBACKUP.|Đối chiếu PE, các chuỗi PV riêng và thanh cái GRID, BACKUP.','p1','pro-parallel-1'],
 ['并机通信|Parallel communication|اتصال التوازي|Truyền thông','核对 PARAL1、PARAL2、首末台 SW1 及每组电池的 BMS 连接。|Check PARAL1, PARAL2, SW1 at both ends and BMS mapping.|تحقق من PARAL1 وPARAL2 وSW1 بالطرفين وربط BMS.|Kiểm tra PARAL1, PARAL2, SW1 hai đầu và BMS từng bộ pin.','p2','pro-parallel-1'],
 ['固件一致性|Firmware comparison|مقارنة الإصدارات|So sánh firmware','逐台比对 Master DSP、Slave DSP、CSB。缺失或不同请停止并联系售后。|Compare Master DSP, Slave DSP and CSB per unit. Stop and contact support if missing or different.|قارن Master DSP وSlave DSP وCSB لكل جهاز وتوقف عند الاختلاف أو النقص.|So sánh Master DSP, Slave DSP và CSB từng máy. Nếu thiếu hoặc lệch hãy dừng và liên hệ hỗ trợ.','p3','pro-parallel-2'],
 ['复位与并机设置|Reset & configuration|الضبط والتوازي|Đặt lại và cấu hình','预习复位前记录现场参数、复位后检查关机状态及恢复参数的流程。|Review recording settings before reset, verifying OFF and restoring site values afterwards.|راجع تسجيل القيم قبل الضبط والتحقق من الإيقاف واستعادة الإعدادات.|Xem quy trình ghi thông số, kiểm tra OFF và khôi phục thông số.','p4 p5 p6 p7','pro-parallel-3'],
 ['开机条件|Start-up conditions|شروط التشغيل|Điều kiện khởi động','查看现场开机前的核对条件。开机操作请使用专业版的受控流程。|Review prerequisites. Use the professional checklist for site start-up.|راجع المتطلبات واستخدم قائمة الدليل المتقدم للتشغيل.|Xem điều kiện trước khi bật. Dùng quy trình chuyên sâu khi khởi động.','p8','pro-parallel-5'],
 ['并机验收|Verify parallel operation|التحقق من التوازي|Xác nhận song song','核对无告警、App 显示 Parallel mode、LCD 的 P X 与实际台数一致。|Verify no alarms, Parallel mode in the app and LCD P X matching unit count.|تحقق من غياب الإنذارات وParallel mode وتطابق P X مع العدد.|Kiểm tra không cảnh báo, Parallel mode và P X khớp số máy.','p8','pro-parallel-6']],
 ct:[['CT · GRID','先确认安装位置，核对相应图示中的箭头及采样点。|Check location and match the arrow and measurement point to its diagram.|راجع موضع القياس واتجاه السهم حسب المخطط.|Xác định vị trí và đối chiếu chiều mũi tên với sơ đồ.','s39 s40','pro-single-6'],['Meter / RS485','按实际方案选择 CT、电表或组合计量。|Identify CT, meter or combined metering for the site.|حدد المحول أو العداد أو القياس المشترك.|Xác định CT, công tơ hoặc cả hai theo hệ thống.','s42 s46','parallel'],['Export Limit','App → Power Control   /   LCD → Power Limit','a46 s91','lcd']],
 battery:[['BAT','核对电池规格和端子极性。|Verify specifications and terminal polarity.|راجع المواصفات والقطبية.|Kiểm tra thông số và cực tính.','s34','pro-single-3'],['BMS · CAN','按电池厂家资料交叉核对通信定义和兼容性。|Confirm pinout and compatibility with battery documentation.|تحقق من توافق الأطراف مع دليل البطارية.|Đối chiếu chân giao tiếp và khả năng tương thích với tài liệu pin.','s49 s50','pro-single-3'],['Battery','App → Battery   /   LCD → Battery','a46 s91 s99','lcd']],
 app:[['SolarVolt · Local Access','Bluetooth → Local Access → SN → Installer × 2','a28','app-demo'],['Quick Setting','Settings → Quick Setting · ESS','a34 a35','app-demo'],['Parallel','Settings → Inverter → Parallel','a39','app-demo'],['Battery / Power Control','Settings → Battery / Power Control / Communication','a46 a47','app-demo']]
};



const extra={kit:'工具与附件|Tools & accessories|الأدوات والملحقات|Dụng cụ và phụ kiện',report:'安装验收报告|Installation report|تقرير التركيب|Biên bản lắp đặt',config:'安装配置|Site setup|تكوين الموقع|Cấu hình','pro-parallel':labels.parallel};
Object.assign(paths,{kit:'M4 7h16a2 2 0 0 1 2 2v10H2V9a2 2 0 0 1 2-2 M8 7V4h8v3 M2 12h20M10 11v3h4v-3','pro-parallel':paths.parallel,report:'M6 3h12v18H6z M9 8h6M9 12h6M9 16h4'});
const esc=x=>String(x??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k])),range=n=>Array.from({length:n},(_,i)=>i),data=(k,d)=>{try{return JSON.parse(read(k))??d}catch{return d}},put=(k,v)=>save(k,JSON.stringify(v));
const base71={n:2,bank:0,battery:'Lithium',meter:'CT',gen:false,pv:true,method:'LCD',wall:true,backup:true};let cfg=data('config'+(parallel?'parallel':'single'),{...base71}),checks=data("tools",{}),page=0,tab=0,noticeTimer,method='',last='';
cfg.backup??=true;const key=()=>system()+JSON.stringify({...cfg,all:false}),checked=k=>!!checks[key()+'/'+k],count=()=>parallel?+cfg.n:1;
const terms={next:'下一步|Next|التالي|Tiếp',prev:'上一步|Previous|السابق|Trước',finish:'完成并验收|Finish & verify|إنهاء وتحقق|Hoàn tất',back:'返回|Back|رجوع|Quay lại',yes:'是|Yes|نعم|Có',no:'否|No|لا|Không',skip:'跳过配置，查看全部|Skip and view all|تخط وعرض الكل|Bỏ qua và xem tất cả',hint:'请先完成安全检查|Complete the safety checks first|أكمل فحوص السلامة أولاً|Hoàn thành kiểm tra an toàn',check:'检查|Check|تحقق|Kiểm tra',more:'更多提示|More tips|مزيد من النصائح|Xem thêm',units:'台数|Units|عدد الأجهزة|Số máy',bank:'电池组|Battery bank|مجموعة البطاريات|Bộ pin',meter:'计量|Metering|القياس|Đo đếm',power:'发电机|Generator|مولد|Máy phát',network:'无线网络|Wi-Fi|الشبكة|Wi-Fi',sample:'仅供练习，不连接设备。|Practice only. No device connection.|تدريب فقط دون اتصال بجهاز.|Chỉ mô phỏng, không kết nối thiết bị.'};
const t=k=>T(terms[k]||extra[k]||labels[k]||k),B=(x,action,cls='',attr='')=>`<button class="${cls}" onclick="${esc(action)}" ${attr}>${x}</button>`,A=(x,h,cls='action')=>`<a class="${cls}" href="#${h}">${x}</a>`,options=(arr,v)=>arr.map(x=>`<option value="${esc(x)}" ${String(x)===String(v)?'selected':''}>${esc(x)}</option>`).join('');
function flash(s){let x=$('#toast');x.textContent=s;x.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>x.hidden=true,3400)}
function support(){return `<div class="support box"><div><b>${T('需要技术支持？|Need help?|تحتاج للمساعدة؟|Cần hỗ trợ?')}</b><div>${T('安装或调试遇到问题，请在技术支持群咨询专业售后工程师。|For installation or commissioning questions, ask our after-sales engineers in your technical support group.|لأسئلة التركيب أو التشغيل، تواصل مع مهندسي خدمة ما بعد البيع في مجموعة الدعم الفني.|Nếu gặp khó khăn khi lắp đặt hoặc chạy thử, hãy hỏi kỹ sư hậu mãi trong nhóm hỗ trợ kỹ thuật.')}</div></div></div>`}
const title=(x,r='')=>`<div class="top"><h1>${x}</h1>${r}</div>`,alertBox=(x,level='danger')=>`<div class="msg ${level}"><b>${level==='danger'?'⚠ DANGER':level==='warn'?'⚠ WARNING':'TIP'}</b>　${x}</div>`;
function select(k,name,values,v=cfg[k]){return `<label class="field">${t(name)}<select onchange="update('${k}',this.value)">${values.map(y=>{let [val,l]=Array.isArray(y)?y:[y,y];return `<option value="${val}" ${String(val)===String(v)?'selected':''}>${t(String(l))}</option>`}).join('')}</select></label>`}
function menu(){return ''}
function update(k,x){stop();cfg[k]=['gen','pv','wall','backup'].includes(k)?x==='true':['n','bank'].includes(k)?+x:x;if(parallel&&+cfg.n>=4)cfg.meter='CT + Meter';cfg.all=false;put('config'+system(),cfg);resetTasks();render()}
function pick(i){if(!!i===parallel)return;parallel=!!i;cfg=data('config'+system(),{...base71});forced64=false;save('system',+parallel);if(parallel&&(!cfg.meter.includes('CT')||cfg.n>=4))cfg.meter=cfg.n>=4?'CT + Meter':'CT';put('config'+system(),cfg);resetTasks();page=ref=0;stop();if(route.startsWith("quick-"))nav("quick-"+system());else render()}
function config(){
 let yn=[['true','yes'],['false','no']];
 return title(t('config'),menu())+`<div class="box pad stack"><div class="fields">${parallel?select('n','units',range(8).map(i=>i+2)):''}
 ${select('battery','battery',[['Lithium','锂电池|Lithium|ليثيوم|Lithium'],['Lead-acid','铅酸电池|Lead-acid|رصاص|Chì axit'],['None','无电池（须核实）|No battery · verify|بدون بطارية · تحقق|Không pin · xác minh']])}
 ${parallel&&cfg.battery!=='None'?select('bank','bank',[[0,'共用|Shared|مشتركة|Chung'],[1,'独立|Independent|مستقلة|Riêng']]):''}
 ${select('meter','meter',parallel?(cfg.n>=4?['CT + Meter']:['CT','CT + Meter']):['CT','Meter','CT + Meter','None'])}
 ${select('backup','BACKUP',yn)}${select('gen','power',yn)}${select('pv','现场制作 PV 接头|Field-crimp PV connectors|كبس موصلات PV في الموقع|Bấm đầu PV tại chỗ',yn)}${select('wall','需要钻孔|Drilling needed|يتطلب الثقب|Cần khoan',yn)}${select('method','调试方式|Setup method|طريقة الإعداد|Cách cài đặt',['LCD','App'])}</div>
 ${parallel?alertBox('SOP 3.3 · 2–3 INV → CT / CT + Meter　·　4–9 INV → CT + Meter','tip'):''}
 ${alertBox(T('选项仅用于筛选指导。请核实机型、固件及现场方案是否支持所选配置。|Filters only. Confirm model, firmware and site compatibility before use.|تأكد من توافق الطراز والبرنامج والموقع أولاً.|Xác minh cấu hình theo máy, firmware và công trình trước khi dùng.'),'warn')}
 <div class="spread">${B(t('skip'),'begin(true)')}${B(t('next')+' · '+t('kit')+' →','begin(false)','primary')}</div></div>`}
function begin(all){cfg.all=all;put('config'+system(),cfg);tab=2;nav('kit')}
function mark(k,v){checks[key()+'/'+k]=v;if(k.startsWith('k'))put('tools',Object.fromEntries(Object.entries(checks).filter(([name])=>name.split('/').pop().startsWith('k'))));render()}
function ck(k,x){return `<label class="ck"><input type="checkbox" onchange="mark('${k}',this.checked)" ${checked(k)?'checked':''}>${x}</label>`}
const isolate='所有电源均已隔离、上锁挂牌并验明无电压。|All sources isolated, locked out, tagged and verified de-energized.|تم عزل جميع المصادر وقفلها ووضع البطاقات والتحقق من انعدام الجهد.|Đã cách ly, khóa, treo thẻ và xác nhận hết điện.';
const gates={qualified:'我是具备相应资质的安装人员，已完成现场风险评估。|I am qualified for this work and have assessed site risks.|أنا مؤهل لهذا العمل وقيّمت مخاطر الموقع.|Tôi đủ chuyên môn và đã đánh giá rủi ro.',isolate,pe:'已核对 PE、极性、端子紧固及防护。|PE, polarity, terminal torque and covers checked.|تم فحص التأريض والقطبية والعزم والأغطية.|Đã kiểm tra PE, cực tính, lực siết và nắp.',grid:'已核实当地并网标准及设备适用性。|Local grid code and equipment compatibility confirmed.|تم التحقق من معيار الشبكة والتوافق.|Đã xác minh mã lưới và thiết bị.',fw:'已逐台核实固件一致，厂家已确认本项调试条件。|Firmware matches across all units and manufacturer has confirmed the commissioning conditions.|تطابق البرنامج وتم تأكيد الشروط من المصنع.|Firmware đồng nhất và hãng đã xác nhận điều kiện.',off:'已记录现场参数、按 SOP 完成复位并逐台核对 OFF。|Site settings recorded, reset per SOP and OFF verified on each unit.|تم تسجيل الإعدادات وإعادة الضبط والتحقق من OFF لكل وحدة.|Đã lưu thông số, reset theo SOP và kiểm tra OFF từng máy.',alarm:'现场确认无活动告警，送电条件已核实。|No active site alarms. Start-up conditions verified.|لا إنذارات وتم التحقق من شروط البدء.|Không có cảnh báo và đã kiểm tra điều kiện khởi động.'};
const guards=()=>parallel?[['qualified'],['isolate','pe'],[],['fw'],['off'],['grid','alarm'],[]]:[['qualified'],['isolate'],[],[],['pe','grid'],['alarm'],[]];
function guard(list){return list.length?alertBox(T('未满足下列条件时请停止。|Stop if any condition is unmet.|توقف إذا لم يتحقق أي شرط.|Dừng nếu thiếu điều kiện.'))+list.map(k=>ck(k,T(gates[k]))).join(''):''}
function stepsBar(names,i,fn){return `<div class="rail" aria-label="Steps">${names.map((n,j)=>B((j+1)+' · '+n,fn+'('+j+')',i===j?'on':'',i===j?'aria-current="step"':'')).join('')}</div>`}
function bottom(left,right,a,b,i,n){return `<div class="next"><div class="wrap spread">${B('<small>‹ '+t('prev')+'</small>'+left,a)}<strong dir="ltr" style="white-space:nowrap">${i+1} / ${n}</strong>${B('<small>'+t('next')+' ›</small>'+right,b,'primary')}</div></div>`}
function zoom(src){const d=$('#dlg');d.className='';d.onclose=null;d.innerHTML=B('×',"document.querySelector('#dlg').close()",'close')+`<img alt="Reference" src="${src}" onclick="this.classList.toggle('big')">`;d.showModal()}
function sheet(ids){let keys=ids.split(' ');if(!keys[ref])ref=0;let k=keys[ref];return `<div class="box sheet stack"><div class="tabs">${keys.map((id,j)=>B(({s:'SE',a:'APP',p:'SOP',t:'TOOLS'})[id[0]]+' '+id.slice(1),'ref='+j+';render()',j===ref?'on':'')).join('')}</div><img alt="${k}" src="${books[k]}" onclick="zoom(this.src)"></div>`}
function modes(){return '<div class="tabs">'+[cfg.method,cfg.method==='LCD'?'App':'LCD'].map(x=>A(t(x.toLowerCase()),x.toLowerCase())).join('')+'</div>'}


const toolList=['水平尺|Spirit level|ميزان ماء|Thước thủy','电钻及钻头|Drill & bit|مثقاب وريشة|Máy khoan','锤子|Hammer|مطرقة|Búa','扭矩螺丝刀|Torque screwdriver|مفك عزم|Tua vít lực','套筒扭矩扳手|Socket torque wrench|مفتاح عزم|Cờ lê lực','防水接头扳手|Gland wrench|مفتاح جلاند|Cờ lê siết cáp','剥线钳|Wire stripper|مقشرة أسلاك|Kìm tuốt dây','管形端子压线钳|Ferrule crimper|مكبس أطراف|Kìm bấm đầu ống','环形端子压线钳|Lug crimper|مكبس عروات|Kìm bấm cos','热风枪|Heat gun|مسدس حراري|Máy khò','PV 压线钳|PV crimper|مكبس شمسي|Kìm bấm PV','PV 拆卸工具|PV release tool|أداة فك PV|Dụng cụ tháo PV','适用等级万用表|Rated multimeter|مقياس متعدد مناسب|Đồng hồ vạn năng','直流钳形表|DC clamp meter|ملقط تيار مستمر|Ampe kìm DC','绝缘螺丝刀|Insulated screwdriver|مفك معزول|Tua vít cách điện'];
toolList.push('绝缘手套|Electrical insulating gloves|قفازات عازلة للكهرباء|Găng tay cách điện|विद्युत रोधी दस्ताने')
toolList.push('安全帽|Safety helmet|خوذة واقية|Mũ bảo hộ|सुरक्षा हेलमेट','安全鞋|Safety footwear|حذاء أمان|Giày bảo hộ|सुरक्षा जूते','防护眼镜|Safety goggles|نظارات واقية|Kính bảo hộ|सुरक्षा चश्मा')
const parts=['逆变器|Inverter|عاكس|Biến tần','挂板|Bracket|حامل|Giá treo','文件包|Documents|وثائق|Tài liệu','电池端子|Battery lugs|عروات البطارية|Cos pin','PV 接头|PV connectors|موصلات PV|Đầu PV','4 针端子|4-pin terminal|طرف 4 أرجل|Đầu 4 chân','5 针端子|5-pin terminal|طرف 5 أرجل|Đầu 5 chân','膨胀螺栓|Expansion bolts|مسامير تثبيت|Bu lông nở','固定及接地螺钉|Retaining & PE screws|براغي تأريض|Vít cố định và PE','电池螺栓|Battery bolts|براغي البطارية|Bu lông pin','电网/备载端头|Grid / backup ferrules|أطراف الشبكة والاحتياط|Đầu lưới và dự phòng','GEN 端头|GEN ferrules|أطراف GEN|Đầu GEN',toolList[11],'CT','电表|Meter|عداد|Công tơ','CT + Meter','并机线|Parallel cable|كابل التوازي|Cáp song song','铅酸电池温度探头|Lead-acid sensor|حساس الرصاص|Cảm biến ắc quy'];
const kitTabs=['必备工具|Required tools|أدوات مطلوبة|Bắt buộc|आवश्यक','场景工具|Optional tools|أدوات اختيارية|Tùy chọn|वैकल्पिक','安全防护|Safety & PPE|الوقاية|Bảo hộ|सुरक्षा','随箱附件|Accessories|ملحقات|Phụ kiện|सहायक उपकरण']
const uses={2:'现场防护|Site safety|السلامة|An toàn',3:'隔离与验电|Isolation & testing|العزل والفحص|Cách ly và đo',4:'装箱核对|Packing list|قائمة التعبئة|Đóng gói',5:'壁挂|Wall mounting|تثبيت|Treo máy',6:'保护接地|Earthing|التأريض|Nối đất',7:'交流接线|AC cables|أسلاك AC|Dây AC',8:'电池接线|Battery wiring|أسلاك البطارية|Dây pin',9:'PV 接线|PV string|سلسلة PV|Chuỗi PV',10:'计量|Metering|قياس|Đo đếm',11:'通信|Communication|اتصال|Truyền thông'};
function required(j){let bat=cfg.battery!=='None';return j?[true,true,true,bat,true,false,false,cfg.wall,true,bat,true,cfg.gen,cfg.pv,cfg.meter==='CT',cfg.meter==='Meter',cfg.meter==='CT + Meter',parallel,cfg.battery==='Lead-acid']:[false,cfg.wall,cfg.wall,true,true,true,true,true,bat,false,cfg.pv,cfg.pv,true,false,true,true,true,true,false]}
function kit(){
 let kind=+(tab===3),a=kind?parts:toolList,need=required(kind)
 let ids=kind?a.map((_,i)=>i):tab===2?[15,16,12,14]:[12,14,6,3,4,7,8,10,5,11,1,2,13,9,0].filter(i=>!!need[i]===(tab===0))
 if(kind&&!parallel)ids=ids.filter(i=>i!==16);let todo=ids.filter(i=>!checked('k'+kind+i)).length
 let intro=title(t('kit'))+`<div class="tabs">${[2,0,1,3].map(j=>B(T(kitTabs[j]),'tab='+j+';render()',tab===j?'on':'')).join('')}</div>`;
 let safety=tab===2?`<div class="reader"><div class="box stack pad">${alertBox(T(safe))}${['按风险选择防护装备|Select PPE for site hazards|معدات الوقاية حسب الخطر|Bảo hộ theo rủi ro','作业区隔离|Secure work area|تأمين الموقع|Khoanh vùng','上锁挂牌和验电工具|Lockout kit and tester|القفل وأداة الفحص|Bộ khóa và đo'].map((x,i)=>ck('ppe'+i,T(x))).join('')}${guard(['qualified','isolate'])}</div>${sheet('t2 t3 t12')}</div>`:'';
 let body=`<div class="box pad spread"><span>${T(kind?'数量以装箱单为准|Check quantities against the packing list|راجع قائمة التعبئة|Xem phiếu đóng gói|पैकिंग सूची देखें':'工具示意图 · 点击放大|Illustrations · Tap to enlarge|صور توضيحية|Hình minh họa|उदाहरण')}</span><b>${ids.length-todo} / ${ids.length}</b></div><div class="cards kit66">${ids.map(i=>{let x=a[i];
 let id=(kind?'part':'tool')+i,n=(kind?[5,5,4,8,9,11,11,5,6,8,7,7,9,10,10,10,11,11]:[5,5,5,6,8,7,7,7,8,8,9,9,3,9,11,2,2,2,2])[i],name=(kind?String.fromCharCode(i+65)+' · ':'')+T(x);
 return `<article style="order:${need[i]?0:1}" class="box pad"><small class="${need[i]?'red':'sub'}">${need[i]?T('本方案必备|Required here|مطلوب هنا|Bắt buộc'):T('按需|As needed|حسب الحاجة|Tùy chọn')}</small><img src="${books[id]}" alt="${name}" loading="lazy" onclick="zoom(this.src)">${ck('k'+kind+i,name)}<div class="hint66">${!kind&&i===0?'<small>'+T('挂墙时用于校平挂板、标记孔位。|For leveling the bracket and marking mounting holes.|لتسوية الحامل وتحديد مواضع الثقوب.|Cân bằng giá treo và đánh dấu lỗ.|ब्रैकेट समतल करने और छेद चिह्नित करने के लिए।')+'</small>':''}</div>${B(T(uses[n])+' ↗',"zoom(books.t"+n+")",'plain')}</article>`}).join('')}</div>`;
 return intro+body+safety+bottom(tab===2?t('back'):T(kitTabs[[2,0,2,1][tab]]),tab===3?t('back'):T(kitTabs[[1,3,0,3][tab]]),'kit70(-1)','kit70(1)',[1,2,0,3][tab],4)
}

const modes67={
self:['自发自用|Self-consumption|الاستهلاك الذاتي|Tự dùng|स्वयं उपभोग','负载 → 电池 → 电网|Loads → Battery → Grid|الأحمال ← البطارية ← الشبكة|Tải → Pin → Lưới|लोड → बैटरी → ग्रिड','光伏先供负载，余电为电池充电，仍有富余才按许可上网。|PV serves loads first, then charges the battery. Only permitted surplus goes to the grid.|تغذي الشمس الأحمال ثم البطارية ويُصدّر الفائض المسموح.|PV cấp tải trước, sau đó sạc pin rồi phát phần dư được phép lên lưới.|पहले लोड, फिर बैटरी चार्ज। बची ऊर्जा अनुमति होने पर ग्रिड में जाती है।','适合白天用电较多的场所。光伏不足时，电池能否放电取决于荷电状态和设置。|Useful for daytime loads. Battery discharge depends on charge level and settings.|مناسب لأحمال النهار. يعتمد التفريغ على الشحن والإعدادات.|Hợp với tải ban ngày. Xả pin tùy mức sạc và cài đặt.|दिन के लोड के लिए। डिस्चार्ज बैटरी स्तर और सेटिंग पर निर्भर है।'],
backup:['备电优先|Backup priority|أولوية الاحتياط|Ưu tiên dự phòng|बैकअप प्राथमिकता','电池 → 负载 → 电网|Battery → Loads → Grid|البطارية ← الأحمال ← الشبكة|Pin → Tải → Lưới|बैटरी → लोड → ग्रिड','光伏优先补充电池储备，再供负载。示例中，电网补足负载缺口。|PV builds the battery reserve first, then serves loads. Here the grid covers the shortfall.|تشحن الشمس البطارية أولاً ثم تغذي الأحمال وتغطي الشبكة النقص هنا.|PV ưu tiên sạc pin rồi cấp tải. Ví dụ này lấy phần thiếu từ lưới.|पहले बैटरी चार्ज होती है। इस उदाहरण में ग्रिड लोड की कमी पूरी करता है।','适合需要应急储备的场所。允许电网给电池充电是单独的设置。|For reserve capacity during outages. AC charging is a separate setting.|للاحتياط أثناء الانقطاع. الشحن من الشبكة إعداد مستقل.|Dành cho dự phòng mất điện. Sạc từ lưới là cài đặt riêng.|कटौती में बैकअप के लिए। ग्रिड चार्ज अलग सेटिंग है।'],
offgrid:['离网模式|Off-grid|خارج الشبكة|Độc lập|ऑफ-ग्रिड','光伏 + 电池 → 备电负载|PV + Battery → Backup|الشمس والبطارية ← الاحتياط|PV + Pin → Tải dự phòng|सौर + बैटरी → बैकअप','电网断开，光伏不足时由电池补充。仅模拟 BACKUP 侧供电。|Grid disconnected. The battery covers any PV shortfall for backup loads only.|الشبكة مفصولة. تعوض البطارية نقص الطاقة للأحمال الاحتياطية فقط.|Ngắt lưới. Pin bù phần thiếu cho tải BACKUP.|ग्रिड बंद है। बैटरी केवल बैकअप लोड में सौर की कमी पूरी करती है।','演示停电时的运行状态。GRID 锁定为 OFF，切换其他模式可恢复。|Simulates an outage. GRID stays OFF until you select a grid-connected mode.|محاكاة انقطاع. تبقى الشبكة مفصولة حتى تغيير الوضع.|Mô phỏng mất điện. GRID tắt đến khi đổi chế độ.|कटौती का उदाहरण। मोड बदलने तक GRID बंद रहेगा।'],
feed:['并网优先|Feed-in priority|أولوية التصدير|Ưu tiên phát lưới|ग्रिड निर्यात प्राथमिकता','负载 → 电网 → 电池|Loads → Grid → Battery|الأحمال ← الشبكة ← البطارية|Tải → Lưới → Pin|लोड → ग्रिड → बैटरी','光伏先供负载，再按允许的限额上网，剩余电量为电池充电。|PV serves loads first, exports up to the permitted limit, then charges the battery.|تغذية الأحمال ثم التصدير ضمن الحد المسموح ثم شحن البطارية.|Cấp tải, phát lên lưới theo hạn mức rồi sạc pin.|पहले लोड, फिर स्वीकृत सीमा तक निर्यात और फिर बैटरी चार्ज।','适合获准向电网送电的项目。示例限额不代表现场许可值。|For sites approved to export. The example limit is not a site authorization.|للمواقع المصرح لها بالتصدير. حد المثال ليس تصريحاً.|Chỉ khi được phép phát lưới. Hạn mức minh họa không phải mức được cấp.|अनुमति वाले स्थलों के लिए। उदाहरण की सीमा को वास्तविक अनुमति न मानें।']}
function modeNotes63(language,key){
 const tr=x=>x.split('|')[['zh','en','ar','vi','hi'].indexOf(language)]||x.split('|')[1]
 let [name,order,desc,info]=(modes67[key]||modes67.self).map(tr)
 return `<div class="note67"><b>${order}</b><div>${desc}</div><details><summary>${tr('适用场景与注意事项|When to use it|الاستخدام والتنبيهات|Ứng dụng và lưu ý|उपयोग और सावधानियाँ')}</summary>${info}</details></div>`
}

const sopPage=()=>({fw:3,version:3,gear:4,advanced:4,pinReset:4,maintenance1:4,pre:4,maint:4,service:4,reset:4,off:method==='app'?5:7,startup:8,alarm:8,power:8,done:8,restore:method==='app'?5:7,access:5,scan:5,role:5,pin:method==='app'?5:7})[stage()]||(method==='app'?6:7)
function sopLink(n=1){
 return B('SOP v3.3 · '+n+' / 8 ↗','showSop('+n+')','sopLink')
}
function showSop(n=1){
 stop()
 const d=$('#dlg');n=Math.min(8,Math.max(1,+n||1))
 const name=['并机接线|Power wiring|توصيل القدرة|Đấu dây','通信与电池|Communication & BMS|الاتصال والبطارية|Truyền thông và pin','核对固件|Firmware|البرنامج الثابت|Firmware','复位|Reset|إعادة الضبط|Đặt lại','App 关机|App · OFF|التطبيق · إيقاف|App · Tắt','App 并机|App · Parallel|التطبيق · توازٍ|App · Song song','LCD 并机|LCD · Parallel|الشاشة · توازٍ|LCD · Song song','开机与验收|Start & verify|تشغيل وتحقق|Khởi động và kiểm tra']
 d.className='sopViewer'
 d.innerHTML=`<div class="sopBar"><div class="spread"><b>SOP v3.3　·　${T(name[n-1])}</b>${B('×',"document.querySelector('#dlg').close()",'','aria-label="Close"')}</div><div class="spread" dir="ltr">${B('‹','showSop('+(n-1)+')','',n===1?'disabled':'aria-label="Previous page"')}<select aria-label="SOP page" onchange="showSop(this.value)">${name.map((s,j)=>'<option '+(n===j+1?'selected':'')+' value="'+(j+1)+'">'+(j+1)+' / 8 · '+T(s)+'</option>').join('')}</select>${B('›','showSop('+(n+1)+')','',n===8?'disabled':'aria-label="Next page"')}</div></div><div class="sopPaper"><img alt="SOP v3.3 p.${n}" src="${books['p'+n]}" onclick="this.classList.toggle('big')"></div>`
 d.onclose=()=>{d.className='';d.innerHTML='';if(method)render()}
 if(!d.open)d.showModal()
}

const scenarios={
 lcd:['home','settings','pin','time','grid','limit','battery','wifi','alarm','power','done'],
 app:['access','scan','role','pin','settings','quick','time','grid','limit','battery','wifi','alarm','power','done']};
const tips={
 home:'点击右上角齿轮。|Tap the gear at the top right.|اضغط الترس أعلى اليمين.|Chạm bánh răng góc trên phải.',
 settings:'点击 123 进入快速设置。|Tap 123 for Quick Settings.|اضغط 123 للإعداد السريع.|Chạm 123 để cài nhanh.',
 access:'安装 SolarVolt，开启蓝牙和所需权限。点本地访问。|Install SolarVolt and enable Bluetooth and required permissions. Tap Local Access.|ثبّت التطبيق وفعّل البلوتوث والأذونات ثم اضغط وصول محلي.|Cài SolarVolt, bật Bluetooth và quyền cần thiết. Chạm Local Access.',
 scan:'核对 SN，选择模拟设备或模拟扫码。|Match the serial number. Select the demo unit or simulate a scan.|طابق الرقم التسلسلي واختر الجهاز أو امسح الرمز تجريبياً.|Đối chiếu SN, chọn máy hoặc mô phỏng quét mã.',
 role:'选择安装商，再点箭头。|Select Installer, then the arrow.|اختر المثبّت ثم السهم.|Chọn Installer rồi chạm mũi tên.',
 pin:'输入练习密码 admin。请勿输入真实密码。|Enter practice password admin. Never enter a real password.|أدخل admin للتدريب فقط، لا تستخدم كلمة مرور حقيقية.|Nhập admin để tập. Không nhập mật khẩu thật.',
 quick:'点击快速设置。|Tap Quick Setting.|اضغط الإعداد السريع.|Chạm Quick Setting.',
 time:'核对并同步本地时间。|Check and sync local time.|تحقق من الوقت المحلي وزامنه.|Kiểm tra và đồng bộ giờ địa phương.',
 limit:'核对计量与功率方向。零馈网练习可选 0 W。|Review metering and direction. Try 0 W for zero export.|راجع القياس والاتجاه. جرب 0 واط لمنع التصدير.|Kiểm tra đo đếm và chiều dòng. Thử 0 W để chống phát ngược.',
 battery:'核对电池匹配及通信，示例值不能代替厂家参数。|Match the battery and communication profile. Use the manufacturer’s actual limits on site.|راجع توافق البطارية والاتصال وحدود الشركة.|Kiểm tra pin và giao tiếp theo giới hạn của hãng.',
 wifi:'使用 2.4 GHz 并确保能上网。注意大小写、空格及特殊字符。|Use 2.4 GHz with internet. Check case, spaces and special characters.|استخدم 2.4 GHz مع الإنترنت. انتبه لحالة الأحرف والمسافات والرموز.|Dùng mạng 2.4 GHz có Internet. Chú ý chữ hoa, thường, khoảng trắng và ký tự đặc biệt.',
 alarm:'回到首页，检查告警记录。存在告警时先排查。|Review alarms on Home. Resolve any active alarms first.|راجع السجل وعالج أي إنذار أولاً.|Về trang chủ kiểm tra và xử lý cảnh báo trước.',
 power:'确认无告警后，在快速设置内模拟开机。|Once clear, simulate start in Quick Settings.|بعد التحقق حاكِ التشغيل من الإعداد السريع.|Khi không có cảnh báo, mô phỏng bật máy trong cài đặt nhanh.',
 done:'练习结束。请另行核对现场的实际运行状态。|Practice complete. Verify actual site operation separately.|انتهى التدريب. تحقق من التشغيل الفعلي بشكل منفصل.|Hoàn tất mô phỏng. Xác minh riêng tại hiện trường.',
 fw:'核对所有设备固件一致，参考 SOP 第 3 页。|Compare firmware across all units. See SOP p.3.|طابق إصدارات جميع الأجهزة. ص 3.|So sánh firmware tất cả máy. SOP trang 3.',
 reset:'先记录现场参数。仅在厂家确认适用后按 SOP 逐台复位。|Record settings first. Follow the SOP for each unit only after manufacturer confirmation.|سجّل القيم أولاً واتبع الإجراء لكل جهاز بعد تأكيد المصنع.|Lưu thông số. Chỉ reset từng máy khi hãng xác nhận.',
 off:'核实每台均为 OFF，已关机不要再按。软件关机不能代替电气隔离。|Confirm every unit is OFF. Do not toggle an OFF unit. Software OFF is not isolation.|تحقق من OFF لكل جهاز ولا تضغط مجددا. الإيقاف البرمجي ليس عزلاً.|Xác nhận mọi máy OFF. Không nhấn lại. OFF không cách ly điện.',
 adv:'恢复现场设置，保持 OFF。进入逆变器并机菜单。|Restore site settings, keep outputs OFF and open Inverter → Parallel.|استعد القيم مع المخارج OFF وافتح التوازي.|Khôi phục thông số, giữ OFF và mở Inverter → Parallel.',
 par:'共用电池选 Parallel，独立电池选 Independent。逐台确认单相设置。|Shared bank → Parallel. Separate banks → Independent. Verify single phase on every unit.|للبطارية المشتركة اختر Parallel وللمستقلة Independent. تحقق من الطور.|Chung pin chọn Parallel, riêng chọn Independent. Kiểm tra một pha từng máy.'};
const simNames={home:'Home',settings:'Settings',pin:'Password',time:'Time',grid:'Grid',limit:'Power Limit',battery:'Battery',wifi:'Wi-Fi',alarm:'Alarm log',power:'Power On',done:'Verification',access:'Local Access',scan:'SN',role:'Installer',quick:'Quick Setting',fw:'Firmware',reset:'Reset',off:'OFF',adv:'Inverter',par:'Parallel'};
let timer=0,err='',lab={},autoplay=false,wide=false;
const extraSteps64=['time','grid','limit','battery','wifi']
const pathSim=()=>parallel?[...(method==='app'?['access','scan','role','pin','fw','version','pre','service','reset','off','restore',...extraSteps64,'settings','quick','adv']:['fw','version','pre','gear','advanced','pinReset','service','maintenance1','reset','off','restore',...extraSteps64,'reviewWork','home','settings','pin','adv','pg1','pg2','pg3']),...range(count()).map(()=> 'par'),'startup','alarm','power','done']:scenarios[method];
const stage=()=>pathSim()[lab.i],unit=()=>lab.i-pathSim().indexOf('par')+1;
function stop(){clearInterval(timer);timer=0}
function defaults62(){return {...defaults64(),i:0,grid:'IN (IEC61727)',watt:'0',soc:'30',work:'Self-consumption',valid:false,full:{},pass:'',pw:'',ssid:'Training Wi-Fi',mode:'guided',conn:false,protocol:'Demo Li',phase:{},type:{},enabled:{},banks:{},clock:false}}
function initSim(reset=false){stop();err='';lab={...defaults62(),...(!reset?data('lesson621'+method+key(),{}):{})};if(parallel&&method==='lcd'&&!lab.rev73){lab=defaults62();lab.rev73=true}if(!lab.flowRev64){
 if(parallel&&lab.i>pathSim().indexOf('restore'))lab.i+=extraSteps64.length
 lab.flowRev64=true
 if(lab.protocol==='Select…')lab.protocol='Demo Li'
 if(lab.grid!==code64&&lab.localCode)lab.grid='Local profile';if(lab.grid!==code64&&!lab.localCode){lab.grid=code64;lab.valid=false}
 }
 // A few older practice records used flags in place of editable fields.
 const fresh=defaults64()
 if(typeof lab.time!=='string'||!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(lab.time)){lab.time=fresh.time;lab.clock=false}
 if(typeof lab.date!=='string'||!/^([0-9]{4})-([0-9]{2})-([0-9]{2})$/.test(lab.date)){lab.date=fresh.date;lab.clock=false}
 for(const k of ['soc','stopSoc','chargeW','volts','localCode','watt'])if(typeof lab[k]!=='string')lab[k]=defaults62()[k]
 if(!Number.isInteger(lab.i)||lab.i<0||lab.i>=pathSim().length)lab.i=0;if(forced64&&stage()==='done')lab.i=pathSim().indexOf('power');if(entry63){lab.i=Math.max(0,pathSim().indexOf(entry63.at)+(entry63.inv||1)-1);entry63=null}}
function keep(){if(method)put('lesson621'+method+key(),{...lab,ssid:'Training Wi-Fi',pass:'',pw:'',conn:false})}
function setLab(k,v,re=true){stop();err='';lab[k]=v;keep();if(re)render()}
function modeSwitch(v){setLab('mode',v)}
function bad(x){stop();err=x;render();flash(x)}
const wifiPass='Solar 6K!',drawSteps=()=>pathSim().map((x,i)=>x==='par'?'INV '+(i-pathSim().indexOf('par')+1):simNames[x]);
function validSim(){
 const s=stage();let issue=invalid64(s);if(issue)return issue;
 if((s==='pin'||s==='pinReset')&&lab.pass!=='admin')return T('练习码为小写 admin，请重试。|Use lowercase admin and retry.|أعد إدخال admin بأحرف صغيرة.|Nhập lại admin viết thường.');
 if(s==='time'&&!lab.clock)return 'Sync Device Time';

 if(s==='limit'&&(!lab.watt.trim()||!Number.isFinite(+lab.watt)||+lab.watt<0))return 'W ≥ 0';
 if(s==='wifi'&&!lab.conn)return T('点击连接并核对模拟密码。|Connect using the practice password.|اتصل باستخدام رمز التدريب.|Kết nối bằng mật khẩu mô phỏng.');
 if(s==='par'&&(!lab.enabled[unit()]||lab.phase[unit()]!=='Unknown'||lab.type[unit()]!=='Single Phase'||lab.banks[unit()]!==(cfg.bank?'Independent':'Parallel')))return 'Parallel ON · Unknown · Single Phase · '+(cfg.bank?'Independent':'Parallel');
 if(['fw','pre','reset','off','restore','alarm','startup'].includes(s)&&!lab[s])return T('请完成屏幕上的模拟核对。|Complete the on-screen practice check.|أكمل التحقق التدريبي.|Hoàn tất kiểm tra mô phỏng.');
 return ''
}
function connect(){if(lab.ssid!=='Training Wi-Fi'||lab.pw!==wifiPass)return bad(T('连接失败：核对大小写、空格、感叹号。|Failed. Check case, spaces and the exclamation mark.|راجع الأحرف والمسافات وعلامة التعجب.|Kiểm tra chữ hoa, khoảng trắng và dấu chấm than.'));setLab('conn',true)}
function jump(i,auto=false){
 let names=drawSteps(),s=stage();if(!auto)stop();
 if(jumpGuard64(i))return;focus64='';if(i<0)return return64();
 if(i>=names.length){return origin64?return64():nav('quick-'+system())}
 if(document.body&&auto&&!timer&&!validSim())finish70(method,lab.i);if(s==='role')lab.tapped=false;if(s==='pin'||s==='pinReset')lab.pass='';if(s==='wifi'){lab.pw='';lab.conn=false}err='';lab.i=i;keep();render();if(wide){let el=$('.lab');if(el)el.scrollTop=0}else if(!auto&&window.innerWidth<811)window.scrollTo(0,0)
}
function advance(){let s=stage();if(s==='done'){stop();render();return}
 if(invalid64(s))return bad(invalid64(s));
 if(validSim()){if(s==='pin'||s==='pinReset')lab.pass='admin';else if(s==='time')lab.clock=true;else if(s==='grid')lab.valid=true;else if(s==='limit')lab.watt='0';else if(s==='battery'){lab.protocol='Demo Li';lab.soc='30'}else if(s==='wifi'){lab.ssid='Training Wi-Fi';lab.pw=wifiPass;lab.conn=true}else if(s==='par'){lab.enabled[unit()]=true;lab.phase[unit()]='Unknown';lab.type[unit()]='Single Phase';lab.banks[unit()]=cfg.bank?'Independent':'Parallel'}else lab[s]=true;err='';keep();render();return}
 jump(lab.i+1,true);if(stage()==='done'){stop();render()}}
function play(){if(timer)stop();else{if(stage()==='done'){initSim(true);lab.mode='auto'}timer=setInterval(advance,2300)}render()}
function lesson(){
 const names=drawSteps(),s=stage(),app=method==='app',i=lab.i,auto=lab.mode==='auto',end=s==='done',hint=hint63(s,app);
 return `<div class="lab ${hints64?'':'quiet63'} ${wide?'full':''}">${wide?back64():''}${title(app?'SolarVolt App':'LCD · Quick Settings',menu())}
 <div class="spread"><div class="tabs">${B(T('引导练习|Guided practice|تدريب موجه|Thực hành'),"modeSwitch('guided')",!auto?'on':'')}${B(T('自动演示|Auto demo|عرض تلقائي|Tự động'),"modeSwitch('auto')",auto?'on':'')}${B('↺ '+T('重练|Restart|إعادة|Làm lại'),"resetDemo64()")}${B(wide?'×':'⛶','wide=!wide;render()','','aria-label="Full screen"')}</div>${parallel?select('n','units',range(8).map(i=>i+2)):''}</div>
 ${B('◉ '+tr63('提示框','Hints','संकेत'),"hints64=!hints64;document.querySelector('.lab').classList.toggle('quiet63',!hints64)")}${stepsBar(names,i,'jump')}
 <div class="topCoach63"><b>${t('sample')}</b> ${T(hint)} ${s==='wifi'?'<strong dir="ltr">Solar 6K!</strong>':''}</div>
  ${auto?`<div class="tabs">${B(timer?'Ⅱ '+T('暂停|Pause|وقف|Dừng'):'▶ '+T('播放|Play|تشغيل|Phát'),'play()','primary')}${B(T('单步|Step|خطوة|Từng bước'),'stop();advance()')}${B(T('手动接管|Take control|يدوي|Thủ công'),"modeSwitch('guided')")}</div>`:''}
 ${parallel&&extraSteps64.includes(s)?'<div class="advice64">'+text64('并机参数复核练习 · 保持各机输出关闭，逐台按现场记录复核。','Parallel settings review · Keep all outputs OFF. Verify each unit against site records.')+'</div>':''}
 ${(['power','startup','off'].includes(s))?warning64():''}
 <div class="console ${app?'phone':''}"><div class="bench"><div class="device62"><section dir="ltr" class="screen reference63">${face63()}</section></div></div>
 <aside class="box pad stack"><div class="kicker">${t('sample')}</div><h2>${i+1}. ${names[i]}</h2><p>${T(hint)}</p>${controls63(s,app)}<small class="advice64">${guide64()}</small>${pageFields64[s]?'':help63(s)}
 ${err?alertBox(esc(err),'warn'):''}

 ${s==='wifi'?alertBox(T('练习密码为 Solar 6K!，中间一个空格，不要输入真实密码。|Use Solar 6K! with one space. Never use real credentials.|استخدم Solar 6K! مع مسافة واحدة، لا تدخل بيانات حقيقية.|Dùng Solar 6K! có một dấu cách. Không nhập mật khẩu thật.'),'tip')+'<details><summary>'+t('more')+'</summary>'+T('建议 15 米内无遮挡，检查信号强度。失败时靠近路由器再试。|Prefer a clear path within 15 m. Check signal strength and retry closer to the router.|يفضل ضمن 15 م دون عوائق. تحقق من الإشارة واقترب من الراوتر.|Nên trong 15 m, không vật cản. Kiểm tra tín hiệu và thử gần bộ định tuyến.')+'</details>':''}
 ${s==='done'&&!forced64?'<b>'+(parallel?'✓ P '+count()+'　·　Parallel mode':'✓ ON')+'　·　No alarms</b>':''}
 ${s==='limit'?A(L('ct'),'ct'):''}${s==='battery'?A(L('battery'),'battery'):''}
 ${parallel?sopLink(sopPage()):B(T('查看快速设置原图|Quick Setting Guide|دليل الإعداد السريع|Hướng dẫn cài nhanh'),"stop();zoom(books.q"+(app?2:1)+")","plain")}
 ${support()}</aside></div>
 ${bottom(names[i-1]||(origin64?t('back'):t('home')),names[i+1]||(origin64?t('back'):t('quick')),'jump('+(i-1)+')',auto&&!end?'stop();advance()':'jump('+(i+1)+')',i,names.length)}</div>`}


let entry63=null
function startParallel63(n,bank,meter,lcd,stageNo,inv){
 syncPro(n,bank,meter)
 entry63={at:stageNo===3?'pre':stageNo===2?'fw':stageNo===8?(lcd?'fw':'access'):lcd?'home':'settings',inv:1};inv72=+inv||1
 nav(lcd?'lcd':'app')
}
function sopImg63(i){return books['p'+i]}
Object.assign(simNames,{version:'DSP · CSB',pre:'Before reset',service:'Maintenance',restore:'Restore settings',pg1:'Inverter 1/5',pg2:'Inverter 2/5',pg3:'Inverter 3/5',startup:'Start-up check'})
Object.assign(tips,{
 version:'逐台比对 Master DSP、Slave DSP 和 CSB。缺失或不一致时停止。|Compare Master DSP, Slave DSP and CSB on every unit. Stop if missing or different.|قارن الإصدارات الثلاثة وتوقف عند الاختلاف أو النقص.|So sánh ba phiên bản trên từng máy. Dừng nếu thiếu hoặc khác.',
 pre:'确认厂家允许此流程，核实每台输出 OFF，记录现场参数。设备已关机时不要再次按电源键。|Verify approval for this procedure, record site settings and check every output is OFF. Do not toggle a unit already OFF.|تحقق من الموافقة وسجل الإعدادات وتأكد من إيقاف المخارج. لا تضغط مجددًا عند الإيقاف.|Xác nhận hãng cho phép, lưu thông số và kiểm tra OFF từng máy. Không nhấn lại nếu đã tắt.',
 service:'找到维护菜单，核对目标机序列号。|Locate Maintenance. Check the target serial number.|اختر الصيانة وتحقق من الرقم التسلسلي.|Mở bảo trì và kiểm tra số sê-ri.',
 restore:'保持所有输出 OFF。按记录恢复并网、电池、计量和工作模式设置。|Keep all outputs OFF. Restore the recorded grid, battery, metering and work mode settings.|أبقِ المخارج مغلقة واستعد إعدادات الشبكة والبطارية والقياس والوضع.|Giữ OFF. Khôi phục cài đặt lưới, pin, đo đếm và chế độ.',
 startup:'检查各机设置、通信及 OFF 状态。开机条件及顺序见 SOP 第 8 页。无法排除反送电风险时停止。|Check settings, communication and OFF on each unit. Review SOP p.8 before starting. Stop if backfeed cannot be ruled out.|تحقق من الضبط والاتصال والإيقاف وراجع ص ٨. توقف عند خطر التغذية العكسية.|Kiểm tra cài đặt, kết nối và OFF. Xem trang 8. Dừng nếu có nguy cơ điện ngược.',
 pg1:'▼　Inverter 1/5 → 2/5',pg2:'▼　Inverter 2/5 → 3/5',pg3:'▼　Inverter 3/5 → 4/5',
 adv:'选择逆变器的并机参数页。|Open the inverter parallel settings.|افتح إعدادات التوازي للعاكس.|Mở cài đặt song song của biến tần.'
})
function hint63(s,app){
 if(parallel&&hint73(s,app))return hint73(s,app)
 if(s==='grid')return gridHint64()
 if(s==='settings')return app?'SolarVolt · Setting':parallel?'Settings → 🔧 Advanced':tips.settings
 if(parallel&&app&&s==='quick')return 'Setting → Inverter'
 if(parallel&&s==='adv')return app?'Inverter → Parallel':'Advanced → Inverter'
 if(parallel&&s==='role')return lab.tapped?'Installer · 2/2 →':'Installer · 1/2 →'
 if(s==='off')return tips.off
 if(s==='reset')return tips.reset
 return tips[s]
}
const screens63={
 lcd:{home:29,settings:30,pin:'q21',time:19,grid:20,limit:23,battery:24,wifi:25,alarm:'q22',power:26,done:'lcd1007',fw:'lcd1007',pre:'q22',service:'s1120',reset:'p218',off:'q22',restore:30,adv:'s1120',pg1:'s1124',pg2:'s1125',pg3:'s1126',par:'s1127',startup:'q22'},
 app:{access:41,scan:40,role:38,pin:37,settings:45,quick:46,time:49,grid:49,limit:39,battery:39,wifi:48,alarm:'a490',power:48,done:'a449',fw:45,version:'a482',pre:'a490',service:'a604',reset:'a491',off:'a491',restore:46,adv:'p305',par:'p308',startup:'a490'}
}
function ref63(s){if(method==='lcd'&&parallel&&screens73[s])return screens73[s];return s==='pin'&&method==='lcd'&&parallel?'s1119':screens63[method][s]}
function preload63(){
 const k=ref63(pathSim()[lab.i+1])
 if(k&&typeof Image!=='undefined'){let i=new Image();i.src=books[k]}
}
const pos63=(x,y,w,h)=>`left:${x}%;top:${y}%;width:${w}%;height:${h}%`
function hit63(rect,label,action='accept63()',fill='',cls=''){
 return B(fill,action,'hit63 '+cls,'style="'+pos63(...rect)+'" aria-label="'+esc(label)+'" title="'+esc(label)+'"')
}
function field63(rect,name,k,kind='text',opt=[]){
 let attrs=`class="edit63" aria-label="${name}" style="${pos63(...rect)}"`
 if(kind==='select')return `<select ${attrs} onchange="setLab('${k}',this.value)">${options(opt,lab[k])}</select>`
 return `<input ${attrs} type="${kind}" value="${esc(lab[k])}" autocomplete="off" autocapitalize="off" spellcheck="false" oninput="lab.${k}=this.value;lab.conn=false;stop();keep()" onkeydown="if(event.key==='Enter'){event.preventDefault();${k==='pw'?'connect()':k==='pass'?'accept63()':'this.blur()'}}">`
}
function label63(r,v,cls=''){return '<span class="stamp63 '+cls+'" style="'+pos63(...r)+'">'+esc(v)+'</span>'}
function practiceCheck(k){if(!lab[k]){lab[k]=true;keep()}accept63()}
function setUnit63(k,u,v){stop();lab[k][u]=v;err='';keep();render()}
function parScreen63(app){
 const u=unit()
 const selection=(rect,name,k,vals)=>`<select class="edit63" aria-label="${name}" style="${pos63(...rect)}" onchange="setUnit63('${k}',${u},this.value)">${options(vals,lab[k][u])}</select>`
 const yes=!!lab.enabled[u]
 return hit63(app?[80,21,15,10]:[88,18,8,10],'Parallel mode','setUnit63("enabled",'+u+','+!yes+')',yes?'ON':'OFF',yes?'true63':'switch63')+
 selection(app?[61,38,34,15]:[57.4,31.3,38.6,11.2],'Battery Connection Type','banks',['—','Parallel','Independent'])+
 selection(app?[61,62,34,15]:[57.4,45,38.6,11.3],'Single to Three Phase','phase',['—','Unknown'])+
 selection(app?[58,84,37,12]:[57.4,59,38.6,11.5],'System Grid Type','type',['—','Single Phase'])
}
function face63(){
 const s=stage(),app=method==='app',id=ref63(s)
 if(parallel&&s==='version')return version73(app)
 if(parallel&&!app&&s==='reviewWork')return `<div class="face63 lcd63 verLCD73" dir="ltr"><b>INV · DEMO</b><div>Work Mode <b>${esc(lab.work)}</b></div><div>Power <b>OFF</b></div>${hit63([3,74,94,24],'Work Mode','accept63()','✓　Work Mode','off63')}</div>`
 const tap=(rect,name,fn)=>hit63(rect,name,fn)
 const go='accept63()',check="practiceCheck('"+s+"')"
 const singleApp={access:[5,33,90,8],scan:[2,7,96,12],role:[5,38,90,11],settings:[76,93.5,23,6.5],quick:parallel?[3,14,94,12]:[3,5,94,10],fw:[51,93.5,23,6.5],version:[20,76,78,15],pre:[85,0,15,7],service:[36,14,61,6.5],reset:[4,68,92,9.5],off:[35,9,30,17],restore:[3,6,94,10],adv:[4,86,92,12.5],startup:[3,62,45,18],alarm:[52,62,46,18]}
 const lcd={home:[90.8,0,9.2,14.9],settings:parallel?[90.8,0,9.2,14.9]:[82.2,0,8.5,14.9],fw:[42.3,37,15.5,26],pre:[43,80,14,20],service:[51,65,48,30],reset:[32,50,35,13],off:[43,80,14,20],restore:[82.2,0,8.5,14.9],adv:[0,17,49,27],pg1:[56.3,89.7,10.6,9],pg2:[56.3,89.7,10.6,9],pg3:[56.3,89.7,10.6,9],startup:[42.3,37,15.5,26],alarm:[82.2,0,8.5,14.9]}
 let content=quickFace64(s,app)
 Object.assign(lcd,{gear:lcd.home,advanced:lcd.settings,maintenance1:[56.5,89.5,10.4,9.5]})
 const rect=(app?singleApp:lcd)[s]
 if(s==='off'||(!app&&s==='pre')){
  content+=hit63(rect,'Confirm OFF',check,'OFF','off63')
 }else if(s==="role"&&parallel&&!lab.tapped)content+=tap(rect,"Installer · 1/2","setLab('tapped',true)");else if(rect)content+=tap(rect,simNames[s],['fw','pre','reset','off','restore','alarm','startup'].includes(s)?check:go)
 if(app&&s==='scan'){content+=tap([2,90.6,96,7.6],'Scan');for(let j=1;j<=6;j++)content+=hit63([4,6.9+11.4*j,92,9.6],'BLE '+(j+1),go,'','tab64')}
 if(!app&&s==='settings')content+=field64('charge',[88,32,8,10])+field64('stopSoc',[74,46,22,10])+field64('soc',[74,18,22,11])+field64('timed',[88,60,8,10])+hit63([55,73.5,42,11.6],'Period 1',"openParams65();document.querySelector('.side64[data-opt=periodFrom]')?.focus()",lab.periodFrom+' – '+lab.periodTo+'  ›','period64')+tap([0,0,10,14],'Back','jump(lab.i-1)')
 if(!app&&s==='settings'&&parallel)content+=tap([82,0,8.6,14],'Quick Settings',"jump(pathSim().indexOf('time'))")
 if(app&&s==='quick')content+=tap(parallel?[3,5,94,8.7]:[3,16,94,12],parallel?'Quick Settings':'Inverter',parallel?"jump(pathSim().indexOf('time'))":"jump(pathSim().indexOf('limit'))")
 if(!app&&s==='home')content+=tap([82,0,8.6,14],'Alarm log',"jump(pathSim().indexOf('alarm'))")
 if(!app&&['pg1','pg2','pg3','par'].includes(s))content+=tap([33.3,89.7,10.6,9],'Previous page',s==='par'?"jump(pathSim().indexOf('pg3'))":"jump(lab.i-1)")
 if(app&&s==='quick')for(const [s2,y,h] of [['grid',30.4,13],['battery',44.7,12],['limit',58.6,10],['wifi',69,12]])content+=hit63([4,y,92,h],simNames[s2],"jump(pathSim().indexOf('"+s2+"'))",'','tab64')
 if(s==='pin'||s==='pinReset'){
  content+=field63(app?[7,42.8,74,6.5]:[16.5,11,58.6,15],'Training password','pass','password')+tap(app?[81,42.8,12,6.5]:[75,11,9,14],'Show / hide','reveal63()')+tap(app?[6,54,88,7]:[79.6,83.4,15.7,14.4],app?'Enter':'done')
  if(!app)content+=tap([4.8,83.4,15.6,14.4],'ABC',"document.querySelector('.edit63').focus()")
 }
 if(s==='par')content+=parScreen63(app)
 if(!app&&s==='maintenance1')content+=label63([44,39,12,9],'OFF','ready63')
 if(s==='off'||s==='pre'||s==='startup')content+=label63(app?[7,3,30,5]:[4,0,31,13],'INV · DEMO','ready63')
 if(!app&&s==='adv')content+=label63([4,0,38,13],'‹  Advanced')
 if(app&&s==='done')content+=label63([3,81,40,8],parallel?'Parallel mode':lab.work)
 if(!app&&['home','fw','pre','off','alarm','startup','done'].includes(s))content+=label63([56,1,12,12],parallel&&s==='done'?'P '+count():'','px63')
 if(app&&s==='done')content+=label63([4,0,90,7],parallel?'Parallel mode · '+count()+' INV':'Running · SolarVolt','ready63')
  return `<div class="face63 ${app?'sv63':'lcd63'} ${app&&s==='par'?'para63':''}"><img draggable="false" src="${books[id]}" alt="${app?'SolarVolt':'LCD'} · ${simNames[s]}">${content}</div>`
}
function reveal63(){
 const field=$('.screen input[type=password]')||$('.screen input[data-opt=pw]')||$('.screen input[aria-label="Training password"]')
 if(field){const mode=field.type==='text'?'password':'text';field.type=mode;document.querySelectorAll('[data-opt=pw]').forEach(x=>x.type=mode)}
}
function controls63(s,app){
 const val=k=>B(T(k), "practiceCheck('"+s+"')","primary")
 if(s==='pin'||s==='pinReset')return `<div class="keys">${[...'admin','⌫'].map(x=>B(x,"setLab('pass',"+(x==='⌫'?'lab.pass.slice(0,-1)':"lab.pass+'"+x+"'")+")")).join('')}</div>`+B(app?'Enter':'done','accept63()','primary')
 if(pageFields64[s]||(!app&&s==='settings'))return controls64(s,app)
 if(s==='par'){
 let u=unit()
 return `<div class="params63" dir="ltr"><b>INV ${u} / ${count()} · OFF</b><div>Parallel　ON</div><div>Battery　${cfg.bank?'Independent':'Parallel'}</div><div>Single to Three Phase　Unknown</div><div>System Grid Type　Single Phase</div></div>`+B(T('保存并检查|Save & check|حفظ وتحقق|Lưu và kiểm tra'),'accept63()','primary')+(u>1?B(T('沿用首台示例并复核|Copy demo values from INV 1|نسخ قيم الجهاز ١|Sao chép từ máy 1'),"copyDemo63()"):'')
 }
 if(['pre','reset','off','restore','alarm','startup','fw'].includes(s)){
 let notes={reset:'Reset ≠ Clear All Data',fw:'Master DSP · Slave DSP · CSB',pre:'OFF · SOP 3.3 / 4',restore:'Grid · BAT · CT · Work Mode',startup:'SOP 3.3 / 8',alarm:'Log · No active alarms',off:'OFF · '+count()+' INV'}
 return alertBox(notes[s],['reset','pre','off','startup'].includes(s)?'warn':'tip')+val('模拟核对并继续|Confirm demo check|تأكيد المحاكاة|Xác nhận mô phỏng')
 }
 if(s==='done')return B(T('重新练习|Practice again|تدريب مجددًا|Thực hành lại'),'initSim(true);keep();render()')
 return ''
}
function copyDemo63(){stop();for(const k of ['enabled','phase','banks','type'])lab[k][unit()]=lab[k][1];err='';keep();render()}

// These settings exercise the simulator only. No configuration is sent to equipment.
let forced64=false,focus64='',hints64=true
const code64='IN (IEC61727)',powerName64='Force Start-Up with PV Only'
const text64=(zh,en)=>lang==='zh'?zh:en
function safety64(){
 return tr63('开启此选项时，严禁用电池、电网或两者同时供电开机。可能导致逆变器内部短路和设备损坏！常规启动前确认此项已关闭。','When enabled, NEVER start from the battery, grid, or both. Internal short circuit and inverter damage may result. Confirm OFF before normal startup.','यह विकल्प चालू होने पर बैटरी, ग्रिड या दोनों से कभी चालू न करें। आंतरिक शॉर्ट सर्किट और क्षति का खतरा है। सामान्य शुरुआत से पहले इसे बंद करें।','عند التفعيل، يُمنع التشغيل بالبطارية أو الشبكة أو كليهما. خطر قصر داخلي وتلف العاكس. تأكد من تعطيله قبل التشغيل العادي.','Khi bật, tuyệt đối không khởi động bằng pin, lưới hoặc cả hai. Nguy cơ ngắn mạch bên trong và hỏng máy. Kiểm tra đã tắt trước khi khởi động bình thường.')
}
function warning64(){
 return `<section class="danger64" role="alert" style="background:#fff1ee;color:#8a2117;padding:12px 15px;border-inline-start:5px solid #cf322a;border-radius:10px;font-size:14px;line-height:1.5;margin-block:10px"><strong style="display:block">⚠ ${forceName71()} · ${forced64?'ON ⛔':'OFF'}</strong>${safety64()}</section>`
}
function guide64(){return tr63('根据现场配置选择。不确定时，可保留适用的默认值或咨询技术支持。涉及保护、电池和并网的参数，未确认前请勿投运。','Match the installation. If unsure, keep applicable defaults or ask support. Confirm protection, battery and grid settings before commissioning.','साइट के अनुसार चुनें। संदेह में उपयुक्त डिफ़ॉल्ट रखें या सहायता लें। ग्रिड, सुरक्षा और बैटरी सेटिंग की पुष्टि करें।','اختر حسب الموقع. عند الشك احتفظ بالإعدادات الافتراضية المناسبة أو استشر الدعم. تحقق من الحماية والبطارية والشبكة قبل التشغيل.','Chọn theo công trình. Nếu chưa rõ, giữ mặc định phù hợp hoặc hỏi hỗ trợ. Kiểm tra bảo vệ, pin và lưới trước khi vận hành.')}
function gridHint64(){return tr63('逆变器出厂默认电网标准为 IN (IEC61727)。优先选用当地批准的专用标准。无专用项时，仅在当地允许的情况下保留默认值。','Inverter factory default: IN (IEC61727). Select the approved local profile first. If none is listed, keep the default only where permitted.','इन्वर्टर का फ़ैक्टरी मानक IN (IEC61727) है। स्थानीय स्वीकृत मानक चुनें। उपलब्ध न होने पर डिफ़ॉल्ट केवल अनुमति होने पर रखें।','إعداد العاكس المصنعي IN (IEC61727). اختر المعيار المحلي المعتمد أولاً. عند غيابه استخدم الافتراضي فقط إذا كان مسموحاً.','Mặc định của biến tần là IN (IEC61727). Ưu tiên tiêu chuẩn được duyệt tại địa phương. Nếu không có, chỉ giữ mặc định khi được phép.')}
function defaults64(){
 const time=new Date(),local=new Date(time-time.getTimezoneOffset()*60000).toISOString()
 return {timed:true,periodFrom:'04:00',periodTo:'07:00',date:local.slice(0,10),time:local.slice(11,16),brightness:'50',timeout:'1 min',charge:true,stopSoc:'95',chargeW:'2000',meter:cfg.meter==='CT'?'CT sensor':cfg.meter==='None'?'Disable':cfg.meter,position:'Grid side',direction:'From grid to inverter',chem:cfg.battery==='Lead-acid'?'Lead-acid':'Lithium',capacity:cfg.battery==='Lead-acid'?'Voltage':'SOC',volts:'',buzzer:false,localCode:'',protocol:'Demo Li'}
}
const flowFields64=['work','meter','position','direction','watt'],batFields64=['chem','protocol','capacity','soc'],gridFields64=['grid','charge','stopSoc','chargeW']
const pageFields64={time:['date','time','brightness','timeout'],grid:gridFields64,limit:flowFields64,battery:batFields64,power:['forced','buzzer'],wifi:['ssid','pw']}
function schema64(){
 const local='Local profile'
 return {
 timed:['Time-Based Control','toggle','按时段启用充放电计划。核对当地时间、费率和现场许可。','Scheduled charging and discharging. Check time, tariffs and site permissions.'],
 periodFrom:['Period 1 · Start','time','首个时段的开始时间，按当地费率和电池要求设置。','Start time of the first period. Check tariff and battery limits.'],
 periodTo:['Period 1 · End','time','首个时段的结束时间，检查与其他时段有无重叠。','End time of the first period. Check for conflicts with other periods.'],
 date:['Date','date','按安装地日期设置，用于运行记录。','Use the site date for event records.'],
 time:['Time','time','核对安装地时间，影响定时策略和告警日志。','Use local time for schedules and alarms.'],
 brightness:['Brightness (%)','range','按现场光照调节屏幕亮度。','Adjust for visibility in ambient light.'],
 timeout:['Screen Timeout',['1 min','Custom'],'设定屏幕休眠时间。自定义示例以设备菜单为准。','Choose display sleep time. Check available durations on the device.'],
 grid:['Standard Code',[code64,local],gridHint64(),gridHint64()],
 charge:['Charge from Grid','toggle','允许电网给电池充电。核对现场许可及电费策略。','Allows grid charging. Check permissions and tariff rules.'],
 stopSoc:['Grid Charge Stop SOC (%)','number','电网充电停止时的电量百分比。按电池规范核实。','Target charge level for stopping grid charging. Check battery limits.'],
 chargeW:['Max. Grid Charge Power (W)','number','限制从电网给电池充电的功率。核实电池、逆变器和现场限制。','Caps charging from the grid. Verify battery, inverter and site limits.'],
 work:['Work Mode',['Self-consumption','Feed-in priority','Back-up'],'自用优先、馈网优先或备电优先。按负载、售电许可及备用需求选择。','Choose self-use, export or reserve priority according to loads, export permission and backup needs.'],
 meter:['Power Control',['CT sensor','Meter','CT + Meter','Disable'],'与实际安装的 CT 或电表匹配。有限馈要求时不能随意禁用。','Match the installed sensor or meter. Do not disable required export control.'],
 position:['Meter Location',['Grid side','Load side'],'与实际计量位置一致，核对电网侧或负载侧接线图。','Match the grid-side or load-side measurement point in the wiring diagram.'],
 direction:['Power Flow Direction',['From grid to inverter','From inverter to grid'],'按 CT 箭头、接线与实际功率方向核对，不要靠试错反转。','Compare the CT arrow, wiring and power sign. Do not reverse by trial and error.'],
 watt:['Max. Grid Feed-In Power (W)','number','按并网许可设置馈网功率上限。0 W 为零馈网练习值，仍须验证计量。','Set the permitted export cap. 0 W demonstrates zero export. Verify metering separately.'],
 chem:['Battery Type',['Lithium','Lead-acid'],'默认锂电。按电池铭牌选择。锂电需核对 BMS，铅酸需核对电压和温度补偿。','Lithium is the default. Match the nameplate. Verify BMS for lithium, voltage and temperature compensation for lead-acid.'],
 protocol:['Brand / BMS',['Demo Li','PYLON','PrimeVOLT-LV','Mismatch'],'按兼容清单选择与实物一致的品牌和协议。菜单示例不代表已兼容。','Match the battery and protocol to the approved compatibility list. Menu examples do not imply compatibility.'],
 capacity:['Capacity Management Mode',lab.chem==='Lithium'?['SOC','Voltage']:['Voltage'],'SOC 按剩余电量百分比管理，Voltage 按电压管理。以电池和固件支持为准。','SOC uses remaining charge in percent. Voltage uses battery voltage. Verify battery and firmware support.'],
 soc:['Discharge Stop SOC (%)','number','到达此剩余电量时停止放电。核实电池厂家限值和备用电量。','Stops discharge at this remaining charge. Check battery limits and reserve needs.'],
 volts:['Discharge Stop Voltage (V)','number','按电池厂家给出的放电截止电压设置。未提供通用默认值。','Use the battery manufacturer’s discharge cut-off. No universal value is assumed.'],
 forced:[forceName71(),'toggle',safety64(),safety64()],
 buzzer:['Buzzer','toggle','提示音开关。关闭声音不代表告警已解除。','Controls audible notifications. Muting does not clear an alarm.'],
 ssid:['Wi-Fi SSID','text','练习网络。现场请使用可联网的 2.4 GHz Wi-Fi。','Training network. On site use internet-connected 2.4 GHz Wi-Fi.'],
 pw:['Wi-Fi password','password','仅使用练习密码，注意大小写、空格和特殊字符。','Use the training password only. Check case, spaces and special characters.']
 }}
function read64(k){return k==='forced'?forced64:lab[k]}
function mutate64(k,v,repaint=true){
 stop();err='';focus64=k
 if(k==='forced'){forced64=v;if(!v)focus64=''}
 else lab[k]=v
 if(k==='chem'){lab.capacity=v==='Lithium'?'SOC':'Voltage';lab.volts='';lab.protocol='Demo Li'}
 if(['grid','localCode'].includes(k))lab.valid=false
 if(k==='ssid'||k==='pw')lab.conn=false
 if(k==='time'||k==='date')lab.clock=!!lab.time&&!!lab.date
 keep()
 if(repaint){let y=window.scrollY,top=$('.lab')?.scrollTop||0;render();if(wide&&$('.lab'))$('.lab').scrollTop=top;else window.scrollTo(0,y||0)}
}
function explain64(k){
 let a=schema64()[k],node=$('#explain64')
 if(a&&node){node.hidden=k==='grid';focus64=k;node.innerHTML='<b>'+a[0]+'</b><br>'+text64(a[2],a[3])}
}
function sync64(k,input){
 mutate64(k,input.value,false)
 document.querySelectorAll('[data-opt="'+k+'"]').forEach(el=>{if(el!==input)el.value=input.value})
 if(k==='periodFrom'||k==='periodTo'){const p=$('.period64');if(p)p.textContent=lab.periodFrom+' – '+lab.periodTo+'  ›'}
 if(k==='brightness')document.querySelectorAll('.bright64').forEach(el=>el.textContent=input.value+'%')
}
function field64(k,r){
 let [title,kind]=schema64()[k],v=read64(k),pos=r?'style="'+pos63(...r)+'"':'',cls=r?'edit63 field64':'side64'
 let attr=`class="${cls}" ${pos} data-opt="${k}" aria-label="${title}" title="${title}" onfocus="explain64('${k}')"`
 if(kind==='toggle')return `<button type="button" ${attr} role="switch" aria-checked="${!!v}" onclick="mutate64('${k}',${!v})"><span>${v?'ON':'OFF'}</span></button>`
 if(Array.isArray(kind))return `<select ${attr} onchange="mutate64('${k}',this.value)">${options(kind,v)}</select>`
 let lim=kind==='number'?'min="0" step="any" '+(['soc','stopSoc'].includes(k)?'max="100"':''):kind==='range'?'min="0" max="100"':''
 return `<input ${attr} type="${kind}" ${lim} value="${esc(v)}" autocomplete="off" autocapitalize="off" spellcheck="false" oninput="sync64('${k}',this)" onkeydown="if(event.key==='Enter'){event.preventDefault();${k==='pw'?'connect()':'this.blur()'}}">`
}
function area64(k){return k==='soc'&&lab.capacity==='Voltage'?'volts':k}
function map64(keys,rects){return keys.map((k,j)=>field64(area64(k),rects[j])).join('')}
function hour64(){let d=defaults64();lab.date=d.date;lab.time=d.time;if(stage()==='time')practiceCheck('clock');else setLab('clock',true)}
function quickFace64(s,app){
 let out='',map=map64
 if(!app){
 if(s==='time')out=field64('date',[57.3,31,38.8,11.8])+field64('time',[74,45,22,11.5])+label63([53.5,59,8.8,11],lab.brightness+'%','bright64')+field64('brightness',[62.8,60,33.2,9.5])+field64('timeout',[57.3,73,38.8,11.8])
 if(s==='grid')out=map(gridFields64,[[57.3,31,38.8,11.8],[88,46,8,10],[74,59,22,11.6],[74,73,22,11.6]])
 if(s==='limit')out=map(flowFields64.slice(0,4),[31,45,59,73].map(y=>[57.3,y,38.8,11.8]))
 if(s==='battery')out=(lab.chem==='Lithium'?field64('protocol',[57.3,31,38.8,11.8])+field64('chem',[22,31,32,11.8]):label63([2,31,42,11.8],'Battery Type','rename64')+field64('chem',[57.3,31,38.8,11.8]))+field64('capacity',[71,45,25,11.8])+field64(area64('soc'),[74,59,22,11.8])+(lab.capacity==='Voltage'?label63([3,59,68,11.8],'Discharge Stop Voltage (V)','rename64'):'')
 if(s==='wifi')out=field64('ssid',[57.3,31,38.8,11.8])+field64('pw',[57.3,45,38.8,11.8])+hit63([34.6,60,30.8,12.6],'Connect to Wi-Fi',lab.conn?'accept63()':'connect()',lab.conn?'✓ Connected':'',lab.conn?'true63':'')
 if(s==='power')out=field64('forced',[88,32,8,10])+field64('buzzer',[88,46,8,10])+hit63([43.8,60,12.4,22.3],'Power On','accept63()',forced64?'⛔':'','round64')
 if(pageFields64[s]){
 out+=['time','grid','limit','battery','wifi','power'].map((x,i)=>hit63([40.85+i*8.33,0,8.25,14.9],simNames[x],"jump(pathSim().indexOf('"+x+"'))",'','tab64')).join('')
 out+=hit63([1,1,8,12.5],'Back',"jump(lab.i-1)",'','tab64')+hit63([91.2,1,8.3,12.5],'Home',"jump(pathSim().indexOf('home'))",'','tab64')
 if(['time','limit'].includes(s))out+=hit63([56.4,89.7,10.5,8.7],'More settings',"openParams65()",'','nav64')
 }
 }else{
 if(['time','grid'].includes(s))out=hit63([4,9.5,92,9.2],'Sync Device Time',"hour64()",lab.clock?'✓ '+lab.date+' '+lab.time:'',lab.clock?'synced63':'')+map(gridFields64,[[53,28.4,39,6.2],[80,36.2,11,5.4],[69,43.7,24,7.1],[66,54.2,27,6]])+map(flowFields64,[[53,65.6,41,9.6],[58,76.2,36,5.7],[59,82.3,35,5.3],[53,88.3,41,7.6],[64,95.2,30,4.7]])
 if(['limit','battery'].includes(s))out=map(flowFields64,[[53,9.6,41,9.9],[59,20.4,35,5.2],[59,26.4,35,5.3],[51,32.1,43,7.1],[62,40.8,32,7.8]])+hit63([5,49.6,90,6.8],'Meter/CT Auto Check','meterHelp64()')+batteryFace64(61.2)
 if(['wifi','power'].includes(s))out=batteryFace64(4.2)+field64('ssid',[10.4,42.1,78,4.8])+field64('pw',[10.4,48,72,4.7])+hit63([82.5,48,10,4.7],'Show password','reveal63()')+hit63([12,55.7,36,5.7],'Cancel',"mutate64('pw','')")+hit63([53,55.7,36.5,5.7],'OK',lab.conn&&s==='wifi'?'accept63()':'connect()',lab.conn?'✓ OK':'',lab.conn?'true63':'')+(s==='power'?field64('forced',[79.8,69.8,14,5.5])+hit63([38,78.4,24,12],'Power On',s==='power'?'accept63()':"jump(pathSim().indexOf('power'))",forced64?'⛔':'','round64'):'')
 if(out)out+=hit63([2,0,10,5],'Back','jump(lab.i-1)','','tab64')
 }
 return out
}
function batteryFace64(y){
 return (lab.chem==='Lithium'?field64('protocol',[51,y,43,5.4])+field64('chem',[20,y,30,5.4]):label63([4,y,45,5.4],'Battery Type','rename64')+field64('chem',[51,y,43,5.4]))+field64('capacity',[60,y+5.8,34,5.6])+field64(area64('soc'),[67,y+11.6,27,5.8])+(lab.capacity==='Voltage'?label63([5,y+11,61,y>40?7.8:6.7],'Discharge Stop (V)','rename64'):'')
}
function meterHelp64(){panel63('<h2>Meter / CT</h2><p>'+text64('练习页面无法读出真实接线结果。请核对计量位置、方向及通信，按机型手册执行检查。','Training has no live readings. Check location, direction and communication using the model manual.')+'</p>'+A(L('ct'),'ct')).querySelector('a').onclick=()=>$('#dlg').close()}

function controls64(s,app){
 let keys=s==='settings'?['soc','charge','stopSoc','timed','periodFrom','periodTo']:pageFields64[s].map(area64),defs=schema64()
 if(app&&s==='time')keys=keys.slice(0,2)
 if(lab.chem==='Lead-acid')keys=keys.filter(k=>k!=='protocol')
 let note=defs[focus64]||defs[keys[0]]
 let fields=keys.map(k=>`<label class="line64"><span>${defs[k][0]}</span>${field64(k)}</label>`+(k==='grid'&&lab.grid!==code64?`<label class="line64">${text64('当地批准的标准名称','Approved local code')}<input class="side64" maxlength="45" placeholder="${text64('按设备菜单填写','As shown on device')}" value="${esc(lab.localCode)}" oninput="mutate64('localCode',this.value,false)"></label>`:'')+(k==='timeout'&&lab.timeout==='Custom'?`<label class="line64">min<input type="number" min="1" class="side64" value="${esc(lab.minutes)}" oninput="mutate64('minutes',this.value,false)"></label>`:'')).join('')
 let more=s==='limit'?modeNotes63(lang,{'Self-consumption':'self','Feed-in priority':'feed','Back-up':'backup'}[lab.work])+B('Meter / CT · '+text64('自检','Check'),'meterHelp64()'):''
 let action=s==='wifi'?B(text64('显示 / 隐藏','Show / hide'),'reveal63()')+B(lab.conn?t('next'):'Connect to Wi-Fi',lab.conn?'accept63()':'connect()','primary'):s==='time'?B('Sync Device Time','hour64()','primary'):B(s==='power'?(forced64?'⛔ '+text64('禁止混合电源启动','Start blocked'):'Power On'):t('next')+' ›','accept63()','primary')
 let src=s==='settings'?'s75':app?(s==='battery'||s==='limit'?'a46':'a35'):(s==='battery'||s==='limit'?'s91':s==='time'||s==='grid'?'s75':s==='power'?'s77':'s76')
 return `<div class="params64">${fields}</div><div class="help64" id="explain64" aria-live="polite"><b>${note[0]}</b><br>${text64(note[2],note[3])}</div>${more}<div class="row">${action}${B((app?'SolarVolt ':'Manual ')+src.slice(1)+' ↗',"zoom(books."+src+")",'plain')}</div>`
}
function invalid64(s){
 if(forced64&&['power','startup'].includes(s))return safety64()
 if(s==='settings'&&lab.timed&&(!lab.periodFrom||!lab.periodTo||lab.periodFrom===lab.periodTo))return text64('请检查时段起止时间','Check period start and end times')
 if(s==='time'&&(!lab.date||!lab.time||lab.timeout==='Custom'&&!(+lab.minutes>0)))return 'Date / Time / Timeout'
 if(s==='grid'){
 if(lab.grid!==code64&&!lab.localCode.trim())return text64('请填写当地标准名称','Enter the approved local code')
 if(lab.charge&&(!lab.stopSoc.trim()||!(+lab.stopSoc>=0&&+lab.stopSoc<=100)||!lab.chargeW.trim()||!(+lab.chargeW>=0)))return 'SOC 0–100% · W ≥ 0'
 }
 if(s==='battery'){
 if(lab.chem==='Lithium'&&(!lab.protocol||['Select…','Mismatch'].includes(lab.protocol)))return 'BMS · '+text64('核对电池协议','Check battery protocol')
 if(lab.capacity==='SOC'&&(!lab.soc.trim()||!(+lab.soc>=0&&+lab.soc<=100)))return 'SOC 0–100%'
 if(lab.capacity==='Voltage'&&(!lab.volts.trim()||!(+lab.volts>=40&&+lab.volts<=60)))return text64('请核对电池厂家截止电压及逆变器电压范围。','Confirm the battery cut-off and inverter voltage range.')
 }
 return ''
}
function jumpGuard64(i){
 if(forced64&&pathSim()[i]==='done'){bad(safety64());return true}
 return false
}
function resetDemo64(){forced64=false;initSim(true);keep();render()}


function getData64(){return [
 ['PV','70–500 V DC','MPPT 70–450 V DC · '+tr63('启动 90 V，输入上限 500 V。','Start 90 V. Absolute input limit 500 V.','स्टार्ट 90 V, अधिकतम 500 V।','بدء 90 فولت، الحد الأقصى 500 فولت.','Khởi động 90 V, tối đa 500 V.')],
 ['BAT','40–60 V DC',tr63('同时核对电池厂家限值及极性。','Also check battery limits and polarity.','बैटरी की सीमा और ध्रुवता जाँचें।','تحقق من حدود البطارية والقطبية.','Kiểm tra giới hạn pin và cực tính.')],
 ['GRID','176–264 V AC',tr63('L–N。另须满足当地并网标准。','L–N. Local grid requirements also apply.','L–N. स्थानीय नियम भी लागू हैं।','L–N. راجع شروط الشبكة المحلية.','L–N. Tuân thủ yêu cầu lưới tại chỗ.')],
 ['Hz','50 / 60 Hz',tr63('额定频率，按当地电网核对。','Nominal frequency. Check the local grid.','स्थानीय आवृत्ति जाँचें।','التردد الاسمي للشبكة المحلية.','Tần số danh định của lưới.')]
]}
function range64(i){
 const [label,value,note]=getData64()[i]
 return `<section class="range64"><span>${tr63('核验参考','Check reference','संदर्भ','مرجع الفحص','Tham chiếu')} · ${label}</span><b dir="ltr">${value}</b><small>${note} · SE 5.2 / 11 · p.69, 101</small></section>`
}
let origin64=null,activeSim64=null,scroll64=0,proSave64=null
function travel64(next){
 if(!route)return
 let sim=['app','lcd'].includes(next)
 if(route.startsWith('pro-single')){
 let frame=$('iframe')
 if(frame?.contentWindow?.snapshot64)proSave64=frame.contentWindow.snapshot64()
 }
 if(next==='home'){origin64=activeSim64=null;return}
 if(method&&!sim){
  activeSim64={route,wide,pos:lab.i,parallel,scroll:window.scrollY,methodKey:key()}
  if(next===origin64?.route)activeSim64=null
 }else if(sim&&!method){
  if(!activeSim64||activeSim64.route!==next){
   let from=route
   if(route.startsWith('pro-')&&window.proStep63!=='')from='pro-'+system()+'-'+window.proStep63
   origin64=from==='home'?null:{route:from,scroll:window.scrollY}
  }
 }
}
function resume64(){
 if(!method||activeSim64?.route!==method||entry63)return
 let x=activeSim64;activeSim64=null
 if(x.parallel===parallel&&x.methodKey===key()){
 lab.i=Math.min(pathSim().length-1,x.pos);wide=x.wide;scroll64=x.scroll
 }
}
function back64(){
 let x=method?origin64:activeSim64
 if(!x||route==='home')return ''
 let label=method?tr63('返回安装指导','Back to guide','गाइड पर वापस','العودة إلى الدليل','Về hướng dẫn'):tr63('返回模拟器','Back to simulator','सिम्युलेटर पर वापस','العودة للمحاكي','Về mô phỏng')+' · '+x.route.toUpperCase()
 return B('‹ '+label,'return64()','back64')
}
function return64(){if(document.body&&trail71.length)return back71();
 let from=method?origin64:activeSim64
 if(!from)return nav('home')
 if(!method){parallel=from.parallel;save('system',+parallel)}
 scroll64=from.scroll;nav(from.route)
}
function place64(){
 if(!document.body)return
 let bar=$('#return64');if(!bar){bar=document.createElement('div');bar.id='return64';$('#view').before(bar)}
 if(window.returnGuide66==='pro-parallel-0'&&route==='pro-parallel-0')window.resume67=true
 if(window.returnGuide66&&['home','pro-single-6','pro-parallel-0'].includes(route))window.returnGuide66=null
 bar.innerHTML=back64()||((window.returnGuide66&&['ct','battery','faults','pro-single-3','pro-parallel-1'].includes(route))?B('‹ '+tr63('返回系统总览','Back to overview','सिस्टम','النظام','Tổng quan'),"nav(window.returnGuide66)",'back64'):'')
 if(scroll64){let y=scroll64;scroll64=0;requestAnimationFrame(()=>window.scrollTo(0,y))}
}
function demoMarkup64(i){
 let tabs=['PV','BAT','GRID','Hz',tr63('开机','Start','चालू','بدء','Bật'),tr63('关机','Stop','बंद','إيقاف','Tắt')]
 return `<div class="row demos63 navdemo64">${tabs.map((s,n)=>B(s,'demo63('+n+')',i===n?'primary':'')).join('')}</div>`
}
function blocked64(i,host){
 return `<div class="lock64">⛔ ${text64('已暂停常规开机练习','Normal startup blocked')}<br>${text64('仅光伏启动开关仍为 ON。请在模拟器中将其关闭，再开始演示。','PV-only startup is ON. Turn it off in the simulator before starting the demo.')}</div>`
}
function attachDemo64(host,i){
 if(!host)return
 host.stop64?.()
 demo63(i,host)
}
function app64(){nav('app')}

function proStage64(n){log66('pro-single',n+1);window.proStep63=n}
function isForced64(){return forced64}
function showManual64(k){zoom(books[k])}

function rangeList64(){
 return '<details style="margin:10px 0;font-size:14px;line-height:1.5"><summary style="cursor:pointer">'+tr63('核验参考范围','Measurement references','माप संदर्भ','نطاق القياس','Tham chiếu đo')+' · PV / BAT / GRID / Hz</summary>'+getData64().map((_,j)=>range64(j)).join('')+'</details>'
}

let record62={},actual={},photos=[],signature=''
const items62=()=>['Site','Date','Installer','Model','Grid code','Battery / BMS','CT / Meter','Alarm status',...range(count()).map(i=>'INV '+(i+1)+' · SN / Master DSP / Slave DSP / CSB'),'Notes']
const verify62=()=>['PE, polarity, torque & covers','Grid code approved for site','Metering & battery verified where fitted','No active alarms',...(parallel?['Firmware matched','LCD shows P '+count(),'App shows Parallel mode']:[])]
function report(){
 const r=record62
 return title(t('report'),menu())+`<div class="box pad stack">${alertBox(T('仅记录实际检查。资料仅在本页内存，刷新会清空，请先保存。|Enter field results only. Save before refreshing. This form is held in memory only.|أدخل نتائج الموقع فقط واحفظ قبل التحديث.|Chỉ ghi kết quả thực địa. Lưu trước khi tải lại.'),'warn')}
 <div class="fields">${items62().map((x,i)=>`<label class="field">${x}<input type="${i===1?'date':'text'}" maxlength="90" value="${esc(r[x])}" oninput="record62['${x}']=this.value"></label>`).join('')}</div>
 ${verify62().map(x=>`<label class="ck"><input type="checkbox" ${actual[x]?'checked':''} onchange="actual['${x}']=this.checked">${x}</label>`).join('')}
 <label>Photos · max 3 <input type="file" accept="image/*" multiple onchange="loadPhotos(this.files)"></label>
 <div id="photos">${photos.map(x=>'<img width="110" src="'+x+'">').join('')}</div>
 <label>Installer signature</label><canvas id="sign" width="650" height="140"></canvas>
 <div class="tabs">${B('Clear signature',"signature='';render()")}${B('PDF · English','pdf62()','primary')}${B('New site',"if(confirm('Clear site data and checks?')){record62={};actual={};photos=[];signature='';checks={};put('tools',checks);save('qsingle',0);save('qparallel',0);render()}")}</div></div>${support()}`}
async function loadPhotos(files){
 photos=[]
 for(let f of [...files].slice(0,3)){try{let im=await createImageBitmap(f),a=document.createElement('canvas'),k=Math.min(1,960/Math.max(im.width,im.height));a.width=k*im.width;a.height=k*im.height;a.getContext('2d').drawImage(im,0,0,a.width,a.height);photos.push(a.toDataURL('image/jpeg',.8));im.close()}catch{flash('Use JPG or PNG')}}
 render()
}
function bindSign(){
 let a=$('#sign'),c=a.getContext('2d'),down=false
 if(signature){let i=new Image;i.onload=()=>c.drawImage(i,0,0);i.src=signature}
 a.onpointerdown=e=>{a.setPointerCapture(e.pointerId);down=true;c.beginPath();c.lineWidth=3}
 a.onpointermove=e=>{if(down){let r=a.getBoundingClientRect();c.lineTo((e.clientX-r.left)*650/r.width,(e.clientY-r.top)*140/r.height);c.stroke();signature=a.toDataURL()}}
 a.onpointerup=a.onpointercancel=()=>down=false
}
function pdf62(){
 const draft=!signature||!verify62().every(x=>actual[x])||items62().slice(0,-1).some(x=>!record62[x]?.trim())
 if(!draft)log66('completed');$('#printout')?.remove()
 let p=document.createElement('article');p.id='printout';p.dir='ltr';p.lang='en'
 p.innerHTML=`<h2>Senergy　/　Installation record　·　V7.4</h2><h3>${draft?'DRAFT — incomplete':'Installer self-check'}　·　${count()} × single-phase</h3>${items62().map(x=>'<div><b>'+x+'</b>　'+esc(record62[x]||'—')+'</div>').join('')}<h3>Site verification</h3>${verify62().map(x=>'<div>'+(actual[x]?'[X] ':'[　] ')+x+'</div>').join('')}<p>${photos.map(x=>'<img src="'+x+'">').join('')}</p>Installer signature ${signature?'<img src="'+signature+'">':'—'}<p>Field entries only. No live device data or manufacturer approval.</p>`
 document.body.append(p);Promise.all([...p.querySelectorAll('img')].map(i=>i.decode())).then(()=>window.print())
}

function dock65(node){
 let head=$('header .head>.row:last-child')
 if(!head)head=$('header .head>div')
 if(head){head.querySelector('.tools65')?.remove();head.insertAdjacentHTML('afterbegin','<span class="tools65">'+B('⌕','search63()','','aria-label="Search"')+'</span>')}
 node.innerHTML='<button aria-label="Move or collapse" style="touch-action:none;cursor:grab">⠿</button>'+B('✎ '+fbName(),'feedback63()')
 let h=node.firstChild
 h.onpointerdown=e=>{
 let r=node.getBoundingClientRect(),x=e.clientX,y=e.clientY,moved=false
 h.setPointerCapture(e.pointerId)
 h.onpointermove=p=>{
 let dx=p.clientX-x,dy=p.clientY-y
 if(Math.hypot(dx,dy)<5&&!moved)return
 moved=true;Object.assign(node.style,{inset:'auto',left:Math.max(0,Math.min(innerWidth-r.width,r.x+dx))+'px',top:Math.max(0,Math.min(innerHeight-r.height,r.y+dy))+'px'})
 }
 h.onpointerup=()=>{h.onpointermove=null;if(!moved){node.classList.toggle('small65');node.style.cssText=''}}
 }
 h.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')node.classList.toggle('small65')}
 window.addEventListener('resize',resetDock65)
}
function resetDock65(){$('#dock63').style.cssText=''}
function proScene63(n){
 window.proStep63=n;log66(route==="faults"?"faults":"pro-"+system(),parallel?parOrder71.indexOf(n)+1:[1,7,2,3,4,5,8,6].indexOf(n)+1)
 let links=[],note=parallel&&n===5&&!forced64?warning64():''
 if(!parallel&&n===9)links.push([t('kit'),'proKit63()'])
 if(parallel&&n===9)links.push(['▶ PV · BAT · GRID · Hz','demo63(0)'])
 if(parallel&&n===5)links.push(['▶ ON / OFF','demo63(4)'])
 return note+(links.length?'<div class="links65">'+links.map(([x,a])=>'<button onclick="parent.'+a+'">'+x+' ↗</button>').join('')+'</div>':'')
}
function gloves65(){return [books.tool15,T(toolList[15]),T('必备|Required|مطلوب|Bắt buộc|अनिवार्य'),checked('k015')]}
function setGloves65(value){checks[key()+'/k015']=value;put('tools',Object.fromEntries(Object.entries(checks).filter(([k])=>k.split('/').pop().startsWith('k'))))}
function theatre65(d,host){
 let run=d.querySelector('#run63');if(!run)return
 let doc=d.ownerDocument,bar=run.parentElement,full=doc.createElement('button')
 full.textContent='⛶';full.title=tr63('全屏','Fullscreen')
 full.onclick=()=>{d.classList.toggle('theatre65');full.textContent=d.classList.contains('theatre65')?'↙':'⛶';d.scrollTop=0}
 let opts=doc.createElement('details');opts.innerHTML='<summary>↺ · ×</summary>'
 opts.append(d.querySelector('#again63'),d.querySelector('#speed63'))
 bar.replaceChildren(run,full,opts,bar.querySelector('small'))
}
function openParams65(){let p=$('.params64');if(!p)return;if(p.parentElement.tagName==='DETAILS')p.parentElement.open=true;p.scrollIntoView({block:'nearest'})}
function layout65(){
 track66();enhance66()
 if(route!=="kit"&&route!=="config")window.guideBack65=''
 if(route==='kit'&&window.guideBack65&&!activeSim64)$('#return64').innerHTML=B('‹ '+tr63('返回安装指导','Back to guide','गाइड पर वापस','العودة إلى الدليل','Về hướng dẫn'),"nav(window.guideBack65)",'back64')
 let a=$('.lab aside'),target=$('#view .reader .box')
 if(route.startsWith('quick-')&&target){
 if(false)target.insertAdjacentHTML('beforeend',B('▶ PV · BAT · GRID · Hz','demo63(0)'))
 if(page===5)target.insertAdjacentHTML('beforeend',B('▶ ON / OFF','demo63(4)'))
 }
 if(!a)return
 let s=stage(),p=a.querySelector('.params64');if(s==='grid'&&a.querySelector('#explain64 b')?.textContent==='Standard Code')a.querySelector('#explain64').hidden=true
 function fold(label,cls){let f=document.createElement('details');f.className='fold65 '+cls;f.innerHTML='<summary>'+label+'</summary>';return f}
 if(p&&s!=='grid'){
 let g=fold(tr63('编辑参数','Edit parameters','सेटिंग बदलें','تعديل الإعدادات','Chỉnh thông số'),'edit65')
 g.open=!!window['expanded65'+method+s]
 g.ontoggle=()=>window['expanded65'+method+s]=g.open
 p.before(g);g.append(p)
 }
 let tips=fold('ⓘ '+tr63('说明与资料','Help & references','सहायता','المساعدة','Trợ giúp'),'refs65')
 a.querySelectorAll('.support,.sopLink,.plain,small.advice64').forEach(x=>tips.append(x))
 if(s==='power'||s==='startup')a.insertAdjacentHTML('beforeend',B('▶ ON / OFF','demo63(4)'))
 a.append(tips)
 let hint=$('.lab>.spread+button');if(hint)$('.lab>.spread .tabs')?.append(hint)
}


let stats66,previous66=''
function log66(feature,step=0){
 if(!document.body||(!window.ready66&&feature.startsWith("pro-"))||navigator.doNotTrack==='1')return
 try{
 let now=Date.now(),id=sessionStorage.guide66
 if(!id||now-Number(sessionStorage.ts66)>1800000)sessionStorage.guide66=id=crypto.randomUUID()
 sessionStorage.ts66=now
 let key=id+feature+step+lang
 if(previous66===key)return
 previous66=key
 api63('visit',{method:'POST',keepalive:true,body:JSON.stringify({sid:id,feature,step,locale:lang,device:innerWidth<600?'mobile':innerWidth<1050?'tablet':'desktop'})}).catch(()=>{})
 }catch{}
}
function track66(){
 if(method)log66(method+'-'+system(),lab.i+1)
 else if(route.startsWith('quick-'))log66(route,page+1)
 else if(!route.startsWith('pro-'))log66(route,route==='kit'?tab+1:0)
}
// Power is calculated in hundredths of a kW per unit. Positive BAT = charging, GRID = import.
function defaults67(mode){return {pv:true,bat:true,ac:mode!=='offgrid',backup:true,gen:false}}
function solve67(mode,s,t){
 const grid=s.ac&&mode!=='offgrid',island=!grid
 let wave=Math.round(5*Math.sin(t/6)+3*Math.sin(t/3)),pv=s.pv?({self:460,backup:310,offgrid:97,feed:490}[mode]+wave):0
 if(s.day74!=null)pv=Math.round(pv*s.day74);let home=grid?140+Math.round(4*Math.cos(t/5)):0,eps=s.backup?160+Math.round(3*Math.sin(t/4)):0
 let gen=0,bat=0,ac=0,delta=pv-home-eps
 if(island&&s.gen){gen=Math.max(0,-delta+(s.bat?55:0));delta+=gen}
 if(island){
  if(s.bat)bat=Math.min(delta,220)
  else if(delta<0)eps=0
  pv=Math.max(0,eps+bat-gen)
 }else{
  if(s.bat){
   if(mode==='backup')bat=Math.min(pv,170)
   else if(mode==='feed')bat=Math.max(0,delta-155)
   else bat=Math.max(-195,Math.min(195,delta))
  }
  ac=home+eps+bat-pv
 }
 return {pv,bat,gen,backup:eps,home,ac,bus:home-ac}
}
let selected67='self',timer67,states67={}
function enhance66(){
 clearInterval(timer67)
 if(route!=='home')return
 let chart=$('.chart'),map=$('.map')
 if(parallel)for(let [k,i] of [['pv',3],['load',2]])map.querySelector('.dev.'+k).onclick=()=>wire71=i
 if(!parallel)for(let [key,id] of [['pv',6],['load',3]])map.querySelector('.dev.'+key).onclick=()=>window.wire66=id
 map.insertAdjacentHTML('beforebegin','<div class="host67"></div>')
 install67(chart,0)
}
function install67(root,n){
 clearInterval(timer67)
 const q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)],doc=root.ownerDocument,pro=!!n,factor=n||count(),id=pro?'pro'+n:'home'+factor
 const keys=['pv','bat','ac','backup','gen'],labels=['PV','BAT','GRID','BACKUP','GEN']
 let mode=selected67,mem=states67[id],s=pro&&mem?.mode===mode?mem.s:defaults67(mode),d,started=Date.now()
 let last=Date.now(),soc=mem?.mode===mode?mem.soc:mode==='backup'?48:mode==='offgrid'?71:78
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const fmt=v=>(Math.abs(v)*factor/100).toFixed(2)+' kW'
 const host=q('.host67')
 let map=pro?q('.se-map'):q('.map')
 root.querySelector('.read67')?.remove()
 map.insertAdjacentHTML('afterend',`<div class="read67"><span>${T('运行模拟|Simulation|محاكاة|Mô phỏng|सिमुलेशन')}${factor>1?' · '+factor+' × INV':''}</span><b dir="ltr"></b><button>↻ ${T('重置|Reset|إعادة|Đặt lại|रीसेट')}</button></div>`)
 let bar=q('.read67')
 function choose(k){
 mode=selected67=k;s=defaults67(k);soc=k==='backup'?48:k==='offgrid'?71:78;started=Date.now();paint()
 }
 function paint(){
 root.querySelector('.read67 button:not(.tip70),.host67>button').onclick=()=>choose(mode);modeUI70(root,mode,choose,pro)
 draw()
 }
 function toggle(k){
 if(k==='ac'&&mode==='offgrid')return
 s[k]=!s[k]
 if(k==='gen'&&s.gen)s.ac=false
 if(k==='ac'&&s.ac)s.gen=false
 draw()
 }
 function bind(el,fn){
 el.setAttribute('role','button');el.setAttribute('tabindex','0');el.onclick=fn
 el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)fn()}}
 }
 if(pro){
 const svg=q('#sysSvg')
 q('.mobile67')?.remove()
 map.insertAdjacentHTML('afterend','<div class="mobile67">'+keys.map(k=>'<button data-device="'+k+'"><strong></strong><small></small></button>').join('')+'</div>')
 svg.querySelectorAll('[data-power]').forEach(e=>e.remove())
 system72(root,n,bind)
 keys.forEach((k,i)=>{
 let [x,y]=[[67,147],[280,345],[786,147],[439,345],[68,345]][i]
 svg.insertAdjacentHTML('beforeend',`<g class="power" data-power="${k}" transform="translate(${x} ${y})"><rect x="-67" width="134" height="54" rx="11"/><text class="state" x="-16" y="20"></text><text class="watts" y="42"></text><rect class="rail67" x="28" y="8" width="27" height="15" rx="7.5"/><circle class="knob67" cx="36" cy="15.5" r="5.5" fill="white" stroke="none"/></g>`)
 bind(q('[data-power='+k+']'),()=>toggle(k))
 q('[data-device='+k+']').onclick=()=>toggle(k)
 let icon=q('[data-switch='+k+']')
 icon.setAttribute('aria-label',labels[i]);bind(icon,()=>k==='ac'?grid72():component66(k,fmt(d[k])))
 })
 bind(q('#seHouse'),()=>component66('home',fmt(d.home)))
 bind(q('#seCT'),()=>nav('ct'))
 bind(q('#seLCD'),()=>nav('lcd'))
 bind(q('#seTerminals'),()=>n>1?doc.defaultView.go(1):doc.defaultView.goStage(3))
 q('#lcdHint').textContent=T('点击 LCD 进入快速设置|LCD · Quick settings|إعداد الشاشة|LCD · Cài đặt nhanh|LCD · सेटअप')
 q('#seLCD').setAttribute('aria-label',q('#lcdHint').textContent)
 q('#seTitle').textContent=T('系统总览|System overview|النظام|Tổng quan|सिस्टम')
 q('.tip67').textContent=T('点设备查看指导，点下方卡片模拟通断。电网与发电机在演示中互斥。|Tap icons for help and cards to switch. Grid and generator are exclusive in this demo.|الأيقونات للشرح والبطاقات للتبديل. الشبكة والمولد بديلان في المحاكاة.|Chạm biểu tượng để xem, thẻ để bật/tắt. Mô phỏng không dùng lưới và máy phát đồng thời.|जानकारी के लिए आइकन और स्विच के लिए कार्ड दबाएँ। डेमो में ग्रिड और जनरेटर अलग हैं।')
 }
 meterBadge71(root,pro);const motion=motion74(root,pro,s,()=>s,draw);function draw(){
 let t=(Date.now()-started)/1000
 d=solve67(mode,s,reduced?0:t);motion(d,s)
 let charging=d.bat>0,discharging=d.bat<0
 if(s.bat&&!reduced)soc=Math.min(99,Math.max(1,soc+d.bat*Math.min(500,Date.now()-last)/2500000))
 last=Date.now();states67[id]={mode,s,soc,d}
 const badge=q('.soc71');if(badge){badge.textContent=s.bat?Math.floor(soc)+'%':'—';badge.setAttribute('aria-label','SOC '+badge.textContent)}
 root.dataset.bat=charging?'in':discharging?'out':'idle'
 root.dataset.grid=d.ac>0?'in':d.ac<0?'out':'idle'
 root.dataset.sun=+!!d.pv;root.dataset.load=+!!d.backup;root.dataset.live=+!!(d.pv||d.ac||d.gen||d.bat||d.backup)
 if(!pro){
 let paths=all('path.power')
 ;['pv','battery','grid','load'].forEach((k,i)=>{
 let v=d[keys[i]],dev=q('.dev.'+k)
 dev.querySelector('strong').textContent=fmt(v)+(i===1&&v?(v>0?' ↓':' ↑'):i===2&&v?(v>0?' ←':' →'):'')
 dev.classList.toggle('idle66',!v&&!(i===2&&s.ac))
 paths[i].style.opacity=v?1:0;paths[i].style.animationPlayState=v?'running':'paused';paths[i].style.animationDuration=(Math.abs(v)>300?1.05:1.65)+'s';paths[i].style.animationDirection=v<0?'reverse':'normal'
 })
 return
 }
 keys.forEach((k,i)=>{
 let btn=q('[data-power='+k+']'),icon=q('[data-switch='+k+']'),on=s[k],v=d[k]
 btn.setAttribute('aria-pressed',on);btn.setAttribute('aria-disabled',k==='ac'&&mode==='offgrid')
 icon.classList.toggle('se-off',!on);icon.classList.toggle('working67',!!v)
 btn.querySelector('.state').textContent=labels[i]+' '+(on?'ON':'OFF')
 btn.querySelector('.watts').textContent=(k==='gen'&&on&&!v?W70('待机','Standby','استعداد','Chờ','तैयार')+' · ':'')+fmt(v)+(k==='ac'&&v?(v>0?' ↓':' ↑'):'')
 let mobile=q('[data-device='+k+']')
 mobile.setAttribute('aria-pressed',on)
 mobile.disabled=k==='ac'&&mode==='offgrid'
 mobile.firstChild.textContent=btn.querySelector('.state').textContent
 mobile.lastChild.textContent=btn.querySelector('.watts').textContent
 })
 q('#seHouse').classList.toggle('se-off',!d.home)
 q('#seCT').classList.toggle('se-off',!s.ac)
 for(let [k,w,c,reverse,normal] of [
 ['PV',d.pv,'#e49b10'],['GEN',d.gen,'#dd7428'],['EPS',d.backup,'#8351be'],['Home',d.home,'#0b8993'],
 ['BAT',d.bat,'#059579','M280 221V203H253V170H309V157','M309 157V170H253V203H280V221'],
 ['Bus',d.bus,'#147fa6','M506 78H399','M399 78H506'],
 ['Link',d.ac,'#0672d2','M514 78H546','M546 78H514'],
 ['AC',d.ac,'#0672d2','M588 78H721','M721 78H588']]){
 let p=q('#se'+k),dot=q('#seMotion path[data-trace="se'+k+'"]')
 if(normal&&p.getAttribute('d')!==(w<0?reverse:normal))p.setAttribute('d',w<0?reverse:normal)
 p.classList.toggle('se-off',!w);p.style.stroke=c;trace72(dot,p,w,c)
 }
 }
 paint()
 timer67=setInterval(()=>{if(!root.isConnected||!doc.defaultView){clearInterval(timer67);return}if(!doc.hidden&&root.getClientRects().length&&!$('#dlg')?.open)draw()},500)
}

function component66(k,reading){
 const info={
 pv:['PV','光伏输入|PV input|دخل شمسي|Đầu vào PV|पीवी','PV ±','pro-single-3',0],
 bat:['Battery',L('battery'),'BAT ± · BMS','battery',1],
 ac:['GRID',L('ct'),'GRID · CT','ct',2],
 backup:['BACKUP','备电负载|Backup load|احتياطي|Dự phòng|बैकअप','BACKUP ≠ GRID','pro-single-3'],
 gen:['GEN','发电机|Generator|مولد|Máy phát|जनरेटर','GEN','pro-single-3'],
 home:['Home','家庭负载|Home load|حمل المنزل|Tải nhà|घर','GRID · CT','ct']
 }[k]
 let [name,title,term,r,i]=info
 if(parallel&&r==='pro-single-3')r='pro-parallel-1'
 let d=panel63(`<h2>${name} · ${T(title)}</h2><p>${term}　<b>${esc(reading)}</b></p><div class="row">${B(L('pro'),'','primary')}${B(L('faults'),'')}${i!=null?B('▶ '+name+' · V',''):''}</div>`)
 let actions=[()=>nav(r),()=>nav('faults'),()=>demo63(i)]
 d.querySelectorAll('.row button').forEach((b,j)=>b.onclick=()=>{d.close();window.returnGuide66=parallel?'pro-parallel-7':'pro-single-6';window.wire66={pv:6,bat:5,ac:2,backup:3,gen:4}[k];if(j!==0||!['pv','backup','gen'].includes(k))window.wire66=null;if(parallel){window.wire66=null;wire71=j===0?({pv:3,backup:2}[k]??null):null}if(parallel&&k==='gen'&&j===0)return showSop(1);actions[j]()})
}

const wizStepsMap = {
      zh: [
        { label: '1. PE 接地', spec: '≥10 mm² · M4 · 1.2 N·m', desc: '将 OT8-4 黄绿接地线可靠拧紧至机身右侧接地螺丝' },
        { label: '2. 拆开面盖', spec: '3×M4 · 1.2 N·m', desc: '使用十字螺丝刀卸下底部接线仓盖板 3 颗 M4 螺丝' },
        { label: '3. GRID 并网', spec: '8–10 mm² · 1.2 / 7–8 N·m', desc: '压接 L/N/PE 管型端子，穿入防水格兰头并拧紧' },
        { label: '4. BACKUP 备电', spec: '8–10 mm² · 1.2 / 5–6 N·m', desc: '连接重要负载 (EPS) 输出端 L / N / PE' },
        { label: '5. GEN 发电机', spec: '5.3–6 mm² · 1.2 / 7–8 N·m', desc: '连接发电机或智能负载 L / N 接线端子' },
        { label: '6. BAT 电池', spec: '16–53.5 mm² · M6 3.0 N·m', desc: 'BAT+ 红 / BAT- 黑压接 OT 端子并套热缩管' },
        { label: '7. PV 光伏', spec: '4–6 mm² PV1-F · MC4', desc: '插接前用万用表确认正负极性及开路电压 < 500V' },
        { label: '8. COM 通信', spec: 'CT / BMS / RS485 / PARAL', desc: 'CT 箭头指向逆变器 · BMS 第 4/5 脚为 CAN 通信' }
      ],
      en: [
        { label: '1. PE Earth', spec: '≥10 mm² · M4 · 1.2 N·m', desc: 'OT8-4 Green-Yellow wire to side PE screw' },
        { label: '2. Cover', spec: '3×M4 · 1.2 N·m', desc: 'Remove bottom wiring cover screws' },
        { label: '3. GRID', spec: '8–10 mm² · 1.2 / 7–8 N·m', desc: 'L / N / PE ferrule crimping & gland tighten' },
        { label: '4. BACKUP', spec: '8–10 mm² · 1.2 / 5–6 N·m', desc: 'EPS Critical Load output (L / N / PE)' },
        { label: '5. GEN', spec: '5.3–6 mm² · 1.2 / 7–8 N·m', desc: 'Generator / Smart Load L / N input' },
        { label: '6. BAT', spec: '16–53.5 mm² · M6 3.0 N·m', desc: 'BAT+ (Red) / BAT- (Black) with heat-shrink' },
        { label: '7. PV', spec: '4–6 mm² PV1-F · MC4', desc: 'Verify polarity & Voc < 500V before Click' },
        { label: '8. COM', spec: 'CT / BMS / RS485 / PARAL', desc: 'CT arrow: Grid → Inverter · BMS Pin 4/5 CAN' }
      ],
      ar: [
        { label: '1. التأريض PE', spec: '≥10 mm² · M4 · 1.2 N·m', desc: 'توصيل سلك التأريض الأصفر-الأخضر بالطرف الجانبي' },
        { label: '2. الغطاء', spec: '3×M4 · 1.2 N·m', desc: 'فك مسامير الغطاء السفلي للأسلاك' },
        { label: '3. الشبكة GRID', spec: '8–10 mm² · 1.2 / 7–8 N·m', desc: 'توصيل L / N / PE وشد صامولة العزل' },
        { label: '4. الاحتياطي BACKUP', spec: '8–10 mm² · 1.2 / 5–6 N·m', desc: 'مخرج الأحمال الحرجة (L / N / PE)' },
        { label: '5. المولد GEN', spec: '5.3–6 mm² · 1.2 / 7–8 N·m', desc: 'مدخل المولد أو الحمل الذكي L / N' },
        { label: '6. البطارية BAT', spec: '16–53.5 mm² · M6 3.0 N·m', desc: 'BAT+ (أحمر) / BAT- (أسود) مع عازل حراري' },
        { label: '7. الألواح PV', spec: '4–6 mm² PV1-F · MC4', desc: 'تحقق من القطبية والجهد < 500V قبل التوصيل' },
        { label: '8. الاتصال COM', spec: 'CT / BMS / RS485', desc: 'سهم CT نحو العاكس · BMS Pin 4/5 CAN' }
      ],
      vi: [
        { label: '1. Tiếp địa PE', spec: '≥10 mm² · M4 · 1.2 N·m', desc: 'Nối dây vàng-xanh OT8-4 vào ốc tiếp địa bên hông' },
        { label: '2. Mở nắp', spec: '3×M4 · 1.2 N·m', desc: 'Tháo 3 ốc M4 của nắp hộp đấu dây phía dưới' },
        { label: '3. Hòa lưới GRID', spec: '8–10 mm² · 1.2 / 7–8 N·m', desc: 'Bấm đầu cốt L/N/PE và siết chặt ốc siết cáp' },
        { label: '4. Dự phòng BACKUP', spec: '8–10 mm² · 1.2 / 5–6 N·m', desc: 'Ngõ ra tải ưu tiên (EPS) L / N / PE' },
        { label: '5. Máy phát GEN', spec: '5.3–6 mm² · 1.2 / 7–8 N·m', desc: 'Ngõ vào máy phát hoặc tải thông minh L / N' },
        { label: '6. Pin BAT', spec: '16–53.5 mm² · M6 3.0 N·m', desc: 'BAT+ (Đỏ) / BAT- (Đen) bọc ống co nhiệt' },
        { label: '7. PV Năng lượng', spec: '4–6 mm² PV1-F · MC4', desc: 'Đo kiểm cực tính & Voc < 500V trước khi cắm' },
        { label: '8. Giao tiếp COM', spec: 'CT / BMS / RS485', desc: 'Mũi tên CT hướng về biến tần · BMS Pin 4/5 CAN' }
      ]
    };

    const art70 = [
  "<rect x=\"83\" y=\"20\" width=\"147\" height=\"194\" rx=\"10\" fill=\"#22364e\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"89\" y=\"26\" width=\"135\" height=\"182\" rx=\"6\" fill=\"#182b41\" stroke=\"#38526a\" stroke-width=\"1.5\"/><rect x=\"102\" y=\"36\" width=\"106\" height=\"72\" rx=\"5\" fill=\"#2d4259\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><path d=\"M114 47h81\" stroke=\"#102037\" stroke-width=\"4\" fill=\"none\"/><path d=\"M114 56h81\" stroke=\"#102037\" stroke-width=\"4\" fill=\"none\"/><path d=\"M114 65h81\" stroke=\"#102037\" stroke-width=\"4\" fill=\"none\"/><path d=\"M114 74h81\" stroke=\"#102037\" stroke-width=\"4\" fill=\"none\"/><path d=\"M114 83h81\" stroke=\"#102037\" stroke-width=\"4\" fill=\"none\"/><path d=\"M114 92h81\" stroke=\"#102037\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"69\" width=\"86\" height=\"78\" rx=\"5\" fill=\"#304762\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><circle cx=\"270\" cy=\"108\" r=\"13\" fill=\"#102037\" stroke=\"#94aec7\" stroke-width=\"1.6\"/><text x=\"155\" y=\"155\" style=\"font-size:20px\" fill=\"#63ebbf\">PE</text><path d=\"M155 165v14m-16 0h32m-26 7h20m-14 7h8\" stroke=\"#63ebbf\" stroke-width=\"2.4\" fill=\"none\"/><path d=\"M318 196v-29m-6 6l6-6 6 6\" stroke=\"#61dbff\" stroke-width=\"2.6\" fill=\"none\"/><text x=\"346\" y=\"65\" style=\"font-size:13px\" fill=\"#61dbff\">M4</text><g class=\"part\" style=\"--x:0px;--y:70px;--angle:0deg;--delay:0.35s;--dur:1.25s;--alpha:1\"><path d=\"M270 134v147\" stroke=\"#94aec7\" stroke-width=\"12\" fill=\"none\"/><path d=\"M270 134v147\" stroke=\"#139460\" stroke-width=\"10\" fill=\"none\"/><path d=\"M270 134v147\" stroke=\"#ffe45a\" stroke-width=\"10\" stroke-dasharray=\"7 9\"/><rect x=\"261\" y=\"115\" width=\"18\" height=\"30\" rx=\"3\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><circle cx=\"270\" cy=\"108\" r=\"17\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><circle cx=\"270\" cy=\"108\" r=\"9\" fill=\"#102037\" stroke=\"#102037\" stroke-width=\"1.6\"/><rect x=\"260\" y=\"139\" width=\"20\" height=\"17\" rx=\"3\" fill=\"#139460\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/></g><g class=\"part\" style=\"--x:83px;--y:0px;--angle:0deg;--delay:1.55s;--dur:0.9s;--alpha:0\"><circle cx=\"270\" cy=\"108\" r=\"12\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M262.8 108h14.399999999999999M270 100.8v14.399999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/></g><g class=\"part\" style=\"--x:0px;--y:0px;--angle:-360deg;--delay:2.46s;--dur:1s;--alpha:1\"><path d=\"M264 108h12M270 102v12\" stroke=\"#102037\" stroke-width=\"3\" fill=\"none\"/></g>",
  "<rect x=\"170\" y=\"14\" width=\"172\" height=\"200\" rx=\"10\" fill=\"#22364e\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"176\" y=\"20\" width=\"160\" height=\"188\" rx=\"6\" fill=\"#182b41\" stroke=\"#38526a\" stroke-width=\"1.5\"/><rect x=\"224\" y=\"31\" width=\"64\" height=\"43\" rx=\"5\" fill=\"#102037\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"232\" y=\"38\" width=\"48\" height=\"26\" rx=\"5\" fill=\"#84dafa\" stroke=\"#61dbff\" stroke-width=\"1.5\"/><path d=\"M239 53h8l5-9 7 14 5-6h9\" stroke=\"#102037\" stroke-width=\"2\" fill=\"none\"/><rect x=\"181\" y=\"97\" width=\"150\" height=\"103\" rx=\"5\" fill=\"#081523\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"191\" y=\"122\" width=\"17\" height=\"37\" rx=\"1\" fill=\"#26655e\" stroke=\"#63ebbf\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"133\" r=\"5\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M196.0 133h6.0M199 130.0v6.0\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"192\" y=\"209\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><rect x=\"210\" y=\"122\" width=\"17\" height=\"37\" rx=\"1\" fill=\"#26655e\" stroke=\"#63ebbf\" stroke-width=\"1.5\"/><circle cx=\"218\" cy=\"133\" r=\"5\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M215.0 133h6.0M218 130.0v6.0\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"211\" y=\"209\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><rect x=\"229\" y=\"122\" width=\"17\" height=\"37\" rx=\"1\" fill=\"#26655e\" stroke=\"#63ebbf\" stroke-width=\"1.5\"/><circle cx=\"237\" cy=\"133\" r=\"5\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M234.0 133h6.0M237 130.0v6.0\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"230\" y=\"209\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><rect x=\"248\" y=\"122\" width=\"17\" height=\"37\" rx=\"1\" fill=\"#26655e\" stroke=\"#63ebbf\" stroke-width=\"1.5\"/><circle cx=\"256\" cy=\"133\" r=\"5\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M253.0 133h6.0M256 130.0v6.0\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"249\" y=\"209\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><rect x=\"267\" y=\"122\" width=\"17\" height=\"37\" rx=\"1\" fill=\"#26655e\" stroke=\"#63ebbf\" stroke-width=\"1.5\"/><circle cx=\"275\" cy=\"133\" r=\"5\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M272.0 133h6.0M275 130.0v6.0\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"268\" y=\"209\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><rect x=\"286\" y=\"122\" width=\"17\" height=\"37\" rx=\"1\" fill=\"#26655e\" stroke=\"#63ebbf\" stroke-width=\"1.5\"/><circle cx=\"294\" cy=\"133\" r=\"5\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M291.0 133h6.0M294 130.0v6.0\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"287\" y=\"209\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><rect x=\"305\" y=\"122\" width=\"17\" height=\"37\" rx=\"1\" fill=\"#26655e\" stroke=\"#63ebbf\" stroke-width=\"1.5\"/><circle cx=\"313\" cy=\"133\" r=\"5\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M310.0 133h6.0M313 130.0v6.0\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"306\" y=\"209\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><g class=\"part\" style=\"--x:163px;--y:0px;--angle:0deg;--delay:2.25s;--dur:1.45s;--alpha:1\"><rect x=\"18\" y=\"97\" width=\"150\" height=\"103\" rx=\"5\" fill=\"#455d76\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><rect x=\"26\" y=\"104\" width=\"134\" height=\"90\" rx=\"5\" fill=\"#304762\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><circle cx=\"30\" cy=\"111\" r=\"4\" fill=\"#102037\" stroke=\"#94aec7\" stroke-width=\"1.6\"/><circle cx=\"155\" cy=\"111\" r=\"4\" fill=\"#102037\" stroke=\"#94aec7\" stroke-width=\"1.6\"/><circle cx=\"92\" cy=\"186\" r=\"4\" fill=\"#102037\" stroke=\"#94aec7\" stroke-width=\"1.6\"/></g><g class=\"part\" style=\"--x:-172px;--y:28px;--angle:540deg;--delay:0.24s;--dur:0.94s;--alpha:1\"><circle cx=\"365\" cy=\"83\" r=\"10\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M359.0 83h12.0M365 77.0v12.0\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/></g><g class=\"part\" style=\"--x:-47px;--y:-22px;--angle:540deg;--delay:0.76s;--dur:0.94s;--alpha:1\"><circle cx=\"365\" cy=\"133\" r=\"10\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M359.0 133h12.0M365 127.0v12.0\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/></g><g class=\"part\" style=\"--x:-110px;--y:3px;--angle:540deg;--delay:1.28s;--dur:0.94s;--alpha:1\"><circle cx=\"365\" cy=\"183\" r=\"10\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M359.0 183h12.0M365 177.0v12.0\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/></g><text x=\"365\" y=\"53\" style=\"font-size:13px\" fill=\"#61dbff\">3 × M4</text><path d=\"M144 78H47l9-8m-9 8 9 8\" stroke=\"#61dbff\" stroke-width=\"2.6\" fill=\"none\"/>",
  "<rect x=\"37\" y=\"14\" width=\"346\" height=\"111\" rx=\"10\" fill=\"#22364e\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"43\" y=\"20\" width=\"334\" height=\"99\" rx=\"6\" fill=\"#182b41\" stroke=\"#38526a\" stroke-width=\"1.5\"/><text x=\"108\" y=\"40\" style=\"font-size:14px\" fill=\"#94aec7\">BACKUP</text><rect x=\"49\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"68\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M62.6 67h10.799999999999999M68 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"68\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">L</text><rect x=\"58\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"89\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"108\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M102.6 67h10.799999999999999M108 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"108\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">N</text><rect x=\"98\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"129\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"148\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M142.6 67h10.799999999999999M148 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"148\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">PE</text><rect x=\"138\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><text x=\"208\" y=\"40\" style=\"font-size:14px\" fill=\"#94aec7\">GEN</text><rect x=\"169\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"188\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M182.6 67h10.799999999999999M188 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"188\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">L</text><rect x=\"178\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"209\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"228\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M222.6 67h10.799999999999999M228 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"228\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">N</text><rect x=\"218\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><text x=\"308\" y=\"40\" style=\"font-size:14px\" fill=\"#61dbff\">GRID</text><rect x=\"249\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#176458\" stroke=\"#63ebbf\" stroke-width=\"1.5\"/><circle cx=\"268\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M262.6 67h10.799999999999999M268 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"268\" y=\"94\" style=\"font-size:13px\" fill=\"#e0edf9\">L</text><rect x=\"258\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"289\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#176458\" stroke=\"#63ebbf\" stroke-width=\"1.5\"/><circle cx=\"308\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M302.6 67h10.799999999999999M308 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"308\" y=\"94\" style=\"font-size:13px\" fill=\"#e0edf9\">N</text><rect x=\"298\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"329\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#176458\" stroke=\"#63ebbf\" stroke-width=\"1.5\"/><circle cx=\"348\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M342.6 67h10.799999999999999M348 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"348\" y=\"94\" style=\"font-size:13px\" fill=\"#e0edf9\">PE</text><rect x=\"338\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"246\" y=\"191\" width=\"124\" height=\"26\" rx=\"5\" fill=\"#273a50\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><text x=\"308\" y=\"234\" style=\"font-size:12px\" fill=\"#61dbff\">GRID/GEN</text><g class=\"part\" style=\"--x:0px;--y:54px;--angle:0deg;--delay:0.3s;--dur:1.05s;--alpha:1\"><path d=\"M268 129v86\" stroke=\"#94aec7\" stroke-width=\"12\" fill=\"none\"/><path d=\"M268 129v86\" stroke=\"#ff644e\" stroke-width=\"10\" fill=\"none\"/><rect x=\"264\" y=\"109\" width=\"8\" height=\"19\" rx=\"1\" fill=\"#e0edf9\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"260\" y=\"124\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#455873\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/></g><g class=\"part\" style=\"--x:0px;--y:0px;--angle:-270deg;--delay:1.45s;--dur:0.7s;--alpha:1\"><path d=\"M263 67h10M268 62v10\" stroke=\"#102037\" stroke-width=\"2.6\" fill=\"none\"/></g><g class=\"part\" style=\"--x:0px;--y:54px;--angle:0deg;--delay:0.74s;--dur:1.05s;--alpha:1\"><path d=\"M308 129v86\" stroke=\"#94aec7\" stroke-width=\"12\" fill=\"none\"/><path d=\"M308 129v86\" stroke=\"#10151f\" stroke-width=\"10\" fill=\"none\"/><rect x=\"304\" y=\"109\" width=\"8\" height=\"19\" rx=\"1\" fill=\"#e0edf9\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"300\" y=\"124\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#455873\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/></g><g class=\"part\" style=\"--x:0px;--y:0px;--angle:-270deg;--delay:1.89s;--dur:0.7s;--alpha:1\"><path d=\"M303 67h10M308 62v10\" stroke=\"#102037\" stroke-width=\"2.6\" fill=\"none\"/></g><g class=\"part\" style=\"--x:0px;--y:54px;--angle:0deg;--delay:1.18s;--dur:1.05s;--alpha:1\"><path d=\"M348 129v86\" stroke=\"#94aec7\" stroke-width=\"12\" fill=\"none\"/><path d=\"M348 129v86\" stroke=\"#139460\" stroke-width=\"10\" fill=\"none\"/><path d=\"M348 129v86\" stroke=\"#ffe45a\" stroke-width=\"10\" stroke-dasharray=\"7 9\"/><rect x=\"344\" y=\"109\" width=\"8\" height=\"19\" rx=\"1\" fill=\"#e0edf9\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"340\" y=\"124\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#455873\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/></g><g class=\"part\" style=\"--x:0px;--y:0px;--angle:-270deg;--delay:2.33s;--dur:0.7s;--alpha:1\"><path d=\"M343 67h10M348 62v10\" stroke=\"#102037\" stroke-width=\"2.6\" fill=\"none\"/></g><path d=\"M386 170v-29m-6 6l6-6 6 6\" stroke=\"#61dbff\" stroke-width=\"2.6\" fill=\"none\"/><path d=\"M70 205l15-63 15 63M63 155h44M58 168h54M73 189l18-19H79l17 19Z M60 205h50\" stroke=\"#61dbff\" stroke-width=\"2.5\" fill=\"none\"/>",
  "<rect x=\"37\" y=\"14\" width=\"346\" height=\"111\" rx=\"10\" fill=\"#22364e\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"43\" y=\"20\" width=\"334\" height=\"99\" rx=\"6\" fill=\"#182b41\" stroke=\"#38526a\" stroke-width=\"1.5\"/><text x=\"108\" y=\"40\" style=\"font-size:14px\" fill=\"#61dbff\">BACKUP</text><rect x=\"49\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#176458\" stroke=\"#63ebbf\" stroke-width=\"1.5\"/><circle cx=\"68\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M62.6 67h10.799999999999999M68 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"68\" y=\"94\" style=\"font-size:13px\" fill=\"#e0edf9\">L</text><rect x=\"58\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"89\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#176458\" stroke=\"#63ebbf\" stroke-width=\"1.5\"/><circle cx=\"108\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M102.6 67h10.799999999999999M108 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"108\" y=\"94\" style=\"font-size:13px\" fill=\"#e0edf9\">N</text><rect x=\"98\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"129\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#176458\" stroke=\"#63ebbf\" stroke-width=\"1.5\"/><circle cx=\"148\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M142.6 67h10.799999999999999M148 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"148\" y=\"94\" style=\"font-size:13px\" fill=\"#e0edf9\">PE</text><rect x=\"138\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><text x=\"208\" y=\"40\" style=\"font-size:14px\" fill=\"#94aec7\">GEN</text><rect x=\"169\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"188\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M182.6 67h10.799999999999999M188 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"188\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">L</text><rect x=\"178\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"209\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"228\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M222.6 67h10.799999999999999M228 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"228\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">N</text><rect x=\"218\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><text x=\"308\" y=\"40\" style=\"font-size:14px\" fill=\"#94aec7\">GRID</text><rect x=\"249\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"268\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M262.6 67h10.799999999999999M268 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"268\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">L</text><rect x=\"258\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"289\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"308\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M302.6 67h10.799999999999999M308 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"308\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">N</text><rect x=\"298\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"329\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"348\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M342.6 67h10.799999999999999M348 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"348\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">PE</text><rect x=\"338\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"46\" y=\"191\" width=\"124\" height=\"26\" rx=\"5\" fill=\"#273a50\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><text x=\"108\" y=\"234\" style=\"font-size:12px\" fill=\"#61dbff\">BACKUP</text><g class=\"part\" style=\"--x:0px;--y:54px;--angle:0deg;--delay:0.3s;--dur:1.05s;--alpha:1\"><path d=\"M68 129v86\" stroke=\"#94aec7\" stroke-width=\"12\" fill=\"none\"/><path d=\"M68 129v86\" stroke=\"#ff644e\" stroke-width=\"10\" fill=\"none\"/><rect x=\"64\" y=\"109\" width=\"8\" height=\"19\" rx=\"1\" fill=\"#e0edf9\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"124\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#455873\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/></g><g class=\"part\" style=\"--x:0px;--y:0px;--angle:-270deg;--delay:1.45s;--dur:0.7s;--alpha:1\"><path d=\"M63 67h10M68 62v10\" stroke=\"#102037\" stroke-width=\"2.6\" fill=\"none\"/></g><g class=\"part\" style=\"--x:0px;--y:54px;--angle:0deg;--delay:0.74s;--dur:1.05s;--alpha:1\"><path d=\"M108 129v86\" stroke=\"#94aec7\" stroke-width=\"12\" fill=\"none\"/><path d=\"M108 129v86\" stroke=\"#10151f\" stroke-width=\"10\" fill=\"none\"/><rect x=\"104\" y=\"109\" width=\"8\" height=\"19\" rx=\"1\" fill=\"#e0edf9\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"124\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#455873\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/></g><g class=\"part\" style=\"--x:0px;--y:0px;--angle:-270deg;--delay:1.89s;--dur:0.7s;--alpha:1\"><path d=\"M103 67h10M108 62v10\" stroke=\"#102037\" stroke-width=\"2.6\" fill=\"none\"/></g><g class=\"part\" style=\"--x:0px;--y:54px;--angle:0deg;--delay:1.18s;--dur:1.05s;--alpha:1\"><path d=\"M148 129v86\" stroke=\"#94aec7\" stroke-width=\"12\" fill=\"none\"/><path d=\"M148 129v86\" stroke=\"#139460\" stroke-width=\"10\" fill=\"none\"/><path d=\"M148 129v86\" stroke=\"#ffe45a\" stroke-width=\"10\" stroke-dasharray=\"7 9\"/><rect x=\"144\" y=\"109\" width=\"8\" height=\"19\" rx=\"1\" fill=\"#e0edf9\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"140\" y=\"124\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#455873\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/></g><g class=\"part\" style=\"--x:0px;--y:0px;--angle:-270deg;--delay:2.33s;--dur:0.7s;--alpha:1\"><path d=\"M143 67h10M148 62v10\" stroke=\"#102037\" stroke-width=\"2.6\" fill=\"none\"/></g><path d=\"M186 170v-29m-6 6l6-6 6 6\" stroke=\"#61dbff\" stroke-width=\"2.6\" fill=\"none\"/><path d=\"M283 173l27-25 27 25M291 170v34h38v-34M303 203v-19h13v19\" stroke=\"#61dbff\" stroke-width=\"2.8\" fill=\"none\"/>",
  "<rect x=\"37\" y=\"14\" width=\"346\" height=\"111\" rx=\"10\" fill=\"#22364e\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"43\" y=\"20\" width=\"334\" height=\"99\" rx=\"6\" fill=\"#182b41\" stroke=\"#38526a\" stroke-width=\"1.5\"/><text x=\"108\" y=\"40\" style=\"font-size:14px\" fill=\"#94aec7\">BACKUP</text><rect x=\"49\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"68\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M62.6 67h10.799999999999999M68 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"68\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">L</text><rect x=\"58\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"89\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"108\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M102.6 67h10.799999999999999M108 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"108\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">N</text><rect x=\"98\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"129\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"148\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M142.6 67h10.799999999999999M148 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"148\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">PE</text><rect x=\"138\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><text x=\"208\" y=\"40\" style=\"font-size:14px\" fill=\"#61dbff\">GEN</text><rect x=\"169\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#176458\" stroke=\"#63ebbf\" stroke-width=\"1.5\"/><circle cx=\"188\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M182.6 67h10.799999999999999M188 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"188\" y=\"94\" style=\"font-size:13px\" fill=\"#e0edf9\">L</text><rect x=\"178\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"209\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#176458\" stroke=\"#63ebbf\" stroke-width=\"1.5\"/><circle cx=\"228\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M222.6 67h10.799999999999999M228 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"228\" y=\"94\" style=\"font-size:13px\" fill=\"#e0edf9\">N</text><rect x=\"218\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><text x=\"308\" y=\"40\" style=\"font-size:14px\" fill=\"#94aec7\">GRID</text><rect x=\"249\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"268\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M262.6 67h10.799999999999999M268 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"268\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">L</text><rect x=\"258\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"289\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"308\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M302.6 67h10.799999999999999M308 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"308\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">N</text><rect x=\"298\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"329\" y=\"49\" width=\"38\" height=\"68\" rx=\"3\" fill=\"#263c51\" stroke=\"#426079\" stroke-width=\"1.5\"/><circle cx=\"348\" cy=\"67\" r=\"9\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M342.6 67h10.799999999999999M348 61.6v10.799999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"348\" y=\"94\" style=\"font-size:13px\" fill=\"#94aec7\">PE</text><rect x=\"338\" y=\"103\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#091827\" stroke=\"#638097\" stroke-width=\"1.5\"/><rect x=\"166\" y=\"191\" width=\"84\" height=\"26\" rx=\"5\" fill=\"#273a50\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><text x=\"208\" y=\"234\" style=\"font-size:12px\" fill=\"#61dbff\">GRID/GEN</text><g class=\"part\" style=\"--x:0px;--y:54px;--angle:0deg;--delay:0.3s;--dur:1.05s;--alpha:1\"><path d=\"M188 129v86\" stroke=\"#94aec7\" stroke-width=\"12\" fill=\"none\"/><path d=\"M188 129v86\" stroke=\"#ff644e\" stroke-width=\"10\" fill=\"none\"/><rect x=\"184\" y=\"109\" width=\"8\" height=\"19\" rx=\"1\" fill=\"#e0edf9\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"180\" y=\"124\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#455873\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/></g><g class=\"part\" style=\"--x:0px;--y:0px;--angle:-270deg;--delay:1.45s;--dur:0.7s;--alpha:1\"><path d=\"M183 67h10M188 62v10\" stroke=\"#102037\" stroke-width=\"2.6\" fill=\"none\"/></g><g class=\"part\" style=\"--x:0px;--y:54px;--angle:0deg;--delay:0.74s;--dur:1.05s;--alpha:1\"><path d=\"M228 129v86\" stroke=\"#94aec7\" stroke-width=\"12\" fill=\"none\"/><path d=\"M228 129v86\" stroke=\"#10151f\" stroke-width=\"10\" fill=\"none\"/><rect x=\"224\" y=\"109\" width=\"8\" height=\"19\" rx=\"1\" fill=\"#e0edf9\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"220\" y=\"124\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#455873\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/></g><g class=\"part\" style=\"--x:0px;--y:0px;--angle:-270deg;--delay:1.89s;--dur:0.7s;--alpha:1\"><path d=\"M223 67h10M228 62v10\" stroke=\"#102037\" stroke-width=\"2.6\" fill=\"none\"/></g><path d=\"M266 170v-29m-6 6l6-6 6 6\" stroke=\"#61dbff\" stroke-width=\"2.6\" fill=\"none\"/><rect x=\"38\" y=\"152\" width=\"76\" height=\"44\" rx=\"5\" fill=\"#102037\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><circle cx=\"59\" cy=\"174\" r=\"13\" fill=\"#102037\" stroke=\"#94aec7\" stroke-width=\"1.6\"/><path d=\"M50 174q4-10 9 0t9 0M83 166h20M83 173h20M83 180h20M58 151v-7h28v7\" stroke=\"#61dbff\" stroke-width=\"2\" fill=\"none\"/>",
  "<rect x=\"72\" y=\"15\" width=\"272\" height=\"159\" rx=\"10\" fill=\"#22364e\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"78\" y=\"21\" width=\"260\" height=\"147\" rx=\"6\" fill=\"#182b41\" stroke=\"#38526a\" stroke-width=\"1.5\"/><rect x=\"119\" y=\"55\" width=\"70\" height=\"100\" rx=\"5\" fill=\"#452939\" stroke=\"#ff644e\" stroke-width=\"1.5\"/><rect x=\"221\" y=\"38\" width=\"70\" height=\"100\" rx=\"5\" fill=\"#263b53\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><text x=\"154\" y=\"51\" style=\"font-size:16px\" fill=\"#ff644e\">BAT+</text><circle cx=\"154\" cy=\"99\" r=\"10\" fill=\"#102037\" stroke=\"#94aec7\" stroke-width=\"1.6\"/><g class=\"part\" style=\"--x:0px;--y:85px;--angle:0deg;--delay:0.3s;--dur:1.25s;--alpha:1\"><path d=\"M154 125v147\" stroke=\"#94aec7\" stroke-width=\"12\" fill=\"none\"/><path d=\"M154 125v147\" stroke=\"#ff644e\" stroke-width=\"10\" fill=\"none\"/><rect x=\"145\" y=\"106\" width=\"18\" height=\"30\" rx=\"3\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><circle cx=\"154\" cy=\"99\" r=\"17\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><circle cx=\"154\" cy=\"99\" r=\"9\" fill=\"#102037\" stroke=\"#102037\" stroke-width=\"1.6\"/><rect x=\"144\" y=\"130\" width=\"20\" height=\"17\" rx=\"3\" fill=\"#ff644e\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/></g><g class=\"part\" style=\"--x:0px;--y:-35px;--angle:-360deg;--delay:1.7s;--dur:0.8s;--alpha:0\"><circle cx=\"154\" cy=\"99\" r=\"12\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M146.8 99h14.399999999999999M154 91.8v14.399999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/></g><rect x=\"136\" y=\"191\" width=\"36\" height=\"25\" rx=\"4\" fill=\"#ff644e\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><path d=\"M143 196v15m11 0v-15m11 0v15\" stroke=\"#94aec7\" stroke-width=\"2\" fill=\"none\"/><text x=\"256\" y=\"32\" style=\"font-size:16px\" fill=\"#e0edf9\">BAT−</text><circle cx=\"256\" cy=\"80\" r=\"10\" fill=\"#102037\" stroke=\"#94aec7\" stroke-width=\"1.6\"/><g class=\"part\" style=\"--x:0px;--y:85px;--angle:0deg;--delay:0.72s;--dur:1.25s;--alpha:1\"><path d=\"M256 106v147\" stroke=\"#94aec7\" stroke-width=\"12\" fill=\"none\"/><path d=\"M256 106v147\" stroke=\"#10151f\" stroke-width=\"10\" fill=\"none\"/><rect x=\"247\" y=\"87\" width=\"18\" height=\"30\" rx=\"3\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><circle cx=\"256\" cy=\"80\" r=\"17\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><circle cx=\"256\" cy=\"80\" r=\"9\" fill=\"#102037\" stroke=\"#102037\" stroke-width=\"1.6\"/><rect x=\"246\" y=\"111\" width=\"20\" height=\"17\" rx=\"3\" fill=\"#10151f\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/></g><g class=\"part\" style=\"--x:0px;--y:-35px;--angle:-360deg;--delay:2.12s;--dur:0.8s;--alpha:0\"><circle cx=\"256\" cy=\"80\" r=\"12\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.6\"/><path d=\"M248.8 80h14.399999999999999M256 72.8v14.399999999999999\" stroke=\"#102037\" stroke-width=\"2.5\" fill=\"none\"/></g><rect x=\"238\" y=\"191\" width=\"36\" height=\"25\" rx=\"4\" fill=\"#10151f\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><path d=\"M245 196v15m11 0v-15m11 0v15\" stroke=\"#94aec7\" stroke-width=\"2\" fill=\"none\"/><path d=\"M102 142v-29m-6 6l6-6 6 6\" stroke=\"#61dbff\" stroke-width=\"2.6\" fill=\"none\"/><path d=\"M313 123v-29m-6 6l6-6 6 6\" stroke=\"#61dbff\" stroke-width=\"2.6\" fill=\"none\"/><text x=\"367\" y=\"52\" style=\"font-size:13px\" fill=\"#61dbff\">M6</text>",
  "<rect x=\"292\" y=\"19\" width=\"95\" height=\"205\" rx=\"10\" fill=\"#22364e\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"298\" y=\"25\" width=\"83\" height=\"193\" rx=\"6\" fill=\"#182b41\" stroke=\"#38526a\" stroke-width=\"1.5\"/><text x=\"339\" y=\"45\" style=\"font-size:16px\" fill=\"#61dbff\">PV1</text><rect x=\"271\" y=\"67\" width=\"49\" height=\"32\" rx=\"4\" fill=\"#354a61\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"264\" y=\"63\" width=\"15\" height=\"40\" rx=\"3\" fill=\"#102037\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><text x=\"351\" y=\"88\" style=\"font-size:16px\" fill=\"#e0edf9\">PV+</text><g class=\"part\" style=\"--x:-83px;--y:0px;--angle:0deg;--delay:0.45s;--dur:1.45s;--alpha:1\"><path d=\"M-8 83H174\" stroke=\"#94aec7\" stroke-width=\"12\" fill=\"none\"/><path d=\"M-8 83H174\" stroke=\"#ff644e\" stroke-width=\"10\" fill=\"none\"/><rect x=\"230\" y=\"74\" width=\"41\" height=\"18\" rx=\"2\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"69\" width=\"71\" height=\"28\" rx=\"5\" fill=\"#182b41\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><rect x=\"171\" y=\"66\" width=\"25\" height=\"34\" rx=\"2\" fill=\"#31465f\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><path d=\"M177 71v24\" stroke=\"#94aec7\" stroke-width=\"2\" fill=\"none\"/><path d=\"M183 71v24\" stroke=\"#94aec7\" stroke-width=\"2\" fill=\"none\"/><path d=\"M189 71v24\" stroke=\"#94aec7\" stroke-width=\"2\" fill=\"none\"/><path d=\"M206 69v-6h31v4M206 97v6h31v-4\" stroke=\"#e0edf9\" stroke-width=\"2\" fill=\"none\"/></g><g class=\"part\" style=\"--x:0px;--y:6px;--angle:0deg;--delay:1.9s;--dur:0.4s;--alpha:0\"><text x=\"244\" y=\"118\" style=\"font-size:19px\" fill=\"#63ebbf\">✓</text></g><rect x=\"271\" y=\"150\" width=\"49\" height=\"32\" rx=\"4\" fill=\"#354a61\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"264\" y=\"146\" width=\"15\" height=\"40\" rx=\"3\" fill=\"#102037\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><text x=\"351\" y=\"171\" style=\"font-size:16px\" fill=\"#e0edf9\">PV−</text><g class=\"part\" style=\"--x:-83px;--y:0px;--angle:0deg;--delay:1.23s;--dur:1.45s;--alpha:1\"><path d=\"M-8 166H174\" stroke=\"#94aec7\" stroke-width=\"12\" fill=\"none\"/><path d=\"M-8 166H174\" stroke=\"#10151f\" stroke-width=\"10\" fill=\"none\"/><rect x=\"230\" y=\"157\" width=\"41\" height=\"18\" rx=\"2\" fill=\"#94aec7\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"152\" width=\"71\" height=\"28\" rx=\"5\" fill=\"#182b41\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><rect x=\"171\" y=\"149\" width=\"25\" height=\"34\" rx=\"2\" fill=\"#31465f\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><path d=\"M177 154v24\" stroke=\"#94aec7\" stroke-width=\"2\" fill=\"none\"/><path d=\"M183 154v24\" stroke=\"#94aec7\" stroke-width=\"2\" fill=\"none\"/><path d=\"M189 154v24\" stroke=\"#94aec7\" stroke-width=\"2\" fill=\"none\"/><path d=\"M206 152v-6h31v4M206 180v6h31v-4\" stroke=\"#e0edf9\" stroke-width=\"2\" fill=\"none\"/></g><g class=\"part\" style=\"--x:0px;--y:6px;--angle:0deg;--delay:2.6799999999999997s;--dur:0.4s;--alpha:0\"><text x=\"244\" y=\"201\" style=\"font-size:19px\" fill=\"#63ebbf\">✓</text></g><text x=\"78\" y=\"41\" style=\"font-size:16px\" fill=\"#61dbff\">MC4</text><text x=\"87\" y=\"215\" style=\"font-size:13px\" fill=\"#ffce64\">PV SWITCH · OFF</text>",
  "<rect x=\"14\" y=\"18\" width=\"392\" height=\"109\" rx=\"10\" fill=\"#22364e\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"20\" y=\"24\" width=\"380\" height=\"97\" rx=\"6\" fill=\"#182b41\" stroke=\"#38526a\" stroke-width=\"1.5\"/><text x=\"57\" y=\"44\" style=\"font-size:13px\" fill=\"#e0edf9\">PARAL1</text><rect x=\"26\" y=\"54\" width=\"62\" height=\"61\" rx=\"5\" fill=\"#2d435b\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"34\" y=\"62\" width=\"46\" height=\"37\" rx=\"1\" fill=\"#061322\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"46\" y=\"97\" width=\"22\" height=\"9\" rx=\"1\" fill=\"#061322\" stroke=\"#061322\" stroke-width=\"1.5\"/><path d=\"M39.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M44.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M49.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M54.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M59.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M64.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M69.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M74.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><text x=\"133\" y=\"44\" style=\"font-size:13px\" fill=\"#e0edf9\">PARAL2</text><rect x=\"102\" y=\"54\" width=\"62\" height=\"61\" rx=\"5\" fill=\"#2d435b\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"110\" y=\"62\" width=\"46\" height=\"37\" rx=\"1\" fill=\"#061322\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"122\" y=\"97\" width=\"22\" height=\"9\" rx=\"1\" fill=\"#061322\" stroke=\"#061322\" stroke-width=\"1.5\"/><path d=\"M115.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M120.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M125.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M130.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M135.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M140.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M145.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M150.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><text x=\"209\" y=\"44\" style=\"font-size:13px\" fill=\"#61dbff\">BMS</text><rect x=\"178\" y=\"54\" width=\"62\" height=\"61\" rx=\"5\" fill=\"#2d435b\" stroke=\"#61dbff\" stroke-width=\"1.5\"/><rect x=\"186\" y=\"62\" width=\"46\" height=\"37\" rx=\"1\" fill=\"#061322\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"198\" y=\"97\" width=\"22\" height=\"9\" rx=\"1\" fill=\"#061322\" stroke=\"#061322\" stroke-width=\"1.5\"/><path d=\"M191.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M196.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M201.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M206.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M211.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M216.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M221.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M226.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><text x=\"285\" y=\"44\" style=\"font-size:13px\" fill=\"#e0edf9\">CT</text><rect x=\"254\" y=\"54\" width=\"62\" height=\"61\" rx=\"5\" fill=\"#2d435b\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"262\" y=\"62\" width=\"46\" height=\"37\" rx=\"1\" fill=\"#061322\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"274\" y=\"97\" width=\"22\" height=\"9\" rx=\"1\" fill=\"#061322\" stroke=\"#061322\" stroke-width=\"1.5\"/><path d=\"M267.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M272.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M277.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M282.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M287.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M292.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M297.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M302.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><text x=\"361\" y=\"44\" style=\"font-size:13px\" fill=\"#e0edf9\">RS485</text><rect x=\"330\" y=\"54\" width=\"62\" height=\"61\" rx=\"5\" fill=\"#2d435b\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"338\" y=\"62\" width=\"46\" height=\"37\" rx=\"1\" fill=\"#061322\" stroke=\"#94aec7\" stroke-width=\"1.5\"/><rect x=\"350\" y=\"97\" width=\"22\" height=\"9\" rx=\"1\" fill=\"#061322\" stroke=\"#061322\" stroke-width=\"1.5\"/><path d=\"M343.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M348.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M353.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M358.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M363.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M368.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M373.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><path d=\"M378.5 64v11\" stroke=\"#ffce64\" stroke-width=\"2\" fill=\"none\"/><g class=\"part\" style=\"--x:0px;--y:77px;--angle:0deg;--delay:0.45s;--dur:1.8s;--alpha:1\"><path d=\"M209 149v115\" stroke=\"#61dbff\" stroke-width=\"12\" fill=\"none\"/><rect x=\"189\" y=\"68\" width=\"40\" height=\"76\" rx=\"3\" fill=\"#85b5cf\" stroke=\"#e0edf9\" stroke-width=\"1.5\"/><rect x=\"194\" y=\"138\" width=\"30\" height=\"29\" rx=\"5\" fill=\"#1886b1\" stroke=\"#61dbff\" stroke-width=\"1.5\"/><path d=\"M192 71v16\" stroke=\"#ffce64\" stroke-width=\"3\" fill=\"none\"/><path d=\"M197 71v16\" stroke=\"#ffce64\" stroke-width=\"3\" fill=\"none\"/><path d=\"M202 71v16\" stroke=\"#ffce64\" stroke-width=\"3\" fill=\"none\"/><path d=\"M207 71v16\" stroke=\"#ffce64\" stroke-width=\"3\" fill=\"none\"/><path d=\"M212 71v16\" stroke=\"#ffce64\" stroke-width=\"3\" fill=\"none\"/><path d=\"M217 71v16\" stroke=\"#ffce64\" stroke-width=\"3\" fill=\"none\"/><path d=\"M222 71v16\" stroke=\"#ffce64\" stroke-width=\"3\" fill=\"none\"/><path d=\"M227 71v16\" stroke=\"#ffce64\" stroke-width=\"3\" fill=\"none\"/><path d=\"M198 146h22M198 153h22\" stroke=\"#102037\" stroke-width=\"3\" fill=\"none\"/></g><path d=\"M249 187v-29m-6 6l6-6 6 6\" stroke=\"#61dbff\" stroke-width=\"2.6\" fill=\"none\"/><text x=\"119\" y=\"167\" style=\"font-size:17px\" fill=\"#61dbff\">BMS</text><text x=\"119\" y=\"189\" style=\"font-size:13px\" fill=\"#e0edf9\">RJ45</text>"
];

const W70=(z,e,a,v,h)=>T([z,e,a||e,v||e,h||e].join('|'))
const lcd70=()=>W70('LCD 屏幕','LCD Screen','شاشة LCD','Màn hình LCD','LCD स्क्रीन')
const reviewed70=()=>W70('已学完此步','Mark as reviewed','تمت المراجعة','Đã xem','देख लिया')
const progressKey70=k=>(parallel&&k!=='quick'?'review73':'review70')+k+key()
function marks70(k){return data(progressKey70(k),[])}
function finish70(k,i,value=true){let a=marks70(k);a[i]=value;put(progressKey70(k),a)}
let showDir70,ret70=null,proView70,sub70=0,restoreY70=0
function travel70(dest){
 if(route.startsWith('quick-')&&dest!==route&&!['home','config'].includes(dest))ret70={route,page,y:scrollY}
 if(dest==='home')ret70=null
 if(ret70?.route===dest){restoreY70=ret70.y;ret70=null}
}
function kit70(d){
 let order=[2,0,1,3],i=order.indexOf(tab)+d
 if(i<0)return back71()
 if(i>3)return back71()
 tab=order[i];render();scrollTo(0,0)
}
function steps70(){
 let a=seq[system()],g=guards(),make=i=>({name:T(a[i][0]),desc:T(a[i][1]),ids:a[i][2],href:a[i][3],g:g[i],base:i})
 if(parallel){let r=a.map((_,i)=>make(i));r[0].name=prep71();return r}
 let w=wizStepsMap[lang]||wizStepsMap.en
 function wire(i,ids){return {name:w[i].label.replace(/^\d+\.\s*/,''),desc:w[i].desc,ids,wire:i,g:[],href:'pro-single-3'}}
 let result=[make(0),make(1),{...make(2),name:W70('找到底部接口','Locate ports','تحديد المنافذ','Tìm cổng','पोर्ट पहचानें'),href:'pro-single-2',ids:'s15 s20'},wire(0,'s26'),wire(1,'s27'),wire(2,'s27 s28')]
 if(cfg.all||cfg.backup)result.push(wire(3,'s29'))
 if(cfg.all||cfg.gen)result.push(wire(4,'s32'))
 if(cfg.all||cfg.battery!=='None')result.push(wire(5,'s34'))
 result.push(wire(6,'s36'))
 if(cfg.all||cfg.meter!=='None')result.push({...make(3),name:W70('CT 与电表','CT & meter','المقياس وCT','CT và đồng hồ','CT और मीटर'),desc:cfg.meter==='Meter'&&!cfg.all?W70('对照电表接线图核对接口。','Check the meter terminals against the diagram.'):T(seq.ct[0][1]),ids:cfg.all||cfg.meter==='CT + Meter'?'s39 s40 s42':cfg.meter==='Meter'?'s42':'s39 s40',href:'ct'})
 if(cfg.all||cfg.battery==='Lithium')result.push({...make(3),name:W70('电池通信 · BMS','Battery link · BMS','اتصال البطارية','Kết nối pin','बैटरी कनेक्शन'),desc:T(seq.battery[1][1]),ids:'s49 s50',href:'battery'})
 if(cfg.battery==='Lead-acid'||cfg.all)result.push({...make(3),name:'NTC · '+W70('铅酸电池','Lead-acid'),desc:W70('选配温度探头，按适用手册核对。','Optional temperature sensor. Check compatibility in the manual.'),ids:'s53',href:'battery'})
 return result.concat(make(4),make(5),make(6))
}
function qmove(j){
 const a=steps70()
 if(j<0)return back71()
 if(j>=a.length){if(a.some(x=>x.g.some(k=>!checked(k))))return flash(t('hint'));return nav('report')}
 page=j;ref=0;save('page70'+key(),page);render();window.scrollTo(0,0)
}
function quick(){
 let a=steps70(),v=a[page]||a[0],steps=a.map(x=>x.name),i=v.base,setup=i===(parallel?4:5),check=!parallel&&i===4
 let go=v.href==='ct'&&cfg.meter==='Meter'?'window.meterRoute72=true;':v.wire!=null?'window.wire66='+v.wire+';':''
 let media=v.wire!=null?`<div class="demo"><svg viewBox="0 0 420 242" fill="none" stroke-linecap="round" stroke-linejoin="round">${art70[v.wire]}</svg><footer><small>SE · `.replace('SE · ','SE · ')+(4+'.'+(v.wire+1))+B('↻ '+W70('重播','Replay','إعادة','Phát lại','दोहराएं'),'render()')+'</footer></div>':''
 let sheets=v.ids.split(' ').map(x=>`<button class="sheet70" onclick="zoom(books['${x}'])"><img src="${books[x]}" loading="lazy" alt="${esc(v.name)}"><span>⤢ ${x[0]==='p'?'SOP':'SE'} · ${x.slice(1)}</span></button>`).join('')
 let extra=parallel&&i===0?parallelFields71():''
 let gates=a.slice(0,page+1).flatMap(x=>x.g)
 let pending=gates.filter(x=>!checked(x)),show=[...new Set([...pending,...v.g])]
 let btn=setup?modes():B(L('pro')+' · '+v.name+' ↗',go+"nav('"+v.href+"')",'go70')
 if(!parallel&&i===2)btn=B(W70('查看可点击端子图','Explore port map','خريطة المنافذ','Sơ đồ cổng','पोर्ट देखें')+' ↗',"nav('pro-single-2')",'go70')
 return `<div class="quick70"><div id="qtop70"></div><article class="box action70"><div class="lead70">${esc(v.desc)}</div>${media}
 ${check?'<div class="tabs">'+['PV','BAT','GRID','Hz'].map((x,j)=>B('▶ '+x,'demo63('+j+')')).join('') :''}
 ${(parallel?i===5:setup)?warning64()+B('▶ '+W70('开关机演示','Power sequence','التشغيل','Bật/tắt','पावर'),'demo63(4)','go70'):''}
 ${i===6?'':alertBox(T(safe),'warn')}
 ${extra}${btn}${!media&&!check&&!setup?'<div class="thumb70">'+sheets+'</div>':''}
 ${v.g.length?guard(v.g):''}
 ${pending.some(k=>!v.g.includes(k))?'<details class="past73"><summary>⚠ '+W70('请先完成前面的核对','Previous checks required','أكمل الفحوص السابقة','Kiểm tra bước trước','पिछली जाँच')+' · '+pending.filter(k=>!v.g.includes(k)).length+'</summary>'+guard(pending.filter(k=>!v.g.includes(k)))+'</details>':''}
 ${media||check||setup?'<details><summary>↓ '+W70('查看手册图解','Manual diagrams','دليل','Hướng dẫn','चित्र')+'</summary><div class="thumb70">'+sheets+'</div></details>':''}
 ${parallel?sopLink([1,1,2,3,4,8,8][i]):''}
 ${B((marks70('quick')[page]?'✓ ':'○ ')+reviewed70(),"confirm70()","check70",'aria-pressed="'+!!marks70('quick')[page]+'"')}
 </article>${bottom(steps[page-1]||L('home'),steps[page+1]||t('report'),'qmove('+(page-1)+')','qmove('+(page+1)+')',page,a.length)}</div>`
}
function confirm70(){
 finish70('quick',page,!marks70('quick')[page]);render()
}
function head70(k,names,i,go,crumb,back){
 let marks=marks70(k),pct=Math.round(100*names.filter((_,j)=>marks[j]).length/names.length)
 let html=names.map((name,j)=>`<button class="${i===j?'here70':''}" onclick="move70(${j})" aria-current="${i===j?'step':'false'}">${marks[j]?'✓ ':''}${j+1} · ${esc(name)}</button>`).join('')
 window.move70=j=>{if($('#dlg').open)$('#dlg').close();go(j)}
 window.prev70=back
 showDir70=()=>panel63(`<h2>${esc(crumb)}</h2><div class="directory70">${html}</div>`)
 if((k==='quick'||k==='pro')&&!ret70)put('resume70'+system(),{v:73,id:key(),k,i,pct,title:names[i],len:names.length,lang})
 return `<div class="bar70"><div class="where70"><button onclick="prev70()">‹ ${esc(crumb)}</button><button onclick="showDir70()">☰　${i+1}/${names.length}</button></div><div class="strip70">${html}</div><div class="track70"><b>${esc(names[i])}</b><progress value="${pct}" max="100"></progress><span>${pct}%</span></div></div>`
}
function center70(){
 const strip=$('.bar70 .strip70'),b=strip?.querySelector('.here70')
 if(b)strip.scrollLeft+=b.getBoundingClientRect().left-strip.getBoundingClientRect().left+(b.offsetWidth-strip.clientWidth)/2
}


function modeUI70(root,mode,choose,pro){
 let resetButton=root.querySelector(".read67 button:not(.tip70),.host67>button")
 let host=root.querySelector('.host67'),keys=Object.keys(modes67)
 resetButton?.style.setProperty("display","none","important")
 host.innerHTML=modeCard72(mode)
 function open(info){
 const d=panel63(`<h2>${W70('运行模拟','Operating modes','محاكاة','Mô phỏng','सिमुलेशन')}</h2><div class="choose70">${keys.map(k=>`<button aria-pressed="${k===mode}"><b>${k===mode?'✓ ':''}${T(modes67[k][0])}</b><small>${T(modes67[k][1])}</small></button>`).join('')}</div>${modeNotes63(lang,mode)}<details ${info?'open':''}><summary>${W70('白天与夜间 · 模式对比','Day & night · Compare modes','مقارنة','So sánh','तुलना')}</summary>${keys.map((k,i)=>`<article><b>${T(modes67[k][0])}</b><p>☀ ${T(modes67[k][2])}</p><p>☾ ${T(['夜间可用电池供电，不足时由电网补充。|At night the battery can supply loads, with the grid covering a shortfall.|ليلاً قد تكمل الشبكة طاقة البطارية.|Ban đêm lưới có thể bù phần pin thiếu.|रात में बैटरी की कमी ग्रिड पूरी कर सकता है।','夜间优先留出备用电量，具体取决于配置。|At night, keep a reserve according to the settings.|احتفظ باحتياطي ليلاً حسب الإعدادات.|Giữ pin dự phòng theo cài đặt.|सेटिंग के अनुसार रिज़र्व रखें।','夜间无电网支援，后备负载受电池可用电量限制。|No grid at night. Backup depends on available battery energy.|لا توجد شبكة، يعتمد الحمل على البطارية.|Không có lưới, phụ thuộc pin.|ग्रिड नहीं है। बैकअप बैटरी पर निर्भर है।','夜间无光伏余电，供电取决于电池和电网设置。|No excess solar at night. Battery and grid settings determine supply.|ليلاً يعتمد الإمداد على إعدادات الشبكة والبطارية.|Ban đêm nguồn tùy cài đặt pin và lưới.|रात में बैटरी और ग्रिड की सेटिंग लागू है।'][i])}</p></article>`).join('')}</details>`)
 d.querySelectorAll('.choose70 button').forEach((b,i)=>b.onclick=()=>{choose(keys[i]);d.close()})
 if(info)d.querySelector('.note67 details').open=true
 }
 host.querySelector('button').onclick=()=>open(false)
 host.querySelector('button+button').onclick=()=>open(true)
 let bar=root.querySelector('.read67')
 if(pro){
 let map=root.querySelector('.se-map')
 map.after(host)
 host.append(resetButton);if(root.querySelector('.play74'))host.after(root.querySelector('.play74'))
 }else{
 let map=root.querySelector('.map')
 map.after(host);host.append(resetButton);if(root.querySelector('.play74'))host.after(root.querySelector('.play74'))
 }
 if(!read('tips70'+pro)){
 const block=root.querySelector(pro?'.tip67':'.read67')
 let tip=W70('点 LCD 屏幕练设置，点模式名切换，点设备看说明。','Tap LCD Screen to practice, the mode to switch, or a device for help.','اضغط على الشاشة للتدريب أو الوضع للتبديل أو الجهاز للشرح.','Chạm màn hình LCD để tập, chế độ để đổi, thiết bị để xem.','अभ्यास के लिए LCD स्क्रीन, जानकारी के लिए उपकरण चुनें।')
 if(pro)tip+=' '+W70('点 ON/OFF 模拟通断。','Tap ON/OFF to simulate switching.')
 if(pro)block.textContent=''
 block.querySelector('.tip70')?.remove()
 block.insertAdjacentHTML('beforeend',`<button class="tip70">ⓘ ${tip} ×</button>`)
 block.querySelector('.tip70').onclick=e=>{save('tips70'+pro,1);e.currentTarget.remove()}
 }
}
function words70(root){
 if(!root)return
 let walker=root.ownerDocument.createTreeWalker(root,4),n
 while(n=walker.nextNode()){
 if(!n.nodeValue.includes('LCD')||n.parentElement.closest('script,style,textarea,option,svg .part'))continue
 const v=n.nodeValue.replace(/(شاشة |Màn hình )?LCD(?:\s*(?:Screen|屏幕|स्क्रीन))?(?![A-Za-z0-9])/g,lcd70())
 if(n.nodeValue!==v)n.nodeValue=v
 }
}
function start70(){
 if(!document.body)return
 let chart=$('.chart'),g=$('.guides');if(!chart||!g)return
 chart.before(g)
 g.querySelector('small').textContent=W70('一步一图','Step by step','خطوة بخطوة','Từng bước','चरण दर चरण')
 let last=data('resume70'+system(),null)
 if(last?.id===key()&&(!parallel||last.v===73)&&last.pct<100){
 let label=last.k==='quick'?L('quick'):L('pro')
 g.insertAdjacentHTML('afterend',`<button class="keep74" onclick="resume70(false)"><span>▶</span><div><b>${W70('继续','Resume','متابعة','Tiếp tục','जारी')} · ${esc(last.lang===lang&&last.title||label)}　${last.i+1}${last.len?'/'+last.len:''}</b><progress max="100" value="${last.pct}"></progress></div><strong>${last.pct}% ›</strong></button>`)
 }
 let links=$('.links')
 links.insertAdjacentHTML('beforeend',A(icon('kit')+t('kit'),'kit','box')+B('ⓘ '+W70('操作提示','How to use','تعليمات','Trợ giúp','सहायता'),"save('tips70false','');save('tips70true','');render()",'box'))
 $('.support')?.remove()
 $('.chart .dev.inv strong').textContent=lcd70()+' ›'
}
const ids70=[1,7,2,3,4,5,8,6]
function resume70(reset){
 let last=data('resume70'+system(),null)
 if(!last)return
 if(reset){put(progressKey70(last.k),[]);last.i=0;proSave64=null;for(let k of Object.keys(gates))delete checks[key()+'/'+k]}
 if(last.k==='quick'){save('page70'+key(),last.i);nav('quick-'+system())}
 else nav('pro-'+system()+'-'+(parallel?parOrder71[last.i]:ids70[last.i]))
}
function render(){
 baseRender70()
 if(!document.body)return
 document.body.dataset.page=route.split('-')[0]
 const dock=$('#dock63')
 if(dock){
 dock.removeAttribute('style');dock.className=''
 dock.innerHTML=B('<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2"><path d="M3 4h18v13H10l-6 4v-4H3Z"/><path d="M7 9h10M7 12h6"/></svg>'+W70('反馈','Feedback','رأيك','Góp ý','सुझाव'),'feedback63()')
 $('header .head').insertBefore(dock,$('header .head').lastElementChild)
 }
 if(route==='home')start70()
 if(route==='config'){
 let box=$('.fields')?.parentElement
 if(box){let skip=box.querySelector('.spread button');if(skip)box.prepend(skip)}
 }
 if(route==='kit'){
 let grid=$('.kit66')
 if(grid&&tab===2){let area=grid.nextElementSibling;area?.querySelector('.msg')&&grid.before(area.querySelector('.msg'))}
 }
 if(route.startsWith('quick-')){
 $('#qtop70').innerHTML=head70('quick',steps70().map(x=>x.name),page,qmove,L(system())+' / '+L('quick'),back71)
 }
 if(ret70&&!method&&!route.startsWith('quick-')&&$('#return64')&&!activeSim64)$('#return64').innerHTML=B('‹ '+L('quick')+' · '+(ret70.page+1),"nav(ret70.route)",'back64')
 if(method){
 let rail=$('.lab .rail')
 if(rail){
 rail.outerHTML=head70(method,drawSteps(),lab.i,jump,L(system())+' / '+(method==='lcd'?lcd70():'App'),return64)
 let aside=$('.lab aside')
 if(aside&&lab.mode!=='auto')aside.insertAdjacentHTML('beforeend',B((marks70(method)[lab.i]?'✓ ':'')+reviewed70(),"if(validSim())bad(validSim());else if(!isForced64()){finish70(method,lab.i,!marks70(method)[lab.i]);render()}",'check70'))
 }
 }
 if(['battery','ct','kit','config','report'].includes(route)&&!$('#return64')?.textContent)$('#return64').innerHTML=B('‹ '+t('back'),"if(history.length>1)history.back();else nav('home')",'back64')
 enhance71();compact73();words70($("#view"));center70();document.body.style.setProperty("--top70",$("header").offsetHeight+"px");document.body.style.setProperty("--back70",($("#return64")?.offsetHeight||0)+"px")
 if(restoreY70){let y=restoreY70;restoreY70=0;requestAnimationFrame(()=>scrollTo(0,y))}
}


function hookPro70(w,multi){
 let doc=w.document
 function paint(n){
 if(!doc.defaultView||!$('iframe')||$('iframe').contentWindow!==w)return
 let nav=$('.subnav')
 if(!nav)return
 let links=Array.from(doc.querySelectorAll(multi?'#root .tabs [id^=tab]':'#side65 .list65 button')).slice(0,8)
 let labels=links.map(b=>b.textContent.replace(/^\s*\d+\s*/,'').trim())
 if(multi)labels=w.labels71();else if(labels.length!==8)return
 let i=multi?parOrder71.indexOf(n):ids70.indexOf(n),go=j=>multi?w.go(parOrder71[j]):w.goStage(ids70[j])
 if(i<0)return
 window.proStep63=n
 let start=back71
 nav.innerHTML=head70('pro',labels,i,go,L(system())+' / '+L('pro'),start)
 const refresh=()=>paint(n)
 let foot=doc.querySelector(multi?'.foot':'#step65')
 if(foot){
 foot.querySelector('.done70')?.remove()
 let bt=doc.createElement('button');bt.className='done70';bt.textContent=(marks70('pro')[i]?'✓ ':'○ ')+reviewed70()
 bt.onclick=()=>{
 finish70('pro',i,!marks70('pro')[i]);refresh()
 }
 foot.prepend(bt)
 }
 if(!multi){
 let section=doc.querySelector('#stage'+n)
 if(n===4){
 let group=section.querySelector('.checkLayout64'),panels=Array.from(group.children)
 let tabs=section.querySelector('.sub70')
 if(!tabs){
 tabs=doc.createElement('nav');tabs.className='sub70';group.before(tabs)
 }
 let names=[W70('外观','Checks','التحقق','Kiểm tra','जाँच'),'PV','BAT','GRID','Hz',W70('汇总','Summary','ملخص','Tổng','सार')]
 function show(j){window.meter71=j;
 tabs.innerHTML=names.map((x,index)=>`<button aria-pressed="${j===index}">${index+1} · ${x}</button>`).join('')
 Array.from(tabs.children).forEach((b,k)=>b.onclick=()=>show(k))
 panels[0].hidden=j!==0;panels[1].hidden=j===0||j===5
 group.nextElementSibling.hidden=j!==5
 if(j>0&&j<5){w.selectMeter64(j-1);w.showDemo64()}
 let btn=tabs.children[j];tabs.scrollLeft+=btn.getBoundingClientRect().left-tabs.getBoundingClientRect().left+(btn.offsetWidth-tabs.clientWidth)/2
 }
 show(sub71);sub71=0
 }
 if(n===5){
 let led=section.lastElementChild
 if(led.tagName!=='DETAILS'){let box=doc.createElement('details');box.innerHTML='<summary>LED · '+W70('指示灯状态','Indicator guide','المؤشرات','Đèn báo','संकेतक')+'</summary>';led.before(box);box.append(led)}
 }
 if(n===1){
 section.querySelectorAll('.glove65,.ppe70').forEach(el=>el.remove())
 let area=section.querySelector('.links65')||section
 let row=doc.createElement('div');row.className='ppe70'
 row.innerHTML=[15,16,12,14].map(j=>`<label><img src="${books['tool'+j]}" alt=""><span>${T(toolList[j])}</span><input type="checkbox" ${checked('k0'+j)?'checked':''}></label>`).join('')
 Array.from(row.children).forEach((el,j)=>{el.querySelector('img').onclick=e=>{e.preventDefault();zoom(books['tool'+[15,16,12,14][j]])};el.querySelector('input').onchange=e=>{checks[key()+'/k0'+[15,16,12,14][j]]=e.target.checked;put('tools',Object.fromEntries(Object.entries(checks).filter(([k])=>k.split('/').pop().startsWith('k'))))}})
 area.prepend(row)
 }
 }
 pro71(w,multi,n);pro73(w,multi,n);stage74(w,multi,n);words70(doc.body);center70()
 }
 function nav70back(){if(ret70)navTo70(ret70.route);else if(activeSim64)return64();else navTo70('home')}
 function navTo70(x){nav(x)}
 if(multi){
 const base=w.render;w.render=function(){base();paint(w.snapshot70())}
 paint(w.snapshot70())
 }else{
 const base=w.goStage;w.goStage=function(n){base(n);paint(n)}
 paint(w.snapshot64().active64)
 }
}


// SE EN-UM-1.2 10.2, printed pages 94–99. Only entries common to the workbook and this model.
const alarms71=`A0 94 电网过压|Grid overvoltage
A1 94 电网欠压|Grid undervoltage
A2 94 电网缺失|Grid absent
A3 94 电网频率过高|Grid overfrequency
A4 94 电网频率过低|Grid underfrequency
B0 95 PV 输入过压|PV overvoltage
B1 95 PV 绝缘异常|PV insulation fault
B2 95 漏电流异常|Leakage current fault
B4 95 PV 输入欠压|PV undervoltage
B7 95 PV 组串反接|PV string reversed
C0 95 内部电源异常|Internal power supply
C2 95 电流直流分量过高|Excess DC bias current
C3 95 继电器异常|Relay fault
C5 96 逆变器过温|Inverter overheating
C6 96 漏电检测器异常|GFCI fault
C8 96 风扇异常|Fan fault
C9 96 母线不平衡或欠压|DC link imbalance or undervoltage
CA 96 母线过压|DC link overvoltage
CB 96 处理器通信异常|Processor communication
CC 96 软件版本不兼容|Incompatible software
CN 96 远程关机|Remote shutdown
CD 97 内部存储异常|Storage error
CE 97 数据不一致|Data mismatch
CF 97 逆变器异常|Inverter fault
CG 97 升压电路异常|Boost fault
P1 97 并机 ID 告警|Parallel ID warning
P2 97 并机同步信号异常|Parallel sync warning
P3 97 并机电池异常|Parallel battery fault
P4 97 并机电网异常|Parallel grid fault
D2 98 电池过压|Battery overvoltage
D3 98 电池欠压|Battery undervoltage
D4 98 电池放电过流|Battery discharge overcurrent
D5 98 电池过温|Battery overtemperature
D6 98 电池低温|Battery undertemperature
D7 98 交流输出电压异常|AC output voltage
D8 99 电池通信异常|BMS communication fault
CU 99 DC/DC 异常|DC/DC fault
CP 99 输出电压直流分量过高|Output DC bias voltage
DB 99 交流输出短路|AC output short circuit
DC 99 交流输出过载|AC output overload`.split('\n').map(x=>[x.slice(0,2),x.slice(3,5),x.slice(6)])
function advice71(c){
 let tips=[
 ['A0 A1 P4','核对电网电压记录及获批的电网标准，不自行放宽保护限值。|Compare recorded grid voltage with the approved grid profile. Do not widen protection limits.'],
 ['A2','核实现场是否停电及电网侧断路器状态。|Check for a utility outage and the indicated grid breaker state.'],
 ['A3 A4','对照当地电网要求核对频率记录。|Compare logged frequency with the local grid requirements.'],
 ['B0 B4','核对组串设计、组件数量及 PV 电压记录。|Review string design, module count and PV voltage logs.'],
 ['B1 B2 C6','停止调试，由专业人员排查绝缘与漏电风险。|Stop commissioning. Have a qualified technician check insulation and leakage risks.'],
 ['B7','停止调试，安排专业人员按手册核对组串极性。|Stop commissioning. Have a qualified technician verify string polarity.'],
 ['C5 C8','查看散热空间、环境温度和通风口有无遮挡。|Check clearance, ambient temperature and ventilation obstructions.'],
 ['D2 D3 P3','查看电池连接状态、BMS 电压记录与电池厂商限值。|Compare battery connection status and BMS voltage records with battery limits.'],
 ['D5 D6','查看 BMS 温度告警及电池允许的工作温度。|Review BMS temperature alarms and the battery operating limits.'],
 ['D4 DC','核对负载功率和启动冲击记录，查看电池放电限制。|Review load demand, startup peaks and battery discharge limits.'],
 ['D8','核对电池兼容性、通信协议和 BMS 端口定义。|Check compatibility, communication protocol and BMS pinout.'],
 ['P1 P2','核查各机编号、通信线连接与首末台拨码记录。|Review unit IDs, communication links and end-unit switch settings.'],
 ['DB D7','停止调试，交由专业人员排查输出回路和负载。|Stop commissioning. Have the output circuit and loads inspected.'],
 ['CN','确认是否有远程关机指令及现场停机要求。|Check the remote shutdown history and site shutdown requirements.'],
 ['CC CB CE','记录固件版本和告警时间，联系售后核实兼容性。|Record firmware versions and time. Ask support to check compatibility.']
 ]
 return faultText71(tips.find(x=>x[0].split(' ').includes(c))?.[1]||'记录告警时间、运行状态及同时出现的代码，联系售后。请勿自行拆机。|Record time, operating state and associated codes. Contact support. Do not open the unit.')
}
function faultPage71(){
 return `<div class="wrap work"><div class="box pad faults71"><small>SE 3–6KHB-D1 · ${L(system())}</small><h2>${L('faults')}</h2><input type="search" id="find71" oninput="filter71()" placeholder="${W70('代码或关键词','Code or keyword','الرمز أو الكلمة','Mã hoặc từ khóa','कोड या शब्द')} · A0 / PV / BMS"><div id="codes71"></div><small>SE EN-UM-1.2 · 10.2</small>${support()}</div></div>`
}
function filter71(){
 let q=$('#find71').value.trim().toLowerCase()
 let list=alarms71.filter(([c,p,n])=>(parallel||c[0]!=='P')&&(c+' '+n).toLowerCase().includes(q))
 $('#codes71').innerHTML=list.map(([c,p,n])=>`<details ${q===c.toLowerCase()?'open':''}><summary><b dir="ltr">${c}</b> ${faultText71(n)}</summary><p>${advice71(c)}</p><button onclick="zoom(books.f${p})">▤ SE · ${p} ↗</button></details>`).join('')||'<p>'+W70('没有匹配的代码，请核对机型或咨询售后。','No matching code. Check model or contact support.')+'</p>'
}

function faultText71(s){return s.split('|')[lang==='zh'?0:1]||s}

const prep71=()=>W70('安装准备','Preparation','التحضير','Chuẩn bị','तैयारी')
const forceName71=()=>W70('仅光伏强制启动',powerName64,'بدء قسري بالطاقة الشمسية فقط','Buộc khởi động chỉ bằng PV','केवल सौर ऊर्जा से फ़ोर्स स्टार्ट')
const docs71=()=>W70('资料','Guides','أدلة','Tài liệu','गाइड')
const wireLabel71=()=>W70('接线图解','Wiring','التوصيل','Đấu dây','वायरिंग')
const parOrder71=[0,1,9,2,3,4,8,5,6,7]
let trail71=[],revisit71=null,wire71=null,sub71=0,frame71=null
function travel71(next){
 let old=route
 revisit71=null
 if(!old||next==='home'){trail71=[];frame71=null;return}
 if(old===next)return
 const last=trail71.at(-1)
 if(last?.route===next){
 revisit71=trail71.pop()
 ref=revisit71.ref
 tab=revisit71.tab
 frame71=revisit71.frame
 if(frame71){sub71=frame71.meter||0;if(frame71.snapshot)proSave64=frame71.snapshot}
 if(next.startsWith('quick-'))save('page70'+key(),revisit71.page)
 return
 }
 let w=$('iframe')?.contentWindow
 let frame=old.startsWith('pro-')&&w?{n:window.proStep63,y:w.scrollY,meter:old.startsWith('pro-single')&&window.proStep63===4?window.meter71:0,snapshot:w.snapshot64?.(),sim:w.sim71?.()}:null
 trail71.push({route:old,y:scrollY,frame,detail,page,ref,tab})
 if(trail71.length>24)trail71.shift()
}
function back71(){nav(trail71.at(-1)?.route||'home')}
function crumb71(){
 let r=trail71.at(-1)?.route||'home'
 return '‹ '+t('back')+' · '+(r==='lcd'?lcd70():r==='app'?'App':L(r.split('-')[0]))
}
function parallelFields71(){return '<div class="fields mini71">'+select('n','units',range(8).map(i=>i+2))+select('bank','bank',[[0,'共用|Shared|مشتركة|Chung|साझा'],[1,'独立|Independent|مستقلة|Riêng|अलग']])+select('meter','meter',cfg.n>=4?['CT + Meter']:['CT','CT + Meter'])+'</div>'}
function detailRows71(){
 if(!parallel)return seq[route].slice(0,2)
 return route==='battery'?[
 ['BAT · '+(cfg.bank?'Independent':'Shared'),seq.parallel[1][1],'p1'],['BMS · CAN',seq.parallel[2][1],'p2']]:
 [[cfg.meter==='CT'?'GRID · CT':'CT → Meter',seq.parallel[0][1],'p2'],[cfg.meter==='CT'?'CT · SOP':'Meter / RS485',seq.ct[1][1],'p2']]
}
function inspect71(){
 const rows=detailRows71(),row=rows[detail]||rows[0],bat=route==='battery'
 const target=parallel?(bat?(detail?7:4):7):(bat?(detail?7:5):7)
 let port=bat?'BMS':(parallel?cfg.meter!=='CT':detail)?'RS485':'CT';let desc=T(row[1])
 if(parallel)desc=bat?(detail?W70('按电池组核对各机 BMS 通信连接。','Check the BMS links for each battery bank.'):W70('对照并机图核对电池组及每台逆变器的连接。','Compare each inverter and battery bank with the parallel diagram.')):W70('按系统图核对计量位置和通信连接。','Check the metering point and communication links against the diagram.')
 return title(L(route),B('▤ '+docs71(),'refs71()'))+stepsBar(rows.map(x=>T(x[0])),detail,'inspectAt')+`<section class="box pad stack"><b>${desc}</b>${alertBox(T(safe))}${parallel&&(bat?!detail:cfg.meter==='CT'?detail:!detail)?sheet(row[2]):'<div class="demo"><svg viewBox="0 0 420 242" fill="none" stroke-linecap="round" stroke-linejoin="round">'+(target===7?plug72(port):art70[target])+'</svg><footer><small>'+(target===7?port:'BAT')+'</small>'+B('↻','render()')+'</footer></div>'}${B(L('pro')+' · '+wireLabel71()+' ›',"wireGo72("+target+","+target+",'"+port+"')",'primary')}${A(L('faults'),'faults')}</section>`+bottom(detail?T(rows[0][0]):t('back'),detail?t('back'):T(rows[1][0]),'inspectAt('+(detail-1)+')','inspectAt('+(detail+1)+')',detail,rows.length)
}
function refs71(ids){
 if(route==="home")return library73()
 stop()
 if(!ids)ids=route==='battery'||route==='ct'?detailRows71()[detail][2]:method?(method==='app'?'q2 a35':'q1 s75 s76 s77'):route.startsWith('quick-')?steps70()[page].ids:'q1 q2 s27 s34 s39 s49 s70 s71'
 if(parallel&&!method&&!route.startsWith('quick-')&&!['ct','battery'].includes(route))ids='p1 p2 p3 p4 p5 p6 p7 p8'
 const opts=[...new Set(ids.split(' '))].filter(k=>books[k])
 panel63('<h2>'+docs71()+' · '+L(system())+'</h2>'+B(docs71()+' · PDF ›','library73()')+(parallel?sopLink(method?sopPage():1):'')+'<div class="docs71">'+opts.map(k=>B('<img alt="" src="'+books[k]+'">'+({a:'App',p:'SOP',s:'SE',q:'Quick Setting'})[k[0]]+' · '+k.slice(1),k[0]==='p'?'showSop('+k.slice(1)+')':"zoom(books."+k+")")).join('')+'</div>')
}
function meterBadge71(root,pro){
 const slot=root.querySelector(pro?'[data-switch=bat]':'.battery svg')
 if(!slot||slot.querySelector('.soc71'))return
 if(pro){let t=slot.querySelector('text');t.classList.add('soc71');t.setAttribute('y',301);t.setAttribute('font-size',18)}
 else{
 slot.querySelector('.bolt67')?.setAttribute('transform','translate(13 -1) scale(.77)')
 slot.insertAdjacentHTML('beforeend','<text class="soc71" x="55" y="66" text-anchor="middle" stroke="none" fill="#05795e" font-size="15" font-weight="800"/>')
 }
}
function home71(){
 let inv=$('.dev.inv'),g=$('.guides a')
 g.onclick=()=>{save('page70'+key(),0);page=0}
 inv.removeAttribute('href');inv.removeAttribute('onclick');inv.querySelector('strong')?.remove()
 let zone=document.createElement('span');zone.className='zones71';inv.querySelector('svg').before(zone);zone.append(inv.querySelector('svg'))
 zone.insertAdjacentHTML('beforeend',B('','nav("lcd")','','aria-label="'+lcd70()+'" title="'+lcd70()+'"')+B('',"nav('pro-"+system()+'-'+(parallel?1:3)+"')",'','aria-label="'+wireLabel71()+'" title="'+wireLabel71()+'"'))
 $('.links').querySelectorAll('button,a[href="#kit"],a[href="#report"]').forEach(x=>x.remove())
 $('.links').insertAdjacentHTML('beforeend',B('▤ '+docs71()+(parallel?' · SOP':''),'refs71()','box'))
 let hint=document.createElement('button')
 hint.textContent='?';hint.className='helpMap71';hint.setAttribute('aria-label',wireLabel71()+' · '+lcd70())
 hint.onclick=()=>panel63('<h2>SE 6K</h2><p>'+W70('点击屏幕进入 LCD 屏幕模拟器，点击下方接线仓查看接线图解。','Tap the screen for LCD practice. Tap the lower cover for wiring diagrams.','اضغط على الشاشة للمحاكاة أو الغطاء السفلي للتوصيلات.','Chạm màn hình để mô phỏng hoặc nắp dưới để xem sơ đồ đấu dây.','सिमुलेटर के लिए स्क्रीन और वायरिंग के लिए नीचे का ढक्कन छुएँ।')+'</p>')
 $('.chart>.spread b').after(hint)
 $('.line')?.remove();$('.sopLink')?.remove()
 if(parallel)$('.chart>.spread b').textContent=cfg.n+' × SE 3–6KHB-D1'
}
function enhance71(){
 let back=$('#return64')
 if(route==='home'){home71();home72();return}
 if(back)back.innerHTML=route.startsWith('pro-')||route.startsWith('quick-')||method?'':B(crumb71(),'back71()','back64')
 if(route.startsWith('quick-')||method){
 const where=$('.where70')
 if(where&&!method){
 where.firstElementChild.onclick=back71; if(trail71.length&&trail71.at(-1).route!=='home')where.firstElementChild.textContent=crumb71()
 where.insertBefore(Object.assign(document.createElement('button'),{textContent:'▤ '+docs71(),onclick:()=>refs71()}),where.lastChild)
 }
 }
 if(method){
 let tips=$('.refs65'),spread=$('.lab>.spread .tabs')
 if(tips&&spread){
 let b=document.createElement('button');b.textContent='ⓘ '+related73();b.setAttribute('aria-label',related73())
 b.onclick=()=>{stop();let d=panel63('<h2>'+docs71()+'</h2>'+relatedLinks73()+tips.innerHTML.replace(/<summary.*?<\/summary>/,'')+($('aside #explain64')?.outerHTML||''));words70(d)}
 spread.append(b);tips.remove()
 }
 let box=$('#explain64');if(box){let f=document.createElement('details');f.innerHTML='<summary>ⓘ '+W70('选项说明','Option guide','مساعدة','Giải thích','विकल्प')+'</summary>';box.before(f);f.append(box)}
 if(method==='app'&&['settings','power','adv'].includes(stage()))$('.topCoach63').insertAdjacentHTML('afterend',B('Inverter  ›  Other  ›  '+forceName71(),'other71()','other71'))
 if(method==='app'&&stage()==='wifi')$('.screen').classList.add('wifi71')
 }
 if(route==='kit'){$('.work>details')?.setAttribute('id','config71');let bar=$('#config71 .spread');if(bar)bar.remove()}
 if(route==='quick-parallel'&&page===0)$('.action70 .lead70')?.after($('.mini71'))
}
function other71(second=false){
 stop()
 let d=panel63('<div class="otherPanel71"><h2>'+(second?'Other':'Inverter')+'</h2>'+(second?B('<span>'+forceName71()+'</span><b>'+(forced64?'ON':'OFF')+'</b>',"mutate64('forced',!forced64);other71(true)",forced64?'warn71':'','role="switch" aria-checked="'+forced64+'"')+warning64()+B('Buzzer · '+(lab.buzzer?'ON':'OFF'),"mutate64('buzzer',!lab.buzzer);other71(true)")+B('‹ Inverter','other71()'):B('Other　›','other71(true)'))+'</div>')
}
function parallelEnd71(){return '<div id="parallel67"><p class="tip67"></p><div class="host67"></div></div>'}
function pro71(w,multi,n){
 let doc=w.document,where=$('.where70')
 if(!where)return
 where.firstElementChild.onclick=back71; if(trail71.length&&trail71.at(-1).route!=='home')where.firstElementChild.textContent=crumb71()
 let btn=document.createElement('button');btn.textContent=multi?'▤ SOP':'▤ '+docs71()
 btn.onclick=()=>multi?showSop([1,1,3,4,5,8,8,8,6,2,1][n]):refs71(({1:'s10 s11 s13',2:'s27 s28',3:'s27 s28 s29 s32 s34 s36 s39 s49',4:'s70 s71',5:'s70 s71',8:'q1 q2'})[n])
 where.insertBefore(btn,where.lastChild)
 if(multi){
 let f=doc.querySelector('.foot'),i=parOrder71.indexOf(n)
 if(f){while(f.children.length>1)f.lastElementChild.remove()
 let labels=w.labels71()
 for(let j of [i-1,i+1])if(j>=0&&j<labels.length){let b=doc.createElement('button');b.textContent=j<i?'‹ '+labels[j]:labels[j]+' ›';b.onclick=()=>w.go(parOrder71[j]);if(j>i)b.className='cta';f.append(b)}}
 if(n===1&&wire71!==null){let z=wire71;wire71=null;w.focusWire71(z);return}
 if(n===7&&!doc.querySelector('#parallel67 svg')){let r=doc.querySelector('#parallel67');r.append(doc.querySelector('#template67').content.cloneNode(true));install67(r,cfg.n)}
 }else{
 let el=doc.querySelector('[data-i18n=s4MeterTitle]');if(el)el.textContent=W70('上电前电压检查','Pre-power voltage checks','فحص الجهد قبل التشغيل','Kiểm tra điện áp trước khi bật','चालू करने से पहले वोल्टेज जाँच')
 }
 if(frame71){let y=frame71.y;frame71=null;requestAnimationFrame(()=>w.scrollTo(0,y))}
}


function meterScene71(i,k,v,mode){
 const angle=[-57,-57,0,57][i],on=k>1,red='#ff6464',ink='#0c192b'
 let out=`<defs>
 <linearGradient id="rubber" x2="0" y2="1"><stop stop-color="#ffdf77"/><stop offset="1" stop-color="#ec9615"/></linearGradient>
 <radialGradient id="knob"><stop stop-color="#425f74"/><stop offset="1" stop-color="#15283c"/></radialGradient></defs>
 <rect x="36" y="15" width="205" height="239" rx="23" fill="#020e21" opacity=".5"/>
 <rect x="31" y="8" width="205" height="239" rx="23" fill="url(#rubber)"/>
 <rect x="42" y="18" width="183" height="219" rx="15" fill="#25394b" stroke="#172935" stroke-width="3"/>
 <rect x="52" y="28" width="163" height="54" fill="#dff4dc" rx="7" stroke="#101d2a" stroke-width="3"/>
 <text x="133" y="65" fill="#143326" style="font:bold 27px monospace">${k===3?v+' '+mode:k?'— — '+mode:'OFF'}${k===3?'<animate attributeName="opacity" values=".2;1" dur=".45s"/>':''}</text>
 <g font-size="17"><text x="80" y="129">V⎓</text><text x="134" y="104">V~</text><text x="188" y="129">Hz</text></g>
 <circle cx="134" cy="149" r="37" fill="url(#knob)" stroke="#0c2032" stroke-width="4"/>
 <g transform="rotate(${k?angle:180} 134 149)">${k===1?`<animateTransform attributeName="transform" type="rotate" from="180 134 149" to="${angle} 134 149" dur=".65s"/>`:''}<rect x="124" y="116" width="20" height="66" rx="7" fill="#0d1b2e"/><path d="M134 119v19" stroke="#ffcf54" stroke-width="6" stroke-linecap="round"/></g>
 <rect x="338" y="27" width="222" height="126" rx="17" fill="url(#metal)"/>
 <text x="449" y="60" fill="#123651" font-size="24">${['PV','BAT','GRID','GRID'][i]}</text>`
 for(let j of [0,1]){
 let x=391+j*116,y=116,t=on?0:46,a=j?177:89,c=j?red:ink
 out+=`<text x="${a}" y="202" font-size="15">${j?'V Ω':'COM'}</text><circle cx="${a}" cy="220" r="11" fill="${c}" stroke="#8b9aaa" stroke-width="2"/>
 <text x="${x}" y="91" fill="#163552" font-size="22">${i<2?(j?'+':'−'):(j?'L':'N')}</text>
 <circle cx="${x}" cy="116" r="16" fill="#0b1d30" stroke="${c}" stroke-width="6"/>
 ${on?`<circle cx="${x}" cy="116" r="22" stroke="#009578" stroke-width="3" fill="none"><animate attributeName="opacity" values="1;.25;1" dur="1.6s" repeatCount="indefinite"/></circle>`:''}
 <path d="M${a} 220C${a} ${293-j*37} ${x} ${275-j*33} ${x} ${203+t}" fill="none" stroke="${c}" stroke-width="7">${k===2?`<animate attributeName="d" from="M${a} 220C${a} ${293-j*37} ${x} ${275-j*33} ${x} 249" to="M${a} 220C${a} ${293-j*37} ${x} ${275-j*33} ${x} 203" dur=".6s"/>`:''}</path>
 <g transform="translate(${x},${t})">${k===2?`<animateTransform attributeName="transform" type="translate" from="${x} 46" to="${x} 0" dur=".6s"/>`:''}
 <path d="M0 116v43" stroke="#e2edfc" stroke-width="6"/><rect x="-10" y="148" width="20" height="59" rx="6" fill="${c}" stroke="#8ca3b0"/><rect x="-17" y="151" rx="3" width="34" height="8" fill="${c}"/><path d="M-6 165v31" stroke="#fff" stroke-opacity=".28" stroke-width="3"/></g>`
 }
 return out
}

function kitLabel71(){return t("kit")}


const ports72=['PARAL1','PARAL2','BMS','CT','RS485']
let port72='CT',inv72=1
function plug72(port){
 let x=50+80*ports72.indexOf(port)
 return `<rect x="9" y="8" width="402" height="114" rx="14" fill="#152f4c" stroke="#698098"/>
 ${ports72.map((name,i)=>`<g transform="translate(${50+80*i} 0)" fill="${name===port?'#59defd':'#cad8e8'}"><text x="0" y="35" font-size="14" font-weight="700" text-anchor="middle">${name}</text><rect x="-33" y="45" width="66" height="66" rx="6" stroke="currentColor" style="stroke:${name===port?'#59defd':'#8297ad'}" stroke-width="${name===port?3:1}" fill="#0a1929"/><path d="M-24 55H24V88H9V98H-9V88H-24Z" fill="#01111f" stroke="#adbdcc"/><path stroke="#ffc85c" stroke-width="3" d="M-21 57v12m6-12v12m6-12v12m6-12v12m6-12v12m6-12v12m6-12v12m6-12v12"/></g>`).join('')}
 <g transform="translate(${x} 0)"><g><animateTransform attributeName="transform" type="translate" values="0 85;0 85;0 0;0 0" keyTimes="0;.15;.65;1" dur="2.2s" fill="freeze"/><path d="M0 105V250" stroke="#22bce4" stroke-width="12"/><rect x="-22" y="56" width="44" height="65" rx="4" fill="#aedff1" stroke="#36bbe1"/><path d="M-18 61H18V77H-18Z" fill="#ffcf73"/><rect x="-15" y="104" width="30" height="31" rx="4" fill="#0989b3"/></g></g>
 <text x="${x>210?108:305}" y="172" font-size="22" font-weight="700" fill="#55defe" text-anchor="middle">${port} ↑</text><text x="${x>210?108:305}" y="201" font-size="15" fill="#d5e3f2" text-anchor="middle">SE · `+({CT:'4.8.1',RS485:'4.8.2',BMS:'4.8.3'}[port]||'SOP 02')+'</text>'
}
function portBox72(port,par=false){
 const names=par?[cfg.meter==='CT'?'CT':'RS485','BMS']:['CT','RS485','BMS']
 if(!names.includes(port))port=names[0]
 return `<div class="ports72" dir="ltr"><div>${names.map(k=>B(k,`parent.changePort72('${k}')`,k===port?'on72':'')).join('')}${B('↻',`parent.changePort72('${port}')`,'','aria-label="Replay"')}</div><svg viewBox="0 0 420 242" role="img" aria-label="${port}" fill="none">${plug72(port)}</svg></div>`
}
function changePort72(k){
 let doc=$('iframe').contentDocument
 port72=k
 doc.querySelector('.ports72').outerHTML=portBox72(k,parallel)
}
function wireGo72(i,j,port){
 port72=port||'CT'
 let r=parallel?'pro-parallel-1':'pro-single-3'
 if(parallel)wire71=j;else window.wire66=i
 if(route===r){
 const w=$('iframe').contentWindow
 if(parallel){wire71=null;w.focusWire71(j)}else w.goStage(3)
 }else nav(r)
}
function grid72(){
 let d=panel63('<h2>GRID · '+(parallel&&cfg.meter!=='CT'?'CT + Meter':'CT')+'</h2><div class="stack">'+B('GRID · '+wireLabel71()+' ›','', 'primary')+B(L('ct')+' ›','')+(parallel&&cfg.meter==='CT'?'':B('Meter · RS485 ›',''))+'</div>')
 d.querySelectorAll('.stack button').forEach((b,i)=>b.onclick=()=>{d.close();if(!i)wireGo72(2,1);else{window.meterRoute72=i===2;nav('ct')}})
}
function devices72(){
 let d=panel63('<h2>'+count()+' × INV</h2><div class="list72">'+range(count()).map(i=>B('INV '+String(i+1).padStart(2,'0')+'　›','')).join('')+'</div><div id="unit72"></div>')
 let buttons=[...d.querySelectorAll('.list72 button')]
 function show(i){
 inv72=i+1
 buttons.forEach((b,j)=>b.classList.toggle('primary',i===j))
 let u=d.querySelector('#unit72'),v=states67[(route==='home'?'home':'pro')+count()]
 u.innerHTML='<h3>INV '+String(inv72).padStart(2,'0')+' · '+W70('模拟','Simulation','محاكاة','Mô phỏng','सिमुलेशन')+'</h3><p>'+W70('按台均分的功率示例','Illustrative equal share per unit','توزيع متساوٍ افتراضي','Ví dụ chia đều','समान वितरण का उदाहरण')+'</p><p dir="ltr">'+['pv','bat','ac','backup'].map((k,j)=>['PV','BAT','GRID','BACKUP'][j]+' '+(Math.abs(v?.d?.[k]||0)/100).toFixed(2)+' kW').join(' · ')+'</p><div class="row">'+[wireLabel71(),lcd70(),'App'].map(x=>B(x,'')).join('')+'</div>'
 u.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{d.close();if(!j){window.chosen72=inv72;wireGo72(7,5)}else startParallel63(cfg.n,cfg.bank,+(cfg.meter!=='CT'),+(j===1),4,inv72)})
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i));show(Math.min(inv72,count())-1)
}
function home72(){
 const grid=$('.dev.grid')
 grid.onclick=e=>{e.preventDefault();grid72()}
 let a=$('.links button.box')
 if(a){a.innerHTML='<svg class="icon" viewBox="0 0 24 24" stroke="#7357bc" fill="none" stroke-width="1.8" stroke-linejoin="round"><path d="M4 3h11l5 5v13H4zM14 3v6h6M8 13h8M8 17h6"/></svg>'+docs71()+(parallel?' · SOP':'')}
 if(!parallel)return
 $('.chart').insertAdjacentHTML('beforeend',parallelFields71())
 const inv=$('.dev.inv')
 inv.lastChild.nodeType===3&&inv.lastChild.remove()
 inv.insertAdjacentHTML('beforeend',B(cfg.n+' × INV ›','devices72()','units72'))
 let bat=$('.dev.battery')
 for(let node of bat.childNodes)if(node.nodeType===3&&node.textContent.trim())node.textContent=cfg.bank?cfg.n+' × BAT':'BAT · '+W70('共用','Shared','مشتركة','Chung','साझा')
 for(let node of grid.childNodes)if(node.nodeType===3&&node.textContent.trim())node.textContent=cfg.meter==='CT'?'GRID · CT':'GRID · Meter'
}


function system72(root,n,bind){
 const q=s=>root.querySelector(s),svg=q('#sysSvg')
 for(let old of root.querySelectorAll('.extra72'))old.remove()
 q('#seMotion').innerHTML=[...root.querySelectorAll('.se-wire path')].map(p=>`<path data-trace="${p.id}" fill="none" stroke-linecap="round" stroke-width="5" stroke-dasharray="2 24" d="${p.getAttribute('d')}"/>`).join('')
 for(let el of q('#seLCD').querySelectorAll('.se-prompt,.se-type,circle,path[d^="M345"],path[d^="M433"]'))el.style.display='none'
 q('#seLCD').setAttribute('aria-label',lcd70())
 if(n===1)return
 let device=q('#seDevice'),label=q('text[x="328"].se-caption')
 label.textContent='';label.style.display='none'
 let twin=device.cloneNode(true)
 twin.querySelectorAll('.se-prompt,.se-type,circle,path[d^="M345"],path[d^="M433"]').forEach(el=>el.remove())
 twin.querySelectorAll('[id],[onclick]').forEach(el=>{el.removeAttribute('id');el.removeAttribute('onclick')})
 twin.removeAttribute('id');twin.classList.add('extra72')
 twin.setAttribute('transform','translate(76 12) scale(.62 .89)')
 device.before(twin)
 let keys=twin.querySelectorAll('[role=button]')
 bind(keys[0],()=>{inv72=1;nav('lcd')});bind(keys[1],()=>root.ownerDocument.defaultView.go(1))
 device.setAttribute('transform','translate(162 12) scale(.62 .89)')
 for(let el of device.querySelectorAll('.se-prompt,.se-type,path[d^="M433"]'))el.setAttribute('transform','scale(1.612903 1.123596) translate(-162 -12)')

 device.insertAdjacentHTML('afterend','<path class="extra72" d="M280 150V157H365V150" fill="none" stroke="#245887" stroke-width="2"/>')
 let chip=q('[data-switch=bat] .se-caption')
 chip.textContent=cfg.bank?n+' × BAT':'Shared BAT'
 if(cfg.bank)chip.parentNode.insertAdjacentHTML('afterbegin','<rect class="extra72" x="232" y="229" rx="6" width="70" height="74" fill="#e3faf4" stroke="#196f62"/>')
 if(cfg.meter!=='CT')q('#seCT text').textContent='CT + Meter'

}
function trace72(dot,p,v,c){
 const ds=p.getAttribute('d')
 if(dot.getAttribute('d')!==ds)dot.setAttribute('d',ds)
 dot.style.stroke=c;dot.style.display=v?'':'none'
 if(!v){dot.getAnimations().forEach(a=>a.cancel());return}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 let a=dot.getAnimations()[0]||dot.animate([{strokeDashoffset:'0px'},{strokeDashoffset:'-26px'}],{duration:940,iterations:Infinity})
 a.playbackRate=Math.min(2.1,.85+Math.abs(v)/350)
}
function modeCard72(mode){
 let m=modes67[mode]
 return `<div class="mode70"><button aria-haspopup="dialog"><span class="mark72">${({self:'☀',backup:'ϟ',feed:'↗',offgrid:'⌂'})[mode]}</span><span><b>${T(m[0])}</b><small>${T(m[1])}</small></span><span>⌄</span></button><button aria-label="${W70('模式说明','Mode guide','دليل الوضع','Chế độ','मोड')}"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7v.4"/></svg></button></div>`
}

function currentPort72(){return port72}

const screens73={version:'lcd1007',gear:29,advanced:30,pinReset:'s1119',maintenance1:'maintenance73',reviewWork:30,reset:'maintenance2'}
Object.assign(simNames,{gear:'Settings',advanced:'Advanced',pinReset:'Password',maintenance1:'Maintenance 1/2',reviewWork:'Work Mode'})
const related73=()=>W70('相关资料','References','المراجع','Tài liệu','संदर्भ')
function hint73(s,app){
 if(app)return ''
 return {
 fw:'点击首页中央逆变器，查看版本。|Tap the inverter in the centre to view firmware.|اضغط على العاكس في الوسط لعرض الإصدار.|Chạm biến tần ở giữa để xem phiên bản.|संस्करण देखने के लिए बीच में इन्वर्टर पर टैप करें।',
 version:'逐台与 01 号机逐项比对，缺失或不一致就停止。|Compare each field with unit 01. Stop if missing or different.|قارن كل حقل بالجهاز 01 وتوقف عند النقص أو الاختلاف.|Đối chiếu mỗi trường với máy 01. Dừng nếu thiếu hoặc khác.|इकाई 01 से हर फ़ील्ड मिलाएँ। अंतर या कमी पर रुकें।',
 pre:'先记录现场参数。仅在运行时点电源键，已关机请勿再按。|Record the site settings. Tap Power only if running. Leave OFF units off.|سجل الإعدادات. اضغط زر الطاقة عند التشغيل فقط. اترك الجهاز المتوقف مغلقًا.|Ghi cấu hình. Chỉ nhấn nguồn khi đang chạy. Nếu OFF thì không nhấn nữa.|सेटिंग लिखें। केवल चालू होने पर पावर दबाएँ। बंद को बंद रखें।',
 gear:'首页 → 右上角齿轮|Home → Settings|الرئيسية ← الإعدادات|Trang chủ → Cài đặt|होम → सेटिंग',
 advanced:'设置 → 右上角扳手|Settings → Advanced|الإعدادات ← متقدم|Cài đặt → Nâng cao|सेटिंग → उन्नत',
 pinReset:tips.pin,
 service:'选择维护。|Select Maintenance.|اختر الصيانة.|Chọn Maintenance.|Maintenance चुनें।',
 maintenance1:'点底部向下箭头进入 2/2。保持关机。|Use the down arrow for 2/2. Keep outputs OFF.|اضغط السهم لأسفل لفتح 2/2 وأبق المخارج متوقفة.|Bấm mũi tên xuống để sang 2/2. Giữ OFF.|2/2 के लिए नीचे तीर दबाएँ। आउटपुट बंद रखें।',
 reset:'逐台复位，等屏幕稳定。勿选清除历史数据。|Factory Data Reset on each unit. Wait for a stable display. Do not clear historical data.|اختر Factory Data Reset لكل جهاز وانتظر استقرار الشاشة. لا تمسح السجل.|Chọn Factory Data Reset từng máy rồi chờ màn hình ổn định. Không xóa lịch sử.|हर इकाई पर Factory Data Reset चुनें। स्क्रीन स्थिर होने दें। इतिहास न मिटाएँ।',
 off:'逐台确认 OFF。已关机时，不再按电源键。|Verify OFF on every inverter. Do not press Power again if already OFF.|تأكد أن كل جهاز متوقف. لا تضغط زر الطاقة مرة أخرى.|Kiểm tra OFF từng máy. Nếu đã OFF không nhấn nguồn nữa.|हर इकाई OFF जाँचें। बंद हो तो पावर फिर न दबाएँ।',
 restore:'保持关机，按记录恢复各机参数。|Restore site settings on each inverter while OFF.|استعد إعدادات كل جهاز حسب السجل وأبق المخارج متوقفة.|Giữ OFF và khôi phục cài đặt từng máy theo bản ghi.|OFF रखकर हर इकाई की दर्ज सेटिंग बहाल करें।',
 reviewWork:'按记录核对工作模式，保持关机。|Check the recorded work mode with outputs OFF.|راجع وضع العمل المسجل مع إيقاف المخارج.|Kiểm tra chế độ đã ghi, giữ OFF.|OFF रखकर दर्ज कार्य मोड जाँचें।',
 home:'点右上角齿轮进入设置。|Tap the gear in the top right.|اضغط الترس أعلى اليمين.|Nhấn bánh răng góc phải trên.|ऊपर दाएँ गियर दबाएँ।',
 par:'核对 4/5 页。共用电池选 Parallel，独立电池选 Independent。逐台检查同步。|Check page 4/5. Shared bank = Parallel. Separate banks = Independent. Verify every unit.|صفحة 4/5. بطارية مشتركة Parallel أو منفصلة Independent. تحقق من كل جهاز.|Trang 4/5. Pin chung Parallel, pin riêng Independent. Kiểm tra đồng bộ từng máy.|पृष्ठ 4/5। साझा बैटरी Parallel, अलग Independent। सभी इकाइयाँ जाँचें।'
 }[s]
}
function dsp73(small=false){
 const data=[['SN','DEMO-01'],['Model','DV26L212'],['Self consumption','100.0 %'],['Self sufficiency','0.0 %'],['Status','OnGrid'],['Internal temperature','48 °C'],['Work Mode','Self-consumption mode'],['Master DSP Version','110000'],['Slave DSP Version','110000'],['CSB Version','110001'],['Wi-Fi module version','010006']]
 return `<div dir="ltr" class="dsp73 ${small?'short73':''}"><header>‹　DEMO-01　<span>●</span>　···</header><h4>▣　Inverters <span>⌄</span></h4><div class="values73">${data.map(([k,v],i)=>`<div class="${i>=7&&i<=9?'key73':''}"><small>${k}</small><b>${v}</b></div>`).join('')}</div>${small?'':'<div class="subs73">Solar (Photovoltaic)　›<br>Battery　›<br>BMS　›<br>Grid　›</div>'}<footer>Home　 Data　 <b>Overview</b>　 Setting</footer></div>`
}
function version73(app){
 if(app)return '<div class="face63 sv63 ver73">'+dsp73()+hit63([1,39,98,26],'Master DSP · Slave DSP · CSB','accept63()','','inspect73')+'</div>'
 return `<div class="face63 lcd63 verLCD73" dir="ltr"><b>‹　Inverter · INV 01</b>${['Master DSP','Slave DSP','CSB'].map((x,i)=>'<div>'+x+' <b>'+(i===2?'110001':'110000')+'</b></div>').join('')}${hit63([3,23,94,74],'DSP · CSB','accept63()','','inspect73')}</div>`
}
const libraryItems73=()=>[
 ['se.pdf',W70('逆变器用户手册','Inverter manual','دليل العاكس','Hướng dẫn máy','इन्वर्टर मैनुअल'),'SE 3–6KHB-D1 / LV-ECO-II · V1.2',104],
 ['quick-v1.1.pdf',W70('快速设置指南','Quick settings','إعداد سريع','Cài đặt nhanh','त्वरित सेटिंग'),'LCD · SolarVolt App · V1.1',2],
 ['parallel-v3.3.pdf',W70('单相并机操作规程','Single-phase parallel SOP','التشغيل المتوازي','Ghép song song','समानांतर संचालन'),'SOP · V3.3',8],
 ['solarvolt.pdf',W70('SolarVolt App 用户手册','SolarVolt App manual','دليل التطبيق','Hướng dẫn SolarVolt','ऐप मैनुअल'),'SolarVolt · V02-11',63],
 ['tools.pdf',W70('安装工具与附件','Tools and accessories','أدوات وملحقات','Dụng cụ','उपकरण'),'PV · EN / 中文',13],
]
function relatedLinks73(){
 let s=stage(),app=method==='app'
 let p=({service:94,reset:94,maintenance1:94,pinReset:79,gear:79,advanced:79,version:76,fw:76})[s]
 return '<div class="files73">'+(parallel?file73(2,sopPage()):file73(1,app?2:1))+file73(app?3:0,app?0:(p||0))+B(docs71()+' ›','library73()')+'</div>'
}
function compact73(){
 const q=s=>document.querySelector(s)
 if(method){
 let labEl=q('.lab'),rail=q('.lab .bar70'),bar=q('.lab>.spread'),coach=q('.topCoach63'),box=q('.console'),aside=q('.console aside')
 if(!rail||!box||!bar)return
 let related=[...bar.querySelectorAll('button')].find(x=>x.textContent.includes('ⓘ'))
 if(related)rail.querySelector('.where70').insertBefore(related,rail.querySelector('.where70').lastChild)
 let more=document.createElement('details');more.className='practice73'
 more.innerHTML='<summary>⚙ '+W70('练习与演示','Practice & demo','التدريب','Luyện tập','अभ्यास')+'</summary>'
 bar.before(more);more.append(bar)
 if(lab.mode==='auto')more.open=true
 let b=box.querySelector('.bench')
 if(coach&&b){b.after(coach);coach.querySelector('b').textContent=W70('模拟','Demo','محاكاة','Mô phỏng','डेमो')+' · '}
 if(aside)for(let el of aside.querySelectorAll(':scope>small.advice64,:scope>.sopLink,:scope>button.plain'))more.append(el)
 if(aside)for(let x of aside.querySelectorAll(':scope > .kicker,:scope > h2,:scope > p:first-of-type'))x.remove()
 let other=q('.other71');if(other)aside.append(other)
 let ad=q('.lab>.advice64');if(ad)more.append(ad)
 if(aside&&stage()==='par'){let params=aside.querySelector('.params63');if(params){params.innerHTML='<b>INV '+unit()+'/'+count()+' · '+(cfg.bank?'Independent':'Parallel')+' · Unknown · Single Phase</b>'}}
 }
 const action=q('.action70')
 if(action){
 let art=action.querySelector(':scope>.demo,:scope>.thumb70')
 if(art)action.prepend(art)
 else if(!action.querySelector('.demo'))action.insertAdjacentHTML('afterbegin',visual73(parallel?['prep','power','comm','fw','setup','on','end'][page]:['prep','mount','wire','comm','meter','setup','end'][steps70()[page]?.base]))
 if(parallel&&page===4){let box=action.querySelector('.checks73');if(box){let tabs=action.querySelector('.tabs');if(tabs)box.after(tabs)}}
 }
 const detail=q('.work>.box.pad.stack')
 if(detail&&['battery','ct'].includes(route)){let art=detail.querySelector('.demo,.sheet');if(art)detail.prepend(art)}
}
function visual73(kind){
 let icons={prep:['tool15','tool16','tool12','tool14'],meter:['tool12'],setup:[19],on:['q22'],end:['lcd1007'],fw:['lcd1007'],reset:['maintenance2'],comm:['p2'],power:['lcd1007']}
 let a=icons[kind]
 if(!a)return ''
 if(kind==='setup'&&parallel)return '<div class="checks73" dir="ltr"><div>Parallel　 ON</div><div>Battery　 '+(cfg.bank?'Independent':'Parallel')+'</div><div>Single to 3-Phase　 Unknown</div><div>Grid　 Single Phase</div></div>'
 return '<div class="vis73">'+a.map(k=>'<img alt="" src="'+books[k]+'">').join('')+'</div>'
}
function pro73(w,multi,n){
 const doc=w.document,q=s=>doc.querySelector(s)
 if(!multi){
 const section=q('#stage'+n);if(!section)return
 section.classList.add('single73')
 if(n===8)for(let [i,b] of [...section.querySelectorAll('.pick65 button')].entries()){
 if(i<2&&!b.querySelector('img'))b.insertAdjacentHTML('afterbegin','<img alt="" src="'+books[i?45:29]+'">')
 }
 if(n===1){let ppe=section.querySelector('.ppe70');if(ppe)section.prepend(ppe)}
 for(let demo of section.querySelectorAll('.demo')){let box=demo.parentElement;if(box.matches('.card,.box,.stack,#wizBody'))box.prepend(demo)}
 return
 }
 let panel=q('.stage73>.stack')
 if(!panel)return
 panel.querySelector('.stageArt73')?.remove()
 if(n===2&&!panel.querySelector('.practiceCards73'))panel.querySelector('.check')?.insertAdjacentHTML('beforebegin',practiceCards73(true))
 let c=panel.querySelector('.check')
 if(c&&[3,4,9].includes(n)){
 let art=doc.createElement('div');art.className='stageArt73'
 art.innerHTML=n===4?w.reference():n===9?visual73('meter')+'<div class="checks73" dir="ltr">PE　 PV ±　 BAT ±　 GRID　 BACKUP</div>':visual73('reset')
 panel.prepend(art)
 }
 let pending=panel.querySelector('button[onclick^="go("]:first-child')
 pending=panel.querySelector(':scope>button[onclick^="go("]')
 if(pending&&n>1&&n<7){pending.classList.add('prior73');let first=panel.querySelector('.check');if(first)first.before(pending)}
}

function practiceCards73(small=false){
 return '<div class="row73 practiceCards73">'+[45,29].map((id,i)=>'<button onclick="method('+i+')">'+(small?'':'<img alt="" src="'+books[id]+'">')+'▶ '+(i?lcd70():'SolarVolt App')+'</button>').join('')+'</div>'
}
function filterDocs73(el){
 for(let g of el.parentElement.querySelectorAll('.group73')){
  for(let x of g.querySelectorAll('.doc73')){x.hidden=!(g.querySelector('summary').textContent+x.innerText+x.textContent+x.getAttribute('href')).toLowerCase().includes(el.value.trim().toLowerCase());if(x.closest('.docRow73'))x.parentElement.hidden=x.hidden}
  g.hidden=!g.querySelector('.doc73:not([hidden])')
  if(!g.hidden)g.open=true
 }
}

let route='',detail=0
function syncPro(n,bank,meter){parallel=true;save('system',1);Object.assign(cfg,{n:+n,bank:+bank,meter:meter?'CT + Meter':'CT'});put('config'+system(),cfg);resetTasks()}
function resetTasks(){proSave64=null;if(method)initSim();actual={};page=0}
function nav(h){if(location.hash==='#'+h)enter();else location.hash=h}
function enter(){
 if(document.body)travel71(location.hash.slice(1)||'home');if(document.body)travel70(location.hash.slice(1)||'home');if(document.body&&$('#dlg')?.open)$('#dlg').close()
 travel64(location.hash.slice(1)||'home');window.proStep63='';stop();keep();wide=false;ref=detail=0;route=location.hash.slice(1)||'home';if(route==='ct'&&window.meterRoute72){detail=1;window.meterRoute72=false}
 method=['lcd','app'].includes(route)?route:''
 if(!method)entry63=null;
 if(/^pro-(single|parallel)/.test(route)){
 const prev=parallel;parallel=!route.startsWith('pro-single');save('system',+parallel)
 if(prev!==parallel){actual={};cfg=data('config'+system(),{...base71})}
 if(parallel&&(cfg.n>=4||!cfg.meter.includes('CT')))cfg.meter=cfg.n>=4?'CT + Meter':'CT'
}
 if(route==='parallel')route='pro-parallel'
 if(/^quick-(single|parallel)$/.test(route)){parallel=route.endsWith('parallel');save('system',+parallel);page=+read('q'+system())||0}
 if(method){let resume64Before=!!entry63;initSim();if(!resume64Before)resume64()}
 if(route.startsWith('quick-'))page=Math.min(steps70().length-1,+read('page70'+key())||0)
 if(revisit71){detail=revisit71.detail;ref=revisit71.ref};render();window.scrollTo(0,revisit71?.y||0);revisit71=null
}
function changeLang(x){lang=x;save('lang',x);render();if(route.startsWith('pro-'))$('#return64').innerHTML=''}
function inspect(){return inspect71()}
function oldInspect(){
 let a=seq[route],v=a[detail]
 return title(L(route))+stepsBar(a.map(x=>T(x[0])),detail,'inspectAt')+`<div class="reader"><div class="box pad stack"><h2>${T(v[0])}</h2>${T(v[1])}${alertBox(T(safe))}${A(v[3]==='lcd'?L('lcd'):L('pro'),v[3]==='parallel'?'pro-parallel':v[3])}${A(L('faults'),'faults')}${modes()}${support()}</div>${sheet(v[2])}</div>`+bottom(detail?T(a[detail-1][0]):activeSim64?t('back'):L('home'),a[detail+1]?T(a[detail+1][0]):activeSim64?t('back'):L('quick'),'inspectAt('+(detail-1)+')','inspectAt('+(detail+1)+')',detail,a.length)
}
function inspectAt(i){if(i<0)return return64();if(i>=detailRows71().length)return return64();detail=i;ref=0;render()}
function baseRender70(){
 document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.documentElement.lang=lang
 $('header').innerHTML=`<div class="wrap head"><a href="#home" class="row"><img src="${books.brand}" alt="Senergy"><span class="model">Installer Guide　·　V7.4</span></a><div class="row">${route==='home'?'':B(icon('home')+'<span>'+L('home')+'</span>',"nav('home')",'','aria-label="Home"')}<select aria-label="Language" onchange="changeLang(this.value)">${langs.map((k,i)=>'<option value="'+k+'" '+(lang===k?'selected':'')+'>'+languageNames[i]+'</option>').join('')}</select></div></div>`
 place64();toolbar63();if(route==='admin')route='home';
 const el=$('#view'),m=route.match(/^pro-(single|parallel)(?:-(\d+))?$/)
 if(route==='faults'){el.innerHTML=faultPage71();filter71();log66('faults');return}
 if(m){
 window.ready66=false;
 let multi=!m||m[1]==='parallel',n=m?Number(m[2]??(multi?0:1)):7
 const bar=`<div class="wrap spread">${A('‹ '+L('quick'),'quick-'+(route==='faults'?system():multi?'parallel':'single'))}<b>${L(!m?'faults':multi?'parallel':'single')}</b>${A(t('report'),'report')}</div>`
 let f=$('iframe')
 if(f&&f.dataset.route===route){window.ready66=true;$('.subnav').innerHTML=bar;const w=f.contentWindow;if(multi)w.setPreviewLanguage?.(lang==='hi'?'en':lang);else w.switchLanguage?.(lang==='hi'?'en':lang);return}
 el.innerHTML='<div class="subnav">'+bar+'</div>';f=document.createElement('iframe');f.dataset.route=route;f.title='Professional guide'
 f.onload=()=>{window.ready66=true;const w=f.contentWindow;if(frame71)n=frame71.n;if(multi&&n===10)n=1;if(multi)w.boot6?.(lang==='hi'?'en':lang,route,n,cfg);else{w.switchLanguage?.(lang==='hi'?'en':lang);let wire=window.wire66;w.goStage?.(n);if(proSave64)w.restore64?.(Number.isInteger(wire)?{...proSave64,wire}:proSave64);w.openLcdModal=()=>nav('lcd')}
 hookPro70(w,multi);w.document.querySelectorAll('a[href*="index.html"]').forEach(a=>a.onclick=e=>{e.preventDefault();nav(a.id==="toParallel"?"pro-parallel":"home")})}
 if(pro)f.srcdoc=frame74(new TextDecoder().decode(Uint8Array.from(atob(pro[+multi]),c=>c.charCodeAt(0))),multi);else f.src='pro'+(+multi)+'.html'
 el.append(f);return}
 if(!['lcd','app','kit','report','config','ct','battery','quick-single','quick-parallel','home'].includes(route))route='home';const fn=method?lesson:route.startsWith('quick-')?quick:({kit:prep63,report,config:prep63,ct:inspect,battery:inspect})[route]||home
 el.innerHTML=fn===home?home():'<div class="wrap work">'+fn()+'</div>'
 add63();let a=$('.rail .on');if(a)a.parentElement.scrollLeft+=a.getBoundingClientRect().left+a.offsetWidth/2-innerWidth/2
 if(route==='report')bindSign();if(method)preload63()
}
document.title='Senergy · Installation & commissioning | V7.4'
function file73(i,page=1){
 const [file,title,sub,total]=libraryItems73()[i]
 return `<button class="doc73 doc74" onclick="read74(${i},${page||1})"><em>${i===2?'SOP':'PDF'}</em><span><b>${title}</b><small>${sub} · ${page>1?'p. '+page:total+' pp.'}</small></span>›</button>`
}
function library73(){
 const d=panel63('<h2>'+docs71()+'</h2><input type="search" placeholder="'+W70('搜索资料','Search','بحث','Tìm kiếm','खोजें')+'" oninput="filterDocs73(this)"><div class="files73">'+[['SOP',2],[W70('完整资料','Full manuals','الأدلة','Tài liệu','मैनुअल'),0,1,3,4]].map(([name,...ids])=>'<details open class="group73"><summary>'+name+'</summary>'+ids.map(i=>file73(i)).join('')+'</details>').join('')+'</div><button onclick="nav(\'faults\')">'+L('faults')+' ›</button><details><summary>'+W70('附件图','Accessories')+'</summary><div class="parts73">'+Array.from({length:18},(_,i)=>books['part'+i]?B('<img alt="Part '+(i+1)+'" src="'+books['part'+i]+'">','zoom(books.part'+i+')'):'').join('')+'</div></details>')
 words70(d)
}
async function read74(i,page){
 const [file,title,sub,total]=libraryItems73()[i],dlg=document.createElement('dialog')
 dlg.className='pdf74'
 dlg.innerHTML='<header><button>‹ '+docs71()+'</button><strong>'+title+'</strong><button aria-label="Close">×</button></header><section></section><footer dir="ltr"><button>‹</button><input type="number" aria-label="Page" min="1" max="'+total+'"> / '+total+'<button>›</button><button>−</button><button>＋</button></footer>'
 document.body.append(dlg);dlg.showModal()
 let zoom=1,num=0,pdf,job,lib,task
 let [back,x,prev,next,minus,plus]=dlg.querySelectorAll('button'),box=dlg.querySelector('section'),input=dlg.querySelector('input')
 history.pushState({pdf74:true},'',location.href)
 function pop(){dlg.close()}
 window.addEventListener('popstate',pop,{once:true})
 dlg.onclose=()=>{window.removeEventListener('popstate',pop);job?.cancel();task?.destroy();dlg.remove();if(history.state?.pdf74)history.back()}
 back.onclick=x.onclick=()=>dlg.close()
 prev.onclick=()=>renderPage(page-1);next.onclick=()=>renderPage(page+1)
 input.onchange=()=>renderPage(+input.value);input.onkeydown=e=>{if(e.key==='Enter')input.blur()}
 minus.onclick=()=>{zoom=Math.max(1,zoom-.5);renderPage(page)}
 plus.onclick=()=>{zoom=Math.min(3,zoom+.5);renderPage(page)}
 async function renderPage(n){
 const id=++num;page=Math.max(1,Math.min(total,Math.round(n)||1))
 input.value=page;prev.disabled=page===1;next.disabled=page===total;minus.disabled=zoom===1;plus.disabled=zoom===3
 job?.cancel();box.textContent='…'
 try{
 if(!pdf){
 lib=await import('./pdf.min.mjs');if(id!==num||!dlg.open)return
 lib.GlobalWorkerOptions.workerSrc=new URL('./pdf.worker.min.mjs',location.href).href
 task??=lib.getDocument({url:'./docs/'+file,isEvalSupported:false});pdf=await task.promise
 }
 let p=await pdf.getPage(page);if(id!==num||!dlg.open)return
 let w=(box.clientWidth-10)*zoom,v=p.getViewport({scale:w*Math.min(2,devicePixelRatio)/p.getViewport({scale:1}).width})
 let canvas=document.createElement('canvas');canvas.width=v.width;canvas.height=v.height;canvas.style.width=w+'px';canvas.style.maxWidth='none'
 box.replaceChildren(canvas);box.scrollTo(0,0)
 job=p.render({canvasContext:canvas.getContext('2d'),viewport:v});await job.promise
 }catch(e){if(id!==num||!dlg.open)return;box.innerHTML='<iframe title="PDF" src="./docs/'+file+'#page='+page+'&toolbar=0"></iframe>'}
 }
 renderPage(page)
}
function frame74(html,multi){
 if(multi)html=html.replace(/if\(S\.guide&&n!==7&&n>unlocked\(\)\)n=unlocked\(\);/g,'').replace(/S\.guide&&/g,'false&&')
 return html.replace('</head>','<link rel="stylesheet" href="./style74.css?r=2"></head>')
}
function motion74(root,pro,initial,settings,redraw){
 const q=k=>root.querySelector(k),doc=root.ownerDocument
 const pv=q(pro?'[data-switch=pv]':'.dev.pv svg'),ac=q(pro?'[data-switch=ac]':'.dev.grid svg')
 let sun=pv?.querySelector('circle')
 if(sun&&!pv.querySelector('.sun74')){
 let g=doc.createElementNS('http://www.w3.org/2000/svg','g')
 let rays=sun.nextElementSibling
 if(pro&&rays?.getAttribute('d')?.includes('M24 93')){
 let [r,p]=rays.getAttribute('d').split('M24 93'),line=rays.cloneNode();line.setAttribute('d',r);rays.setAttribute('d','M24 93'+p);rays.before(line);rays=line
 }
 sun.before(g);g.append(sun);if(rays?.tagName==='path'&&rays.getAttribute('d').length<130)g.append(rays)
 g.classList.add('sun74');pv.style.overflow='visible'
 }
 ac?.classList.add('tower74')
 if(ac&&!ac.querySelector('.spark74')){
 const d=pro?'M846 48H794M779 48H727':'M102 19H8M95 37H15'
 ac.insertAdjacentHTML('beforeend','<path class="spark74" fill="none" pointer-events="none" stroke="#00bdff" stroke-linecap="round" stroke-width="4" d="'+d+'"/>')
 }
 const host=q('.host67')
 root.querySelector('.play74')?.remove()
 let bar=doc.createElement('div');bar.className='play74'
 bar.innerHTML='<button aria-pressed="false">☀ '+W70('昼夜演示','Day cycle','دورة اليوم','Ngày đêm','दिन रात')+'</button>'+(pro?'<button>ϟ '+W70('发电机供电演示','GEN demo','عرض المولد','Chạy GEN','GEN डेमो')+'</button>':'')
 host.after(bar)
 let day=bar.firstChild,start=0,active
 day.onclick=()=>{let s=settings();start=active===s?0:Date.now();active=start?s:null;if(start)s.pv=true;else delete s.day74;redraw()}
 if(pro)bar.lastChild.onclick=()=>{let s=settings();active=null;delete s.day74;Object.assign(s,{pv:false,gen:true,ac:false,backup:true});redraw()}
 return (d,s)=>{
 let run=active===s
 day.setAttribute('aria-pressed',run)
 const phase=((Date.now()-start)%60000)/60000
 if(run)s.day74=Math.max(0,Math.sin(phase*1.5*Math.PI))
 let star=pv?.querySelector('.sun74')
 if(star){
 star.style.animationPlayState=run||!d.pv?'paused':'running'
 star.style.opacity=s.pv&&(!run||s.day74>0)?'1':'0'
 if(run){star.style.animation='none';star.style.transform='translate('+((phase*1.5-.5)*58)+'px,'+(4-9*s.day74)+'px)'}
 else if(star.style.transform){star.style.animation='';star.style.transform=''}
 }
 if(ac){ac.classList.toggle('live74',!!d.ac);ac.classList.toggle('export74',d.ac<0);ac.classList.toggle('idle74',s.ac&&!d.ac)}
 if(pro){q('#seGenerator')?.classList.toggle('live74',!!d.gen);q('#seHouse')?.classList.toggle('lit74',!!d.home)}
 }
}
function stage74(w,multi,n){
 if(!multi)return
 let doc=w.document,area=doc.querySelector('.stage73>.stack')||doc.querySelector('#root main')
 if(!area)return
 doc.querySelectorAll('.signals74').forEach(x=>x.remove())
 if(n===9){
 let a=area.querySelector('.stageArt73')
 if(a){a.innerHTML='<div class="meter74"><img src="'+books.tool12+'" alt=""><div><b>PE · PV ± · BAT ±<br>GRID · BACKUP</b><div>'+['PV','BAT','GRID','Hz'].map((k,i)=>'<button onclick="parent.demo63('+i+')">▷ '+k+'</button>').join('')+'</div></div></div>'
 doc.querySelectorAll('button').forEach(b=>{if(/PV.*BAT.*GRID.*Hz/.test(b.textContent)&&!b.closest('.foot')){let box=b.parentElement;(box.childElementCount===1&&box.matches('.card,.box,.stack')?box:b).style.setProperty('display','none','important')}else if(area.contains(b)&&/^‹/.test(b.textContent.trim()))b.hidden=true})}
 }
 if(n===1){
 let bar=doc.createElement('div');bar.className='signals74'
 bar.innerHTML='<button onclick="parent.signals74(0)">▷ PARAL · SW1</button><button onclick="parent.signals74(1)">▷ '+(cfg.meter==='CT'?'CT':'RS485')+' · BMS</button>'
 let board=doc.querySelector('.board');if(board)board.after(bar);else area.prepend(bar)
 }
 if(n===0)for(let img of area.querySelectorAll('img')){for(let [old,k] of [[17,12],[18,14]])if(img.getAttribute('src')===books['tool'+old]){img.src=books['tool'+k];img.alt=T(toolList[k])}}
}
function signals74(idx){
 let d=panel63('<h2>'+wireLabel71()+'</h2><div class="sig74" dir="ltr"></div>')
 let names=['PARAL',cfg.meter==='CT'?'CT':'RS485','BMS'],j=0
 function paint(){
 let k=names[idx],par=!idx,ct=k==='CT',n=+cfg.n
 let inv=(x,y,name,on)=>`<g transform="translate(${x} ${y})"><rect width="158" height="90" rx="10" fill="#1e3c59" stroke="#68839c"/><text x="79" y="21">INV ${name}</text>${['PARAL1','PARAL2'].map((s,i)=>`<text x="${42+i*74}" y="43" font-size="12">${s}</text><rect x="${22+i*74}" y="51" width="40" height="30" rx="4" fill="#071c2d" stroke="#7794ab"/><path d="M${27+i*74} 57h31" stroke="#fac56c" stroke-width="8" stroke-dasharray="2 2"/>`).join('')}<text x="79" y="117" fill="${on?'#50edd4':'#c1cedc'}">SW1 · ${on?'ON':'OFF'}</text></g>`
 let p=par?inv(16,14,j+2,j+2===n)+inv(246,14,j+1,j===0)+'<path d="M132 95V160Q132 189 162 189H258Q288 189 288 160V95" stroke="#4fd5ef" stroke-width="9" fill="none" class="cable74"/>'+[132,288].map(x=>'<g class="end74"><rect x="'+(x-15)+'" y="73" width="30" height="36" rx="4" fill="#a5e6f8"/><path d="M'+(x-12)+' 81h25" stroke="#ebaf40" stroke-width="11" stroke-dasharray="2 2"/></g>').join(''):plug72(k)
 let wrap=d.querySelector('.sig74')
 wrap.innerHTML='<nav>'+names.map((s,i)=>'<button aria-pressed="'+(idx===i)+'">'+s+'</button>').join('')+'</nav><svg viewBox="0 0 420 242" fill="white" font-weight="600" text-anchor="middle">'+p+'</svg><strong>'+(par?'INV '+(j+2)+' · PARAL2 ↔ PARAL1 · INV '+(j+1):ct?'CT → CT':k==='BMS'?'BAT · BMS ↔ BMS':'Meter ↔ RS485')+'</strong><nav><button>↻</button><button>Ⅱ</button>'+(par&&n>2?'<button>‹</button><b>'+(j+1)+' / '+(n-1)+'</b><button>›</button>':'')+'<button>▤ SOP</button></nav>'
 let b=wrap.querySelectorAll('button')
 names.forEach((_,i)=>b[i].onclick=()=>{idx=i;paint()})
 b[3].onclick=paint;b[4].onclick=()=>{let svg=wrap.querySelector('svg'),paused=svg.animationsPaused();svg[paused?'unpauseAnimations':'pauseAnimations']();svg.getAnimations({subtree:true}).forEach(x=>paused?x.play():x.pause());b[4].textContent=paused?'Ⅱ':'▷'}
 if(par&&n>2){b[5].disabled=!j;b[7].disabled=j===n-2;b[5].onclick=()=>{j--;paint()};b[7].onclick=()=>{j++;paint()}}
 b[b.length-1].onclick=()=>read74(2,2)
 }
 paint()
}

window.onhashchange=enter;enter()
