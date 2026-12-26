// সার্ভার থেকে খুললে (boot তথ্য থাকলে) আসল অ্যাকাউন্ট ও ডেটাবেস; শুধু ফাইল খুললে LIVE থাকে null, নমুনা চলে।
const LIVE=(()=>{
const el=document.getElementById('boot');if(!el)return null;
const B=JSON.parse(el.textContent),root=document.documentElement,P={frame:'/c/',creator:'/u/',stats:'/stats/',report:'/report/',edit:'/edit/'};
root.dataset.live='1';
addText(`draft|Draft prices, to be confirmed before launch.|দামগুলো খসড়া, চালুর আগে চূড়ান্ত হবে।
wait|Square PNG, up to 5 MB each, transparent where the photo goes.|প্রতিটি বর্গাকার PNG, ৫ MB পর্যন্ত, ছবির জায়গা স্বচ্ছ।
plan1|The free plan allows one frame per campaign. The Organiser plan allows eight.|ফ্রি প্ল্যানে প্রতি ক্যাম্পেইনে একটি ফ্রেম দেওয়া যায়। আয়োজক প্ল্যানে আটটি।
ePlan|This needs the Organiser plan. You can get it on the plan page.|এর জন্য আয়োজক প্ল্যান লাগবে। প্ল্যান পেজ থেকে নিতে পারবেন।
eCode|That code is not right.|কোডটি ঠিক নয়।
shortcode|The code needs at least 4 characters.|কোড অন্তত ৪ অক্ষরের হতে হবে।
avBig|Choose a picture under 8 MB.|৮ MB-এর ছোট ছবি দিন।
badlogo|We could not read that picture. Try a PNG or JPG.|ছবিটি পড়া গেল না। PNG বা JPG দিন।
teamfull|A team can have up to 10 members.|একটি দলে ১০ জন পর্যন্ত থাকতে পারেন।
mailCh|Follow the links we email you to finish the change.|বদল শেষ করতে ইমেইলে পাঠানো লিংকগুলো খুলুন।
plSent|Request sent. We will check it soon.|অনুরোধ পাঠানো হয়েছে। আমরা শিগগিরই দেখব।
adO|Plan requests|প্ল্যানের অনুরোধ
adPaid|Paid|টাকা পেয়েছি
adCanc|Cancelled|বাতিল
adGot|Payment received|টাকা পেয়েছি
adNot|Reject|বাতিল করুন
adMonth|Give Organiser for a month|এক মাসের আয়োজক প্ল্যান দিন
plPend|Being checked|যাচাই চলছে
plOk|Plan started|প্ল্যান চালু হয়েছে
adInst|Give Institution plan|প্রতিষ্ঠান প্ল্যান দিন
adFree|Move to free plan|ফ্রি প্ল্যানে নিন
local|You can edit, pause or delete it at any time.|যেকোনো সময় এডিট করতে, বন্ধ রাখতে বা মুছতে পারবেন।
open|Publish campaign|ক্যাম্পেইন প্রকাশ করুন
crsJP|Publish a campaign and your public profile appears here.|ক্যাম্পেইন প্রকাশ করলেই এখানে আপনার পাবলিক প্রোফাইল দেখা যাবে।
a2|No. You only need one to publish your own campaign.|না। শুধু নিজের ক্যাম্পেইন প্রকাশ করতে লাগে।
a4|Yes. Every campaign people publish has a report link, and our team reviews each report.|হ্যাঁ। মানুষের প্রকাশ করা প্রতিটি ক্যাম্পেইনে অভিযোগের লিংক আছে, আর আমাদের দল প্রতিটি অভিযোগ দেখে।
hq5|How do I publish my own campaign?|নিজের ক্যাম্পেইন কীভাবে প্রকাশ করব?
ha5|Sign up, add your frame on the create page and publish. You get a link that stays the same.|সাইন আপ করুন, তৈরির পেজে ফ্রেম দিন, তারপর প্রকাশ করুন। একটি স্থায়ী লিংক পাবেন।
about9|You can add photos, open an account and publish campaigns today.|এখনই ছবি বসানো, অ্যাকাউন্ট খোলা ও ক্যাম্পেইন প্রকাশ করা যায়।
privacy4|The site remembers your language and light or night mode in your browser. When you log in, it also keeps a cookie so you stay logged in, and another for each private campaign you open.|সাইট আপনার ব্রাউজারে ভাষা ও লাইট বা নাইট মোড মনে রাখে। লগ ইন করলে সেটি ধরে রাখতে একটি কুকি রাখে, আর প্রতিটি প্রাইভেট ক্যাম্পেইন খুললে আরেকটি।
privacy6|We keep your name, your email, your profile picture if you add one, and the frames and campaign details you publish. Your password is stored only in scrambled form. For each log in we also keep the internet address and browser name, to protect your account. If you ask for a paid plan, we keep the transaction number you give us. If you invite team members, we keep their emails. If you delete your account, we keep only the amounts and dates of past payments, with nothing that shows they were yours.|আমরা রাখি আপনার নাম, ইমেইল, দিয়ে থাকলে প্রোফাইল ছবি, আর আপনার প্রকাশ করা ফ্রেম ও ক্যাম্পেইনের তথ্য। পাসওয়ার্ড থাকে শুধু এমন রূপে, যা পড়া যায় না। অ্যাকাউন্টের নিরাপত্তার জন্য প্রতিবার লগ ইনের ইন্টারনেট ঠিকানা ও ব্রাউজারের নামও রাখা হয়। পেইড প্ল্যান চাইলে আপনার দেওয়া লেনদেন নম্বর রাখি, আর দলে কাউকে আমন্ত্রণ জানালে তাঁর ইমেইল। অ্যাকাউন্ট মুছলে আগের পেমেন্টের শুধু পরিমাণ ও তারিখ থাকে, সেটা যে আপনার ছিল তা থাকে না।
privacy8|Organisers see how many people visited a campaign and how many photos were made. They also see totals for where visits came from, such as Facebook, the type of device, the time of day, and how many people chose a photo or shared the link. These are totals only, never who you are or what your photo looks like.|আয়োজক দেখতে পান কতজন ক্যাম্পেইনে এলেন আর কতটি ছবি তৈরি হলো। ভিজিট কোথা থেকে এল (যেমন Facebook), কোন ধরনের যন্ত্রে, দিনের কোন সময়ে, আর কতজন ছবি বেছেছেন বা লিংক শেয়ার করেছেন, সেগুলোও দেখেন। সবই মোট সংখ্যা, আপনি কে বা আপনার ছবি কেমন তা নয়।
eLogin|The email or password is not right.|ইমেইল বা পাসওয়ার্ড ঠিক নয়।
eTaken|That email already has an account. Log in instead.|এই ইমেইলে আগেই অ্যাকাউন্ট আছে। লগ ইন করুন।
eSusp|This account is suspended. Write to us through the contact page.|অ্যাকাউন্টটি স্থগিত আছে। যোগাযোগের পেজ থেকে লিখুন।
eSlow|Too many tries. Wait a while and try again.|অনেকবার চেষ্টা হয়েছে। একটু পরে আবার করুন।
eNet|The site could not be reached. Check your connection and try again.|সাইটে পৌঁছানো গেল না। ইন্টারনেট দেখে আবার চেষ্টা করুন।
eGen|Something went wrong. Please try again.|কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।
eFields|Check the fields and try again.|ঘরগুলো দেখে আবার চেষ্টা করুন।
eMissing|That is no longer available.|এটি আর নেই।
eVerify|Confirm your email first. The link is in your inbox.|আগে ইমেইল নিশ্চিত করুন। লিংকটি আপনার ইনবক্সে আছে।
eToken|This link has expired. Ask for a new one.|এই লিংকের মেয়াদ শেষ। নতুন লিংক চান।
ePass|The current password is not right.|বর্তমান পাসওয়ার্ড ঠিক নয়।
eFresh|Log out, log in again, then delete the account.|লগ আউট করে আবার লগ ইন করুন, তারপর অ্যাকাউন্ট মুছুন।
eMail|Email is not set up yet, so we cannot send a link.|ইমেইল পাঠানোর ব্যবস্থা এখনো চালু হয়নি, তাই লিংক পাঠানো যাচ্ছে না।
needLogin|Log in to publish. Your frame is kept here.|প্রকাশ করতে লগ ইন করুন। ফ্রেমটি এখানেই থাকবে।
sent|Sent. Thank you.|পাঠানো হয়েছে। ধন্যবাদ।
savedS|Saved.|সেভ হয়েছে।
linkSent|If that email has an account, a link is on its way.|এই ইমেইলে অ্যাকাউন্ট থাকলে লিংক পৌঁছে যাবে।
passDone|Password changed. You can log in with it now.|পাসওয়ার্ড বদলেছে। এখন এটি দিয়ে লগ ইন করতে পারবেন।
pubDone|Published. Copy the link and share it.|প্রকাশ হয়েছে। লিংক কপি করে শেয়ার করুন।
copy|Copy link|লিংক কপি করুন
share|Share|শেয়ার করুন
copied|Link copied.|লিংক কপি হয়েছে।
npC|Current password|বর্তমান পাসওয়ার্ড
delPass|Your password|আপনার পাসওয়ার্ড
delAsk|Delete this campaign for good? Its link will stop working.|ক্যাম্পেইনটি একেবারে মুছবেন? লিংকটি আর কাজ করবে না।
delMe|Delete your account and all your campaigns for good?|আপনার অ্যাকাউন্ট ও সব ক্যাম্পেইন একেবারে মুছবেন?
del|Delete|মুছুন
verNote|Confirm your email to publish campaigns.|ক্যাম্পেইন প্রকাশ করতে ইমেইল নিশ্চিত করুন।
verSend|Send the link again|আবার লিংক পাঠান
daNone|You have no campaigns yet.|এখনো কোনো ক্যাম্পেইন নেই।
crsNone|No one has published yet. Yours could be the first.|এখনো কেউ প্রকাশ করেননি। আপনারটিই প্রথম হতে পারে।
adNone|Nothing here yet.|এখানে এখনো কিছু নেই।
adM|Messages|বার্তা
adNew|New|নতুন
adDone|Done|হয়ে গেছে
adMark|Mark done|হয়ে গেছে ধরুন`);
const known=new Map,byId=id=>known.get(id),blank=document.createElement('canvas');blank.width=blank.height=1;
const pic=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=u});
// সার্ভারের ক্যাম্পেইন; ছবি লাগলে তবেই নামে
const make=r=>{let f=known.get(r.id);if(!f){f={src:true,got:{},wait:{},fr:[],get img(){const n=this.fr[this.v||0];return this.got['big'+n]||this.got['small'+n]||blank},has(k,i){return this.got[k+this.fr[i]]},need(k,i){const n=this.fr[i],w=k+n;return this.wait[w]??=pic(k=='big'?`/f/${this.id}/${n}.png`:`/s/${this.id}/${n}.webp`).then(m=>this.got[w]=m,e=>{delete this.wait[w];throw e})}};known.set(r.id,f)}return Object.assign(f,{locked:false},r)};
const list=f=>{if(!F.includes(f))F.push(f);return f},unlist=f=>{const i=F.indexOf(f);if(i>=0)F.splice(i,1)};
const call=async(path,method='GET',body)=>{let r;try{r=await fetch(path,{method,...(body instanceof FormData?{body}:body!==undefined&&{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})})}catch{throw{code:'net'}}const j=await r.json().catch(()=>null);if(!r.ok)throw{code:r.status==429?'slow':j?.error||j?.code||'server',status:r.status};return j};
const st=new Map;
const ERR={net:'eNet',slow:'eSlow',login:'needLogin',verify:'eVerify',fields:'eFields',missing:'eMissing',plan:'ePlan',code:'eCode',INVALID_EMAIL_OR_PASSWORD:'eLogin',USER_ALREADY_EXISTS:'eTaken',USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL:'eTaken',SUSPENDED:'eSusp',PASSWORD_TOO_SHORT:'npShort',INVALID_TOKEN:'eToken',TOKEN_EXPIRED:'eToken',INVALID_PASSWORD:'ePass',SESSION_NOT_FRESH:'eFresh',SESSION_EXPIRED:'eFresh',USER_ALREADY_HAS_PASSWORD:'eFields',INVALID_EMAIL:'eFields',VALIDATION_ERROR:'eFields',BAD_NAME:'eFields',BAD_BIO:'eFields'};
const err=e=>ERR[e?.code]||(['need','type','big','square','solid','badpng','many','shortcode','badlogo','teamfull'].includes(e?.code)?e.code:(console.error(e),'eGen'));
const url=k=>{const m=k.match(/^(frame|creator|stats|report|edit)-(.+)$/);return m?P[m[1]]+encodeURIComponent(m[2]):k=='home'||!k?'/':'/'+k};
const key=()=>{let p;try{p=decodeURIComponent(location.pathname)}catch{return'notfound'}p=p.replace(/\/+$/,'');if(!p)return'home';for(const k in P)if(p.startsWith(P[k]))return k+'-'+p.slice(P[k].length);return/^\/[a-z]+$/.test(p)&&p!='/frame'&&p!='/creator'&&p!='/locked'&&p!='/edit'?p.slice(1):'notfound'};
const PN={starter:'pl1',organiser:'pl2',institution:'pl3'},VN={link:'visL',private:'visC'};
const stat=n=>call(`/api/stats?id=${encodeURIComponent(L.sid)}&days=${n}`);
// কোথা থেকে এলেন: শুধু ধরনটা পাঠানো হয়, ঠিকানা নয়
const first=location.pathname,UA=navigator.userAgent,src=()=>{if(location.pathname!=first)return'site';let h='';try{h=new URL(document.referrer).hostname}catch{}const q=new URLSearchParams(location.search);if(/MessengerForiOS|FB_IAB\/Orca|Orca-Android/.test(UA)||/(^|\.)messenger\.com$/.test(h))return'messenger';if(/Instagram/.test(UA)||/(^|\.)instagram\.com$/.test(h))return'instagram';if(/FBAN|FBAV/.test(UA)||/(^|\.)(facebook\.com|fb\.com)$/.test(h)||q.has('fbclid'))return'facebook';if(/WhatsApp/.test(UA)||/(^|\.)whatsapp\.com$/.test(h))return'whatsapp';if(/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|yahoo\.com)$/.test(h))return'search';return!h?'direct':h==location.hostname?'site':'other'},dev=()=>/iPad|Tablet/.test(UA)||/Android/.test(UA)&&!/Mobile/.test(UA)?'tablet':/Mobi|Android|iPhone/.test(UA)?'phone':'computer';
const L={user:null,stats:null,sid:'',days:30,aq:'',sessions:[],
 async setDays(n,done){L.days=n;try{L.stats=await stat(n);done()}catch(e){L.say(err(e))}},async find(v,done){L.aq=v.trim();try{await L.load('admin');done()}catch(e){L.say(err(e))}},PN,next:null,edit:null,
 // নতুন ক্যাম্পেইনে নিজের প্ল্যান, দলের হলে প্রতিষ্ঠানের
 max:ed=>{const u=L.user,o=ed?L.edit?.oid:document.getElementById('ca').value;return!u?8:o&&o!=u.id?8:u.max},mine:[],creators:[],prof:null,desk:null,google:B.google,mail:B.mail,byId,url,key,err,
 who:()=>[...new Map(F.filter(f=>f.src).map(f=>[f.oid,{id:f.oid,name:f.oname}])).values()],
 setUser(u){L.user=u;u?root.dataset.in='1':delete root.dataset.in;u?.admin?root.dataset.admin='1':delete root.dataset.admin},
 boot(){L.setUser(B.user);B.list.forEach(r=>list(make(r)));st.set('|all',{n:1,more:B.list.length==60})},
 // পেজ দেখানোর আগে যা লাগে; ফেরত দেয় অন্য কোনো পেজে যেতে হলে তার চাবি
 async load(k){const[v,...x]=k.split('-'),id=x.join('-');
  L.edit=null;if(['dashboard','stats','settings','plan','edit'].includes(v)&&!L.user){L.next=k;return'login'}
  if(['dashboard','settings','plan'].includes(v)||k=='create'&&L.user){L.setUser(await call('/api/me'));if(!L.user&&v!='create'){L.next=k;return'login'}}
  if(v=='edit')try{const r=await call('/api/campaigns/'+encodeURIComponent(id));if(!('code'in r))return'notfound';L.edit=make(r)}catch(e){if(e.code!='missing')throw e;return'notfound'}
  if(v=='admin'&&!L.user?.admin)return'notfound';if((k=='login'||k=='signup')&&L.user)return'dashboard';
  if(v=='frame'&&!F.some(f=>f.id==id)){known.delete(id);try{make(await call('/api/campaigns/'+encodeURIComponent(id)))}catch(e){if(e.code!='missing')throw e}}
  if(v=='report'&&id&&!known.has(id))try{list(make(await call('/api/campaigns/'+encodeURIComponent(id))))}catch(e){if(e.code!='missing')throw e}
  if(k=='creators')(L.creators=await call('/api/creators')).forEach(c=>{c.fs=[c.fc];known.has(c.fc)||make({id:c.fc,fr:[c.ff]})});
  if(v=='creator'){L.prof=null;try{const p=await call('/api/creators/'+encodeURIComponent(id));p.fs=p.list.map(r=>list(make(r)).id);L.prof=p}catch(e){if(e.code!='missing')throw e}}
  if(v=='dashboard'||v=='stats'){L.mine=(await call('/api/mine')).map(make);L.stats=null;if(!id||L.mine.some(f=>f.id==id)){L.sid=id;L.stats=await stat(v=='stats'?L.days:30)}}
  if(v=='settings')try{const[a,s]=await Promise.all([call('/api/auth/list-sessions'),call('/api/auth/get-session')]);L.sessions=a.map(x=>({at:x.updatedAt,ua:x.userAgent||'',me:x.id==s?.session.id}))}catch{L.sessions=[]}
  if(v=='admin'){L.desk=await call('/api/admin?q='+encodeURIComponent(L.aq));L.desk.campaigns.forEach(make);L.desk.reports.forEach(r=>known.has(r.cid)||make({id:r.cid,fr:r.fr}))}
 },
 search:(()=>{let last='|all',tm=0;const get=async(q,c,done)=>{const k=q+'|'+c,n=st.get(k)?.n||0,r=await call(`/api/campaigns?q=${encodeURIComponent(q)}&c=${c}&page=${n}`);r.forEach(x=>list(make(x)));st.set(k,{n:n+1,more:r.length==60});if(last==k)done()};
  return(q,c,done)=>{const k=q+'|'+c;last=k;clearTimeout(tm);if(L.mb){L.mb.hidden=!st.get(k)?.more;L.mb.onclick=async()=>{L.mb.disabled=true;try{await get(q,c,done)}catch(e){L.say(err(e))}L.mb.disabled=false}}if(!st.has(k))tm=setTimeout(()=>get(q,c,done).catch(()=>{}),250)}})(),
 count(f,k,frame){if(!f?.src)return;let first=true;try{const s=k[0]+k[1]+f.id;first=!sessionStorage[s];sessionStorage[s]=1}catch{}if(!first&&k!='save')return;call('/api/count/'+f.id,'POST',{k,...(k=='visit'&&{src:src(),dev:dev()}),...(k=='save'&&{frame,first})}).catch(()=>{})},
 wire({$,all,t,num,put,esc,go,show,paint,getEd,getOwn,clearOwn}){
  const q=s=>document.querySelector(s),toast=document.createElement('div');toast.id='toast';toast.setAttribute('role','status');toast.hidden=true;document.body.append(toast);
  let tm=0;const say=k=>{put(toast,k);toast.hidden=false;clearTimeout(tm);tm=setTimeout(()=>toast.hidden=true,6000)};L.say=say;
  const st=f=>f.querySelector('[role=status]'),busy=async(f,fn)=>{const b=[...f.querySelectorAll('button')];if(b.some(x=>x.disabled))return;b.forEach(x=>x.disabled=true);try{await fn()}catch(e){put(st(f),err(e))}finally{b.forEach(x=>x.disabled=false)}};
  const on=(f,fn)=>f.onsubmit=e=>{e.preventDefault();busy(f,fn)};
  const entered=async()=>{L.setUser(await call('/api/me'));all('[data-auth] input').forEach(i=>i.value='');const n=L.next;L.next=null;go(getOwn()?(getEd()?'edit-'+getEd():'create'):n||'dashboard')};
  // লগ ইন, সাইন আপ
  const li=q('[data-v=login] form'),su=q('[data-v=signup] form');[li,su].forEach(f=>{const s=st(f);delete s.dataset.t;s.textContent='';const g=f.querySelector('[data-nope]');g.hidden=f.querySelector('.or').hidden=!L.google;g.onclick=()=>busy(f,async()=>{location.href=(await call('/api/auth/sign-in/social','POST',{provider:'google',callbackURL:'/dashboard',errorCallbackURL:'/login'})).url})});
  for(const[id,a]of Object.entries({'login-email':'username','login-pass':'current-password','signup-name':'name','signup-email':'email','signup-pass':'new-password','fo-mail':'email','np-a':'new-password','np-b':'new-password','co-mail':'email','co-name':'name','re-mail':'email'}))$(id).autocomplete=a;$('signup-pass').minLength=8;$('signup-name').maxLength=80;
  on(li,async()=>{await call('/api/auth/sign-in/email','POST',{email:$('login-email').value.trim(),password:$('login-pass').value});await entered()});
  on(su,async()=>{await call('/api/auth/sign-up/email','POST',{name:$('signup-name').value.trim(),email:$('signup-email').value.trim(),password:$('signup-pass').value});await entered()});
  all('[data-logout]').forEach(b=>b.onclick=async()=>{try{await call('/api/auth/sign-out','POST',{});location.href='/'}catch(e){say(err(e))}});
  // পাসওয়ার্ড
  const fo=q('[data-v=forgot] form'),np=$('npf');on(fo,async()=>{if(!L.mail)return put(st(fo),'eMail');await call('/api/auth/request-password-reset','POST',{email:$('fo-mail').value.trim()});put(st(fo),'linkSent')});
  const cur=document.createElement('label');cur.className='f';cur.innerHTML='<span data-t="npC"></span><input type="password" id="np-c" autocomplete="current-password">';$('np-a').closest('label').before(cur);delete st(np).dataset.t;st(np).textContent='';
  const token=()=>new URLSearchParams(location.search).get('token');
  on(np,async()=>{const a=$('np-a'),b=$('np-b'),s=st(np);if(a.value.length<8){put(s,'npShort');return a.focus()}if(a.value!=b.value){put(s,'npDiff');return b.focus()}
   if(token())await call('/api/auth/reset-password','POST',{token:token(),newPassword:a.value});else if(L.user)await call('/api/auth/change-password','POST',{currentPassword:$('np-c').value,newPassword:a.value,revokeOtherSessions:true});else return put(s,'eToken');
   np.reset();if(token())go('login'),say('passDone');else go('settings'),say('savedS')});
  // যোগাযোগ ও অভিযোগ
  const co=q('[data-v=contact] form'),re=q('[data-v=report] form');
  on(co,async()=>{await call('/api/messages','POST',{topic:$('co-topic').value,name:$('co-name').value,email:$('co-mail').value,body:$('co-msg').value});$('co-msg').value='';put(st(co),'sent')});
  $('rf').required=true;on(re,async()=>{await call('/api/reports','POST',{campaign:$('rf').value,reason:re.elements.why.value,detail:$('re-more').value,email:$('re-mail').value});$('re-more').value='';re.elements.why.forEach(r=>r.checked=false);put(st(re),'sent')});
  // সেটিংস
  const[pf,ef,nf,df]=['sf-pro','sf-mail','sf-note','sf-del'].map($);$('se-bio').maxLength=300;const[n1,n2]=nf.querySelectorAll('input');$('se-name').required=true;
  on(pf,async()=>{await call('/api/auth/update-user','POST',{name:$('se-name').value,bio:$('se-bio').value});L.setUser(await call('/api/me'));put(st(pf),'savedS')});
  if(L.mail)on(ef,async()=>{const m=$('se-mail').value.trim();if(m.toLowerCase()==L.user.email)return;await call('/api/auth/change-email','POST',{newEmail:m,callbackURL:'/settings'});put(st(ef),'mailCh')});else{$('se-mail').readOnly=true;ef.querySelector('button').remove();ef.onsubmit=e=>e.preventDefault()}
  on(nf,async()=>{await call('/api/prefs','POST',{mm:n1.checked,mr:n2.checked});put(st(nf),'savedS')});nf.hidden=!L.mail;
  const again=async()=>{L.setUser(await call('/api/me'));account()},brf=$('brf'),tmf=$('tmf'),plf=$('plf');
  const mem=(name,sub,...b)=>`<div><span><b>${esc(name)}</b><small>${t(sub)}</small></span><span class="acts">${b.map(([k,act,id])=>`<button type="button" data-tm="${act}:${esc(id)}" aria-label="${esc(t(k)+': '+name)}">${t(k)}</button>`).join('')}</span></div>`;
  const day=d=>new Date(d).toLocaleDateString(LANGS[root.lang]?.locale,{day:'numeric',month:'long',year:'numeric'});
  const gear=u=>[/Edg/.test(u)?'Edge':/OPR/.test(u)?'Opera':/Firefox|FxiOS/.test(u)?'Firefox':/Chrome|CriOS/.test(u)?'Chrome':/Safari/.test(u)?'Safari':'',/Android/.test(u)?'Android':/iPhone|iPad/.test(u)?'iOS':/Windows/.test(u)?'Windows':/Mac OS/.test(u)?'macOS':/Linux/.test(u)?'Linux':''].filter(Boolean).join(', ')||'?';
  // প্ল্যান, ব্র্যান্ড ও দলের অংশ ব্যবহারকারীর তথ্য দিয়ে সাজায়
  const account=()=>{const u=L.user;if(!u)return;$('se-av').innerHTML=u.av?`<img src="/a/${esc(u.id)}?${u.av}" alt="">`:esc([...u.name][0]);$('se-ax').hidden=!u.av;const inst=u.plan=='institution';put($('sepl'),PN[u.plan]);brf.hidden=!inst;tmf.hidden=!inst&&!u.team.length;$('tmo').hidden=!u.teams.length&&!u.invites.length;
   $('br-c').value=u.brand?.colour||'#0f5257';$('br-i').hidden=$('br-w').hidden=!u.brand?.logo;if(u.brand?.logo)$('br-i').src=`/logo/${u.id}?${Date.now()}`;$('br-x').checked=false;$('br-l').value='';
   $('tml').innerHTML=u.team.map(m=>mem(m.email,m.joined?'tmIn':'tmWait',['remove','remove',m.id])).join('');$('tmi').innerHTML=u.invites.map(m=>mem(m.name,'tmInv',['tmYes','accept',m.id],['tmNo','remove',m.id])).join('')+u.teams.map(m=>mem(m.name,'tmIn',['tmLeave','leave',m.id])).join('');
   $('pl-n').textContent=t(PN[u.plan]);$('pl-u').textContent=u.until?t('plUntil')+': '+day(u.until):'';plf.hidden=inst;$('pl-h').textContent=t(u.plan=='organiser'?'plMore':'plBuy');
   for(const c of['m','y'])q(`[data-amt=${c}]`).textContent=`৳${num(B.prices[c])} ${t(c=='y'?'pery':'perm')}`;$('pl-r').closest('label').hidden=!B.payNote;$('pl-p').textContent=B.payNote?t('plHow')+' '+B.payNote:t('plNoPay');
   $('pl-w').hidden=$('pl-x').hidden=!u.order;if(u.order){plf.elements.cyc.value=u.order.cycle;$('pl-r').value=u.order.ref}
   $('po').innerHTML=u.orders.length?`<h2>${t('plHist')}</h2>`+u.orders.map(o=>`<div class="hist"><span>${day(o.at)}</span><span>৳${num(o.amount)}, ${t(o.cycle=='y'?'pery':'perm')}</span><b>${t({pending:'plPend',paid:'plOk',cancelled:'adCanc'}[o.state])}</b></div>`).join(''):'';
   $('sdv').innerHTML=L.sessions.map(s=>`<div><span><b>${esc(gear(s.ua))}</b><small>${s.me?t('seThis'):t('seLast')+': '+day(s.at)}</small></span></div>`).join('');$('sdx').hidden=L.sessions.length<2;
   $('caw').hidden=!u.teams.length;const was=$('ca').value;$('ca').innerHTML=[u,...u.teams].map(o=>`<option value="${esc(o.id)}">${esc(o.name)}</option>`).join('');if(was)$('ca').value=was;if(!$('ca').value)$('ca').value=u.id};
  $('sdx').onclick=async()=>{try{await call('/api/auth/revoke-other-sessions','POST',{});L.sessions=L.sessions.filter(s=>s.me);account();say('savedS')}catch(e){say(err(e))}};
  $('se-ai').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>8*1048576)return put(st(pf),'avBig');busy(pf,async()=>{const d=new FormData;d.set('img',f);await call('/api/avatar','POST',d);await again();put(st(pf),'savedS')})};
  $('se-ax').onclick=()=>busy(pf,async()=>{await call('/api/avatar','DELETE');await again();put(st(pf),'savedS')});
  on(brf,async()=>{const d=new FormData,f=$('br-l').files[0];d.set('colour',$('br-c').value);if(f)d.set('logo',f);if($('br-x').checked)d.set('drop','1');await call('/api/brand','POST',d);await again();put(st(brf),'savedS')});
  on(tmf,async()=>{await call('/api/team','POST',{act:'add',email:$('tm-e').value.trim()});$('tm-e').value='';await again()});
  $('tml').onclick=$('tmi').onclick=async e=>{const k=e.target.closest('[data-tm]')?.dataset.tm;if(!k)return;const i=k.indexOf(':');try{await call('/api/team','POST',{act:k.slice(0,i),id:k.slice(i+1)});await again()}catch(x){say(err(x))}};
  on(plf,async()=>{await call('/api/orders','POST',{cycle:plf.elements.cyc.value,ref:$('pl-r').value.trim()});await again();put(st(plf),'plSent')});
  $('pl-x').onclick=()=>busy(plf,async()=>{await call('/api/orders','DELETE');$('pl-r').value='';await again()});
  on($('lkf'),async()=>{await call('/api/open/'+encodeURIComponent(key().slice(6)),'POST',{code:$('lk').value.trim()});$('lk').value='';show()});
  L.sub=f=>(VN[f.vis]?'<br>'+t(VN[f.vis])+(f.code&&f.vis=='private'?': '+esc(f.code):''):'')+(f.oid!=L.user.id?'<br>'+esc(f.oname):'');
  // প্রতিষ্ঠানের রং ও লোগো; লেখার রং উজ্জ্বলতা দেখে সাদা বা কালো
  L.brand=(el,b,id,ava)=>{el.classList.toggle('brand',!!b);if(b){const[r,g,l]=[1,3,5].map(i=>{const x=parseInt(b.colour.slice(i,i+2),16)/255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4});el.style.setProperty('--brand',b.colour);el.style.setProperty('--brandon',.2126*r+.7152*g+.0722*l>.179?'#111':'#fff')}
   let i=el.querySelector('.blogo');if(!b?.logo)return i?.remove();if(!i){i=new Image;i.className='blogo';ava?ava.parentNode.before(i):$('tb').before(i)}i.alt='';i.src='/logo/'+encodeURIComponent(id)};
  const mb=document.createElement('button');mb.type='button';mb.dataset.t='moreC';mb.className='moreb';mb.hidden=true;$('list').after(mb);L.mb=mb;

  const dp=document.createElement('label');dp.className='f';dp.innerHTML='<span data-t="delPass"></span><input type="password" id="se-del" autocomplete="current-password">';df.querySelector('button').before(dp);
  on(df,async()=>{if(!confirm(t('delMe')))return;const p=$('se-del').value;await call('/api/auth/delete-user','POST',p?{password:p}:{});location.href='/'});
  // ড্যাশবোর্ড
  const ver=document.createElement('p');ver.className='note live';ver.id='ver';ver.innerHTML='<span data-t="verNote"></span> <button type="button" class="lnk" data-t="verSend"></button>';$('dn').before(ver);
  ver.querySelector('button').onclick=async()=>{try{await call('/api/auth/send-verification-email','POST',{email:L.user.email,callbackURL:'/dashboard'});say('sent')}catch(e){say(err(e))}};
  L.dash=async(k,redraw)=>{const id=k.slice(1),f=byId(id);try{if(k[0]=='d'){if(!confirm(t('delAsk')))return;await call('/api/campaigns/'+id,'DELETE');L.mine=L.mine.filter(x=>x!=f);unlist(f);known.delete(id)}else{await call('/api/campaigns/'+id,'PATCH',{paused:!f.paused});f.paused=!f.paused;f.paused||f.hidden||f.vis!='public'?unlist(f):list(f)}redraw()}catch(e){say(err(e))}};
  L.act=async(k,redraw)=>{const[act,id]=[k.slice(0,k.indexOf(':')),k.slice(k.indexOf(':')+1)];try{await call('/api/admin','POST',{act,id});await L.load('admin');for(const f of[...F])if(f.src&&L.desk.campaigns.find(c=>c.id==f.id)?.hidden)unlist(f);redraw()}catch(e){say(err(e))}};
  // প্রকাশ
  const cf=$('cf');cf.onsubmit=e=>{e.preventDefault();const own=getOwn();if(!own)return put($('fmsg'),'need');if(!L.user){go('login');return say('needLogin')}
   busyMsg(cf,$('fmsg'),async()=>{const id=getEd(),as=$('ca').value,d=new FormData;d.set('title',$('ct').value);d.set('desc',$('cd').value);d.set('cat',$('cc').value);d.set('vis',$('cv2').value);d.set('code',$('ck').value.trim());if(id)d.set('keep',JSON.stringify(own.map(o=>o.id??null)));for(const o of own)if(!o.id)d.append('frame',await new Promise(r=>o.c.toBlob(r,'image/png')),'frame.png');const f=make(await call(id?'/api/campaigns/'+id:'/api/campaigns'+(as?'?as='+encodeURIComponent(as):''),id?'PUT':'POST',d));f.vis=='public'&&!f.paused&&!f.hidden?list(f):unlist(f);clearOwn();paint();go('frame-'+f.id);say(id?'savedS':'pubDone')})};
  const busyMsg=async(f,s,fn)=>{const b=f.querySelector('button.go');if(b.disabled)return;b.disabled=true;try{await fn()}catch(e){if(e.code=='login'){L.setUser(null);go('login')}const k=err(e);k==e.code?put(s,k):say(k)}finally{b.disabled=false}};
  // শেয়ার
  const shown=()=>byId(key().slice(6));
  const sh=document.createElement('div');sh.className='two';sh.innerHTML='<button type="button" id="cpy" data-t="copy"></button><button type="button" id="shr" data-t="share"></button>';$('tr').closest('p').before(sh);
  $('cpy').onclick=async()=>{L.count(shown(),'share');try{await navigator.clipboard.writeText(location.origin+location.pathname);say('copied')}catch{prompt(t('copy'),location.origin+location.pathname)}};$('shr').hidden=!navigator.share;if(!navigator.share)sh.classList.replace('two','one');$('shr').onclick=()=>navigator.share(L.count(shown(),'share')||{title:$('tt').textContent,url:location.origin+location.pathname}).catch(()=>{});
  // পেজ খোলার পর
  L.after=(v,f)=>{account();if(v=='frame'){$('tr').closest('p').hidden=!f.src;L.count(f,'visit')}
   if(v=='settings'){$('se-name').value=L.user.name;$('se-bio').value=L.user.bio;$('se-mail').value=L.user.email;n1.checked=L.user.mm;n2.checked=L.user.mr}ver.hidden=!(L.mail&&L.user&&!L.user.verified);
   if(v=='newpass')cur.hidden=!!token()||!L.user;all('main form [role=status]:not(#fmsg)').forEach(s=>{delete s.dataset.t;s.textContent=''})};
  // ভেতরের লিংক আসল ঠিকানা পায়, আর চাপলে পুরো পেজ আবার নামে না
  const fix=a=>{const h=a.getAttribute('href');if(h?.[0]=='#'){a.dataset.k=h.slice(1);a.setAttribute('href',url(h.slice(1)))}},scan=n=>{if(n.nodeType==1){n.matches('a')&&fix(n);n.querySelectorAll('a[href^="#"]').forEach(fix)}};scan(document.body);
  new MutationObserver(m=>m.forEach(x=>x.type=='attributes'?fix(x.target):x.addedNodes.forEach(scan))).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
  document.addEventListener('click',e=>{const a=e.target.closest('a[data-k]');if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();go(a.dataset.k)});
  addEventListener('popstate',()=>show())
 }};
L.boot();return L})();
