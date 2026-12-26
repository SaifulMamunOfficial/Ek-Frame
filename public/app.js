{
const $=i=>document.getElementById(i),all=q=>[...document.querySelectorAll(q)],root=document.documentElement;
const store=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch{return null}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
let lang=LANGS[store('ek-lang')]?store('ek-lang'):'en',cat='all',bill='m',own=[],pv=0,ed=null,vi=0,cur=F[0],img=null,s={x:0,y:0,z:1,r:0};
const t=k=>LANGS[lang].text[k]??LANGS.en.text[k]??k,num=n=>n.toLocaleString(LANGS[lang].locale);
const title=f=>f.title||t(f.id),desc=f=>f.title?f.desc:t(f.id+'D'),demo=f=>DEMO[Math.max(0,F.indexOf(f))%DEMO.length];
const put=(e,k)=>{e.dataset.t=k;e.textContent=t(k)},say=k=>put($('msg'),k),fsay=k=>put($('fmsg'),k);
// তালিকা
const thumb=(c,f,i=0)=>{const z=c.clientWidth>330?900:560;c.width=c.height=z;const x=c.getContext('2d');x.scale(z/1080,z/1080);x.drawImage(demo(f),0,0,1080,1080);f.v=i;deco(x,f,title(f),'');if(f.src&&!f.has('small',i))f.need('small',i).then(()=>c.isConnected&&thumb(c,f,i),()=>{})};
// ঠিকানা: সার্ভারে আসল পথ, ফাইল হিসেবে খুললে #
const here=()=>LIVE?LIVE.key():location.hash.slice(1)||'home',go=k=>{if(!LIVE)return location.hash=k;if(k!=here()||location.search)history.pushState(null,'',LIVE.url(k));visit()};
const cards=(el,fs)=>{el.innerHTML=fs.map(f=>`<a href="#frame-${f.id}"><canvas></canvas><h3>${esc(title(f))}</h3>${esc(desc(f))}</a>`).join('');fs.forEach((f,i)=>thumb(el.children[i].firstChild,f))};
const has=(f,q)=>[f.title,f.desc,f.oname,...Object.values(LANGS).flatMap(l=>[l.text[f.id],l.text[f.id+'D'],l.text[f.c]])].some(v=>v?.toLowerCase().includes(q));
function list(){const q=$('q').value.trim().toLowerCase(),r=F.filter(f=>(cat=='all'||f.c==cat)&&(!q||has(f,q)));cards($('list'),r);LIVE?.search(q,cat,list);if(!r.length)$('list').innerHTML=`<p>${t('none')}</p>`;$('count').textContent=num(r.length)+(lang=='bn'?'':' ')+t('found');
 $('cats').innerHTML=['all',...new Set(F.map(f=>f.c))].map(c=>`<button data-c="${c}" aria-pressed="${c==cat}">${t(c)}</button>`).join('');all('#cats button').forEach(b=>b.onclick=()=>{cat=b.dataset.c;list()})}
const next=()=>{const n=new Date,d0=new Date(n.getFullYear(),n.getMonth(),n.getDate());return[[1,1,'newyear','nobborsho'],[2,21,'ekushey','ekushey'],[3,8,'women','nari'],[3,26,'indep','shadhinota'],[4,14,'boishakh','boishakh'],[6,5,'envi','gach'],[6,14,'blood','rokto'],[10,5,'teacher','shikkhok'],[12,16,'bijoy','bijoy'],[12,25,'xmas','borodin']].map(([m,d,k,f])=>{let x=new Date(d0.getFullYear(),m-1,d);if(x<d0)x=new Date(d0.getFullYear()+1,m-1,d);return{k,f,n:Math.round((x-d0)/864e5),day:x.toLocaleDateString(LANGS[lang].locale,{day:'numeric',month:'long'})}}).sort((a,b)=>a.n-b.n)};
function days(){const r=next();$('days').innerHTML=r.slice(0,4).map(o=>`<a href="#frame-${o.f}"><b>${o.n?num(o.n):t('today')}</b><span>${o.n?t('days'):''}</span><h3>${t(o.k)}</h3><span>${o.day}</span></a>`).join('');
 $('soon').innerHTML=r.slice(0,3).map(o=>`<a href="#frame-${o.f}"><strong>${o.n?num(o.n):t('today')}</strong><span><b>${t(o.k)}</b><small>${o.n?t('days')+', ':''}${o.day}</small></span></a>`).join('');
 const f=F.find(f=>f.id==r[0].f);$('pick').innerHTML=`<a href="#frame-${f.id}"><canvas></canvas>${t(f.id)}</a>`;thumb($('pick').querySelector('canvas'),f)}
function prices(){all('[data-bill]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.bill==bill));all('[data-bdt]').forEach(e=>e.textContent='৳'+num(e.dataset.bdt*(bill=='y'?10:1)));$('per').textContent=t(bill=='y'?'pery':'perm')}
// ছবি বসানো
const cv=$('cv'),cx=cv.getContext('2d');
function draw(){const im=img||demo(cur),q=s.r%2,w=im.width,h=im.height,k=1080/Math.min(w,h)*s.z,mx=((q?h:w)*k-1080)/2+300,my=((q?w:h)*k-1080)/2+300;s.x=Math.max(-mx,Math.min(mx,s.x));s.y=Math.max(-my,Math.min(my,s.y));
 cx.fillStyle='#fff';cx.fillRect(0,0,1080,1080);cx.save();cx.translate(540+s.x,540+s.y);cx.rotate(s.r*T/4);cx.scale(k,k);cx.drawImage(im,-w/2,-h/2);cx.restore();cur.v=vi;deco(cx,cur,title(cur),$('name').value.trim());if(cur.mark)badge(cx);if(cur.src&&!cur.has('big',vi)){const f=cur,i=vi;f.need('big',i).then(()=>cur==f&&vi==i&&draw(),()=>{})}}
// ফ্রি প্ল্যানের ক্যাম্পেইনে ছোট চিহ্ন
const badge=c=>{c.save();c.font='600 26px Newsreader,serif';c.textAlign='left';c.textBaseline='middle';const w=c.measureText('Ek Frame').width+58;c.translate(1062-w,1020);c.fillStyle='#fbfaf6e6';c.beginPath();c.roundRect(0,0,w,42,21);c.fill();c.strokeStyle='#0f5257';c.lineWidth=3;c.strokeRect(16,12,18,18);c.fillStyle='#c9973f';c.beginPath();c.arc(25,21,4,0,T);c.fill();c.fillStyle='#23292b';c.fillText('Ek Frame',44,23);c.restore()};
function vars(){const n=cur.src?cur.fr.length:cur.imgs?.length||1,el=$('vars');el.hidden=n<2;el.innerHTML=n<2?'':[...Array(n)].map((_,i)=>`<button type="button" aria-pressed="${i==vi}" aria-label="${t('frames')} ${num(i+1)}"><canvas></canvas></button>`).join('');[...el.children].forEach((b,i)=>{thumb(b.firstChild,cur,i);b.onclick=()=>{vi=i;[...el.children].forEach((x,j)=>x.setAttribute('aria-pressed',j==i));draw()}})}
const reset=()=>{s={x:0,y:0,z:1,r:0};$('zoom').value=1;draw()},zoom=z=>{z=Math.max(1,Math.min(4,z));s.x*=z/s.z;s.y*=z/s.z;s.z=z;$('zoom').value=z;draw()};
function page(){const o=pages.owner(cur);$('tb').innerHTML=o?`<small>${t('by')}</small> <a href="#creator-${o.id}">${esc(o.name??t(o.id))}</a>`:'';$('tr').setAttribute('href','#report-'+cur.id);$('tt').textContent=title(cur);$('td').textContent=desc(cur);LIVE?.brand(document.querySelector('[data-v=frame]'),cur.brand,cur.oid);draw();vars();cards($('more'),F.filter(f=>f!=cur).sort((a,b)=>(b.c==cur.c)-(a.c==cur.c)).slice(0,4))}
const load=async(file,max)=>{const b=await createImageBitmap(file,{imageOrientation:'from-image'}),k=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(b.width*k));c.height=Math.max(1,Math.round(b.height*k));c.getContext('2d').drawImage(b,0,0,c.width,c.height);b.close();return c};
$('photo').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{img=await load(f,2400);reset();LIVE?.count(cur,'pick');$('out').textContent='';say('drag')}catch{say('badimg')}};
const P=new Map;let gap=0;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);gap=0};
cv.onpointermove=e=>{const o=P.get(e.pointerId);if(!o)return;const k=1080/cv.clientWidth/P.size;s.x+=(e.clientX-o[0])*k;s.y+=(e.clientY-o[1])*k;P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size==2){const[a,b]=[...P.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)zoom(s.z*g/gap);gap=g}draw()};
cv.onpointerup=cv.onpointercancel=e=>{P.delete(e.pointerId);gap=0};
cv.onkeydown=e=>{const m={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];if(m){e.preventDefault();s.x+=m[0];s.y+=m[1];draw()}};
$('zoom').oninput=e=>zoom(+e.target.value);$('rot').onclick=()=>{s.r=(s.r+1)%4;[s.x,s.y]=[-s.y,s.x];draw()};$('reset').onclick=reset;$('name').oninput=draw;
let dl=null;const inFrame=!!window.claude?.use;if(inFrame)window.claude.use('downloads').then(d=>dl=d,()=>{});
// 'saved' = হোস্ট অ্যাপ রেখেছে, 'saving' = ব্রাউজার নামাচ্ছে, null = হলো না
const saveFile=async(b,n)=>{try{if(dl){await dl.save({filename:n,data:b});return'saved'}if(!inFrame){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();return'saving'}}catch{}return null};
$('save').onclick=async()=>{if(cur.src)try{await cur.need('big',vi);draw()}catch{return say('eNet')}if(img)LIVE?.count(cur,'save',cur.fr?.[vi]);const b=await new Promise(r=>cv.toBlob(r,'image/png')),r=await saveFile(b,'ek-frame-photo.png');if(r)return say(r);
 const i=new Image;i.alt=t('done');i.src=URL.createObjectURL(b);$('out').replaceChildren(i);say('hold')};
