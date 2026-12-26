{
const $=i=>document.getElementById(i),all=q=>[...document.querySelectorAll(q)],root=document.documentElement;
const store=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch{return null}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
let lang=LANGS[store('ek-lang')]?store('ek-lang'):'en',cat='all',bill='m',own=null,cur=F[0],img=null,s={x:0,y:0,z:1,r:0};
const t=k=>LANGS[lang].text[k]??LANGS.en.text[k]??k,num=n=>n.toLocaleString(LANGS[lang].locale);
const title=f=>f.title||t(f.id),desc=f=>f.title?f.desc:t(f.id+'D'),demo=f=>DEMO[Math.max(0,F.indexOf(f))%DEMO.length];
const put=(e,k)=>{e.dataset.t=k;e.textContent=t(k)},say=k=>put($('msg'),k),fsay=k=>put($('fmsg'),k);
// তালিকা
const thumb=(c,f)=>{const z=c.clientWidth>330?900:560;c.width=c.height=z;const x=c.getContext('2d');x.scale(z/1080,z/1080);x.drawImage(demo(f),0,0,1080,1080);deco(x,f,title(f),'')};
const cards=(el,fs)=>{el.innerHTML=fs.map(f=>`<a href="#frame-${f.id}"><canvas></canvas><h3>${esc(title(f))}</h3>${esc(desc(f))}</a>`).join('');fs.forEach((f,i)=>thumb(el.children[i].firstChild,f))};
const has=(f,q)=>[f.title,f.desc,...Object.values(LANGS).flatMap(l=>[l.text[f.id],l.text[f.id+'D'],l.text[f.c]])].some(v=>v?.toLowerCase().includes(q));
function list(){const q=$('q').value.trim().toLowerCase(),r=F.filter(f=>(cat=='all'||f.c==cat)&&(!q||has(f,q)));cards($('list'),r);if(!r.length)$('list').innerHTML=`<p>${t('none')}</p>`;$('count').textContent=num(r.length)+(lang=='bn'?'':' ')+t('found');
 $('cats').innerHTML=['all',...new Set(F.map(f=>f.c))].map(c=>`<button data-c="${c}" aria-pressed="${c==cat}">${t(c)}</button>`).join('');all('#cats button').forEach(b=>b.onclick=()=>{cat=b.dataset.c;list()})}
function days(){const n=new Date,d0=new Date(n.getFullYear(),n.getMonth(),n.getDate());$('days').innerHTML=[[2,21,'ekushey','ekushey'],[3,26,'indep','bijoy'],[4,14,'boishakh','boishakh'],[6,5,'envi','gach'],[6,14,'blood','rokto'],[12,16,'bijoy','bijoy']].map(([m,d,k,f])=>{let x=new Date(d0.getFullYear(),m-1,d);if(x<d0)x=new Date(d0.getFullYear()+1,m-1,d);return{x,k,f,n:Math.round((x-d0)/864e5)}}).sort((a,b)=>a.n-b.n).slice(0,4).map(o=>`<a href="#frame-${o.f}"><b>${o.n?num(o.n):t('today')}</b><span>${o.n?t('days'):''}</span><h3>${t(o.k)}</h3><span>${o.x.toLocaleDateString(LANGS[lang].locale,{day:'numeric',month:'long'})}</span></a>`).join('')}
function prices(){all('[data-bill]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.bill==bill));all('[data-bdt]').forEach(e=>e.textContent='৳'+num(e.dataset.bdt*(bill=='y'?10:1)));$('per').textContent=t(bill=='y'?'pery':'perm')}
// ছবি বসানো
const cv=$('cv'),cx=cv.getContext('2d');
function draw(){const im=img||demo(cur),q=s.r%2,w=im.width,h=im.height,k=1080/Math.min(w,h)*s.z,mx=((q?h:w)*k-1080)/2+300,my=((q?w:h)*k-1080)/2+300;s.x=Math.max(-mx,Math.min(mx,s.x));s.y=Math.max(-my,Math.min(my,s.y));
 cx.fillStyle='#fff';cx.fillRect(0,0,1080,1080);cx.save();cx.translate(540+s.x,540+s.y);cx.rotate(s.r*T/4);cx.scale(k,k);cx.drawImage(im,-w/2,-h/2);cx.restore();deco(cx,cur,title(cur),$('name').value.trim())}
const reset=()=>{s={x:0,y:0,z:1,r:0};$('zoom').value=1;draw()},zoom=z=>{z=Math.max(1,Math.min(4,z));s.x*=z/s.z;s.y*=z/s.z;s.z=z;$('zoom').value=z;draw()};
function page(){$('tt').textContent=title(cur);$('td').textContent=desc(cur);draw();cards($('more'),F.filter(f=>f!=cur).sort((a,b)=>(b.c==cur.c)-(a.c==cur.c)).slice(0,4))}
const load=async(file,max)=>{const b=await createImageBitmap(file,{imageOrientation:'from-image'}),k=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(b.width*k));c.height=Math.max(1,Math.round(b.height*k));c.getContext('2d').drawImage(b,0,0,c.width,c.height);b.close();return c};
$('photo').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{img=await load(f,2400);reset();$('out').textContent='';say('drag')}catch{say('badimg')}};
const P=new Map;let gap=0;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);gap=0};
cv.onpointermove=e=>{const o=P.get(e.pointerId);if(!o)return;const k=1080/cv.clientWidth/P.size;s.x+=(e.clientX-o[0])*k;s.y+=(e.clientY-o[1])*k;P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size==2){const[a,b]=[...P.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)zoom(s.z*g/gap);gap=g}draw()};
cv.onpointerup=cv.onpointercancel=e=>{P.delete(e.pointerId);gap=0};
cv.onkeydown=e=>{const m={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];if(m){e.preventDefault();s.x+=m[0];s.y+=m[1];draw()}};
$('zoom').oninput=e=>zoom(+e.target.value);$('rot').onclick=()=>{s.r=(s.r+1)%4;[s.x,s.y]=[-s.y,s.x];draw()};$('reset').onclick=reset;$('name').oninput=draw;
let dl=null;const inFrame=!!window.claude?.use;if(inFrame)window.claude.use('downloads').then(d=>dl=d,()=>{});
$('save').onclick=async()=>{const b=await new Promise(r=>cv.toBlob(r,'image/png')),n='ek-frame-photo.png';
 try{if(dl){await dl.save({filename:n,data:b});return say('saved')}if(!inFrame){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();return say('saving')}}catch{}
 const i=new Image;i.alt=t('done');i.src=URL.createObjectURL(b);$('out').replaceChildren(i);say('hold')};
