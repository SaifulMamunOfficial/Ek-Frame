// সার্ভার থেকে খুললে (boot তথ্য থাকলে) আসল অ্যাকাউন্ট ও ডেটাবেস; শুধু ফাইল খুললে LIVE থাকে null, নমুনা চলে।
const LIVE=(()=>{
const el=document.getElementById('boot');if(!el)return null;
const B=JSON.parse(el.textContent),root=document.documentElement,P={frame:'/c/',creator:'/u/',stats:'/stats/',report:'/report/'};
root.dataset.live='1';
addText(`local|Once published, anyone with the link can use the frame.|প্রকাশ করলে লিংক পেলে যে কেউ ফ্রেমটি ব্যবহার করতে পারবে।
open|Publish campaign|ক্যাম্পেইন প্রকাশ করুন
crsJP|Publish a campaign and your public profile appears here.|ক্যাম্পেইন প্রকাশ করলেই এখানে আপনার পাবলিক প্রোফাইল দেখা যাবে।
a2|No. You only need one to publish your own campaign.|না। শুধু নিজের ক্যাম্পেইন প্রকাশ করতে লাগে।
a4|Yes. Every campaign people publish has a report link, and our team reviews each report.|হ্যাঁ। মানুষের প্রকাশ করা প্রতিটি ক্যাম্পেইনে অভিযোগের লিংক আছে, আর আমাদের দল প্রতিটি অভিযোগ দেখে।
hq5|How do I publish my own campaign?|নিজের ক্যাম্পেইন কীভাবে প্রকাশ করব?
ha5|Sign up, add your frame on the create page and publish. You get a link that stays the same.|সাইন আপ করুন, তৈরির পেজে ফ্রেম দিন, তারপর প্রকাশ করুন। একটি স্থায়ী লিংক পাবেন।
about9|You can add photos, open an account and publish campaigns today. Paid plans come next.|এখনই ছবি বসানো, অ্যাকাউন্ট খোলা ও ক্যাম্পেইন প্রকাশ করা যায়। পেইড প্ল্যান এর পরে আসবে।
privacy4|The site remembers your language and light or night mode in your browser. When you log in, it also keeps a cookie so you stay logged in.|সাইট আপনার ব্রাউজারে ভাষা ও লাইট বা নাইট মোড মনে রাখে। লগ ইন করলে সেটি ধরে রাখতে একটি কুকিও রাখে।
privacy6|We keep your name, your email, and the frames and campaign details you publish. Your password is stored only in scrambled form. For each log in we also keep the internet address and browser name, to protect your account.|আমরা রাখি আপনার নাম, ইমেইল, আর আপনার প্রকাশ করা ফ্রেম ও ক্যাম্পেইনের তথ্য। পাসওয়ার্ড থাকে শুধু এমন রূপে, যা পড়া যায় না। অ্যাকাউন্টের নিরাপত্তার জন্য প্রতিবার লগ ইনের ইন্টারনেট ঠিকানা ও ব্রাউজারের নামও রাখা হয়।
privacy8|Organisers see how many people visited a campaign and how many photos were made. They see totals only, never who you are or what your photo looks like.|আয়োজক দেখতে পান কতজন ক্যাম্পেইনে এলেন আর কতটি ছবি তৈরি হলো। শুধু মোট সংখ্যা দেখেন, আপনি কে বা আপনার ছবি কেমন তা নয়।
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
const make=r=>{let f=known.get(r.id);if(!f){f={src:true,got:{},wait:{},get img(){return this.got.big||this.got.small||blank},need(k){return this.wait[k]??=pic(k=='big'?`/f/${this.id}.png`:`/s/${this.id}.webp`).then(i=>{this.got[k]=i},e=>{delete this.wait[k];throw e})}};known.set(r.id,f)}return Object.assign(f,r)};
const list=f=>{if(!F.includes(f))F.push(f);return f},unlist=f=>{const i=F.indexOf(f);if(i>=0)F.splice(i,1)};
const call=async(path,method='GET',body)=>{let r;try{r=await fetch(path,{method,...(body instanceof FormData?{body}:body!==undefined&&{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})})}catch{throw{code:'net'}}const j=await r.json().catch(()=>null);if(!r.ok)throw{code:r.status==429?'slow':j?.error||j?.code||'server',status:r.status};return j};
const ERR={net:'eNet',slow:'eSlow',login:'needLogin',verify:'eVerify',fields:'eFields',missing:'eMissing',INVALID_EMAIL_OR_PASSWORD:'eLogin',USER_ALREADY_EXISTS:'eTaken',USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL:'eTaken',SUSPENDED:'eSusp',PASSWORD_TOO_SHORT:'npShort',INVALID_TOKEN:'eToken',TOKEN_EXPIRED:'eToken',INVALID_PASSWORD:'ePass',SESSION_NOT_FRESH:'eFresh',SESSION_EXPIRED:'eFresh',USER_ALREADY_HAS_PASSWORD:'eFields',INVALID_EMAIL:'eFields',VALIDATION_ERROR:'eFields',BAD_NAME:'eFields',BAD_BIO:'eFields'};
const err=e=>ERR[e?.code]||(['need','type','big','square','solid','badpng'].includes(e?.code)?e.code:(console.error(e),'eGen'));
const url=k=>{const m=k.match(/^(frame|creator|stats|report)-(.+)$/);return m?P[m[1]]+encodeURIComponent(m[2]):k=='home'||!k?'/':'/'+k};
const key=()=>{let p;try{p=decodeURIComponent(location.pathname)}catch{return'notfound'}p=p.replace(/\/+$/,'');if(!p)return'home';for(const k in P)if(p.startsWith(P[k]))return k+'-'+p.slice(P[k].length);return/^\/[a-z]+$/.test(p)&&p!='/frame'&&p!='/creator'?p.slice(1):'notfound'};
const L={user:null,mine:[],creators:[],prof:null,desk:null,google:B.google,mail:B.mail,byId,url,key,err,
 who:()=>[...new Map(F.filter(f=>f.src).map(f=>[f.oid,{id:f.oid,name:f.oname}])).values()],
 setUser(u){L.user=u;u?root.dataset.in='1':delete root.dataset.in;u?.admin?root.dataset.admin='1':delete root.dataset.admin},
 boot(){L.setUser(B.user);B.list.forEach(r=>list(make(r)))},
 // পেজ দেখানোর আগে যা লাগে; ফেরত দেয় অন্য কোনো পেজে যেতে হলে তার চাবি
 async load(k){const[v,...x]=k.split('-'),id=x.join('-');
  if(['dashboard','stats','settings'].includes(v)&&!L.user)return'login';if(v=='admin'&&!L.user?.admin)return'notfound';if((k=='login'||k=='signup')&&L.user)return'dashboard';
  if(v=='frame'&&!F.some(f=>f.id==id)){known.delete(id);try{make(await call('/api/campaigns/'+encodeURIComponent(id)))}catch(e){if(e.code!='missing')throw e}}
  if(v=='report'&&id&&!known.has(id))try{list(make(await call('/api/campaigns/'+encodeURIComponent(id))))}catch(e){if(e.code!='missing')throw e}
  if(k=='creators')(L.creators=await call('/api/creators')).forEach(c=>c.fs.forEach(id=>known.has(id)||make({id})));
  if(v=='creator'){L.prof=null;try{const p=await call('/api/creators/'+encodeURIComponent(id));p.fs=p.list.map(r=>list(make(r)).id);L.prof=p}catch(e){if(e.code!='missing')throw e}}
  if(v=='dashboard'||v=='stats')L.mine=(await call('/api/mine')).map(make);
  if(v=='admin'){L.desk=await call('/api/admin');L.desk.campaigns.forEach(make);L.desk.reports.forEach(r=>known.has(r.cid)||make({id:r.cid}))}
 },
 search:(()=>{let last='',tm=0;return(q,c,done)=>{const k=q+'|'+c;if(k==last)return;last=k;clearTimeout(tm);tm=setTimeout(async()=>{try{const n=F.length;(await call(`/api/campaigns?q=${encodeURIComponent(q)}&c=${c}`)).forEach(r=>list(make(r)));if(F.length!=n&&last==k)done()}catch{}},250)}})(),
 count(f,k){if(!f?.src)return;if(k=='visit')try{if(sessionStorage['v'+f.id])return;sessionStorage['v'+f.id]=1}catch{}call('/api/count/'+f.id,'POST',{k}).catch(()=>{})},
 wire({$,all,t,put,esc,go,show,paint,getOwn,clearOwn}){
  const q=s=>document.querySelector(s),toast=document.createElement('div');toast.id='toast';toast.setAttribute('role','status');toast.hidden=true;document.body.append(toast);
  let tm=0;const say=k=>{put(toast,k);toast.hidden=false;clearTimeout(tm);tm=setTimeout(()=>toast.hidden=true,6000)};L.say=say;
  const st=f=>f.querySelector('[role=status]'),busy=async(f,fn)=>{const b=[...f.querySelectorAll('button')];if(b.some(x=>x.disabled))return;b.forEach(x=>x.disabled=true);try{await fn()}catch(e){put(st(f),err(e))}finally{b.forEach(x=>x.disabled=false)}};
  const on=(f,fn)=>f.onsubmit=e=>{e.preventDefault();busy(f,fn)};
  const entered=async()=>{L.setUser(await call('/api/me'));all('[data-auth] input').forEach(i=>i.value='');go(getOwn()?'create':'dashboard')};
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
  const[pf,ef,nf,df]=all('[data-v=settings] form');$('se-bio').maxLength=300;nf.hidden=true;$('se-name').required=true;
  on(pf,async()=>{await call('/api/auth/update-user','POST',{name:$('se-name').value,bio:$('se-bio').value});L.setUser(await call('/api/me'));put(st(pf),'savedS')});
  $('se-mail').readOnly=true;ef.querySelector('button').remove();ef.onsubmit=e=>e.preventDefault();
  const dp=document.createElement('label');dp.className='f';dp.innerHTML='<span data-t="delPass"></span><input type="password" id="se-del" autocomplete="current-password">';df.querySelector('button').before(dp);
  on(df,async()=>{if(!confirm(t('delMe')))return;const p=$('se-del').value;await call('/api/auth/delete-user','POST',p?{password:p}:{});location.href='/'});
  // ড্যাশবোর্ড
  const ver=document.createElement('p');ver.className='note live';ver.id='ver';ver.innerHTML='<span data-t="verNote"></span> <button type="button" class="lnk" data-t="verSend"></button>';$('dn').before(ver);
  ver.querySelector('button').onclick=async()=>{try{await call('/api/auth/send-verification-email','POST',{email:L.user.email,callbackURL:'/dashboard'});say('sent')}catch(e){say(err(e))}};
  L.dash=async(k,redraw)=>{const id=k.slice(1),f=byId(id);try{if(k[0]=='d'){if(!confirm(t('delAsk')))return;await call('/api/campaigns/'+id,'DELETE');L.mine=L.mine.filter(x=>x!=f);unlist(f);known.delete(id)}else{await call('/api/campaigns/'+id,'PATCH',{paused:!f.paused});f.paused=!f.paused;f.paused||f.hidden?unlist(f):list(f)}redraw()}catch(e){say(err(e))}};
  L.act=async(k,redraw)=>{const[act,id]=[k.slice(0,k.indexOf(':')),k.slice(k.indexOf(':')+1)];try{await call('/api/admin','POST',{act,id});await L.load('admin');for(const f of[...F])if(f.src&&L.desk.campaigns.find(c=>c.id==f.id)?.hidden)unlist(f);redraw()}catch(e){say(err(e))}};
  // প্রকাশ
  const cf=$('cf');cf.onsubmit=e=>{e.preventDefault();const own=getOwn();if(!own)return put($('fmsg'),'need');if(!L.user){go('login');return say('needLogin')}
   busyMsg(cf,$('fmsg'),async()=>{const b=await new Promise(r=>own.toBlob(r,'image/png')),d=new FormData;d.set('title',$('ct').value);d.set('desc',$('cd').value);d.set('cat',$('cc').value);d.set('frame',b,'frame.png');const f=list(make(await call('/api/campaigns','POST',d)));clearOwn();cf.reset();put($('fmsg'),'wait');paint();go('frame-'+f.id);say('pubDone')})};
  const busyMsg=async(f,s,fn)=>{const b=f.querySelector('button.go');if(b.disabled)return;b.disabled=true;try{await fn()}catch(e){if(e.code=='login'){L.setUser(null);go('login')}const k=err(e);k==e.code?put(s,k):say(k)}finally{b.disabled=false}};
  // শেয়ার
  const sh=document.createElement('div');sh.className='two';sh.innerHTML='<button type="button" id="cpy" data-t="copy"></button><button type="button" id="shr" data-t="share"></button>';$('tr').closest('p').before(sh);
  $('cpy').onclick=async()=>{try{await navigator.clipboard.writeText(location.origin+location.pathname);say('copied')}catch{prompt(t('copy'),location.origin+location.pathname)}};$('shr').hidden=!navigator.share;if(!navigator.share)sh.classList.replace('two','one');$('shr').onclick=()=>navigator.share({title:$('tt').textContent,url:location.origin+location.pathname}).catch(()=>{});
  // পেজ খোলার পর
  L.after=(v,f)=>{if(v=='frame'){$('tr').closest('p').hidden=!f.src;L.count(f,'visit')}
   if(v=='settings'){$('se-name').value=L.user.name;$('se-bio').value=L.user.bio;$('se-mail').value=L.user.email}ver.hidden=!(L.mail&&L.user&&!L.user.verified);
   if(v=='newpass')cur.hidden=!!token()||!L.user;all('main form [role=status]:not(#fmsg)').forEach(s=>{delete s.dataset.t;s.textContent=''})};
  // ভেতরের লিংক আসল ঠিকানা পায়, আর চাপলে পুরো পেজ আবার নামে না
  const fix=a=>{const h=a.getAttribute('href');if(h?.[0]=='#'){a.dataset.k=h.slice(1);a.setAttribute('href',url(h.slice(1)))}},scan=n=>{if(n.nodeType==1){n.matches('a')&&fix(n);n.querySelectorAll('a[href^="#"]').forEach(fix)}};scan(document.body);
  new MutationObserver(m=>m.forEach(x=>x.type=='attributes'?fix(x.target):x.addedNodes.forEach(scan))).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
  document.addEventListener('click',e=>{const a=e.target.closest('a[data-k]');if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();go(a.dataset.k)});
  addEventListener('popstate',()=>show())
 }};
L.boot();return L})();
