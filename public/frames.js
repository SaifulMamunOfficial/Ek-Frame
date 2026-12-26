// নিজস্ব নকশার ফ্রেম ও মুখহীন নমুনা প্রতিকৃতি
const T=Math.PI*2;
const F=[
{id:'bijoy',c:'national',bg:'#0c4637',a:'#c4263b',b:'#fff',x:'#fff',h:'circle'},
{id:'boishakh',c:'festival',bg:'#f6efe3',a:'#8e3224',b:'#8e3224',x:'#8e3224',h:'circle'},
{id:'rokto',c:'social',bg:'#fff',a:'#a81f33',b:'#fff',x:'#fff',h:'box'},
{id:'milon',c:'campus',bg:'#1c2a42',a:'#c8a766',b:'#c8a766',x:'#f4ecdb',h:'arch'},
{id:'ekushey',c:'national',bg:'#17191c',a:'#c4263b',b:'#d9d9d6',x:'#fff',h:'circle'},
{id:'eid',c:'festival',bg:'#164450',a:'#dcbc6d',b:'#dcbc6d',x:'#f7f0dc',h:'arch'},
{id:'gach',c:'social',bg:'#e8efdd',a:'#3c6b35',b:'#3c6b35',x:'#2c5227',h:'box'},
{id:'nobin',c:'campus',bg:'#e3ab35',a:'#262c2e',b:'#262c2e',x:'#262c2e',h:'circle'},
{id:'shadhinota',c:'national',bg:'#7d1526',a:'#e7c067',b:'#f3dfb0',x:'#fff',h:'arch'},
{id:'puja',c:'festival',bg:'#8d1c2c',a:'#f0a52b',b:'#ffe3a8',x:'#fff6e2',h:'circle'},
{id:'borodin',c:'festival',bg:'#123c33',a:'#d9b25f',b:'#d9b25f',x:'#fbf5e6',h:'arch'},
{id:'nobborsho',c:'festival',bg:'#14213d',a:'#f2b84b',b:'#f2b84b',x:'#fff',h:'circle'},
{id:'shitbostro',c:'social',bg:'#1f4e6b',a:'#f3ece0',b:'#cfe3ee',x:'#fff',h:'box'},
{id:'nari',c:'social',bg:'#5a2a6e',a:'#e9b7d3',b:'#e9b7d3',x:'#fff',h:'circle'},
{id:'somaborton',c:'campus',bg:'#101d33',a:'#d8b35a',b:'#d8b35a',x:'#fff',h:'box'},
{id:'shikkhok',c:'campus',bg:'#234b3c',a:'#f4efe2',b:'#cfe0d2',x:'#f8f4e8',h:'arch'}];
const hole=(c,h)=>{if(h=='circle')c.arc(540,475,385,0,T);else if(h=='box')c.roundRect(110,110,860,730,70);else{c.moveTo(150,860);c.lineTo(150,490);c.arc(540,490,390,Math.PI,0);c.lineTo(930,860);c.closePath()}};
const dia=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r,y);c.lineTo(x,y+r);c.lineTo(x-r,y);c.fill()};
const fit=(c,s,y,size,w,col)=>{c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';do c.font=`600 ${size}px "Anek Bangla","Noto Sans Bengali",sans-serif`;while(c.measureText(s).width>w&&(size-=3)>20);c.fillText(s,540,y)};
const ART={
bijoy(c,f,ring){ring(425,22,f.a);for(let i=0;i<7;i++)ring(500+i*42,2,'#ffffff24')},
boishakh(c,f){for(let i=0;i<32;i++){if(i>12&&i<20)continue;c.save();c.translate(540,475);c.rotate(i*T/32);c.strokeStyle=f.a;c.lineWidth=5;c.beginPath();c.moveTo(0,-405);c.quadraticCurveTo(-46,-440,0,-480);c.quadraticCurveTo(46,-440,0,-405);c.stroke();dia(c,0,-442,8,f.a);c.restore()}c.strokeStyle=f.a;c.lineWidth=4;c.strokeRect(24,24,1032,1032)},
rokto(c,f){c.fillStyle=f.a;c.fillRect(0,880,1080,200)},
milon(c,f){c.strokeStyle=f.a;c.lineWidth=3;c.strokeRect(28,28,1024,1024);c.beginPath();c.moveTo(126,884);c.lineTo(126,490);c.arc(540,490,414,Math.PI,0);c.lineTo(954,884);c.closePath();c.stroke()},
ekushey(c,f,ring){c.fillStyle='#ffffff30';for(let i=0;i<20;i++){const h=260+Math.abs(9.5-i)*62;c.fillRect(i*56+2,900-h,10,h)}c.strokeStyle=f.a;c.lineWidth=20;c.beginPath();c.arc(540,475,420,Math.PI*1.15,Math.PI*1.85);c.stroke()},
eid(c,f){const star=(x,y,r)=>{c.fillStyle=f.a;c.beginPath();for(let i=0;i<10;i++){const q=i%2?r*.42:r,a=i*T/10-T/4;c.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}c.fill()};c.strokeStyle=f.a;c.lineWidth=3;for(const[x,y]of[[70,250],[180,120],[1010,250],[900,120]]){c.beginPath();c.moveTo(x,0);c.lineTo(x,y);c.stroke()}star(180,140,28);star(900,140,28);for(const x of[70,1010]){c.fillStyle=f.a;c.beginPath();c.arc(x,290,42,0,T);c.fill();c.fillStyle=f.bg;c.beginPath();c.arc(x+16,280,36,0,T);c.fill()}},
gach(c,f){const leaf=(x,y,r,k)=>{c.save();c.translate(x,y);c.rotate(r);c.fillStyle=k;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(34,-34,0,-88);c.quadraticCurveTo(-34,-34,0,0);c.fill();c.restore()};for(const m of[1,-1]){c.save();c.translate(m<0?1080:0,0);c.scale(m,1);c.strokeStyle=f.a;c.lineWidth=5;c.beginPath();c.moveTo(56,890);c.quadraticCurveTo(38,480,60,60);c.stroke();for(let i=0;i<9;i++)leaf(52,850-i*88,i%2?.75:-.65,i%3?f.a:'#7fa35f');c.restore()}},
nobin(c,f){for(let y=0;y<14;y++)for(let x=0;x<14;x++){c.fillStyle='#262c2e30';c.beginPath();c.arc(x*84-6,y*84-6,7,0,T);c.fill()}c.fillStyle=f.bg;c.fillRect(130,890,820,190)},
shadhinota(c,f){c.fillStyle='#ffffff14';for(let i=0;i<24;i++){c.beginPath();c.moveTo(540,490);c.arc(540,490,1000,i*T/24,i*T/24+T/48);c.fill()}c.strokeStyle=f.a;c.lineWidth=12;c.beginPath();c.moveTo(118,880);c.lineTo(118,490);c.arc(540,490,422,Math.PI,0);c.lineTo(962,880);c.stroke();for(const x of[60,1020])for(let i=0;i<9;i++)dia(c,x,110+i*92,i%2?10:17,f.a)},
puja(c,f){for(let i=0;i<40;i++){const a=i*T/40;if(a>T*.17&&a<T*.33)continue;const x=540+452*Math.cos(a),y=475+452*Math.sin(a);c.fillStyle=i%2?f.a:'#f7c65a';for(let k=0;k<8;k++){c.beginPath();c.arc(x+17*Math.cos(k*T/8),y+17*Math.sin(k*T/8),12,0,T);c.fill()}c.fillStyle='#c96a16';c.beginPath();c.arc(x,y,9,0,T);c.fill()}for(const[x,y]of[[0,0],[1080,0]])for(let r=60;r<230;r+=42){c.strokeStyle='#ffe3a866';c.lineWidth=5;c.setLineDash([3,15]);c.lineCap='round';c.beginPath();c.arc(x,y,r,0,T);c.stroke();c.setLineDash([])}},
borodin(c,f){c.fillStyle='#ffffff30';for(let i=0;i<70;i++){c.beginPath();c.arc(i*397%1080,i*613%1080,3+i%4,0,T);c.fill()}for(const m of[1,-1]){c.save();c.translate(m<0?1080:0,0);c.scale(m,1);c.fillStyle='#1f5c4c';for(let i=0;i<4;i++){c.beginPath();c.moveTo(66,600+i*66);c.lineTo(66+34+i*13,700+i*66);c.lineTo(66-34-i*13,700+i*66);c.fill()}c.restore();const x=m<0?1014:66;c.fillStyle=f.a;c.beginPath();for(let i=0;i<10;i++){const q=i%2?12:30,a=i*T/10-T/4;c.lineTo(x+q*Math.cos(a),590+q*Math.sin(a))}c.fill()}c.strokeStyle=f.a;c.lineWidth=4;c.beginPath();c.moveTo(126,884);c.lineTo(126,490);c.arc(540,490,414,Math.PI,0);c.lineTo(954,884);c.stroke()},
nobborsho(c,f){const cols=[f.a,'#ef6f5e','#7fd0c4','#fff'];[[110,130,100],[965,170,112],[90,800,80],[1000,790,86]].forEach(([x,y,r],n)=>{for(let i=0;i<16;i++){const a=i*T/16;c.strokeStyle=cols[(n+i%2)%4];c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x+r*.35*Math.cos(a),y+r*.35*Math.sin(a));c.lineTo(x+r*(i%2?.75:1)*Math.cos(a),y+r*(i%2?.75:1)*Math.sin(a));c.stroke()}});c.lineCap='butt';c.strokeStyle='#ffffff40';c.lineWidth=3;c.strokeRect(26,26,1028,1028)},
shitbostro(c,f){for(const y0 of[0,872])for(let y=0;y<4;y++)for(let x=0;x<27;x++){const on=y0?(x+y)%4==0||(x-y+40)%4==0:(x+y)%6<2;c.fillStyle=on?f.a:'#2b6485';c.save();c.translate(x*40+20,y0+y*27+14);c.beginPath();c.moveTo(-17,-10);c.lineTo(0,2);c.lineTo(17,-10);c.lineTo(17,2);c.lineTo(0,14);c.lineTo(-17,2);c.fill();c.restore()}c.fillStyle=f.bg;c.fillRect(0,905,1080,175)},
nari(c,f,ring){ring(412,4,f.a);const bloom=(x,y,r)=>{for(let i=0;i<6;i++){c.save();c.translate(x,y);c.rotate(i*T/6);c.fillStyle=i%2?f.a:'#d98fb9';c.beginPath();c.ellipse(0,-r*.58,r*.3,r*.52,0,0,T);c.fill();c.restore()}c.fillStyle='#f6d27a';c.beginPath();c.arc(x,y,r*.22,0,T);c.fill()};[[95,120,86],[210,60,50],[60,250,46],[985,800,86],[1030,680,48],[985,130,56],[92,800,56]].forEach(a=>bloom(...a))},
somaborton(c,f){c.strokeStyle=f.a;c.lineWidth=4;c.strokeRect(34,34,1012,1012);c.strokeRect(78,78,924,794);for(const[x,y,s]of[[540,64,1]]){c.fillStyle=f.bg;c.fillRect(420,20,240,80);c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=f.a;c.beginPath();c.moveTo(0,-38);c.lineTo(92,-6);c.lineTo(0,26);c.lineTo(-92,-6);c.fill();c.fillRect(66,-4,5,42);c.beginPath();c.arc(68,42,8,0,T);c.fill();c.restore()}for(const x of[56,1024])for(let i=0;i<8;i++)dia(c,x,150+i*92,7,f.a)},
shikkhok(c,f){c.strokeStyle='#ffffff22';c.lineWidth=2;for(let y=60;y<1080;y+=54){c.beginPath();c.moveTo(0,y);c.lineTo(1080,y);c.stroke()}c.strokeStyle='#b9824a';c.lineWidth=26;c.strokeRect(13,13,1054,1054);const book=(x,y,k)=>{c.fillStyle=k;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-34,y-24,x-58,y-6);c.lineTo(x-58,y+44);c.quadraticCurveTo(x-34,y+26,x,y+50);c.quadraticCurveTo(x+34,y+26,x+58,y+44);c.lineTo(x+58,y-6);c.quadraticCurveTo(x+34,y-24,x,y);c.fill();c.strokeStyle=f.bg;c.lineWidth=4;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+48);c.stroke()};book(130,130,f.a);book(950,130,'#f1c765')}};
function deco(c,f,title,name){
 if(f.img){c.drawImage(f.img,0,0,1080,1080);if(name){fit(c,name,1015,46,900,'#fff');c.lineJoin='round';c.lineWidth=10;c.strokeStyle='#262c2e';c.strokeText(name,540,1015);c.fillText(name,540,1015)}return}
 c.save();c.beginPath();c.rect(0,0,1080,1080);hole(c,f.h);c.clip('evenodd');c.fillStyle=f.bg;c.fillRect(0,0,1080,1080);
 ART[f.id](c,f,(q,w,k)=>{c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.arc(540,475,q,0,T);c.stroke()});
 c.restore();c.beginPath();hole(c,f.h);c.lineWidth=f.id=='bijoy'?10:6;c.strokeStyle=f.id=='bijoy'||f.id=='ekushey'?'#fff':f.a;c.stroke();
 if(f.id=='rokto'){c.save();c.translate(540,880);c.fillStyle=f.a;c.strokeStyle='#fff';c.lineWidth=10;c.beginPath();c.moveTo(0,-105);c.bezierCurveTo(34,-56,52,-34,52,-4);c.arc(0,-4,52,0,Math.PI);c.bezierCurveTo(-52,-34,-34,-56,0,-105);c.stroke();c.fill();c.restore();c.fillStyle=f.a;c.fillRect(0,925,1080,155)}
 const y=f.id=='rokto'?1003:978;fit(c,title,name?y-24:y,name?60:72,900,f.x);if(name)fit(c,name,y+36,40,900,f.b)}
