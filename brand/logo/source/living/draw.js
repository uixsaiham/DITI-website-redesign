// Shapes for the living logos. Each returns {w,h,s:[[role,path]]}; roles: a ink, b crimson, c mid tone
const n=v=>+v.toFixed(3),R=(x,y,w,h=w)=>`M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`;
const sq=(x,y,s)=>R(x+(1-s)/2,y+(1-s)/2,s);
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
// geometric capitals, height 12
const capD="M0 0h4a6 6 0 0 1 0 12h-4zM2.7 2.7v6.6h1.3a3.3 3.3 0 0 0 0-6.6z";
const at=(s,x,y=0,k=1)=>s.map(([r,d,t])=>[r,d,t?[x+t[0]*k,y+t[1]*k,t[2]*k]:[x,y,k]]);
const T=(x)=>R(x,0,10,2.7)+R(x+3.65,2.7,2.7,9.3);
// ---- 11 Living D: a D whose squares grow from sparks to solid
const DM=["#######..","########.","#########","###...###","###...###","###...###","#########","########.","#######.."];
const looks={
 base:(x,y)=>.3+.95*((x+(8-y)*.55)/12.4),
 ai:(x,y)=>1.05-Math.hypot(x-8,y-0)*.075,
 cyber:(x,y)=>.35+Math.abs(Math.hypot(x-4,y-4)-1.5)*.21,
 games:(x,y)=>(x+y)%2?.98:.5,
 data:(x,y)=>[.35,.95,.55,.8,.4,.7,1,.6,.9][x]};
function living(t=null,look="base",to=null,m=0){
 let a="",b="";
 DM.forEach((r,y)=>[...r].forEach((c,x)=>{ if(c!="#")return;
  let s=looks[look](x,y); if(to)s+=(looks[to](x,y)-s)*m;
  if(t!=null)s-=.55*Math.exp(-(((x+(8-y)*.55)-t)**2)/3);
  s=clamp(s,.16,1); s=s>.84?1.01:Math.min(s,.8); (x+(8-y)*.55<4.3?b+=sq(x,y,s):a+=sq(x,y,s)); }));
 return {w:9,h:9,s:[["a",a],["b",b]]};}
const wLiving=()=>({w:30.8,h:12,s:[["a",capD],["a",R(12,0,2.7,12)],["a",T(16.4)],["b",[0,3.1,6.2,9.3].map(y=>R(28.1,y,2.7)).join("")]]});
// simpler, larger squares for icons
function livingSmall(){const M=["####..","#####.","##..##","##..##","#####.","####.."];let a="",b="";
 M.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!="#")return;const k=x+(5-y)*.55;let s=clamp(.42+.68*k/6);s=s>.8?1.01:Math.min(s,.76);k<2.3?b+=sq(x,y,s):a+=sq(x,y,s);}));
 return{w:6,h:6,s:[["a",a],["b",b]]};}
// ---- 13 Growing D: the first letter is a progress bar for three years
function grow(L=9,fill=.66,word=true){
 const t=2.1,i=12-2*t,r=6-t,W=L+6,iw=W-2*t;
 let ring=`M0 0h${n(L)}a6 6 0 0 1 0 12h${n(-L)}zM${t} ${t}v${n(i)}h${n(L-t)}a${n(r)} ${n(r)} 0 0 0 0${n(-i)}z`;
 // crimson squares, 4 rows, stepped front, clipped to the round end
 const g=.7,c=(i-2*g)/4,x0=t+g,span=iw-2*g,front=[1.5,.5,-.5,-1.5];let b="";
 for(let row=0;row<4;row++){const y=t+g+row*c;const m=Math.max(Math.abs(y-6),Math.abs(y+c-6));
  const lim=L+Math.sqrt(Math.max(0,(r-g)**2-Math.min(m,r-g)**2));
  let e=fill>=1?lim:x0+Math.round((fill*span)/c+front[row])*c; e=Math.min(e,lim); if(e>x0)b+=R(x0,y,e-x0,c+.02);}
 if(fill>=1&&true){b=`M${n(x0)} ${n(t+g)}h${n(L-x0)}a${n(r-g)} ${n(r-g)} 0 0 1 0 ${n(2*(r-g))}h${n(x0-L)}z`;}
 const s=[["a",ring],["b",b]];if(!word)return{w:W,h:12,s};
 const x=W+1.7;s.push(["a",R(x,0,2.7,12)],["a",T(x+4.2)],["a",R(x+15.7,0,2.7,12)]);return{w:n(x+18.4),h:12,s};}