const pages=PAGES.init({go,$,all,t,num,esc,thumb,cards,put,title,saveFile,getLang:()=>lang});
// ক্যাম্পেইন তৈরি
function preview(){const c=$('cp').getContext('2d');c.drawImage(DEMO[0],0,0);const o=own[pv]?.c;if(o)c.drawImage(o,0,0,1080,1080);else{c.strokeStyle='#0f5257';c.lineWidth=8;c.setLineDash([36,26]);c.strokeRect(50,50,980,980);c.setLineDash([])}
 const el=$('fl');el.hidden=!own.length;el.innerHTML=own.map((_,i)=>`<li><button type="button" data-fl="p${i}" aria-pressed="${i==pv}" aria-label="${t('frames')} ${num(i+1)}"><canvas width="160" height="160"></canvas></button><span>${i?`<button type="button" class="lnk" data-fl="f${i}">${t('first')}</button>`:''}<button type="button" class="lnk" data-fl="x${i}">${t('remove')}</button></span></li>`).join('');el.querySelectorAll('canvas').forEach((k,i)=>own[i].c&&k.getContext('2d').drawImage(own[i].c,0,0,160,160))}
$('fl').onclick=e=>{const k=e.target.closest('[data-fl]')?.dataset.fl;if(!k)return;const i=+k.slice(1);if(k[0]=='p')pv=i;else{const[o]=own.splice(i,1);if(k[0]=='f')own.unshift(o);pv=0}preview();$('fl').querySelector('button[aria-pressed=true]')?.focus()};
$('cv2').onchange=()=>{const p=$('cv2').value=='private';$('ckw').hidden=!p;$('ck').required=p};
const clearOwn=()=>{own=[];pv=0;ed=null;$('cf').reset();$('cv2').onchange();put($('crh'),'crT');put($('cgo'),'open');$('caw').classList.remove('off');fsay('wait');preview()};
// এডিট: আগের তথ্য ফরমে বসে
function setEdit(f){if((f?.id??null)==ed)return;clearOwn();if(!f)return;ed=f.id;put($('crh'),'edT');put($('cgo'),'seSave');$('caw').classList.add('off');$('ct').value=f.title;$('cd').value=f.desc;$('cc').value=f.c;$('cv2').value=f.vis;$('ck').value=f.code||'';$('cv2').onchange();own=f.fr.map(id=>({id}));preview();own.forEach((o,i)=>f.need('big',i).then(im=>{o.c=im;preview()},()=>fsay('eNet')))}
$('frame').onchange=async e=>{const fs=[...e.target.files];e.target.value='';for(const f of fs){const k=await addFrame(f);fsay(k);if(k!='fine')return}};
const addFrame=async f=>{const full=own.length>=(LIVE?LIVE.max(ed):8);if(full)return LIVE?.max(ed)==1?'plan1':'many';if(f.type!='image/png')return'type';if(f.size>5242880)return'big';
 try{const c=await load(f,1080);if(Math.abs(c.width/c.height-1)>.02)return'square';const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]<40)n++;if(n*400/d.length<5)return'solid';own.push({c});pv=own.length-1;preview();return'fine'}catch{return'badpng'}};