const DEMO=[['#efe4d3','#cdb596','#bd8660','#2b2220','#2c676b'],['#dfe8e6','#9fb9b7','#94623f','#1d1919','#e4dccb'],['#ece5dc','#bfb0a0','#cf9d76','#38271f','#5a4566'],['#e4e8ed','#a9b5c2','#ab7552','#241d1c','#a4543f']].map(([g1,g2,skin,hair,top],i)=>{const d=document.createElement('canvas');d.width=d.height=1080;const c=d.getContext('2d');
const g=c.createRadialGradient(380,300,60,540,540,820);g.addColorStop(0,g1);g.addColorStop(1,g2);c.fillStyle=g;c.fillRect(0,0,1080,1080);
const e=(x,y,a,b,k)=>{c.fillStyle=k;c.beginPath();c.ellipse(x,y,a,b,0,0,T);c.fill()};
// চুলের পেছনের অংশ
if(i==0){c.fillStyle=hair;c.beginPath();c.moveTo(540,262);c.bezierCurveTo(330,262,345,470,352,640);c.quadraticCurveTo(352,800,420,850);c.lineTo(660,850);c.quadraticCurveTo(728,800,728,640);c.bezierCurveTo(735,470,750,262,540,262);c.fill()}
if(i==2){e(560,238,82,76,hair);e(540,440,168,176,hair)}
// গলা ও থুতনির ছায়া
c.fillStyle=skin;c.beginPath();c.moveTo(484,600);c.lineTo(596,600);c.lineTo(600,730);c.quadraticCurveTo(620,770,690,790);c.lineTo(540,900);c.lineTo(390,790);c.quadraticCurveTo(460,770,480,730);c.fill();
c.save();c.clip();e(540,622,112,92,'#00000026');c.restore();
// পোশাক
const w=c.createLinearGradient(250,760,860,1080);w.addColorStop(0,top);w.addColorStop(1,'#1c2426');c.fillStyle=top;c.beginPath();c.moveTo(446,762);c.quadraticCurveTo(470,880,540,884);c.quadraticCurveTo(610,880,634,762);c.bezierCurveTo(780,800,850,850,880,1080);c.lineTo(200,1080);c.bezierCurveTo(230,850,300,800,446,762);c.fill();c.globalAlpha=.3;c.fillStyle=w;c.fill();c.globalAlpha=1;
c.strokeStyle=i==1?'#b99a5a':'#ffffff55';c.lineWidth=7;c.beginPath();c.moveTo(446,762);c.quadraticCurveTo(470,880,540,884);c.quadraticCurveTo(610,880,634,762);c.stroke();
// কান ও মুখ
if(i%2){e(540,410,143,140,hair);e(408,500,20,34,skin);e(672,500,20,34,skin)}
const face=()=>{c.beginPath();c.moveTo(408,450);c.bezierCurveTo(408,250,672,250,672,450);c.bezierCurveTo(672,590,610,668,540,668);c.bezierCurveTo(470,668,408,590,408,450);c.closePath()};
c.fillStyle=skin;face();c.fill();c.save();face();c.clip();const q=c.createLinearGradient(420,0,690,0);q.addColorStop(0,'#ffffff24');q.addColorStop(.5,'#ffffff00');q.addColorStop(1,'#00000024');c.fillStyle=q;c.fillRect(380,240,320,450);c.restore();
// সামনের চুল
c.fillStyle=hair;c.beginPath();
if(i==0){c.moveTo(396,560);c.bezierCurveTo(396,440,470,400,600,330);c.bezierCurveTo(640,400,676,450,684,560);c.bezierCurveTo(710,330,650,268,540,268);c.bezierCurveTo(430,268,370,330,396,560)}
else if(i==2){c.moveTo(396,520);c.bezierCurveTo(410,420,470,370,540,352);c.bezierCurveTo(610,370,670,420,684,520);c.bezierCurveTo(716,330,640,268,540,268);c.bezierCurveTo(440,268,364,330,396,520)}
else{c.moveTo(398,478);c.bezierCurveTo(404,420,420,396,452,380);c.bezierCurveTo(530,398,610,384,644,366);c.bezierCurveTo(668,396,676,430,682,478);c.bezierCurveTo(712,330,664,246,556,246);c.bezierCurveTo(440,226,368,330,398,478)}
c.fill();return d});