// ==== Second set, G and I ====
const word=(last,w=30.8)=>({w,h:12,s:[["a",capD],["a",R(12,0,2.7,12)],["a",T(16.4)],...last]});
// ---- G Turning D: a step, an arch and a door. Upright it is the letter, turned left a gateway, turned right a shield
const turning=()=>({w:11.4,h:12,s:[["a","M0 0h1.9v12h-1.9zM2.6 0h2.8a6 6 0 0 1 0 12h-2.8v-2.1h2.8a3.9 3.9 0 0 0 0-7.8h-2.8z"],["b","M2.6 3h2.8a3 3 0 0 1 0 6h-2.8z"]]});
const wTurning=()=>word([["b","M28.1 12V1.35a1.35 1.35 0 0 1 2.7 0V12z"]]);
// ---- I Hidden name: I, T and I fit together to make the D. hi picks the letter to light up (0 is the whole D)
function hidden(hi=3){const P=["M0 0h2.5v12h-2.5z","M3 0H6A6 6 0 0 1 8.7 .642V2.6H7.1V12H4.6V2.6H3z","M9.2 .925A6 6 0 0 1 9.2 11.075z"];
 return{w:12,h:12,s:P.map((d,i)=>[hi==0||i==hi-1?"b":"a",d])};}
const wPlain=()=>word([["b",R(28.1,0,2.7,12)]]);
// ==== Third set, N: solid blocks with something hidden, like I. show=true lights up the hidden shape
const flat=(w,a,b,hid)=>(show=false)=>({w,h:12,s:show?[["a",a+b],["b",hid]]:[["a",a],["b",b]]});
// N: a doorway with the door standing open
const openDoor=flat(12.4,"M0 0H6.4A6 6 0 0 1 8.4 11.656V2.6H3V12H0z","M3.6 2.6L6.2 4.2V10.6L3.6 12z","M3.6 2.6H7.8V12H3.6z");
// ==== Fourth set, S ====
// S: a paper kite on a string that starts at the foot of the letter
const kiteCut="M7.4 1.3L3.9 4.8L7.4 8.3L10.9 4.8z",kiteLine="M5.4 6.3L0 11.55V12H.45L5.9 6.8z",kite=flat(12.4,"M0 0H6.4A6 6 0 0 1 6.4 12H0z"+kiteCut+kiteLine,"M7.1 2.35V7.25L4.65 4.8zM7.7 2.35V7.25L10.15 4.8z",kiteCut+kiteLine);
// ==== Fifth set, V: the power symbol, a line and a ring (shape made by cut.py) ====
const powerOn=flat(11.2,"M0 1.2H3.55V3.4H2.2V9.8H5.8C7.567 9.8 9 8.367 9 6.6C9 5.479 8.423 4.492 7.55 3.92V1.49C9.673 2.217 11.2 4.23 11.2 6.6C11.2 9.582 8.782 12 5.8 12H0Z","M4.45 0H6.65V6.6H4.45Z","M0 1.2H3.55V3.4H2.2V9.8H5.8C7.567 9.8 9 8.367 9 6.6C9 5.479 8.423 4.492 7.55 3.92V1.49C9.673 2.217 11.2 4.23 11.2 6.6C11.2 9.582 8.782 12 5.8 12H0ZM4.45 0H6.65V6.6H4.45Z");
const PAL={light:{a:"#1B1517",b:"#B0122E",c:"#8A0D23"},dark:{a:"#FFFFFF",b:"#FF8088",c:"#B0122E"},black:{a:"#1B1517",b:"#1B1517",c:"#1B1517"},white:{a:"#FFFFFF",b:"#FFFFFF",c:"#FFFFFF"}};
const inner=(g,p)=>g.s.filter(q=>q[1]).map(([r,d,t])=>`<path fill="${PAL[p][r]}" d="${d}"${t?` transform="translate(${n(t[0])} ${n(t[1])}) scale(${+t[2].toFixed(5)})"`:""}/>`).join("");
const svg=(g,p="light",bg="")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(g.w)} ${n(g.h)}" role="img"><title>DITI – Dhaka Institute of Technology &amp; Innovation</title>${bg?`<path fill="${bg}" d="M0 0h${n(g.w)}v${n(g.h)}H0z"/>`:""}${inner(g,p)}</svg>`;
// lockups, height 120
function lock(m,w,N){ if(!m){const k=.72*120/12,x=w.w*k+30;return{w:x+N.w*.33,h:120,s:[...at(w.s,0,16.8,k),["a",N.l1,[x,47,.33]],["a",N.l2,[x,92,.33]]]};}
 const k=120/m.h,x=m.w*k+26;return{w:Math.max(x+N.w*.205,x+w.w*5),h:120,s:[...at(m.s,0,0,k),...at(w.s,x,0,5),["a",N.l1,[x,89,.205]],["a",N.l2,[x,115,.205]]]};}
function icon(m){const k=Math.min(62/m.w,62/m.h);return{w:100,h:100,s:at(m.s,(100-m.w*k)/2,(100-m.h*k)/2,k)};}
