// ตัวแสดงผลเล็ก ๆ ของแอป: อ่านแม่แบบ <x-dc> แล้ววาดใหม่เฉพาะส่วนที่เปลี่ยน
class DCLogic{constructor(p){this.props=p;this.state={}}setState(u){Object.assign(this.state,typeof u==='function'?u(this.state):u);DCLogic.dirty()}forceUpdate(){DCLogic.dirty()}}
function startApp(C){
const src=document.querySelector('x-dc'),tpl=src.cloneNode(true);tpl.querySelectorAll('helmet').forEach(h=>h.remove());
const box=document.createElement('div');src.replaceWith(box);
const get=(s,p)=>p==='true'?true:p==='false'?false:p.split('.').reduce((a,k)=>a==null?a:a[k],s),one=/^\{\{\s*([^}]+?)\s*\}\}$/,all=/\{\{\s*([^}]+?)\s*\}\}/g;
const build=(n,s,out)=>{if(n.nodeType===3){out.push(n.data.replace(all,(_,p)=>get(s,p)??''));return}if(n.nodeType!==1)return;const g=n.localName,h=a=>get(s,n.getAttribute(a).match(one)[1]);
if(g==='sc-if'){if(h('value'))n.childNodes.forEach(k=>build(k,s,out));else out.push(null);return}
if(g==='sc-for'){for(const it of h('list'))n.childNodes.forEach(k=>build(k,{...s,[n.getAttribute('as')]:it},out));return}
const v={g,ns:n.namespaceURI,a:{},on:{},ref:null,k:[]};for(const a of n.attributes){const m=a.value.match(one),x=m?get(s,m[1]):a.value.replace(all,(_,p)=>get(s,p)??'');if(a.name==='ref')v.ref=x;else if(typeof x==='function')v.on[a.name.slice(2)]=x;else if(x!=null)v.a[a.name]=String(x)}
n.childNodes.forEach(k=>build(k,s,v.k));out.push(v)};
const make=v=>{if(v===null)return document.createComment('');if(typeof v==='string')return document.createTextNode(v);const e=document.createElementNS(v.ns,v.g);e._a={};e._on={};sync(e,v);if(v.ref)v.ref(e);return e};
const sync=(e,v)=>{for(const k in v.a)if(e._a[k]!==v.a[k])e.setAttribute(k,v.a[k]);for(const k in e._a)if(!(k in v.a))e.removeAttribute(k);e._a=v.a;
for(const t in v.on)if(!(t in e._on))e.addEventListener(t,x=>e._on[t]&&e._on[t](x));e._on=v.on;kids(e,v.k)};
const same=(o,v)=>v===null?o.nodeType===8:typeof v==='string'?o.nodeType===3:o.nodeType===1&&o.localName===v.g&&o._a['data-p']===v.a['data-p'];
const kids=(e,L)=>{L.forEach((v,i)=>{const o=e.childNodes[i];if(!o)e.append(make(v));else if(!same(o,v))o.replaceWith(make(v));else if(typeof v==='string'){if(o.data!==v)o.data=v}else if(v)sync(o,v)});while(e.childNodes.length>L.length)e.lastChild.remove()};
const c=new C({});window.app=c;let wait=false;const draw=()=>{wait=false;const v=c.renderVals(),L=[];tpl.childNodes.forEach(k=>build(k,v,L));kids(box,L)};
DCLogic.dirty=()=>{if(!wait){wait=true;queueMicrotask(draw)}};draw();c.componentDidMount&&c.componentDidMount();addEventListener('pagehide',()=>c.stop&&c.stop());
const fit=()=>{const k=Math.min(innerWidth/1180,innerHeight/820);box.style.cssText=`position:absolute;width:1180px;height:820px;transform-origin:0 0;left:${(innerWidth-1180*k)/2}px;top:${(innerHeight-820*k)/2}px;transform:scale(${k})`};fit();addEventListener('resize',fit)}
