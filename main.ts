import*as fs from"node:fs";
const{MAKEFUN_INPUT_DIR:A="/input",MAKEFUN_OUTPUT_DIR:U="/output"}=process.env;
const E=c=>({e:c}),V="#VALUE!",D0="#DIV/0!",NM="#NAME?",NA="#N/A",NU="#NUM!",EP=Date.UTC(1899,11,30),M=Math;
const $=v=>v&&typeof v=="object",N=v=>typeof v=="number",T=v=>typeof v=="string",B=v=>typeof v=="boolean";
const TN=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(%?)\s*$/;
const tn=v=>{if($(v))throw v;if(N(v)||B(v))return N(v)?v:+v;if(v==null)return 0;let m=TN.exec(v);if(!m)throw E(V);return m[2]?+m[1]/100:+m[1];};
const tt=v=>{if($(v))throw v;if(T(v))return v;if(v==null)return"";if(B(v))return v?"TRUE":"FALSE";return""+(+v.toPrecision(15));};
const tb=v=>{if($(v))throw v;if(B(v)||N(v))return !!v;if(v==null)return false;if(/^true$/i.test(v))return true;if(/^false$/i.test(v))return false;throw E(V);};
const bz=(v,w)=>v==null?N(w)?0:T(w)?"":false:v;
const ord=(a,b)=>{let x=N(a)?0:T(a)?1:2,y=N(b)?0:T(b)?1:2;if(x!==y)return x<y?-1:1;if(T(a))a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const co=(o,a,b)=>{if($(a))throw a;if($(b))throw b;a=bz(a,b);b=bz(b,a);let r=ord(a,b);return o==="="?r===0:o==="<>"?r!==0:o==="<"?r<0:o===">"?r>0:o==="<="?r<=0:r>=0;};
const lk=(v,cs,t)=>{let b=-1;for(let i=0;i<cs.length;i++){let c=cs[i];if(c===null||$(c)||typeof c!==typeof v)continue;let r=ord(c,v);if(t===0){if(r===0)return i;}else{if(t===1?r>0:r<0)break;b=i;}}return b;};
let S,I;
const ws=()=>{while(S[I]===" ")I++;};
const Z=()=>S.slice(I);
const RX=[/^(<>|<=|>=|=|<|>)/,/^&/,/^[+-]/,/^[*/]/,/^\^/];
const RR=/^\$?([A-Za-z])\$?(\d+)/;
const pl=k=>{if(k===5){ws();let c=S[I];if(c==="-"){I++;return["neg",pl(5)];}if(c==="+"){I++;return pl(5);}let n=pr();while(ws(),S[I]==="%"){I++;n=["%",n];}return n;}let l=pl(k+1),m;while(ws(),m=RX[k].exec(Z())){I+=m[0].length;l=k===0?["c",m[0],l,pl(k+1)]:[m[0],l,pl(k+1)];}return l;};
const pr=()=>{ws();let c=S[I];if(/\d/.test(c)){let m=/^\d+(\.\d+)?/.exec(Z());I+=m[0].length;return["n",+m[0]];}if(c==='"'){let m=/^"((?:""|[^"])*)"/.exec(Z());I+=m[0].length;return["s",m[1].replace(/""/g,'"')];}if(c==="("){I++;let n=pl(0);ws();if(S[I]===")")I++;return n;}let m=RR.exec(Z());if(m){I+=m[0].length;ws();if(S[I]===":"){I++;ws();let q=RR.exec(Z());I+=q[0].length;return["R",m[1]+m[2],q[1]+q[2]];}return["r",m[1]+m[2]];}m=/^[A-Za-z]+/.exec(Z());if(m){I+=m[0].length;let w=m[0].toUpperCase();if(w==="TRUE")return["b",true];if(w==="FALSE")return["b",false];ws();if(S[I]==="("){I++;let a=[];ws();if(S[I]!==")"){while(S[I]!==")"){a.push(pl(0));ws();if(S[I]===",")I++;}}ws();if(S[I]===")")I++;return["f",w,a];}}return["e",NM];};
const rc=r=>[r.charCodeAt(0)-65,+r.slice(1)];
let cells,order,cyc,memo;
const val=r=>{let c=cells[r];if(!c)return null;if(!c.f)return c.v;if(cyc.has(r))return E("#CIRC!");if(r in memo)return memo[r];try{return memo[r]=ev(c.f);}catch(e){return memo[r]=e;}};
const ex=(n,f)=>{if(n[0]==="r"){f(n[1]);return[1,1];}let a=rc(n[1]),b=rc(n[2]),x=M.min(a[0],b[0]),y=M.min(a[1],b[1]),w=M.abs(a[0]-b[0])+1,h=M.abs(a[1]-b[1])+1;for(let r=y;r<y+h;r++)for(let q=x;q<x+w;q++)f(String.fromCharCode(65+q)+r);return[w,h];};
const tab=n=>{if(n[0]!=="r"&&n[0]!=="R")return null;let cs=[],d=ex(n,r=>cs.push(val(r)));return{w:d[0],h:d[1],cs};};
const gi=x=>M.trunc(tn(ev(x)));
const ea=(a,f)=>{for(const x of a){let t=tab(x);if(t){for(const v of t.cs)f(v,1);}else f(ev(x),0);}};
const AR={SUM:10,AVERAGE:10,MIN:10,MAX:10,COUNT:10,CONCAT:10,IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
const fn=(nm,a)=>{
 let r=AR[nm];if(r===undefined)return E(NM);if(a.length<(r/10|0)||r%10&&a.length>r%10)return E(V);
 switch(nm){
 case"IF":{let c=tb(ev(a[0]));return c?ev(a[1]):a.length>2?ev(a[2]):false;}
 case"LEN":return tt(ev(a[0])).length;
 case"LEFT":case"RIGHT":{let v=tt(ev(a[0])),n=1;if(a.length>1)n=gi(a[1]);if(n<0)return E(V);return nm==="LEFT"?v.slice(0,n):v.slice(-n||v.length);}
 case"DATE":{let y=gi(a[0]),m=gi(a[1]),d=gi(a[2]);if(y<1900||y>9999)return E(NU);let s=(Date.UTC(y,m-1,d)-EP)/864e5;return s>=61&&s<=2958465?s:E(NU);}
 case"YEAR":case"MONTH":case"DAY":{let s=M.floor(tn(ev(a[0])));if(!(s>=61&&s<=2958465))return E(NU);let t=new Date(EP+s*864e5);return t["getUTC"+(nm[0]==="Y"?"FullYear":nm[0]==="M"?"Month":"Date")]()+(nm[0]==="M"?1:0);}
 case"COUNT":{let n=0;for(const x of a){let t=tab(x);if(t){for(const v of t.cs)if(N(v))n++;}else{let v;try{v=ev(x);}catch(e){continue;}if(N(v)||B(v)||T(v)&&TN.test(v))n++;}}return n;}
 case"CONCAT":{let s="";ea(a,v=>{if($(v))throw v;s+=tt(v);});return s;}
 case"VLOOKUP":{let v=ev(a[0]);if($(v))return v;if(v===null)return E(NA);let t=tab(a[1]);if(!t)return E(V);let c=gi(a[2]);let ap=a.length>3?tb(ev(a[3])):true;if(c<1||c>t.w)return E(c<1?V:"#REF!");let f=t.cs.filter((_,i)=>i%t.w===0);let i=lk(v,f,ap?1:0);return i<0?E(NA):t.cs[i*t.w+c-1];}
 case"INDEX":{let t=tab(a[0]);if(!t)return E(V);let x=gi(a[1]),r,w;if(a.length===2){r=t.h===1&&t.w>1?1:x;w=t.h===1&&t.w>1?x:1;}else{r=x;w=gi(a[2]);}if(r<1||w<1||r>t.h||w>t.w)return E(r<1||w<1?V:"#REF!");return t.cs[(r-1)*t.w+w-1];}
 case"MATCH":{let v=ev(a[0]);if($(v))return v;if(v===null)return E(NA);let t=tab(a[1]);if(!t)return E(V);let y=a.length>2?gi(a[2]):1;y=y>0?1:y<0?-1:0;if(t.h>1&&t.w>1)return E(NA);let i=lk(v,t.cs,y);return i<0?E(NA):i+1;}
 }
 let ns=[];ea(a,(v,c)=>{if($(v))throw v;if(c){if(N(v))ns.push(v);}else ns.push(tn(v));});
 let s=0;for(const x of ns)s+=x;if(!isFinite(s))return E(NU);
 return nm==="SUM"?s:nm==="AVERAGE"?ns.length?s/ns.length:E(D0):ns.length?M[nm==="MIN"?"min":"max"](...ns):0;
};
const ev=n=>{
 switch(n[0]){
 case"n":case"s":case"b":return n[1];
 case"e":return E(n[1]);
 case"r":return val(n[1]);
 case"R":return E(V);
 case"%":return tn(ev(n[1]))/100;
 case"neg":{let v=tn(ev(n[1]));return v===0?0:-v;}
 case"&":return tt(ev(n[1]))+tt(ev(n[2]));
 case"c":return co(n[1],ev(n[2]),ev(n[3]));
 case"f":return fn(n[1],n[2]);
 default:{let x=tn(ev(n[1])),y=tn(ev(n[2])),o=n[0],r;if(o==="/"){if(y===0)return E(D0);r=x/y;}else if(o==="^"){if(x===0&&y===0)return E(NU);if(x===0&&y<0)return E(D0);r=M.pow(x,y);if(isNaN(r))return E(NU);}else r=o==="+"?x+y:o==="-"?x-y:x*y;if(!isFinite(r))return E(NU);return r===0?0:r;}
 }
};
const rf=(n,o)=>{if(!Array.isArray(n))return;if(n[0]==="r"||n[0]==="R"){ex(n,r=>o.push(r));return;}n.forEach(x=>rf(x,o));};
for(const id of fs.readdirSync(A).sort()){
 let wb=fs.readFileSync(`${A}/${id}/workbook.txt`,"utf8");
 cells={};order=[];cyc=new Set();memo={};
 for(let line of wb.split("\n")){
  if(!line)continue;
  let[r,c]=line.split("\t");
  if(c[0]==="="){S=c.slice(1);I=0;cells[r]={f:pl(0)};order.push(r);}
  else if(c[0]==="'")cells[r]={v:c.slice(1)};
  else if(c==="TRUE"||c==="FALSE")cells[r]={v:c==="TRUE"};
  else if(/^-?\d+(\.\d+)?$/.test(c))cells[r]={v:+c};
  else cells[r]={v:c};
 }
 let ed={};
 for(const r of order){let o=[];rf(cells[r].f,o);ed[r]=o.filter(x=>cells[x]&&cells[x].f);}
 for(const r of order){let s=new Set(ed[r]);for(let n=0;s.size>n;){n=s.size;s.forEach(x=>ed[x].forEach(y=>s.add(y)));}if(s.has(r))cyc.add(r);}
 fs.mkdirSync(`${U}/${id}`,{recursive:!0});
 fs.writeFileSync(`${U}/${id}/values.txt`,order.map(r=>{let v=val(r);return r+"\t"+(v===null?"0":N(v)?v===0?"0":""+v:T(v)?JSON.stringify(v):B(v)?v?"TRUE":"FALSE":v.e)+"\n";}).join(""));
}
