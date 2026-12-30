(()=>{

'use strict';
const ink='#091f2c', milk='#fff1d4', mint='#73e0c1', lime='#ffc35a', pink='#ff6953';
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
  letters.push({d,x,y:[0,1,-2,3,1,-1,1,-2,2,-1][i],color:[mint,milk,milk,mint,milk,milk,mint,lime,lime,lime][i]});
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
<path d="M-89 1-50 26-38 103-78 90ZM-74 126-40 161-39 202-66 195Z" fill="#a2ead7" stroke="none"/>
<path d="M-42-126Q-57-113-62-84L-49-91Q-45-111-42-126ZM31-135Q84-118 87-77L48-88ZM-88 18 98-30 94 6-84 48ZM-72 135 80 86 76 129-67 173Z" fill="url(#dots)" stroke="none"/>
<path d="M-109-71Q0-50 109-71L108-44Q0-22-108-44Z" fill="url(#chrome)" stroke-width="7"/>
<path d="M-99-63Q-37-52 8-55M-59 212Q-9 225 48 215" fill="none" stroke="white" stroke-width="6"/>
<path d="M-75 201Q-3 226 76 201M-96-31Q-59-22-28-23M66-32 99-38M68-17 46 177M58 93 48 184" stroke-width="4" fill="none"/>
<path d="M-51-153Q0-143 51-153L54-142Q0-128-54-142Z" stroke-width="5" fill="#a6ddd2"/>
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


const citrus=`<g stroke="${ink}" stroke-width="6"><circle r="71" fill="${lime}"/><circle r="59" stroke-width="3" fill="#fff1d4"/>
${seq(8,i=>`<path transform="rotate(${i*45})" d="M-1-8-17-47Q0-54 17-47L1-8Z" fill="${lime}" stroke-width="2"/>`)}
<path d="M-55-35Q-38-63-13-63" stroke="white" fill="none"/></g>`;
const ice=`<g stroke="${ink}" stroke-width="6" stroke-linejoin="round"><path fill="${mint}" d="M-54-32-20-62 48-50 60 17 30 55-39 44Z"/><path fill="#379c8e" d="M21-17 48-50 60 17 30 55Z"/><path fill="#d2f6e8" d="M-54-32-20-62 48-50 21-17Z"/><path fill="none" stroke="white" stroke-width="9" d="M-30 20-37-15-12-10"/></g>`;
const defs=`<defs>
<linearGradient id="chrome">${['317c75','163a43','84cabe','d5f7ea','ffffff','79b8ad','255057','091f2c','387b74','effff8','73e0c1'].map((c,i)=>`<stop offset="${[0,8,11,26,41,43,59,61,83,86,98][i]}%" stop-color="#${c}"/>`).join('')}</linearGradient>
<radialGradient id="g"><stop stop-color="#3d9386"/><stop offset=".45" stop-color="#075951"/><stop offset="1" stop-color="#07343b"/></radialGradient>
<pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><circle cx="4" cy="4" r="2.1" fill="${ink}"/></pattern>
<clipPath id="pour"><path id="edge"/></clipPath>
</defs>`;

 // Edge illustrations have their own transforms, independent of the shaker.
 const bubble=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/20})">
 <circle r="20" fill="#27877b" stroke="${ink}" stroke-width="3"/>
 <path d="M-15 5Q2 22 17-5Q15 12 3 16Q-11 17-15 5" fill="${mint}"/>
 <path d="M-13-4Q-10-12-5-12M3-14h1" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
 const coupe=`<g stroke="${ink}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
 <path fill="${milk}" d="M-105-56H105Q93 2 9 23L6 89 56 105V114H-56V105L-6 89-9 23Q-93 2-105-56Z"/>
 <path fill="#73e0c1" stroke="none" d="M-9 108 2 95 39 108ZM2 78V23L-6 19 6 19Z"/>
 <path fill="${pink}" stroke-width="4" d="M-91-43Q-53-33-4-44T90-43Q71-2 0 12Q-69-1-91-43Z"/>
 <path fill="url(#dots)" stroke="none" d="M-65-25Q-13-18 77-37Q62-11 1 8Q-45-5-65-25Z"/>
 <path d="M-69-32Q-55-16-37-14M-23-9l3 1M-29 107h12" stroke="white" fill="none"/>
 <path d="M-12-33 85-102" stroke-width="5"/>
 <circle r="24" cx="47" cy="-78" fill="#ff6953"/>
 <path d="M42-85Q28-121 2-116" fill="none" stroke-width="5"/>
 <path d="M17-113Q9-141-25-125Q-7-104 17-113Z" fill="${lime}" stroke-width="4"/>
 <path d="M31-76Q30-82 35-86" stroke="white" fill="none"/>
 </g>`;
 const tall=`<g stroke="${ink}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
 <path d="M-20 1-42-126-88-144" fill="none" stroke-width="21"/>
 <path d="M-20 1-42-126-88-144" fill="none" stroke-width="12" stroke="white"/>
 <path d="M-20 1-42-126-88-144" fill="none" stroke-width="12" stroke="${pink}" stroke-dasharray="11 13" stroke-linecap="butt"/>
 <path d="M-67-78H67L53 110Q0 122-53 110Z" fill="#e2f5ee"/>
 <path d="M-55-47Q-31-59-5-48T55-47L43 92Q-1 104-43 92Z" stroke-width="4" fill="${mint}"/>
 <path d="M-45 47Q-25 64 43 23L39 89Q0 98-39 89Z" stroke="none" fill="url(#dots)"/>
 <g transform="translate(-18 -32) scale(.43) rotate(25)">${ice}</g>
 <g transform="translate(20 5) scale(.4) rotate(-23)">${ice}</g>
 <g transform="translate(54 -72) scale(.62)">${citrus}</g>
 <path d="M-40-1-37 34M-35 48v8M-30 105h31" fill="none" stroke="white" stroke-width="7"/>
 <g fill="#fff" stroke-width="3"><circle cx="7" cy="61" r="7"/><circle cx="-11" cy="32" r="5"/><circle cx="25" cy="76" r="4"/></g>
 </g>`;
 const marginArt=seq(2,i=>`<g id="margin${i}">
 <path d="M-32-275 119-147 47-153 198-76-65-118ZM-50 13 117 8 25 36 182 54-41 122ZM-42 224 151 121 60 196 121 179-38 341Z" fill="#73e0c1" opacity=".23"/>
 <path d="M-11-195 114-123-22-167ZM-10 42 79 32-19 69ZM-12 249 118 160-16 285Z" fill="${i?mint:lime}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
 ${bubble(127,-40,24)}${bubble(82,-78,11)}${bubble(67,117,15)}${bubble(111,101,7)}
 </g>`);

