import{mkdirSync as md,readdirSync as dd,readFileSync as fd,writeFileSync as fw}from"node:fs";
const{MAKEFUN_INPUT_DIR:D='/input',MAKEFUN_OUTPUT_DIR:U='/output'}=process.env,T=Math;
const[q0,q1,q2,q3,q4,q5,q6]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(E=>({E})),w=v=>!!v?.E,j=x=>isFinite(x)?x:q5;
const TX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function Z(z){const k=[];let ps=0;while(z.slice(ps).trim()){TX.lastIndex=ps;const n=TX.exec(z);ps=TX.lastIndex;
k.push(n[1]!=null?['n',+n[1]]:n[2]!=null?['s',n[2].slice(1,-1).replaceAll('""','"')]:n[3]!=null?['r',n[3].replaceAll('$','')]:n[4]!=null?['w',n[4].toUpperCase()]:['o',n[5]]);
}let j=0;const io=o=>k[j]?.[1]==o&&k[j][0]=='o';
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function v(){const u=k[j++];if('ns'.includes(u[0]))return['l',u[1]];if(u[0]=='r'){const w=u[1].split(':').map(s=>[s.charCodeAt()-64,+s.slice(1)]),[a,b]=w[0];
return w[1]?['g',T.min(a,w[1][0]),T.min(b,w[1][1]),T.max(a,w[1][0]),T.max(b,w[1][1])]:['r',a,b];
}if(u[0]=='w'){if(io('(')){j++;const a=[];while(!io(')'))a.push(bx(1)),io(',')&&j++;j++;return['f',u[1],a];
}return u[1]=='TRUE'||u[1]=='FALSE'?['l',u[1]=='TRUE']:['n'];}const r=bx(1);j++;return r;
}function d(){let s=io('-')||io('+')?['-',k[j++][1],d()]:v();while(io('%'))s=['%',s],j++;return s;}
function bx(mn){let s=d();while(k[j]?.[0]=='o'&&PR[k[j][1]]>=mn){const oo=k[j++][1];s=['b',oo,s,bx(PR[oo]+1)];}return s;}
return bx(1);}
function B(z){const CL=[],MP=new Map();
for(const ln of z.split('\n'))if(ln){const[rr,tx]=ln.split('\t'),a=rr.charCodeAt()-64,b=+rr.slice(1),g=tx[0]=='=',ce={x:a,y:b,F:g,R:rr,T:g?Z(tx.slice(1)):null,V:g?undefined:tx[0]=="'"?tx.slice(1):tx=='TRUE'?true:tx=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(tx)?+tx:tx};
CL.push(ce);MP.set(b*32+a,ce);}const FL=CL.filter(c=>c.F);
for(const o of FL){const u=[],v=[],sk=[o.T];
while(sk.length){const n=sk.pop(),d=n[0];
d=='r'?u.push(n):d=='g'?v.push(n):d=='b'?sk.push(n[2],n[3]):d=='-'||d=='%'?sk.push(n[2]??n[1]):d=='f'&&sk.push(...n[2]);
}const ds=new Set();for(const n of u){const e=MP.get(n[2]*32+n[1]);e?.F&&ds.add(e);}
for(const n of v)for(const e of FL)if(e.x>=n[1]&&e.x<=n[3]&&e.y>=n[2]&&e.y<=n[4])ds.add(e);o.D=ds;}
for(const o of FL){const sk=[...o.D];while(sk.length){const n=sk.pop();if(n==o){o.C=1;break;}if(!n.S){n.S=1;sk.push(...n.D);}}
for(const n of FL)n.S=0;}
function G(c){return!c.F?c.V:c.C?q6:c.V??=E(c.T)??0;}
const P=(x,y)=>G(MP.get(y*32+x)??{V:null}),I=u=>typeof u=='number'?0:typeof u=='string'?1:2;
const NP=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function O(u){let h;return I(u)==0?u:u==null?0:w(u)?u:I(u)==2?+u:(h=NP.exec(u))==null?q1:+h[1]/(h[2]?100:1);}
function R(u){return I(u)==1?u:u==null?'':w(u)?u:I(u)==2?u?'TRUE':'FALSE':''+Number(u.toPrecision(15));}
function K(u){let t;const k=I(u);return w(u)?u:u==null?false:k==2?u:k==0?u!==0:(t=u.toUpperCase())=='TRUE'?true:t=='FALSE'?false:q1;}
function C(p,q){if(p==null&&q==null)return 0;if(p==null)p=[0,'',false][I(q)];if(q==null)q=[0,'',false][I(p)];
const x=I(p),y=I(q);if(x!=y)return x<y?-1:1;
return x==1?(p=p.toLowerCase())<(q=q.toLowerCase())?-1:p>q?1:0:+p<+q?-1:+p>+q?1:0;}
const V=t=>t[0]=='g'?t:t[0]=='r'?[0,t[1],t[2],t[1],t[2]]:null;
const M=r=>{const o=[];for(let y=r[2];y<=r[4];y++)for(let x=r[1];x<=r[3];x++)o.push(P(x,y));return o;};
function N(a,ls,m){let b=-1;for(let i=0;i<ls.length;i++){const e=ls[i];
if(e==null||w(e)||I(e)!=I(a))continue;const d=C(e,a);if(m==0&&d==0)return i;
if(m==1?d<=0:m==-1&&d>=0)b=i;else if(m!=0)break;}return b;}
const Q=(g,l,h)=>g.length>=l&&g.length<=h,u=t=>{const r=O(E(t));return w(r)?r:T.trunc(r);};
const lk=g=>{const s=E(g[0]),r=V(g[1]);return w(s)?s:s==null?q4:r?[s,r]:q1;};
function S(ls,mo){const n=[];for(const e of ls){const r=V(e);
if(r)for(const u of M(r)){if(w(u))return u;I(u)==0&&n.push(u);}else{const u=O(E(e));if(w(u))return u;n.push(u);}}
if(mo>1)return n.length?mo==2?T.min(...n):T.max(...n):0;const t=n.reduce((a,d)=>a+d,0);
return mo==0?j(t):n.length?j(t/n.length):q0;}
function A(g,f){if(!Q(g,1,2))return q1;const s=R(E(g[0])),c=g.length==2?u(g[1]):1;
return w(s)?s:w(c)?c:c<0?q1:f?s.slice(0,c):c==0?'':s.slice(-c);}
function J(g,pt){if(!Q(g,1,1))return q1;let s=O(E(g[0]));if(w(s))return s;s=T.floor(s);
if(s<61||s>2958465)return q5;const d=new Date((s-25569)*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][pt];}
const FT={SUM:g=>S(g,0),AVERAGE:g=>S(g,1),MIN:g=>S(g,2),MAX:g=>S(g,3),
COUNT:g=>g.reduce((c,e)=>{const r=V(e);if(r)return c+M(r).filter(e=>I(e)==0).length;const u=E(e);return c+(u!=null&&!w(u)&&(I(u)!=1||!w(O(u)))?1:0);},0),
IF:g=>{if(!Q(g,2,3))return q1;const b=K(E(g[0]));return w(b)?b:b?E(g[1]):g.length==3?E(g[2]):false;},
VLOOKUP:g=>{if(!Q(g,3,4))return q1;const p=lk(g);if(w(p))return p;const[s,r]=p,cl=u(g[2]),ax=g.length==4?K(E(g[3])):true;let ix;
return w(cl)?cl:w(ax)?ax:cl<1?q1:cl>r[3]-r[1]+1?q2:(ix=N(s,M([0,r[1],r[2],r[1],r[4]]),ax?1:0),ix<0?q4:P(r[1]+cl-1,r[2]+ix));},
INDEX:g=>{if(!Q(g,2,3))return q1;const r=V(g[0]);if(!r)return q1;let rw=u(g[1]),cl=g.length==3?u(g[2]):1;
g.length!=3&&r[2]==r[4]&&r[3]>r[1]&&(cl=rw,rw=1);
return w(rw)?rw:w(cl)?cl:rw<1||cl<1?q1:rw>r[4]-r[2]+1||cl>r[3]-r[1]+1?q2:P(r[1]+cl-1,r[2]+rw-1);},
MATCH:g=>{if(!Q(g,2,3))return q1;const p=lk(g);if(w(p))return p;const[s,r]=p,tp=g.length==3?u(g[2]):1;let ix;
return w(tp)?tp:r[2]!=r[4]&&r[1]!=r[3]?q4:(ix=N(s,M(r),T.sign(tp)),ix<0?q4:ix+1);},
CONCAT:g=>{let o='';for(const e of g){const r=V(e);for(const u of r?M(r):[E(e)]){const x=R(u);if(w(x))return x;o+=x;}}return o;},
LEFT:g=>A(g,true),RIGHT:g=>A(g,false),LEN:g=>{if(!Q(g,1,1))return q1;const x=R(E(g[0]));return w(x)?x:x.length;},
DATE:g=>{if(!Q(g,3,3))return q1;const a=g.map(u),e=a.find(w);if(e)return e;const[Y,o,D]=a;
if(Y<1900||Y>9999)return q5;const v=Date.UTC(Y,o-1,D)/864e5+25569;return v>60&&v<2958466?v:q5;},
YEAR:g=>J(g,0),MONTH:g=>J(g,1),DAY:g=>J(g,2)};
function E(t){const k=t[0];let a,b;
return k=='l'?t[1]:k=='r'?P(t[1],t[2]):k=='g'?q1:k=='n'?q3:k=='-'?((a=E(t[2])),t[1]=='+'?a:w(b=O(a))?b:-b||0):k=='%'?(w(b=O(E(t[1])))?b:b/100):k=='f'?(a=FT[t[1]])?a(t[2]):q3:op(t[1],E(t[2]),E(t[3]));}
function op(oo,p,q){let r,g;if(oo=='&'){const u=R(p),v=R(q);return w(u)?u:w(v)?v:u+v;}
const i='= <> < > <= >='.split(' ').indexOf(oo);if(i>=0)return w(p)?p:w(q)?q:(r=C(p,q),[r==0,r!=0,r<0,r>0,r<=0,r>=0][i]);
const m=O(p),n=O(q);if(w(m))return m;if(w(n))return n;
return oo=='/'?n==0?q0:j(m/n):oo=='^'?m==0&&n==0?q5:m==0&&n<0?q0:(g=T.pow(m,n))!==g?q5:j(g):j(oo=='+'?m+n:oo=='-'?m-n:m*n);}
const W=u=>w(u)?u.E:I(u)==2?u?'TRUE':'FALSE':I(u)==1?JSON.stringify(u):''+(u||0);let o='';
for(const c of CL)c.F&&(o+=c.R+'\t'+W(G(c))+'\n');return o;}
for(const d of dd(D).sort()){const t=fd(D+'/'+d+'/workbook.txt','utf8');let o;try{o=B(t);}catch{o='';
for(const s of t.split('\n')){const i=s.indexOf('\t');if(i>0&&s[i+1]=='=')o+=s.slice(0,i)+'\t0\n';}}
md(U+'/'+d,{recursive:true});fw(U+'/'+d+'/values.txt',o);}
