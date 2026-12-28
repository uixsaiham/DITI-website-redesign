const {spawn}=require("child_process"),fs=require("fs"),L=process.argv[2],D=__dirname,I=D+"/img";
const info=[
["final-logo","Chosen logo","The existing DITI symbol with the lettering and name from version 3. This is the logo now used on the website."],
["a-living-d","A. Living D","Small squares grow into a solid D, like a beginner becoming a graduate. Each programme gets its own pattern while the D stays the same. On screen, the squares can move.","Living"],
["b-growing-d","B. Growing D","The D is a progress bar for the 3-year journey. It gets longer and fills with crimson each year, and can stretch to fit a banner or sign.","Living"],
["c-diti-in-code","C. DITI in code","The symbol spells DITI in computer code (ASCII). Each column is one letter: a large square is 1 and a small square is 0. Any name can be written the same way.","Living"],
["v1-pixel-d","1. Pixel D","A tidier version of the current logo, with fewer, larger squares. The lettering sits on the same square grid."],
["v2-two-plus-one","2. Two plus one","A D in three parts. Two charcoal bars are the two years in Dhaka; the crimson curve is the UK year."],
["v3-step-d","3. Step D","The symbol is the first letter. A staircase climbs inside the D to one crimson square."],
["v4-lowercase","4. Lowercase diti","Soft, friendly letters. The two dots are crimson squares."],
["v5-forward-d","5. Forward D","An arrow cut into the D points ahead, from Dhaka to the UK. The letters have sharp, angled corners."],
["v6-three-tracks","6. Three tracks","Three lines form a D, one for each year, with crimson at the centre. The lettering is light and thin."],
["v7-four-tiles","7. Four tiles","Each letter has its own tile. The tiles sit in a row or stack into a square."],
["v8-data-lines","8. Data lines","A D built from five lines of data, with the middle one in crimson. The lettering is tall and narrow."],
["v9-shield","9. Pixel shield","A traditional university shield with stepped, pixel edges. The serif letters match the website headings."],
["v10-code-d","10. Code D","A square bracket and a round bracket make the D. The crimson square between them is a cursor."]];
const c=spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",["--headless=new","--user-data-dir="+D+"/chrome","--remote-debugging-port=0","about:blank"]);
const kill=setTimeout(()=>{console.log("timeout");c.kill();process.exit(1)},70000);let buf="";
c.stderr.on("data",d=>{buf+=d;const m=buf.match(/127\.0\.0\.1:(\d+)\/devtools/);if(m&&!c.go){c.go=1;main(m[1]).catch(e=>{console.log(e);c.kill();process.exit(1)});}});
async function main(port){
 const t=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type=="page"),ws=new WebSocket(t.webSocketDebuggerUrl);let id=0;const p={};
 ws.onmessage=e=>{const r=JSON.parse(e.data);if(r.id)p[r.id](r)};await new Promise(r=>ws.onopen=r);
 const s=(method,params={})=>new Promise(r=>{p[++id]=r;ws.send(JSON.stringify({id,method,params}))});
 const ev=async e=>{const r=(await s("Runtime.evaluate",{expression:e,returnByValue:true,awaitPromise:true})).result;if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails).slice(0,400));return r.result.value};
 await ev(fs.readFileSync(L+"/source/living/draw.js","utf8").replace(/^const /gm,"var ")+`;
 async function panel(svgs,bg,W,H,box){const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");x.fillStyle=bg;x.fillRect(0,0,W,H);
  const cell=W/svgs.length;for(let i=0;i<svgs.length;i++){const v=svgs[i].match(/viewBox="0 0 ([\\d.]+) ([\\d.]+)"/),w=+v[1],h=+v[2],k=Math.min(cell*box[0]/w,H*box[1]/h);
   const im=new Image();im.src="data:image/svg+xml;base64,"+btoa(unescape(encodeURIComponent(svgs[i].replace("<svg ",'<svg width="'+w*k+'" height="'+h*k+'" '))));await im.decode();
   x.drawImage(im,cell*i+(cell-w*k)/2,(H-h*k)/2,w*k,h*k);}return c.toDataURL("image/png").split(",")[1];}`);
 const rd=(d,f)=>fs.readFileSync(`${L}/${d}/${f}.svg`,"utf8"),save=async(n,sv,bg,W,H,box)=>fs.writeFileSync(`${I}/${n}.png`,Buffer.from(await ev(`panel(${JSON.stringify(sv)},"${bg}",${W},${H},${JSON.stringify(box)})`),"base64"));
 const G="#F5F6F8",K="#1B1517";
 for(const [d] of info){const v=d[0]!="a"&&d[0]!="b"&&d[0]!="c";
  await save(d+"-1",[rd(d,"horizontal")],G,1300,560,[.74,.5]);await save(d+"-2",[rd(d,"horizontal-reversed")],K,1300,560,[.74,.5]);
  await save(d+"-3",[rd(d,v?"compact":"wordmark")],G,1300,480,[.6,.42]);await save(d+"-4",[rd(d,"app-icon"),rd(d,"app-icon-crimson"),rd(d,"mark")],G,1300,480,[.62,.56]);
  await save(d+"-5",[rd(d,"mono-black")],"#FFFFFF",1300,440,[.6,.42]);await save(d+"-6",[rd(d,"mono-white")],"#B0122E",1300,440,[.6,.42]);}
 const g=async e=>await ev(e);
 await save("a-living-d-x",await g(`["base","ai","cyber","games","data"].map(k=>svg(living(null,k),"light"))`),G,2640,520,[.66,.66]);
 await save("b-growing-d-x",await g(`[[3,.33],[9,.55],[17,1]].map(k=>svg(grow(...k),"light"))`),G,2640,440,[.8,.4]);
 // PDF copy
 const b=n=>"data:image/png;base64,"+fs.readFileSync(`${I}/${n}.png`).toString("base64");
 const cap={"a-living-d":"Programme patterns, left to right: DITI, AI & data, Cyber Security, Games, Business IT","b-growing-d":"Left to right: Year 1 in Dhaka, Year 2 in Dhaka, UK top-up year"};
 fs.writeFileSync(D+"/info.json",JSON.stringify({info,cap}));
 const e=t=>t.replace(/&/g,"&amp;");
 const html=`<style>@page{size:A4;margin:18mm}*{box-sizing:border-box;margin:0}body{font:11pt/1.45 Arial;color:#1B1517;-webkit-print-color-adjust:exact}h1{font-size:28pt;margin-bottom:8pt}h2{font-size:21pt;margin-bottom:6pt}p{margin-bottom:10pt}.g{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}img{width:100%;display:block}.s{font-size:9.5pt;color:#555C68}.n{break-before:page}.ov{grid-template-columns:repeat(3,1fr);gap:10px}.ov p{margin:3px 0 4px;font-size:9.5pt;font-weight:bold}.bd{border:1px solid #E3E6EB}</style>
 <h1>DITI logo versions</h1><p>${e(intro[0])}</p><p>${intro[1]}</p><div class="g ov">${info.map(([d,t])=>`<div><img src="${b(d+"-1")}"><p>${t}</p></div>`).join("")}</div>`+
 info.map(([d,t,x])=>`<section class="n"><h2>${t}</h2><p>${e(x)}</p><div class="g">${[1,2,3,4,5,6].map(i=>`<div><img class="${i==5?"bd":""}" src="${b(d+"-"+i)}"><span class="s">${label[i]}</span></div>`).join("")}</div>${cap[d]?`<img src="${b(d+"-x")}"><p class="s">${e(cap[d])}</p>`:""}<p class="s" style="margin-top:10pt">Files: brand/logo/${d}</p></section>`).join("");
 fs.writeFileSync(D+"/p.html","<!doctype html><html lang=en><meta charset=utf-8><title>DITI logo versions</title>"+html);
 await s("Page.enable");await s("Page.navigate",{url:"file://"+D+"/p.html"});await new Promise(r=>setTimeout(r,2500));
 fs.writeFileSync(D+"/DITI-logo-versions.pdf",Buffer.from((await s("Page.printToPDF",{preferCSSPageSize:true,printBackground:true})).result.data,"base64"));
 clearTimeout(kill);c.kill();await word(cap);process.exit(0);}