const sparks=[[180,280,1.3],[456,112,.7],[790,130,.9],[1013,420,1.1],[221,753,.85],[757,753,.7],[928,703,1.4],[347,384,.8],[1092,204,.75],[78,454,.6]];
// Each cell is an independent drawing. Coordinates are in the 512px art grid.
const endTime=11.36;
const sheets=['gorilla-tiger','giraffe-panda','crew-motion','panda-rescue'];
const actor=(name,sheet)=>`<g id="${name}"><svg id="${name}Cell" x="-256" y="-502" width="512" height="512" overflow="hidden"><image href="assets/${sheets[sheet]}.webp" width="1536" height="${sheet===3?1536:1024}"/></svg></g>`;
const emphasis=`<path d="M-39-22L-75-73 -51-82 -27-29ZM-5-38L-8-109 21-105 9-35ZM40-14L67-77 87-62 51-6Z" fill="${lime}" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>`;
const twinkle=`<path d="M0-26 7-8 26-9 12 5 17 24 0 14-17 24-12 5-26-9-7-8Z" fill="${lime}" stroke="${ink}" stroke-width="4"/>`;
const ground=name=>`<g id="${name}"><ellipse rx="101" ry="12" fill="${ink}" opacity=".57"/><path d="M-130 -3H-83M79 5H140M-115 13H-38" stroke="${ink}" stroke-width="3" stroke-linecap="round"/></g>`;
const ladder=`<g id="ladder" stroke-linejoin="round" stroke="${ink}" stroke-width="5">
 ${seq(7,i=>`<rect x="-32" y="${-35-i*37}" width="64" height="12" rx="3" fill="${milk}"/>`)}
 ${[-1,1].map(side=>`<g transform="translate(${side*33} 0)"><rect x="-8" y="-280" width="16" height="280" rx="4" fill="${lime}"/><path d="M-3 -271V-18" stroke="${milk}" stroke-width="3"/><rect x="-10" y="-14" width="20" height="14" rx="3" fill="${pink}"/></g>`).join('')}</g>`;
