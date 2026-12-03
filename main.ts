import fs from'node:fs';
const V={e:'#VALUE!'},N={e:'#NUM!'},D={e:'#DIV/0!'},A={e:'#N/A'},R={e:'#REF!'},G={e:'#NAME?'},C={e:'#CIRC!'},IE=v=>v&&v.e!==undefined,RN=/^[+-]?(\d+\.?\d*|\.\d+)%?$/,EP=-2209161600000,K=(c,r)=>String.fromCharCode(65+c)+r,fn=v=>isFinite(v)?v:N,r=v=>v===+v?0:v+''===v?1:2;
function th(v){if(IE(v))throw v;return v;}
function cv(v,m){if(v==null)return[0,'',false][m];if(IE(v))return v;if(v===+v)return[v,+v.toPrecision(15)+'',v!==0][m];if(v===!!v)return[v?1:0,v?'TRUE':'FALSE',v][m];if(v+''===v){if(m===1)return v;if(!m){const t=v.trim();if(!RN.test(t))return V;return t.endsWith('%')?+t.slice(0,-1)/100:+t;}const t=v.toLowerCase();return t==='true'?true:t==='false'?false:V;}return V;}
function cmp(a,b){a=a??[0,'',false][r(b)];b=b??[0,'',false][r(a)];const x=r(a),y=r(b);if(x!==y)return x-y;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;}
let cs,od,eg,mm,cc,ed;
function gv(k){const c=cs[k];if(!c)return null;if(!c.f)return c.v;if(cc[k])return C;if(k in mm)return mm[k];try{return mm[k]=ev(c.f);}catch(e){return mm[k]=e;}}
function rc(a,b,c,d,f){for(let r=Math.min(b,d);r<=Math.max(b,d);r++)for(let q=Math.min(a,c);q<=Math.max(a,c);q++)f(q,r);}
function rg(a,b,c,d){const x=[];rc(a,b,c,d,(q,r)=>x.push(gv(K(q,r))));return x;}
function ri(n){if(n[0]==='r')return{v:[gv(K(n[1],n[2]))],w:1,h:1};if(n[0]==='g')return{v:rg(n[1],n[2],n[3],n[4]),w:n[3]-n[1]+1,h:n[4]-n[2]+1};return null;}
function tok(s){return[...s.matchAll(/(\d*\.?\d+)|("(?:[^"]|"")*")|([A-Za-z$][\w$]*)|(<=|>=|<>|[<>=&+*\/%(),:^-])/g)].map(m=>m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).split('""').join('"')]:m[3]?['w',m[3]]:['o',m[4]]);}
function parse(s){
const T=tok(s);let p=0;ed=new Set();const is=x=>T[p]&&T[p][0]==='o'&&T[p][1]===x;const rf=w=>{const m=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);return m?[m[1].toUpperCase().charCodeAt(0)-65,+m[2]]:null;};
function pr(){const t=T[p++];if(!t)return G;if('ns'.includes(t[0]))return t;if(t[0]==='w'){const w=t[1].toUpperCase();if(is('(')){T[p++];const a=[];while(!is(')')){a.push(cm());if(is(','))T[p++];}T[p++];return['c',w,...a];}const m=rf(w);if(m){if(is(':')){T[p++];const u=rf(T[p++][1]);rc(m[0],m[1],u[0],u[1],(q,r)=>ed.add(K(q,r)));return['g',m[0],m[1],u[0],u[1]];}ed.add(K(m[0],m[1]));return['r',m[0],m[1]];}if(w==='TRUE')return['b',true];if(w==='FALSE')return['b',false];return G;}if(t[1]==='('){const e=cm();T[p++];return['w',e];}return G;}
const P={'=':1,'<':1,'>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};function un(){let n;if(is('-')||is('+')){const o=T[p++][1];n=['u',o,un()];}else n=pr();while(is('%')){T[p++];n=['p',n];}return n;}function cm(m=1){let l=un();for(;;){const t=T[p];if(!t||t[0]!=='o')break;const q=P[t[1][0]];if(!(q>=m))break;T[p++];l=['o',t[1],l,cm(q+1)];}return l;}
return cm();}
function ev(n){const t=n[0];if('nsb'.includes(t))return n[1];if(t==='w')return ev(n[1]);if(t==='r')return gv(K(n[1],n[2]));if(t==='g')return V;if(t==='p')return th(cv(ev(n[1]),0))/100;if(t==='u'){if(n[1]==='+')return ev(n[2]);return -th(cv(ev(n[2]),0))||0;}return t==='o'?bo(n):cl(n);}
function bo(n){const o=n[1],l=th(ev(n[2])),r=th(ev(n[3]));if(o==='&')return th(cv(l,1))+th(cv(r,1));if('><='.includes(o[0])){const c=cmp(l,r);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}const a=th(cv(l,0)),b=th(cv(r,0));if(o==='/')return b===0?D:fn(a/b);if(o==='^')return a===0?(b===0?N:b<0?D:fn(a**b)):fn(a**b);return fn(o==='+'?a+b:o==='-'?a-b:a*b);}
function ea(a){const o=[];for(const x of a){const r=ri(x);for(const v of r?r.v:[ev(x)])o.push([v,r?1:0]);}return o;}
function ag(a,mode){let s=0,c=0,mn=1/0,mx=-1/0;const ad=n=>{s+=n;c++;if(n<mn)mn=n;if(n>mx)mx=n;};for(const[v,r]of ea(a)){const q=th(r?v:cv(v,0));if(q===+q)ad(q);}if(mode===0)return fn(s);if(mode===1)return c?fn(s/c):D;return c?(mode===2?mn:mx):0;}
function cn(a){let c=0;for(const[v,r]of ea(a)){if(r){if(v===+v)c++;}else if(v===+v||v===!!v)c++;else if(v+''===v&&!IE(cv(v,0)))c++;}return c;}
function lk(v,L,t){let l=-1;for(let i=0;i<L.length;i++){const c=L[i];if(c===null||IE(c)||r(c)!==r(v))continue;const d=cmp(c,v);if(!t){if(!d)return i;continue;}if(t===1?d>0:d<0)break;l=i;}return l;}
function gi(a,i){return Math.trunc(th(cv(ev(a[i]),0)));}
function tb(a,k){let v,t;if(k!==1){v=th(ev(a[0]));if(v===null)return A;}t=ri(a[k===1?0:1]);if(!t)return V;if(k===0){const c=gi(a,2);const ap=a.length>3?th(cv(ev(a[3]),2)):true;if(c<1||c>t.w)return c<1?V:R;const f=t.v.filter((_,i)=>i%t.w===0);const i=lk(v,f,ap?1:0);if(i<0)return A;return t.v[i*t.w+c-1];}if(k===1){let r,c;if(a.length===2){r=gi(a,1);c=1;if(t.h===1&&t.w>1){c=r;r=1;}}else{r=gi(a,1);c=gi(a,2);}if(r<1||c<1||r>t.h||c>t.w)return r<1||c<1?V:R;return t.v[(r-1)*t.w+c-1];}let ty=1;if(a.length>2){const q=gi(a,2);ty=q>0?1:q<0?-1:0;}if(t.h>1&&t.w>1)return A;const i=lk(v,t.v,ty);return i<0?A:i+1;}
function iff(a){const c=th(cv(ev(a[0]),2));return c?ev(a[1]):a.length>2?ev(a[2]):false;}
function cx(a){let s='';for(const[v]of ea(a))s+=th(cv(v,1));return s;}
function lr(a,m){const t=th(cv(ev(a[0]),1));let q=1;if(a.length>1)q=gi(a,1);if(q<0)return V;return m?q?t.slice(-q):'':t.slice(0,q);}
function ln(a){return th(cv(ev(a[0]),1)).length;}
function dt(a){const y=gi(a,0),mo=gi(a,1),d=gi(a,2);if(y<1900||y>9999)return N;const s=Math.round((Date.UTC(y,mo-1,d)-EP)/864e5);if(!isFinite(s)||s<61||s>2958465)return N;return s;}
function ym(a,m){const f=Math.floor(th(cv(ev(a[0]),0)));if(f<61||f>2958465)return N;const z=new Date(EP+f*864e5);return[z.getUTCFullYear(),z.getUTCMonth()+1,z.getUTCDate()][m];}
const F={SUM:[ag,0],AVERAGE:[ag,1],MIN:[ag,2],MAX:[ag,3],COUNT:[cn,0],IF:[iff,0],VLOOKUP:[tb,0],INDEX:[tb,1],MATCH:[tb,2],CONCAT:[cx,0],LEFT:[lr,0],RIGHT:[lr,1],LEN:[ln,0],DATE:[dt,0],YEAR:[ym,0],MONTH:[ym,1],DAY:[ym,2]};
function cl(n){const f=F[n[1]];if(!f)return G;return f[0](n.slice(2),f[1]);}
function fmt(v){return v===null?'0':v===+v?v+'':v+''===v?'"'+v+'"':v===!!v?v?'TRUE':'FALSE':v.e||V.e;}
const e=process.env,IN=e.MAKEFUN_INPUT_DIR||'/input',OU=e.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(IN)){
const p=IN+'/'+id+'/workbook.txt';cs={};od=[];eg={};mm={};cc={};const wb=fs.readFileSync(p,'utf8').trim();
for(const line of wb.split('\n')){const[ref,ct]=line.split('\t');const cell=ct[0]==='='?{f:parse(ct.slice(1))}:ct[0]==="'"?{v:ct.slice(1)}:ct==='TRUE'||ct==='FALSE'?{v:ct==='TRUE'}:ct&&+ct==ct?{v:+ct}:{v:ct};cs[ref]=cell;if(cell.f){od.push(ref);eg[ref]=ed;}}
for(const k of od){const s={[k]:1},q=[...eg[k]];let x;while(x=q.pop()){if(x===k){cc[k]=1;break;}if(!s[x]){s[x]=1;q.push(...(eg[x]||[]));}}}
let out='';for(const k of od)out+=k+'\t'+fmt(gv(k))+'\n';fs.mkdirSync(OU+'/'+id,{recursive:true});fs.writeFileSync(OU+'/'+id+'/values.txt',out);
}