$('cf').onsubmit=e=>{e.preventDefault();if(!own.length)return fsay('need');const n=F.filter(f=>f.title).length+1;F.push({id:'own-'+n,title:$('ct').value.trim(),desc:$('cd').value.trim(),c:$('cc').value,imgs:own.map(o=>o.c),get img(){return this.imgs[this.v||0]}});clearOwn();fill();location.hash='frame-own-'+n};
// লগইন এখনো যুক্ত নয়: কিছু পাঠানো বা রাখা হয় না
all('[data-auth]').forEach(f=>{const no=()=>{f.querySelectorAll('[type=password]').forEach(i=>i.value='');put(f.querySelector('[role=status]'),'noauth')};f.onsubmit=e=>{e.preventDefault();no()};f.querySelector('[data-nope]').onclick=no});
all('[data-search]').forEach(f=>f.onsubmit=e=>{e.preventDefault();$('q').value=f.querySelector('input').value;cat='all';list();go('explore')});
all('[data-topic]').forEach(a=>a.onclick=()=>{cat=a.dataset.topic;$('q').value='';list()});
$('q').oninput=list;all('[data-bill]').forEach(b=>b.onclick=()=>{bill=b.dataset.bill;prices()});
// পেজ বদল
const ICON={people:'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20c0-4 3-6 6-6s6 2 6 6M16 4.500a3.500 3.500 0 0 1 0 6M18 14.500c2 .800 3 2.800 3 5.500',pen:'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4',info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 8h.01',mail:'M3 6h18v12H3zM3 7l9 6 9-6',back:'M19 12H5M11 6l-6 6 6 6',down:'M6 9l6 6 6-6',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.500 16.500 21 21',x:'M5 5l14 14M19 5 5 19',flag:'M5 21V4M5 5c5-3 8 3 14 0v9c-6 3-9-3-14 0',moon:'M20 14a8 8 0 1 1-9-10 6.500 6.500 0 0 0 9 10z',heart:'M12 20C5 15 3 12 3 8.500a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1C21 12 19 15 12 20z',cap:'M2 9l10-5 10 5-10 5zM6 11.500V16c3 3 9 3 12 0v-4.500',plus:'M12 5v14M5 12h14',steps:'M4 19h5v-5h5V9h6',tag:'M4 4h8l8 8-8 8-8-8zM8 8h.01',ask:'M9 9a3 3 0 1 1 4 3c-1 .500-1 1-1 2M12 17.500h.01',home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'};
all('[data-i]').forEach(e=>e.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[e.dataset.i]}"/></svg>`);
// ড্রপডাউন: মাউস, স্পর্শ ও কিবোর্ড
const tabs=all('[data-menu]'),head=document.querySelector('header');let wait=0,opened=0;
const show=b=>{clearTimeout(wait);tabs.forEach(x=>{const on=x==b;x.setAttribute('aria-expanded',on);$(x.dataset.menu).hidden=!on})},isOpen=b=>b.getAttribute('aria-expanded')=='true';
tabs.forEach((b,i)=>{b.onclick=()=>{if(isOpen(b)&&Date.now()-opened>350)show();else show(b)};b.onpointerenter=e=>{if(e.pointerType!='mouse')return;clearTimeout(wait);wait=setTimeout(()=>{if(!isOpen(b)){show(b);opened=Date.now()}},120)};
 b.onkeydown=e=>{if(e.key=='ArrowDown'){e.preventDefault();show(b);$(b.dataset.menu).querySelector('a').focus()}else if(e.key=='ArrowRight'||e.key=='ArrowLeft'){e.preventDefault();tabs[(i+1)%tabs.length].focus()}}});
head.onpointerleave=e=>{if(e.pointerType=='mouse'){clearTimeout(wait);wait=setTimeout(show,250)}};all('.mega').forEach(m=>{m.onpointerenter=()=>clearTimeout(wait);m.addEventListener('click',e=>{if(e.target.closest('a'))show()})});
head.addEventListener('focusout',e=>{if(e.relatedTarget&&!head.contains(e.relatedTarget))show()});document.addEventListener('pointerdown',e=>{if(!head.contains(e.target))show()});
// যেকোনো পেজ থেকে সার্চ
const fq=$('fq'),fr=$('fr'),opts=()=>all('#fr a');let at=-1;
const mark=n=>{const r=opts();at=r.length?(n+r.length)%r.length:-1;r.forEach((a,i)=>a.setAttribute('aria-selected',i==at));if(at<0)return fq.removeAttribute('aria-activedescendant');fq.setAttribute('aria-activedescendant',r[at].id);r[at].scrollIntoView({block:'nearest'})};
const hide=()=>{fr.hidden=true;at=-1;fq.setAttribute('aria-expanded',false);fq.removeAttribute('aria-activedescendant')},leave=()=>{hide();head.classList.remove('finding')};
function seek(){const v=fq.value.trim().toLowerCase();if(!v)return hide();const fs=F.filter(f=>has(f,v)).slice(0,5),ps=['explore','create','pricing','how','faq','login','signup',...pages.search].filter(k=>Object.values(LANGS).some(l=>l.text[k].toLowerCase().includes(v))).slice(0,6),who=pages.creators.filter(c=>(c.name?[c.name]:Object.values(LANGS).map(l=>l.text[c.id])).some(n=>n.toLowerCase().includes(v))).slice(0,4);let n=0;const opt=(h,b)=>`<a role="option" tabindex="-1" aria-selected="false" id="fo${n++}" href="#${h}">${b}</a>`;
 fr.innerHTML=(fs.length?`<h3 role="presentation">${t('frames')}</h3>`+fs.map(f=>opt('frame-'+f.id,`<canvas></canvas><span><b>${esc(title(f))}</b><small>${esc(desc(f))}</small></span>`)).join('')+(LIVE?'':opt('explore',`<b data-all>${t('allres')}</b>`)):'')+(LIVE?opt('explore',`<b data-all>${t('allres')}</b>`):'')+(who.length?`<h3 role="presentation">${t('creators')}</h3>`+who.map(c=>opt('creator-'+c.id,`<b>${esc(c.name??t(c.id))}</b>`)).join(''):'')+(ps.length?`<h3 role="presentation">${t('pages')}</h3>`+ps.map(k=>opt(k,`<b>${t(k)}</b>`)).join(''):'')||`<p>${t('none')}</p>`;
 all('#fr canvas').forEach((c,i)=>thumb(c,fs[i]));at=-1;fq.removeAttribute('aria-activedescendant');fr.hidden=false;fq.setAttribute('aria-expanded',true)}
const results=()=>{$('q').value=fq.value;cat='all';list();leave();fq.blur();go('explore')};
const seekOpen=()=>{show();if(drawer.open)drawer.close();head.classList.add('finding');fq.focus();fq.select()};
all('[data-find]').forEach(b=>b.onclick=seekOpen);$('fx').onclick=()=>{fq.value='';hide();fq.focus()};$('fb').onclick=()=>{fq.value='';leave();$('fm').focus()};all('#find button').forEach(b=>b.onpointerdown=e=>e.preventDefault());fq.oninput=seek;fq.onfocus=()=>{show();seek()};
$('find').onsubmit=e=>{e.preventDefault();if(at>=0)opts()[at].click();else if(fq.value.trim())results();else fq.focus()};
fr.onpointerdown=e=>e.preventDefault();fr.onclick=e=>{const a=e.target.closest('a');if(!a)return;if(a.querySelector('[data-all]')){e.preventDefault();return results()}fq.value='';leave();fq.blur()};
fq.onblur=e=>{if(!$('find').contains(e.relatedTarget))leave()};
fq.onkeydown=e=>{if((e.key=='ArrowDown'||e.key=='ArrowUp')&&!fr.hidden){e.preventDefault();mark(at<0&&e.key=='ArrowUp'?-1:at+(e.key=='ArrowDown'?1:-1))}else if(e.key=='Escape'){e.preventDefault();if(fr.hidden)fq.blur();else hide()}};
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='k'){e.preventDefault();seekOpen()}else if(e.key=='Escape'){const b=tabs.find(isOpen);if(b){show();b.focus()}}});
const drawer=$('drawer');$('menu').onclick=()=>drawer.showModal();$('shut').onclick=()=>drawer.close();drawer.onclick=e=>{if(e.target==drawer||e.target.closest('a'))drawer.close()};
const HOME=['explore','pricing','create','login','signup'];
function route(){const h=LIVE?shown:here(),sec=$('s-'+h),f=h.startsWith('frame-')&&(F.find(f=>'frame-'+f.id==h)||LIVE?.byId(h.slice(6)));let v,name='';
 if(f)v=f.locked?'locked':'frame',name=f.locked?t('lockT'):title(f);else if(LIVE&&h.startsWith('edit-'))v='create',name=t('edT');else if(h=='home'||sec)v='home';else if(HOME.includes(h))v=h,name=t(h);else{const[,p,id]=h.match(/^([a-z]+)(?:-(.+))?$/)||[];v=p&&p!='frame'&&p!='locked'&&p!='create'&&(LIVE||p!='plan')&&(p!='creator'||id)&&document.querySelector(`[data-v="${p}"]`)?p:'notfound';name=v=='notfound'?null:pages.open(v,id);if(name==null)v='notfound',name=t(v)}
 all('[data-v]').forEach(e=>e.hidden=e.dataset.v!=v);all('nav a:not([data-topic])').forEach(a=>[h,v].includes(a.dataset.k??a.hash.slice(1))?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(v=='create')setEdit(h.startsWith('edit-')?LIVE.edit:null);if(v=='frame'){if(f!=cur){cur=f;vi=0;$('msg').textContent='';delete $('msg').dataset.t;$('out').textContent=''}page()}
 document.title=(name?name+' · ':'')+t('brand');sec?sec.scrollIntoView():scrollTo({top:0,behavior:'instant'});LIVE?.after(v,f)}
// সার্ভারে: আগে তথ্য আনা, তারপর পেজ দেখানো
let shown='home',turn=0;
async function visit(){const k=here(),n=++turn;show();try{const to=await LIVE.load(k);if(n!=turn)return;if(to&&to!='notfound'){history.replaceState(null,'',LIVE.url(to));return visit()}shown=to||k;route()}catch(e){if(n==turn){if(e?.code=='login'){LIVE.setUser(null);return go('login')}LIVE.say(LIVE.err(e))}}}
if(!LIVE)addEventListener('hashchange',()=>{show();route()});
LIVE?.wire({$,all,t,put,esc,go,show:visit,paint:()=>paint(),num,getEd:()=>ed,getOwn:()=>own.length?own:null,clearOwn});
// ভাষা ও মোড
const sys=matchMedia('(prefers-color-scheme:dark)'),dark=()=>root.dataset.theme?root.dataset.theme=='dark':sys.matches,mode=()=>{const d=dark(),k=d?'light':'dark',b=$('mode');b.setAttribute('aria-label',t(k));b.title=t(k);b.dataset.on=d?'dark':'light'};
$('mode').onclick=()=>{root.dataset.theme=dark()?'light':'dark';store('ek-theme',root.dataset.theme);mode()};sys.onchange=mode;new MutationObserver(mode).observe(root,{attributeFilter:['data-theme']});
if(store('ek-theme'))root.dataset.theme=store('ek-theme');
all('[data-lang]').forEach(e=>{e.innerHTML=Object.entries(LANGS).map(([k,l])=>`<option value="${k}">${l.name}</option>`).join('');e.onchange=()=>{lang=e.value;store('ek-lang',lang);fill()}});
const paint=()=>{days();all('[data-th]').forEach(c=>thumb(c,F.find(f=>f.id==c.dataset.th)));cards($('feat'),F.filter(f=>!f.title).slice(3,8));list();page();preview();pages.paint()};
function fill(){root.lang=lang;root.dir=LANGS[lang].dir;all('[data-lang]').forEach(e=>e.value=lang);
 all('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));all('[data-p]').forEach(e=>e.placeholder=t(e.dataset.p));all('[data-a]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.a)));
 const c=$('cc').value;$('cc').innerHTML=['national','festival','social','campus'].map(k=>`<option value="${k}">${t(k)}</option>`).join('');if(c)$('cc').value=c;mode();prices();paint()}
const start=d=>{if(d?.s){s=d.s;$('zoom').value=s.z;$('name').value=d.n||'';$('ct').value=d.ct||'';$('cd').value=d.cd||''}fill();LIVE?visit():route()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({s,n:$('name').value,ct:$('ct').value,cd:$('cd').value}));hot?.ready?hot.ready(start):start(hot?.data);
Promise.all(['বিজয়','A'].map(x=>document.fonts.load('600 72px "Anek Bangla"',x))).then(paint,()=>{});
}
