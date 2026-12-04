(function(){
'use strict';
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function R(s){var x=s*9301+49297;return function(){x=(x*1664525+1013904223)%4294967296;return x/4294967296}}
/* ---------- fotos de exemplo (desenhadas) ---------- */
var PAL=[['#2a0f14','#7a222b','#d5a45a'],['#0f2a21','#234B3A','#e8c987'],['#1d1210','#5a2a1c','#f0b36a'],['#241018','#922B35','#f6d9a8'],['#0d1f2a','#1f4a5a','#f3d49a']];
function samplePhoto(seed,w,h,pal){
 var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d'),r=R(seed+3),p=PAL[(pal!=null?pal:seed)%PAL.length];
 var bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,p[0]);bg.addColorStop(.6,p[1]);bg.addColorStop(1,p[0]);g.fillStyle=bg;g.fillRect(0,0,w,h);
 for(var i=0;i<34;i++){var x=r()*w,y=r()*h*.85,s=(.018+r()*.06)*Math.max(w,h);var rg=g.createRadialGradient(x,y,0,x,y,s);rg.addColorStop(0,'rgba(255,214,140,'+(.25+r()*.5)+')');rg.addColorStop(1,'rgba(255,214,140,0)');g.fillStyle=rg;g.beginPath();g.arc(x,y,s,0,7);g.fill()}
 var tx=w*(.3+r()*.4),base=h*.86,th=h*(.55+r()*.12),tw=th*.52;
 for(var k=0;k<5;k++){var yy=base-th+k*th*.19,ww=tw*(.38+k*.17);g.fillStyle=k%2?'#143826':'#1b4a32';g.beginPath();g.moveTo(tx,yy-th*.12);g.lineTo(tx+ww/2,yy+th*.2);g.lineTo(tx-ww/2,yy+th*.2);g.closePath();g.fill()}
 for(var j=0;j<46;j++){var a=r(),b=r(),ly=base-th+b*th*.92,lw=tw*(.12+b*.62);var lx=tx+(a-.5)*lw;g.fillStyle=j%3?'#ffd98a':(j%2?'#ff8a8a':'#fff1c9');g.shadowColor='#ffd98a';g.shadowBlur=10;g.beginPath();g.arc(lx,ly,Math.max(2,w*.006),0,7);g.fill()}
 g.shadowBlur=0;g.fillStyle='#ffd36a';g.shadowColor='#ffd36a';g.shadowBlur=24;g.beginPath();for(var q=0;q<10;q++){var ang=q*Math.PI/5-Math.PI/2,rad=q%2?w*.014:w*.034;g.lineTo(tx+Math.cos(ang)*rad,base-th-h*.04+Math.sin(ang)*rad)}g.closePath();g.fill();g.shadowBlur=0;
 var gifts=[['#922B35','#D5B77B'],['#F8F2E8','#922B35'],['#234B3A','#D5B77B']];
 for(var m=0;m<3;m++){var gw=w*(.12+r()*.07),gh=gw*(.8+r()*.4),gx=tx-tw*.6+m*gw*1.25+r()*20,gy=base+h*.01-gh+(r()*6);g.fillStyle=gifts[m][0];g.fillRect(gx,gy,gw,gh);g.fillStyle=gifts[m][1];g.fillRect(gx+gw*.44,gy,gw*.12,gh);g.fillRect(gx,gy+gh*.4,gw,gh*.1)}
 var fl=g.createLinearGradient(0,base,0,h);fl.addColorStop(0,'rgba(0,0,0,0)');fl.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=fl;g.fillRect(0,base-10,w,h-base+10);
 var vg=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=vg;g.fillRect(0,0,w,h);
 return c}
function clone(src,w,h){var c=document.createElement('canvas');c.width=w||src.width;c.height=h||src.height;c.getContext('2d').drawImage(src,0,0,c.width,c.height);return c}
/* ---------- filtros ---------- */
var FILTERS={
 none:{n:'Original'},
 dourado:{n:'Natal Dourado',f:function(r,g,b){var l=.3*r+.59*g+.11*b;r=r*1.06+14;g=g*1.0+5;b=b*.86-6;r=r+(l/255)*10;var c=1.04;r=(r-128)*c+128;g=(g-128)*c+128;b=(b-128)*c+128;var t=Math.max(0,(l-170)/85)*16;r+=t;g+=t*.65;return[r*1.02,g*1.0,b*.97]}},
 classico:{n:'Natal Clássico',f:function(r,g,b){var l=.3*r+.59*g+.11*b;var s=1.22;r=l+(r-l)*s;g=l+(g-l)*s;b=l+(b-l)*s;var rd=Math.max(0,r-Math.max(g,b))/255;r+=rd*18;g+=Math.max(0,g-r)/255*10;var c=1.08;r=(r-128)*c+128;g=(g-128)*c+128;b=(b-128)*c+128;if(l<80){g+=4;b+=1}return[r,g,b]}}
};
function applyFilter(src,key){var c=clone(src);var F=FILTERS[key];if(!F||!F.f)return c;var g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height),p=d.data;for(var i=0;i<p.length;i+=4){var o=F.f(p[i],p[i+1],p[i+2]);p[i]=o[0]<0?0:o[0]>255?255:o[0];p[i+1]=o[1]<0?0:o[1]>255?255:o[1];p[i+2]=o[2]<0?0:o[2]>255?255:o[2]}g.putImageData(d,0,0);if(FRAMES[key])FRAMES[key](g,c.width,c.height);return c}