// ক্যাম্পেইন তৈরি
function preview(){const c=$('cp').getContext('2d');c.drawImage(DEMO[0],0,0);if(own)c.drawImage(own,0,0,1080,1080);else{c.strokeStyle='#0f5257';c.lineWidth=8;c.setLineDash([36,26]);c.strokeRect(50,50,980,980);c.setLineDash([])}}
$('frame').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.type!='image/png')return fsay('type');if(f.size>5242880)return fsay('big');
 try{const c=await load(f,1080);if(Math.abs(c.width/c.height-1)>.02)return fsay('square');const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]<40)n++;if(n*400/d.length<5)return fsay('solid');own=c;preview();fsay('fine')}catch{fsay('badpng')}};
$('cf').onsubmit=e=>{e.preventDefault();if(!own)return fsay('need');const n=F.filter(f=>f.title).length+1;F.push({id:'own-'+n,title:$('ct').value.trim(),desc:$('cd').value.trim(),c:$('cc').value,img:own});own=null;e.target.reset();fsay('wait');preview();fill();location.hash='frame-own-'+n};
// লগইন এখনো যুক্ত নয়: কিছু পাঠানো বা রাখা হয় না
all('[data-auth]').forEach(f=>{const no=()=>{f.querySelectorAll('[type=password]').forEach(i=>i.value='');put(f.querySelector('[role=status]'),'noauth')};f.onsubmit=e=>{e.preventDefault();no()};f.querySelector('[data-nope]').onclick=no});
all('[data-search]').forEach(f=>f.onsubmit=e=>{e.preventDefault();$('q').value=f.querySelector('input').value;cat='all';list();location.hash='explore'});
all('[data-topic]').forEach(a=>a.onclick=()=>{cat=a.dataset.topic;$('q').value='';list()});
$('q').oninput=list;all('[data-bill]').forEach(b=>b.onclick=()=>{bill=b.dataset.bill;prices()});
// পেজ বদল
const drawer=$('drawer');$('menu').onclick=()=>drawer.showModal();$('shut').onclick=()=>drawer.close();drawer.onclick=e=>{if(e.target==drawer||e.target.closest('a'))drawer.close()};
function route(){const h=location.hash.slice(1)||'home',sec=$('s-'+h),f=h.startsWith('frame-')&&F.find(f=>'frame-'+f.id==h);let v=f?'frame':sec?'home':h;if(!document.querySelector(`[data-v="${v}"]`))v='home';if(v=='frame'&&!f)v='explore';
 all('[data-v]').forEach(e=>e.hidden=e.dataset.v!=v);all('nav a').forEach(a=>a.hash=='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(f){if(f!=cur){cur=f;$('msg').textContent='';delete $('msg').dataset.t;$('out').textContent=''}page()}
 document.title=(v=='home'?'':(f?title(f):t(v))+' · ')+t('brand');sec?sec.scrollIntoView():scrollTo({top:0,behavior:'instant'})}
addEventListener('hashchange',route);
// ভাষা ও মোড
const sys=matchMedia('(prefers-color-scheme:dark)'),dark=()=>root.dataset.theme?root.dataset.theme=='dark':sys.matches,mode=()=>{const d=dark(),k=d?'light':'dark',b=$('mode');b.setAttribute('aria-label',t(k));b.title=t(k);b.dataset.on=d?'dark':'light'};
$('mode').onclick=()=>{root.dataset.theme=dark()?'light':'dark';store('ek-theme',root.dataset.theme);mode()};sys.onchange=mode;new MutationObserver(mode).observe(root,{attributeFilter:['data-theme']});
if(store('ek-theme'))root.dataset.theme=store('ek-theme');
all('[data-lang]').forEach(e=>{e.innerHTML=Object.entries(LANGS).map(([k,l])=>`<option value="${k}">${l.name}</option>`).join('');e.onchange=()=>{lang=e.value;store('ek-lang',lang);fill()}});
const paint=()=>{all('[data-th]').forEach(c=>thumb(c,F.find(f=>f.id==c.dataset.th)));cards($('feat'),F.filter(f=>!f.title).slice(3,8));list();page();preview()};
function fill(){root.lang=lang;root.dir=LANGS[lang].dir;all('[data-lang]').forEach(e=>e.value=lang);
 all('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));all('[data-p]').forEach(e=>e.placeholder=t(e.dataset.p));all('[data-a]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.a)));
 const c=$('cc').value;$('cc').innerHTML=['national','festival','social','campus'].map(k=>`<option value="${k}">${t(k)}</option>`).join('');if(c)$('cc').value=c;mode();days();prices();paint()}
const start=d=>{if(d?.s){s=d.s;$('zoom').value=s.z;$('name').value=d.n||'';$('ct').value=d.ct||'';$('cd').value=d.cd||''}fill();route()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({s,n:$('name').value,ct:$('ct').value,cd:$('cd').value}));hot?.ready?hot.ready(start):start(hot?.data);
Promise.all(['বিজয়','A'].map(x=>document.fonts.load('600 72px "Anek Bangla"',x))).then(paint,()=>{});
}
