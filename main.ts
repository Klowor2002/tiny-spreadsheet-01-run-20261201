import*as F from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[D,V,R,M,NA,U,K]='#DIV/0!,#VALUE!,#REF!,#NAME?,#N/A,#NUM!,#CIRC!'.split(',').map(c=>({e:c}));
const isE=v=>v&&typeof v=='object',fl=Math.floor;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)],mk2=s=>{const[p,q]=s.replaceAll('$','').split(':').map(at),[a,b]=p,[c,d]=q??p;
return q?['g',a<c?a:c,b<d?b:d,a>c?a:c,b>d?b:d]:['r',a,b];};
function parse(src){const ts=[];
for(const m of src.matchAll(TOK))ts.push(m[1]?['l',+m[1]]:m[2]?['l',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?mk2(m[3]):m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);
let i=0;const op=v=>ts[i]?.[0]==='o'&&ts[i][1]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]?.[0]==='o'&&ops.includes(ts[i][1]))a=['b',ts[i++][1],a,nx()];return a;};
const prim=()=>{const t=ts[i++];
if(t[0]!=='w')return t[0]==='o'?(e=>{i++;return e;})(cmp()):t;
if(!op('('))return t[1]==='TRUE'?['l',true]:t[1]==='FALSE'?['l',false]:['l',M];
const args=[];for(i++;!op(')');op(',')&&i++)args.push(cmp());i++;return['f',t[1],args];};
const un=()=>op('-')?(i++,['b','-',['l',0],un()]):op('+')?(i++,un()):prim();
const pct=()=>{let a=un();while(op('%')){i++;a=['b','/',a,['l',100]];}return a;};
const cmp=bin(bin(bin(bin(bin(pct,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp();}
function book(text){const C=new Map(),L=[];
for(const ln of text.split('\n')){if(!ln)continue;
const t=ln.indexOf('\t'),s=ln.slice(t+1),nm=ln.slice(0,t),[c,r]=at(nm),x={r:nm,c,y:r};
if(s[0]==='='){x.a=parse(s.slice(1));L.push(x);}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x);}
const gt=(c,r)=>{const x=C.get(r*32+c);return!x?null:!x.a?x.v:x.v!==undefined?x.v:x.b?(x.t=1,K):(x.b=1,x.v=(v=>x.t?K:v===null?0:v)(ev(x.a)),x.b=0,x.v);};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,N=v=>typeof v==='number'?v:v===null?0:isE(v)?v:typeof v==='boolean'?v?1:0:(m=>m?(m[2]?+m[1]/100:+m[1]):V)(NR.exec(v)),S=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15))),B=v=>typeof v==='boolean'||isE(v)?v:v===null?false:typeof v==='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:V)(v.toUpperCase()),rk=v=>typeof v==='number'?0:typeof v==='string'?1:2,df=o=>typeof o==='number'?0:typeof o==='string'?'':false;
const cp=(a,b)=>{if(a===null)a=b===null?0:df(b);if(b===null)b=df(a);
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;},rc=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null,cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gt(c,r));return o;};
const ns=A=>{const o=[];
for(const a of A){const q=rc(a);
if(q)for(const v of cs(q)){if(isE(v))return v;if(typeof v==='number')o.push(v);}
else{const v=N(ev(a));if(isE(v))return v;o.push(v);}}return o;};
const ag=(A,f)=>{const x=ns(A);return x.e?x:f(x);},sm=x=>x.reduce((s,n)=>s+n,0);
const lk=(v,L,t)=>{let f=-1;const rv=rk(v);
for(let k=0;k<L.length;k++){const x=L[k];
if(x===null||isE(x)||rk(x)!==rv)continue;
const o=cp(x,v);
if(t===0){if(o===0)return k;}
else if(t===1?o<=0:o>=0)f=k;
else break;}return f;};
const wh=v=>isE(v)?v:Math.trunc(v),wn=a=>wh(N(ev(a))),ct=(A,lo,hi)=>A.length>=lo&&A.length<=hi,fi=x=>Number.isFinite(x)?x:U,vq=A=>{const v=ev(A[0]),q=rc(A[1]);return isE(v)?v:v===null?NA:q?[v,q]:V;};
function side(A,L){if(!ct(A,1,2))return V;
const t=S(ev(A[0]));if(isE(t))return t;
const n=A.length===2?wn(A[1]):1;if(isE(n))return n;if(n<0)return V;
return L?t.slice(0,n):n===0?'':t.slice(-n);}
function part(A,k){if(!ct(A,1,1))return V;
let n=N(ev(A[0]));if(isE(n))return n;
n=fl(n);if(n<61||n>2958465)return U;
const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const FN={
SUM:A=>ag(A,x=>fi(sm(x))),AVERAGE:A=>ag(A,x=>x.length?fi(sm(x)/x.length):D),
MIN:A=>ag(A,x=>x.length?Math.min(...x):0),MAX:A=>ag(A,x=>x.length?Math.max(...x):0),
COUNT:A=>{let n=0;
for(const a of A){const q=rc(a);
if(q)for(const v of cs(q))n+=typeof v==='number'?1:0;
else{const v=ev(a);n+=typeof v==='number'||typeof v==='boolean'||(typeof v==='string'&&!isE(N(v)))?1:0;}}return n;},
IF:A=>{if(!ct(A,2,3))return V;
const c=B(ev(A[0]));if(isE(c))return c;
return c?ev(A[1]):A.length===3?ev(A[2]):false;},
VLOOKUP:A=>{if(!ct(A,3,4))return V;
const z=vq(A);if(z.e)return z;
const[v,q]=z,col=wn(A[2]);if(isE(col))return col;
const ap=A.length===4?B(ev(A[3])):true;if(isE(ap))return ap;
if(col<1)return V;if(col>q[2]-q[0]+1)return R;
const k=lk(v,cs([q[0],q[1],q[0],q[3]]),ap?1:0);
return k<0?NA:gt(q[0]+col-1,q[1]+k);},
INDEX:A=>{if(!ct(A,2,3))return V;
const q=rc(A[0]);if(!q)return V;
let row=wn(A[1]),col=1;if(isE(row))return row;
if(A.length===3){col=wn(A[2]);if(isE(col))return col;}
else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}
return row<1||col<1?V:row>q[3]-q[1]+1||col>q[2]-q[0]+1?R:gt(q[0]+col-1,q[1]+row-1);},
MATCH:A=>{if(!ct(A,2,3))return V;
const z=vq(A);if(z.e)return z;
const[v,q]=z;let t=A.length===3?wn(A[2]):1;
if(isE(t))return t;t=Math.sign(t);
if(q[1]!==q[3]&&q[0]!==q[2])return NA;
const k=lk(v,cs(q),t);return k<0?NA:k+1;},
CONCAT:A=>{let s='';
for(const a of A){const q=rc(a);
for(const v of q?cs(q):[ev(a)]){const t=S(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:A=>side(A,1),RIGHT:A=>side(A,0),
LEN:A=>{if(!ct(A,1,1))return V;const t=S(ev(A[0]));return isE(t)?t:t.length;},
DATE:A=>{if(!ct(A,3,3))return V;
const p=A.map(wn),e2=p.find(isE);
if(e2)return e2;
if(p[0]<1900||p[0]>9999)return U;
const mo=p[0]*12+p[1]-1,yy=fl(mo/12),s=Date.UTC(yy,mo%12,1)/864e5+p[2]+25568;
return s<61||s>2958465?U:s;},
YEAR:A=>part(A,0),MONTH:A=>part(A,1),DAY:A=>part(A,2)};
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='r')return gt(n[1],n[2]);
if(k==='g')return V;
if(k==='f')return FN[n[1]]?FN[n[1]](n[2]):M;
const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op==='&'){const s=S(a);if(isE(s))return s;const t=S(b);return isE(t)?t:s+t;}
if('= <> < > <= >='.split(' ').includes(op)){
if(isE(a))return a;if(isE(b))return b;
const o=cp(a,b);
return op==='='?!o:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}
const x=N(a);if(isE(x))return x;
const y=N(b);if(isE(y))return y;
if(op==='+')return fi(x+y);
if(op==='-')return fi(x-y);
if(op==='*')return fi(x*y);
if(op==='/')return y===0?D:fi(x/y);
if(x===0)return y===0?U:y<0?D:0;
const p=Math.pow(x,y);return Number.isNaN(p)?U:fi(p);}
const fmt=v=>isE(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v);
return L.map(x=>`${x.r}\t${fmt(gt(x.c,x.y))}\n`).join('');}
for(const id of F.readdirSync(I)){F.mkdirSync(`${O}/${id}`,{recursive:true});F.writeFileSync(`${O}/${id}/values.txt`,book(F.readFileSync(`${I}/${id}/workbook.txt`,'utf8')));}