const ensemble=`<g id="ensemble">
 <g id="streaks" stroke="${milk}" stroke-linecap="round" stroke-width="6">${seq(8,i=>`<path d="M${(i<4?-1:1)*(83+i%4*17)} -350v${230-i%3*44}"/>`)}</g>
 <g id="burst" stroke="${ink}" stroke-width="5" stroke-linejoin="round"><path fill="${pink}" d="${sun(15,201,101)}"/><path fill="${lime}" d="${sun(15,163,78)}"/></g>
 ${actor('ape',0)}${actor('rise',2)}
 <g id="boom" stroke="${ink}" stroke-width="11" fill="none" stroke-linecap="square" stroke-linejoin="round">
 ${[ink,milk].map((c,i)=>`<path d="M-65 -20H-91V20H-73C-54 20-54-3-72-3H-90 M-46-21L-32 4M-16-21L-36 20M0 20V-20L17 4 35-20V20M57-21V4 M57 19V20" stroke="${c}" stroke-width="${i?9:19}"/>`).join('')}</g>
 ${ground('groundP')}${ground('groundF')}${ground('groundT')}
 ${actor('panda',1)}${actor('pandaStep',2)}
 ${actor('giraffe',1)}${actor('giraffeStep',2)}${actor('rescue',3)}
 ${actor('tiger',0)}${actor('tigerStep',2)}
 ${ladder}
 ${seq(3,i=>`<g id="alert${i}">${emphasis}</g><g id="dizzy${i}">${twinkle}</g>`)}
 <g id="tap" stroke="${ink}" stroke-width="4" fill="${lime}" stroke-linejoin="round"><path d="M-50 1L-101-26-96-8-134 0ZM49 1L91-35 88-15 123-8Z"/></g>
</g>`;

