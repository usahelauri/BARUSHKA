(()=>{

'use strict';
const ink='#190a2e', milk='#fffaf0', mint='#27efdb', lime='#e5ff04', pink='#ff388b';
const {sin,cos,PI}=Math;
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const glyphs={
 Ш:[112,'M0 8 24 0 29 73 43 69 44 5 66-2 66 66 80 61 88 4 112-3 100 90 60 102 62 91 8 104Z'],
 И:[74,'M2 7 28-2 24 49 51 3 73-3 73 92 48 102 49 51 21 96-1 104Z'],
 П:[71,'M4 9 70-3 70 93 45 102 46 25 28 30 25 93 0 103Z'],
 У:[79,'M-3 5 20-2 41 39 56 1 80-3 44 92 8 105 13 71 26 75 29 66Z'],
 Ч:[70,'M3 7 28-2 25 42 43 33 47 5 71-2 65 93 39 103 42 58 16 70Q-1 73 0 55Z'],
 Б:[67,'M5 10 67-2 62 20 29 25 28 38 49 34 63 41 65 61 59 81 39 94 2 101ZM27 56 41 53 43 67 26 77Z'],
 А:[75,'M-2 101 20 10 51-3 77 91 51 100 47 79 25 84 22 96ZM29 63 35 31 43 59Z'],
 Р:[67,'M3 8 43-2 61 4 67 22 64 46 50 60 27 68 27 92 2 102ZM28 25 41 21 44 35 27 46Z']
};
glyphs['Й']=[74,glyphs.И[1]+'M12-19 25-26Q34-12 52-31L63-23Q34 7 12-19Z'];
function lettering(){
 let x=0,letters=[];
 for(const ch of 'ШИПУЧИЙ БАР'){
  if(ch===' '){x+=30;continue}
  const [width,d]=glyphs[ch],i=letters.length;
  letters.push({d,x,y:[0,1,-2,3,1,-1,1,-2,2,-1][i],color:[mint,milk,milk,lime,milk,mint,milk,lime,milk,mint][i]});
  x+=width+5;
 }
 const layer=(outline,size,flat)=>letters.map(({d,x,y,color})=>`<path transform="translate(${x} ${y})" d="${d}" fill="${flat||color}" stroke="${outline}" stroke-width="${size}"/>`).join('');
 return `<g transform="translate(82 523) scale(${1029/x} 1.6) skewX(-5)" stroke-linejoin="round" fill-rule="evenodd">
  <g transform="translate(5 8)">${layer(ink,23,ink)}</g>${layer(ink,21,ink)}${layer(milk,16,milk)}${layer(ink,7)}
  <g stroke="${ink}" stroke-width="2.4" stroke-linejoin="round">
  <path fill="${pink}" d="M26 40Q30 36 34 40T43 40L42 68 30 72Z"/>
  <path fill="${lime}" d="M67 35Q70 30 74 34T84 32L80 60 67 65Z"/>
  <path d="M35 39 22 3M75 33 87-10" fill="none" stroke-width="8"/>
  <path d="M35 39 22 3M75 33 87-10" fill="none" stroke="white" stroke-width="4.5"/>
  <path d="M35 39 22 3" fill="none" stroke="${pink}" stroke-width="4.5" stroke-dasharray="4 4"/>
  <path d="M75 33 87-10" fill="none" stroke="${mint}" stroke-width="4.5" stroke-dasharray="4 4"/>
  ${[ [34,20,3],[38,6,4],[33,-8,6],[76,12,2],[75,-2,4] ].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="white"/>`).join('')}
  </g></g>`;
}
function sun(n,r,alt){
 return 'M'+seq(n*2,i=>{let a=i*PI/n,rad=(i%2?alt:r)*(1+.12*sin(21*i));return `${rad*cos(a)},${rad*sin(a)} `})+'Z';
}
const star=`<path d="M0-36Q4-4 26 0Q4 4 0 36Q-5 4-26 0Q-5-4 0-36Z" fill="${milk}" stroke="${ink}" stroke-width="3"/>`;
const cocktail=`<g stroke="${ink}" stroke-linejoin="round" stroke-linecap="round">
<path d="M-50-176H50V-145C90-126 111-100 109-54L77 217Q73 236 0 236T-77 217L-109-54Q-113-116-50-145Z" fill="url(#chrome)" stroke-width="10"/>
<path d="M-101-56Q-104-115-44-138L-30-135Q-68-114-65-57L-48 209-64 203Z" fill="#fff" stroke="none"/>
<path d="M-89 1-50 26-38 103-78 90ZM-74 126-40 161-39 202-66 195Z" fill="#8deedd" stroke="none"/>
<path d="M-42-126Q-57-113-62-84L-49-91Q-45-111-42-126ZM31-135Q84-118 87-77L48-88ZM-88 18 98-30 94 6-84 48ZM-72 135 80 86 76 129-67 173Z" fill="url(#dots)" stroke="none"/>
<path d="M-109-71Q0-50 109-71L108-44Q0-22-108-44Z" fill="url(#chrome)" stroke-width="7"/>
<path d="M-99-63Q-37-52 8-55M-59 212Q-9 225 48 215" fill="none" stroke="white" stroke-width="6"/>
<path d="M-75 201Q-3 226 76 201M-96-31Q-59-22-28-23M66-32 99-38M68-17 46 177M58 93 48 184" stroke-width="4" fill="none"/>
<path d="M-51-153Q0-143 51-153L54-142Q0-128-54-142Z" stroke-width="5" fill="#aec5f8"/>
<ellipse cy="-175" rx="51" ry="11" fill="${ink}" stroke-width="5"/>
<ellipse cy="-173" rx="41" ry="6" fill="${mint}" stroke-width="2"/>
<g transform="translate(0 70) rotate(-8)">
<circle r="69" fill="${ink}" stroke-width="5"/><circle cy="-4" r="63" fill="${pink}" stroke="${milk}" stroke-width="5"/>
<path d="M-39-18 25-58 10-19 53-30-32 60-13 9-51 26Z" fill="${lime}" stroke-width="7"/>
<path d="M-28-14 11-43 5-30Z" fill="white" stroke="none"/></g>
<g transform="translate(-79 -65) scale(1.03)">${star}</g>
</g>`;
const cap=`<g stroke="${ink}" stroke-width="8" fill="url(#chrome)">
<path d="M-50-157-55-206Q-55-228 0-228T55-206L50-157Q0-142-50-157Z"/>
<path d="M-47-207Q0-195 47-207" stroke-width="4"/>
<path d="M-35-194-32-166" stroke="white" stroke-width="7"/>
</g>`;


const citrus=`<g stroke="${ink}" stroke-width="6"><circle r="71" fill="${lime}"/><circle r="59" stroke-width="3" fill="#ffffcd"/>
${seq(8,i=>`<path transform="rotate(${i*45})" d="M-1-8-17-47Q0-54 17-47L1-8Z" fill="${lime}" stroke-width="2"/>`)}
<path d="M-55-35Q-38-63-13-63" stroke="white" fill="none"/></g>`;
const ice=`<g stroke="${ink}" stroke-width="6" stroke-linejoin="round"><path fill="${mint}" d="M-54-32-20-62 48-50 60 17 30 55-39 44Z"/><path fill="#48aaee" d="M21-17 48-50 60 17 30 55Z"/><path fill="#d4fff8" d="M-54-32-20-62 48-50 21-17Z"/><path fill="none" stroke="white" stroke-width="9" d="M-30 20-37-15-12-10"/></g>`;
const defs=`<defs>
<linearGradient id="chrome">${['7769ce','3f2a76','89a8fd','d5fbff','ffffff','829de1','40326e','1e1343','544494','efffff','50e5f8'].map((c,i)=>`<stop offset="${[0,8,11,26,41,43,59,61,83,86,98][i]}%" stop-color="#${c}"/>`).join('')}</linearGradient>
<radialGradient id="g"><stop stop-color="#ae5bf9"/><stop offset=".45" stop-color="#7123d7"/><stop offset="1" stop-color="#380c8c"/></radialGradient>
<pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><circle cx="4" cy="4" r="2.1" fill="${ink}"/></pattern>
<clipPath id="pour"><path id="edge"/></clipPath>
</defs>`;
const sparks=[[180,280,1.3],[456,112,.7],[790,130,.9],[1013,420,1.1],[221,753,.85],[757,753,.7],[928,703,1.4],[347,384,.8],[1092,204,.75],[78,454,.6]];
const scene=`${defs}
<g transform="translate(600 410)">
<circle r="1150" fill="url(#g)"/>
<path fill="#e1a1ff" opacity=".135" d="${seq(32,i=>{let a=i*PI/16,b=a+.035+.057*(i%3)/2;return `M0 0L${2900*cos(a)} ${2900*sin(a)} ${2900*cos(b)} ${2900*sin(b)}Z`})}"/>
<circle r="830" stroke="url(#dots)" fill="none" stroke-width="630" opacity=".36"/>
</g>
<g id="flash" stroke="${ink}" stroke-linejoin="round" stroke-width="7"><path fill="${pink}" d="${sun(17,325,195)}"/><path fill="url(#dots)" stroke="none" d="${sun(17,313,180)}"/><path fill="${lime}" d="${sun(12,265,131)}"/></g>
<g id="fruit">${citrus}</g><g id="cube">${ice}</g>
${sparks.map((v,i)=>`<g id="spark${i}">${star}</g>`).join('')}
<g id="speed" stroke="${ink}" stroke-width="4" fill="${milk}" stroke-linejoin="round">
${seq(2,i=>`<path transform="scale(${i?-1:1} 1)" d="M140-90 330-110 156-63ZM160-27 393-5 138-13ZM146 40 310 83 152 67Z"/>`)}</g>
<g id="tin">${cocktail}</g><g id="hat">${cap}</g>
<g id="flow" stroke-linecap="round" fill="none">
<path id="rim" stroke="${ink}" stroke-width="46"/>
<path id="jet" stroke="${mint}" stroke-width="33"/>
<path id="shine" stroke="white" stroke-width="8" transform="translate(-6 1)" stroke-dasharray="47 16 10 16"/>
</g>
<g id="nameArt"><g clip-path="url(#pour)">${lettering()}</g></g>
<g id="spray"><path fill="${mint}" stroke="${ink}" stroke-width="5" d="M-49 14Q-104-30-72-33Q-54-38-39-12Q-69-81-33-76Q-17-77-15-30Q23-91 35-58Q41-46 17-23Q62-57 71-29Q80-10 34 3Q10 30-49 14Z"/>
<path fill="none" stroke="white" stroke-width="7" stroke-linecap="round" d="M-35-55-31-42M4-24 19-51"/></g>
${seq(26,i=>`<g id="drop${i}"><path d="M0-23Q22 10 0 11Q-20 10 0-23" stroke="${ink}" stroke-width="4" fill="${[mint,lime,mint,pink][i%4]}"/><circle cx="-3" r="3" fill="white"/></g>`)}`;
const clamp=x=>Math.max(0,Math.min(x,1));
const mix=(x,y,k)=>x+(y-x)*k;
function pose(t,attr,portrait=0){
 const step=(a,b)=>clamp((t-a)/(b-a));
 const smooth=(a,b)=>{let r=step(a,b);return r*r*(3-2*r)};
 const move=(id,x,y,angle=0,s=1)=>attr(id,'transform',`translate(${x} ${y}) rotate(${angle}) scale(${Math.max(.0001,s)})`);
 const fade=(id,k)=>attr(id,'opacity',clamp(k));
 const intro=1-Math.pow(1-step(0,.52),3);
 const shake=smooth(.41,.65)*(1-smooth(1.48,1.78)),wave=sin((t-.5)*23);
 const tip=smooth(1.66,2.4), exit=smooth(4.62,5.17),p=step(2.56,4.52),travel=p*p*(3-2*p);
 const a=mix(mix(24+shake*wave*16,-129-80*travel,tip),-308,exit);
 const x=mix(mix(600+shake*wave*122,255+674*travel,tip),1050,exit);
 const y=mix(mix(402+(1-intro)*790+shake*wave*54,235-24*sin(PI*travel),tip),-15,exit)-51*sin(PI*tip);
 const z=mix(1.18+portrait*.4,.81,tip)*(1-exit);
 fade('tin',1-smooth(4.98,5.17));
 move('flash',600,405,t*7,(.92+.08*wave*shake)*intro*(1-tip));
 move('tin',x,y,a,z);
 const toss=smooth(1.54,2.2);
 move('hat',x+442*toss,y-546*toss-130*sin(toss*PI),a+410*toss,z*(1-.5*toss));
 fade('hat',1-smooth(1.87,2.18));
 move('speed',600,403,19+wave*3,shake*(.92+.08*wave));
 const sx=x+174*z*sin(a*PI/180),sy=y-174*z*cos(a*PI/180);
 const tx=60+1080*travel,ty=562+22*sin(t*16);
 const stream=step(2.27,2.56),tail=step(4.53,4.81);
 // Cut the quadratic at the advancing tip, then at the trailing drop.
 const cx=sx+145*sin(a*PI/180),cy=sy+62;
 const curve=(u,v,w,k)=>mix(mix(u,v,k),mix(v,w,k),k);
 const ax=curve(sx,cx,tx,tail),ay=curve(sy,cy,ty,tail);
 const bx=curve(sx,cx,tx,stream),by=curve(sy,cy,ty,stream);
 const hx=ax+(stream-tail)*mix(cx-sx,tx-cx,tail);
 const hy=ay+(stream-tail)*mix(cy-sy,ty-cy,tail);
 const path=`M${ax} ${ay}Q${hx} ${hy} ${bx} ${by}`;
 for(let id of ['rim','jet','shine']) attr(id,'d',path);
 attr('shine','stroke-dashoffset',-t*300);
 fade('flow',smooth(2.25,2.31)*(1-smooth(4.69,4.81)));
 fade('shine',smooth(2.55,2.65)*(1-smooth(4.52,4.56)));
 const edge=32+1140*travel;
 attr('edge','d',`M-50 400H${edge-52} Q${edge+16} 480 ${edge} 533T${edge-7} 624T${edge-8} 780H-50Z`);
 const bounce=sin(PI*smooth(4.48,4.94));
 attr('nameArt','transform',`translate(600 ${592-176*smooth(4.79,5.32)}) scale(${1+.043*bounce}) translate(-600 -592)`);
 const splash=smooth(2.49,2.65)*(1-smooth(4.5,4.83));
 move('spray',tx,ty,18*sin(22*t),splash*(.88+.12*sin(28*t)));
 for(let i=0;i<26;i++){
  const u=(i*.381966+t*1.6)%1,dir=(i%5<2)?1:-1;
  move('drop'+i,tx+dir*(26+u*(74+i*5)),ty-240*u*(1-u)*(1+i%4)+u*u*144,dir*(36+115*u),splash*(1-u)*(.48+.23*(i%4)));
 }
 // Hold the title alone for half a second, then pop the accents into place.
 const pop=(start,duration=.42)=>{
  const u=step(start,start+duration)-1;
  return 1+2.9*u*u*u+1.9*u*u;
 };
 if(t<4.5){
  const garnish=(1-smooth(1.55,2.23))*intro;
  move('fruit',261-(71+portrait*54)*shake,251+22*sin(t*3),t*66,garnish*1.12);
  move('cube',907+(101+portrait*35)*shake,312+22*cos(t*4),-t*50,garnish);
 }else{
  const left=pop(5.85),right=pop(6.01);
  const gap=portrait*90;
  move('fruit',321-62*left,342-(149+gap)*left,102*left,1.15*left);
  move('cube',846+91*right,503+(138+gap)*right,-80+98*right,1.28*right);
 }
 const points=[[122,240,1.05],[422,174,.85],[690,214,1.15],[1006,171,.95],[216,620,.86],[740,676,.72],[1095,591,1.12],[410,676,1.24],[880,246,.61],[560,587,.64]];
 sparks.forEach(([xx,yy,s],i)=>{
  if(t<5.2){
   move('spark'+i,xx,yy,sin(t*4+i)*16,s*(.63+.34*sin(t*5+i*4))*intro*(1-smooth(4.43,4.95)));
  }else{
   const [px,py,scale]=points[i],k=pop(6.08+i*.035,.32);
   move('spark'+i,px,410+(py-410)*k*(1+.37*portrait),25*(1-k)+8*sin(i),scale*k);
  }
 });
}


if(typeof document!=='undefined'){
 const embedded=document.body.classList.contains('home');
 const stage=document.getElementById('stage');
 stage.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 840" overflow="visible" aria-hidden="true">${scene}</svg>`;
 const svg=stage.firstElementChild,button=document.getElementById('play');
 const logo=document.querySelector('.logo'),nav=document.querySelector('nav');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const sceneRoot=stage.closest('.billboard');
 if(embedded){
  sceneRoot.classList.add('ready');
  // Give the hand-lettered title a deep ink edge without loading another asset.
  const word=svg.querySelector('#nameArt > g > g');
  const edge=word.firstElementChild.cloneNode(true);
  edge.setAttribute('transform','translate(5 12)');
  word.prepend(edge);
 }
 let portrait=0,time=0;
 function draw(t){
  time=t;
  pose(t,update,portrait);
  if(embedded) return;
  logo.style.opacity=clamp((4.92-t)/.38);
  nav.style.opacity=
    Math.max(clamp((4.98-t)/.35),clamp((t-6.28)/.4));
 }
 function size(){
  const {clientWidth:w,clientHeight:h}=stage;
  portrait=clamp(h/w-1);
  const k=embedded ? Math.max(1190/w,790/h) : Math.max(1190/w,(h<520?990:1070)/h);
  svg.setAttribute('viewBox',`${600-w*k/2} ${410-h*k/2} ${w*k} ${h*k}`);
 }
 size();
 window.addEventListener('resize',()=>{size();draw(time)});
 const elements=new Map([...svg.querySelectorAll('[id]')].map(el=>[el.id,el]));
 const update=(id,key,value)=>elements.get(id).setAttribute(key,value);
 let frame;
 function replay(){
  cancelAnimationFrame(frame);
  let start;
  function tick(now){
   if(start===undefined) start=now;
   const t=Math.min((now-start)/1000,6.8);
   draw(t);
   if(t<6.8) frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
 }
 button.hidden=false;
 button.addEventListener('click',replay);
 if(embedded){
  const depth=()=>{
   const r=sceneRoot.getBoundingClientRect();
   const amount=motion.matches ? 0 : clamp(-r.top/r.height);
   stage.style.transform='perspective(1050px) translateY('+(amount*27)+'%) translateZ('+(-amount*380)+'px) rotateX('+(amount*13)+'deg)';
  };
  window.addEventListener('scroll',depth,{passive:true});
  window.addEventListener('resize',depth);
  motion.addEventListener?.('change',()=>{depth();if(motion.matches){cancelAnimationFrame(frame);draw(6.8)}});
  depth();
 }
 if(motion.matches || (embedded && location.hash)) draw(6.8);
 else replay();
}


})();
