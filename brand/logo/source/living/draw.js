// Shapes for the four living logos. Each returns {w,h,s:[[role,path]]}; roles: a ink, b crimson, c mid tone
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
// ---- 14 DITI in code: every column is one letter in 7-bit ASCII, big square 1, small square 0
function code(word="DITI",p=null){
 let a="",b="";[...word].forEach((ch,x)=>{[...ch.charCodeAt(0).toString(2).padStart(7,"0").slice(-7)].forEach((v,y)=>{
  let s=v=="1"?.9:.3; if(p!=null){const k=clamp(p-(x*1.2+y*.45),0,1);s=.3+(s-.3)*k;}
  x==word.length-1?b+=sq(x,y,s):a+=sq(x,y,s);});});
 return {w:word.length,h:7,s:[["a",a],["b",b]]};}
const wCode=()=>({w:31.6,h:12,s:[["a",capD],["a",R(12,0,2.7,12)],["a",T(16.4)],["b",R(28.1,0,2.7,12)]]});
const PAL={light:{a:"#1B1517",b:"#B0122E",c:"#8A0D23"},dark:{a:"#FFFFFF",b:"#FF8088",c:"#B0122E"},black:{a:"#1B1517",b:"#1B1517",c:"#1B1517"},white:{a:"#FFFFFF",b:"#FFFFFF",c:"#FFFFFF"}};
const inner=(g,p)=>g.s.filter(q=>q[1]).map(([r,d,t])=>`<path fill="${PAL[p][r]}" d="${d}"${t?` transform="translate(${n(t[0])} ${n(t[1])}) scale(${+t[2].toFixed(5)})"`:""}/>`).join("");
const svg=(g,p="light",bg="")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(g.w)} ${n(g.h)}" role="img"><title>DITI – Dhaka Institute of Technology &amp; Innovation</title>${bg?`<path fill="${bg}" d="M0 0h${n(g.w)}v${n(g.h)}H0z"/>`:""}${inner(g,p)}</svg>`;
// lockups, height 120
function lock(m,w,N){ if(!m){const k=.72*120/12,x=w.w*k+30;return{w:x+N.w*.33,h:120,s:[...at(w.s,0,16.8,k),["a",N.l1,[x,47,.33]],["a",N.l2,[x,92,.33]]]};}
 const k=120/m.h,x=m.w*k+26;return{w:Math.max(x+N.w*.205,x+w.w*5),h:120,s:[...at(m.s,0,0,k),...at(w.s,x,0,5),["a",N.l1,[x,89,.205]],["a",N.l2,[x,115,.205]]]};}
function icon(m){const k=Math.min(62/m.w,62/m.h);return{w:100,h:100,s:at(m.s,(100-m.w*k)/2,(100-m.h*k)/2,k)};}
