const fs=require("fs"),S=__dirname,OUT=process.argv[2];const N=JSON.parse(fs.readFileSync(S+"/names.json"));
const src=fs.readFileSync(S+"/draw.js","utf8");eval(src.replace(/^const /gm,"var "));
const V={"a-living-d":[living(),wLiving(),livingSmall()],"b-growing-d":[null,grow(9,.55),grow(3.6,1,false)],"g-turning-d":[turning(),wTurning(),turning()],
 "i-hidden-name":[hidden(),wPlain(),hidden()],"n-open-door":[openDoor(),wPlain(),openDoor()],"s-kite":[kite(),wPlain(),kite()],"v-power-on":[powerOn(),wPlain(),powerOn()]};
for(const [k,[m,w,ic]] of Object.entries(V)){const d=OUT+"/"+k;fs.mkdirSync(d,{recursive:true});const l=lock(m,w,N),mk=m||grow(3.6,1,false),W=(f,g,p,bg)=>fs.writeFileSync(`${d}/${f}.svg`,svg(g,p,bg)+"\n");
 W("horizontal",l,"light");W("horizontal-reversed",l,"dark");W("mark",mk,"light");W("mark-reversed",mk,"dark");W("wordmark",w,"light");W("wordmark-reversed",w,"dark");W("mono-black",l,"black");W("mono-white",l,"white");W("app-icon",icon(ic),"dark","#1B1517");W("app-icon-crimson",icon(ic),"white","#B0122E");}
fs.writeFileSync(OUT+"/innovation.html",fs.readFileSync(S+"/page.html","utf8").replace("/*DRAW*/",()=>src+"\nconst N="+JSON.stringify(N)+";"));
