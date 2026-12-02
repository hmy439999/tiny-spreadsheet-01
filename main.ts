import{mkdirSync as K,readdirSync as J,readFileSync as H,writeFileSync as Q}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',
V={e:'#VALUE!'},Z={e:'#DIV/0!'},Y={e:'#REF!'},X={e:'#NAME?'},W={e:'#N/A'},U={e:'#NUM!'},G={e:'#CIRC!'},
IS=v=>v?.e!==undefined,
T=v=>typeof v,
TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g,
at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
const t=[...s.matchAll(TOK)];let i=0;
const o=v=>t[i]?.[5]===v,
b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a},
q=()=>{
const e=t[i++];
if(e[1])return['l',+e[1]];
if(e[2])return['l',e[2].slice(1,-1).replaceAll('""','"')];
if(e[3]){const r=e[3].replaceAll('$','').split(':'),p=at(r[0]),u=r[1]?at(r[1]):p;return['g',[Math.min(p[0],u[0]),Math.min(p[1],u[1]),Math.max(p[0],u[0]),Math.max(p[1],u[1])],!r[1]]}
if(e[4]){const w=e[4].toUpperCase();if(o('(')){i++;const a=[];while(!o(')')){a.push(c());if(o(','))i++}i++;return['f',w,...a]}return['l',w==='TRUE'?true:w==='FALSE'?false:X]}
const a=c();i++;return a},
u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:q()),
p=()=>{let a=u();for(;o('%');i++)a=['p',a];return a},
c=b(b(b(b(b(p,'^'),'*/'),'+-'),'&'),'=<><=>=');
return c()}
function WB(t){
const M=new Map(),L=[],F2=[];
for(const l of t.split('\n')){
if(!l)continue;
const k=l.indexOf('\t'),s=l.slice(k+1),r=l.slice(0,k),[c,d]=at(r),x={};
if(s[0]==='='){x.a=P(s.slice(1));L.push(r)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(d*32+c,x)}
for(const x of M.values())if(x.a)F2.push(x);
const D=new Map(),
nm=(n,o)=>{if(n[0]==='g')o.push(n[1]);else for(let i=1;i<n.length;i++){const c=n[i];if(Array.isArray(c))nm(c,o)}};
for(const f of F2){
const r=[],s=new Set();
nm(f.a,r);
for(const q of r)for(let d=q[1];d<=q[3];d++)for(let c=q[0];c<=q[2];c++){const g=M.get(d*32+c);g&&g.a&&s.add(g)}
D.set(f,s)}
const C=new Set();
for(const f of F2){const s=new Set(),d=v=>D.get(v).forEach(w=>s.has(w)||(s.add(w),d(w)));d(f);if(s.has(f))C.add(f)}
const get=(c,r)=>{const x=M.get(r*32+c);return!x?null:x.a?C.has(x)?G:x.v??(x.v=ev(x.a)??0):x.v},
NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)\s*$/,
toNum=v=>IS(v)?v:T(v)==='string'?(m=>m?m[2]?+m[1]/100:+m[1]:V)(NT.exec(v)):v==null?0:+v,
toText=v=>IS(v)?v:T(v)==='string'?v:v==null?'':T(v)==='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'',
toBool=v=>IS(v)?v:T(v)==='string'?(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:V:v==null?false:!!v,
rk=v=>T(v)==='number'?0:T(v)==='string'?1:2,
ord=(a,b)=>{
if(a===null)a=[0,'',false][rk(b)];
if(b===null)b=[0,'',false][rk(a)];
const x=rk(a),y=rk(b);
if(x!==y)return x<y?-1:1;
if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}
return a<b?-1:a>b?1:0},
R=n=>n[0]==='g'?n[1]:null,
all=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o},
fin=x=>Number.isFinite(x)?x:U,
ag=(a,f)=>{const o=[];for(const n of a){const q=R(n);for(const v of q?all(q):[toNum(ev(n))]){if(IS(v))return v;if(!q||T(v)==='number')o.push(v)}}return f(o)},
look=(v,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x===null||IS(x)||rk(x)!==rk(v))continue;
const o=ord(x,v);
if(t===0){if(o===0)return k}
else if(t>0?o<=0:o>=0)f=k;
else break}
return f},
wh=v=>IS(v)?v:Math.trunc(v),
ac=(a,l,h)=>a.length<l||a.length>h,
wn=(a,i)=>wh(toNum(ev(a[i]))),
F={
SUM:a=>ag(a,x=>fin(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):Z),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of all(q))if(T(v)==='number')n++;continue}const v=ev(x);if(v!=null&&!IS(toNum(v)))n++}return n},
IF:a=>{
if(ac(a,2,3))return V;
const c=toBool(ev(a[0]));if(IS(c))return c;
return ev(a[c?1:2]??['l',false])},
VLOOKUP:a=>{
if(ac(a,3,4))return V;
const v=ev(a[0]);if(IS(v))return v;if(v===null)return W;
const q=R(a[1]);if(!q)return V;
const c=wn(a,2);if(IS(c))return c;
const p=toBool(ev(a[3]??['l',true]));if(IS(p))return p;
if(c<1)return V;
if(c>q[2]-q[0]+1)return Y;
const k=look(v,all([q[0],q[1],q[0],q[3]]),p?1:0);
return k<0?W:get(q[0]+c-1,q[1]+k)},
INDEX:a=>{
if(ac(a,2,3))return V;
const q=R(a[0]);if(!q)return V;
let r=wn(a,1);if(IS(r))return r;
let c=1;
if(a.length===3){c=wn(a,2);if(IS(c))return c}
else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return V;
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return Y;
return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{
if(ac(a,2,3))return V;
const v=ev(a[0]);if(IS(v))return v;if(v===null)return W;
const q=R(a[1]);if(!q)return V;
let t=wh(toNum(ev(a[2]??['l',1])));if(IS(t))return t;t=Math.sign(t);
if(q[1]!==q[3]&&q[0]!==q[2])return W;
const k=look(v,all(q),t);
return k<0?W:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?all(q):[ev(x)]){const t=toText(v);if(IS(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:a=>{if(ac(a,1,1))return V;const t=toText(ev(a[0]));return IS(t)?t:t.length},
DATE:a=>{
if(ac(a,3,3))return V;
const[y,m,d]=a.map((_,i)=>wn(a,i));
for(const v of[y,m,d])if(IS(v))return v;
if(y<1900||y>9999)return U;
const s=(Date.UTC(y,m-1,d)-Date.UTC(1899,11,30))/864e5;
return s>=61&&s<=2958465?s:U},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2)};
function side(a,l){
if(ac(a,1,2))return V;
const t=toText(ev(a[0]));if(IS(t))return t;
const n=a.length===2?wn(a,1):1;if(IS(n))return n;
if(n<0)return V;
return l?t.slice(0,n):n===0?'':t.slice(-n)}
function part(a,k){
if(ac(a,1,1))return V;
let n=toNum(ev(a[0]));if(IS(n))return n;
n-=n%1;
if(n<61||n>2958465)return U;
const t=new Date(864e5*(n-25569));
return k===0?t.getUTCFullYear():k===1?t.getUTCMonth()+1:t.getUTCDate()}
function ev(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[2]?get(n[1][0],n[1][1]):V;
if(k==='n'){
const x=toNum(ev(n[2]));
return IS(x)?x:n[1]==='+'?x:-x||0}
if(k==='p'){const x=toNum(ev(n[1]));return IS(x)?x:x/100}
if(k==='f')return Object.hasOwn(F,n[1])?F[n[1]](n.slice(2)):X;
return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){
if(o==='&'){const s=toText(a),t=IS(s)?s:toText(b);return IS(t)?t:s+t}
if('<>='.includes(o[0])){
if(IS(a))return a;if(IS(b))return b;
const d=ord(a,b);
return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
const x=toNum(a);if(IS(x))return x;
const y=toNum(b);if(IS(y))return y;
if(o==='/')return y===0?Z:fin(x/y);
if(o==='^'){if(x===0)return y===0?U:y<0?Z:0;const p=Math.pow(x,y);return Number.isNaN(p)?U:fin(p)}
return fin({'+':x+y,'-':x-y,'*':x*y}[o])}
const fmt=v=>IS(v)?v.e:T(v)==='string'?JSON.stringify(v):T(v)==='boolean'?(v?'TRUE':'FALSE'):v+'';
return L.map(r=>{const[c,d]=at(r);return r+'\t'+fmt(get(c,d))+'\n'}).join('')}
for(const id of J(I)){
K(O+'/'+id,{recursive:true});
Q(O+'/'+id+'/values.txt',WB(H(I+'/'+id+'/workbook.txt','utf8')))}