const label={1:"Full logo",2:"Full logo on dark",3:"Short logo",4:"App icons and symbol",5:"One colour, black",6:"One colour, white"};
const intro=["This document shows the chosen logo for DITI – Dhaka Institute of Technology & Innovation, followed by the 13 other proposals. Versions A to C are living logos that can move or change on screen. Versions 1 to 10 are fixed symbols.","All versions use charcoal #1B1517 and crimson #B0122E, with light crimson #FF8088 on dark backgrounds."];
async function word(cap){const X=require("docx"),{Paragraph:P,TextRun:T,ImageRun,Table,TableRow,TableCell,WidthType,BorderStyle}=X;
 const none={style:BorderStyle.NONE,size:0,color:"FFFFFF"},bs={top:none,bottom:none,left:none,right:none};
 const img=(n,w,alt)=>{const f=fs.readFileSync(`${I}/${n}.png`);return new ImageRun({type:"png",data:f,transformation:{width:w,height:Math.round(w*f.readUInt32BE(20)/f.readUInt32BE(16))},altText:{title:alt,description:alt,name:alt}})};
 const small=(t,b)=>new P({spacing:{before:40,after:100},children:[new T({text:t,size:19,bold:b,color:b?"1B1517":"555C68"})]});
 const table=(cells,n)=>{const w=Math.floor(9860/n);const rows=[];for(let i=0;i<cells.length;i+=n){const r=cells.slice(i,i+n);while(r.length<n)r.push([new P("")]);rows.push(new TableRow({cantSplit:true,children:r.map(ch=>new TableCell({borders:bs,width:{size:w,type:WidthType.DXA},margins:{left:0,right:100,top:0,bottom:0},children:ch}))}));}
  return new Table({width:{size:w*n,type:WidthType.DXA},columnWidths:Array(n).fill(w),borders:{...bs,insideHorizontal:none,insideVertical:none},rows})};
 const pic=(n,w,alt)=>new P({keepNext:true,spacing:{before:0,after:0},children:[img(n,w,alt)]});
 const kids=[new P({heading:X.HeadingLevel.TITLE,children:[new T("DITI logo versions")]}),...intro.map(t=>new P(t)),table(info.map(([d,t])=>[pic(d+"-1",208,t+", full logo"),small(t,true)]),3)];
 for(const [d,t,x] of info){kids.push(new P({heading:X.HeadingLevel.HEADING_1,pageBreakBefore:true,children:[new T(t)]}),new P(x),table([1,2,3,4,5,6].map(i=>[pic(d+"-"+i,320,t+", "+label[i].toLowerCase()),small(label[i])]),2));
  if(cap[d])kids.push(new P({keepNext:true,spacing:{before:60,after:0},children:[img(d+"-x",650,cap[d])]}),small(cap[d]));kids.push(small("Files: brand/logo/"+d));}
 const h=(size,after)=>({run:{font:"Arial",size,bold:true,color:"1B1517"},paragraph:{spacing:{before:0,after},keepNext:true}});
 const doc=new X.Document({title:"DITI logo versions",creator:"DITI",styles:{default:{document:{run:{font:"Arial",size:22,color:"1B1517"},paragraph:{spacing:{after:160,line:290}}},title:h(56,160),heading1:h(42,120)}},
  sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1020,bottom:1020,left:1020,right:1020}}},children:kids}]});
 fs.writeFileSync(D+"/DITI-logo-versions.docx",await X.Packer.toBuffer(doc));console.log("ok");}