/* ---------- molduras de Natal (enfeites desenhados) ---------- */
function bow(g,x,y,sz,c1,c2){g.save();g.translate(x,y);[-1,1].forEach(function(d){g.save();g.rotate(d*.45);g.fillStyle=c1;g.beginPath();g.ellipse(d*sz*.55,0,sz*.62,sz*.34,0,0,7);g.fill();g.fillStyle=c2;g.beginPath();g.ellipse(d*sz*.55,0,sz*.38,sz*.17,0,0,7);g.fill();g.restore()});g.fillStyle=c1;g.beginPath();g.arc(0,0,sz*.2,0,7);g.fill();g.fillStyle=c1;[-1,1].forEach(function(d){g.save();g.rotate(d*.25);g.fillRect(-sz*.12+d*sz*.08,sz*.1,sz*.24,sz*.9);g.restore()});g.restore()}
function holly(g,x,y,sz,a){g.save();g.translate(x,y);g.rotate(a);for(var i=-2;i<=2;i++){g.save();g.rotate(i*.55);g.fillStyle=i%2?'#1c5a3a':'#2a7a4c';g.beginPath();g.ellipse(0,-sz*.75,sz*.26,sz*.8,0,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=sz*.03;g.beginPath();g.moveTo(0,-sz*.1);g.lineTo(0,-sz*1.4);g.stroke();g.restore()}g.fillStyle='#c4202e';[[-.22,.12],[.2,.14],[0,.34]].forEach(function(p){g.beginPath();g.arc(p[0]*sz,p[1]*sz,sz*.2,0,7);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(p[0]*sz-sz*.06,p[1]*sz-sz*.07,sz*.05,0,7);g.fill();g.fillStyle='#c4202e'});g.restore()}
function lights(g,w,y0,amp,n,cols,s){g.strokeStyle='#2a2a2a';g.lineWidth=2*s;g.beginPath();for(var i=0;i<=n*8;i++){var t=i/(n*8),x=t*w,y=y0+Math.abs(Math.sin(t*Math.PI*n))*amp;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
 for(var k=0;k<n*2;k++){var t2=(k+.5)/(n*2),x2=t2*w,y2=y0+Math.abs(Math.sin(t2*Math.PI*n))*amp+8*s,c=cols[k%cols.length];var rg=g.createRadialGradient(x2,y2,0,x2,y2,26*s);rg.addColorStop(0,c);rg.addColorStop(.25,c);rg.addColorStop(1,'rgba(255,255,255,0)');g.globalAlpha=.55;g.fillStyle=rg;g.beginPath();g.arc(x2,y2,26*s,0,7);g.fill();g.globalAlpha=1;g.fillStyle=c;g.beginPath();g.ellipse(x2,y2,6*s,9*s,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(x2-2*s,y2-3*s,2*s,0,7);g.fill()}}
function snow(g,w,h,s,seed,n){var r=R(seed);for(var i=0;i<n;i++){g.fillStyle='rgba(255,255,255,'+(.3+r()*.55)+')';g.beginPath();g.arc(r()*w,r()*h,(1.5+r()*4)*s,0,7);g.fill()}}
var FRAMES={
 dourado:function(g,w,h){var s=Math.min(w,h)/900,r=R(21);
  g.strokeStyle='#D5B77B';g.lineWidth=7*s;g.strokeRect(18*s,18*s,w-36*s,h-36*s);g.lineWidth=2*s;g.strokeRect(36*s,36*s,w-72*s,h-72*s);
  var n=Math.round(w/(34*s));for(var i=0;i<=n;i++){var t=i/n,x=t*w,y=52*s+Math.sin(t*Math.PI*3)*20*s;for(var q=0;q<5;q++){var a=(r()-.5)*2.2;g.strokeStyle=q%2?'#174a31':'#236b45';g.lineWidth=4*s;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.sin(a)*34*s,y+Math.cos(a)*30*s);g.stroke()}}
  for(var j=1;j<n;j+=3){var tj=j/n,xj=tj*w,yj=52*s+Math.sin(tj*Math.PI*3)*20*s+8*s,bg=g.createRadialGradient(xj-4*s,yj-4*s,1,xj,yj,14*s);bg.addColorStop(0,'#fff3c9');bg.addColorStop(.4,'#D5B77B');bg.addColorStop(1,'#8a6a2c');g.fillStyle=bg;g.beginPath();g.arc(xj,yj,13*s,0,7);g.fill()}
  lights(g,w,84*s,26*s,4,['#ffd98a','#fff1c9','#ffc86a'],s);
  bow(g,w*.1,h-78*s,46*s,'#D5B77B','#f3e2b4');bow(g,w*.9,h-78*s,46*s,'#D5B77B','#f3e2b4');snow(g,w,h,s,5,70);
  var vg=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.max(w,h)*.8);vg.addColorStop(0,'rgba(80,40,0,0)');vg.addColorStop(1,'rgba(80,40,0,.28)');g.fillStyle=vg;g.fillRect(0,0,w,h)},
 classico:function(g,w,h){var s=Math.min(w,h)/900;
  g.fillStyle='#922B35';var b=26*s;g.fillRect(0,0,w,b);g.fillRect(0,h-b,w,b);g.fillRect(0,0,b,h);g.fillRect(w-b,0,b,h);
  g.strokeStyle='#F8F2E8';g.lineWidth=3*s;g.setLineDash([2*s,9*s]);g.lineCap='round';g.strokeRect(b*.5,b*.5,w-b,h-b);g.setLineDash([]);g.strokeStyle='#D5B77B';g.lineWidth=2.5*s;g.strokeRect(b+6*s,b+6*s,w-2*b-12*s,h-2*b-12*s);
  lights(g,w,b+10*s,30*s,5,['#ff5a5a','#ffd45a','#5ad98a','#6aa8ff'],s);
  holly(g,64*s,h-64*s,52*s,.9);holly(g,w-64*s,h-64*s,52*s,-.9);holly(g,64*s,110*s,40*s,2.4);holly(g,w-64*s,110*s,40*s,-2.4);
  bow(g,w/2,h-46*s,50*s,'#c4202e','#e85a63');snow(g,w,h,s,9,60)}
};
/* ---------- capas ---------- */
function ornament(g,w,h){g.strokeStyle='#D5B77B';g.lineWidth=Math.max(2,w*.004);var m=w*.06;g.strokeRect(m,m,w-2*m,h-2*m);g.lineWidth=1;g.strokeRect(m*1.5,m*1.5,w-3*m,h-3*m);
 function holly(x,y,s,a){g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#234B3A';for(var i=-1;i<=1;i++){g.save();g.rotate(i*.7);g.beginPath();g.ellipse(0,-s*.6,s*.28,s*.7,0,0,7);g.fill();g.restore()}g.fillStyle='#D5B77B';g.beginPath();g.arc(-s*.15,s*.05,s*.14,0,7);g.arc(s*.18,s*.08,s*.14,0,7);g.fill();g.restore()}
 holly(m*1.9,m*1.9,w*.07,-.6);holly(w-m*1.9,m*1.9,w*.07,.6);holly(m*1.9,h-m*1.9,w*.07,-2.5);holly(w-m*1.9,h-m*1.9,w*.07,2.5)}
function graphicBg(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');g.fillStyle='#922B35';g.fillRect(0,0,w,h);var r=R(11);for(var i=0;i<90;i++){g.fillStyle='rgba(213,183,123,'+(.05+r()*.18)+')';g.beginPath();g.arc(r()*w,r()*h,1+r()*3,0,7);g.fill()}ornament(g,w,h);return c}
function coverEl(mode,title,sub,photo,cls){
 var d=document.createElement('div');d.className=cls||'cover';
 if(mode==='foto'){var c=clone(photo);c.className='bg';d.appendChild(c);var t=document.createElement('div');t.className='ct';t.innerHTML='<div class="in"><small>Natal 2026</small><h'+(cls==='acov'?'1':'2')+'>'+esc(title)+'</h'+(cls==='acov'?'1':'2')+'><p>'+esc(sub)+'</p></div>';d.appendChild(t)}
 else{d.classList.add('gf');var gb=graphicBg(cls==='acov'?1200:600,cls==='acov'?900:800);gb.className='bg';d.appendChild(gb);var t2=document.createElement('div');t2.className=(cls==='acov'?'ct':'gt');t2.innerHTML='<div class="in"><small>Natal 2026</small><div class="ln"></div><h'+(cls==='acov'?'1':'2')+'>'+esc(title)+'</h'+(cls==='acov'?'1':'2')+'><div class="ln"></div><p>'+esc(sub)+'</p></div>';d.appendChild(t2)}
 return d}
/* ---------- estado do álbum de exemplo ---------- */
var WHO=['Marina','Tia Lúcia','Rafael','Vovó Dora','Camila','João Pedro','Tio Beto','Marina','Camila'];
var CAPS=['Chegamos na hora da árvore! 🎄','Vovó caprichando na ceia','Quem ganhou o presente? 🎁','A família toda reunida','Nossa árvore esse ano','Brinde de Natal!','Foto oficial (a 7ª tentativa)','Luzinhas e muita risada','O melhor Natal ❤️'];
var DIMS=[[900,1125],[1000,750],[900,900],[900,1200],[1000,750],[900,900],[900,1125],[1000,750],[900,1200]];
var ST,ME=localStorage.getItem('cvn_name')||'';
function load(){try{ST=JSON.parse(localStorage.getItem('cvn_demo2')||'null')}catch(e){ST=null}if(!ST){ST={photos:[],mode:'foto',cover:'foto'};for(var i=0;i<9;i++)ST.photos.push({id:'p'+i,who:WHO[i],cap:CAPS[i],seed:i+1,pal:i,w:DIMS[i][0],h:DIMS[i][1],days:i,base:2+((i*7)%11),likes:[],cms:i%3===0?[{id:'c'+i,who:'Marina',t:'Que foto linda!'}]:[]})}}
function save(){try{localStorage.setItem('cvn_demo2',JSON.stringify(ST,function(k,v){return k==='canvas'?undefined:v}))}catch(e){}}
var cache={};function imgOf(p){if(p.canvas)return p.canvas;var k=p.id;if(!cache[k])cache[k]=applyFilter(samplePhoto(p.seed,p.w,p.h,p.pal),p.filter||'none');return cache[k]}
function ago(p){return p.days===0?'hoje':p.days===1?'ontem':'há '+p.days+' dias'}
function nLikes(p){return p.base+(p.likes.indexOf('eu')>-1?1:0)}
function toast(m){var t=$('toast');t.textContent=m;t.className='toast on';clearTimeout(toast.h);toast.h=setTimeout(function(){t.className='toast'},2600)}
function ask(cb){if(ME){cb();return}
 sheet('<h3>Como você quer aparecer?</h3><div class="sub">Digite o nome que os outros vão ver. Não precisa de conta.</div><input class="field" id="nm" maxlength="30" placeholder="Seu nome" autocomplete="given-name"><button class="btn" style="width:100%" id="nmok">Continuar</button>');
 setTimeout(function(){var i=$('nm');i&&i.focus()},100);$('nmok').onclick=function(){var v=$('nm').value.trim();if(!v){$('nm').focus();return}ME=v;localStorage.setItem('cvn_name',v);close();cb()}}
/* ---------- sheet ---------- */
function sheet(h){$('sheet').innerHTML=h;$('ovS').className='ov on'}
function close(){$('ovS').className='ov'}
$('ovS').onclick=function(e){if(e.target===$('ovS'))close()};
/* ---------- landing ---------- */
function landing(){
 var hv=$('hv');if(hv.dataset.d)return;hv.dataset.d=1;
 var a=samplePhoto(2,600,780,1),b=samplePhoto(5,600,600,3),c=samplePhoto(4,500,700,0);
 function ph(cv,s){var d=document.createElement('div');d.className='ph';d.style.cssText=s;d.appendChild(cv);hv.appendChild(d)}
 ph(a,'left:6%;top:30px;width:57%;height:74%;transform:rotate(-4deg)');ph(c,'right:2%;top:150px;width:44%;height:52%;transform:rotate(5deg)');ph(b,'left:26%;bottom:0;width:42%;height:34%;transform:rotate(-1.5deg)');
 hv.insertAdjacentHTML('beforeend','<div class="tag" style="left:0;bottom:90px">❤️ 24 curtidas</div><div class="tag" style="right:4%;top:60px">📷 Postado por Marina</div>');
 $('cvA').appendChild(coverEl('foto','Natal da Família Souza','24 de dezembro de 2026',samplePhoto(3,600,800,3)));
 $('cvB').appendChild(coverEl('grafica','Natal da Família Souza','24 de dezembro de 2026'));
 var base=samplePhoto(8,700,440,2);['fo','fc'].forEach(function(id,i){var f=applyFilter(base,i?'classico':'dourado'),t=$(id);t.width=700;t.height=440;t.getContext('2d').drawImage(f,0,0)})}
/* ---------- álbum ---------- */
var VIEW='grade',CUR=0;
function album(){
 load();var cv=ST.cover;$('acov').replaceWith(coverEl(cv,'Natal da Família Souza','24 de dezembro de 2026 · Reunimos aqui as fotos de todo mundo. Postem à vontade!',samplePhoto(3,1200,900,3),'acov'));var n=document.querySelector('.acov');n.id='acov';
 var tg=document.createElement('button');tg.className='ibtn';tg.style.cssText='position:absolute;left:14px;top:14px;z-index:6;font-size:12px;width:auto;padding:0 14px;font-weight:700;background:rgba(255,255,255,.92);color:#922B35';tg.textContent=cv==='foto'?'Ver capa gráfica':'Ver capa com foto';tg.onclick=function(){ST.cover=cv==='foto'?'grafica':'foto';save();album()};n.appendChild(tg);
 render()}
function render(){
 var P=ST.photos,tl=0,tc=0;P.forEach(function(p){tl+=nLikes(p);tc+=p.cms.length});
 $('stats').innerHTML='<span><b>'+P.length+'</b> fotos</span><span><b>'+tl+'</b> curtidas</span><span><b>'+tc+'</b> comentários</span>';
 $('mG').className=VIEW==='grade'?'on':'';$('mP').className=VIEW==='posts'?'on':'';
 var F=$('feed');F.innerHTML='';
 if(!P.length){F.innerHTML='<p style="text-align:center;padding:50px 0;color:#8a7f79">Nenhuma foto ainda. Seja o primeiro a postar!</p>';return}
 if(VIEW==='grade'){var g=document.createElement('div');g.className='grid';P.forEach(function(p,i){var d=document.createElement('div');d.className='gi';var c=document.createElement('canvas');var s=imgOf(p),sz=Math.min(s.width,s.height);c.width=c.height=360;var x=c.getContext('2d');x.drawImage(s,(s.width-sz)/2,(s.height-sz)/2,sz,sz,0,0,360,360);d.appendChild(c);d.insertAdjacentHTML('beforeend','<span class="lk">♥ '+nLikes(p)+'</span>');d.onclick=function(){openV(i)};g.appendChild(d)});F.appendChild(g)}
 else P.forEach(function(p,i){F.appendChild(postEl(p,i))})}
function postEl(p,i){
 var d=document.createElement('article');d.className='post';var on=p.likes.indexOf('eu')>-1;
 d.innerHTML='<div class="ph2"><div class="av">'+esc(p.who[0])+'</div><div><b>'+esc(p.who)+'</b><span>'+ago(p)+'</span></div></div><div class="img"></div><div class="acts"><button class="heart '+(on?'on':'')+'">'+(on?'♥':'♡')+' '+nLikes(p)+'</button><button class="cmb">💬 '+p.cms.length+'</button><div class="sp"></div><button class="dl">⬇</button>'+(p.who===ME?'<button class="del xbtn">Excluir</button>':'')+'<button class="shb" style="color:#922B35">Compartilhar</button></div>'+(p.cap?'<div class="cap"><b>'+esc(p.who)+'</b>'+esc(p.cap)+'</div>':'')+'<div class="cms"></div><div class="cin"><input placeholder="Escreva um comentário…" maxlength="200"><button class="btn sm">Enviar</button></div>';
 var s=imgOf(p),c=clone(s,Math.min(s.width,900),Math.round(s.height*Math.min(s.width,900)/s.width));d.querySelector('.img').appendChild(c);d.querySelector('.img').onclick=function(){openV(i)};
 d.querySelector('.heart').onclick=function(){ask(function(){toggleLike(i);render()})};
 d.querySelector('.dl').onclick=function(){download(p)};var db=d.querySelector('.del');if(db)db.onclick=function(){delSheet(p)};d.querySelector('.shb').onclick=function(){shareSheet(i)};
 var cm=d.querySelector('.cms');function drawC(){cm.innerHTML=p.cms.map(function(c,k){return '<div class="cm"><b>'+esc(c.who)+'</b><span>'+esc(c.t)+'</span>'+(c.who===ME?'<button class="x" data-k="'+k+'">excluir</button>':'')+'</div>'}).join('')}drawC();
 cm.onclick=function(e){var k=e.target.getAttribute&&e.target.getAttribute('data-k');if(k!=null){p.cms.splice(+k,1);save();render()}};
 var inp=d.querySelector('.cin input');function send(){var v=inp.value.trim();if(!v)return;ask(function(){p.cms.push({who:ME,t:v});save();render()})}d.querySelector('.cin .btn').onclick=send;inp.onkeydown=function(e){if(e.key==='Enter')send()};
 return d}
function delSheet(p){sheet('<h3>Excluir esta foto?</h3><div class="sub">A foto some do álbum para todo mundo. Essa ação não pode ser desfeita.</div><button class="btn" style="width:100%" id="dy">Sim, excluir</button><button class="btn o" style="width:100%;margin-top:8px" id="dn">Cancelar</button>');$('dn').onclick=close;$('dy').onclick=function(){var k=ST.photos.indexOf(p);if(k>-1)ST.photos.splice(k,1);save();close();render();toast('Foto excluída')}}
function toggleLike(i){var p=ST.photos[i],k=p.likes.indexOf('eu');if(k>-1)p.likes.splice(k,1);else p.likes.push('eu');save()}
$('mG').onclick=function(){VIEW='grade';render()};$('mP').onclick=function(){VIEW='posts';render()};
/* ---------- visualizador ---------- */
function openV(i){CUR=i;$('vw').className='vw on';drawV()}
function drawV(){var p=ST.photos[CUR],vc=$('vc'),old=vc.querySelector('canvas');if(old)old.remove();var s=imgOf(p),k=Math.min(1,1600/Math.max(s.width,s.height)),c=clone(s,Math.round(s.width*k),Math.round(s.height*k));vc.insertBefore(c,vc.firstChild);
 $('vav').textContent=p.who[0];$('vwho').textContent=p.who;$('vdate').textContent=ago(p);$('vcap').textContent=p.cap||'';$('vln').textContent=nLikes(p);$('vcn').textContent=p.cms.length;var on=p.likes.indexOf('eu')>-1;$('vlk').className=on?'on':'';$('vlk').firstChild.textContent=on?'♥ ':'♡ '}
$('vx').onclick=function(){$('vw').className='vw';render()};
$('vl').onclick=function(){CUR=(CUR+ST.photos.length-1)%ST.photos.length;drawV()};$('vr').onclick=function(){CUR=(CUR+1)%ST.photos.length;drawV()};
$('vlk').onclick=function(){ask(function(){toggleLike(CUR);drawV()})};
$('vcm').onclick=function(){$('vw').className='vw';VIEW='posts';render();setTimeout(function(){var a=document.querySelectorAll('.post')[CUR];a&&a.scrollIntoView({block:'center'})},50)};
$('vdl').onclick=function(){download(ST.photos[CUR])};$('vsh').onclick=function(){shareSheet(CUR)};
var tx0=null;$('vc').addEventListener('touchstart',function(e){tx0=e.touches[0].clientX},{passive:true});$('vc').addEventListener('touchend',function(e){if(tx0==null)return;var dx=e.changedTouches[0].clientX-tx0;if(Math.abs(dx)>50)(dx<0?$('vr'):$('vl')).click();tx0=null});
document.addEventListener('keydown',function(e){if($('vw').className.indexOf('on')<0)return;if(e.key==='ArrowRight')$('vr').click();if(e.key==='ArrowLeft')$('vl').click();if(e.key==='Escape')$('vx').click()});
/* ---------- download e compartilhar ---------- */
function blobOf(c,type){return new Promise(function(res){c.toBlob(res,type||'image/jpeg',.95)})}
function saveBlob(b,name){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)}
function download(p){blobOf(imgOf(p)).then(function(b){saveBlob(b,'natal-'+p.id+'.jpg');toast('Foto baixada')})}
function fit(src,W,H,mode){var c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d');
 var sc=Math.max(W/src.width,H/src.height);g.filter='blur(30px)';g.drawImage(src,(W-src.width*sc)/2,(H-src.height*sc)/2,src.width*sc,src.height*sc);g.filter='none';g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,0,W,H);
 var s2=Math.min(W/src.width,H/src.height);var w=src.width*s2,h=src.height*s2;g.drawImage(src,(W-w)/2,(H-h)/2,w,h);return c}
function storyFull(src){return fit(src,1080,1920)}
function storyFrame(src,title){var W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d');g.fillStyle='#922B35';g.fillRect(0,0,W,H);var r=R(5);for(var i=0;i<120;i++){g.fillStyle='rgba(213,183,123,'+(.05+r()*.15)+')';g.beginPath();g.arc(r()*W,r()*H,1+r()*3,0,7);g.fill()}
 ornament(g,W,H);var pw=820,ph=1060,px=(W-pw)/2,py=300;g.save();g.beginPath();g.roundRect?g.roundRect(px,py,pw,ph,36):g.rect(px,py,pw,ph);g.clip();var sc=Math.max(pw/src.width,ph/src.height);g.drawImage(src,px+(pw-src.width*sc)/2,py+(ph-src.height*sc)/2,src.width*sc,src.height*sc);g.restore();g.strokeStyle='#D5B77B';g.lineWidth=5;g.beginPath();g.roundRect?g.roundRect(px,py,pw,ph,36):g.rect(px,py,pw,ph);g.stroke();
 g.textAlign='center';g.fillStyle='#D5B77B';g.font='600 30px Inter, sans-serif';g.fillText('N A T A L   2 0 2 6',W/2,220);g.fillStyle='#F8F2E8';g.font='700 66px "Playfair Display", Lora, serif';wrap(g,title||'Feliz Natal',W/2,1500,860,78);return c}
function wrap(g,t,x,y,mw,lh){var w=t.split(' '),l='',L=[];w.forEach(function(a){var tt=l?l+' '+a:a;if(g.measureText(tt).width>mw&&l){L.push(l);l=a}else l=tt});L.push(l);L.forEach(function(s,i){g.fillText(s,x,y+i*lh)})}
function shareCanvas(c,name,text){return blobOf(c).then(function(b){var f=new File([b],name,{type:'image/jpeg'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){return navigator.share({files:[f],text:text||''}).then(function(){toast('Pronto! Revise e publique no app')},function(e){if(e&&e.name!=='AbortError'){saveBlob(b,name);toast('Imagem baixada. Abra o Instagram e escolha a foto')}})}
 saveBlob(b,name);toast('Imagem baixada. Abra o Instagram e escolha a foto')})}
function shareSheet(i){var p=ST.photos[i];
 sheet('<h3>Compartilhar</h3><div class="sub">Você revisa e confirma a publicação no próprio Instagram. Sem logo e sem marca d\'água.</div>'+
 '<button class="opt" data-a="st"><i>◉</i><div><b>Instagram Stories</b><span>Formato vertical 9:16</span></div></button>'+
 '<button class="opt" data-a="fd"><i>▦</i><div><b>Instagram Feed</b><span>Retrato 4:5, quadrado 1:1 ou original</span></div></button>'+
 '<button class="opt" data-a="ca"><i>❏</i><div><b>Carrossel de fotos</b><span>Escolha várias fotos em sequência</span></div></button>'+
 '<button class="opt" data-a="ph"><i>📱</i><div><b>Compartilhar pelo celular</b><span>WhatsApp, Instagram e outros apps</span></div></button>'+
 '<button class="opt" data-a="dl"><i>⬇</i><div><b>Baixar imagem</b><span>Salva a foto original</span></div></button>');
 $('sheet').onclick=function(e){var b=e.target.closest('.opt');if(!b)return;var a=b.dataset.a;if(a==='st')storySheet(i);else if(a==='fd')feedSheet(i);else if(a==='ca')carSheet(i);else if(a==='ph'){close();shareCanvas(imgOf(p),'natal.jpg',p.cap)}else if(a==='dl'){close();download(p)}}}
function previewBox(c){return '<div class="prev" id="pv"></div>'}
function storySheet(i){var p=ST.photos[i],mode='full',s=imgOf(p);
 sheet('<h3>Stories</h3><div class="sub">Escolha o formato</div><div class="chips"><button class="chip on" data-m="full">Tela cheia</button><button class="chip" data-m="frame">Moldura de Natal</button></div><div class="prev" id="pv"></div><button class="btn" style="width:100%" id="go">Compartilhar no Stories</button><button class="btn o" style="width:100%;margin-top:8px" id="sv">Só baixar a imagem</button>');
 var cur;function draw(){cur=mode==='full'?storyFull(s):storyFrame(s,'Natal da Família Souza');var pv=$('pv');pv.innerHTML='';cur.style.cssText='height:300px;width:auto;border-radius:14px';pv.appendChild(cur)}draw();
 $('sheet').onclick=function(e){var c=e.target.closest('.chip');if(c){mode=c.dataset.m;[].forEach.call(document.querySelectorAll('.chip'),function(x){x.className='chip'+(x===c?' on':'')});draw()}};
 $('go').onclick=function(){shareCanvas(cur,'natal-story.jpg',p.cap)};$('sv').onclick=function(){blobOf(cur).then(function(b){saveBlob(b,'natal-story.jpg');toast('Imagem baixada')})}}
function feedSheet(i){var p=ST.photos[i],fm='45',s=imgOf(p);
 sheet('<h3>Feed</h3><div class="sub">Escolha a proporção</div><div class="chips"><button class="chip on" data-m="45">Retrato 4:5</button><button class="chip" data-m="11">Quadrado 1:1</button><button class="chip" data-m="or">Original</button></div><div class="prev" id="pv"></div><button class="btn" style="width:100%" id="go">Compartilhar no Feed</button><button class="btn o" style="width:100%;margin-top:8px" id="cp">Copiar legenda</button>');
 var cur;function draw(){cur=fm==='45'?fit(s,1080,1350):fm==='11'?fit(s,1080,1080):clone(s);var pv=$('pv');pv.innerHTML='';cur.style.cssText='max-height:300px;width:auto;border-radius:14px';pv.appendChild(cur)}draw();
 $('sheet').onclick=function(e){var c=e.target.closest('.chip');if(c){fm=c.dataset.m;[].forEach.call(document.querySelectorAll('.chip'),function(x){x.className='chip'+(x===c?' on':'')});draw()}};
 $('go').onclick=function(){shareCanvas(cur,'natal-feed.jpg',p.cap)};
 $('cp').onclick=function(){var t=(p.cap||'')+' #Natal';(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){toast('Legenda copiada')},function(){toast('Não foi possível copiar')})}}
function carSheet(i){var sel=[i];
 function draw(){sheet('<h3>Carrossel</h3><div class="sub">Toque nas fotos na ordem em que quer postar (até 10)</div><div class="grid" id="cg" style="margin-bottom:14px"></div><button class="btn" style="width:100%" id="go">Compartilhar '+sel.length+' foto'+(sel.length>1?'s':'')+'</button><div class="sub" style="margin-top:10px">Se o seu celular não abrir o Instagram direto, as fotos são baixadas na ordem escolhida.</div>');
  var g=$('cg');ST.photos.forEach(function(p,k){var d=document.createElement('div');d.className='gi';var c=document.createElement('canvas'),s=imgOf(p),z=Math.min(s.width,s.height);c.width=c.height=240;c.getContext('2d').drawImage(s,(s.width-z)/2,(s.height-z)/2,z,z,0,0,240,240);d.appendChild(c);var o=sel.indexOf(k);if(o>-1)d.insertAdjacentHTML('beforeend','<span class="lk" style="background:#922B35;left:auto;right:8px;top:8px;bottom:auto">'+(o+1)+'</span>');d.onclick=function(){var q=sel.indexOf(k);if(q>-1)sel.splice(q,1);else if(sel.length<10)sel.push(k);if(!sel.length)sel=[k];draw()};g.appendChild(d)});
  $('go').onclick=function(){Promise.all(sel.map(function(k,n){return blobOf(fit(imgOf(ST.photos[k]),1080,1350)).then(function(b){return new File([b],'natal-'+(n+1)+'.jpg',{type:'image/jpeg'})})})).then(function(fs){if(navigator.canShare&&navigator.canShare({files:fs}))return navigator.share({files:fs}).catch(function(){});fs.forEach(function(f,n){setTimeout(function(){saveBlob(f,f.name)},n*350)});toast('Fotos baixadas na ordem. Escolha-as no Instagram')})}}
 draw()}
/* ---------- upload (etapa 1: só na sessão) ---------- */
$('fab').onclick=function(){ask(uploadSheet)};
function uploadSheet(){var files=[],filt='none';
 sheet('<h3>Adicionar minhas fotos</h3><div class="sub">JPEG, PNG ou WebP, até 15 MB cada.</div><input type="file" id="fi" accept="image/jpeg,image/png,image/webp" multiple style="display:none"><button class="btn o" style="width:100%" id="pick">Escolher fotos da galeria</button><div class="fthumbs" id="th"></div><div class="sub"><b>Moldura de Natal</b> (opcional). Você vê antes de aplicar.</div><div class="chips" id="fch"><button class="chip on" data-f="none">Sem moldura</button><button class="chip" data-f="dourado">Natal Dourado</button><button class="chip" data-f="classico">Natal Clássico</button></div><input class="field" id="cap" maxlength="140" placeholder="Legenda (opcional)"><button class="btn" style="width:100%" id="up" disabled>Publicar</button><div class="sub" style="margin-top:8px" id="msg"></div>');
 var fi=$('fi');$('pick').onclick=function(){fi.click()};
 function thumbs(){var t=$('th');t.innerHTML='';files.forEach(function(im){var c=clone(im,Math.round(160*im.width/im.height),160);if(filt!=='none'){var f=applyFilter(im,filt);c=clone(f,c.width,160)}t.appendChild(c)});$('up').disabled=!files.length}
 fi.onchange=function(){var arr=[].slice.call(fi.files),bad=0;files=[];$('msg').textContent='';var n=0;arr.forEach(function(f){if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>15*1048576){bad++;if(++n===arr.length)fin();return}var im=new Image();im.onload=function(){var k=Math.min(1,2000/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);files.push(c);if(++n===arr.length)fin()};im.onerror=function(){bad++;if(++n===arr.length)fin()};im.src=URL.createObjectURL(f)});
  function fin(){thumbs();if(bad)$('msg').textContent=bad+' arquivo(s) ignorado(s): tipo ou tamanho inválido.'}};
 $('fch').onclick=function(e){var c=e.target.closest('.chip');if(!c)return;filt=c.dataset.f;[].forEach.call($('fch').children,function(x){x.className='chip'+(x===c?' on':'')});thumbs()};
 $('up').onclick=function(){var cap=$('cap').value.trim();files.forEach(function(im,k){var f=filt!=='none'?applyFilter(im,filt):im;ST.photos.unshift({id:'u'+Date.now()+k,who:ME,cap:cap,canvas:f,seed:0,w:f.width,h:f.height,days:0,base:0,likes:[],cms:[],filter:filt})});close();VIEW='posts';render();toast('Fotos publicadas (modo demonstração: ficam só neste aparelho)')}}
/* ---------- QR e link ---------- */
$('bShA').onclick=function(){var u=location.href;if(navigator.share)navigator.share({title:'Natal da Família Souza',url:u}).catch(function(){});else(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){toast('Link copiado')},function(){toast(u)})};
$('bQr').onclick=function(){toast('QR Code e cartão para imprimir: próxima etapa')};
/* ---------- rotas ---------- */
function route(){var h=location.hash||'#/';var isA=/^#\/a\//.test(h);document.body.className=isA?'alb':'';if(isA){window.scrollTo(0,0);album()}else if(h==='#/novo'){document.body.className='';landing();toast('Criação de álbum: próxima etapa')}else{landing()}}
window.addEventListener('hashchange',route);route();
})();