const scene=`${defs}
<g transform="translate(600 410)">
<circle r="1750" fill="url(#g)"/>
<path fill="#73e0c1" opacity=".135" d="${seq(32,i=>{let a=i*PI/16,b=a+.035+.057*(i%3)/2;return `M0 0L${2900*cos(a)} ${2900*sin(a)} ${2900*cos(b)} ${2900*sin(b)}Z`})}"/>
<circle r="1130" stroke="url(#dots)" fill="none" stroke-width="1230" opacity=".36"/>
</g>
${marginArt}
<g id="coupe">${coupe}</g><g id="tall">${tall}</g>
<g id="flash" stroke="${ink}" stroke-linejoin="round" stroke-width="7"><path fill="${pink}" d="${sun(17,325,195)}"/><path fill="url(#dots)" stroke="none" d="${sun(17,313,180)}"/><path fill="${lime}" d="${sun(12,265,131)}"/></g>
<g id="fruit">${citrus}</g><g id="cube">${ice}</g>
${sparks.map((v,i)=>`<g id="spark${i}">${star}</g>`).join('')}
<g id="speed" stroke="${ink}" stroke-width="3.5" fill="${milk}" stroke-linejoin="round">
${seq(2,i=>`<path transform="scale(${i?-1:1} 1)" d="M127-175 140-127 133 105ZM157-97 167-83 160 147ZM182-150 190-128 184-26Z"/>`)}</g>
<g id="tin">${cocktail}</g><g id="hat">${cap}</g>
<g id="flow" stroke-linecap="round" fill="none">
<path id="rim" stroke="${ink}" stroke-width="46"/>
<path id="jet" stroke="${mint}" stroke-width="33"/>
<path id="shine" stroke="white" stroke-width="8" transform="translate(-6 1)" stroke-dasharray="47 16 10 16"/>
</g>
${ensemble}
<g id="nameArt"><g clip-path="url(#pour)">${lettering()}</g></g>
<g id="spray"><path fill="${mint}" stroke="${ink}" stroke-width="5" d="M-49 14Q-104-30-72-33Q-54-38-39-12Q-69-81-33-76Q-17-77-15-30Q23-91 35-58Q41-46 17-23Q62-57 71-29Q80-10 34 3Q10 30-49 14Z"/>
<path fill="none" stroke="white" stroke-width="7" stroke-linecap="round" d="M-35-55-31-42M4-24 19-51"/></g>
${seq(26,i=>`<g id="drop${i}"><path d="M0-23Q22 10 0 11Q-20 10 0-23" stroke="${ink}" stroke-width="4" fill="${[mint,lime,mint,pink][i%4]}"/><circle cx="-3" r="3" fill="white"/></g>`)}`;
const clamp=x=>Math.max(0,Math.min(x,1));
const mix=(x,y,k)=>x+(y-x)*k;
function pose(t,attr,portrait=0,viewWidth=1260,viewHeight=840){
 const step=(a,b)=>clamp((t-a)/(b-a));
 const smooth=(a,b)=>{let r=step(a,b);return r*r*(3-2*r)};
 const move=(id,x,y,angle=0,s=1)=>attr(id,'transform',`translate(${x} ${y}) rotate(${angle}) scale(${Math.max(.0001,s)})`);
 const fade=(id,k)=>attr(id,'opacity',clamp(k));
 const intro=1-Math.pow(1-step(0,.52),3);
 const shake=smooth(.52,.67)*(1-smooth(1.48,1.66)),wave=sin((t-.52)*21.6);
 const tip=smooth(1.66,2.4), exit=smooth(4.62,5.17),p=step(2.56,4.52),travel=p*p*(3-2*p);
 // The SVG's local -Y axis points from the base to the cap.
 const tilt=24, axis=tilt*PI/180, stroke=(95+portrait*32)*shake*wave;
 const a=mix(mix(tilt,-129-80*travel,tip),-308,exit);
 const x=mix(mix(600+stroke*sin(axis),255+674*travel,tip),1050,exit);
 const y=mix(mix(410+(1-intro)*790-stroke*cos(axis),235-24*sin(PI*travel),tip),-15,exit)-51*sin(PI*tip);
 const z=mix(1.18+portrait*.4,.81,tip)*(1-exit);
 fade('tin',1-smooth(4.98,5.17));
 move('flash',600,405,t*7,(.92+.08*wave*shake)*intro*(1-tip));
 move('tin',x,y,a,z);
 const toss=smooth(1.66,2.21);
 move('hat',x+442*toss,y-546*toss-130*sin(toss*PI),a+410*toss,z*(1-.5*toss));
 fade('hat',1-smooth(1.87,2.18));
 move('speed',600,410,tilt,1.01+portrait*.36);
 fade('speed',shake*(1-.5*wave*wave));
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
 const wide=clamp((viewWidth-1190)/610);
 const settle=smooth(4.79,5.32);
 const titleWidth=1+.026*bounce+settle*Math.min(.35,viewWidth*.958/1060-1);
 const titleHeight=1+.026*bounce+settle*(.075+wide*.035+.16*portrait);
 // The title, feet and ladder share the same landing plane at every aspect ratio.
 const hit=7.92, down=t-hit;
 const jolt=down<0?0:Math.exp(-8*down)*sin(23*down)*45;
 const baseline=592-202*settle+jolt;
 attr('nameArt','transform',`translate(600 ${baseline}) scale(${titleWidth} ${titleHeight}) translate(-600 -592)`);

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
 // Anchor the barware to the actual edges, including very wide screens.
 const first=intro*(1-smooth(1.62,2.27));
 const accents=1-smooth(4.40,5.03)+smooth(5.9,6.4);
 const extra=Math.min(275,Math.max(0,(viewHeight-840)*.34));
 const side=viewWidth/2;
 const corner=233+extra;
 const leftPop=pop(5.99),rightPop=pop(5.88);
 const half=side-116-wide*50-portrait*37;
 const glassScale=.71+.095*wide+.28*portrait+.17*first;
 move('coupe',600-half-62*(1-leftPop)+34*first,410+corner+34-71*first,-18+6*leftPop+sin(4*t)*first*6,glassScale*(first+leftPop));
 move('tall',600+half+57*(1-rightPop)-36*first,410-corner+4+143*first,17-4*rightPop+cos(4*t)*first*5,glassScale*(first+rightPop));
 for(let i=0;i<2;i++){
  const sign=i?1:-1;
  const offset=settle*(243*(1-clamp((viewWidth-1550)/240)));
  const x=600+sign*(side+5);
  const y=410+sign*(offset+extra*.6);
  const scale=.86+.19*wide-settle*.10;
  attr('margin'+i,'transform',`translate(${x} ${y}) scale(${-sign*scale} ${sign*scale})`);
  fade('margin'+i,accents);
 }
 if(t<4.5){
  const garnish=(1-smooth(1.55,2.23))*intro;
  move('fruit',261-(71+portrait*54)*shake,251+22*sin(t*3),t*66,garnish*1.12);
  move('cube',907+(101+portrait*35)*shake,312+22*cos(t*4),-t*50,garnish);
 }else{
  const left=pop(5.85),right=pop(6.01);
  const gap=extra;
  move('fruit',321-(62+wide*118)*left,342-(168+gap)*left,102*left,1.15*left);
  move('cube',846+(side-386)*right,503+(165+gap)*right,-80+98*right,1.16*right);
 }
 // Keep space open beneath the title for the cast.
 const room=clamp((viewWidth-1375)/200);
 fade('coupe',room);fade('cube',room);
 const points=[[149,212,.76],[365,122,.78],[674,189,1.15],[943,136,.95],[264,616,.86],[741,695,.72],[1053,623,.77],[410,674,1.24],[856,200,.61],[560,628,.64]];
 sparks.forEach(([xx,yy,s],i)=>{
  if(t<5.2){
   move('spark'+i,xx,yy,sin(t*4+i)*16,s*(.63+.34*sin(t*5+i*4))*intro*(1-smooth(4.43,4.95)));
  }else{
   const [px,py,scale]=points[i],k=(i===2||py>410?0:1)*pop(6.08+i*.035,.32);
   move('spark'+i,600+(px-600)*(1+((i===0||i===6) ? .31 : .17)*wide),410+(py-410)*k*(1+extra/330),25*(1-k)+8*sin(i),scale*k);
  }
 });
 // The performers enter beneath the lettering, the tiger leading the line.
 const show=(id,on)=>attr(id,'display',on?'inline':'none');
 show('ensemble',t>=5.45);
 if(t<5.45)return;
 const floor=410+Math.min(655,viewHeight*.399);
 const size=Math.min(428,floor-390-136*titleHeight-10);
 const unit=size/270, foot=baseline-60*titleHeight;
 const topH=Math.min(435,390-60*titleHeight-410+.409*viewHeight);
 const off=viewWidth*.5+size*.62;
 const left=600-Math.min(292,viewWidth*.215);
 const giraffeX=left+size*.56, pandaX=left-size*.21;
 const tigerX=600+Math.min(343,viewWidth*.25);
 const cell=(id,n,x,y,h,angle=0,flip=1)=>{
  show(id,true);
  attr(id+'Cell','viewBox',n===6?'0 0 1536 1536':`${n%3*512} ${Math.floor(n/3)*512} 512 512`);
  attr(id,'transform',`translate(${x} ${y}) rotate(${angle}) scale(${flip*h/482} ${h/482})`);
 };
 for(const id of ['ape','rise','panda','pandaStep','giraffe','giraffeStep','rescue','tiger','tigerStep'])show(id,false);
 // Two stride drawings and a passing pose per cycle, indexed by distance.
 function walk(id,x,d,h,rate=1){
  const key={tiger:0,giraffe:1,panda:2}[id],offset=key===1?0:3;
  const phase=Math.abs(d)/(h*.49)*rate;
  const passing=phase%1>.23&&phase%1<.76;
  const lift=sin(PI*(phase%1));
  cell(passing?id+'Step':id,passing?key:offset+Math.floor(phase)%2,
   x,floor-h*.052*lift,h,3*lift);
 }
 const entrance=(start,end,x)=>{
  const u=step(start,end);
  return mix(600-off,x,u<.83?u/.915:1-(1-u)**2/.3111);
 };
 const pathT=entrance(5.45,7.23,tigerX);
 const pathF=entrance(5.85,7.27,giraffeX);
 const pathP=entrance(6.2,7.34,pandaX);
 const hop=(start)=>sin(PI*step(start,start+.37));
 const jump=hop(hit),sh=hop(hit+.05);
 const fH=size,pH=size*.83,tH=size*.91;
 const flee=smooth(8.55,9.42);
 const back=step(9.49,10.96);
 const place=smooth(10.73,endTime);
 const lx=600+Math.min(195,viewWidth*.137);
 const reach=lx+tH*.20;
 const tigerPos=t<8.55?pathT:t<9.49?mix(tigerX,600+off,flee):mix(600+off,reach,back*(1.65-.65*back));
 move('groundT',tigerPos,floor,0,.81*unit);
 move('groundP',pathP,floor,0,.79*unit);
 move('groundF',pathF,floor,0,.67*unit);
 if(t<7.23 || (t>8.55&&t<9.49))walk('tiger',tigerPos,tigerPos-tigerX,tH);
 else if(t>=9.49&&t<10.82){
  const carryStep=Math.abs(tigerPos-reach)/(tH*.44);
  const mid=carryStep%1>.29&&carryStep%1<.77;
  cell(mid?'tiger':'tigerStep',mid?5:3,tigerPos,floor-10*unit*sin(PI*(carryStep%1)),tH,-3);
 }else cell('tiger',5,tigerPos,floor-jump*31*unit,tH,10*jump);
 // Carry the ladder clear of the floor. Tilt it against the underside of the sign.
 show('ladder',t>=9.49);
 const length=(floor-390-titleHeight*129+13);
 const lift=(1-place*place)*(45+6*Math.abs(sin((tigerPos-reach)/32)))*unit;
 attr('ladder','transform',`translate(${tigerPos-.20*tH} ${floor-lift}) skewX(${mix(7,14,place)}) scale(${unit*.87} ${length/280})`);
 show('tap',t>=endTime);
 move('tap',lx,floor,0,unit*.85);

 // Faint, catch, then hold the shared pose on the frame the ladder touches down.
 const faint=smooth(10.24,10.99),sink=smooth(10.70,11.02);
 const caught=10.99;
 if(t<caught){
  if(t<7.34)walk('panda',pathP,pathP-pandaX,pH);
  else cell('panda',5,pandaX+size*.16*faint,floor-sh*27*unit,pH,sh*-9+faint*5);
  if(t<7.27)walk('giraffe',pathF,pathF-giraffeX,fH);
  else if(t<10.65)cell('giraffe',2,giraffeX,floor-jump*25*unit,fH, -11*jump-24*faint+2*sin(12*t));
  else cell('giraffeStep',4,giraffeX-.16*size,floor,fH*(1-.12*sink),-21*sink);
 }else{
  const weight=hop(caught);
  cell('rescue',6,left+.13*size,floor+size*.018,size*(.97-.057*weight),-2*weight);
 }
 for(let i=0;i<3;i++){
  const k=pop(7.43+i*.09,.24)*(1-smooth(8.51,8.8));
  move('alert'+i,[tigerX+.31*tH,giraffeX+.22*fH,pandaX-.36*pH][i],
   floor-[.79*tH,.83*fH,.83*pH][i],[48,46,-46][i],k*.71*unit);
  const a=t*5+i*PI*2/3;
  const orbit=left-size*.15+size*.11*cos(a);
  move('dizzy'+i,orbit+(1-sink)*size*.36,floor-size*(.91+.055*sin(a)),t*100+i*30,pop(10.28+i*.08,.26)*unit*.68);
 }
 // Discrete falling, weight-bearing, rising and standing poses.
 const gx=600-52*titleWidth,fall=step(7.16,hit);
 const gy=mix(410-viewHeight/2-32,foot,fall*(.38+.62*fall));
 const power=hop(8.45);
 const apex=topH/280;
 if(t>=7.16&&t<hit)cell('ape',0,gx,gy,topH*1.04,-18*(1-fall));
 else if(t>=hit&&t<8.43)cell('ape',1,gx,foot,topH*(.78+.21*smooth(hit,8.37)));
 else if(t>=8.43&&t<8.73)cell('rise',5,gx,foot,topH*(.89+.10*power));
 else if(t>=8.73)cell('ape',2,gx,foot,topH*(1+.045*power));
 show('streaks',t>7.23&&t<hit);
 move('streaks',gx,gy,0,apex*1.35);
 move('burst',gx,foot-topH*.24,0,apex*pop(hit,.18)*(1-smooth(8.19,8.59)));
 move('boom',gx+topH*.93,foot-topH*.6,-11,apex*1.2*pop(hit,.21)*(1-smooth(8.64,8.93)));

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
 let portrait=0,time=0,viewWidth,viewHeight;
 function draw(t){
  time=t;
  pose(t,update,portrait,viewWidth,viewHeight);
  if(embedded) return;
  logo.style.opacity=clamp((4.92-t)/.38);
  nav.style.opacity=
    Math.max(clamp((4.98-t)/.35),clamp((t-6.28)/.4));
 }
 function size(){
  const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight);
  portrait=clamp(h/w-1);
  const k=embedded ? Math.max(1190/w,915/h) : Math.max(1190/w,(h<520?990:1070)/h);
  viewWidth=w*k;viewHeight=h*k;
  svg.setAttribute('viewBox',`${600-w*k/2} ${410-h*k/2} ${w*k} ${h*k}`);
 }
 size();
 let resizeFrame=0;
 const scheduleResize=()=>{
  if(resizeFrame)return;
  resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;size();draw(time)});
 };
 if('ResizeObserver' in window)new ResizeObserver(scheduleResize).observe(stage);
 else window.addEventListener('resize',scheduleResize,{passive:true});
 const elements=new Map([...svg.querySelectorAll('[id]')].map(el=>[el.id,el]));
 const update=(id,key,value)=>{
  const el=elements.get(id);
  if(el.getAttribute(key)!==String(value))el.setAttribute(key,value);
 };
 let frame;
 function replay(){
  cancelAnimationFrame(frame);
  let start;
  function tick(now){
   if(start===undefined) start=now;
   const t=Math.min((now-start)/1000,endTime);
   draw(t);
   if(t<endTime) frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
 }
 button.hidden=false;
 button.addEventListener('click',replay);
 if(embedded){
  // The hero is a flat, full-width composition. Scrolling moves the entire
  // section normally instead of folding a clipped SVG plane into perspective.
  // This avoids visible side/bottom seams and removes work on every scroll.
  motion.addEventListener?.('change',()=>{if(motion.matches){cancelAnimationFrame(frame);draw(endTime)}});
 }
 if(motion.matches || (embedded && location.hash)) draw(endTime);
 else replay();
}


})();
