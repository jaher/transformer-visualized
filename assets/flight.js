var n2={Input:"#27ecd3",Position:"#66caff",Normalization:"#689eff",Attention:"#24ecdb",Encoder:"#589dff","KV cache":"#589dff","Cross-attention":"#fb83ad",Residual:"#f3af5f","Feed-forward":"#c895ff",Output:"#ffd775"};function gd(n,t){let e=f=>document.getElementById(f),i=e("stepBack"),s=e("stepAhead"),r=e("speed"),o=e("scrub");for(let f of[r,o])f.addEventListener("keydown",u=>{u.altKey||u.metaKey||u.ctrlKey||!["[","]"].includes(u.key)||(u.preventDefault(),t(u.key==="["?-1:1))});let a=e("steps"),l="http://www.w3.org/2000/svg";i.onclick=()=>t(-1),s.onclick=()=>t(1),r.onchange=()=>n(Number(r.value));let c,h;function d(f){c=f,h=null;let{steps:u,startAt:m,duration:x,prefill:g}=c,p=1e3/(x+g);a.replaceChildren();for(let[v,b]of u.entries()){let M=m(v)*p,E=m(v+1)*p-M,w=document.createElementNS(l,"rect");w.setAttribute("x",M),w.setAttribute("width",Math.max(1,E-Math.min(3,.14*E))),w.setAttribute("height",7),w.setAttribute("rx",1.8),w.setAttribute("fill",n2[b.section]||"#9bfafa"),a.append(w)}}return function(f,u){if(f!==c&&d(f),h===u)return;let m=c.steps.indexOf(u);if(m<0)return;h&&a.children[c.steps.indexOf(h)].classList.remove("selected"),a.children[m].classList.add("selected"),h=u;let x=m+1+" of "+c.steps.length+" \xB7 "+u.label;o.title=x,o.setAttribute("aria-valuetext",x),i.disabled=m===0,i.title=i.disabled?"Start of pass":c.steps[m-1].label+" \xB7 [",s.disabled=m===c.steps.length-1,s.title=s.disabled?"End of pass":c.steps[m+1].label+" \xB7 ]"}}function Co(n,t){let{step:e,phase:i}=n,{tokens:s,skip:r,source:o,section:a}=e;return o?0:a==="KV cache"&&t===e.layer?r+(s.length-r)*Math.max(0,Math.min(1,i)):e.x>=-9.6+t*7+.79?s.length:r}function $a(n){let t=n.pageSize*n.pages.length;return{slots:t,depth:{32:.54,8:.31,4:.16}[n.bits],pitch:1.13/Math.max(6,t)}}function xd(n,t){let e=t.layers[n.step.layer].store,i=Math.floor(Co(n,n.step.layer));return i+"/"+t.tokens.length+" KV \xB7 "+t.reuse+" reused tokens \xB7 "+i*e.stride+"/"+e.bytes+" B"}function yd(n,t,e,i,s,r,o){let c=s-e-6,h=r-i-6;if(c<6||h<6)return null;let d=new Set([6,Math.floor(c)]),f=new Set([6,Math.floor(h)]),u=g=>d.add(Math.min(Math.floor(c),Math.max(6,Math.round(g)))),m=g=>f.add(Math.min(Math.floor(h),Math.max(6,Math.round(g))));for(let g of[0,.5,1])u(n-g*e),m(t-g*i);for(let g of o)u(Math.ceil(g.right+6)),u(Math.floor(g.left-e-6)),m(Math.ceil(g.bottom+6)),m(Math.floor(g.top-i-6));let x=(g,p,v)=>Math.max(0,p-g,g-p-v);for(let g of[40,19,8]){u(n+g),u(n-e-g),m(t+g),m(t-i-g);let p=null,v=1/0;for(let b of f){let M=o.filter(w=>b+i+6>w.top&&w.bottom+6>b),E=x(t,b,i);for(let w of d){if(M.some(R=>w+e+6>R.left&&R.right+6>w))continue;let S=x(n,w,e),T=S*S+E*E;if(T<g*g)continue;let y=w+e*.5-n,_=b+i*.5-t,A=T+.085*y*y+.035*_*_+Math.max(0,_)*1.5;A<v&&(p={left:w,top:b},v=A)}}if(p)return p}return null}function i2(n,t){if(!n)return null;let e=t.projectionMatrix.clone().multiply(t.matrixWorldInverse),{min:i,max:s}=n.clone().applyMatrix4(e);return i.z<-1||s.z>1?null:{left:innerWidth*(1+i.x)*.5,right:innerWidth*(1+s.x)*.5,top:innerHeight*(1-s.y)*.5,bottom:innerHeight*(1-i.y)*.5}}function vd(n,t){let e=!1,i,s,r;function o(){if(e=!1,n.hidden)return;let a=[];for(let f of document.querySelectorAll("header,#map,#hud,#camera,#mini,#narrator,#prediction,aside,footer,#gatebar,#headbar,#readout,#labels button,#twins button")){let u=f.getBoundingClientRect();u.width&&u.height&&getComputedStyle(f).visibility!=="hidden"&&a.push(u)}let l=n.getBoundingClientRect(),c=f=>yd(i,s,l.width,l.height,innerWidth,innerHeight,f),h=i2(r,t),d=h&&c([...a,h])||c(a);n.style.visibility=d?"visible":"hidden",d&&(n.style.transform="translate3d("+d.left+"px,"+d.top+"px,0)")}return function(l,c,h,d){if(!c){n.hidden=!0;return}n.textContent!==c&&(n.textContent=c),n.hidden=!1,n.toggleAttribute("data-tower",h),r=d,i=l.clientX,s=l.clientY,e||(e=!0,requestAnimationFrame(o))}}var Us={checkpoint:["Trained","Initial"],architecture:["Decoder","Encoder\u2013decoder"],attention:["MHA","GQA","MQA","MLA"],position:["RoPE","Sinusoidal","None"],norm:["RMSNorm","LayerNorm"],mlp:["SwiGLU","MoE"],mask:["Causal","Window 4"],layout:["Dense","Paged"],precision:["FP32","FP8","INT8","INT4"]},s2=[3,4,5,6,7,10],_d=["Auto","All queries","Last query"];function r2({record:n,stage:t,layer:e,bridge:i,cfg:s}){return n?"node/"+n:i?"flight/"+i+"/"+(e+1):t===0&&s.architecture===Us.architecture[1]?"flight/dual":"flight/"+t+(s2.includes(t)?"/"+(e+1):"")}function Md(n,t=!1,e=!1){let{stage:i,bridge:s,cfg:r,record:o,head:a,query:l,key:c,component:h,scope:d,scale:f}=n,u=new URLSearchParams([["view","1"]]);for(let[m,x]of Object.entries(Us))r[m]!==x[0]&&x.includes(r[m])&&u.set(m,r[m]);return r.temperature!==1&&u.set("temperature",r.temperature),f==="Linear"&&u.set("height","Linear"),d!=="Auto"&&_d.includes(d)&&u.set("beams",d),o||((s||i===4)&&a>=0&&u.set("h",a+1),(s||i===1)&&l>=0&&u.set("q",l+1),s&&c>=0&&u.set("k",c+1),i===1&&h>=0&&u.set("c",h+1)),t&&(u.set("prompt",n.text),r.architecture===Us.architecture[1]&&u.set("source",r.source)),e&&n.angle&&u.set("pose",n.angle.map(m=>Number(m.toFixed(5))).join(",")),"#"+r2(n)+"?"+u.toString()}function o2(n){if(!n||n.length>115)return null;let t=n.split(",");if(t.length!==6||t.some(s=>!/^[-+]?\d+(\.\d+)?$/.test(s)))return null;let e=t.map(Number),i=Math.hypot(...e.slice(3));return e.some(s=>!Number.isFinite(s)||Math.abs(s)>300)||i<.64998||i>139.001?null:e}function bd(n){let t=n.indexOf("?");if(t<0||n.length>16384)return null;let e=new URLSearchParams(n.slice(t+1));if(e.get("view")!=="1")return null;let i={};for(let[l,c]of Object.entries(Us)){let h=e.get(l);i[l]=c.includes(h)?h:c[0]}let s=Number(e.get("temperature"));i.temperature=Number.isFinite(s)&&s>=.25&&s<=2.5?Math.round(s*20)/20:1;function r(l,c){let h=Number(e.get(l));return Number.isInteger(h)&&h>0&&h<=c?h-1:-1}let o=e.get("prompt"),a=e.get("source");return a!==null&&a.length<=180&&i.architecture===Us.architecture[1]&&(i.source=a),{cfg:i,head:r("h",4),query:r("q",16),key:r("k",16),component:Math.max(0,r("c",16)),scope:_d.includes(e.get("beams"))?e.get("beams"):"Auto",scale:e.get("height")==="Linear"?"Linear":"Root",angle:o2(e.get("pose")),text:o!==null&&o.length<=1024?o:null}}function Sd(n){let t=f=>document.getElementById(f),e=t("snapshot"),i=t("snapshotUrl"),s=t("copyView"),r=t("withText"),o=t("withPose"),a=t("linkStatus"),l;function c(){let f=new URL(location.href);f.search="",f.hash=Md(l,r.checked,o.checked),i.value=f.href,s.textContent="Copy link",a.textContent=r.checked?"Anyone with this link can read the included text.":"No prompt or source text in this link."}r.onchange=c,o.onchange=c;function h(){e.close()}function d(){l=n(),o.checked=!1,o.disabled=!l.angle,r.checked=!1,r.disabled=l.text.length>1024,t("sourceNotice").textContent=r.disabled?"Prompt exceeds 1,024 characters":l.cfg.architecture==="Encoder\u2013decoder"?"Include prompt and source":"Include prompt",t("shareWhat").textContent=l.title,t("shareLimit").textContent="Includes the location and model settings. Playback and edits to the weights stay in this tab.",c(),e.showModal()}return t("share").onclick=d,t("exitShare").onclick=h,e.addEventListener("close",()=>{l=null,i.value="",r.checked=o.checked=!1}),e.addEventListener("click",f=>{if(f.target!==e)return;let u=e.getBoundingClientRect();(f.clientX<u.left||f.clientX>u.right||f.clientY<u.top||f.clientY>u.bottom)&&h()}),s.onclick=async()=>{let f=i.value;try{await navigator.clipboard.writeText(f),f===i.value&&(s.textContent="Copied")}catch{i.focus(),i.select(),a.textContent="Link selected. Copy it with the keyboard or the selection menu."}},i.onclick=()=>i.select(),{open:d,close:h}}function wd(n){let t=n.form,e=matchMedia("(max-width: 490px), (max-height: 460px) and (max-width: 720px)"),i=document.getElementById("loop"),s=n.closest("footer"),r=document.getElementById("fps"),o=document.getElementById("run"),a=()=>document.activeElement===n;function l(){if(!a())return;n.style.height="";let u=n.scrollHeight;u>n.clientHeight&&(n.style.height=Math.min(Math.max(66,innerHeight*.21),u)+"px")}function c(){e.matches?r.before(i):o.before(i),l()}function h(){n.style.height="",n.scrollTop=n.scrollHeight,n.scrollLeft=n.scrollWidth,n.classList.toggle("tail",n.scrollLeft>0||n.scrollTop>0)}e.addEventListener("change",c),c(),s.addEventListener("pointerdown",u=>{a()&&u.button===0&&u.target.closest("button")&&u.preventDefault()}),s.addEventListener("click",u=>{a()&&u.target.closest("button")&&n.blur()},!0),n.addEventListener("focus",l),n.addEventListener("input",l),n.addEventListener("blur",h),n.addEventListener("keydown",u=>{u.isComposing||u.keyCode===229||(u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),n.blur()),u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),n.blur(),t.requestSubmit()))});function d(){let u=window.visualViewport,m=u&&a()?Math.max(0,innerHeight-u.height-u.offsetTop):0;m>1?s.style.bottom=m+7+"px":s.style.removeProperty("bottom")}n.addEventListener("focus",d),n.addEventListener("blur",d),window.visualViewport?.addEventListener("resize",d),window.visualViewport?.addEventListener("scroll",d);let f=0;return new ResizeObserver(([u])=>{f!==u.contentRect.width&&(f=u.contentRect.width,a()?l():h())}).observe(t),{settle:h}}var ps={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ms={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nf=0,Hh=1,sf=2;var Gh=1,rf=2,Si=3,Hi=0,yn=1,En=2,Xi=0,zs=1,An=2,Wh=3,Xh=4,of=5,cs=100,af=101,cf=102,lf=103,hf=104,uf=200,df=201,ff=202,pf=203,A0=204,C0=205,mf=206,gf=207,xf=208,yf=209,vf=210,_f=211,Mf=212,bf=213,Sf=214,oc=0,ac=1,cc=2,Vs=3,lc=4,hc=5,uc=6,dc=7,fc=0,wf=1,Tf=2,qi=0,Ef=1,Af=2,Cf=3,Rf=4,Pf=5,If=6,Lf=7;var qh=300,Js=301,$s=302,pc=303,mc=304,da=306,R0=1e3,as=1001,P0=1002,Tn=1003,Df=1004;var fa=1005;var On=1006,gc=1007;var wi=1008;var pi=1009,Yh=1010,Kh=1011,Qr=1012,xc=1013,Ti=1014,mi=1015,to=1016,yc=1017,vc=1018,eo=1020,Zh=35902,jh=35899,Jh=1021,$h=1022,Qn=1023,Gr=1026,no=1027,io=1028,_c=1029,Qh=1030,Mc=1031;var bc=1033,pa=33776,ma=33777,ga=33778,xa=33779,Sc=35840,wc=35841,Tc=35842,Ec=35843,Ac=36196,Cc=37492,Rc=37496,Pc=37808,Ic=37809,Lc=37810,Dc=37811,Uc=37812,Nc=37813,Fc=37814,kc=37815,Oc=37816,Bc=37817,zc=37818,Vc=37819,Hc=37820,Gc=37821,Wc=36492,Xc=36494,qc=36495,Yc=36283,Kc=36284,Zc=36285,jc=36286;var Bo=2300,I0=2301,E0=2302,Dh=2400,Uh=2401,Nh=2402;var Uf=3200,Nf=3201;var Jc=0,Ff=1,Yi="",sn="srgb",Hs="srgb-linear",zo="linear",Ee="srgb";var Bs=7680;var Fh=519,kf=512,Of=513,Bf=514,tu=515,zf=516,Vf=517,Hf=518,Gf=519,L0=35044,gs=35048,eu=35040;var nu="300 es",hi=2e3,Vo=2001;var Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=1234567,Vr=Math.PI/180,Wr=180/Math.PI;function zi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function me(n,t,e){return Math.max(t,Math.min(e,n))}function iu(n,t){return(n%t+t)%t}function a2(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function c2(n,t,e){return n!==t?(e-n)/(t-n):0}function Fo(n,t,e){return(1-e)*n+e*t}function l2(n,t,e,i){return Fo(n,t,1-Math.exp(-e*i))}function h2(n,t=1){return t-Math.abs(iu(n,t*2)-t)}function u2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function d2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function f2(n,t){return n+Math.floor(Math.random()*(t-n+1))}function p2(n,t){return n+Math.random()*(t-n)}function m2(n){return n*(.5-Math.random())}function g2(n){n!==void 0&&(Td=n);let t=Td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function x2(n){return n*Vr}function y2(n){return n*Wr}function v2(n){return(n&n-1)===0&&n!==0}function _2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function M2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function b2(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),f=o((t-i)/2),u=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function li(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Te(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ge={DEG2RAD:Vr,RAD2DEG:Wr,generateUUID:zi,clamp:me,euclideanModulo:iu,mapLinear:a2,inverseLerp:c2,lerp:Fo,damp:l2,pingpong:h2,smoothstep:u2,smootherstep:d2,randInt:f2,randFloat:p2,randFloatSpread:m2,seededRandom:g2,degToRad:x2,radToDeg:y2,isPowerOfTwo:v2,ceilPowerOfTwo:_2,floorPowerOfTwo:M2,setQuaternionFromProperEuler:b2,normalize:Te,denormalize:li},Ft=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=m,t[e+3]=x;return}if(d!==x||l!==f||c!==u||h!==m){let g=1-a,p=l*f+c*u+h*m+d*x,v=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let E=Math.sqrt(b),w=Math.atan2(E,p*v);g=Math.sin(g*w)/E,a=Math.sin(a*w)/E}let M=a*v;if(l=l*g+f*M,c=c*g+u*M,h=h*g+m*M,d=d*g+x*M,g===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*u-c*f,t[e+1]=l*m+h*f+c*d-a*u,t[e+2]=c*m+h*u+a*f-l*d,t[e+3]=h*m-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),f=l(i/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return oh.copy(this).projectOnVector(t),this.sub(oh)}reflect(t){return this.sub(oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oh=new k,Ed=new Ke,se=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],m=i[8],x=s[0],g=s[3],p=s[6],v=s[1],b=s[4],M=s[7],E=s[2],w=s[5],S=s[8];return r[0]=o*x+a*v+l*E,r[3]=o*g+a*b+l*w,r[6]=o*p+a*M+l*S,r[1]=c*x+h*v+d*E,r[4]=c*g+h*b+d*w,r[7]=c*p+h*M+d*S,r[2]=f*x+u*v+m*E,r[5]=f*g+u*b+m*w,r[8]=f*p+u*M+m*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,m=e*d+i*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ah.makeScale(t,e)),this}rotate(t){return this.premultiply(ah.makeRotation(-t)),this}translate(t,e){return this.premultiply(ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ah=new se;function su(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wf(){let n=Ho("canvas");return n.style.display="block",n}var Ad={};function Xr(n){n in Ad||(Ad[n]=!0,console.warn(n))}function Xf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Cd=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S2(){let n={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hs]:{primaries:t,whitePoint:i,transfer:zo,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}var _e=S2();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cr,D0=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Cr===void 0&&(Cr=Ho("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Cr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ho("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Vi(e[i]/255)*255):e[i]=Vi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},w2=0,qr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:w2++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ch(s[o].image)):r.push(ch(s[o]))}else r=ch(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ch(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?D0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var T2=0,lh=new k,xn=class n extends Mi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=as,s=as,r=On,o=wi,a=Qn,l=pi,c=n.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T2++}),this.uuid=zi(),this.name="",this.source=new qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case R0:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case P0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case R0:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case P0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=qh;xn.DEFAULT_ANISOTROPY=1;var Fe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(u+1)/2,E=(p+1)/2,w=(h+f)/4,S=(d+x)/4,T=(m+g)/4;return b>M&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=S/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=T/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=S/r,s=T/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},U0=class extends Mi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new xn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends U0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Go=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var N0=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ae=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qa.copy(i.boundingBox)),Qa.applyMatrix4(t.matrixWorld),this.union(Qa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ro),t0.subVectors(this.max,Ro),Rr.subVectors(t.a,Ro),Pr.subVectors(t.b,Ro),Ir.subVectors(t.c,Ro),es.subVectors(Pr,Rr),ns.subVectors(Ir,Pr),Ns.subVectors(Rr,Ir);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Ns.z,Ns.y,es.z,0,-es.x,ns.z,0,-ns.x,Ns.z,0,-Ns.x,-es.y,es.x,0,-ns.y,ns.x,0,-Ns.y,Ns.x,0];return!hh(e,Rr,Pr,Ir,t0)||(e=[1,0,0,0,1,0,0,0,1],!hh(e,Rr,Pr,Ir,t0))?!1:(e0.crossVectors(es,ns),e=[e0.x,e0.y,e0.z],hh(e,Rr,Pr,Ir,t0))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new k,new k,new k,new k,new k,new k,new k,new k],oi=new k,Qa=new Ae,Rr=new k,Pr=new k,Ir=new k,es=new k,ns=new k,Ns=new k,Ro=new k,t0=new k,e0=new k,Fs=new k;function hh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fs.fromArray(n,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),h=i.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var E2=new Ae,Po=new k,uh=new k,bi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):E2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Po.subVectors(t,this.center);let e=Po.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Po,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Po.copy(t.center).add(uh)),this.expandByPoint(Po.copy(t.center).sub(uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ni=new k,dh=new k,n0=new k,is=new k,fh=new k,i0=new k,ph=new k,Gi=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){dh.copy(t).add(e).multiplyScalar(.5),n0.copy(e).sub(t).normalize(),is.copy(this.origin).sub(dh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(n0),a=is.dot(this.direction),l=-is.dot(n0),c=is.lengthSq(),h=Math.abs(1-o*o),d,f,u,m;if(h>0)if(d=o*l-a,f=o*a-l,m=r*h,d>=0)if(f>=-m)if(f<=m){let x=1/h;d*=x,f*=x,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(dh).addScaledVector(n0,f),u}intersectSphere(t,e){Ni.subVectors(t.center,this.origin);let i=Ni.dot(this.direction),s=Ni.dot(Ni)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,i,s,r){fh.subVectors(e,t),i0.subVectors(i,t),ph.crossVectors(fh,i0);let o=this.direction.dot(ph),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,t);let l=a*this.direction.dot(i0.crossVectors(is,i0));if(l<0)return null;let c=a*this.direction.dot(fh.cross(is));if(c<0||l+c>o)return null;let h=-a*is.dot(ph);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class n{constructor(t,e,i,s,r,o,a,l,c,h,d,f,u,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,f,u,m,x,g)}set(t,e,i,s,r,o,a,l,c,h,d,f,u,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Lr.setFromMatrixColumn(t,0).length(),r=1/Lr.setFromMatrixColumn(t,1).length(),o=1/Lr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,m=c*h,x=c*d;e[0]=f+x*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,m=c*h,x=c*d;e[0]=f-x*a,e[4]=-o*d,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=m*c-u,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*d,e[8]=m*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+m,e[10]=f-x*d}else if(t.order==="XZY"){let f=o*l,u=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=o*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=a*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(A2,t,C2)}lookAt(t,e,i){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ss.crossVectors(i,Fn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ss.crossVectors(i,Fn)),ss.normalize(),s0.crossVectors(Fn,ss),s[0]=ss.x,s[4]=s0.x,s[8]=Fn.x,s[1]=ss.y,s[5]=s0.y,s[9]=Fn.y,s[2]=ss.z,s[6]=s0.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],m=i[2],x=i[6],g=i[10],p=i[14],v=i[3],b=i[7],M=i[11],E=i[15],w=s[0],S=s[4],T=s[8],y=s[12],_=s[1],A=s[5],R=s[9],C=s[13],P=s[2],L=s[6],D=s[10],F=s[14],N=s[3],z=s[7],V=s[11],W=s[15];return r[0]=o*w+a*_+l*P+c*N,r[4]=o*S+a*A+l*L+c*z,r[8]=o*T+a*R+l*D+c*V,r[12]=o*y+a*C+l*F+c*W,r[1]=h*w+d*_+f*P+u*N,r[5]=h*S+d*A+f*L+u*z,r[9]=h*T+d*R+f*D+u*V,r[13]=h*y+d*C+f*F+u*W,r[2]=m*w+x*_+g*P+p*N,r[6]=m*S+x*A+g*L+p*z,r[10]=m*T+x*R+g*D+p*V,r[14]=m*y+x*C+g*F+p*W,r[3]=v*w+b*_+M*P+E*N,r[7]=v*S+b*A+M*L+E*z,r[11]=v*T+b*R+M*D+E*V,r[15]=v*y+b*C+M*F+E*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*d-s*c*d-r*a*f+i*c*f+s*a*u-i*l*u)+x*(+e*l*u-e*c*f+r*o*f-s*o*u+s*c*h-r*l*h)+g*(+e*c*d-e*a*u-r*o*d+i*o*u+r*a*h-i*c*h)+p*(-s*a*h-e*l*d+e*a*f+s*o*d-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],x=t[13],g=t[14],p=t[15],v=d*g*c-x*f*c+x*l*u-a*g*u-d*l*p+a*f*p,b=m*f*c-h*g*c-m*l*u+o*g*u+h*l*p-o*f*p,M=h*x*c-m*d*c+m*a*u-o*x*u-h*a*p+o*d*p,E=m*d*l-h*x*l-m*a*f+o*x*f+h*a*g-o*d*g,w=e*v+i*b+s*M+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return t[0]=v*S,t[1]=(x*f*r-d*g*r-x*s*u+i*g*u+d*s*p-i*f*p)*S,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*S,t[3]=(d*l*r-a*f*r-d*s*c+i*f*c+a*s*u-i*l*u)*S,t[4]=b*S,t[5]=(h*g*r-m*f*r+m*s*u-e*g*u-h*s*p+e*f*p)*S,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*S,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*u+e*l*u)*S,t[8]=M*S,t[9]=(m*d*r-h*x*r-m*i*u+e*x*u+h*i*p-e*d*p)*S,t[10]=(o*x*r-m*a*r+m*i*c-e*x*c-o*i*p+e*a*p)*S,t[11]=(h*a*r-o*d*r-h*i*c+e*d*c+o*i*u-e*a*u)*S,t[12]=E*S,t[13]=(h*x*s-m*d*s+m*i*f-e*x*f-h*i*g+e*d*g)*S,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*g-e*a*g)*S,t[15]=(o*d*s-h*a*s+h*i*l-e*d*l-o*i*f+e*a*f)*S,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,m=r*d,x=o*h,g=o*d,p=a*d,v=l*c,b=l*h,M=l*d,E=i.x,w=i.y,S=i.z;return s[0]=(1-(x+p))*E,s[1]=(u+M)*E,s[2]=(m-b)*E,s[3]=0,s[4]=(u-M)*w,s[5]=(1-(f+p))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(m+b)*S,s[9]=(g-v)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Lr.set(s[0],s[1],s[2]).length(),o=Lr.set(s[4],s[5],s[6]).length(),a=Lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);let c=1/r,h=1/o,d=1/a;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=d,ai.elements[9]*=d,ai.elements[10]*=d,e.setFromRotationMatrix(ai),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=hi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===hi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Vo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=hi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===hi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Vo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Lr=new k,ai=new ae,A2=new k(0,0,0),C2=new k(1,1,1),ss=new k,s0=new k,Fn=new k,Pd=new ae,Id=new Ke,Zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Id.setFromEuler(this),this.setFromQuaternion(Id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},R2=0,Ld=new k,Dr=new Ke,Fi=new ae,r0=new k,Io=new k,P2=new k,I2=new Ke,Dd=new k(1,0,0),Ud=new k(0,1,0),Nd=new k(0,0,1),Fd={type:"added"},L2={type:"removed"},Ur={type:"childadded",child:null},mh={type:"childremoved",child:null},Xe=class n extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R2++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Zn,i=new Ke,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new se}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(Dd,t)}rotateY(t){return this.rotateOnAxis(Ud,t)}rotateZ(t){return this.rotateOnAxis(Nd,t)}translateOnAxis(t,e){return Ld.copy(t).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dd,t)}translateY(t){return this.translateOnAxis(Ud,t)}translateZ(t){return this.translateOnAxis(Nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?r0.copy(t):r0.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Io,r0,this.up):Fi.lookAt(r0,Io,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(Fi),this.quaternion.premultiply(Dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(L2),mh.child=t,this.dispatchEvent(mh),mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,t,P2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,I2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Xe.DEFAULT_UP=new k(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new k,ki=new k,gh=new k,Oi=new k,Nr=new k,Fr=new k,kd=new k,xh=new k,yh=new k,vh=new k,_h=new Fe,Mh=new Fe,bh=new Fe,Bi=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ci.subVectors(s,e),ki.subVectors(i,e),gh.subVectors(t,e);let o=ci.dot(ci),a=ci.dot(ki),l=ci.dot(gh),c=ki.dot(ki),h=ki.dot(gh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(o,Oi.y),l.addScaledVector(a,Oi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return _h.setScalar(0),Mh.setScalar(0),bh.setScalar(0),_h.fromBufferAttribute(t,e),Mh.fromBufferAttribute(t,i),bh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_h,r.x),o.addScaledVector(Mh,r.y),o.addScaledVector(bh,r.z),o}static isFrontFacing(t,e,i,s){return ci.subVectors(i,e),ki.subVectors(t,e),ci.cross(ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ci.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Nr.subVectors(s,i),Fr.subVectors(r,i),xh.subVectors(t,i);let l=Nr.dot(xh),c=Fr.dot(xh);if(l<=0&&c<=0)return e.copy(i);yh.subVectors(t,s);let h=Nr.dot(yh),d=Fr.dot(yh);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Nr,o);vh.subVectors(t,r);let u=Nr.dot(vh),m=Fr.dot(vh);if(m>=0&&u<=m)return e.copy(r);let x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Fr,a);let g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return kd.subVectors(r,s),a=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(kd,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(Nr,o).addScaledVector(Fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},o0={h:0,s:0,l:0};function Sh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=_e.workingColorSpace){if(t=iu(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Sh(o,r,t+1/3),this.g=Sh(o,r,t),this.b=Sh(o,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let i=qf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return _e.workingToColorSpace(hn.copy(this),t),Math.round(me(hn.r*255,0,255))*65536+Math.round(me(hn.g*255,0,255))*256+Math.round(me(hn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(hn.copy(this),e);let i=hn.r,s=hn.g,r=hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=sn){_e.workingToColorSpace(hn.copy(this),t);let e=hn.r,i=hn.g,s=hn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(rs),this.setHSL(rs.h+t,rs.s+e,rs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(rs),t.getHSL(o0);let i=Fo(rs.h,o0.h,e),s=Fo(rs.s,o0.s,e),r=Fo(rs.l,o0.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new ut;ut.NAMES=qf;var D2=0,di=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D2++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=zs,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=A0,this.blendDst=C0,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==A0&&(i.blendSrc=this.blendSrc),this.blendDst!==C0&&(i.blendDst=this.blendDst),this.blendEquation!==cs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bn=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new k,a0=new Ft,U2=0,rn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=L0,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)a0.fromBufferAttribute(this,e),a0.applyMatrix3(t),this.setXY(e,a0.x,a0.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==L0&&(t.usage=this.usage),t}};var Wo=class extends rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xo=class extends rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends rn{constructor(t,e,i){super(new Float32Array(t),e,i)}},N2=0,Yn=new ae,wh=new Xe,kr=new k,kn=new Ae,Lo=new Ae,Qe=new k,le=class n extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N2++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(su(t)?Xo:Wo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,i){return Yn.makeTranslation(t,e,i),this.applyMatrix4(Yn),this}scale(t,e,i){return Yn.makeScale(t,e,i),this.applyMatrix4(Yn),this}lookAt(t){return wh.lookAt(t),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ae);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Lo.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(kn.min,Lo.min),kn.expandByPoint(Qe),Qe.addVectors(kn.max,Lo.max),kn.expandByPoint(Qe)):(kn.expandByPoint(Lo.min),kn.expandByPoint(Lo.max))}kn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qe.fromBufferAttribute(a,c),l&&(kr.fromBufferAttribute(t,c),Qe.add(kr)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new k,l[T]=new k;let c=new k,h=new k,d=new k,f=new Ft,u=new Ft,m=new Ft,x=new k,g=new k;function p(T,y,_){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,y),d.fromBufferAttribute(i,_),f.fromBufferAttribute(r,T),u.fromBufferAttribute(r,y),m.fromBufferAttribute(r,_),h.sub(c),d.sub(c),u.sub(f),m.sub(f);let A=1/(u.x*m.y-m.x*u.y);isFinite(A)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(A),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(A),a[T].add(x),a[y].add(x),a[_].add(x),l[T].add(g),l[y].add(g),l[_].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let T=0,y=v.length;T<y;++T){let _=v[T],A=_.start,R=_.count;for(let C=A,P=A+R;C<P;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let b=new k,M=new k,E=new k,w=new k;function S(T){E.fromBufferAttribute(s,T),w.copy(E);let y=a[T];b.copy(y),b.sub(E.multiplyScalar(E.dot(y))).normalize(),M.crossVectors(w,y);let A=M.dot(l[T])<0?-1:1;o.setXYZW(T,b.x,b.y,b.z,A)}for(let T=0,y=v.length;T<y;++T){let _=v[T],A=_.start,R=_.count;for(let C=A,P=A+R;C<P;C+=3)S(t.getX(C+0)),S(t.getX(C+1)),S(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,d=new k;if(t)for(let f=0,u=t.count;f<u;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[u++]}return new rn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Od=new ae,ks=new Gi,c0=new bi,Bd=new k,l0=new k,h0=new k,u0=new k,Th=new k,d0=new k,zd=new k,f0=new k,he=class extends Xe{constructor(t=new le,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){d0.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Th.fromBufferAttribute(d,t),o?d0.addScaledVector(Th,h):d0.addScaledVector(Th.sub(e),h))}e.add(d0)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),c0.copy(i.boundingSphere),c0.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(c0.containsPoint(ks.origin)===!1&&(ks.intersectSphere(c0,Bd)===null||ks.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(Od.copy(r).invert(),ks.copy(t.ray).applyMatrix4(Od),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,u.start),b=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let M=v,E=b;M<E;M+=3){let w=a.getX(M),S=a.getX(M+1),T=a.getX(M+2);s=p0(this,p,t,i,c,h,d,w,S,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let v=a.getX(g),b=a.getX(g+1),M=a.getX(g+2);s=p0(this,o,t,i,c,h,d,v,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,u.start),b=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let M=v,E=b;M<E;M+=3){let w=M,S=M+1,T=M+2;s=p0(this,p,t,i,c,h,d,w,S,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let v=g,b=g+1,M=g+2;s=p0(this,o,t,i,c,h,d,v,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function F2(n,t,e,i,s,r,o,a){let l;if(t.side===yn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Hi,a),l===null)return null;f0.copy(a),f0.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(f0);return c<e.near||c>e.far?null:{distance:c,point:f0.clone(),object:n}}function p0(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,l0),n.getVertexPosition(l,h0),n.getVertexPosition(c,u0);let h=F2(n,t,e,i,l0,h0,u0,zd);if(h){let d=new k;Bi.getBarycoord(zd,l0,h0,u0,d),s&&(h.uv=Bi.getInterpolatedAttribute(s,a,l,c,d,new Ft)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,a,l,c,d,new Ft)),o&&(h.normal=Bi.getInterpolatedAttribute(o,a,l,c,d,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};Bi.getNormal(l0,h0,u0,f.normal),h.face=f,h.barycoord=d}return h}var on=class n extends le{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function m(x,g,p,v,b,M,E,w,S,T,y){let _=M/S,A=E/T,R=M/2,C=E/2,P=w/2,L=S+1,D=T+1,F=0,N=0,z=new k;for(let V=0;V<D;V++){let W=V*A-C;for(let j=0;j<L;j++){let it=j*_-R;z[x]=it*v,z[g]=W*b,z[p]=P,c.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[p]=w>0?1:-1,h.push(z.x,z.y,z.z),d.push(j/S),d.push(1-V/T),F+=1}}for(let V=0;V<T;V++)for(let W=0;W<S;W++){let j=f+W+L*V,it=f+W+L*(V+1),pt=f+(W+1)+L*(V+1),rt=f+(W+1)+L*V;l.push(j,it,rt),l.push(it,pt,rt),N+=6}a.addGroup(u,N,y),u+=N,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function un(n){let t={};for(let e=0;e<n.length;e++){let i=Qs(n[e]);for(let s in i)t[s]=i[s]}return t}function k2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ru(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Yf={clone:Qs,merge:un},O2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ue=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O2,this.fragmentShader=B2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=k2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},qo=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new k,Vd=new Ft,Hd=new Ft,tn=class extends qo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,Vd,Hd),e.subVectors(Hd,Vd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Or=-90,Br=1,F0=class extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Or,Br,t,e);s.layers=this.layers,this.add(s);let r=new tn(Or,Br,t,e);r.layers=this.layers,this.add(r);let o=new tn(Or,Br,t,e);o.layers=this.layers,this.add(o);let a=new tn(Or,Br,t,e);a.layers=this.layers,this.add(a);let l=new tn(Or,Br,t,e);l.layers=this.layers,this.add(l);let c=new tn(Or,Br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Yo=class extends xn{constructor(t=[],e=Js,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},k0=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Yo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new on(5,5,5),r=new ue({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Xi});r.uniforms.tEquirect.value=e;let o=new he(s,r),a=e.minFilter;return e.minFilter===wi&&(e.minFilter=On),new F0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ui=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},z2={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ui;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ko=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ut(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gs=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=L0,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new k,jo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=li(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Zr=class extends xn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Tn,h=Tn,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ws=class extends rn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new ae,Gd=new ae,m0=[],Wd=new Ae,V2=new ae,Do=new he,Uo=new bi,ls=class extends he{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,V2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ae),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),Wd.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(Wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),Uo.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(i),t.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),Gd.multiplyMatrices(i,zr),Do.matrixWorld=Gd,Do.raycast(t,m0);for(let o=0,a=m0.length;o<a;o++){let l=m0[o];l.instanceId=r,l.object=this,e.push(l)}m0.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(s*this.count),s,this.count,io,mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Eh=new k,H2=new k,G2=new se,Kn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Eh.subVectors(i,e).cross(H2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Eh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||G2.getNormalMatrix(t),s=this.coplanarPoint(Eh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new bi,W2=new Ft(.5,.5),g0=new k,hs=class{constructor(t=new Kn,e=new Kn,i=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],b=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,p-m,E-v).normalize(),s[1].setComponents(c+o,u+h,p+m,E+v).normalize(),s[2].setComponents(c+a,u+d,p+x,E+b).normalize(),s[3].setComponents(c-a,u-d,p-x,E-b).normalize(),i)s[4].setComponents(l,f,g,M).normalize(),s[5].setComponents(c-l,u-f,p-g,E-M).normalize();else if(s[4].setComponents(c-l,u-f,p-g,E-M).normalize(),e===hi)s[5].setComponents(c+l,u+f,p+g,E+M).normalize();else if(e===Vo)s[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=W2.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(g0.x=s.normal.x>0?t.max.x:t.min.x,g0.y=s.normal.y>0?t.max.y:t.min.y,g0.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(g0)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xs=class extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},O0=new k,B0=new k,Xd=new ae,No=new Gi,x0=new bi,Ah=new k,qd=new k,jr=class extends Xe{constructor(t=new le,e=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)O0.fromBufferAttribute(e,s-1),B0.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=O0.distanceTo(B0);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),x0.copy(i.boundingSphere),x0.applyMatrix4(s),x0.radius+=r,t.ray.intersectsSphere(x0)===!1)return;Xd.copy(s).invert(),No.copy(t.ray).applyMatrix4(Xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=u,g=m-1;x<g;x+=c){let p=h.getX(x),v=h.getX(x+1),b=y0(this,t,No,l,p,v,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(u),p=y0(this,t,No,l,x,g,m-1);p&&e.push(p)}}else{let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=u,g=m-1;x<g;x+=c){let p=y0(this,t,No,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=y0(this,t,No,l,m-1,u,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function y0(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(O0.fromBufferAttribute(a,s),B0.fromBufferAttribute(a,r),e.distanceSqToSegment(O0,B0,Ah,qd)>i)return;Ah.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ah);if(!(c<t.near||c>t.far))return{distance:c,point:qd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Yd=new k,Kd=new k,Jo=class extends jr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Yd.fromBufferAttribute(e,s),Kd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Yd.distanceTo(Kd);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var z0=class extends di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zd=new ae,kh=new Gi,v0=new bi,_0=new k,jn=class extends Xe{constructor(t=new le,e=new z0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),v0.copy(i.boundingSphere),v0.applyMatrix4(s),v0.radius+=r,t.ray.intersectsSphere(v0)===!1)return;Zd.copy(s).invert(),kh.copy(t.ray).applyMatrix4(Zd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=f,x=u;m<x;m++){let g=c.getX(m);_0.fromBufferAttribute(d,g),jd(_0,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let m=f,x=u;m<x;m++)_0.fromBufferAttribute(d,m),jd(_0,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jd(n,t,e,i,s,r,o){let a=kh.distanceSqToPoint(n);if(a<e){let l=new k;kh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var qs=class extends xn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ys=class extends xn{constructor(t,e,i=Ti,s,r,o,a=Tn,l=Tn,c,h=Gr,d=1){if(h!==Gr&&h!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$o=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Qo=class n extends le{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],m=0,x=[],g=i/2,p=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(u,2));function v(){let M=new k,E=new k,w=0,S=(e-t)/i;for(let T=0;T<=r;T++){let y=[],_=T/r,A=_*(e-t)+t;for(let R=0;R<=s;R++){let C=R/s,P=C*l+a,L=Math.sin(P),D=Math.cos(P);E.x=A*L,E.y=-_*i+g,E.z=A*D,d.push(E.x,E.y,E.z),M.set(L,S,D).normalize(),f.push(M.x,M.y,M.z),u.push(C,1-_),y.push(m++)}x.push(y)}for(let T=0;T<s;T++)for(let y=0;y<r;y++){let _=x[y][T],A=x[y+1][T],R=x[y+1][T+1],C=x[y][T+1];(t>0||y!==0)&&(h.push(_,A,C),w+=3),(e>0||y!==r-1)&&(h.push(A,R,C),w+=3)}c.addGroup(p,w,0),p+=w}function b(M){let E=m,w=new Ft,S=new k,T=0,y=M===!0?t:e,_=M===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,g*_,0),f.push(0,_,0),u.push(.5,.5),m++;let A=m;for(let R=0;R<=s;R++){let P=R/s*l+a,L=Math.cos(P),D=Math.sin(P);S.x=y*D,S.y=g*_,S.z=y*L,d.push(S.x,S.y,S.z),f.push(0,_,0),w.x=L*.5+.5,w.y=D*.5*_+.5,u.push(w.x,w.y),m++}for(let R=0;R<s;R++){let C=E+R,P=A+R;M===!0?h.push(P,P+1,C):h.push(P+1,P,C),T+=3}c.addGroup(p,T,M===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var V0=class n extends le{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new k,M=new k,E=new k;for(let w=0;w<e.length;w+=3)u(e[w+0],b),u(e[w+1],M),u(e[w+2],E),l(b,M,E,v)}function l(v,b,M,E){let w=E+1,S=[];for(let T=0;T<=w;T++){S[T]=[];let y=v.clone().lerp(M,T/w),_=b.clone().lerp(M,T/w),A=w-T;for(let R=0;R<=A;R++)R===0&&T===w?S[T][R]=y:S[T][R]=y.clone().lerp(_,R/A)}for(let T=0;T<w;T++)for(let y=0;y<2*(w-T)-1;y++){let _=Math.floor(y/2);y%2===0?(f(S[T][_+1]),f(S[T+1][_]),f(S[T][_])):(f(S[T][_+1]),f(S[T+1][_+1]),f(S[T+1][_]))}}function c(v){let b=new k;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(v),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let v=new k;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let M=g(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;o.push(M,1-E)}m(),d()}function d(){for(let v=0;v<o.length;v+=6){let b=o[v+0],M=o[v+2],E=o[v+4],w=Math.max(b,M,E),S=Math.min(b,M,E);w>.9&&S<.1&&(b<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,b){let M=v*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function m(){let v=new k,b=new k,M=new k,E=new k,w=new Ft,S=new Ft,T=new Ft;for(let y=0,_=0;y<r.length;y+=9,_+=6){v.set(r[y+0],r[y+1],r[y+2]),b.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),w.set(o[_+0],o[_+1]),S.set(o[_+2],o[_+3]),T.set(o[_+4],o[_+5]),E.copy(v).add(b).add(M).divideScalar(3);let A=g(E);x(w,_+0,v,A),x(S,_+2,b,A),x(T,_+4,M,A)}}function x(v,b,M,E){E<0&&v.x===1&&(o[b]=v.x-1),M.x===0&&M.z===0&&(o[b]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var M0=new k,b0=new k,Ch=new k,S0=new Bi,ta=class extends le{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Vr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f={},u=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:p}=S0;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),S0.getNormal(Ch),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let v=0;v<3;v++){let b=(v+1)%3,M=d[v],E=d[b],w=S0[h[v]],S=S0[h[b]],T=`${M}_${E}`,y=`${E}_${M}`;y in f&&f[y]?(Ch.dot(f[y].normal)<=r&&(u.push(w.x,w.y,w.z),u.push(S.x,S.y,S.z)),f[y]=null):T in f||(f[T]={index0:c[v],index1:c[b],normal:Ch.clone()})}}for(let m in f)if(f[m]){let{index0:x,index1:g}=f[m];M0.fromBufferAttribute(a,x),b0.fromBufferAttribute(a,g),u.push(M0.x,M0.y,M0.z),u.push(b0.x,b0.y,b0.z)}this.setAttribute("position",new ee(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ft:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],o=[],a=new k,l=new ae;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(me(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(me(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ea=class extends Jn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ft){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},H0=class extends ea{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var w0=new k,Rh=new ou,Ph=new ou,Ih=new ou,us=class extends Jn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(w0.subVectors(s[0],s[1]).add(s[0]),c=w0);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(w0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=w0),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Rh.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,x,g),Ph.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,x,g),Ih.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Rh.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Ph.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Ih.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Rh.calc(l),Ph.calc(l),Ih.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function X2(n,t){let e=1-n;return e*e*t}function q2(n,t){return 2*(1-n)*n*t}function Y2(n,t){return n*n*t}function ko(n,t,e,i){return X2(n,t)+q2(n,e)+Y2(n,i)}function K2(n,t){let e=1-n;return e*e*e*t}function Z2(n,t){let e=1-n;return 3*e*e*n*t}function j2(n,t){return 3*(1-n)*n*n*t}function J2(n,t){return n*n*n*t}function Oo(n,t,e,i,s){return K2(n,t)+Z2(n,e)+j2(n,i)+J2(n,s)}var G0=class extends Jn{constructor(t=new Ft,e=new Ft,i=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ft){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Oo(t,s.x,r.x,o.x,a.x),Oo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wi=class extends Jn{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Oo(t,s.x,r.x,o.x,a.x),Oo(t,s.y,r.y,o.y,a.y),Oo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},W0=class extends Jn{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},X0=class extends Jn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},q0=class extends Jn{constructor(t=new Ft,e=new Ft,i=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ft){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ko(t,s.x,r.x,o.x),ko(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ks=class extends Jn{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ko(t,s.x,r.x,o.x),ko(t,s.y,r.y,o.y),ko(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Y0=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Jd(a,l.x,c.x,h.x,d.x),Jd(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},$2=Object.freeze({__proto__:null,ArcCurve:H0,CatmullRomCurve3:us,CubicBezierCurve:G0,CubicBezierCurve3:Wi,EllipseCurve:ea,LineCurve:W0,LineCurve3:X0,QuadraticBezierCurve:q0,QuadraticBezierCurve3:Ks,SplineCurve:Y0});var Jr=class n extends V0{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},$n=class n extends le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*f-o;for(let b=0;b<c;b++){let M=b*d-r;m.push(M,-v,0),x.push(0,0,1),g.push(b/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let b=v+c*p,M=v+c*(p+1),E=v+1+c*(p+1),w=v+1+c*p;u.push(b,M,w),u.push(M,E,w)}this.setIndex(u),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},na=class n extends le{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,f=(e-t)/s,u=new k,m=new Ft;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*o;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}d+=f}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let v=p+g,b=v,M=v+i+1,E=v+i+2,w=v+1;a.push(b,M,w),a.push(M,E,w)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ia=class n extends le{constructor(t=new Ks(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new Ft,h=new k,d=[],f=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(u,2));function x(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),v(),p()}function g(b){h=t.getPointAt(b/e,h);let M=o.normals[b],E=o.binormals[b];for(let w=0;w<=s;w++){let S=w/s*Math.PI*2,T=Math.sin(S),y=-Math.cos(S);l.x=y*M.x+T*E.x,l.y=y*M.y+T*E.y,l.z=y*M.z+T*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let E=(s+1)*(b-1)+(M-1),w=(s+1)*b+(M-1),S=(s+1)*b+M,T=(s+1)*(b-1)+M;m.push(E,w,T),m.push(w,S,T)}}function v(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)c.x=b/e,c.y=M/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new $2[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var sa=class extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Zs=class extends di{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ut(16777215),this.specular=new ut(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var K0=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Z0=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function T0(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Q2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var js=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},j0=class extends js{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:r=t,a=2*e-i;break;case Nh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:o=t,l=2*i-e;break;case Nh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,b=(-1-u)*g+(1.5+u)*x+.5*m,M=u*g-u*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+v*o[c+E]+b*o[l+E]+M*o[d+E];return r}},J0=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},$0=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=T0(e,this.TimeBufferType),this.values=T0(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:T0(t.times,Array),values:T0(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new J0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new j0(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bo:e=this.InterpolantFactoryMethodDiscrete;break;case I0:e=this.InterpolantFactoryMethodLinear;break;case E0:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return I0;case this.InterpolantFactoryMethodSmooth:return E0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Q2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===E0,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,f=d-i,u=d+i;for(let m=0;m!==i;++m){let x=e[d+m];if(x!==e[f+m]||x!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,f=o*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=I0;var ds=class extends zn{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Bo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Q0=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};Q0.prototype.ValueTypeName="color";var tc=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};tc.prototype.ValueTypeName="number";var ec=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},ra=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends zn{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Bo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};nc.prototype.ValueTypeName="vector";var ic=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Kf=new ic,sc=class{constructor(t){this.manager=t!==void 0?t:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},aa=class extends oa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lh=new ae,$d=new k,Qd=new k,Oh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;$d.setFromMatrixPosition(t.matrixWorld),e.position.copy($d),Qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qd),e.updateMatrixWorld(),Lh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ca=class extends qo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bh=class extends Oh{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var la=class extends le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var rc=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var au="\\[\\]\\.:\\/",t3=new RegExp("["+au+"]","g"),cu="[^"+au+"]",e3="[^"+au.replace("\\.","")+"]",n3=/((?:WC+[\/:])*)/.source.replace("WC",cu),i3=/(WCOD+)?/.source.replace("WCOD",e3),s3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),r3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),o3=new RegExp("^"+n3+i3+s3+r3+"$"),a3=["material","materials","bones","map"],zh=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(t3,"")}static parseTrackName(t){let e=o3.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);a3.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=zh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hy=new Float32Array(1);var tf=new ae,ha=class{constructor(t,e,i=0,s=1/0){this.ray=new Gi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return tf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tf),this}intersectObject(t,e=!0,i=[]){return Vh(t,this,i,e),i.sort(ef),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Vh(t[s],this,i,e);return i.sort(ef),i}};function ef(n,t){return n.distance-t.distance}function Vh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Vh(r[o],t,e,!0)}}var fi=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(me(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ua=class extends Mi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function lu(n,t,e,i){let s=c3(i);switch(e){case Jh:return n*t;case io:return n*t/s.components*s.byteLength;case _c:return n*t/s.components*s.byteLength;case Qh:return n*t*2/s.components*s.byteLength;case Mc:return n*t*2/s.components*s.byteLength;case $h:return n*t*3/s.components*s.byteLength;case Qn:return n*t*4/s.components*s.byteLength;case bc:return n*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:case Ec:return Math.max(n,16)*Math.max(t,8)/4;case Sc:case Tc:return Math.max(n,8)*Math.max(t,8)/2;case Ac:case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Yc:case Kc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zc:case jc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function c3(n){switch(n){case pi:case Yh:return{byteLength:1,components:1};case Qr:case Kh:case to:return{byteLength:2,components:1};case yc:case vc:return{byteLength:2,components:4};case Ti:case xc:case mi:return{byteLength:4,components:1};case Zh:case jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function yp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function h3(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){let m=d[f],x=d[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){let x=d[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var u3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d3=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,f3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x3=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,y3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v3=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S3=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,w3=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,T3=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,E3=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,A3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D3=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,U3=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,N3=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,F3=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,k3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V3="gl_FragColor = linearToOutputTexel( gl_FragColor );",H3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,W3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X3=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,q3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,K3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Q3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ig=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_g=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,t4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i4=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,s4=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,r4=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,o4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,a4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,c4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,l4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u4=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f4=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g4=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,x4=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,y4=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,v4=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b4=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,S4=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,w4=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,T4=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E4=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A4=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C4=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,R4=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P4=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,I4=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,L4=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D4=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U4=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,N4=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F4=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k4=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O4=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,B4=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z4=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V4=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,H4=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,G4=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xe={alphahash_fragment:u3,alphahash_pars_fragment:d3,alphamap_fragment:f3,alphamap_pars_fragment:p3,alphatest_fragment:m3,alphatest_pars_fragment:g3,aomap_fragment:x3,aomap_pars_fragment:y3,batching_pars_vertex:v3,batching_vertex:_3,begin_vertex:M3,beginnormal_vertex:b3,bsdfs:S3,iridescence_fragment:w3,bumpmap_pars_fragment:T3,clipping_planes_fragment:E3,clipping_planes_pars_fragment:A3,clipping_planes_pars_vertex:C3,clipping_planes_vertex:R3,color_fragment:P3,color_pars_fragment:I3,color_pars_vertex:L3,color_vertex:D3,common:U3,cube_uv_reflection_fragment:N3,defaultnormal_vertex:F3,displacementmap_pars_vertex:k3,displacementmap_vertex:O3,emissivemap_fragment:B3,emissivemap_pars_fragment:z3,colorspace_fragment:V3,colorspace_pars_fragment:H3,envmap_fragment:G3,envmap_common_pars_fragment:W3,envmap_pars_fragment:X3,envmap_pars_vertex:q3,envmap_physical_pars_fragment:ig,envmap_vertex:Y3,fog_vertex:K3,fog_pars_vertex:Z3,fog_fragment:j3,fog_pars_fragment:J3,gradientmap_pars_fragment:$3,lightmap_pars_fragment:Q3,lights_lambert_fragment:tg,lights_lambert_pars_fragment:eg,lights_pars_begin:ng,lights_toon_fragment:sg,lights_toon_pars_fragment:rg,lights_phong_fragment:og,lights_phong_pars_fragment:ag,lights_physical_fragment:cg,lights_physical_pars_fragment:lg,lights_fragment_begin:hg,lights_fragment_maps:ug,lights_fragment_end:dg,logdepthbuf_fragment:fg,logdepthbuf_pars_fragment:pg,logdepthbuf_pars_vertex:mg,logdepthbuf_vertex:gg,map_fragment:xg,map_pars_fragment:yg,map_particle_fragment:vg,map_particle_pars_fragment:_g,metalnessmap_fragment:Mg,metalnessmap_pars_fragment:bg,morphinstance_vertex:Sg,morphcolor_vertex:wg,morphnormal_vertex:Tg,morphtarget_pars_vertex:Eg,morphtarget_vertex:Ag,normal_fragment_begin:Cg,normal_fragment_maps:Rg,normal_pars_fragment:Pg,normal_pars_vertex:Ig,normal_vertex:Lg,normalmap_pars_fragment:Dg,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Fg,iridescence_pars_fragment:kg,opaque_fragment:Og,packing:Bg,premultiplied_alpha_fragment:zg,project_vertex:Vg,dithering_fragment:Hg,dithering_pars_fragment:Gg,roughnessmap_fragment:Wg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:qg,shadowmap_pars_vertex:Yg,shadowmap_vertex:Kg,shadowmask_pars_fragment:Zg,skinbase_vertex:jg,skinning_pars_vertex:Jg,skinning_vertex:$g,skinnormal_vertex:Qg,specularmap_fragment:t4,specularmap_pars_fragment:e4,tonemapping_fragment:n4,tonemapping_pars_fragment:i4,transmission_fragment:s4,transmission_pars_fragment:r4,uv_pars_fragment:o4,uv_pars_vertex:a4,uv_vertex:c4,worldpos_vertex:l4,background_vert:h4,background_frag:u4,backgroundCube_vert:d4,backgroundCube_frag:f4,cube_vert:p4,cube_frag:m4,depth_vert:g4,depth_frag:x4,distanceRGBA_vert:y4,distanceRGBA_frag:v4,equirect_vert:_4,equirect_frag:M4,linedashed_vert:b4,linedashed_frag:S4,meshbasic_vert:w4,meshbasic_frag:T4,meshlambert_vert:E4,meshlambert_frag:A4,meshmatcap_vert:C4,meshmatcap_frag:R4,meshnormal_vert:P4,meshnormal_frag:I4,meshphong_vert:L4,meshphong_frag:D4,meshphysical_vert:U4,meshphysical_frag:N4,meshtoon_vert:F4,meshtoon_frag:k4,points_vert:O4,points_frag:B4,shadow_vert:z4,shadow_frag:V4,sprite_vert:H4,sprite_frag:G4},kt={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Ei={basic:{uniforms:un([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:un([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ut(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:un([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:un([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:un([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ut(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:un([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:un([kt.points,kt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:un([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:un([kt.common,kt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:un([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:un([kt.sprite,kt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:un([kt.common,kt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:un([kt.lights,kt.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Ei.physical={uniforms:un([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var $c={r:0,b:0,g:0},tr=new Zn,W4=new ae;function X4(n,t,e,i,s,r,o){let a=new ut(0),l=r===!0?0:1,c,h,d=null,f=0,u=null;function m(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function x(b){let M=!1,E=m(b);E===null?p(a,l):E&&E.isColor&&(p(E,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,M){let E=m(M);E&&(E.isCubeTexture||E.mapping===da)?(h===void 0&&(h=new he(new on(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:Qs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),tr.copy(M.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W4.makeRotationFromEuler(tr)),h.material.toneMapped=_e.getTransfer(E.colorSpace)!==Ee,(d!==E||f!==E.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=E,f=E.version,u=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new he(new $n(2,2),new ue({name:"BackgroundMaterial",uniforms:Qs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=_e.getTransfer(E.colorSpace)!==Ee,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||f!==E.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=E,f=E.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB($c,ru(n)),i.buffers.color.setClear($c.r,$c.g,$c.b,M,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:g,dispose:v}}function q4(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(_,A,R,C,P){let L=!1,D=d(C,R,A);r!==D&&(r=D,c(r.object)),L=u(_,C,R,P),L&&m(_,C,R,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,M(_,A,R,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function d(_,A,R){let C=R.wireframe===!0,P=i[_.id];P===void 0&&(P={},i[_.id]=P);let L=P[A.id];L===void 0&&(L={},P[A.id]=L);let D=L[C];return D===void 0&&(D=f(l()),L[C]=D),D}function f(_){let A=[],R=[],C=[];for(let P=0;P<e;P++)A[P]=0,R[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:C,object:_,attributes:{},index:null}}function u(_,A,R,C){let P=r.attributes,L=A.attributes,D=0,F=R.getAttributes();for(let N in F)if(F[N].location>=0){let V=P[N],W=L[N];if(W===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(W=_.instanceColor)),V===void 0||V.attribute!==W||W&&V.data!==W.data)return!0;D++}return r.attributesNum!==D||r.index!==C}function m(_,A,R,C){let P={},L=A.attributes,D=0,F=R.getAttributes();for(let N in F)if(F[N].location>=0){let V=L[N];V===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(V=_.instanceColor));let W={};W.attribute=V,V&&V.data&&(W.data=V.data),P[N]=W,D++}r.attributes=P,r.attributesNum=D,r.index=C}function x(){let _=r.newAttributes;for(let A=0,R=_.length;A<R;A++)_[A]=0}function g(_){p(_,0)}function p(_,A){let R=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;R[_]=1,C[_]===0&&(n.enableVertexAttribArray(_),C[_]=1),P[_]!==A&&(n.vertexAttribDivisor(_,A),P[_]=A)}function v(){let _=r.newAttributes,A=r.enabledAttributes;for(let R=0,C=A.length;R<C;R++)A[R]!==_[R]&&(n.disableVertexAttribArray(R),A[R]=0)}function b(_,A,R,C,P,L,D){D===!0?n.vertexAttribIPointer(_,A,R,P,L):n.vertexAttribPointer(_,A,R,C,P,L)}function M(_,A,R,C){x();let P=C.attributes,L=R.getAttributes(),D=A.defaultAttributeValues;for(let F in L){let N=L[F];if(N.location>=0){let z=P[F];if(z===void 0&&(F==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),F==="instanceColor"&&_.instanceColor&&(z=_.instanceColor)),z!==void 0){let V=z.normalized,W=z.itemSize,j=t.get(z);if(j===void 0)continue;let it=j.buffer,pt=j.type,rt=j.bytesPerElement,$=pt===n.INT||pt===n.UNSIGNED_INT||z.gpuType===xc;if(z.isInterleavedBufferAttribute){let tt=z.data,yt=tt.stride,St=z.offset;if(tt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<N.locationSize;Rt++)p(N.location+Rt,tt.meshPerAttribute);_.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Rt=0;Rt<N.locationSize;Rt++)g(N.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,it);for(let Rt=0;Rt<N.locationSize;Rt++)b(N.location+Rt,W/N.locationSize,pt,V,yt*rt,(St+W/N.locationSize*Rt)*rt,$)}else{if(z.isInstancedBufferAttribute){for(let tt=0;tt<N.locationSize;tt++)p(N.location+tt,z.meshPerAttribute);_.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let tt=0;tt<N.locationSize;tt++)g(N.location+tt);n.bindBuffer(n.ARRAY_BUFFER,it);for(let tt=0;tt<N.locationSize;tt++)b(N.location+tt,W/N.locationSize,pt,V,W*rt,W/N.locationSize*tt*rt,$)}}else if(D!==void 0){let V=D[F];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(N.location,V);break;case 3:n.vertexAttrib3fv(N.location,V);break;case 4:n.vertexAttrib4fv(N.location,V);break;default:n.vertexAttrib1fv(N.location,V)}}}}v()}function E(){T();for(let _ in i){let A=i[_];for(let R in A){let C=A[R];for(let P in C)h(C[P].object),delete C[P];delete A[R]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;let A=i[_.id];for(let R in A){let C=A[R];for(let P in C)h(C[P].object),delete C[P];delete A[R]}delete i[_.id]}function S(_){for(let A in i){let R=i[A];if(R[_.id]===void 0)continue;let C=R[_.id];for(let P in C)h(C[P].object),delete C[P];delete R[_.id]}}function T(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Y4(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let u=0;for(let m=0;m<d;m++)u+=h[m];e.update(u,i,1)}function l(c,h,d,f){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*f[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function K4(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Qn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let T=S===to&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==pi&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==mi&&!T)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:E,maxSamples:w}}function Z4(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Kn,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,b=v*4,M=p.clippingState||null;l.value=M,M=h(m,f,b,u);for(let E=0;E!==b;++E)M[E]=e[E];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=u+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,M=u;b!==x;++b,M+=4)o.copy(d[b]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function j4(n){let t=new WeakMap;function e(o,a){return a===pc?o.mapping=Js:a===mc&&(o.mapping=$s),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===pc||a===mc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new k0(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ro=4,Zf=[.125,.215,.35,.446,.526,.582],ir=20,hu=new ca,jf=new ut,uu=null,du=0,fu=0,pu=!1,nr=(1+Math.sqrt(5))/2,so=1/nr,Jf=[new k(-nr,so,0),new k(nr,so,0),new k(-so,0,nr),new k(so,0,nr),new k(0,nr,-so),new k(0,nr,so),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],J4=new k,el=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=J4}=r;uu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uu,du,fu),this._renderer.xr.enabled=pu,t.scissorTest=!1,Qc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:On,minFilter:On,generateMipmaps:!1,type:to,format:Qn,colorSpace:Hs,depthBuffer:!1},s=$f(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$4(r)),this._blurMaterial=Q4(r,t,e)}return s}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,hu)}_sceneToCubeUV(t,e,i,s,r){let l=new tn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(jf),d.toneMapping=qi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new Bn({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new he(new on,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(jf),p=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let E=this._cubeSize;Qc(s,M*E,b>2?E:0,E,E),d.setRenderTarget(s),p&&d.render(g,l),d.render(t,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Js||t.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new he(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Qc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,hu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jf[(s-r-1)%Jf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new he(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ir-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ir;g>ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ir}`);let p=[],v=0;for(let S=0;S<ir;++S){let T=S/x,y=Math.exp(-T*T/2);p.push(y),S===0?v+=y:S<g&&(v+=2*y)}for(let S=0;S<p.length;S++)p[S]=p[S]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-i;let M=this._sizeLods[s],E=3*M*(s>b-ro?s-b+ro:0),w=4*(this._cubeSize-M);Qc(e,E,w,3*M,2*M),l.setRenderTarget(e),l.render(d,hu)}};function $4(n){let t=[],e=[],i=[],s=n,r=n-ro+1+Zf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ro?l=Zf[o-n+ro-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*u),b=new Float32Array(g*m*u),M=new Float32Array(p*m*u);for(let w=0;w<u;w++){let S=w%3*2/3-1,T=w>2?0:-1,y=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];v.set(y,x*m*w),b.set(f,g*m*w);let _=[w,w,w,w,w,w];M.set(_,p*m*w)}let E=new le;E.setAttribute("position",new rn(v,x)),E.setAttribute("uv",new rn(b,g)),E.setAttribute("faceIndex",new rn(M,p)),t.push(E),s>ro&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function $f(n,t,e){let i=new en(n,t,e);return i.texture.mapping=da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Q4(n,t,e){let i=new Float32Array(ir),s=new k(0,1,0);return new ue({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Qf(){return new ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function tp(){return new ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function wu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function t5(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===pc||l===mc,h=l===Js||l===$s;if(c||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new el(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new el(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function e5(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Xr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function n5(n,t,e,i){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let u in f)t.update(f[u],n.ARRAY_BUFFER)}function c(d){let f=[],u=d.index,m=d.attributes.position,x=0;if(u!==null){let v=u.array;x=u.version;for(let b=0,M=v.length;b<M;b+=3){let E=v[b+0],w=v[b+1],S=v[b+2];f.push(E,w,w,S,S,E)}}else if(m!==void 0){let v=m.array;x=m.version;for(let b=0,M=v.length/3-1;b<M;b+=3){let E=b+0,w=b+1,S=b+2;f.push(E,w,w,S,S,E)}}else return;let g=new(su(f)?Xo:Wo)(f,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function i5(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,f*o,m),e.update(u,i,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,i,1)}function d(f,u,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,u[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,r,f,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=u[v]*x[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function s5(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function r5(n,t,e){let i=new WeakMap,s=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==d){let y=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;u===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*E*4*d),S=new Go(w,M,E,d);S.type=mi,S.needsUpdate=!0;let T=b*4;for(let _=0;_<d;_++){let A=g[_],R=p[_],C=v[_],P=M*E*4*_;for(let L=0;L<A.count;L++){let D=L*T;u===!0&&(s.fromBufferAttribute(A,L),w[P+D+0]=s.x,w[P+D+1]=s.y,w[P+D+2]=s.z,w[P+D+3]=0),m===!0&&(s.fromBufferAttribute(R,L),w[P+D+4]=s.x,w[P+D+5]=s.y,w[P+D+6]=s.z,w[P+D+7]=0),x===!0&&(s.fromBufferAttribute(C,L),w[P+D+8]=s.x,w[P+D+9]=s.y,w[P+D+10]=s.z,w[P+D+11]=C.itemSize===4?s.w:1)}}f={count:d,texture:S,size:new Ft(M,E)},i.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function o5(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var vp=new xn,ep=new Ys(1,1),_p=new Go,Mp=new N0,bp=new Yo,np=[],ip=[],sp=new Float32Array(16),rp=new Float32Array(9),op=new Float32Array(4);function ao(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=np[s];if(r===void 0&&(r=new Float32Array(s),np[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function il(n,t){let e=ip[t];e===void 0&&(e=new Int32Array(t),ip[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function a5(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function c5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function l5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function h5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function u5(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,i))return;op.set(i),n.uniformMatrix2fv(this.addr,!1,op),je(e,i)}}function d5(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,i))return;rp.set(i),n.uniformMatrix3fv(this.addr,!1,rp),je(e,i)}}function f5(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,i))return;sp.set(i),n.uniformMatrix4fv(this.addr,!1,sp),je(e,i)}}function p5(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function m5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function g5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function x5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function y5(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function v5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function _5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function M5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function b5(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ep.compareFunction=tu,r=ep):r=vp,e.setTexture2D(t||r,s)}function S5(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Mp,s)}function w5(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||bp,s)}function T5(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_p,s)}function E5(n){switch(n){case 5126:return a5;case 35664:return c5;case 35665:return l5;case 35666:return h5;case 35674:return u5;case 35675:return d5;case 35676:return f5;case 5124:case 35670:return p5;case 35667:case 35671:return m5;case 35668:case 35672:return g5;case 35669:case 35673:return x5;case 5125:return y5;case 36294:return v5;case 36295:return _5;case 36296:return M5;case 35678:case 36198:case 36298:case 36306:case 35682:return b5;case 35679:case 36299:case 36307:return S5;case 35680:case 36300:case 36308:case 36293:return w5;case 36289:case 36303:case 36311:case 36292:return T5}}function A5(n,t){n.uniform1fv(this.addr,t)}function C5(n,t){let e=ao(t,this.size,2);n.uniform2fv(this.addr,e)}function R5(n,t){let e=ao(t,this.size,3);n.uniform3fv(this.addr,e)}function P5(n,t){let e=ao(t,this.size,4);n.uniform4fv(this.addr,e)}function I5(n,t){let e=ao(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function L5(n,t){let e=ao(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function D5(n,t){let e=ao(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function U5(n,t){n.uniform1iv(this.addr,t)}function N5(n,t){n.uniform2iv(this.addr,t)}function F5(n,t){n.uniform3iv(this.addr,t)}function k5(n,t){n.uniform4iv(this.addr,t)}function O5(n,t){n.uniform1uiv(this.addr,t)}function B5(n,t){n.uniform2uiv(this.addr,t)}function z5(n,t){n.uniform3uiv(this.addr,t)}function V5(n,t){n.uniform4uiv(this.addr,t)}function H5(n,t,e){let i=this.cache,s=t.length,r=il(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vp,r[o])}function G5(n,t,e){let i=this.cache,s=t.length,r=il(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Mp,r[o])}function W5(n,t,e){let i=this.cache,s=t.length,r=il(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bp,r[o])}function X5(n,t,e){let i=this.cache,s=t.length,r=il(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_p,r[o])}function q5(n){switch(n){case 5126:return A5;case 35664:return C5;case 35665:return R5;case 35666:return P5;case 35674:return I5;case 35675:return L5;case 35676:return D5;case 5124:case 35670:return U5;case 35667:case 35671:return N5;case 35668:case 35672:return F5;case 35669:case 35673:return k5;case 5125:return O5;case 36294:return B5;case 36295:return z5;case 36296:return V5;case 35678:case 36198:case 36298:case 36306:case 35682:return H5;case 35679:case 36299:case 36307:return G5;case 35680:case 36300:case 36308:case 36293:return W5;case 36289:case 36303:case 36311:case 36292:return X5}}var gu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=E5(e.type)}},xu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q5(e.type)}},yu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},mu=/(\w+)(\])?(\[|\.)?/g;function ap(n,t){n.seq.push(t),n.map[t.id]=t}function Y5(n,t,e){let i=n.name,s=i.length;for(mu.lastIndex=0;;){let r=mu.exec(i),o=mu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ap(e,c===void 0?new gu(a,n,t):new xu(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new yu(a),ap(e,d)),e=d}}}var oo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Y5(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function cp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var K5=37297,Z5=0;function j5(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var lp=new se;function J5(n){_e._getMatrix(lp,_e.workingColorSpace,n);let t=`mat3( ${lp.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(n)){case zo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function hp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+j5(n.getShaderSource(t),a)}else return r}function $5(n,t){let e=J5(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Q5(n,t){let e;switch(t){case Ef:e="Linear";break;case Af:e="Reinhard";break;case Cf:e="Cineon";break;case Rf:e="ACESFilmic";break;case If:e="AgX";break;case Lf:e="Neutral";break;case Pf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tl=new k;function t6(){_e.getLuminanceCoefficients(tl);let n=tl.x.toFixed(4),t=tl.y.toFixed(4),e=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e6(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function n6(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function i6(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ya(n){return n!==""}function up(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s6=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(n){return n.replace(s6,o6)}var r6=new Map;function o6(n,t){let e=xe[t];if(e===void 0){let i=r6.get(t);if(i!==void 0)e=xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return vu(e)}var a6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fp(n){return n.replace(a6,c6)}function c6(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function l6(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===rf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function h6(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Js:case $s:t="ENVMAP_TYPE_CUBE";break;case da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function u6(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===$s&&(t="ENVMAP_MODE_REFRACTION"),t}function d6(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fc:t="ENVMAP_BLENDING_MULTIPLY";break;case wf:t="ENVMAP_BLENDING_MIX";break;case Tf:t="ENVMAP_BLENDING_ADD";break}return t}function f6(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function p6(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=l6(e),c=h6(e),h=u6(e),d=d6(e),f=f6(e),u=e6(e),m=n6(r),x=s.createProgram(),g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ya).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ya).join(`
`),p.length>0&&(p+=`
`)):(g=[pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),p=[pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?xe.tonemapping_pars_fragment:"",e.toneMapping!==qi?Q5("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,$5("linearToOutputTexel",e.outputColorSpace),t6(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),o=vu(o),o=up(o,e),o=dp(o,e),a=vu(a),a=up(a,e),a=dp(a,e),o=fp(o),a=fp(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=v+g+o,M=v+p+a,E=cp(s,s.VERTEX_SHADER,b),w=cp(s,s.FRAGMENT_SHADER,M);s.attachShader(x,E),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(A){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(E)||"",P=s.getShaderInfoLog(w)||"",L=R.trim(),D=C.trim(),F=P.trim(),N=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,w);else{let V=hp(s,E,"vertex"),W=hp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+V+`
`+W)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||F==="")&&(z=!1);z&&(A.diagnostics={runnable:N,programLog:L,vertexShader:{log:D,prefix:g},fragmentShader:{log:F,prefix:p}})}s.deleteShader(E),s.deleteShader(w),T=new oo(s,x),y=i6(s,x)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,K5)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z5++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=w,this}var m6=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mu(t),e.set(t,i)),i}},Mu=class{constructor(t){this.id=m6++,this.code=t,this.usedTimes=0}};function g6(n,t,e,i,s,r,o){let a=new Yr,l=new _u,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,_,A,R,C){let P=R.fog,L=C.geometry,D=y.isMeshStandardMaterial?R.environment:null,F=(y.isMeshStandardMaterial?e:t).get(y.envMap||D),N=F&&F.mapping===da?F.image.height:null,z=m[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,W=V!==void 0?V.length:0,j=0;L.morphAttributes.position!==void 0&&(j=1),L.morphAttributes.normal!==void 0&&(j=2),L.morphAttributes.color!==void 0&&(j=3);let it,pt,rt,$;if(z){let Bt=Ei[z];it=Bt.vertexShader,pt=Bt.fragmentShader}else it=y.vertexShader,pt=y.fragmentShader,l.update(y),rt=l.getVertexShaderID(y),$=l.getFragmentShaderID(y);let tt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),St=C.isInstancedMesh===!0,Rt=C.isBatchedMesh===!0,J=!!y.map,ft=!!y.matcap,O=!!F,_t=!!y.aoMap,At=!!y.lightMap,Lt=!!y.bumpMap,Ut=!!y.normalMap,Pt=!!y.displacementMap,gt=!!y.emissiveMap,Yt=!!y.metalnessMap,de=!!y.roughnessMap,fe=y.anisotropy>0,B=y.clearcoat>0,I=y.dispersion>0,Q=y.iridescence>0,et=y.sheen>0,ct=y.transmission>0,st=fe&&!!y.anisotropyMap,Wt=B&&!!y.clearcoatMap,wt=B&&!!y.clearcoatNormalMap,Vt=B&&!!y.clearcoatRoughnessMap,Kt=Q&&!!y.iridescenceMap,mt=Q&&!!y.iridescenceThicknessMap,Tt=et&&!!y.sheenColorMap,Qt=et&&!!y.sheenRoughnessMap,Xt=!!y.specularMap,Y=!!y.specularColorMap,bt=!!y.specularIntensityMap,H=ct&&!!y.transmissionMap,lt=ct&&!!y.thicknessMap,dt=!!y.gradientMap,xt=!!y.alphaMap,ot=y.alphaTest>0,nt=!!y.alphaHash,Ct=!!y.extensions,$t=qi;y.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&($t=n.toneMapping);let Ht={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:it,fragmentShader:pt,defines:y.defines,customVertexShaderID:rt,customFragmentShaderID:$,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Rt,batchingColor:Rt&&C._colorsTexture!==null,instancing:St,instancingColor:St&&C.instanceColor!==null,instancingMorph:St&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Hs,alphaToCoverage:!!y.alphaToCoverage,map:J,matcap:ft,envMap:O,envMapMode:O&&F.mapping,envMapCubeUVHeight:N,aoMap:_t,lightMap:At,bumpMap:Lt,normalMap:Ut,displacementMap:f&&Pt,emissiveMap:gt,normalMapObjectSpace:Ut&&y.normalMapType===Ff,normalMapTangentSpace:Ut&&y.normalMapType===Jc,metalnessMap:Yt,roughnessMap:de,anisotropy:fe,anisotropyMap:st,clearcoat:B,clearcoatMap:Wt,clearcoatNormalMap:wt,clearcoatRoughnessMap:Vt,dispersion:I,iridescence:Q,iridescenceMap:Kt,iridescenceThicknessMap:mt,sheen:et,sheenColorMap:Tt,sheenRoughnessMap:Qt,specularMap:Xt,specularColorMap:Y,specularIntensityMap:bt,transmission:ct,transmissionMap:H,thicknessMap:lt,gradientMap:dt,opaque:y.transparent===!1&&y.blending===zs&&y.alphaToCoverage===!1,alphaMap:xt,alphaTest:ot,alphaHash:nt,combine:y.combine,mapUv:J&&x(y.map.channel),aoMapUv:_t&&x(y.aoMap.channel),lightMapUv:At&&x(y.lightMap.channel),bumpMapUv:Lt&&x(y.bumpMap.channel),normalMapUv:Ut&&x(y.normalMap.channel),displacementMapUv:Pt&&x(y.displacementMap.channel),emissiveMapUv:gt&&x(y.emissiveMap.channel),metalnessMapUv:Yt&&x(y.metalnessMap.channel),roughnessMapUv:de&&x(y.roughnessMap.channel),anisotropyMapUv:st&&x(y.anisotropyMap.channel),clearcoatMapUv:Wt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:wt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&x(y.sheenRoughnessMap.channel),specularMapUv:Xt&&x(y.specularMap.channel),specularColorMapUv:Y&&x(y.specularColorMap.channel),specularIntensityMapUv:bt&&x(y.specularIntensityMap.channel),transmissionMapUv:H&&x(y.transmissionMap.channel),thicknessMapUv:lt&&x(y.thicknessMap.channel),alphaMapUv:xt&&x(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ut||fe),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(J||xt),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:yt,skinning:C.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:j,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:$t,decodeVideoTexture:J&&y.map.isVideoTexture===!0&&_e.getTransfer(y.map.colorSpace)===Ee,decodeVideoTextureEmissive:gt&&y.emissiveMap.isVideoTexture===!0&&_e.getTransfer(y.emissiveMap.colorSpace)===Ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===En,flipSided:y.side===yn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ct&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&y.extensions.multiDraw===!0||Rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function p(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)_.push(A),_.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(v(_,y),b(_,y),_.push(n.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function v(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function b(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){let _=m[y.type],A;if(_){let R=Ei[_];A=Yf.clone(R.uniforms)}else A=y.uniforms;return A}function E(y,_){let A;for(let R=0,C=h.length;R<C;R++){let P=h[R];if(P.cacheKey===_){A=P,++A.usedTimes;break}}return A===void 0&&(A=new p6(n,_,y,r),h.push(A)),A}function w(y){if(--y.usedTimes===0){let _=h.indexOf(y);h[_]=h[h.length-1],h.pop(),y.destroy()}}function S(y){l.remove(y)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:E,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:T}}function x6(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function y6(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function mp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,f,u,m,x,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function a(d,f,u,m,x,g){let p=o(d,f,u,m,x,g);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(d,f,u,m,x,g){let p=o(d,f,u,m,x,g);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||y6),i.length>1&&i.sort(f||mp),s.length>1&&s.sort(f||mp)}function h(){for(let d=t,f=n.length;d<f;d++){let u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function v6(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new gp,n.set(i,[o])):s>=r.length?(o=new gp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function _6(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new ut};break;case"SpotLight":e={position:new k,direction:new k,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function M6(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var b6=0;function S6(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function w6(n){let t=new _6,e=M6(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new ae,o=new ae;function a(c){let h=0,d=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,v=0,b=0,M=0,E=0,w=0,S=0;c.sort(S6);for(let y=0,_=c.length;y<_;y++){let A=c[y],R=A.color,C=A.intensity,P=A.distance,L=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=R.r*C,d+=R.g*C,f+=R.b*C;else if(A.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(A.sh.coefficients[D],C);S++}else if(A.isDirectionalLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let F=A.shadow,N=e.get(A);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,i.directionalShadow[u]=N,i.directionalShadowMap[u]=L,i.directionalShadowMatrix[u]=A.shadow.matrix,v++}i.directional[u]=D,u++}else if(A.isSpotLight){let D=t.get(A);D.position.setFromMatrixPosition(A.matrixWorld),D.color.copy(R).multiplyScalar(C),D.distance=P,D.coneCos=Math.cos(A.angle),D.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),D.decay=A.decay,i.spot[x]=D;let F=A.shadow;if(A.map&&(i.spotLightMap[E]=A.map,E++,F.updateMatrices(A),A.castShadow&&w++),i.spotLightMatrix[x]=F.matrix,A.castShadow){let N=e.get(A);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=L,M++}x++}else if(A.isRectAreaLight){let D=t.get(A);D.color.copy(R).multiplyScalar(C),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=D,g++}else if(A.isPointLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),D.distance=A.distance,D.decay=A.decay,A.castShadow){let F=A.shadow,N=e.get(A);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,N.shadowCameraNear=F.camera.near,N.shadowCameraFar=F.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=L,i.pointShadowMatrix[m]=A.shadow.matrix,b++}i.point[m]=D,m++}else if(A.isHemisphereLight){let D=t.get(A);D.skyColor.copy(A.color).multiplyScalar(C),D.groundColor.copy(A.groundColor).multiplyScalar(C),i.hemi[p]=D,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let T=i.hash;(T.directionalLength!==u||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==v||T.numPointShadows!==b||T.numSpotShadows!==M||T.numSpotMaps!==E||T.numLightProbes!==S)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+E-w,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=S,T.directionalLength=u,T.pointLength=m,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=v,T.numPointShadows=b,T.numSpotShadows=M,T.numSpotMaps=E,T.numLightProbes=S,i.version=b6++)}function l(c,h){let d=0,f=0,u=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let b=c[p];if(b.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(b.isSpotLight){let M=i.spot[u];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(b.isRectAreaLight){let M=i.rectArea[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function xp(n){let t=new w6(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function T6(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xp(n),t.set(s,[a])):r>=o.length?(a=new xp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var E6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A6=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function C6(n,t,e){let i=new hs,s=new Ft,r=new Ft,o=new Fe,a=new K0({depthPacking:Nf}),l=new Z0,c={},h=e.maxTextureSize,d={[Hi]:yn,[yn]:Hi,[En]:En},f=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:E6,fragmentShader:A6}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new le;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new he(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let p=this.type;this.render=function(w,S,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let y=n.getRenderTarget(),_=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Xi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=p!==Si&&this.type===Si,P=p===Si&&this.type!==Si;for(let L=0,D=w.length;L<D;L++){let F=w[L],N=F.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let z=N.getFrameExtents();if(s.multiply(z),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,N.mapSize.y=r.y)),N.map===null||C===!0||P===!0){let W=this.type!==Si?{minFilter:Tn,magFilter:Tn}:{};N.map!==null&&N.map.dispose(),N.map=new en(s.x,s.y,W),N.map.texture.name=F.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let V=N.getViewportCount();for(let W=0;W<V;W++){let j=N.getViewport(W);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),R.viewport(o),N.updateMatrices(F,W),i=N.getFrustum(),M(S,T,N.camera,F,this.type)}N.isPointLightShadow!==!0&&this.type===Si&&v(N,T),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,_,A)};function v(w,S){let T=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new en(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(S,null,T,f,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(S,null,T,u,x,null)}function b(w,S,T,y){let _=null,A=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)_=A;else if(_=T.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let R=_.uuid,C=S.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let L=P[C];L===void 0&&(L=_.clone(),P[C]=L,S.addEventListener("dispose",E)),_=L}if(_.visible=S.visible,_.wireframe=S.wireframe,y===Si?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:d[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let R=n.properties.get(_);R.light=T}return _}function M(w,S,T,y,_){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Si)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let C=t.update(w),P=w.material;if(Array.isArray(P)){let L=C.groups;for(let D=0,F=L.length;D<F;D++){let N=L[D],z=P[N.materialIndex];if(z&&z.visible){let V=b(w,z,y,_);w.onBeforeShadow(n,w,S,T,C,V,N),n.renderBufferDirect(T,null,C,V,w,N),w.onAfterShadow(n,w,S,T,C,V,N)}}}else if(P.visible){let L=b(w,P,y,_);w.onBeforeShadow(n,w,S,T,C,L,null),n.renderBufferDirect(T,null,C,L,w,null),w.onAfterShadow(n,w,S,T,C,L,null)}}let R=w.children;for(let C=0,P=R.length;C<P;C++)M(R[C],S,T,y,_)}function E(w){w.target.removeEventListener("dispose",E);for(let T in c){let y=c[T],_=w.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}var R6={[oc]:ac,[cc]:uc,[lc]:dc,[Vs]:hc,[ac]:oc,[uc]:cc,[dc]:lc,[hc]:Vs};function P6(n,t){function e(){let H=!1,lt=new Fe,dt=null,xt=new Fe(0,0,0,0);return{setMask:function(ot){dt!==ot&&!H&&(n.colorMask(ot,ot,ot,ot),dt=ot)},setLocked:function(ot){H=ot},setClear:function(ot,nt,Ct,$t,Ht){Ht===!0&&(ot*=$t,nt*=$t,Ct*=$t),lt.set(ot,nt,Ct,$t),xt.equals(lt)===!1&&(n.clearColor(ot,nt,Ct,$t),xt.copy(lt))},reset:function(){H=!1,dt=null,xt.set(-1,0,0,0)}}}function i(){let H=!1,lt=!1,dt=null,xt=null,ot=null;return{setReversed:function(nt){if(lt!==nt){let Ct=t.get("EXT_clip_control");nt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),lt=nt;let $t=ot;ot=null,this.setClear($t)}},getReversed:function(){return lt},setTest:function(nt){nt?tt(n.DEPTH_TEST):yt(n.DEPTH_TEST)},setMask:function(nt){dt!==nt&&!H&&(n.depthMask(nt),dt=nt)},setFunc:function(nt){if(lt&&(nt=R6[nt]),xt!==nt){switch(nt){case oc:n.depthFunc(n.NEVER);break;case ac:n.depthFunc(n.ALWAYS);break;case cc:n.depthFunc(n.LESS);break;case Vs:n.depthFunc(n.LEQUAL);break;case lc:n.depthFunc(n.EQUAL);break;case hc:n.depthFunc(n.GEQUAL);break;case uc:n.depthFunc(n.GREATER);break;case dc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=nt}},setLocked:function(nt){H=nt},setClear:function(nt){ot!==nt&&(lt&&(nt=1-nt),n.clearDepth(nt),ot=nt)},reset:function(){H=!1,dt=null,xt=null,ot=null,lt=!1}}}function s(){let H=!1,lt=null,dt=null,xt=null,ot=null,nt=null,Ct=null,$t=null,Ht=null;return{setTest:function(Bt){H||(Bt?tt(n.STENCIL_TEST):yt(n.STENCIL_TEST))},setMask:function(Bt){lt!==Bt&&!H&&(n.stencilMask(Bt),lt=Bt)},setFunc:function(Bt,ie,Me){(dt!==Bt||xt!==ie||ot!==Me)&&(n.stencilFunc(Bt,ie,Me),dt=Bt,xt=ie,ot=Me)},setOp:function(Bt,ie,Me){(nt!==Bt||Ct!==ie||$t!==Me)&&(n.stencilOp(Bt,ie,Me),nt=Bt,Ct=ie,$t=Me)},setLocked:function(Bt){H=Bt},setClear:function(Bt){Ht!==Bt&&(n.clearStencil(Bt),Ht=Bt)},reset:function(){H=!1,lt=null,dt=null,xt=null,ot=null,nt=null,Ct=null,$t=null,Ht=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,u=[],m=null,x=!1,g=null,p=null,v=null,b=null,M=null,E=null,w=null,S=new ut(0,0,0),T=0,y=!1,_=null,A=null,R=null,C=null,P=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,F=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),D=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),D=F>=2);let z=null,V={},W=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),it=new Fe().fromArray(W),pt=new Fe().fromArray(j);function rt(H,lt,dt,xt){let ot=new Uint8Array(4),nt=n.createTexture();n.bindTexture(H,nt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<dt;Ct++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(lt+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return nt}let $={};$[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(Vs),Lt(!1),Ut(Hh),tt(n.CULL_FACE),_t(Xi);function tt(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function yt(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function St(H,lt){return d[H]!==lt?(n.bindFramebuffer(H,lt),d[H]=lt,H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=lt),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function Rt(H,lt){let dt=u,xt=!1;if(H){dt=f.get(lt),dt===void 0&&(dt=[],f.set(lt,dt));let ot=H.textures;if(dt.length!==ot.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,Ct=ot.length;nt<Ct;nt++)dt[nt]=n.COLOR_ATTACHMENT0+nt;dt.length=ot.length,xt=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,xt=!0);xt&&n.drawBuffers(dt)}function J(H){return m!==H?(n.useProgram(H),m=H,!0):!1}let ft={[cs]:n.FUNC_ADD,[af]:n.FUNC_SUBTRACT,[cf]:n.FUNC_REVERSE_SUBTRACT};ft[lf]=n.MIN,ft[hf]=n.MAX;let O={[uf]:n.ZERO,[df]:n.ONE,[ff]:n.SRC_COLOR,[A0]:n.SRC_ALPHA,[vf]:n.SRC_ALPHA_SATURATE,[xf]:n.DST_COLOR,[mf]:n.DST_ALPHA,[pf]:n.ONE_MINUS_SRC_COLOR,[C0]:n.ONE_MINUS_SRC_ALPHA,[yf]:n.ONE_MINUS_DST_COLOR,[gf]:n.ONE_MINUS_DST_ALPHA,[_f]:n.CONSTANT_COLOR,[Mf]:n.ONE_MINUS_CONSTANT_COLOR,[bf]:n.CONSTANT_ALPHA,[Sf]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(H,lt,dt,xt,ot,nt,Ct,$t,Ht,Bt){if(H===Xi){x===!0&&(yt(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),H!==of){if(H!==g||Bt!==y){if((p!==cs||M!==cs)&&(n.blendEquation(n.FUNC_ADD),p=cs,M=cs),Bt)switch(H){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case An:n.blendFunc(n.ONE,n.ONE);break;case Wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case An:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}v=null,b=null,E=null,w=null,S.set(0,0,0),T=0,g=H,y=Bt}return}ot=ot||lt,nt=nt||dt,Ct=Ct||xt,(lt!==p||ot!==M)&&(n.blendEquationSeparate(ft[lt],ft[ot]),p=lt,M=ot),(dt!==v||xt!==b||nt!==E||Ct!==w)&&(n.blendFuncSeparate(O[dt],O[xt],O[nt],O[Ct]),v=dt,b=xt,E=nt,w=Ct),($t.equals(S)===!1||Ht!==T)&&(n.blendColor($t.r,$t.g,$t.b,Ht),S.copy($t),T=Ht),g=H,y=!1}function At(H,lt){H.side===En?yt(n.CULL_FACE):tt(n.CULL_FACE);let dt=H.side===yn;lt&&(dt=!dt),Lt(dt),H.blending===zs&&H.transparent===!1?_t(Xi):_t(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let xt=H.stencilWrite;a.setTest(xt),xt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),gt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(H){_!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),_=H)}function Ut(H){H!==nf?(tt(n.CULL_FACE),H!==A&&(H===Hh?n.cullFace(n.BACK):H===sf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):yt(n.CULL_FACE),A=H}function Pt(H){H!==R&&(D&&n.lineWidth(H),R=H)}function gt(H,lt,dt){H?(tt(n.POLYGON_OFFSET_FILL),(C!==lt||P!==dt)&&(n.polygonOffset(lt,dt),C=lt,P=dt)):yt(n.POLYGON_OFFSET_FILL)}function Yt(H){H?tt(n.SCISSOR_TEST):yt(n.SCISSOR_TEST)}function de(H){H===void 0&&(H=n.TEXTURE0+L-1),z!==H&&(n.activeTexture(H),z=H)}function fe(H,lt,dt){dt===void 0&&(z===null?dt=n.TEXTURE0+L-1:dt=z);let xt=V[dt];xt===void 0&&(xt={type:void 0,texture:void 0},V[dt]=xt),(xt.type!==H||xt.texture!==lt)&&(z!==dt&&(n.activeTexture(dt),z=dt),n.bindTexture(H,lt||$[H]),xt.type=H,xt.texture=lt)}function B(){let H=V[z];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Wt(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Kt(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Tt(H){it.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),it.copy(H))}function Qt(H){pt.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),pt.copy(H))}function Xt(H,lt){let dt=c.get(lt);dt===void 0&&(dt=new WeakMap,c.set(lt,dt));let xt=dt.get(H);xt===void 0&&(xt=n.getUniformBlockIndex(lt,H.name),dt.set(H,xt))}function Y(H,lt){let xt=c.get(lt).get(H);l.get(lt)!==xt&&(n.uniformBlockBinding(lt,xt,H.__bindingPointIndex),l.set(lt,xt))}function bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,V={},d={},f=new WeakMap,u=[],m=null,x=!1,g=null,p=null,v=null,b=null,M=null,E=null,w=null,S=new ut(0,0,0),T=0,y=!1,_=null,A=null,R=null,C=null,P=null,it.set(0,0,n.canvas.width,n.canvas.height),pt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:yt,bindFramebuffer:St,drawBuffers:Rt,useProgram:J,setBlending:_t,setMaterial:At,setFlipSided:Lt,setCullFace:Ut,setLineWidth:Pt,setPolygonOffset:gt,setScissorTest:Yt,activeTexture:de,bindTexture:fe,unbindTexture:B,compressedTexImage2D:I,compressedTexImage3D:Q,texImage2D:Kt,texImage3D:mt,updateUBOMapping:Xt,uniformBlockBinding:Y,texStorage2D:wt,texStorage3D:Vt,texSubImage2D:et,texSubImage3D:ct,compressedTexSubImage2D:st,compressedTexSubImage3D:Wt,scissor:Tt,viewport:Qt,reset:bt}}function I6(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,I){return u?new OffscreenCanvas(B,I):Ho("canvas")}function x(B,I,Q){let et=1,ct=fe(B);if((ct.width>Q||ct.height>Q)&&(et=Q/Math.max(ct.width,ct.height)),et<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let st=Math.floor(et*ct.width),Wt=Math.floor(et*ct.height);d===void 0&&(d=m(st,Wt));let wt=I?m(st,Wt):d;return wt.width=st,wt.height=Wt,wt.getContext("2d").drawImage(B,0,0,st,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+st+"x"+Wt+")."),wt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),B;return B}function g(B){return B.generateMipmaps}function p(B){n.generateMipmap(B)}function v(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(B,I,Q,et,ct=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let st=I;if(I===n.RED&&(Q===n.FLOAT&&(st=n.R32F),Q===n.HALF_FLOAT&&(st=n.R16F),Q===n.UNSIGNED_BYTE&&(st=n.R8)),I===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(st=n.R8UI),Q===n.UNSIGNED_SHORT&&(st=n.R16UI),Q===n.UNSIGNED_INT&&(st=n.R32UI),Q===n.BYTE&&(st=n.R8I),Q===n.SHORT&&(st=n.R16I),Q===n.INT&&(st=n.R32I)),I===n.RG&&(Q===n.FLOAT&&(st=n.RG32F),Q===n.HALF_FLOAT&&(st=n.RG16F),Q===n.UNSIGNED_BYTE&&(st=n.RG8)),I===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(st=n.RG8UI),Q===n.UNSIGNED_SHORT&&(st=n.RG16UI),Q===n.UNSIGNED_INT&&(st=n.RG32UI),Q===n.BYTE&&(st=n.RG8I),Q===n.SHORT&&(st=n.RG16I),Q===n.INT&&(st=n.RG32I)),I===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(st=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(st=n.RGB16UI),Q===n.UNSIGNED_INT&&(st=n.RGB32UI),Q===n.BYTE&&(st=n.RGB8I),Q===n.SHORT&&(st=n.RGB16I),Q===n.INT&&(st=n.RGB32I)),I===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),Q===n.UNSIGNED_INT&&(st=n.RGBA32UI),Q===n.BYTE&&(st=n.RGBA8I),Q===n.SHORT&&(st=n.RGBA16I),Q===n.INT&&(st=n.RGBA32I)),I===n.RGB&&(Q===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(st=n.R11F_G11F_B10F)),I===n.RGBA){let Wt=ct?zo:_e.getTransfer(et);Q===n.FLOAT&&(st=n.RGBA32F),Q===n.HALF_FLOAT&&(st=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(st=Wt===Ee?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function M(B,I){let Q;return B?I===null||I===Ti||I===eo?Q=n.DEPTH24_STENCIL8:I===mi?Q=n.DEPTH32F_STENCIL8:I===Qr&&(Q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Ti||I===eo?Q=n.DEPTH_COMPONENT24:I===mi?Q=n.DEPTH_COMPONENT32F:I===Qr&&(Q=n.DEPTH_COMPONENT16),Q}function E(B,I){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==Tn&&B.minFilter!==On?Math.log2(Math.max(I.width,I.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?I.mipmaps.length:1}function w(B){let I=B.target;I.removeEventListener("dispose",w),T(I),I.isVideoTexture&&h.delete(I)}function S(B){let I=B.target;I.removeEventListener("dispose",S),_(I)}function T(B){let I=i.get(B);if(I.__webglInit===void 0)return;let Q=B.source,et=f.get(Q);if(et){let ct=et[I.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&y(B),Object.keys(et).length===0&&f.delete(Q)}i.remove(B)}function y(B){let I=i.get(B);n.deleteTexture(I.__webglTexture);let Q=B.source,et=f.get(Q);delete et[I.__cacheKey],o.memory.textures--}function _(B){let I=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(I.__webglFramebuffer[et]))for(let ct=0;ct<I.__webglFramebuffer[et].length;ct++)n.deleteFramebuffer(I.__webglFramebuffer[et][ct]);else n.deleteFramebuffer(I.__webglFramebuffer[et]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[et])}else{if(Array.isArray(I.__webglFramebuffer))for(let et=0;et<I.__webglFramebuffer.length;et++)n.deleteFramebuffer(I.__webglFramebuffer[et]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let et=0;et<I.__webglColorRenderbuffer.length;et++)I.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[et]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let Q=B.textures;for(let et=0,ct=Q.length;et<ct;et++){let st=i.get(Q[et]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(Q[et])}i.remove(B)}let A=0;function R(){A=0}function C(){let B=A;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),A+=1,B}function P(B){let I=[];return I.push(B.wrapS),I.push(B.wrapT),I.push(B.wrapR||0),I.push(B.magFilter),I.push(B.minFilter),I.push(B.anisotropy),I.push(B.internalFormat),I.push(B.format),I.push(B.type),I.push(B.generateMipmaps),I.push(B.premultiplyAlpha),I.push(B.flipY),I.push(B.unpackAlignment),I.push(B.colorSpace),I.join()}function L(B,I){let Q=i.get(B);if(B.isVideoTexture&&Yt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Q.__version!==B.version){let et=B.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(Q,B,I);return}}else B.isExternalTexture&&(Q.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+I)}function D(B,I){let Q=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Q.__version!==B.version){$(Q,B,I);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+I)}function F(B,I){let Q=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Q.__version!==B.version){$(Q,B,I);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+I)}function N(B,I){let Q=i.get(B);if(B.version>0&&Q.__version!==B.version){tt(Q,B,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+I)}let z={[R0]:n.REPEAT,[as]:n.CLAMP_TO_EDGE,[P0]:n.MIRRORED_REPEAT},V={[Tn]:n.NEAREST,[Df]:n.NEAREST_MIPMAP_NEAREST,[fa]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[gc]:n.LINEAR_MIPMAP_NEAREST,[wi]:n.LINEAR_MIPMAP_LINEAR},W={[kf]:n.NEVER,[Gf]:n.ALWAYS,[Of]:n.LESS,[tu]:n.LEQUAL,[Bf]:n.EQUAL,[Hf]:n.GEQUAL,[zf]:n.GREATER,[Vf]:n.NOTEQUAL};function j(B,I){if(I.type===mi&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===On||I.magFilter===gc||I.magFilter===fa||I.magFilter===wi||I.minFilter===On||I.minFilter===gc||I.minFilter===fa||I.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,z[I.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,z[I.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,z[I.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,V[I.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,V[I.minFilter]),I.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,W[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Tn||I.minFilter!==fa&&I.minFilter!==wi||I.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function it(B,I){let Q=!1;B.__webglInit===void 0&&(B.__webglInit=!0,I.addEventListener("dispose",w));let et=I.source,ct=f.get(et);ct===void 0&&(ct={},f.set(et,ct));let st=P(I);if(st!==B.__cacheKey){ct[st]===void 0&&(ct[st]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ct[st].usedTimes++;let Wt=ct[B.__cacheKey];Wt!==void 0&&(ct[B.__cacheKey].usedTimes--,Wt.usedTimes===0&&y(I)),B.__cacheKey=st,B.__webglTexture=ct[st].texture}return Q}function pt(B,I,Q){return Math.floor(Math.floor(B/Q)/I)}function rt(B,I,Q,et){let st=B.updateRanges;if(st.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,Q,et,I.data);else{st.sort((mt,Tt)=>mt.start-Tt.start);let Wt=0;for(let mt=1;mt<st.length;mt++){let Tt=st[Wt],Qt=st[mt],Xt=Tt.start+Tt.count,Y=pt(Qt.start,I.width,4),bt=pt(Tt.start,I.width,4);Qt.start<=Xt+1&&Y===bt&&pt(Qt.start+Qt.count-1,I.width,4)===Y?Tt.count=Math.max(Tt.count,Qt.start+Qt.count-Tt.start):(++Wt,st[Wt]=Qt)}st.length=Wt+1;let wt=n.getParameter(n.UNPACK_ROW_LENGTH),Vt=n.getParameter(n.UNPACK_SKIP_PIXELS),Kt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let mt=0,Tt=st.length;mt<Tt;mt++){let Qt=st[mt],Xt=Math.floor(Qt.start/4),Y=Math.ceil(Qt.count/4),bt=Xt%I.width,H=Math.floor(Xt/I.width),lt=Y,dt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),e.texSubImage2D(n.TEXTURE_2D,0,bt,H,lt,dt,Q,et,I.data)}B.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,wt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Kt)}}function $(B,I,Q){let et=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(et=n.TEXTURE_3D);let ct=it(B,I),st=I.source;e.bindTexture(et,B.__webglTexture,n.TEXTURE0+Q);let Wt=i.get(st);if(st.version!==Wt.__version||ct===!0){e.activeTexture(n.TEXTURE0+Q);let wt=_e.getPrimaries(_e.workingColorSpace),Vt=I.colorSpace===Yi?null:_e.getPrimaries(I.colorSpace),Kt=I.colorSpace===Yi||wt===Vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let mt=x(I.image,!1,s.maxTextureSize);mt=de(I,mt);let Tt=r.convert(I.format,I.colorSpace),Qt=r.convert(I.type),Xt=b(I.internalFormat,Tt,Qt,I.colorSpace,I.isVideoTexture);j(et,I);let Y,bt=I.mipmaps,H=I.isVideoTexture!==!0,lt=Wt.__version===void 0||ct===!0,dt=st.dataReady,xt=E(I,mt);if(I.isDepthTexture)Xt=M(I.format===no,I.type),lt&&(H?e.texStorage2D(n.TEXTURE_2D,1,Xt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Xt,mt.width,mt.height,0,Tt,Qt,null));else if(I.isDataTexture)if(bt.length>0){H&&lt&&e.texStorage2D(n.TEXTURE_2D,xt,Xt,bt[0].width,bt[0].height);for(let ot=0,nt=bt.length;ot<nt;ot++)Y=bt[ot],H?dt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,Y.width,Y.height,Tt,Qt,Y.data):e.texImage2D(n.TEXTURE_2D,ot,Xt,Y.width,Y.height,0,Tt,Qt,Y.data);I.generateMipmaps=!1}else H?(lt&&e.texStorage2D(n.TEXTURE_2D,xt,Xt,mt.width,mt.height),dt&&rt(I,mt,Tt,Qt)):e.texImage2D(n.TEXTURE_2D,0,Xt,mt.width,mt.height,0,Tt,Qt,mt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){H&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Xt,bt[0].width,bt[0].height,mt.depth);for(let ot=0,nt=bt.length;ot<nt;ot++)if(Y=bt[ot],I.format!==Qn)if(Tt!==null)if(H){if(dt)if(I.layerUpdates.size>0){let Ct=lu(Y.width,Y.height,I.format,I.type);for(let $t of I.layerUpdates){let Ht=Y.data.subarray($t*Ct/Y.data.BYTES_PER_ELEMENT,($t+1)*Ct/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,$t,Y.width,Y.height,1,Tt,Ht)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,Y.width,Y.height,mt.depth,Tt,Y.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,Xt,Y.width,Y.height,mt.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,Y.width,Y.height,mt.depth,Tt,Qt,Y.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,Xt,Y.width,Y.height,mt.depth,0,Tt,Qt,Y.data)}else{H&&lt&&e.texStorage2D(n.TEXTURE_2D,xt,Xt,bt[0].width,bt[0].height);for(let ot=0,nt=bt.length;ot<nt;ot++)Y=bt[ot],I.format!==Qn?Tt!==null?H?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,Y.width,Y.height,Tt,Y.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,Xt,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?dt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,Y.width,Y.height,Tt,Qt,Y.data):e.texImage2D(n.TEXTURE_2D,ot,Xt,Y.width,Y.height,0,Tt,Qt,Y.data)}else if(I.isDataArrayTexture)if(H){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Xt,mt.width,mt.height,mt.depth),dt)if(I.layerUpdates.size>0){let ot=lu(mt.width,mt.height,I.format,I.type);for(let nt of I.layerUpdates){let Ct=mt.data.subarray(nt*ot/mt.data.BYTES_PER_ELEMENT,(nt+1)*ot/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,mt.width,mt.height,1,Tt,Qt,Ct)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Tt,Qt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Xt,mt.width,mt.height,mt.depth,0,Tt,Qt,mt.data);else if(I.isData3DTexture)H?(lt&&e.texStorage3D(n.TEXTURE_3D,xt,Xt,mt.width,mt.height,mt.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Tt,Qt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Xt,mt.width,mt.height,mt.depth,0,Tt,Qt,mt.data);else if(I.isFramebufferTexture){if(lt)if(H)e.texStorage2D(n.TEXTURE_2D,xt,Xt,mt.width,mt.height);else{let ot=mt.width,nt=mt.height;for(let Ct=0;Ct<xt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Xt,ot,nt,0,Tt,Qt,null),ot>>=1,nt>>=1}}else if(bt.length>0){if(H&&lt){let ot=fe(bt[0]);e.texStorage2D(n.TEXTURE_2D,xt,Xt,ot.width,ot.height)}for(let ot=0,nt=bt.length;ot<nt;ot++)Y=bt[ot],H?dt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,Tt,Qt,Y):e.texImage2D(n.TEXTURE_2D,ot,Xt,Tt,Qt,Y);I.generateMipmaps=!1}else if(H){if(lt){let ot=fe(mt);e.texStorage2D(n.TEXTURE_2D,xt,Xt,ot.width,ot.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Qt,mt)}else e.texImage2D(n.TEXTURE_2D,0,Xt,Tt,Qt,mt);g(I)&&p(et),Wt.__version=st.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function tt(B,I,Q){if(I.image.length!==6)return;let et=it(B,I),ct=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+Q);let st=i.get(ct);if(ct.version!==st.__version||et===!0){e.activeTexture(n.TEXTURE0+Q);let Wt=_e.getPrimaries(_e.workingColorSpace),wt=I.colorSpace===Yi?null:_e.getPrimaries(I.colorSpace),Vt=I.colorSpace===Yi||Wt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let Kt=I.isCompressedTexture||I.image[0].isCompressedTexture,mt=I.image[0]&&I.image[0].isDataTexture,Tt=[];for(let nt=0;nt<6;nt++)!Kt&&!mt?Tt[nt]=x(I.image[nt],!0,s.maxCubemapSize):Tt[nt]=mt?I.image[nt].image:I.image[nt],Tt[nt]=de(I,Tt[nt]);let Qt=Tt[0],Xt=r.convert(I.format,I.colorSpace),Y=r.convert(I.type),bt=b(I.internalFormat,Xt,Y,I.colorSpace),H=I.isVideoTexture!==!0,lt=st.__version===void 0||et===!0,dt=ct.dataReady,xt=E(I,Qt);j(n.TEXTURE_CUBE_MAP,I);let ot;if(Kt){H&&lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,bt,Qt.width,Qt.height);for(let nt=0;nt<6;nt++){ot=Tt[nt].mipmaps;for(let Ct=0;Ct<ot.length;Ct++){let $t=ot[Ct];I.format!==Qn?Xt!==null?H?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,0,0,$t.width,$t.height,Xt,$t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,bt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,0,0,$t.width,$t.height,Xt,Y,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,bt,$t.width,$t.height,0,Xt,Y,$t.data)}}}else{if(ot=I.mipmaps,H&&lt){ot.length>0&&xt++;let nt=fe(Tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,bt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(mt){H?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Tt[nt].width,Tt[nt].height,Xt,Y,Tt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,bt,Tt[nt].width,Tt[nt].height,0,Xt,Y,Tt[nt].data);for(let Ct=0;Ct<ot.length;Ct++){let Ht=ot[Ct].image[nt].image;H?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,0,0,Ht.width,Ht.height,Xt,Y,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,bt,Ht.width,Ht.height,0,Xt,Y,Ht.data)}}else{H?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Xt,Y,Tt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,bt,Xt,Y,Tt[nt]);for(let Ct=0;Ct<ot.length;Ct++){let $t=ot[Ct];H?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,0,0,Xt,Y,$t.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,bt,Xt,Y,$t.image[nt])}}}g(I)&&p(n.TEXTURE_CUBE_MAP),st.__version=ct.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function yt(B,I,Q,et,ct,st){let Wt=r.convert(Q.format,Q.colorSpace),wt=r.convert(Q.type),Vt=b(Q.internalFormat,Wt,wt,Q.colorSpace),Kt=i.get(I),mt=i.get(Q);if(mt.__renderTarget=I,!Kt.__hasExternalTextures){let Tt=Math.max(1,I.width>>st),Qt=Math.max(1,I.height>>st);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,st,Vt,Tt,Qt,I.depth,0,Wt,wt,null):e.texImage2D(ct,st,Vt,Tt,Qt,0,Wt,wt,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),gt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,ct,mt.__webglTexture,0,Pt(I)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,ct,mt.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function St(B,I,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,B),I.depthBuffer){let et=I.depthTexture,ct=et&&et.isDepthTexture?et.type:null,st=M(I.stencilBuffer,ct),Wt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=Pt(I);gt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt,st,I.width,I.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,st,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,st,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Wt,n.RENDERBUFFER,B)}else{let et=I.textures;for(let ct=0;ct<et.length;ct++){let st=et[ct],Wt=r.convert(st.format,st.colorSpace),wt=r.convert(st.type),Vt=b(st.internalFormat,Wt,wt,st.colorSpace),Kt=Pt(I);Q&&gt(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,Vt,I.width,I.height):gt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt,Vt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Vt,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(B,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=i.get(I.depthTexture);et.__renderTarget=I,(!et.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),L(I.depthTexture,0);let ct=et.__webglTexture,st=Pt(I);if(I.depthTexture.format===Gr)gt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0);else if(I.depthTexture.format===no)gt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function J(B){let I=i.get(B),Q=B.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==B.depthTexture){let et=B.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),et){let ct=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,et.removeEventListener("dispose",ct)};et.addEventListener("dispose",ct),I.__depthDisposeCallback=ct}I.__boundDepthTexture=et}if(B.depthTexture&&!I.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");let et=B.texture.mipmaps;et&&et.length>0?Rt(I.__webglFramebuffer[0],B):Rt(I.__webglFramebuffer,B)}else if(Q){I.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[et]),I.__webglDepthbuffer[et]===void 0)I.__webglDepthbuffer[et]=n.createRenderbuffer(),St(I.__webglDepthbuffer[et],B,!1);else{let ct=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=I.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,st)}}else{let et=B.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),St(I.__webglDepthbuffer,B,!1);else{let ct=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,st)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(B,I,Q){let et=i.get(B);I!==void 0&&yt(et.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&J(B)}function O(B){let I=B.texture,Q=i.get(B),et=i.get(I);B.addEventListener("dispose",S);let ct=B.textures,st=B.isWebGLCubeRenderTarget===!0,Wt=ct.length>1;if(Wt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=I.version,o.memory.textures++),st){Q.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(I.mipmaps&&I.mipmaps.length>0){Q.__webglFramebuffer[wt]=[];for(let Vt=0;Vt<I.mipmaps.length;Vt++)Q.__webglFramebuffer[wt][Vt]=n.createFramebuffer()}else Q.__webglFramebuffer[wt]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){Q.__webglFramebuffer=[];for(let wt=0;wt<I.mipmaps.length;wt++)Q.__webglFramebuffer[wt]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Wt)for(let wt=0,Vt=ct.length;wt<Vt;wt++){let Kt=i.get(ct[wt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&gt(B)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let wt=0;wt<ct.length;wt++){let Vt=ct[wt];Q.__webglColorRenderbuffer[wt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[wt]);let Kt=r.convert(Vt.format,Vt.colorSpace),mt=r.convert(Vt.type),Tt=b(Vt.internalFormat,Kt,mt,Vt.colorSpace,B.isXRRenderTarget===!0),Qt=Pt(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,Tt,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,Q.__webglColorRenderbuffer[wt])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),St(Q.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),j(n.TEXTURE_CUBE_MAP,I);for(let wt=0;wt<6;wt++)if(I.mipmaps&&I.mipmaps.length>0)for(let Vt=0;Vt<I.mipmaps.length;Vt++)yt(Q.__webglFramebuffer[wt][Vt],B,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Vt);else yt(Q.__webglFramebuffer[wt],B,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);g(I)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let wt=0,Vt=ct.length;wt<Vt;wt++){let Kt=ct[wt],mt=i.get(Kt),Tt=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Tt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,mt.__webglTexture),j(Tt,Kt),yt(Q.__webglFramebuffer,B,Kt,n.COLOR_ATTACHMENT0+wt,Tt,0),g(Kt)&&p(Tt)}e.unbindTexture()}else{let wt=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(wt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,et.__webglTexture),j(wt,I),I.mipmaps&&I.mipmaps.length>0)for(let Vt=0;Vt<I.mipmaps.length;Vt++)yt(Q.__webglFramebuffer[Vt],B,I,n.COLOR_ATTACHMENT0,wt,Vt);else yt(Q.__webglFramebuffer,B,I,n.COLOR_ATTACHMENT0,wt,0);g(I)&&p(wt),e.unbindTexture()}B.depthBuffer&&J(B)}function _t(B){let I=B.textures;for(let Q=0,et=I.length;Q<et;Q++){let ct=I[Q];if(g(ct)){let st=v(B),Wt=i.get(ct).__webglTexture;e.bindTexture(st,Wt),p(st),e.unbindTexture()}}}let At=[],Lt=[];function Ut(B){if(B.samples>0){if(gt(B)===!1){let I=B.textures,Q=B.width,et=B.height,ct=n.COLOR_BUFFER_BIT,st=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Wt=i.get(B),wt=I.length>1;if(wt)for(let Kt=0;Kt<I.length;Kt++)e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer);let Vt=B.texture.mipmaps;Vt&&Vt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Kt=0;Kt<I.length;Kt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),wt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[Kt]);let mt=i.get(I[Kt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,Q,et,0,0,Q,et,ct,n.NEAREST),l===!0&&(At.length=0,Lt.length=0,At.push(n.COLOR_ATTACHMENT0+Kt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(At.push(st),Lt.push(st),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Lt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),wt)for(let Kt=0;Kt<I.length;Kt++){e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[Kt]);let mt=i.get(I[Kt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let I=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Pt(B){return Math.min(s.maxSamples,B.samples)}function gt(B){let I=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Yt(B){let I=o.render.frame;h.get(B)!==I&&(h.set(B,I),B.update())}function de(B,I){let Q=B.colorSpace,et=B.format,ct=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Q!==Hs&&Q!==Yi&&(_e.getTransfer(Q)===Ee?(et!==Qn||ct!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),I}function fe(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=L,this.setTexture2DArray=D,this.setTexture3D=F,this.setTextureCube=N,this.rebindTextures=ft,this.setupRenderTarget=O,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=gt}function L6(n,t){function e(i,s=Yi){let r,o=_e.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yh)return n.BYTE;if(i===Kh)return n.SHORT;if(i===Qr)return n.UNSIGNED_SHORT;if(i===xc)return n.INT;if(i===Ti)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===to)return n.HALF_FLOAT;if(i===Jh)return n.ALPHA;if(i===$h)return n.RGB;if(i===Qn)return n.RGBA;if(i===Gr)return n.DEPTH_COMPONENT;if(i===no)return n.DEPTH_STENCIL;if(i===io)return n.RED;if(i===_c)return n.RED_INTEGER;if(i===Qh)return n.RG;if(i===Mc)return n.RG_INTEGER;if(i===bc)return n.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===xa)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sc||i===wc||i===Tc||i===Ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Cc||i===Rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ac||i===Cc)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pc||i===Ic||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===kc||i===Oc||i===Bc||i===zc||i===Vc||i===Hc||i===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ic)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wc||i===Xc||i===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wc)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yc||i===Kc||i===Zc||i===jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===eo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var D6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U6=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new $o(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ue({vertexShader:D6,fragmentShader:U6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new $n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends Mi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,m=null,x=typeof XRWebGLBinding<"u",g=new bu,p={},v=e.getContextAttributes(),b=null,M=null,E=[],w=[],S=new Ft,T=null,y=new tn;y.viewport=new Fe;let _=new tn;_.viewport=new Fe;let A=[y,_],R=new rc,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let tt=E[$];return tt===void 0&&(tt=new Kr,E[$]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function($){let tt=E[$];return tt===void 0&&(tt=new Kr,E[$]=tt),tt.getGripSpace()},this.getHand=function($){let tt=E[$];return tt===void 0&&(tt=new Kr,E[$]=tt),tt.getHandSpace()};function L($){let tt=w.indexOf($.inputSource);if(tt===-1)return;let yt=E[tt];yt!==void 0&&(yt.update($.inputSource,$.frame,c||o),yt.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",F);for(let $=0;$<E.length;$++){let tt=w[$];tt!==null&&(w[$]=null,E[$].disconnect(tt))}C=null,P=null,g.reset();for(let $ in p)delete p[$];t.setRenderTarget(b),u=null,f=null,d=null,s=null,M=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,St=null,Rt=null;v.depth&&(Rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?no:Gr,St=v.stencil?eo:Ti);let J={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(J),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new en(f.textureWidth,f.textureHeight,{format:Qn,type:pi,depthTexture:new Ys(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new en(u.framebufferWidth,u.framebufferHeight,{format:Qn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F($){for(let tt=0;tt<$.removed.length;tt++){let yt=$.removed[tt],St=w.indexOf(yt);St>=0&&(w[St]=null,E[St].disconnect(yt))}for(let tt=0;tt<$.added.length;tt++){let yt=$.added[tt],St=w.indexOf(yt);if(St===-1){for(let J=0;J<E.length;J++)if(J>=w.length){w.push(yt),St=J;break}else if(w[J]===null){w[J]=yt,St=J;break}if(St===-1)break}let Rt=E[St];Rt&&Rt.connect(yt)}}let N=new k,z=new k;function V($,tt,yt){N.setFromMatrixPosition(tt.matrixWorld),z.setFromMatrixPosition(yt.matrixWorld);let St=N.distanceTo(z),Rt=tt.projectionMatrix.elements,J=yt.projectionMatrix.elements,ft=Rt[14]/(Rt[10]-1),O=Rt[14]/(Rt[10]+1),_t=(Rt[9]+1)/Rt[5],At=(Rt[9]-1)/Rt[5],Lt=(Rt[8]-1)/Rt[0],Ut=(J[8]+1)/J[0],Pt=ft*Lt,gt=ft*Ut,Yt=St/(-Lt+Ut),de=Yt*-Lt;if(tt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(de),$.translateZ(Yt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Rt[10]===-1)$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let fe=ft+Yt,B=O+Yt,I=Pt-de,Q=gt+(St-de),et=_t*O/B*fe,ct=At*O/B*fe;$.projectionMatrix.makePerspective(I,Q,et,ct,fe,B),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function W($,tt){tt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(tt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let tt=$.near,yt=$.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),R.near=_.near=y.near=tt,R.far=_.far=y.far=yt,(C!==R.near||P!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,P=R.far),R.layers.mask=$.layers.mask|6,y.layers.mask=R.layers.mask&3,_.layers.mask=R.layers.mask&5;let St=$.parent,Rt=R.cameras;W(R,St);for(let J=0;J<Rt.length;J++)W(Rt[J],St);Rt.length===2?V(R,y,_):R.projectionMatrix.copy(y.projectionMatrix),j($,R,St)};function j($,tt,yt){yt===null?$.matrix.copy(tt.matrixWorld):($.matrix.copy(yt.matrixWorld),$.matrix.invert(),$.matrix.multiply(tt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Wr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function($){return p[$]};let it=null;function pt($,tt){if(h=tt.getViewerPose(c||o),m=tt,h!==null){let yt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let St=!1;yt.length!==R.cameras.length&&(R.cameras.length=0,St=!0);for(let O=0;O<yt.length;O++){let _t=yt[O],At=null;if(u!==null)At=u.getViewport(_t);else{let Ut=d.getViewSubImage(f,_t);At=Ut.viewport,O===0&&(t.setRenderTargetTextures(M,Ut.colorTexture,Ut.depthStencilTexture),t.setRenderTarget(M))}let Lt=A[O];Lt===void 0&&(Lt=new tn,Lt.layers.enable(O),Lt.viewport=new Fe,A[O]=Lt),Lt.matrix.fromArray(_t.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(_t.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(At.x,At.y,At.width,At.height),O===0&&(R.matrix.copy(Lt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),St===!0&&R.cameras.push(Lt)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let O=d.getDepthInformation(yt[0]);O&&O.isValid&&O.texture&&g.init(O,s.renderState)}if(Rt&&Rt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let O=0;O<yt.length;O++){let _t=yt[O].camera;if(_t){let At=p[_t];At||(At=new $o,p[_t]=At);let Lt=d.getCameraImage(_t);At.sourceTexture=Lt}}}}for(let yt=0;yt<E.length;yt++){let St=w[yt],Rt=E[yt];St!==null&&Rt!==void 0&&Rt.update(St,tt,c||o)}it&&it($,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),m=null}let rt=new yp;rt.setAnimationLoop(pt),this.setAnimationLoop=function($){it=$},this.dispose=function(){}}},er=new Zn,N6=new ae;function F6(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,ru(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===yn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===yn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),b=v.envMap,M=v.envMapRotation;b&&(g.envMap.value=b,er.copy(M),er.x*=-1,er.y*=-1,er.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),g.envMapRotation.value.setFromMatrix4(N6.makeRotationFromEuler(er)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function k6(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let M=b.program;i.uniformBlockBinding(v,M)}function c(v,b){let M=s[v.id];M===void 0&&(m(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",g));let E=b.program;i.updateUBOMapping(v,E);let w=t.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){let b=d();v.__bindingPointIndex=b;let M=n.createBuffer(),E=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,E,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let b=s[v.id],M=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,S=M.length;w<S;w++){let T=Array.isArray(M[w])?M[w]:[M[w]];for(let y=0,_=T.length;y<_;y++){let A=T[y];if(u(A,w,y,E)===!0){let R=A.__offset,C=Array.isArray(A.value)?A.value:[A.value],P=0;for(let L=0;L<C.length;L++){let D=C[L],F=x(D);typeof D=="number"||typeof D=="boolean"?(A.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,R+P,A.__data)):D.isMatrix3?(A.__data[0]=D.elements[0],A.__data[1]=D.elements[1],A.__data[2]=D.elements[2],A.__data[3]=0,A.__data[4]=D.elements[3],A.__data[5]=D.elements[4],A.__data[6]=D.elements[5],A.__data[7]=0,A.__data[8]=D.elements[6],A.__data[9]=D.elements[7],A.__data[10]=D.elements[8],A.__data[11]=0):(D.toArray(A.__data,P),P+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,b,M,E){let w=v.value,S=b+"_"+M;if(E[S]===void 0)return typeof w=="number"||typeof w=="boolean"?E[S]=w:E[S]=w.clone(),!0;{let T=E[S];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return E[S]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function m(v){let b=v.uniforms,M=0,E=16;for(let S=0,T=b.length;S<T;S++){let y=Array.isArray(b[S])?b[S]:[b[S]];for(let _=0,A=y.length;_<A;_++){let R=y[_],C=Array.isArray(R.value)?R.value:[R.value];for(let P=0,L=C.length;P<L;P++){let D=C[P],F=x(D),N=M%E,z=N%F.boundary,V=N+z;M+=z,V!==0&&E-V<F.storage&&(M+=E-V),R.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=M,M+=F.storage}}}let w=M%E;return w>0&&(M+=E-w),v.__size=M,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function g(v){let b=v.target;b.removeEventListener("dispose",g);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var nl=class{constructor(t={}){let{canvas:e=Wf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,E=!1;this._outputColorSpace=sn;let w=0,S=0,T=null,y=-1,_=null,A=new Fe,R=new Fe,C=null,P=new ut(0),L=0,D=e.width,F=e.height,N=1,z=null,V=null,W=new Fe(0,0,D,F),j=new Fe(0,0,D,F),it=!1,pt=new hs,rt=!1,$=!1,tt=new ae,yt=new k,St=new Fe,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function ft(){return T===null?N:1}let O=i;function _t(U,X){return e.getContext(U,X)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),O===null){let X="webgl2";if(O=_t(X,U),O===null)throw _t(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let At,Lt,Ut,Pt,gt,Yt,de,fe,B,I,Q,et,ct,st,Wt,wt,Vt,Kt,mt,Tt,Qt,Xt,Y,bt;function H(){At=new e5(O),At.init(),Xt=new L6(O,At),Lt=new K4(O,At,t,Xt),Ut=new P6(O,At),Lt.reversedDepthBuffer&&f&&Ut.buffers.depth.setReversed(!0),Pt=new s5(O),gt=new x6,Yt=new I6(O,At,Ut,gt,Lt,Xt,Pt),de=new j4(M),fe=new t5(M),B=new h3(O),Y=new q4(O,B),I=new n5(O,B,Pt,Y),Q=new o5(O,I,B,Pt),mt=new r5(O,Lt,Yt),wt=new Z4(gt),et=new g6(M,de,fe,At,Lt,Y,wt),ct=new F6(M,gt),st=new v6,Wt=new T6(At),Kt=new X4(M,de,fe,Ut,Q,u,l),Vt=new C6(M,Q,Lt),bt=new k6(O,Pt,Lt,Ut),Tt=new Y4(O,At,Pt),Qt=new i5(O,At,Pt),Pt.programs=et.programs,M.capabilities=Lt,M.extensions=At,M.properties=gt,M.renderLists=st,M.shadowMap=Vt,M.state=Ut,M.info=Pt}H();let lt=new Su(M,O);this.xr=lt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let U=At.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=At.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(U){U!==void 0&&(N=U,this.setSize(D,F,!1))},this.getSize=function(U){return U.set(D,F)},this.setSize=function(U,X,Z=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=U,F=X,e.width=Math.floor(U*N),e.height=Math.floor(X*N),Z===!0&&(e.style.width=U+"px",e.style.height=X+"px"),this.setViewport(0,0,U,X)},this.getDrawingBufferSize=function(U){return U.set(D*N,F*N).floor()},this.setDrawingBufferSize=function(U,X,Z){D=U,F=X,N=Z,e.width=Math.floor(U*Z),e.height=Math.floor(X*Z),this.setViewport(0,0,U,X)},this.getCurrentViewport=function(U){return U.copy(A)},this.getViewport=function(U){return U.copy(W)},this.setViewport=function(U,X,Z,K){U.isVector4?W.set(U.x,U.y,U.z,U.w):W.set(U,X,Z,K),Ut.viewport(A.copy(W).multiplyScalar(N).round())},this.getScissor=function(U){return U.copy(j)},this.setScissor=function(U,X,Z,K){U.isVector4?j.set(U.x,U.y,U.z,U.w):j.set(U,X,Z,K),Ut.scissor(R.copy(j).multiplyScalar(N).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(U){Ut.setScissorTest(it=U)},this.setOpaqueSort=function(U){z=U},this.setTransparentSort=function(U){V=U},this.getClearColor=function(U){return U.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(U=!0,X=!0,Z=!0){let K=0;if(U){let q=!1;if(T!==null){let at=T.texture.format;q=at===bc||at===Mc||at===_c}if(q){let at=T.texture.type,vt=at===pi||at===Ti||at===Qr||at===eo||at===yc||at===vc,It=Kt.getClearColor(),Et=Kt.getClearAlpha(),Dt=It.r,qt=It.g,Zt=It.b;vt?(m[0]=Dt,m[1]=qt,m[2]=Zt,m[3]=Et,O.clearBufferuiv(O.COLOR,0,m)):(x[0]=Dt,x[1]=qt,x[2]=Zt,x[3]=Et,O.clearBufferiv(O.COLOR,0,x))}else K|=O.COLOR_BUFFER_BIT}X&&(K|=O.DEPTH_BUFFER_BIT),Z&&(K|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Kt.dispose(),st.dispose(),Wt.dispose(),gt.dispose(),de.dispose(),fe.dispose(),Q.dispose(),Y.dispose(),bt.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Me),lt.removeEventListener("sessionend",Ye),Ge.stop()};function dt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let U=Pt.autoReset,X=Vt.enabled,Z=Vt.autoUpdate,K=Vt.needsUpdate,q=Vt.type;H(),Pt.autoReset=U,Vt.enabled=X,Vt.autoUpdate=Z,Vt.needsUpdate=K,Vt.type=q}function ot(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function nt(U){let X=U.target;X.removeEventListener("dispose",nt),Ct(X)}function Ct(U){$t(U),gt.remove(U)}function $t(U){let X=gt.get(U).programs;X!==void 0&&(X.forEach(function(Z){et.releaseProgram(Z)}),U.isShaderMaterial&&et.releaseShaderCache(U))}this.renderBufferDirect=function(U,X,Z,K,q,at){X===null&&(X=Rt);let vt=q.isMesh&&q.matrixWorld.determinant()<0,It=Ot(U,X,Z,K,q);Ut.setMaterial(K,vt);let Et=Z.index,Dt=1;if(K.wireframe===!0){if(Et=I.getWireframeAttribute(Z),Et===void 0)return;Dt=2}let qt=Z.drawRange,Zt=Z.attributes.position,jt=qt.start*Dt,oe=(qt.start+qt.count)*Dt;at!==null&&(jt=Math.max(jt,at.start*Dt),oe=Math.min(oe,(at.start+at.count)*Dt)),Et!==null?(jt=Math.max(jt,0),oe=Math.min(oe,Et.count)):Zt!=null&&(jt=Math.max(jt,0),oe=Math.min(oe,Zt.count));let ye=oe-jt;if(ye<0||ye===1/0)return;Y.setup(q,K,It,Z,Et);let pe,be=Tt;if(Et!==null&&(pe=B.get(Et),be=Qt,be.setIndex(pe)),q.isMesh)K.wireframe===!0?(Ut.setLineWidth(K.wireframeLinewidth*ft()),be.setMode(O.LINES)):be.setMode(O.TRIANGLES);else if(q.isLine){let ne=K.linewidth;ne===void 0&&(ne=1),Ut.setLineWidth(ne*ft()),q.isLineSegments?be.setMode(O.LINES):q.isLineLoop?be.setMode(O.LINE_LOOP):be.setMode(O.LINE_STRIP)}else q.isPoints?be.setMode(O.POINTS):q.isSprite&&be.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))be.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ne=q._multiDrawStarts,Oe=q._multiDrawCounts,Se=q._multiDrawCount,Un=Et?B.get(Et).bytesPerElement:1,Ar=gt.get(K).currentProgram.getUniforms();for(let Nn=0;Nn<Se;Nn++)Ar.setValue(O,"_gl_DrawID",Nn),be.render(ne[Nn]/Un,Oe[Nn])}else if(q.isInstancedMesh)be.renderInstances(jt,ye,q.count);else if(Z.isInstancedBufferGeometry){let ne=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Oe=Math.min(Z.instanceCount,ne);be.renderInstances(jt,ye,Oe)}else be.render(jt,ye)};function Ht(U,X,Z){U.transparent===!0&&U.side===En&&U.forceSinglePass===!1?(U.side=yn,U.needsUpdate=!0,Pe(U,X,Z),U.side=Hi,U.needsUpdate=!0,Pe(U,X,Z),U.side=En):Pe(U,X,Z)}this.compile=function(U,X,Z=null){Z===null&&(Z=U),p=Wt.get(Z),p.init(X),b.push(p),Z.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),U!==Z&&U.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let K=new Set;return U.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let at=q.material;if(at)if(Array.isArray(at))for(let vt=0;vt<at.length;vt++){let It=at[vt];Ht(It,Z,q),K.add(It)}else Ht(at,Z,q),K.add(at)}),p=b.pop(),K},this.compileAsync=function(U,X,Z=null){let K=this.compile(U,X,Z);return new Promise(q=>{function at(){if(K.forEach(function(vt){gt.get(vt).currentProgram.isReady()&&K.delete(vt)}),K.size===0){q(U);return}setTimeout(at,10)}At.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Bt=null;function ie(U){Bt&&Bt(U)}function Me(){Ge.stop()}function Ye(){Ge.start()}let Ge=new yp;Ge.setAnimationLoop(ie),typeof self<"u"&&Ge.setContext(self),this.setAnimationLoop=function(U){Bt=U,lt.setAnimationLoop(U),U===null?Ge.stop():Ge.start()},lt.addEventListener("sessionstart",Me),lt.addEventListener("sessionend",Ye),this.render=function(U,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(X),X=lt.getCamera()),U.isScene===!0&&U.onBeforeRender(M,U,X,T),p=Wt.get(U,b.length),p.init(X),b.push(p),tt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),pt.setFromProjectionMatrix(tt,hi,X.reversedDepth),$=this.localClippingEnabled,rt=wt.init(this.clippingPlanes,$),g=st.get(U,v.length),g.init(),v.push(g),lt.enabled===!0&&lt.isPresenting===!0){let at=M.xr.getDepthSensingMesh();at!==null&&Ue(at,X,-1/0,M.sortObjects)}Ue(U,X,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(z,V),J=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,J&&Kt.addToRenderList(g,U),this.info.render.frame++,rt===!0&&wt.beginShadows();let Z=p.state.shadowsArray;Vt.render(Z,U,X),rt===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,q=g.transmissive;if(p.setupLights(),X.isArrayCamera){let at=X.cameras;if(q.length>0)for(let vt=0,It=at.length;vt<It;vt++){let Et=at[vt];wr(K,q,U,Et)}J&&Kt.render(U);for(let vt=0,It=at.length;vt<It;vt++){let Et=at[vt];Wn(g,U,Et,Et.viewport)}}else q.length>0&&wr(K,q,U,X),J&&Kt.render(U),Wn(g,U,X);T!==null&&S===0&&(Yt.updateMultisampleRenderTarget(T),Yt.updateRenderTargetMipmap(T)),U.isScene===!0&&U.onAfterRender(M,U,X),Y.resetDefaultState(),y=-1,_=null,b.pop(),b.length>0?(p=b[b.length-1],rt===!0&&wt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ue(U,X,Z,K){if(U.visible===!1)return;if(U.layers.test(X.layers)){if(U.isGroup)Z=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(X);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||pt.intersectsSprite(U)){K&&St.setFromMatrixPosition(U.matrixWorld).applyMatrix4(tt);let vt=Q.update(U),It=U.material;It.visible&&g.push(U,vt,It,Z,St.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||pt.intersectsObject(U))){let vt=Q.update(U),It=U.material;if(K&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),St.copy(U.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),St.copy(vt.boundingSphere.center)),St.applyMatrix4(U.matrixWorld).applyMatrix4(tt)),Array.isArray(It)){let Et=vt.groups;for(let Dt=0,qt=Et.length;Dt<qt;Dt++){let Zt=Et[Dt],jt=It[Zt.materialIndex];jt&&jt.visible&&g.push(U,vt,jt,Z,St.z,Zt)}}else It.visible&&g.push(U,vt,It,Z,St.z,null)}}let at=U.children;for(let vt=0,It=at.length;vt<It;vt++)Ue(at[vt],X,Z,K)}function Wn(U,X,Z,K){let q=U.opaque,at=U.transmissive,vt=U.transparent;p.setupLightsView(Z),rt===!0&&wt.setGlobalState(M.clippingPlanes,Z),K&&Ut.viewport(A.copy(K)),q.length>0&&Tr(q,X,Z),at.length>0&&Tr(at,X,Z),vt.length>0&&Tr(vt,X,Z),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function wr(U,X,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new en(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?to:pi,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));let at=p.state.transmissionRenderTarget[K.id],vt=K.viewport||A;at.setSize(vt.z*M.transmissionResolutionScale,vt.w*M.transmissionResolutionScale);let It=M.getRenderTarget(),Et=M.getActiveCubeFace(),Dt=M.getActiveMipmapLevel();M.setRenderTarget(at),M.getClearColor(P),L=M.getClearAlpha(),L<1&&M.setClearColor(16777215,.5),M.clear(),J&&Kt.render(Z);let qt=M.toneMapping;M.toneMapping=qi;let Zt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),rt===!0&&wt.setGlobalState(M.clippingPlanes,K),Tr(U,Z,K),Yt.updateMultisampleRenderTarget(at),Yt.updateRenderTargetMipmap(at),At.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let oe=0,ye=X.length;oe<ye;oe++){let pe=X[oe],be=pe.object,ne=pe.geometry,Oe=pe.material,Se=pe.group;if(Oe.side===En&&be.layers.test(K.layers)){let Un=Oe.side;Oe.side=yn,Oe.needsUpdate=!0,cn(be,Z,K,ne,Oe,Se),Oe.side=Un,Oe.needsUpdate=!0,jt=!0}}jt===!0&&(Yt.updateMultisampleRenderTarget(at),Yt.updateRenderTargetMipmap(at))}M.setRenderTarget(It,Et,Dt),M.setClearColor(P,L),Zt!==void 0&&(K.viewport=Zt),M.toneMapping=qt}function Tr(U,X,Z){let K=X.isScene===!0?X.overrideMaterial:null;for(let q=0,at=U.length;q<at;q++){let vt=U[q],It=vt.object,Et=vt.geometry,Dt=vt.group,qt=vt.material;qt.allowOverride===!0&&K!==null&&(qt=K),It.layers.test(Z.layers)&&cn(It,X,Z,Et,qt,Dt)}}function cn(U,X,Z,K,q,at){U.onBeforeRender(M,X,Z,K,q,at),U.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),q.onBeforeRender(M,X,Z,K,U,at),q.transparent===!0&&q.side===En&&q.forceSinglePass===!1?(q.side=yn,q.needsUpdate=!0,M.renderBufferDirect(Z,X,K,q,U,at),q.side=Hi,q.needsUpdate=!0,M.renderBufferDirect(Z,X,K,q,U,at),q.side=En):M.renderBufferDirect(Z,X,K,q,U,at),U.onAfterRender(M,X,Z,K,q,at)}function Pe(U,X,Z){X.isScene!==!0&&(X=Rt);let K=gt.get(U),q=p.state.lights,at=p.state.shadowsArray,vt=q.state.version,It=et.getParameters(U,q.state,at,X,Z),Et=et.getProgramCacheKey(It),Dt=K.programs;K.environment=U.isMeshStandardMaterial?X.environment:null,K.fog=X.fog,K.envMap=(U.isMeshStandardMaterial?fe:de).get(U.envMap||K.environment),K.envMapRotation=K.environment!==null&&U.envMap===null?X.environmentRotation:U.envMapRotation,Dt===void 0&&(U.addEventListener("dispose",nt),Dt=new Map,K.programs=Dt);let qt=Dt.get(Et);if(qt!==void 0){if(K.currentProgram===qt&&K.lightsStateVersion===vt)return Er(U,It),qt}else It.uniforms=et.getUniforms(U),U.onBeforeCompile(It,M),qt=et.acquireProgram(It,Et),Dt.set(Et,qt),K.uniforms=It.uniforms;let Zt=K.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Zt.clippingPlanes=wt.uniform),Er(U,It),K.needsLights=ce(U),K.lightsStateVersion=vt,K.needsLights&&(Zt.ambientLightColor.value=q.state.ambient,Zt.lightProbe.value=q.state.probe,Zt.directionalLights.value=q.state.directional,Zt.directionalLightShadows.value=q.state.directionalShadow,Zt.spotLights.value=q.state.spot,Zt.spotLightShadows.value=q.state.spotShadow,Zt.rectAreaLights.value=q.state.rectArea,Zt.ltc_1.value=q.state.rectAreaLTC1,Zt.ltc_2.value=q.state.rectAreaLTC2,Zt.pointLights.value=q.state.point,Zt.pointLightShadows.value=q.state.pointShadow,Zt.hemisphereLights.value=q.state.hemi,Zt.directionalShadowMap.value=q.state.directionalShadowMap,Zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Zt.spotShadowMap.value=q.state.spotShadowMap,Zt.spotLightMatrix.value=q.state.spotLightMatrix,Zt.spotLightMap.value=q.state.spotLightMap,Zt.pointShadowMap.value=q.state.pointShadowMap,Zt.pointShadowMatrix.value=q.state.pointShadowMatrix),K.currentProgram=qt,K.uniformsList=null,qt}function Ls(U){if(U.uniformsList===null){let X=U.currentProgram.getUniforms();U.uniformsList=oo.seqWithValue(X.seq,U.uniforms)}return U.uniformsList}function Er(U,X){let Z=gt.get(U);Z.outputColorSpace=X.outputColorSpace,Z.batching=X.batching,Z.batchingColor=X.batchingColor,Z.instancing=X.instancing,Z.instancingColor=X.instancingColor,Z.instancingMorph=X.instancingMorph,Z.skinning=X.skinning,Z.morphTargets=X.morphTargets,Z.morphNormals=X.morphNormals,Z.morphColors=X.morphColors,Z.morphTargetsCount=X.morphTargetsCount,Z.numClippingPlanes=X.numClippingPlanes,Z.numIntersection=X.numClipIntersection,Z.vertexAlphas=X.vertexAlphas,Z.vertexTangents=X.vertexTangents,Z.toneMapping=X.toneMapping}function Ot(U,X,Z,K,q){X.isScene!==!0&&(X=Rt),Yt.resetTextureUnits();let at=X.fog,vt=K.isMeshStandardMaterial?X.environment:null,It=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Hs,Et=(K.isMeshStandardMaterial?fe:de).get(K.envMap||vt),Dt=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,qt=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Zt=!!Z.morphAttributes.position,jt=!!Z.morphAttributes.normal,oe=!!Z.morphAttributes.color,ye=qi;K.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ye=M.toneMapping);let pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,be=pe!==void 0?pe.length:0,ne=gt.get(K),Oe=p.state.lights;if(rt===!0&&($===!0||U!==_)){let mn=U===_&&K.id===y;wt.setState(K,U,mn)}let Se=!1;K.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Oe.state.version||ne.outputColorSpace!==It||q.isBatchedMesh&&ne.batching===!1||!q.isBatchedMesh&&ne.batching===!0||q.isBatchedMesh&&ne.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ne.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ne.instancing===!1||!q.isInstancedMesh&&ne.instancing===!0||q.isSkinnedMesh&&ne.skinning===!1||!q.isSkinnedMesh&&ne.skinning===!0||q.isInstancedMesh&&ne.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ne.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ne.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ne.instancingMorph===!1&&q.morphTexture!==null||ne.envMap!==Et||K.fog===!0&&ne.fog!==at||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==wt.numPlanes||ne.numIntersection!==wt.numIntersection)||ne.vertexAlphas!==Dt||ne.vertexTangents!==qt||ne.morphTargets!==Zt||ne.morphNormals!==jt||ne.morphColors!==oe||ne.toneMapping!==ye||ne.morphTargetsCount!==be)&&(Se=!0):(Se=!0,ne.__version=K.version);let Un=ne.currentProgram;Se===!0&&(Un=Pe(K,X,q));let Ar=!1,Nn=!1,Ao=!1,Be=Un.getUniforms(),Xn=ne.uniforms;if(Ut.useProgram(Un.program)&&(Ar=!0,Nn=!0,Ao=!0),K.id!==y&&(y=K.id,Nn=!0),Ar||_!==U){Ut.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Be.setValue(O,"projectionMatrix",U.projectionMatrix),Be.setValue(O,"viewMatrix",U.matrixWorldInverse);let wn=Be.map.cameraPosition;wn!==void 0&&wn.setValue(O,yt.setFromMatrixPosition(U.matrixWorld)),Lt.logarithmicDepthBuffer&&Be.setValue(O,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Be.setValue(O,"isOrthographic",U.isOrthographicCamera===!0),_!==U&&(_=U,Nn=!0,Ao=!0)}if(q.isSkinnedMesh){Be.setOptional(O,q,"bindMatrix"),Be.setOptional(O,q,"bindMatrixInverse");let mn=q.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Be.setValue(O,"boneTexture",mn.boneTexture,Yt))}q.isBatchedMesh&&(Be.setOptional(O,q,"batchingTexture"),Be.setValue(O,"batchingTexture",q._matricesTexture,Yt),Be.setOptional(O,q,"batchingIdTexture"),Be.setValue(O,"batchingIdTexture",q._indirectTexture,Yt),Be.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&Be.setValue(O,"batchingColorTexture",q._colorsTexture,Yt));let qn=Z.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&mt.update(q,Z,Un),(Nn||ne.receiveShadow!==q.receiveShadow)&&(ne.receiveShadow=q.receiveShadow,Be.setValue(O,"receiveShadow",q.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Xn.envMap.value=Et,Xn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&X.environment!==null&&(Xn.envMapIntensity.value=X.environmentIntensity),Nn&&(Be.setValue(O,"toneMappingExposure",M.toneMappingExposure),ne.needsLights&&Nt(Xn,Ao),at&&K.fog===!0&&ct.refreshFogUniforms(Xn,at),ct.refreshMaterialUniforms(Xn,K,N,F,p.state.transmissionRenderTarget[U.id]),oo.upload(O,Ls(ne),Xn,Yt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(oo.upload(O,Ls(ne),Xn,Yt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Be.setValue(O,"center",q.center),Be.setValue(O,"modelViewMatrix",q.modelViewMatrix),Be.setValue(O,"normalMatrix",q.normalMatrix),Be.setValue(O,"modelMatrix",q.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let mn=K.uniformsGroups;for(let wn=0,rh=mn.length;wn<rh;wn++){let Ds=mn[wn];bt.update(Ds,Un),bt.bind(Ds,Un)}}return Un}function Nt(U,X){U.ambientLightColor.needsUpdate=X,U.lightProbe.needsUpdate=X,U.directionalLights.needsUpdate=X,U.directionalLightShadows.needsUpdate=X,U.pointLights.needsUpdate=X,U.pointLightShadows.needsUpdate=X,U.spotLights.needsUpdate=X,U.spotLightShadows.needsUpdate=X,U.rectAreaLights.needsUpdate=X,U.hemisphereLights.needsUpdate=X}function ce(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(U,X,Z){let K=gt.get(U);K.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),gt.get(U.texture).__webglTexture=X,gt.get(U.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Z,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,X){let Z=gt.get(U);Z.__webglFramebuffer=X,Z.__useDefaultFramebuffer=X===void 0};let te=O.createFramebuffer();this.setRenderTarget=function(U,X=0,Z=0){T=U,w=X,S=Z;let K=!0,q=null,at=!1,vt=!1;if(U){let Et=gt.get(U);if(Et.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(O.FRAMEBUFFER,null),K=!1;else if(Et.__webglFramebuffer===void 0)Yt.setupRenderTarget(U);else if(Et.__hasExternalTextures)Yt.rebindTextures(U,gt.get(U.texture).__webglTexture,gt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Zt=U.depthTexture;if(Et.__boundDepthTexture!==Zt){if(Zt!==null&&gt.has(Zt)&&(U.width!==Zt.image.width||U.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(U)}}let Dt=U.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(vt=!0);let qt=gt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(qt[X])?q=qt[X][Z]:q=qt[X],at=!0):U.samples>0&&Yt.useMultisampledRTT(U)===!1?q=gt.get(U).__webglMultisampledFramebuffer:Array.isArray(qt)?q=qt[Z]:q=qt,A.copy(U.viewport),R.copy(U.scissor),C=U.scissorTest}else A.copy(W).multiplyScalar(N).floor(),R.copy(j).multiplyScalar(N).floor(),C=it;if(Z!==0&&(q=te),Ut.bindFramebuffer(O.FRAMEBUFFER,q)&&K&&Ut.drawBuffers(U,q),Ut.viewport(A),Ut.scissor(R),Ut.setScissorTest(C),at){let Et=gt.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,Et.__webglTexture,Z)}else if(vt){let Et=X;for(let Dt=0;Dt<U.textures.length;Dt++){let qt=gt.get(U.textures[Dt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Dt,qt.__webglTexture,Z,Et)}}else if(U!==null&&Z!==0){let Et=gt.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Et.__webglTexture,Z)}y=-1},this.readRenderTargetPixels=function(U,X,Z,K,q,at,vt,It=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=gt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&vt!==void 0&&(Et=Et[vt]),Et){Ut.bindFramebuffer(O.FRAMEBUFFER,Et);try{let Dt=U.textures[It],qt=Dt.format,Zt=Dt.type;if(!Lt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=U.width-K&&Z>=0&&Z<=U.height-q&&(U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+It),O.readPixels(X,Z,K,q,Xt.convert(qt),Xt.convert(Zt),at))}finally{let Dt=T!==null?gt.get(T).__webglFramebuffer:null;Ut.bindFramebuffer(O.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(U,X,Z,K,q,at,vt,It=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=gt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&vt!==void 0&&(Et=Et[vt]),Et)if(X>=0&&X<=U.width-K&&Z>=0&&Z<=U.height-q){Ut.bindFramebuffer(O.FRAMEBUFFER,Et);let Dt=U.textures[It],qt=Dt.format,Zt=Dt.type;if(!Lt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,jt),O.bufferData(O.PIXEL_PACK_BUFFER,at.byteLength,O.STREAM_READ),U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+It),O.readPixels(X,Z,K,q,Xt.convert(qt),Xt.convert(Zt),0);let oe=T!==null?gt.get(T).__webglFramebuffer:null;Ut.bindFramebuffer(O.FRAMEBUFFER,oe);let ye=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Xf(O,ye,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,jt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,at),O.deleteBuffer(jt),O.deleteSync(ye),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,X=null,Z=0){let K=Math.pow(2,-Z),q=Math.floor(U.image.width*K),at=Math.floor(U.image.height*K),vt=X!==null?X.x:0,It=X!==null?X.y:0;Yt.setTexture2D(U,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,vt,It,q,at),Ut.unbindTexture()};let Jt=O.createFramebuffer(),Ie=O.createFramebuffer();this.copyTextureToTexture=function(U,X,Z=null,K=null,q=0,at=null){at===null&&(q!==0?(Xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=q,q=0):at=0);let vt,It,Et,Dt,qt,Zt,jt,oe,ye,pe=U.isCompressedTexture?U.mipmaps[at]:U.image;if(Z!==null)vt=Z.max.x-Z.min.x,It=Z.max.y-Z.min.y,Et=Z.isBox3?Z.max.z-Z.min.z:1,Dt=Z.min.x,qt=Z.min.y,Zt=Z.isBox3?Z.min.z:0;else{let qn=Math.pow(2,-q);vt=Math.floor(pe.width*qn),It=Math.floor(pe.height*qn),U.isDataArrayTexture?Et=pe.depth:U.isData3DTexture?Et=Math.floor(pe.depth*qn):Et=1,Dt=0,qt=0,Zt=0}K!==null?(jt=K.x,oe=K.y,ye=K.z):(jt=0,oe=0,ye=0);let be=Xt.convert(X.format),ne=Xt.convert(X.type),Oe;X.isData3DTexture?(Yt.setTexture3D(X,0),Oe=O.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Yt.setTexture2DArray(X,0),Oe=O.TEXTURE_2D_ARRAY):(Yt.setTexture2D(X,0),Oe=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);let Se=O.getParameter(O.UNPACK_ROW_LENGTH),Un=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Ar=O.getParameter(O.UNPACK_SKIP_PIXELS),Nn=O.getParameter(O.UNPACK_SKIP_ROWS),Ao=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,pe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Dt),O.pixelStorei(O.UNPACK_SKIP_ROWS,qt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Zt);let Be=U.isDataArrayTexture||U.isData3DTexture,Xn=X.isDataArrayTexture||X.isData3DTexture;if(U.isDepthTexture){let qn=gt.get(U),mn=gt.get(X),wn=gt.get(qn.__renderTarget),rh=gt.get(mn.__renderTarget);Ut.bindFramebuffer(O.READ_FRAMEBUFFER,wn.__webglFramebuffer),Ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,rh.__webglFramebuffer);for(let Ds=0;Ds<Et;Ds++)Be&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,gt.get(U).__webglTexture,q,Zt+Ds),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,gt.get(X).__webglTexture,at,ye+Ds)),O.blitFramebuffer(Dt,qt,vt,It,jt,oe,vt,It,O.DEPTH_BUFFER_BIT,O.NEAREST);Ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||U.isRenderTargetTexture||gt.has(U)){let qn=gt.get(U),mn=gt.get(X);Ut.bindFramebuffer(O.READ_FRAMEBUFFER,Jt),Ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ie);for(let wn=0;wn<Et;wn++)Be?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qn.__webglTexture,q,Zt+wn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,qn.__webglTexture,q),Xn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mn.__webglTexture,at,ye+wn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mn.__webglTexture,at),q!==0?O.blitFramebuffer(Dt,qt,vt,It,jt,oe,vt,It,O.COLOR_BUFFER_BIT,O.NEAREST):Xn?O.copyTexSubImage3D(Oe,at,jt,oe,ye+wn,Dt,qt,vt,It):O.copyTexSubImage2D(Oe,at,jt,oe,Dt,qt,vt,It);Ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Xn?U.isDataTexture||U.isData3DTexture?O.texSubImage3D(Oe,at,jt,oe,ye,vt,It,Et,be,ne,pe.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(Oe,at,jt,oe,ye,vt,It,Et,be,pe.data):O.texSubImage3D(Oe,at,jt,oe,ye,vt,It,Et,be,ne,pe):U.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,at,jt,oe,vt,It,be,ne,pe.data):U.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,at,jt,oe,pe.width,pe.height,be,pe.data):O.texSubImage2D(O.TEXTURE_2D,at,jt,oe,vt,It,be,ne,pe);O.pixelStorei(O.UNPACK_ROW_LENGTH,Se),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Un),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ar),O.pixelStorei(O.UNPACK_SKIP_ROWS,Nn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ao),at===0&&X.generateMipmaps&&O.generateMipmap(Oe),Ut.unbindTexture()},this.initRenderTarget=function(U){gt.get(U).__webglFramebuffer===void 0&&Yt.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Yt.setTextureCube(U,0):U.isData3DTexture?Yt.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Yt.setTexture2DArray(U,0):Yt.setTexture2D(U,0),Ut.unbindTexture()},this.resetState=function(){w=0,S=0,T=null,Ut.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var xs=(...n)=>new k(...n),va=n=>n?9.43:5.64;function sl(n,t){let e=Math.min(.94,6/n),i=Math.max(n*e,2),s=t?Math.min(2.94,2.22+.095*n):n>9?2.74:2.36,r=va(t),o=t?.816:i*.5+s*.5+.53,a=t?-2.63:-.37,l=t?-s*.5-2.89:1.64,c=Math.max(4.08,Math.min(5.4,i));return{pitch:e,len:i,size:s,rise:r,center:o,panelX:a,mid:l,span:c}}function Tu(n,t){let{pitch:e,len:i,size:s,center:r,panelX:o,mid:a,span:l}=sl(n,t),c=[];function h(f,u,m,x,g,p){for(let v of[f,u])for(let b of[m,x])for(let M of[g,p])c.push(xs(v,b,M))}h(-1.62,1.47,-.884,.111,-i*.5-.32,i*.5+.11),h(-1.7,-1.28,-2.33,-.82,-l*.5-.09,l*.5+.09),h(o-.29,o+.29,a-s*.5-.35,a+s*.5+.47,r-s*.5-.15,r+s*.5+.15);let d=e*(n-1);for(let f=0;f<=16;f++){let u=f/16,m=(n===1?.46:1.5+.75*d)*Math.sin(u*Math.PI)+.072;for(let x of[-1.21,1.23])c.push(xs(x,m,d*(u-.5)))}return c}function Sp(n,t,e,i){let s=e/i<.76,{rise:r}=sl(n,s),o=xs(-7.97+7*t,.62+r,0),a=(s?xs(-14.22,3.84,4.18):xs(-11.9,3.75,5.9)).normalize(),l=i<=460?60:i<=600?e<=560?135:78:s?.12*i+99:e<1e3?152:93,c=i-(i<=460?124:i<=600?153:e<761?.02*i+168:.04*i+172),h=e>850&&i>680?174:46,d=e-(e>760?77:47);return _a(o,Tu(n,s),a,e,i,{left:h,rightEdge:d,top:l,bottom:c},8.9)}function _a(n,t,e,i,s,{left:r,rightEdge:o,top:a,bottom:l},c){let h=xs().crossVectors(xs(0,1,0),e).normalize(),d=xs().crossVectors(e,h),f=.5*s/Math.tan(21*Math.PI/180);function u(p,v,b){let M=v/f,E=b/f,w=-1/0,S=1/0;for(let T of t){let y=T.dot(p),_=T.dot(e);w=Math.max(w,y+E*_),S=Math.min(S,y+M*_)}return{d:(w-S)/(E-M),shift:T=>(w+S-(E+M)*T)*.5}}let m=u(h,r-i*.5,o-i*.5),x=u(d,s*.5-l,s*.5-a),g=Math.max(c,m.d,x.d);return n.addScaledVector(h,m.shift(g)).addScaledVector(d,x.shift(g)),{position:n,offset:e.multiplyScalar(g)}}function rl(n,t){let e=n/t<.94,i=(e?new k(-44,65,1.2):new k(-16.92,30,36)).normalize(),s=new k(-1,0,-5.2),r=[];function o(m,x,g,p,v,b){for(let M of[m,x])for(let E of[g,p])for(let w of[v,b])r.push(new k(M,E,w).sub(s))}o(-14.72,12.53,.34,7.05,-14.43,-7.51),o(-14.45,12.3,-4.41,.4,-14.03,-7.86),o(-9.41,7.75,1.1,8.35,-6.6,-4.13),o(-14.81,16.32,-4.41,3.25,-4.29,4.53),o(-11.85,10,3,6.4,-4.29,3.72),o(12.18,16.22,1.6,5.09,-3.16,3.16);let a=t<465,l=a?67:t<=600&&n<=560?164:t<=620?132:n<840?Math.max(.12*t+151,193):n<1170?140:103,c=n<761?.02*t+104:.04*t+115,h=t-(a?96:c+(e&&t>620?54:0)),d=n>=1170?171:n>850?156:n<=600?32:58,f=n-(n<=760?43:77);return{envelope:r.map(m=>m.clone().add(s)),..._a(s,r,i,n,t,{left:d,rightEdge:f,top:l,bottom:h},32)}}function wp(n,t){let e=document.getElementById("twins"),i=Array.from(e.querySelectorAll("button"));for(let c of i)c.onclick=()=>t(c.dataset.route);let s,r,o,a;function l(){let c=innerWidth,h=innerHeight,d=o,f=S=>{let T=S.project(n);return{x:(.5+T.x*.5)*c,y:(.5-T.y*.5)*h}};function u(S,T,y,_){let A=S.offsetWidth,R=S.offsetHeight;if(T=Math.round(T-A*.5),y=Math.round(y-R*.5),T<3||T+A>c-3||y<3||y+R>h-3||m.some(C=>T+A+4>C.left&&T-4<C.right&&y+R+4>C.top&&y-4<C.bottom)){S.hidden=!0;return}S.style.transform="translate3d("+T+"px,"+y+"px,0)",S.dataset.dir=_,m.push({left:T,right:T+A,top:y,bottom:y+R})}let m=["header","#hud","#map","#camera","#mini","footer"].map(S=>document.querySelector(S).getBoundingClientRect()),x=m.length,[g,p,v]=i;for(let S of i)S.hidden=!1;let b=d.map(S=>f(S.clone())),M=Math.min(...b.map(S=>S.y)),E=Math.max(...b.map(S=>S.y));function w(S){let T=1/0,y=v.offsetWidth*.5+7;for(let _ of b){Math.abs(_.x-S)<=y&&(T=Math.min(T,_.y));for(let A of b)if(!(_.x>=A.x))for(let R of[S-y,S+y])R>_.x&&R<A.x&&(T=Math.min(T,_.y+(A.y-_.y)*(R-_.x)/(A.x-_.x)))}return T}if(h<=600&&c<=560&&h>=510){let S=M-21;u(g,c*.5-99,S,"none"),u(v,c*.5,S,"none"),u(p,c*.5+99,S,"none")}else if(c/h<.94){let S=f(new k(-1,3.2,-11)).x,T=f(new k(-1,0,0)).x;u(g,S,M-25,"down"),u(p,T,M-25,"down"),u(v,(S+T)*.5,E+28,"up")}else{let S=f(new k(-14.3,2.67,-11)),T=f(new k(-14.4,.2,0)),y=Math.min(...b.map(R=>R.x)),_=f(new k(-1,7,-5));u(g,y-62,S.y,"right"),u(p,y-62,T.y,"right");let A=_.x-.072*c;if(u(v,A,w(A)-25,"down"),g.hidden&&p.hidden&&h>=650){g.hidden=p.hidden=!1;let R=Math.max(...b.map(C=>C.x));u(g,R+62,S.y,"left"),u(p,R+62,T.y,"left")}}if(v.hidden&&h<465){v.hidden=!1;let S=Math.max(...b.map(T=>T.x));u(v,S+73,.331*h,"left")}if(i.some(S=>S.hidden)&&h>620){let S=M-24,T=m[1].right+7,y=m[4].bottom>S-17?m[4].left-5:c-12,_=(T+y)/2;if(y-T>320){m.length=x;for(let A of i)A.hidden=!1;u(g,_-115,S,"none"),u(v,_,S,"none"),u(p,_+115,S,"none")}}}return c=>{if(!c){e.hidden||(e.hidden=!0);return}let h=innerWidth+"x"+innerHeight;if(h!==s){s=h,a=!0;let{position:f,offset:u,envelope:m}=rl(innerWidth,innerHeight);r=f.add(u),o=m}let d=n.position.distanceToSquared(r)<1e-5;e.hidden===d&&(e.hidden=!d),d&&a&&(a=!1,l())}}function ys(n,t,e="Root"){let i=t[n].p/t[0].p;return{x:12.55+1.036*Math.floor(n/5),z:[0,1.36,-1.36,2.72,-2.72][n%5],height:7.1*(e==="Linear"?i:Math.sqrt(i))}}function Tp(n,t){let e=n/t<.76,i=e?Math.max(1.47,530/n):Math.max(1,770/t);return{target:[13.74,e?.09:.51,0],offset:[16.42,8.46,8.75].map(s=>s*i)}}var Eu=(...n)=>new k(...n);function Ep(n,t,e,i,s){let{stage:r,view:o,block:a}=e,l=innerWidth,c=innerHeight,h=l/c<.76,d=[];function f(S,T,y,_,A,R){for(let C of[S,T])for(let P of[y,_])for(let L of[A,R])d.push(Eu(C,P,L))}if(r===4&&!o){let S=Eu(-7.97+7*(a-1),.62+va(h),0);d=Tu(t.tokens.length,h).map(T=>T.add(S))}else o==="source"?f(-14.2,12.1,0,8,-14,-8):r===8?t.ranking.forEach((S,T)=>{let{x:y,z:_,height:A}=ys(T,t.ranking,t.heightScale);f(y-.46,y+.46,-2.88,A-2,_-.57,_+.57)}):d=n.subject();if(!d?.length)return;let u=new Ae().setFromPoints(d).getCenter(Eu());d.forEach(S=>S.sub(u));let m=document.getElementById("narrator").getBoundingClientRect(),x=m.left>l*.5,g=l>1100&&c>630,p=x?58:g?88:l>760?139:c<=630?69:150,v=x?c-14:m.top-14,b=x?14:g?180:l>760?57:20,M=x?m.left-16:l>760?l-74:l-20,E={left:b,rightEdge:M,top:Math.min(p,v-120),bottom:v};if(s){let S=l>600&&c<=630;l>760||S?(E.left=g?174:22,E.rightEdge=document.querySelector("aside").getBoundingClientRect().left-18,E.top=S?60:g?86:142,E.bottom=c-17):(E.left=15,E.rightEdge=l-15,E.top=60,E.bottom=c*.42-12)}let w=i.clone().normalize();return _a(u,d,w,l,c,E,r===8?13:6.8)}var Ap=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space"],Ma=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space","intelligence"],ba={parameters:8304,steps:360,batch:24,smoothing:.06,train:{sentences:76,targets:502,initial:{nll:3.4335336471873563,correct:14},trained:{nll:.4134227856651758,correct:412}},heldout:{sentences:8,targets:53,initial:{nll:3.4137823109956105,correct:0},trained:{nll:1.1742842985463529,correct:31}}},Au={embed:[[1.4816387,1.0516322,-.088953,-.1055399,.8751349,-1.0434721,.6389305,-.2696727,1.6018732,-.3338444,1.172513,.3070819,.5121118,-.2544241,-.9141603,-1.2850385],[1.2574951,.4144777,-1.6755176,-1.3632311,-1.1019977,-.1299057,-1.5517114,-.057777,-.4608615,.6662968,.2041702,1.7655039,-.4104195,.5721078,1.7139566,.9034566],[-.2740367,-1.0469138,.6296391,1.0761231,1.4257665,.5851483,.7602259,1.031106,-1.1008029,1.3578238,1.0252071,.4746633,1.5285731,-1.511814,-1.1659319,-.6344916],[1.3665089,1.0930386,1.2218383,-1.2098194,-.5507822,-.7538205,-.2655476,.4001207,1.1598476,-1.3212904,-1.2848571,-.1562932,.8365398,1.2181413,.0387857,-.7220967],[.9321784,-.1220118,-1.624363,-.9357034,.4766717,.7197446,-.7373363,1.6246165,1.4105727,1.5733164,1.3677575,-.2099875,1.2442349,.0698614,.2895611,-1.0791838],[1.3697634,-1.5599383,.9051297,-1.1843497,-1.6341589,-1.2925183,.0054818,1.2131264,-1.5452824,1.514996,.9152549,.6781398,-.5073745,1.4403748,1.740967,1.0399139],[-1.0863051,.1859136,1.4421733,-1.4005218,.2180083,-.7147058,1.2104857,-1.051115,.9269998,-.1512618,-.35074,.7647527,.4126283,-1.3802045,-1.5011886,.5284612],[.9788448,.371297,1.3845298,-.3848499,.9288109,-1.1654912,.7438305,-1.2642905,-1.4400582,.5753879,-.2379372,1.1733892,1.2363594,-.4794426,1.6236408,-1.0089744],[-.7615453,-1.0704078,.2661759,-1.3056906,.1842394,-1.119637,.4196887,.6056001,-1.454944,.0549651,.4257743,1.6586925,-1.0914699,.0977107,-.9948928,.575984],[.7322228,-.7434107,.4215909,-.529413,-.4375668,1.2761967,.8947033,-1.2605204,-.8897985,-1.0924063,1.5807631,.6264744,.1166653,.5364954,-.5630983,-.0774003],[1.3101116,.6504685,.2682183,-1.1117977,-.1793078,.735519,.9077438,-1.0125209,-.7094179,-1.3240229,1.5690925,-1.4169001,.465242,.5681492,-1.0424024,-.3211529],[.9073127,-.7724109,-1.5584749,.664272,.1603172,-1.5813709,1.1536933,.2448727,-.6862199,.8286369,.382579,-1.0553897,1.0139745,.7986514,.8241251,-.029357],[-.478174,-.1655951,.3837212,-1.7003839,1.5926204,-.5683333,1.3535053,-.9512512,-.5392389,1.3421555,-1.5259448,-.3576371,-1.4921702,1.8329004,.8829633,-.9316499],[.0950436,-1.4173418,.999107,-.4262335,.6966917,1.5154774,-.5498408,-.9497058,-1.4885199,1.4299985,-.9679557,.2166563,-.6231105,-.5949037,-.2765631,.106712],[1.5917514,-1.6137175,.600861,-.4297147,.8191659,1.0369067,.7112789,-.5650201,-.2619027,.4871388,-.4745641,-.6997035,.255962,-.0680012,-1.2757034,.2308275],[.2260912,.325811,1.1450808,-1.4778534,1.5289478,.6990147,-1.2856324,-.6831766,-.5238062,-1.3362059,-1.4708751,-.2184634,-1.4531837,-.9227451,-1.4010521,-1.4090124],[.2875926,-.4317671,.6025816,-1.3954754,-1.3636091,1.3289374,1.6335514,.3444242,-1.0107897,1.3525846,-.5891554,1.0994612,.4220666,-1.4151845,.6791939,.8390175],[.5926502,-1.373551,-.7608367,1.5455652,-.192115,1.152617,-.4240801,-1.5203285,1.2559734,-.5717011,.1539162,.1930363,.7122208,.7741081,-1.4721123,-.7279076],[.4127128,-1.6204567,-1.4631646,.7422924,1.3094713,.7680278,.3542781,-1.5629212,-1.430056,.4176622,1.6688104,-.6273064,-1.5973567,1.4658144,1.3671354,.6751945],[-1.1003456,1.5812294,.4311046,1.0025043,-1.1728423,-1.2563693,.3989523,-1.2257531,.7384461,1.052082,.4764629,-.3385083,-.7709598,1.655373,-.5898081,-.006118]],unembed:[[.8350968,-.0847847,.6331995,-.3610059,-.3231993,-.184428,.2234513,-.2033748,-.2555785,-.2749073,-.3844467,.4096866,.3848878,.2406602,-.2683526,.5597575],[.682494,.6942809,-.5125576,-.2205316,.217952,-.3134006,-.167555,-.2106494,.2481926,.0159518,-.1280711,-.3305067,.0411899,-.4175118,.4221673,-.600311],[.5103277,.1366533,-.5428401,.1454886,.3189175,.369039,.4151073,.6250988,-.3175678,.2526223,-.6922238,-.3941785,.3899048,.4922637,.1188233,-.2990945],[-.1005249,.4439308,.0455462,-.0993788,.7125607,.2166247,-.0074082,-.1653154,-.3698766,.1275653,.4458093,-.0960442,.3547916,-.2776827,.596191,.4256987],[-.3641767,.7553516,.6885951,.4907921,.4462284,.4511011,.4659937,-.1245938,.1966098,.0128166,-.5180827,-.4628225,-.3457336,.3378679,-.1426523,-.0535264],[.4465524,.1276193,.4013253,-.3704044,.0054907,.1370293,.1799953,.2636197,.6523801,-.7105284,.6548272,.0569034,-.6435372,-.683357,-.17949,-.6100671],[.5008995,-.5757768,-.5421467,-.0498347,-.3891805,.087463,-.6275354,-.0098468,.2997028,-.2580363,.2613348,.0824198,.3921906,.386812,.2249466,-.1615983],[-.0104451,-.0340685,-.3398156,.5537422,-.6393664,-.012077,.6337961,-.1683618,.0979235,.2014717,-.470372,.725414,-.1655836,-.3351408,-.1334547,.0522519],[.2580199,.1184473,.4518516,.0573402,.2997808,-.4031125,.4497129,-.1156424,-.7466507,.4012905,.6060377,.51385,.189818,.2320521,-.5805376,.2705933],[-.4929385,.345301,-.3409927,-.3985554,.3326731,-.56057,-.2768299,-.0684255,.1345617,.5974541,-.2411376,-.0050864,.1172551,-.5523597,-.6679586,-.1931097],[-.3370857,.1417474,.3601646,-.5907148,-.126563,.5739321,-.1310725,.5277491,.303466,.2977389,.0226173,.6151113,.2015571,.5325346,.1522156,-.5092135],[.2397402,.081113,-.1163959,-.1708984,-.6361269,.3497116,.2709063,-.6169979,.0926773,.2183211,.3825437,-.6270346,-.4078713,-.6306463,-.0101821,.5564394],[-.634557,.470335,-.2469728,.5148011,-.3968858,.1858024,-.3139571,-.1327776,-.265602,-.333956,-.3556977,.2875316,.2252174,-.0297998,-.0917207,-.182051],[.4677147,.4893213,.0092436,.1019331,.0283566,.530783,-.3856156,-.7500077,.3694591,.3871175,-.5985194,-.067409,-.105945,.1109704,-.0171767,.1353727],[-.2604411,.3005458,.2371743,.6020106,-.6452711,-.5766949,-.1053134,-.3425286,.2786857,-.3803073,.0228081,.4280169,-.2422654,-.3882512,.4098942,.4206526],[-.0830259,-.3016787,.2882566,-.2979622,.163809,-.404983,.4797237,-.2530744,-.4655103,-.3761971,-.4915653,.0984351,-.5141784,.6223966,.1758858,-.5413508],[-.6386414,-.4785582,-.5470857,.3495983,.448192,-.4348483,.2646394,-.2172925,.612735,.0140009,.4242769,-.5952765,-.1955498,.3545058,-.1640992,.190142],[.1777389,-.3771177,.2904846,.7824867,-.3728851,-.22798,.5436245,.4870267,-.2835495,.3090652,.2765775,-.4034926,.3861798,-.1748706,-.0883106,-.6155712],[-.4153667,-.4900448,.3435644,-.5118881,.0107971,.2798936,.2888024,-.0594295,-.3493699,-.7015925,.018614,-.3240776,.2665643,-.104544,-.915514,.0020193]],"0/Q":[[.2924556,-.0882871,.2859115,.4797325,.0990261,-.1398823,.3286018,.1074009,-.5744484,.160228,.2420924,-.3865549,.2253023,-.3057154,.1041184,.4181924],[-.1676682,-.3437998,-.0750495,.5820274,-.3345333,.4214519,-.2087758,-.0530754,-.067659,-.1662206,.2846477,-.1116804,.3190777,-.3181411,-.3018957,-.110273],[-.1834033,-.3911299,-.2045771,-.2333348,.4455071,.0470202,.2837511,.0516832,-.3484426,.240427,.3801878,.2240229,.047792,-.3420283,.0710427,.1588376],[-.0022719,-.0875723,-.172757,.2778912,.1039316,.4419091,.2312665,-.0542423,-.3271545,-.0073735,-.1957706,.3128576,-.4105258,.0711588,.002709,.1983819],[-.3847207,-.2279622,-.1471014,-.2726242,.3782435,.2621875,.3029917,-.2364557,-.0939678,-.1783042,.0957118,-.4544546,-.0098503,-.1682244,-.2077794,-.0553879],[-.2871235,-.3244183,-.3317665,-.1646424,.0320248,.3107369,-.3414706,-.3215996,-.2273065,.1491905,.1891909,-.1622837,-.2028933,-.0931132,-.3329976,.1709719],[-.4298692,-.3467346,.0621557,-.3441395,-.5063599,.4467686,-.0984862,.2286055,-.137482,.361287,.4032836,.0552653,-.0818319,.574319,-.0928575,.2564007],[.3117316,-.0741164,-.0035378,-.143948,-.1585743,.0692755,-.2260858,-.2000218,.2008944,-.3298348,-.0430026,-.0021175,-.1855094,-.1083478,.2312889,-.0213711],[-.1140448,-.454862,.2938289,-.2085123,-.4385271,-.1932857,-.2410347,.221341,.1903588,.1810416,.4748807,-.3906806,-.0711766,.3352563,-.1713947,.3516439],[-.0207407,-.2250458,-.0768465,.2153984,-.1403276,-.0373066,-.2297766,.2103027,.2268657,.3005939,.4952524,-.1154244,-.1406729,.1312815,.2358257,-.1198167],[.2086612,-.1897106,-.0841156,.1858634,-.3204669,-.0642821,-.0486673,-.311924,-.2582181,-.3325194,.356751,.0033761,-.2003247,.0761318,-.0445783,-.3412811],[.1715783,.3308288,-.3808034,.2386778,.1865427,-.1990383,.3777868,.3558949,-.2374071,.194788,.1588669,-.0622012,-.1473649,.2831499,.3295494,-.0103878],[.367013,.2590043,-.1060801,-.2025534,-.2573654,-.1245247,-.0366843,-.5098797,-.3295622,-.1839528,.3973656,-.2272883,-.5220507,.0137054,-.1198249,-.0734648],[.1027206,-.3413366,-.3855555,-.3552734,.5019028,-.2397,-.2067182,4302e-7,.036352,-.1355222,.3568365,-.1983082,.4596526,.1061447,.125019,.0913459],[.0539103,-.205341,-.2137503,.0637052,-.2205356,-.3936453,-.0850795,.0170642,-.1195396,-.2174671,.4551589,-.0522967,-.3024821,-.3079077,-.3780734,-.288056],[.261777,-.4081918,-.195037,-.2892633,-.1968427,-.4352774,.1257154,.0445151,.1926043,-.1847732,.4429813,-.2111227,.0130484,.1432305,-.3303973,.0214926]],"0/K":[[.0623909,.1436659,-.4334257,.501762,.0460515,-.2806773,.2641828,.3075803,-.1970754,.0140733,-.3233965,-.211549,-.1896844,.1639811,.1293558,.1005368],[.0798367,-.1110959,.4406185,.0184196,-.2258487,-.3623016,-.1281524,.1961895,-.2364159,-.4429702,-.0278901,-.0939559,-.1754374,.5594955,.1283748,.3777783],[.114959,-.0689208,-.0016356,.3895628,.1632968,.2561799,-.435841,-.1216863,-.3139123,.1796719,-.1760155,.0837029,-.090804,-.0295841,.2983139,-.022335],[-.0266534,.1556484,-.1568876,.4636309,.2361061,-.3823265,-.2515916,.4293242,-.4282903,-.1707378,-.1451651,.0799563,.0024694,.1161382,-.351772,-.2876669],[.2510331,.0662977,.1154699,-.3686435,.3447753,-.0703743,-.2826684,-.1925762,.0416857,-.2867572,-.0979959,-.0835991,-.2409634,-.393923,.0812626,-.4304582],[-.0883463,-.1436703,.0815724,.2115875,-.2664638,-.5688619,2921e-7,-.0583007,-.1130356,.0138303,-.1196415,.0587775,-.3540489,-.3646842,-.0985222,.3225497],[-.1290125,-.0112346,-.2510326,.2618565,.2645945,-.1417679,.1697997,-.1323401,-.0671642,.2658839,-.4938808,-.0181617,-.2712606,-.2248039,.0735967,.062096],[.0462622,.2175003,-.1462072,.1106366,.0627736,.4005702,.1577618,.0493083,.1530656,.2091104,.2361045,.0556488,.0538868,-.1779521,-.2155905,.3263779],[-.2320753,-.0673551,-.1130018,-.1905345,.2237619,.1357327,.0689584,.4367164,.3004372,.2663209,.1105579,-.1492294,-.1320827,-.0159828,-.022148,.0841357],[.0104902,-.1012242,.4350909,-.2194299,.1584671,.3326471,-.2108357,-.0473105,.019509,.1091373,-.0248447,.0236684,.4342446,-.3359136,-.2605895,.3930604],[-.2633627,.1896755,.2619028,-.0241343,.4003438,.3993538,.1332896,.2367866,.006189,.3037024,-.3421067,-.1598035,-.2458224,.1348108,-.039264,.139231],[.098815,-.3454538,.4851793,.3641286,-.3107716,.0386931,-.1899446,-.426068,-.2551778,-.2302378,.113334,-.1938877,.0211838,.4063911,-.0900558,.2761182],[-.1579727,-.4162887,.4566603,-.2767485,.4571658,-.3939295,.2281627,.0339097,-.3377678,.0409217,.0366802,-.0456849,-.4675054,.3253118,.0052171,-.1637051],[-.0109211,-.1691369,-.0457257,.0183199,-.1366945,.1193807,-.1218842,-.439104,-.0362282,.5246211,-.1077446,-.0179766,-.0435752,-.0320074,-.2171416,.4792516],[.2607884,.1371476,-.1259638,-.1941494,-.4451676,-.0878633,.0950724,-.1987506,.1829549,-.3610105,-.2815748,-.1862088,-.4015189,-.1054923,-.2518906,.3494708],[.0512858,-.0723609,-.2402404,.0425725,.0277836,-.3250679,.4274834,.1687598,.3535085,.1608897,-.3311424,-.1991477,.1680859,.1061259,.0251464,.3644959]],"0/V":[[.2773757,.1540836,-.0122001,-.3070711,.3391027,.1721257,.2217989,-.2314887,-.1197075,-.4077513,-.3430616,-.2252474,-.1395506,.2076714,.2639532,.490551],[-.3457317,.0181347,-.3467425,-.3313219,-.3025486,.3783001,.258732,-.2050224,.182483,.1032111,.1118814,-.0450774,.0290834,.0657069,-.1324205,.2158683],[-.2219694,.0485142,.0362781,-.2061042,-.3204305,-.2123543,-.1645163,-.2852857,.0676444,.1375307,-.1626616,.3147651,-.1415811,-.0144238,.0969158,.1593993],[.3383783,.3398006,.2160711,.2958355,-.4600242,.3988448,.1032307,.2968842,.0915755,.1841459,-.3047823,.158687,-.542483,.2725492,.2885705,-.2437426],[-.2650955,.0618526,.404955,-.3431583,-.3208431,-.3033533,.3166692,.291728,.2195686,.1984196,-.2821013,-.1401775,-.2603928,-.3173189,.1865139,-.0728924],[-.2355306,-.0016756,-.0224582,.0045105,.2352735,.1635971,.132293,.5138649,.1781224,-.4105465,.2458584,.0493368,-.3012775,.343173,-.1626352,.2455765],[.4509727,.1291349,-.2258341,.3765147,-.1341549,.1583599,-.2443507,.0521372,.2094054,.3059925,-.1329517,.2238157,-.3119954,-.3061351,-.0912562,.240272],[.1729607,-.2890503,-.3772508,-.0266209,.0938017,.1370362,-.1932107,-.1473053,-.3227503,-.2262765,-.1508974,.0282065,-.3653332,-.1756426,.30253,-.2913256],[-.0436457,-.0386106,.043622,-.1214566,-.3089314,-.2021713,-.1901091,-.143022,-.2958754,-.1150401,-.1994368,-.0960063,-.2294241,-.0474705,.2200284,-.3765954],[-.1829524,-.0631921,-.2484958,.2468212,-.0552067,-.1880609,.2275024,.2493851,.1866462,-.03793,.2373684,.0793587,.3487194,-.3739623,-.2712936,.2931003],[.1218368,.2944873,.4027159,.2006263,.087213,-.2453049,-.4039535,.2316555,.3604677,.2715795,-.2563689,-.0330617,-.2682464,.1319557,-.3871842,.1522951],[.1189696,-.1346244,.0677797,.3696809,-.1511434,-.1362405,.3519994,.3242439,.1972123,.2071887,.0319973,-.0105729,-.2659803,.414974,-.4191754,-.3828297],[.2023675,-.3548555,.4664669,-.138379,-.2855477,.1684721,.0042974,.2287114,.0036356,.2751032,-.1474894,-.1192668,.3426219,-.2995044,.1869771,.1684287],[-.1821505,-.045529,.2255682,-.1859695,-.3427661,-.3008228,.1834199,-.003735,.3349608,.1006088,.3216321,.2094366,.1689873,-.2932276,-.4546815,.3775222],[-.0959716,.3928678,.0044238,.0109494,.0406023,.1596478,.326513,-.2563633,-.3614797,-.3438209,-.1284796,.0581777,-.3849365,-.171141,.3473172,-.3611037],[.2121048,.3347978,.4211123,-.214659,.2942345,-.3889559,.0817243,.1581493,-.1200185,-.2160591,.29781,-.0831061,-.1811775,.0050979,-.1989439,.3581168]],"0/O":[[-.3869755,.1468399,.099025,.358043,.0733519,.3334874,.0786227,.0151127,.2957125,-.1052181,-.0821827,-.1359162,-.2834199,-.1760852,-2064e-7,.348633],[.2529203,.2652115,.2760062,-.269221,-.3624239,-.2874467,-.0823431,.005804,-.3598299,-.3095435,-.1613033,.1243442,-.4103655,.248176,.0590334,.3908159],[.2025942,-.3505713,-.0030547,.1634631,.1669041,-.1193551,-.0269588,.1977815,.0420659,-.3999287,.0689435,.1501454,-.1063735,-.3049943,-.1172532,-.3217343],[-.2079577,-.2527573,-.3989609,-.3955651,-.2625398,-.1253029,-.2476512,-.2950652,.2053563,-.0126806,.4876228,-.1152384,.0307151,-.206923,.1940878,-.2827015],[.3794963,.0532153,-.1853354,.3122333,.3422123,.0636281,.3964872,.1744273,-.096237,.0113225,.0187357,-.4085033,1337e-7,.2472135,.2810119,.3289791],[-.2738121,-.0443245,-.0556869,.004076,.2115516,.1076668,-.0261889,-.0410436,-.0786721,-.1225446,-.2400374,.1346571,.1652292,-.0802284,.0985052,.096787],[.2636385,-.2070082,-.1051413,.0726479,-.0882832,-.2499159,-.0946545,-.029944,.1735934,-.2423023,-.1271357,.216315,.351883,-.1501734,-.3880215,-.113153],[-.1025496,-.1252895,.0039223,.3732399,-.471618,.1521857,.0982496,.2793997,.0168387,-.3102483,-.261329,.0298162,-.0306573,-.2248017,.1909457,.0535813],[-.1855835,.1214039,.040665,-.2282336,-.3330794,.4901942,.3915276,-.0702069,-.3145326,-.1892549,.2633743,.3375414,-.179626,.2035668,.2198411,-.127107],[.2350461,-.331865,.3520837,-.2704463,.1657932,.0809131,.2741969,-.2487075,.1820181,-.2499241,-.190316,.0280338,.0878913,.4369742,.0805663,-.3429083],[-.4768669,.3500507,-.0189996,.0180789,.2960085,.3453464,.2115355,.2069927,.2718536,.2521016,-.0613542,-.3695595,-.3146452,-.0063902,.2613934,-.0636465],[-.0123393,.0119696,.1825708,.1062919,-.1017598,-.3353125,.3805333,-.3437718,.333657,.2990542,-.3091048,.1363957,.0309186,.348197,.2209844,.3872392],[-.1330656,-.4022067,.0241158,.2029037,.225312,-.36505,.0425106,-.3213685,-.0229212,.1915435,-.2173873,-.2982602,-.2441512,-.1017336,.1430731,-.3111991],[.3461295,-.3850314,.1219366,-.0083334,-.1986821,.0500609,.2365486,-.2120101,.2504845,.0435104,-.0437923,-.1904307,-.2767193,.3103549,.0089747,-.2091184],[.30931,.126928,-.2004977,-.209772,-.36331,.1444749,-.2714362,.0627879,.2929805,-.1182237,.2020191,.0686045,-.4917308,.2308559,.2452405,-.0697562],[.2997395,-.1074279,.0510484,-.3801156,.3474939,-.4235259,-.3272818,-.0798214,-.0216516,.4142075,.0310418,.316762,-.12997,.4511997,-.1400975,.0391042]],"0/gate0":[[-.0523433,-.2350021,-.2064933,-.0284857,-.2428851,-.3844186,.0674227,.0027782,.2955552,.2426371,-.1165684,.1226617,-.3292609,-.146975,.3392899,.2662607],[-.3708432,.1516161,-.2894319,.4074011,.2947047,-.0817173,-.1072782,-.0589967,-.0342897,-.1300531,.2068515,.1268665,-.3742829,.2684194,-.2428982,.3913006],[-.0818774,-.3060703,.4406194,.3469791,-.0752423,.1130607,-.4283417,.2435179,-.3407792,-.1756507,.0548137,-.2722372,-.3601798,.2079021,.1551397,.0498238],[-.303594,-.3982211,-.2118455,-.1598316,-.0176879,.0665168,-.0123687,.3962429,-.2354733,-.0628074,.0045829,.1799921,-.2685437,.2445118,.2485582,.2885835],[.2597565,-.3163727,.0182881,-.0424292,-.2842421,.244847,-.0920141,-.3618947,-.2846721,.476996,-.169594,-.1052694,-.4662253,-.1027789,-.088228,-.0269163],[-.2591975,-.0584044,.1636771,-.0230117,-.3092763,.4173901,-.1937386,.0351706,.3083234,-.3221684,.3834868,.1089633,-.1900962,-.0420304,-.3498427,.3606935],[.2606812,.2777946,-.4154539,-.2866479,-.0506411,-.2343811,-.0957836,-.3073943,.0785059,.3572203,-.04886,-.0031589,.3527474,-.0743794,-.0082897,-.4213986],[-.1488902,-.4824534,.3430633,-.2966465,-.2235111,-.390939,-.0327732,.3497477,.2017563,-.2765207,.1123011,-.3746359,-.1032503,.230339,.1476049,-.2819735],[.3418659,.3344087,.2672457,-.153545,.1330062,-.2502688,-.3687302,.0683709,.2054496,.0779691,-.2090472,.3028631,.0080744,.2025286,-.1561406,-.1450207],[-.0655296,-.4470968,-.1071958,-.3412495,-.1497519,-.5341044,.2037051,.1249038,-.0605708,-.3183661,.2314729,-.3191686,-.0663815,-.1141786,-.481999,.1714818],[.4479431,.5178575,.2106008,-.3131679,.3578986,-.0190777,-.3537788,-.2901839,.4992229,-.1928277,.2660632,.4718654,-.4060114,-.3733949,.2298926,.3609046],[.3941899,-.1506202,.4180063,.0263739,.2784824,-.3023744,-.3236616,.0866147,-.4376337,-.1320113,.032265,.4074471,-.160208,-.1438804,-.0040106,.2427789],[.0737896,-.3171896,.1263274,-.1958406,-.0295011,-.4062316,.1745224,-.3621603,-.275592,-.2049677,-.5317159,.2337633,.2501153,.0899736,-.0428408,.1035246],[-.3629831,-.3336521,-.3067164,-.0792351,-.055265,-.0157848,-.1213229,.416321,.2511573,.2647093,.0725671,.2904911,.0042373,-.2853402,-.2030546,-.450233],[.1735615,-.0253299,-.2992404,-.2893038,-9879e-7,-.2021473,-.0120843,-.1237663,-.2650655,.2822094,.2875387,.168103,.1692568,-.2523335,.1516784,.1493285],[.243254,.323657,-.0755754,-.0537259,.0976245,-.3117285,-.3056439,-.0329677,.4301677,-.0461309,-.3661034,-.0295408,-.1337114,.0597863,.1430465,.1707177],[.2416983,.108949,-.1858859,-.0099849,.2831884,.2216837,.0310746,-.4546333,.111096,.1195103,-.1728497,-.4385693,-.2504332,-.0849224,-.093954,.4465747],[.1554287,-.0561384,.268633,-.2095818,.230186,.3552291,.0420026,-.2679808,.0660869,.204215,.263001,.036948,.2538574,-.3699657,-.4262455,-.2984927],[.2567335,.3729796,-.2135323,-.032394,-.3912158,-.2393615,-.2248398,.0399529,.2915051,-.3548208,-.048212,-.1654966,.2106876,.080282,-.2204942,.2095306],[-.1148907,-.3546161,.321717,-.0818895,-.1918572,-.256194,.2089483,-.1574021,.4076686,-.4137022,-.1122177,-.3504333,-.1132836,.1224712,-.0435805,.2614001],[-.0500282,-.0859848,.4323399,-.0127279,-.1236584,-.3810337,-.2319778,.387808,.2329773,-.077627,-.1591781,.0880809,.0540904,.2635775,.5779793,.188664],[-.2394854,.2127287,.09048,-.2984762,-.3783453,-.2091289,-.2506743,.3327295,.3598381,.2220968,.0322249,-.3584798,.0754907,.2831295,-.3324674,.243196],[.1737961,.1890279,.1450981,.3272375,-.1698404,-.1113182,.1892735,.4372511,.4180773,.4194673,.0810111,.0705978,.0375108,.0487708,-.2195373,.0137172],[-.3125814,-.1724015,.4027862,-.4364642,.2177693,-.3164803,-.1908061,-.2009888,-.029481,-.1559711,-.2922705,-.400234,-.3358673,.1842349,-.0864221,-.3086969],[.3529145,.1355706,.2813224,.2535682,-.3269173,-.3529399,.0537608,.3434378,.2500678,.0508227,.4543409,-.0729779,.2904792,.3787822,-.2721078,-.170164],[.224303,-.1443133,.406808,-.2758648,-.2094948,.3243801,-.0122631,.096545,.3264918,.1653011,.2175985,-.1662024,-.1854015,.1078813,.3764041,-.3338482],[.1037646,-.0909865,.0150342,.1123543,.1467904,.368846,-.3411699,.0766344,-.0594715,-.0239336,.0497429,.0827786,.2428107,-.0836149,-.1612527,.2132644],[.4061311,.2980117,.1884546,.1200728,-.2480327,.1035716,-.0415159,-.1756229,.1751905,.3186126,.4083539,-.183632,-.0216586,.3658862,.3555154,-.2003211],[-.3847486,-.4494583,.3816021,.3689579,-.2505206,-.1384148,.3987807,.4603063,.1285118,.2796715,.032724,-.1427253,.0277241,.1708716,-.2400394,-.3513158],[.1878418,.3736698,.0590392,-.2959705,.1260848,-.1019521,.0673161,-.1053288,.4034034,-.3282683,-.3942537,-.2704871,-.1380793,-.0159631,.2656284,-.3167456],[-.030045,-.0686634,-.2357017,.1296718,-.316892,.0442372,.0281014,-.0769582,.1221788,.2746296,-.1806107,.123677,-.0855973,.2774206,.2310299,-.054372],[-.364981,-.1894691,.3070463,-618e-6,.3940486,-.2449076,.1693939,-.2569748,-.1451952,.1829119,.1067443,-.3205869,-.1843501,-.0734091,.3640059,-.4941657]],"0/up0":[[.1479152,.0706501,.314574,.180437,.0016262,.431059,.1229602,-.3649017,-.2366672,-.1594027,-.2621334,-.0846811,-.209628,-.1744965,-.1591472,-.4044942],[.0453183,-.0272922,.2405036,.3162063,-.2321067,-.0837254,.1860326,-.1232847,.3070423,-.0185358,-.1177712,-.3666503,-.1496496,.3204582,-.1002291,-.4724751],[.0511999,.0168062,.438993,.1766916,-.263766,.0424401,-.0553475,.1666651,-.3411681,.2113641,.1667261,.3022228,.0970263,-.4073806,.2620802,-.3555847],[-.0714845,.2999258,-.0481124,.2790105,.0234077,-.0979689,.00916,-.282402,-.0492864,.2961972,.2071678,-.4259503,.3833076,.2136919,.0608857,-.211999],[.3783745,-.2253814,-.2786296,.327234,-.1485369,-.2039107,-.0501123,-.3875007,.31544,-.3990196,-.0334157,-.0707085,.265803,.4181063,.1471501,.3563225],[-.1566338,.4600044,-.2462885,.2213797,.334111,-.311884,.1465338,.2591369,-.0615907,-.3733358,.1565827,.2610659,-.0439877,.1094569,-.3444707,.4386658],[-.0123758,-.3382703,.05972,-.2334557,-.2751918,-.083811,-.4376329,-.0504427,.449024,-.3010789,-.1266056,.0127317,-.2166771,.0952532,-.0919924,.0318571],[.3232393,.3587127,.1991483,.1365788,-.2203925,.3128254,.0303988,.0316679,-.1338505,-.2619644,-.2513374,.3751376,-.3074089,.2072539,.5406294,.3003373],[-.0365269,.2129645,-.2593967,.1520909,.5390895,.4743557,.0812822,.166777,.1383258,.2116726,.1470504,-.317081,-.3819458,.115722,-.3563823,.3672258],[.4452989,.1995488,-.1288805,.3580368,.116071,.4142692,.1372385,.0918441,.3311575,.1938926,-.2625622,-.0095304,.1063811,.1774881,.1297787,-.4569911],[-.0522368,.0340415,.1171138,-.1673721,-.2358005,.1967671,-.3417004,-.4300862,-.0822444,.2009706,-.3799735,.0406409,-.1937028,-.3132949,.0987056,.0274273],[.1940671,-.4120804,-.3945579,-.1926499,.242326,-.088195,.0856485,.1412248,.3074114,-.1356556,.2484732,-.1758363,-.1433826,.0897813,-.2713993,.2216881],[.3803239,.4074095,.0154891,-.1347327,.0950006,-.3698811,-.1949059,-.4327654,-.228533,-.4601851,.4093742,-.1120827,.066817,.2172436,-.1596034,-.1611067],[.3009931,.2666723,.3005355,.0321144,.1378116,-.3044949,-.357097,.1541325,-.3291853,-.335693,-.1395415,-.5684416,-.1377901,-.2541557,.0039723,-.017978],[-.2742011,.1845387,.2376418,-.0475918,-.2287086,.1755015,-.2626616,-.0279239,-.2549822,-.2010249,.0889084,.1848735,.3048685,.0795347,-.0411627,-.2045967],[.1493811,.1081482,.2150772,.23994,.5296744,.2656989,-.1129499,-.4314711,.323974,.1725984,.2894421,-.0235047,.5057668,-.3852617,-.2585203,.1822045],[-.1665139,-.0408662,-.2195863,.3316373,.3015229,.2910719,.2515174,-.3569942,.0829136,-.0059788,-.2031627,.5229901,-.0481398,-.4826201,-.0530315,-.207791],[-.050016,.4708833,.0587255,-.3513863,.2595862,.3207164,.2531612,.2417004,.3645086,-.2904846,.2721233,.3872361,-.0429467,.2042427,.3053978,-.1352696],[.3011462,.2445567,.0575067,-.2390858,-.2461607,.240961,-.2613808,.0145047,-.2063883,-.2254026,-.2821058,-.036595,.1046646,-.1269647,.3765799,-.0300128],[-.197597,-.4558145,.2459701,.4291114,.1384354,.2242163,.0975623,.3264458,.2824967,-.2071351,.4312464,-.0239556,.4003879,-.2966589,.2422144,.4053257],[.2131355,.1216561,.1190898,-.1797216,.1284216,-.4833042,.0268078,-.0775503,-.1915369,.3898106,.0198437,.3816562,-.2181694,-.4196997,-.3225745,-.2752537],[-.1660252,-.0028379,.0571206,.1916722,.4015485,-.1641114,-.0136853,-.2382672,-.2138547,-.1705707,-.431644,.1553366,.2648893,.142705,-.0501052,-.1241974],[-.0671722,.0457062,.5194566,.1355009,.0258754,-.0915293,-.3775746,-.2192438,.2779336,.2101633,-.0982676,-.2090207,.219986,.4188558,.0260396,-.0734661],[-.4725496,-.3322529,.0677018,.1065549,-.1337258,.3201381,.3307169,.1668687,-.4213204,.4631973,-.3582006,-.3927426,-.0456948,.2710115,-.1492924,-.1434935],[.1568814,.0042075,-.0649425,-.0728652,-.1327816,.0700185,-.1147559,.1447774,-.0647465,-.1109004,.189812,-.3736163,.3144928,-.0132998,.2184446,.5323106],[-.0663945,-.0159453,-.0024279,-.0421486,-.2777606,.2973321,-.041088,.0921332,-.0743299,.4040547,.029109,.2938996,.0939288,.2856125,-.4424568,-.3971282],[.3240102,.1055046,-.2195131,.4221815,-.3825191,.0985866,.028374,-.008068,-.0526693,-.3230818,.2146096,.1309311,-.0625961,.3029071,-.0121536,-.0987093],[-.1564032,-.334286,.1687805,.0589546,-.375986,.025594,.3697309,.4378989,.3247118,-.277742,-.0380372,.3572971,.3622919,-.4215004,-.1606907,-.3214808],[.2729919,.405071,-.0359444,-.294916,.5447737,-.0398086,.0243765,.2113738,-.3216585,.1102572,-.0657394,.3025143,.3276794,-.3009361,-.6334779,.0568101],[-.1342547,-.3784678,-.268737,-.0058911,.0337632,.3787968,.2716245,.4147537,-.1384606,.1414719,-.5341732,-.3685335,-.1308686,-.2692252,-.0031426,-.319194],[.2127149,-.3356674,.3318387,-.1727013,.0139183,.0206767,.309627,-.0740003,.0828028,.3338132,-.1524595,.3771494,-.4329162,.1475405,-.2264637,-.4877347],[-.3584111,.2944488,.1009955,-.4275393,.2655542,.2490038,-.281847,-.352392,.0267426,-.1295266,.3383555,-.1256984,.1606715,.3380038,.020628,.3228739]],"0/down0":[[.4005736,.1793748,.1196753,-.0728555,-.0440365,.1498712,-.2948261,-.117099,-.0343604,.3162589,.1327971,.1925897,-.2986838,-.2627028,.1811593,-.0970003,-.1011277,-.1341665,-.203946,.1259384,.1028397,-.1470377,.1291152,.1492919,.166547,.0285739,-.0448445,.1415294,.1279646,-.0285225,.0741241,.1776166],[.2746465,-.0991689,-.1648081,.0971844,-.2485239,-.2642868,-.0316456,.3089702,-.2758318,.1124538,.1476816,.226843,.1527162,-.1129281,-.0050061,-.2577878,-.0762879,.0323787,-.0345041,-.2011071,.0818029,-.0788268,-.2556643,.2597742,.2631639,-.131978,-.0771009,.2832122,.2836851,-.0269357,-.1096033,.2966247],[-.3354016,.2149432,.001121,.1405146,.2947116,.0878677,-.1655355,.0974059,.1496508,.2738316,.1093105,-.0345259,-.0234095,-.2865977,-.1360844,-.1997297,-.2441396,.0513595,-.1036546,.0543605,-.2177082,-.1279729,-.1044956,-.1438191,.1520068,-.098526,-.1210449,-.1613937,.21401,-.0217487,-.0192211,.3066266],[.0535048,-.175036,.365224,.1875885,-.1991476,.2131426,-.044326,.1516944,-.1114612,-.3032439,.3250116,-.0594443,-.2361831,.1922374,-.0979091,.2399729,.208577,-.1474973,.1624703,-.2752082,-.2708072,-.2099065,-.0949089,-.0756702,.0299836,-.0681525,-.0903822,.1843416,-.0119259,-.2759594,.1064438,-.0233354],[-.0153267,-.0287584,-.4073409,-.1450605,.2631878,.1983354,.1234133,-.2323771,-.0966929,-.0571078,-.1683181,.1012793,-.2291831,.034823,.1511904,-.2719414,-.0861963,-.4277639,-.1132576,.2278681,.0983816,-.2140449,.1716596,.317423,-.0178708,-.0773979,.0535492,-.0373191,.0182756,-.2932702,.2749002,.0047335],[-.0988866,.1899571,.2109446,-.1445885,.087096,.1320339,-.0551456,-.1101986,.018218,.1281076,.2711452,-.2056214,.1701423,-.1160317,-.0740098,-.2947106,-.1216187,-.0165103,.3437493,-.2846672,-.0224392,-.3611716,.1076628,.385826,.1979827,.0678859,-.1901297,.1960646,-.0333053,.1129482,.2468368,-.1319939],[.0075584,.3021467,-.0329466,.2633864,-.2239983,-.0883416,.2568866,.1147361,-.1446853,.283233,.153578,.2483153,.2845587,.0153536,.0165844,.133762,.3322127,-.1649865,-.3481379,-.0379156,.2580238,-.1173193,-.0052734,.1622238,.0707182,.1408958,-.0727709,.1989128,.1995548,.0825931,-.1042068,-.0452591],[-.3834176,.0340516,.1175397,.1270363,.1736074,-.2051732,.1626554,-.0109711,-.2315126,.0980188,.2180709,-.0298902,-.1064593,.2456924,-.2394414,-.214677,.0493146,-.1922207,-.1754653,.3156525,.2034459,.1226526,-.1137678,-.3114017,-.0544406,.1622462,.2261758,-.3833468,.184618,-.1962515,.1299068,-.025186],[-.0659577,.0423287,.282109,-.1752855,-.3348852,-.2450369,.0201827,.068632,.0573233,-.1144082,-.057797,-.072933,-.1252426,.1094287,-.2215373,.3278907,.1117435,.0617459,-.2034123,.1902675,.2450202,.042509,-.2570956,.3185871,.1547274,.3334165,.0881513,-.0802667,-.099206,.073556,.0999473,.2782162],[.2069881,.2562329,-.0085062,-.2710663,.1203472,.126183,-.0456056,-.063117,-.1431788,-.3478233,-.2018617,.3459705,.2885404,.3046505,-.0919521,.0353514,-.2080131,-.1035397,.1115034,-.0515561,-.2566252,.1317147,.3055352,.2723402,-.1196959,-.1686271,.0831063,-.2924416,.0161535,.0859519,.2970346,.0299783],[.1272677,.3109942,.2018161,-.0172402,.2004252,-.1115957,.1067335,-.113331,.0598588,.0248195,.3461955,-.1811274,-.2555083,.0048837,-.0403013,-.2285876,-.0272173,.2403077,.0152174,-.2427588,-.1835202,-.0681572,.0672256,-.248524,.2897702,-.1364629,-.1453428,-.0210125,-.2595287,-.0479727,.0245347,-.0625827],[-.0221084,-.133018,-.029287,.0555045,-.1077679,.1239221,.0358918,-.2502932,.1435408,.0747278,.4342918,.02384,-.1713909,.2615253,.0959084,-.2173379,-.0560857,-.2298468,-.1295715,-.1819046,-.1654217,.2289827,-.2051887,.3745837,.1590119,.1807832,.0191435,-.1600519,.1735867,.262601,-.2287956,-.1490067],[.1530989,.1032943,-.2006667,.2125092,.1697516,.1141541,.1398064,-.0972557,.0667393,.0159524,.0315232,-.2090902,-.2520537,.136972,-.0170067,-.0177667,.0258581,-.123965,-.010129,.0055358,.4250723,-.0281667,-.0139283,.0361929,.1022223,-.1543721,.2734799,-.013061,-.0580915,.1985959,.1026933,.1016146],[-.0632126,-.0539735,.0916539,.2436961,.1665521,-.1284119,.2574491,.1922624,-.2811297,.1341391,-.0904152,-.1661751,.1619925,.2720617,.2659344,-.2854586,.36153,-.1614264,-.01213,-.2809645,.0968923,.0289067,.1337298,.0642551,-.3480679,.0521463,-.1405635,.147929,.3198388,.0612055,-.374602,.2117836],[-.174584,.0442711,-.1845874,-.1586573,-.423702,.2748835,.268481,-.0390529,-.2332698,.0941677,-.0327922,.2640809,-.2635703,.1104829,-.0814546,-.2633482,.0419181,-.3100879,.0162223,.1775913,-.0882643,-.1331143,.0998831,-.0053225,.2323547,.1031847,.1428122,-.1733964,.1147743,.2820208,-.1347295,.0024041],[.0707046,-.18952,-.0059615,-.1363797,-.1718903,-.1590804,-.1795933,.2706189,-.3729258,-.2980977,.211481,-.0438714,.1738778,-.1776464,-.0877705,-.148803,-.0864326,.0423877,.1441145,-.0405702,.0050921,.1984322,-.0384032,-.1364248,-.1677762,-.2441096,-.1240996,.1315208,-.0440954,.0696815,-.1674213,.1098364]],"1/Q":[[.2385868,-.346027,-.3155711,-.1419386,.3084947,.1373444,.3898615,-.4228196,.2309028,.2722726,.0071777,.1228823,.1584801,-.2779331,.2233752,.0118696],[.2783968,-.2042167,-.0333741,.0334201,.1320465,-.1937511,.4659956,-.0246255,-.108376,.0496639,-.2668577,-.4003896,.0850664,-.0554828,-.0199941,.1209365],[.3405921,.538503,-.3107788,.2983756,-.0222698,.2814712,.0804983,-.6218222,.246139,.2478667,.3120214,.3876522,.0179435,-.2401243,-.2297723,-.0185861],[.0946913,.2344026,.1505595,.1783788,.3022728,-.0019023,-.0330049,.3084993,-.1102694,.5138183,.117497,-.152859,-.117162,.4085312,.1175092,.0968508],[.2390557,-.2094823,.150278,-.2043535,.475289,.194241,-.1221623,.0545854,-.4694746,-.3398517,.2045097,-.1325342,-.0077518,-.0388839,-.0336349,-.2631013],[.3153351,-.3009371,-.2683076,.4784868,-.1672839,-.4725212,.3393494,-.2572271,-.1534196,.3420284,-.3269182,-.3791116,-.0889639,.0899417,-.175581,.0944265],[.1860545,-.1690027,.1547919,.0242474,.0049553,-.1621927,.1533241,-.2959632,-.387604,.362273,.5502044,.2502253,-.0737957,.4374852,-.4702321,.0866925],[-.1411189,.3339084,-.2550243,-.2702316,-.0024399,-.372108,-.5194219,-.2299213,-.4554735,.021318,.1072191,-.1068037,-.2941312,-.1887751,.1182501,.1422196],[-.3178734,.3475908,-.4380968,.0642345,.419338,-.232299,.0943718,-.5119658,.1120785,.2695865,.2345695,-.0808687,-.1260476,.3649834,.1863993,.0247568],[.1389346,-.2809523,.1875946,-.2542255,.3300332,.2886006,.1193316,.3682311,-.4125422,-.204344,-.1818498,.0671502,.571866,.1430495,.0031153,.4574732],[.2881388,-.4775903,-.0369376,-.1855748,-.171122,.3911513,.0168578,.2610875,-.2947665,-.2319752,.3956702,.2140726,-.1882062,-.0207445,.4965121,.2989745],[.0787857,-.3021044,-.1578901,.1405276,.4168131,.3396811,.0296186,.4073382,.0896259,-.2686975,.4335242,-.3035662,-.0246988,-.3505945,.4238438,.0358468],[-.1961135,.2176742,.1060696,-.0023464,-.5779913,.0173219,.2554764,.0179066,.191902,-.1473182,.4932628,-.0444667,-.4099557,.0469883,.2900171,.0255907],[.5185376,-.2858451,-.6149405,.1649132,.1097826,.0090333,.2355033,.0831744,.0980334,.1604327,-.1968524,-.0753174,.1250884,.4359699,-.1935161,.2291959],[-.2529849,-.1936522,.4003236,-.2371889,.3112031,-.1485816,.0377802,.4562774,-.3879243,-.0524834,.5199011,-.0434106,-.0917892,-.3489396,.2311608,.2269588],[.2126539,.2485825,.4318119,-.4120549,-.0642001,.2041285,-.0708609,.0511025,-.4071263,.0496039,-.1529407,.2905793,-.0067961,.1153422,-.2621391,-.0628921]],"1/K":[[-.2157288,-.0752878,.0675184,-.1852664,-.1526985,.0715873,-.1285953,-.1164851,.1467443,.0660295,-.2646794,.1865703,-.3096171,.3470769,.4206377,-.2353763],[.2450572,-.0211544,.5458275,-.4067762,.4403357,.2323688,.1360764,.4598265,-.304639,-.2252818,.147712,-.3245548,-.2621487,-.1296848,.4476102,-.3710144],[-.2119828,.1208444,-.2220945,.1532993,-.4760034,-.446266,-.2390335,.1068963,-.2677424,-.0163676,-.2955885,-.0148961,-.2531911,.1445949,-.1382156,-.3783393],[-.318526,-.3846327,.2718145,.3570397,.5453339,.1067863,.2446236,.3554679,.200284,.0521364,.014139,-.0314416,.0356218,.1995938,-.4025185,-.4754204],[.0439946,-.1449828,-.2218735,-.2352474,.1612068,.3758209,.2469123,.1520873,-.5194222,-.2749292,-.1965274,.2734914,-.1292851,-.2837929,.0928444,.3797569],[.0552154,.0132078,-.0886978,-.0968809,-.0294169,-.2794679,.1160747,.1364992,-.2024693,.0425756,.5132239,.050606,.3721318,-.1557738,.33038,-.1736568],[.2712139,-.0500928,.4019194,-.1011854,-.0727993,-.0480187,.1063941,.5132564,-.1395711,.4863685,-.212385,.1044256,-.2576066,-.377049,-.1629342,-.1892003],[.0217015,-.183947,-.2381636,-.1729202,-.0036558,-.0664186,.0869548,.1511909,-.3233255,.2999491,.4061667,-.449397,.0238339,.2036558,-.1529329,.1616299],[.3153297,-.3474086,.1019496,.0915131,.3233979,-.4030734,.3496536,-.1130713,-.0499005,.2608569,-.2412303,.25697,-.3004263,.106529,.4174956,-.0285284],[.3194505,.0532173,.5203177,.3163536,-.1030026,-.3603778,.338979,-.283318,-.0863235,.5262723,.2740874,-.1102968,.1154392,.0448726,.1313732,-.4119606],[.1230291,.3167183,.2487552,-.0596342,-.0190182,-.5288133,.183979,-.0461568,-.0412164,-.6245296,-.4173149,.0650441,-.1082396,.1241764,-.3555922,-.3055412],[-.1727506,.095668,-.0999001,.2283558,-.3616107,-.49249,-.2286638,-.3392598,.1760371,-.0266005,-.3045788,-.283108,.1077026,-.2909018,.0015106,.2611543],[-.5114906,.433225,-.2611305,.2027779,.5935734,-.0995071,-.5210562,.3778152,.2865043,.0407839,-.20668,.2869828,-.4804335,.4087038,.4402521,.371792],[-.4091323,.120421,-.1488644,-.0849162,.5160291,.3971537,.2389017,-.4356688,-.0426564,-.1846085,.2911135,.1383746,-.0672679,.0217194,-.0331386,-.2408453],[-.3043444,.3148164,-.1008428,-.4992158,-.0564361,.0921152,.0048614,.2298286,-.0264502,-.2613608,-.1011342,-.1750428,-.482355,-.2201924,.3094486,.1226454],[-.0763381,.4608591,.2541735,-.2513752,.0798021,.2525668,.0332201,.4060016,-.0495048,-.347269,-.2011731,.5647607,.154415,.1572546,.2297186,.1982066]],"1/V":[[-.0705694,.155216,.0699487,-.2141501,.3317525,.4383196,.2972557,.1989157,-.1733176,-.423743,.2704657,.2723354,-.2064363,.2407153,.4478974,.1204038],[.0263453,.0681913,-.3003223,.2097606,-.0495729,-.4146485,-.1191027,-.0993956,.1929785,.3696815,.5275641,-.0607802,-.248162,-.3282723,.2570475,-.4039875],[.1671399,.1568146,-.0282728,.1922205,.2698624,.0487934,-.2026981,.109906,.0321341,.24561,-.2463491,.4611316,-.0212752,-.0874299,-.3133959,-.1879578],[-.0762327,.0231398,-.0591111,.2887867,-.4177309,-.0213274,-.0806927,.2795594,-.319159,.3194224,-.2615213,-.0952132,-.3532142,.3435236,.2557851,-.2514816],[.1287361,.0258401,-.1285909,-.0557975,-.2787309,-.2268303,-.1853672,-.2480919,.0872911,.1216851,-.2952539,.3968391,-.1458917,-.3372282,.3523669,-.2069662],[.0480127,.1310097,.1558798,-.3554969,-.1177828,.4047871,-.1625029,-.4234555,.0271828,-.1626389,-.3452399,.077534,.4946763,-.1779989,.1074924,-.2986299],[.0228127,.0413363,-.2457827,.1196421,.1621496,-.4271316,-.1933972,.4257352,.2427098,.4157455,-.0977765,.2291024,-.3499347,-.2257399,.5230011,.0440966],[.084243,.2281439,.1921469,-.2855327,.2238002,-.2484013,.4141387,-.0615924,.2465058,.0957234,.1687573,-.1660325,-.2308938,.0651611,-.4079908,-.3537755],[-.2569625,-.0807345,.2535792,-.131303,-.3117538,.0637958,.0544414,.2859347,.2488027,-.1035086,-.2814051,.3125878,-.2744378,-.0866951,.4318096,.217145],[.2885911,-.1119417,-.209351,.0957248,.3641231,.1724617,-.179964,.2507673,.1390568,-.0463648,-.380046,.0825426,.1430079,-.0023438,.1138954,-.4054671],[-.3027382,.1527314,.1179356,.0518279,.4271199,-.0889074,-.4310007,-.2514148,.3415609,-.369406,-.1666823,.1913552,-.2155851,.1157657,-.0387324,.0055715],[.1191847,-.2795922,-.328016,.0175572,-.1484783,.4123397,-.0923565,-.2985694,-.1838175,.4693401,.3781067,-.3476857,-.1840075,-.1340545,-.21698,.4650321],[-.089929,-.4170108,-.1108742,.0792172,-.2904042,.3949296,.2670652,-.1899659,-.104082,.2107967,-.3114201,.3171052,.3454565,-.421436,.4502707,-.172052],[.3047263,.0245911,.1277301,.3811151,.0926922,.040179,-.3534026,.1660767,.3766168,.3358234,-.4184401,.0352816,-.1411821,-.043613,-.0758908,-.329152],[-.4348572,.222615,-.1567679,-.1360578,-.3558507,-.3579307,.4769438,.1365763,.3549842,-.159915,-.2598213,-.1480678,-.4048876,-.2650065,.1370888,.1865169],[.2736016,-.0956102,-.1547091,-.2021434,.346883,.2141533,-.2323475,.2376931,.2736492,-.0147811,-.294232,.3696355,-.0376246,.2752786,-.1423707,.1798079]],"1/O":[[.1303873,.2348656,.2999706,-.465547,-.0186864,-.2100973,.2421375,.4018502,.1317787,-.1478935,-.1469662,.1096066,-.2284938,-.1933283,.4340843,.0547729],[-.2842051,.2268376,.3219163,.2381489,.0547848,-.0163179,.3533299,.1468246,-.1445195,-.1990105,-.0110507,-.0133605,.3096395,-.2797406,.4828257,-.2628851],[-.0227138,-.3126575,-.1636573,.0227796,-.2867106,.209386,-.2168906,-.403329,-.1449502,-.2536896,.1164806,.2843336,-.0366309,-.1840225,.373366,.1232131],[-.3101635,.3398537,-.0665922,.5013005,-.3330398,.2115612,.2151998,.0095155,-.1810709,.0910255,-.4172491,.4448507,-.0439752,-.2054643,.4291522,-.3884713],[.3912167,.4174414,-.1127616,-.1963486,-.1314811,-.2787638,-.0828271,-.342332,.4562185,.1429129,-.4107401,-.0795846,.2987933,.434874,-.1795821,-.1031729],[.2380124,.1366169,.2951297,.178589,-.2298003,-.1396873,-.083699,-.330243,.0103184,-.2034686,.0367852,.1526024,.2482918,-.0513539,-.2338109,-.1124365],[.189331,.1025767,-.140493,-.057164,.1076977,.0630727,-.3086492,.114885,-.3908233,-.1173917,.2810219,.1446415,-.432065,.2436968,-.2991567,.0904406],[-.1806984,.4119636,-.2984964,.1043523,.1956828,-.0326748,.2809196,-.3283496,-.0308298,.2316193,-.1860988,-.0620984,.2904125,-.2481723,-.277811,.0769699],[.2282914,-.4858419,.2913252,-.0784651,.0056089,.3336779,-.3492702,.0055901,-.0763492,.5737562,-.0361279,.2471737,.2336802,.0747079,-.2638805,-.1096288],[.2081847,.348841,.3341834,-.1600467,.1426171,-.1907936,.4716021,.2517693,.2188181,.3453664,.1492364,-.2697715,.2413703,-.2943655,-.3859996,-.1207334],[.0182663,-.4445718,.4171815,.4520505,-.1149984,.2427606,-.465582,-.2774858,.1090553,-.3144871,.0349049,-.3019296,.3488821,.6639775,.4100649,.130046],[.1630708,-.1900454,-.3253102,-.1249414,-.0868348,-.4364988,.1636929,.0096702,.0347282,.12533,.2207596,-.3407535,.1375554,.3084524,.3904136,-.3372513],[.1916037,.1917683,.1562833,-.0768426,.3721718,.0064919,.4613014,-.2486467,-.1535198,-.1819732,.2403494,-.2399181,-.0874005,.2379231,-.0965521,-.2811494],[-.3440432,.069984,-.2988715,.2608844,-.2187353,-.0239564,.2389348,.0136089,-.2323958,.0838662,-.3011039,.2063619,.3929688,-.0495302,.0359347,-.1724764],[-.2750672,-.2536877,.2100324,-.2775425,.2655436,.0400457,-.0138165,.2919807,.3549657,-.4761758,.0216876,.40757,.1015794,.3422577,-.0523843,.2208483],[.4807116,-.2240014,.3764912,-.0633973,.187958,.2635151,-.3044264,.3265619,.1570351,-.0349584,-.3173056,-.1471434,.1057688,-.1245319,-.2064785,-.115626]],"1/gate0":[[.0168555,.3050334,-.2632429,-.0612299,-.3292961,-.1052823,-.4558333,.028768,-.4800869,.3759698,.3888068,.4424762,-.1804159,.2152483,.0301912,-.1136924],[.0974197,.093582,-.1812608,.2982922,.0219281,-.2942992,-.3307257,.2877479,-.34441,-.3984425,-.2334317,.3640443,.0872113,.0420428,.3677219,.2725757],[.3561667,-.2452374,-.088044,.479835,-.1825054,.350547,.2900591,-.1479278,-.0176173,-.097935,-.1075439,-.0523637,.1238176,-.4409315,.5820584,.0275689],[.0912057,-.3469402,.1986641,-.4843366,-.1040249,.0132852,.2734606,.4487029,.0600699,-.0426908,-.1864243,.4507963,.07993,-.1972223,-.2059749,-.2996609],[-.0652237,.502009,-.1721666,-.4705832,.3852712,-.1059636,.2437003,.1855327,-.0370356,.6171618,-.0261145,.131749,-.3107983,.1489418,-.1365916,-.2929638],[-.3546884,.0351353,-.0697691,-.110258,.2309804,.204934,-.3759064,-.1549617,.1711577,.5194228,.0983221,.2610682,-.1840312,-.4306513,-.107828,.0815264],[-.4120641,.1336897,.1762063,.0946739,.2913143,.5356245,-.104697,-.0704825,.1370541,.1778757,.3293568,.0960843,-.4619855,-.3366493,.1030134,-.0982824],[-.0468971,-.1218063,-.0337396,.2752228,.4597655,.1823117,.481777,.3599982,-.0982938,.2762979,-.2738665,.3477586,-.0524078,.4416105,.0501549,-.1767869],[-.3389159,.267409,-.0471422,.4301219,.1149258,-.1894583,.2091394,.2299939,-.2705267,-.5088654,.0401495,-.0464142,-.4724037,-.266336,.0234639,-.0516201],[-.0082104,.1580788,.4318464,.0346208,.0591438,.1214491,-.3866955,.3895109,-.2366676,.233055,-.1141741,-.1645109,-.2603877,-.1527153,-.4586472,.3568167],[-.0222914,-.0812445,.0489585,.3634019,-.52638,-.1560516,-.018975,.2770679,.0269979,.351519,.0327412,-.2242421,.3560608,-.2181214,.0929822,.3126016],[-.4823694,-.2540474,.3734089,.2625093,-.0369183,-.1949173,.1596187,.2700536,.483974,.0788592,.1835461,-.2837372,.0782304,-.218458,.2429143,-.4340078],[.1577134,.1059172,.3808267,-.3267971,.551369,-.2227301,-.5393379,.3930474,-.2173961,.0885469,-.1677513,.373268,-.4839088,.2840901,.312542,.3325231],[-.3656206,-.0281851,.0897661,-.3190687,.2958499,.0812205,.3593476,.2440075,-.0147121,.3682087,-.2913754,.3255581,-.0983836,.1667506,-.1694879,.2693845],[.3759939,-.2135157,.2014256,-5371e-7,.1344575,.2258235,.2647511,.3687448,-.1462808,.4321944,-.2580543,.4572139,.0532636,.0538375,.3828446,-.0737462],[-.3303899,.1877307,.0591396,-.2956065,-.2435861,.1957563,.4630015,-.250955,-.2328099,.3318043,-.468758,-.2124574,.3517845,.1412909,.3966206,-.1280249],[-.0245909,-.1816238,.3004414,.2007349,.531588,-.0561004,.3957476,-.0163996,.1890161,.4285606,-.0929624,.0108829,.5390369,-.3051948,-.059787,.2588129],[.1194801,.0740282,.22132,-.287715,-.0598496,.2894751,-.1544796,-.0061801,.1142233,.2321596,.2944586,.0446588,-.0516748,-.4770441,-.4194348,-.2649351],[-.0523372,-.0939074,.0904548,-.4561109,.0130426,.3989707,-.2586348,.2964817,.3993028,-.022751,-.2923166,.30441,-.4906653,.050675,-.0696826,.6522119],[-.4743634,.4308461,.4738362,.1198524,-.3829772,.0579078,.1177953,.3065889,-.4456997,.3563443,.0511259,-.2795901,-.1256787,-.037402,.2949748,.2708429],[.1284011,-.4973199,.4359347,-.0630201,-.3657955,-.0477545,.3672679,-.2520629,.4583227,.3003985,.1376225,-.4024775,-.3619484,-.270558,.3390323,-.3371404],[.4965491,-.322391,-.0638847,.0844801,-.2517458,.2509422,.4551134,-.3172072,-.4483486,.4689863,.0423706,.3724901,-.1242627,.218805,.431982,-.0337234],[-.0081196,.1202085,143e-7,-.1963269,-.2853505,-.3315008,.3097833,-.1647492,.2010554,.1215508,.185177,-.0328957,-.2224083,.5642051,-.3109616,-.2224893],[-.2598936,-.1013419,.2793734,-.1363483,-.1202386,-.04585,.2599307,.1233657,.0937191,-.1070709,.2206757,.4139816,-.0461958,.0910931,-.0302759,.5594646],[.1400174,.4215124,.3059837,-.44517,.2206967,-.070152,-.0363871,-.0842869,.147785,.009085,.0904093,.1416203,.1265312,.1962698,-.0843325,.2275343],[-.028917,-.0962975,.2840394,.4978713,-.3024097,-.3355392,.2066198,.3579769,-.3256048,.3247922,-.3760143,-.0673243,-.0404793,.0867189,-.0194987,-.1897014],[.3828856,-.1543233,-.1303651,.2707495,-.1949798,.0350543,.4220715,.2449137,-.2501179,.2302533,-.0019302,.2768446,-.4918633,.1647823,-.0073897,.5269399],[.4599223,-.0686709,.0963168,-.0159962,-.1455115,-.3975735,-.2492801,-.1267698,-.003935,-.0758087,-.1692104,.2608223,.3159892,-.3409322,-.1678993,-.2418408],[.1187319,.0857076,.1746237,.2872315,.1624123,-.0241188,-.083587,.4740589,.325997,-.1222619,-.0356212,.258848,.4965369,.2766149,-.2352266,.2605109],[-.0921687,-.0502924,.1750803,.4194969,.3171578,-.2635011,.2917921,-.1297511,-.2615289,.1876004,-.1577644,.4532157,.0868743,.2250617,-.22926,-.0513037],[.2663204,.2796575,.1473044,-.3715773,.2227648,.1317534,.1046044,-.2786291,-.0534387,-.0117365,.2117429,.5023324,-.3243163,.1382748,-.1403017,.2864543],[.2839889,.1566755,.4736958,.2417658,-.1685343,-.0074772,.0021009,-.1552128,.1372384,-.354599,-.0698822,.2242632,.2914406,.2508955,-.0315242,.3928899]],"1/up0":[[.1485511,.1006389,-.0940865,.3138517,.3770858,-.4915451,.1832383,-.0923082,.3667203,.2800635,.0704368,-.3366262,.0483121,.3378294,-.0551067,-.1906541],[.0769022,-.4217281,.2952793,.0475153,-.1627701,-.1905055,.4328506,-.536675,-.2404492,.1282973,-.1260682,.1300855,-.0044427,-.2425897,-.3313411,.5153735],[.3440501,-.1214189,.3720972,-.0928995,-.2231413,-.3241325,.1023701,.1699186,-.067959,-.1052866,-.3353177,-.2559243,.4022947,.0818247,-.2779901,-.2913067],[.2755746,-.1213132,-.0830428,.309271,.2730967,.2045106,-.3142488,-.2811155,-.3092811,-.2677648,-.1873413,.0746627,-.415796,-.1915701,.0407349,.4672693],[.275111,.3355917,.1106972,.493896,-.2081181,.0593466,-.4912473,.1294124,-.4507537,-.2408593,.3514151,.1915446,-.2150639,-.04266,-.1122594,-.4709701],[-.4805058,-.4244932,-.1943827,-.1403587,-.1222852,-.3584974,-.0476355,.1939408,-.1114826,.2765367,-.0251606,.287892,.0214084,.0998073,.0213959,.3236608],[-.0494287,.1529508,-.360639,.1114193,-.2726747,-.3818101,.4780012,.3971631,-.3630582,.3588676,-.0188319,-.168212,.2880463,.2420639,-.31707,.3749187],[-.1844019,.173692,.1731094,.1565304,-.1578967,-.128069,-.0580472,.3125774,-.3472032,.2035978,-.3315197,.4638465,.1919009,.1955565,-.3398534,.2760163],[-.2293428,-.0819191,.2065206,.2083683,-.2401359,-.1633203,-.275402,-.4708777,-.2286108,-.0319084,.1553957,-.0775922,-.1172501,-.4132759,.0101382,.4943293],[.1837463,.003725,.1074665,.0040354,.1587669,.2241664,.1874319,.3101053,-.3162317,.2779737,-.2100972,.0997422,-.0512728,-.087263,-.4300083,-.0139295],[-.3119474,.1705252,.2346111,-.2853756,.1558663,.3223425,.0728515,-.3784414,-.1969644,.3549215,-.2539709,-.2021182,.4129127,-.1600098,-.2367657,.2548429],[.1712686,-.3326605,-.0114079,.2369794,.2881885,.1913593,-.0595617,-.0062486,-.1426769,.3260264,-.3033443,.0993367,-.1638927,-.2664516,-.4065633,-.3948942],[.3594393,.0937509,.2019674,-.3473186,.0713683,-.2125208,.0237646,.2160072,.2188717,-.1474612,.0226393,-.33623,.5734778,.0284568,-.2658509,-.4117042],[-.1204988,-.2020187,-.0845902,-.4455232,.3210994,.1947357,.2363045,.0101239,.3027602,-.2732322,-.3437473,.3450619,.2256015,.4176978,.5148498,-.1697197],[.4835625,.4336112,-.3607076,-.257417,-.4183111,-.2058648,-.1424994,.1028379,-.1399602,.1127535,.2898764,.226624,-.224236,.0558458,-.2681993,-.0773953],[-.382695,.0016072,.0272525,-.002775,.1388277,-.00134,.0094588,.4032465,-.2288591,-.2052092,.1351179,-.0390262,-.4285849,-.3876042,-.3563834,-.3508948],[.3554748,.267311,.0609574,-.3084756,-.5024297,-.2275495,-.3045706,.1329319,.020476,.1615757,.1108559,.2637445,.027705,-.0634101,.0102076,-.1371097],[-5933e-7,.2021293,.4010491,.0699251,.1398473,-.1523221,.032603,.3830916,-.0043155,-.1751252,-.0117358,-.1549055,.2986757,.1559364,.0789205,-.3139812],[-.4165448,-.3161077,.2924591,-.3476895,.353565,.0933581,-.2024724,.134888,-.4067047,-.0545922,.3077161,-.1895671,.3895245,-.4220733,-.1069186,-.0697052],[.2681545,.1367937,-.2196006,-.4144461,-.2872162,.3613294,-.3901352,-.1192097,-.0601826,.3357658,.2337474,-.33531,-.1707542,.1968499,-.3579354,.636921],[-.4067129,.2497148,.1594783,.039805,-.1221052,.5171262,.2391324,.4131144,.2413378,-.3284079,-.0529216,-.1528708,.0844145,.3768033,.4856787,-.3516389],[-.0068813,-.0537623,-.4521577,-.2036407,-.3500785,-.3309319,-.0142553,.0567743,-.4111433,.2615376,.3852665,-.1043503,.2021761,.1083837,.0148571,.114951],[.320345,.3989571,.1612724,.0174238,.1898774,.1257921,.204761,-.0778928,.3014085,-.2987951,.2924674,.0747407,.1942231,.4797788,-.3125277,-.4654058],[.059172,-.3684379,.3392527,-.0213894,.3800853,-.2291811,-.4426784,.4060072,-.1074444,.1800963,.3054253,-.488792,-.1735758,-.0323257,-.0170255,.2075552],[-.0327116,-.2968896,.0180818,.1059098,.0347764,.3717639,-.2183065,-.1007351,.2960705,.0620909,.1778669,-.3710095,-.0985894,.4588375,-.1341603,.3455005],[.1097722,.2483433,.2248063,.1830115,.0695246,-.1784521,.2378906,-.2791254,-.2063536,.3470386,.2172406,.38453,.2451338,-.3310173,.1332835,-.145523],[-.1134416,-.376113,.1076013,.3732638,.2605647,.487594,.195381,.1040128,-.1901833,.2140431,-.2920091,-.1146918,.2969824,-.0684574,-.059742,.4226086],[.3792437,.1332688,.0133061,.009985,-.0689209,-.4535752,-.3628166,.2151311,.0272557,.3567544,-.3694586,.4319914,.33841,-.2553224,-.3680371,-.240521],[-.2010576,.0439015,.3486536,.0814682,.074167,.3251581,.4265651,.2531596,-.4707451,.203657,-.1172762,-.2339107,.1722758,-.1097617,.308808,.2904698],[-.1391979,-.2378236,.3601103,-.0668206,-.007219,-.313052,.284036,.3269119,.153742,.2478438,.1674552,-.1306031,-.2646703,-.1706149,-.565818,.2913306],[-.013021,.5250329,.1480409,.1076944,.3608077,-.1718269,-.0431089,-.2813573,.0837328,.3952381,-.3710583,.0066501,-.2898189,-.1570656,.3018498,-.2211071],[-.0065592,.4190471,-.526781,.193478,.5310612,-.2574343,-.5409019,-.2842362,-.2885363,-.1907834,-.0958265,.1955998,-.1428788,-.2138119,-.183692,.4169538]],"1/down0":[[.4213153,-.1694789,.079702,-.151832,-.1508806,.3203231,.2693035,.2946013,-.0404422,-.1646002,.0716661,-.2570981,.2092659,.1602227,.0503478,.2530932,-.2336238,-.0824027,-.0954696,.0026811,-.4488275,-.2099169,.0128273,-.1657571,-.166261,.2631786,.369811,-.0556437,-.1558913,-.1666771,-.2204735,.039961],[-.2238787,-.2949439,.1733197,.2091786,-.1786563,.0949562,.2727645,-.2250326,-.0766508,.1449487,-.1973753,-.2312649,.0652693,-.0864543,.1200819,-.32883,.0777575,-.2675662,.0414667,.2684102,.0558125,-.3589867,-.0039268,.1538833,.0223067,.1456233,-.0097725,-.3152255,-.2564871,.2263426,.0408839,-.3025329],[-.0624824,.0327319,-.0218923,.0095809,.0285751,-.1065583,.375318,-.2358334,-.0903067,-.194056,.3614918,.2881977,.0487037,.0878288,-.2508693,-.2749673,-.4056037,.2552198,-.4246449,.2398896,-.0655919,.0274974,-.0474285,.1802554,-.1216428,-.0690642,-.0767913,-.1053213,.2560709,-.1939187,.0386719,.0627349],[.312346,-.1992078,-.263844,-.2121815,.1525183,.1473857,-.167679,-.1573856,-.2807831,-.0313876,-.0101104,-.0835834,.1258223,-.0035223,-.0374228,-.2222927,.4983516,-.0198844,.0188717,.0819078,.2382537,.0587651,-.195577,-.0155469,-.315604,-.3692623,.1508381,-.0704462,.0018923,-.0465246,.2382536,.3161947],[.1289009,.0404403,.1649201,.2394088,.117339,.0691792,-.0610549,.0508844,.0670434,.2827991,-.0312387,-.232832,-.0011467,.116485,.3430897,-.2174409,-.1333118,.0703503,.216139,.4060986,.3135405,.2207394,.2996514,.4324245,-.1402148,-.2279412,-.1260598,.1032027,.3256612,.0999807,.2001909,-.0720862],[-.1968781,-.0841705,.4539778,-.2265965,-.3797652,-.0120956,-.0804115,-.0099534,-.0964189,-.182713,-.0653563,.0479851,.0164665,.135905,.3247969,-.3581368,.0828945,-.3449395,.3112239,.11668,-.5029282,-.0244118,-.1464711,-.0117548,.1674889,-.2665714,-.4265811,-.3689323,.2207379,-.1516475,-.0028868,.129593],[.2018982,-.1579902,.2562799,.4522753,.3540127,-.0461241,-.2936239,.0645571,-.0552343,-.0439207,.3885391,.1661463,-.1456586,-.264954,-.2043912,.2995281,.2933457,.2055379,.1791427,.4668984,-.0043116,-.233216,-.1842559,.0738384,-.2097095,.2270553,-.1915454,.2526391,-.0461551,-.3161172,-.1579166,-.3065979],[-.1778989,-.396016,.0646721,.0315661,.2476583,.2764739,-.2164246,-.2384403,.027841,-.3250257,.2431461,.0480283,-.2803466,-.0912882,-.0635339,.1340747,.2528287,-.378156,-.1600343,.115368,-.3076587,.1494602,.3691272,.1873613,.1778853,.2086876,.1142576,.2208384,-.2371236,-.4646685,-.2773172,-.044111],[-.3452419,.111149,-.2178475,-.1255057,-.2211139,.1055208,-.1418537,-.1638436,.3078081,-.3362095,.1765789,.3052351,-.341143,-.0327245,-.1555921,.0421819,.1720738,.0971936,-.2678778,.0711592,.1172987,.1527687,-.2204888,.0134114,.0539051,.161679,-.0510989,.3414951,-.3110352,.2544188,.0031659,.1749721],[-.0889834,-.1601865,.2446731,.1692679,-.1717932,.024188,.1734811,.2455925,-.1582457,-.0370584,.2814146,-.0366023,-.2583517,-.3732768,.1535777,.2299988,.3720413,-.2468288,.027564,.3112671,.3011229,.1558827,.2767821,-.0755645,.2013415,-.2518584,-.1026549,.2539479,.0742576,-.0595541,.0078812,-.211278],[-.2309113,.3829112,-.0985361,.0331974,.2220736,-.2274003,-.2381753,.1907484,.0927859,.3572496,.1750471,.1537587,.3074738,-.2290973,.0031402,-.1063006,.2884016,.0187281,-.1606595,-.0108729,-.1359176,.3355268,-.143158,.1316396,-.1872003,.0494976,.0244462,.1458409,-.1742848,.1251164,-.0451163,.0123168],[-.2344793,-.1445075,-.1809769,.2936996,-.1453258,-.0189899,.0819186,.1230204,-.1361849,.3580365,-.1917531,-.1416914,.4377918,-.1155264,-.0440245,.2046867,-.079409,-.0337981,-.3916421,-.0196665,-.3203636,-.0543839,.0493283,-.3500028,.1435073,.0076306,-.2229737,.1607552,.2847312,.1606559,-.2425629,.1747927],[-.0662197,.1630006,-.0159119,-.1075784,.0787972,.0020243,.2181559,-.1804236,.2668765,.0878441,-.0912405,-.0930728,-.2716627,-.108838,.2679206,.3127958,-.3288854,-.1432843,-.0468808,.0249365,-.297043,.0904749,.2101982,.3350085,-.1971269,-.18243,-.1465562,.1076977,-.0404865,-.0808757,-.203063,.2011121],[.1315203,-.1124445,.3681794,-.2343351,.1406132,.1080694,-.0484678,-.25929,.1663306,.1772713,.0367485,-.0178617,.3226368,.3406081,.2238348,-.394185,.1646467,.0402383,-.0074542,-.0797721,.1813183,.3075705,-.0722575,.0322899,-.2181713,.4189218,.1601399,-.1443624,.0115394,.2206007,-.069787,.2286045],[.2897207,-.2668136,.1097858,-.2732626,.0451426,-.352483,.0620416,-.1160685,-.1106057,.0656327,.1023197,.017244,.1903754,.030549,-.1875899,.1871234,-.177819,.042376,.1403751,.1540331,.2794895,.1400949,-.1973289,-.2869919,-.2987213,-.3111146,.3322985,.1455372,.3010924,-.0517082,-.1376738,.2017443],[.3556134,.028763,-.2426756,.0221614,-.0971892,-.3471854,-.1614749,.2548561,.2852663,.1622919,-.0814024,.2417288,.2473783,-.1405349,.0470522,.1663873,.1184939,-.3623737,.0864354,-.3066877,-.0711928,-.362626,-.2229375,.1009724,-.422343,-.0472964,-.3114501,-.2709339,.4777043,.2817637,.3190455,-.1947514]],"2/Q":[[-.3070162,-.2823403,.094422,.1721035,.1763986,.236495,-.0492377,-.0749616,.1640487,-.295181,-.16381,.3111383,.1424191,-.413346,.1570082,-.2195545],[-.1173663,-.2562186,.2345685,-.2233683,-.0923604,.2927302,-.0144924,-.1378274,-.1176354,.2452538,.0145913,-.6504497,-.211466,.273685,-.3465171,.4100596],[.2995729,.3580684,.2025539,.1424811,.2192801,-.4790813,.2322654,-.0467942,.3498776,.1791701,.4262852,.5039717,-.1688691,-.3883965,.3651334,.4288277],[-.2918318,-.1730269,-.1770923,.0139167,.2355253,-.3500989,-.4006954,.4608317,-.6446849,-.2828345,.1123878,.4447125,-.3791396,-.42136,.2720429,.3710343],[-.1875231,.3989827,.5629672,.2352307,.2528124,-.2927267,.1995013,.2598111,.3877242,-.5347828,.0661558,.3951854,-.0805558,-.1935084,.2833886,.6203427],[-.3469964,-.1407274,-.372455,.0736049,.4303356,-.1165123,-.2415655,-.1147909,-.1156406,-.3306076,-.0210052,-.1329728,.4858237,-.5827113,.2725403,.552761],[-.0311382,-.3900093,-.0328234,-.0248064,.6366822,.2981231,.112651,.1652756,.4590311,-.4633022,.3070608,.3653642,-.0925728,-.2772798,.0423086,-.2367048],[-.0704723,-.0120644,.0601455,-.5368878,-.2047349,.3891756,.0691916,.0480039,.0994103,.2455686,.2663271,.3763146,-.3116414,.1969549,.4832841,.1533038],[.1979474,.3819068,.0596601,-.0186362,.4750765,.1256994,.4691344,-.2596027,-.5404162,.3131907,.1345842,.5684628,-.2210466,.2962117,.2129295,-.0247997],[-.161513,-.2216794,.1592539,-.6180622,.0306037,-.2628676,-.2804203,-.2025621,-.1110678,.0294248,.1963177,-.0793024,.297609,-.0791598,.3412195,.3375511],[-.3151356,-.0208283,-.2980275,-.0186387,-.4600551,-.3381357,-.1180398,-.2741095,-.4064157,-.3343687,.245666,.206151,-.0883778,.2173867,-.0307285,-.2492924],[-.097287,.3049434,-.3975957,.003511,.3122909,.0912987,-.3343497,-.4410369,-.430767,-.2249515,-.2500882,.1869725,-.0440466,.0963446,-.3297386,-.0677118],[.1445303,.0048182,-.2965664,.1796028,-.2224347,.2237655,-.41688,.3632024,-.1117806,-.1591268,.3207524,-.270829,-.2182409,-.0375811,.2075941,-.1993707],[-.0029555,-.0138465,-.3680531,-.2874335,-.1657699,.3838978,-.3012966,.4542127,-.1059961,.447708,.2303121,-.1080894,.047639,-.0791705,.0744479,.2624971],[.4157343,-.1319178,.1095655,-.4962112,-.0148729,-.0052745,-.2570303,-.0572811,-.4148036,.0370838,-.6385916,.2190393,-.0312321,-.2284203,-.1623126,-.1223336],[-.0014003,-.3699076,-.1227474,.2152395,-.0131746,-.0847675,.4210886,.283618,.1877524,.3185107,.0259314,.0646279,.0212171,-.319527,-.3150076,-.1566156]],"2/K":[[.3813264,-.2635333,.1791164,.1220118,-.0841369,.3455873,.1618523,.5776031,-.0849022,.0504029,-.4785059,-.1659189,-.1188585,.3025465,-.2527575,.2842757],[-.3383401,.093415,.3241586,.3520398,.0227904,.1648799,-.0723559,-.2372584,-.2192715,.0731168,-.3101654,.0412817,.5072777,.0441388,-.0903611,-.1710887],[.380636,.2323101,-.4485916,-.1755282,.1652011,-.0868169,.4408084,-.3123069,-.5758493,.0585121,-.2155883,.2223066,.01249,-.0541233,-.4378518,.0588921],[-.436722,.4724354,-.568156,.1280983,.3861632,-.2174994,-.1296212,-.3667525,-.3393452,.2838437,.2747417,.4355179,-.1965125,-.3249749,-.2915918,.3970747],[-.2798222,-.4132205,-.3276604,.2462282,-.0582168,-.5643836,.2225975,-.0472604,.2862981,-.3679401,-.3445512,-.0797058,-.2095347,-.5349677,.5732304,.1021662],[-.2016178,.0735639,-.1918949,-.4138697,-.2165876,.2858328,-.223262,.3077087,-.0566416,.5541485,-.424057,-.1774646,.0097949,.2808608,-.2289038,-.2023272],[.0865928,-.0794324,.122948,-.3476392,.0662354,.3038254,.2408899,-.1312109,-.2634197,.431392,-.3382168,.2355919,-.1814979,-.4279716,.4530233,.336606],[-.4152452,.3502343,-.0749787,-.5319661,-.097542,-.2541037,-.4165966,.2104913,.1514616,-.2208739,-.318771,.4246461,-.1396941,.4739907,-.0013175,.3171026],[-.2035523,.5141277,.4433386,.1443566,.3355582,-.1424549,-.2940314,.2059432,-.2876843,.2289202,-.3913349,-.3974059,-.4838172,.0979253,.2729026,-.0803119],[-.2072959,-.30307,-.55362,.1271179,.399412,-.2152899,-.0449114,.1128811,-.4054738,-.2048315,-.4122023,-.1810599,.0369813,.4466748,-.147714,-.119442],[-.127225,-.0373987,.0594635,.2184455,.2964552,-.1027091,.1814847,.0958174,-.0581716,-.3366303,-.3524444,.131893,-.2706796,.1321041,.0368383,.5958031],[-.1420666,-.2879935,.4875236,.0615501,-.2810374,.1321163,.2622629,-.115116,-.2566388,.3210333,-.3628008,.1706687,-.1461737,.1077141,.1897488,.1636697],[.2131801,.1187746,-.0118626,.0846234,.4058598,.2298068,.008789,-.1820232,.1542426,-.1364985,-.0606136,-.2460887,-.3922234,.3750145,.3265674,.0386383],[.1447959,-.1359386,-.0182074,.1989098,.0710862,-.2048905,-.1071852,-.1468823,.043015,.0551163,-.1052653,-.0443462,-.2867556,-.4887495,-.3383332,-.1898073],[-.2774607,.151314,-.4517982,.312836,-.5766934,.3862078,.2235163,-.474627,.0812318,-.3727325,-.3007313,-.1707342,-.5006136,-.251901,-.0746144,-.3194785],[-.2413368,-.01679,-.0805986,-.1258107,.2139385,-.177911,.0082299,.4165915,.2289107,-.1491297,-.0452224,-.2157916,.0370631,-.3443585,.2445275,.2135557]],"2/V":[[-.3721149,-.0442563,-.3448433,-.0419769,.3173263,-.2787216,-.3227792,-.1956614,.3470329,.3222408,.2993423,-.190004,-.0254817,.0102891,-.253232,-.0716778],[-.484861,.1401616,-.2220935,-.0309246,-.0257968,-.0894836,.3474311,.0119284,.1411578,-.2356634,-.1427873,-.0892891,-.397465,-.2577666,-.3415069,-.3011828],[-.0400674,-.1223202,-.1921338,.0419173,-.4241974,.1825031,-.1741436,-.367556,-.002081,.2704889,-.1035307,.3514149,-.2954339,.0521501,.303637,.4171531],[-.0441139,-.4988517,.3466254,-.0344272,-.2999435,-.1726566,-.3761457,.4443897,.1161569,-.1461257,.1299956,.3694311,-.3435369,-.184443,.3876484,-.3266645],[-.160456,-.3189887,.1178044,.1981147,.3777014,-.0146917,-.0302009,.1266138,-.2644727,.0412191,.40236,-.3609225,-.232716,-.1941372,-.3905099,-.4381307],[-.4159648,-.0481029,.1769828,.3137184,.2657882,-.1703322,.2325776,-.1648627,.1882219,.1325804,-.2489265,-.1131196,.127772,.0953352,-.3587491,-.1939494],[-.1293573,.2013345,.3556389,-.1690307,-.1368929,-.2665757,-.3326119,.0727426,.0464424,.5341596,-.2532931,.3039592,-.1641974,-.3900025,.0069805,-.4340353],[-.0235416,-.2818118,-.2248722,-.3470967,.2949238,.390604,.2848125,.0538964,-.1922359,.3338178,.0218175,.245123,-.4770689,.2599742,-.3222058,.4725465],[.0179957,-.3078175,-.4233533,.1035346,-.2743945,.2636175,.2271271,-.184338,-.0151442,-.3473124,-.306741,-.0758597,-.3063475,.0661814,-.1592641,.090813],[-.1398316,.0667421,-.0848109,-.1932747,.023187,-.5810851,.2139139,.2904013,.1979256,.3513645,-.0583111,.0922692,-.0828322,.1077204,-.3893965,-.1839644],[.4685351,.4607182,-.0657955,-.1729145,-.0616998,.1610876,.4974022,.0749767,.322216,-.3648237,-.2212603,.1835222,-.2469387,.2886157,-.1652919,-.4140128],[.0334303,.248253,-.0861748,.160065,-.251521,.0636179,-.1655119,-.0715931,.2270969,-.2268089,-.3581688,.2314631,-.2692485,-.0021752,-.330826,.2982664],[.3204274,.046046,.2623845,.3532584,-.106462,-.1167537,-.2391236,.0865931,.5184354,.1476467,-.231985,-.3494622,-.5246062,-.3725758,-.2283437,-.2262292],[-.1471173,-.0848336,.2980539,-.0940354,-.2194621,.1920384,.0994114,.1068177,.2607315,-.1681843,.0907429,.0584277,-.0081785,.2969554,.3839578,-.066909],[.1527258,.2617003,-.2089071,.3615499,.1508014,-.079267,.4271273,-.3535602,.2795791,-.1852958,-.2355968,-.0860614,-.649247,-.2187052,-.259554,-.0126892],[.0180312,.4197413,.2716289,.5486528,.2020613,-.2613484,.3027426,.3152597,-.1491005,.1683715,-.1900395,.1655203,-.1608014,-.2971442,-.0198683,.1036025]],"2/O":[[-.0894657,.0749108,-.262615,-.2076331,.0030967,-.0274117,-.4324053,-.0649329,-.2496418,-.3928289,-.3713868,-.4339462,-.1876919,-.1858616,.2872917,-.026492],[.0417674,.2580256,.2821645,-.0484953,-.2008133,.2799444,-.1824161,.0594587,-.3735637,.150297,.2489321,-.0157293,.0722175,.0982688,-.1227642,-.1819681],[-.3572151,-.1135219,-.372143,-.5379711,.0595226,-.4005828,-.2278161,.0292862,-.033065,-.2413126,.2691618,.2534034,-.1983838,-.137219,.2076964,.1208805],[-.2735652,-.1692878,.5201105,.0542743,-.3481809,-.0485984,.0140396,.2547418,.1837451,-.419223,-.0488305,.1232128,-.1864779,.113168,-.4961024,.3419144],[.189846,-.1666921,-.370469,.0418973,.1846777,.0748464,.2922282,-.1950693,-.034802,.2146598,.2048393,.3131503,-.2149495,-.2661423,-.137217,.315196],[.1143323,-.0532503,-.1058852,-.2542898,-.1188755,-.3279536,-.3960792,-.5412247,-.0359013,.447979,-.0061591,-.1657176,-.2549657,-.0239445,.1430904,.160511],[-.3122512,.1524619,-.1896789,-.1148217,-.1835571,.1126573,.380118,.2817882,.1147707,-.2129294,-.0371462,-.2048545,-.195667,-.3273154,-.1108773,.3288409],[-.3213599,.0485265,.3215004,-.2531278,-.4818087,-.5511515,-.4357658,-.1232484,-.1066713,.1671869,-.1487771,.1022393,-.2226405,-.4281219,.2279351,.3707087],[.3963387,.2456395,.1937569,.0715541,.2255462,.1419847,-.240363,.1891927,.1873736,.3281707,.1755141,.0450662,.0217293,-.3817658,-.0075989,.5266562],[.0667119,.0567655,.3015115,.1823737,.02655,-.3554123,-.3035673,.0390347,.3268091,.0130525,-.2486622,.3681227,.2986257,-.0019319,-.1148059,.1231871],[.3383117,-.1612426,-.3204027,-.1997584,.2642855,-.1392118,-.1513289,-.0012009,.061352,-.1493943,.208258,-.1057319,.0266177,-.0847601,-.1801877,.3015033],[-.4024518,.3925384,.1195378,.2251191,-.0539652,.3968215,-.0842266,.3357801,-.0924382,-.0360685,-.1743404,.1188408,.2349548,-.3641087,.2769361,.0022869],[.0488408,-.3588564,.4816633,-.1002926,.4979452,-.2449991,-.192685,.1442742,-.1911715,.2889118,-.5502989,-.3620876,.3027007,-.1690756,.2569424,-.0145786],[-.2659453,-.4975727,.2460637,-.0380269,-.3146995,-.2234719,.1895777,.3313209,-.0686065,.1776686,.1094573,-.2835505,.3015253,.299554,.1689291,-.0942913],[-.0519297,.3101563,-.3662413,-.1135553,.2914414,-.2856894,-.4695662,.1892067,.2794036,.4232891,.1313642,-.268345,-.0871581,-.1770422,-.4774136,.1515563],[.1596499,-.5356315,-.3502118,.2555985,.2741042,-.0350368,-.0123745,-.4259094,-.5178023,.1939453,.2909504,-.4131668,-.4573906,.2759134,-.0760291,-.0422917]],"2/gate0":[[-.0926484,-.1923041,-.2480567,-.3662238,-.2198616,.2847726,.1902183,.301996,-.3914617,-.1032972,.1149717,.5079775,.3943066,-.3608381,-.5305197,-.4564551],[-.1920627,.0980489,-.0800342,.1648176,-.4351093,.3830783,.441021,-.3852035,.3210063,.0539752,-.1282418,-.2473008,.4898201,-.045297,.1200628,.004877],[.3127938,-.2775077,-.493645,.4185892,-.5265723,-.4236659,-.4283025,.1968953,.0655864,.3691747,.3472415,.1966773,.3898373,-.1089041,-.1467097,-.0407107],[-.3906981,.0893448,.3746096,.4942404,-.479541,-.0965818,-.2339785,-.2098941,-.3017776,-.3315231,-.3151224,-.2391566,-.4396335,.1874896,.0545732,.1310635],[.4146144,.3901311,.3280656,.0998706,.1331256,-.5387507,.1134121,-.273803,.2931991,.5448428,.0290373,-.3242342,-.1751929,-.1155141,-.5046654,-.6262798],[-.5064402,.350095,.1694852,-.3060626,.4325583,.2100463,-.2093183,.0240072,-.2821145,.3829138,-.0559189,.3133982,-.4366045,-.4146246,-.320721,-.4334673],[.1522728,-.1537129,-.1493805,-.5441485,-.3710177,.3049342,.4110599,-.6786814,-.2414449,.0068247,.0571299,-.0680174,-.2336808,.5318077,.457455,-.1935221],[.3961261,.35841,-.4292811,-.3913601,.0166082,-.2428174,-.1933397,.3612873,-.3045828,.0152544,-.1766059,.0403182,-.2511391,-.1893454,.0730095,.2631133],[.0892351,-.3214447,.5269039,-.2504668,.1091876,-.215913,.2642057,-.1280073,-.1338197,-.0676891,.4037538,.3970499,.1763406,-.0892416,-.2230393,-.1121896],[.1645032,-.3652584,.0924322,.4629716,.0377957,-.4439788,-.0357226,-.320604,.4554711,-.478462,-.0300283,-.1383454,-.0201238,.3418421,-.7027029,-.3932532],[-.138378,-.3617493,-.12738,.0787505,-.295911,-.595365,-.0170611,-.4845093,-.2511891,.1111565,-.2992835,.3436334,.1656936,-.0362595,-.3681436,.3041268],[-.0516425,.5343891,.1192059,-.1763335,-.1473276,.4038067,-.0396874,-.079234,.5432042,-.1194492,.3688153,-.3495174,.3286953,.3908569,-.3966744,.0300303],[-.4257771,-.3236263,-.3951174,-.4564965,-.1297563,.2778959,-.1015645,.1083185,-.0695789,.3111093,.0464214,.4602326,-.070156,-.0198905,-.1133174,-.5364192],[.3683182,-.0180712,-.0921748,.6494717,.2911009,-.2469632,-.6146331,.1971527,.1845548,-.4046011,.0584235,.5108402,-.5242715,-.1061135,-.4149198,.0578494],[.3150825,.3166453,-.0572826,.2989027,.0784294,-.0304313,-.3927905,-.0703457,.3143717,.2308985,.1056243,-.3401961,-.0461345,-.0841603,-.6469652,-.1503804],[.2378519,.392551,-.3407071,.3774319,.2115929,-.1049356,.1318072,.3691665,.4554854,-.2624236,-.4054215,-.4446017,-.0671156,.0251417,-.1550136,.280843],[-.0960924,-.1931897,-.0516848,-.3873724,-.5528855,-.2711009,.4945738,.4307584,-.5398973,.3975345,.1237675,-.1802647,.3107368,.3013117,-.1498817,-.0704046],[.304968,-.0691681,.3664014,-.3493009,.0299477,.4316498,-.0934828,.3753819,.305292,.1302656,.2291369,-.4502568,.6515472,-.3245941,-.3179916,-.3678608],[-.4073397,-.4128463,.3335563,.4016227,-.2737857,.4077874,.1438656,-.1498757,.1827734,-.554321,.0426922,.2203991,-.1342355,-.3357562,.2342495,-.3894517],[.3123331,.2112615,-.5641402,.1723033,.031332,-.2065776,.1272722,-.3480445,-.1854997,.289143,.142293,-.4969889,.068338,.5503257,-.0444467,.01813],[.5850885,-.1880001,.3783391,.5599495,.5018678,-.258358,-.1085158,.269818,-.1311213,-.0193023,-.1718146,.2079365,.0539881,.0734711,.078964,-.0591486],[.131576,-.1367073,-.1620681,.2462839,-.4532371,-.3593113,.0715634,-.1915421,-.2069888,-.4164635,-.0559033,.3300419,-.4417734,-.380382,.3427594,-.4869434],[-.095409,.1381301,.4567353,-.0397219,-.145018,-.3868434,.4999909,-.2663882,-.1469577,-.1540038,-.4007899,.5172833,.5168496,-.1098167,.4319936,-.4371103],[.049445,-.1017435,.4790312,.3580308,.1373087,.5336934,.1176075,.3977215,.035111,-.391455,.2095123,.011897,.3328488,-.0429243,.1181316,-.132618],[.015371,-.4288684,.3045335,.1377632,-.0616208,-.2870604,-.1163923,-.4812952,.3414129,.1358981,.196864,.4065485,.1540367,.2920085,.2256248,-.3714749],[.0376097,-.4747151,.1761735,.1995455,-.1354763,-.09025,-.0742461,-.4692781,.1238446,-.2117292,-.2919966,.0471616,.0176848,-.2035846,.4615014,.1477689],[.0407173,.3526953,-.1160023,.005793,-.5604961,.3179635,-.1126805,-.5897856,-.273839,.6389226,.0300553,-.2019569,-.3486312,.1657297,-.2464762,.0885648],[.2259065,-6567e-7,.227578,-.0554603,-.318674,.0414951,-.4598168,.111105,-.2048719,.5134537,.1994176,.1639558,-.2616416,.277445,.2962287,-.278303],[-.4216047,.2802988,.0250417,.1684773,-.2759965,.1238403,-.1795792,.3684577,.2907944,-.4929589,.0135492,-.0719423,-.2279764,.3296069,.0218306,.3238329],[-.4993156,-.304073,.2592501,.3679221,.4552353,-.3455003,-.2046694,.0213894,-.2377705,-.126445,.0606199,-.32804,.4866804,.194308,.2468355,.2754516],[-.2480841,-.1606407,.0137436,.1346731,-.2692738,.1715542,.5387329,-.1940452,-.5563158,-.1907304,-.2427281,-.1302124,.2163953,.0974742,.5858925,-.0985397],[.2476406,-.2804929,-.2637171,-.0768293,.5219882,.194121,-.0458055,.3906236,.1034698,-.0389768,.4274161,-.2753112,.2382146,.4616052,.4915498,-.0876528]],"2/up0":[[.2083454,-.2282164,.3422563,.1489466,-.3062231,-.197332,.2190256,.0293645,.1918551,-.4645152,-.1819692,-.25793,.2370176,-.1928279,.2648386,.523567],[.1721633,-.0087395,-.3773446,-.2162085,-.2833612,.0527018,-.0619185,.1507634,.0684344,.2309811,.0501221,.3222625,-.4635503,-.4868642,-.4349644,.5588302],[.429838,-.3088289,.4929094,-.2672495,-.2052307,.5344196,.2373842,-.0037176,-.0811286,-.3690178,-.0252992,.2186459,.3793749,-.0385349,.1783026,-.2005515],[-.1063598,.2832984,-.2403023,.2754869,-.3324636,.4670443,.3098031,.0947858,-.4954024,.0334657,.2091763,-.2797806,-.0461967,.3999693,.117967,.4284262],[.1285443,.007059,-.4842705,.3066762,-.2805588,.244245,.0746305,.6020611,-.0013785,.0431477,-.2714738,.4449471,-.0175595,-.4296627,-.2135988,-.0652764],[.4310762,-.227715,-.1376519,.228553,-.3473264,-.32539,-.0897378,.3929363,-.0932053,.4444277,-.1248432,.5502886,.5907779,-.0829511,.3507651,.2713902],[.2028943,.0558958,.2202348,-.3748191,.6408773,.2532525,.1213082,-.0505524,.2017772,.0759805,.5071993,-.4912666,.1339512,-.3685763,.1423615,-.1835507],[.3557148,-.4389783,.2116277,-.2647776,.3409939,.085984,.2846708,-.2866982,-.5511052,-.170418,.2179174,.2564587,.5180803,.6910438,.3379764,-.1922541],[-.5057637,-.4140994,-.1803916,.3626791,.2354589,.3784666,-.2612315,-.239648,.1853817,-.2828169,-.1243967,.1191474,-.294273,-.3372186,.3462363,-.4633998],[.2003251,-.1584776,.3993886,.3581323,-.0896179,.1526729,.4926993,.3869845,-.0942894,.0015341,-.3261655,-.3015442,-.5435547,.6034236,-.0861439,.0300953],[.2239145,-.5165323,.0584016,-.3622855,-.139905,-.3248562,.2445828,.6153478,-.2675635,.1652654,.0971594,.1983513,.0577617,.3934866,.3975446,.165279],[.1138764,-.2783597,.5555281,-.0473025,-.3111724,.1060257,.2330748,.0393814,.0404737,-.3770486,-.0539911,.345269,-.6990181,.2460767,-.3240661,.1956569],[-.0427859,-.2278643,-.023667,.137155,.2968279,-.1797162,.131094,.1302736,-.2858223,.1296486,-.087761,-.5329368,-.2962508,-.4666051,-.5386671,-.3712419],[.3097399,.177901,-.563242,.1946434,-.4302371,-.342199,.1713282,.0043204,-.0252804,.6294338,-.3313255,-.0579899,.4048087,.4062572,-.0267969,-.2494391],[.0532469,-.2662594,-.1385995,-.2736761,.2680438,.0846191,-.1945556,.1442862,-.2730046,-.2075973,.15357,.5881633,-.0344827,.1962773,-.3087847,.1876945],[.1800933,-.0943454,-.0777508,.1263184,-.1061916,-.4070509,.3789635,.4099005,.3047625,.1684146,-.2723974,-.173809,-.3466026,-.2906909,-.4449969,-.4007119],[-.0400703,-.2250956,-.3716345,-.0249385,-.1317085,.0394093,.1582031,-.3480701,.0700823,-.3386887,.3680655,.0670229,.4883227,.4161688,-.3352478,-.3328855],[-.0489032,.1142103,-.4008039,-.5343679,-.1348923,.077321,-.3248108,.0747103,.3808951,-.055959,-.0934552,-.3669278,.0583318,.4452307,-.158537,-.4556858],[-.0512593,.1712196,-.4969862,-.6093284,-.2608683,-.0395972,-.0849619,.2230155,.0545439,-.1214494,.4877384,.254238,.09178,-.1054814,-.4869846,.0452581],[-.1435541,.1778848,-.1330471,-.1539806,-.3190446,.4105016,.246298,.1601529,.2064793,-.052871,.4034169,.1727905,-.0673229,.0356469,-.2776345,-.4713416],[-.1570103,-.2274476,.1434692,-.354652,-.0763391,.1218803,.4268754,-.4179727,-.1396325,.1463143,.0825188,.3928773,.5381228,.0072509,-.0717408,-.1860959],[.0674348,-.1230902,.2078765,.3572557,.007783,.2816751,-.3050915,-.5281321,-.3473143,-.0877413,.111999,-.3520179,-.0495522,.1435386,.1772249,.3153977],[-.5016136,-.2451913,-.1661591,-.0915667,.1872156,-.0307002,-.0126386,-.0914345,.4001814,.04209,-.2435657,-.1789631,-.6512251,-.374293,.1225667,.0693135],[-.1026272,-.3094637,.3406322,-.3582732,.1782477,-.2183793,.2144254,.1611611,.2061702,.5253812,-.4678075,.5123736,.165818,-.335679,-.0775415,-.2087951],[-.1982129,.3835625,.3658635,.1771556,.4134743,-.2884683,-.3738438,.011987,-.5682857,-.16072,.3594225,-.2305684,-.3307122,-.4195373,.4476801,.4334666],[-.0025875,.5703148,-.2101298,.19139,.0261669,.4392651,.4233295,.3818197,-.0420559,-.0542725,-.0434122,.3835808,.3449437,-.1507584,-.313923,.0670997],[.4020331,.3198742,-.0059405,.3020761,-.4765848,-.26041,.2707452,.1240322,-.7121089,-.3909322,-.1183045,-.2285783,-.2353112,.5396632,.3646653,.1176096],[.4326269,.5812755,.0880905,-.5008763,.507575,-.0520521,-.17337,.121765,-.3337127,-.2468876,.1188737,.4823656,-.0151964,.1564057,.1050332,.0971846],[.2166407,.3472884,-.5225362,-.2306978,.3477879,-.0953806,.355261,.1576973,-.1384482,-6548e-7,-.0146804,-.4123458,-.1511807,.2143057,.569292,-.1863516],[-.1883041,-.2747732,.4391852,-.401201,-.1707352,-.2991413,.0433139,.0981788,-.5242727,.3684827,-.1994674,.1541578,.1407484,.5754775,.0788017,-.2770056],[-.2676199,.1652897,.0886097,-.3615036,-.4438245,-.094109,.5282219,.4636076,.3034789,-.2897024,.2738048,-.113045,-.3993581,-.3226433,.4065824,.0054288],[.1395164,.3990564,.0385789,.0168961,-.4542142,.2088327,.2964294,-.4607608,.4017231,.1250064,.0796739,.1949572,.3741626,-.4903731,-.298507,-.0781851]],"2/down0":[[.423616,.254439,.2391138,-.4219473,-.2541576,-.3291362,-.1323271,.3123045,-.1092332,-.0684511,.2564032,-.1279896,-.1782075,-.3831336,-.2247715,.1190923,.1993781,-.2014165,.080563,-.0390356,.2360273,.1300001,-.2028957,.0351194,.3764596,.0148355,-.1231399,-.1584646,-.0728853,.3846603,.138641,.0649911],[-.19967,-.0832584,-.2617869,.1570947,.1373594,.2250966,.0082042,-.0117008,.0847315,-.3044306,-.2751795,-.1358896,1078e-7,-.0653689,-.2021561,.2843454,-.1179175,-.1886107,-.0146008,-.078695,-.0590969,.2651676,-.2397775,-.0771156,.2715309,.1092571,-.3356911,.0135193,.0648873,.0966819,.0772062,-.0067795],[-.4304327,-.1318689,-.3550033,.4155752,-.0628479,.2929352,-.0098509,.1156005,.0730961,-.2860836,.2817981,-.0410977,.0391151,-.4004999,.3078242,.0441569,.4330657,.3515721,-.1379922,.2137926,.3825192,.0877099,-.10478,-.0930608,.2574197,-.1351282,-.0416515,-.1972492,.2234413,.0166878,.1695468,-.0940424],[-.0479877,.187707,.4293239,.111894,-.3068513,-.2339168,.1673766,.1328694,-.109818,-.4612715,-.3654734,-.1703759,.1704845,.0354332,.3200606,-.3200855,-.1777943,-.0924985,.104478,-.0454986,-.1451892,-.0516371,.2392712,-.1768217,.224249,.2532872,-.2287713,-.2892925,.1290405,.0972936,.302565,-.3703554],[-.2104557,-.1174646,-.2962629,.0463163,.2349149,.2102432,-.4106614,.1389716,.4066227,-.1053956,.3388832,.2003074,-.1768992,-.2658797,.3270926,.2362057,-.2346961,-.3929838,-.0399379,-.1345495,.2657371,-.4186357,.0135039,-.1656982,-.2564046,.1032091,.3110936,.2364715,.1295021,-.2010669,.2870763,.1788888],[.1702308,-.0933326,.0771579,.1573528,-.2406113,-.0588594,.2521925,.4407689,.5803175,-.1981526,.1613785,.1919632,-.4215472,.2922037,.0575914,-.330363,.0349484,.3865688,.3912844,-.447876,.0261663,.1940003,-.209429,.384281,.0378337,.2614588,-.1027176,.0307095,-.1280871,-.1658405,.1650906,-.0925376],[.123859,.2308321,-.193703,.0965702,-.3347061,.2136442,.1829899,.0918027,.1521916,.1284942,-.1084937,-.6015493,.0911085,-.2459427,.11822,-.3441453,-.2074373,.2199624,-.1356311,.0240824,-.1274745,-.2483748,-.0504835,.1476649,.1173179,.240561,.4604207,.4175501,-.3006901,.3047128,-.1062262,-.2808622],[-.3693265,.094815,-.1258534,.0178639,.0721662,.1556649,-.0403149,.3817179,.1041715,-.1635435,-.2791016,.4673085,-.4345098,-.2768794,-.1166693,.1142495,-.2159851,-.182267,.2280022,-.3694186,.185742,.0507601,-.0498071,-.0153217,-.1217197,-.0801453,.3324041,.2982485,.0462057,-.1370372,-.1986629,-.3910769],[-.017559,-.238252,.4647485,.2281914,-.1199829,-.0481116,.2203457,.1410332,-.3648557,-.4815275,.3947561,.208131,-.1769796,-.179625,-.1925124,-.1560158,.3443318,-.0534308,.0779353,-.301947,-.1403355,.2198182,-.1792954,-.1076815,.1524927,.1062629,.1486738,.1384655,.1280913,-.1439284,-.0875164,.1140391],[-.4006634,-.2008864,.2259787,.0892332,.2201224,-.3583921,.0496582,-.2904729,.1783379,.3921111,.0197155,-.098798,.1046071,-.0986141,-.1805303,.24145,-.0795859,.1288176,.1213975,-.012132,-.0209392,-.1380035,-.026179,.0387689,.4566482,.3510069,-.072254,.3644638,.0316075,-.2491041,-.117542,-.2225955],[-.2366263,-.5131211,.2765166,-.0404287,.2370604,-.1235482,.1729278,-.3072309,-.2099029,-.0729666,-.2334159,-.1034738,.2704928,-.1228831,.0029258,.1618108,.035157,.1062015,-.1823881,.2742889,-.1010885,-.2274481,-.0875386,-.0111363,-.1462794,-.2881298,-.0993941,-.430651,.0211034,.3396743,-.2090931,.2660052],[-.3563573,.0991736,465e-7,.0016527,-.1368297,.1959577,.0880709,.0116502,-.4136413,.1763439,-.1732798,.4110588,-.0347718,.0339639,-.2530269,.0481565,.2298408,-.1554147,-.37396,.1786409,-.0433659,.4767908,-.0916177,-.2699901,.0412094,.0551486,.1873169,-.1205975,.1394276,.0985925,-.4478041,.1546782],[.0482311,.3531335,-.0860253,.0399183,-.0408823,-.4512693,-.0332562,.0431415,.1084186,.3078013,.0827756,.3635818,-.2791921,-.1408523,.1567512,.1229869,.0506156,-.4078231,-.2007492,-.1210243,-.16267,-.0416121,-.4136446,.4456779,.0449659,-.0370207,-.1171461,.0069155,-.0566369,-.0773162,.0219073,-.3695995],[.159149,-.0092976,.1767112,-.1840759,-.2192177,-.0901185,-.5107042,-.0497605,.0471501,-.1494212,-.0723952,.081772,-.3971245,-.2290736,.1946333,-.299384,.0516136,-.4187715,-.3203966,-.2032231,.3699462,-.0615345,-.1843409,.3607511,-.2764026,-.1636932,-.1839857,.4633114,.1915121,-.4023027,.1840253,.3137088],[-.2396701,.1203329,.1815245,-.2380164,-.3282935,-.2484586,-.4524097,.2775116,-.1589103,-.3269603,-.2183328,-.2491551,-.3839426,.1246278,-.2393307,.2552031,.3878753,-.0670265,.1067501,-.1772396,-.1874556,.163221,.3017542,-.1399076,.0189063,.1395502,-.2475511,-.0745038,-.5166146,-.4364203,-.0044473,.300426],[-.1748154,-.2612889,.0156307,-.4007582,-.234881,-.4859417,.1662256,.2049518,-.0210289,.2844864,.1219433,-.3873399,.1707247,-.1181237,-.1282222,-.1009409,.2796294,.150946,-.3440118,.2464305,.3627048,-.1196574,-.3752056,.3959261,.0035452,-.0957212,-.0404246,.1900701,.1922732,-.0838611,-.2351154,.2887697]]};var vs=n=>document.getElementById(n),O6=n=>(100*n).toFixed(2)+"%",co=ba.heldout,B6=`
<section id="compare">
<div id="bases" role="group" aria-label="Active weights">
<button>Initial</button><button>Trained</button></div>
<div class="demoLine"><span id="modelPrompt"></span> <b>\u2026</b></div>
<div id="examples" role="group" aria-label="Example prompts">
<button>we learn to</button><button>the future is</button><button>machines learn</button>
</div>
<p id="basisInfo"></p>
<div class="compareRow"><span>Next word</span><span>Initial</span><span>Trained</span></div>
<div id="odds"></div>
<button id="moreWords">All 19 words \u2193</button>
<h3>What changed during training?</h3>
<div id="benchmarks"><div><span>Mean loss</span><b>${co.initial.nll.toFixed(3)} \u2192 ${co.trained.nll.toFixed(3)}</b></div><div><span>Top choice correct</span><b>${co.initial.correct} \u2192 ${co.trained.correct} of ${co.targets}</b></div></div>
<p>The full decoder learned on ${ba.train.sentences} short sentences about machines, light, time and space. These results use ${co.sentences} separate sentences. Lower loss means the model assigned more probability to the correct next words, measured by mean negative log probability.</p>
<details><summary>Data and limitations</summary>
<p>This toy language has 20 known inputs and 19 possible outputs. \u201CIntelligence\u201D is input-only. Training ignores that target. Other inputs keep a fixed vector for each spelling.</p>
<p>During ${ba.steps} AdamW steps the decoder updated 8,304 parameters, including all three attention blocks, embeddings and output weights. The training loss used ${Math.round(100*ba.smoothing)}% label smoothing.</p>
<p>The scores above refer to the standard decoder with MHA, RoPE, RMSNorm, SwiGLU and temperature 1. Changing the settings reuses matching projections. Extra experts, routing, latent KV and the encoder and cross-attention blocks use their initial weights. You can train each output matrix further in this tab.</p>
</details></section>`;function Cp(n,t,e,{change:i,example:s,inspect:r,highlight:o}){n("Compare weights",B6);let a=t.cfg.checkpoint==="Trained"?[e,t]:[t,e];for(let f of vs("bases").children){let u=f.textContent;f.setAttribute("aria-pressed",String(t.cfg.checkpoint===u)),f.onclick=()=>i(u)}vs("modelPrompt").textContent=t.tokens.join(" ");for(let f of vs("examples").children)f.onclick=()=>s(f.textContent);let l=t.tokens.filter(f=>!Ma.includes(f.toLowerCase())).length,c=(t.encoder?"Encoder\u2013decoder \xB7 ":"")+t.cfg.attention+" \xB7 T "+t.cfg.temperature.toFixed(2),h=a.map(f=>f.lesson.steps);vs("basisInfo").textContent=c+(l?" \xB7 "+l+" unseen "+(l===1?"input":"inputs"):" \xB7 all inputs known")+(h.some(Boolean)?" \xB7 "+h.join(" / ")+" local updates":"");let d=t.vocab.map((f,u)=>({token:f,p:a.map(m=>m.probabilities[u]),peak:Math.max(...a.map(m=>m.probabilities[u]))})).sort((f,u)=>u.peak-f.peak);for(let{token:f,p:u}of d){let m=document.createElement("button");m.className="compareRow";let x=t.ranking.findIndex(g=>g.token===f);m.innerHTML="<span></span><span></span><span></span>",m.children[0].textContent=f,u.forEach((g,p)=>{let v=m.children[p+1];v.style.setProperty("--pct",100*g+"%"),v.textContent=O6(g),v.title=String(g)}),m.onmouseenter=()=>o(x),m.onmouseleave=()=>o(),m.onclick=()=>r(x),vs("odds").append(m)}vs("moreWords").onclick=()=>{let f=vs("odds").classList.toggle("expanded");vs("moreWords").textContent=f?"Top five \u2191":"All 19 words \u2193"}}function al(n){let t=n&128?-1:1,e=n>>3&15,i=n&7;if(e===15&&i===7)return NaN;let s=e===0?i*2**-9:(1+i/8)*2**(e-7);return t*s}var ol=Array.from({length:127},(n,t)=>al(t));function z6(n){if(Number.isNaN(n))return 127;let t=n<0||Object.is(n,-0)?128:0,e=Math.abs(n),i=0,s=126;if(e>=ol[s])return t|s;for(;s-i>1;){let o=i+s>>1;e<ol[o]?s=o:i=o}let r=(ol[s]+ol[i])*.5;return t|(e>r||e===r&&i%2?s:i)}function Rp(n,t,e,i){let s=e.precision,r={FP32:32,FP8:8,INT8:8,INT4:4}[s],o=r===32?0:4,a=r*t/8+o,l=e.layout==="Paged"?4:n,c=Array.from({length:Math.ceil(n/l)},(h,d)=>{let f=i?.pages[d];if(f&&l===i.pageSize&&(d+1)*l<=i.count)return f;let u=new Uint8Array(l*a);return f&&u.set(f.subarray(0,u.length)),u});return{count:n,width:t,stride:a,bits:r,precision:s,header:o,pageSize:l,pages:c,bytes:c.length*l*a}}function Cu(n,t){let e=n.pages[Math.floor(t/n.pageSize)];return new DataView(e.buffer,t%n.pageSize*n.stride,n.stride)}function Pp(n,t,e){let i=Cu(n,t),{bits:s}=n;if(s===32){e.forEach((l,c)=>i.setFloat32(c*4,l,!0));return}let r=n.precision==="FP8",o=r?448:2**(s-1)-1,a=Math.fround(Math.max(...e.map(Math.abs))/o)||1;i.setFloat32(0,a,!0),e.forEach((l,c)=>{if(r){i.setUint8(4+c,z6(l/a));return}let h=Math.max(-o,Math.min(o,Math.round(l/a)));if(s===8)i.setInt8(4+c,h);else{let d=4+Math.floor(c/2);i.setUint8(d,c%2?i.getUint8(d)&15|(h&15)<<4:h&15)}})}function Sa(n,t){let e=Cu(n,t),{bits:i,width:s}=n,r=i===32?1:e.getFloat32(0,!0);if(n.precision==="FP8"){let a=Array.from({length:s},(l,c)=>e.getUint8(4+c));return{scale:r,codes:a,values:a.map(l=>al(l)*r)}}let o=Array.from({length:s},(a,l)=>{if(i===32)return e.getFloat32(l*4,!0);if(i===8)return e.getInt8(4+l);let c=e.getUint8(4+Math.floor(l/2))>>4*(l%2)&15;return c>=8?c-16:c});return{scale:r,codes:o,values:o.map(a=>a*r)}}function cl(n,t,e=-1){let{store:i,cache:s}=n,{header:r,bits:o}=i,a=Sa(i,t),l=s[t].payload,c=l.map((E,w)=>a.values[w]-E),h=Math.max(...c.map(Math.abs)),d=Math.sqrt(c.reduce((E,w)=>E+w*w,0)/l.length),f=e>=0&&e<l.length?e:c.findIndex(E=>Math.abs(E)===h),u=r+Math.floor(f*o/8),m=Cu(i,t),x=o===32?m.getUint32(u,!0):m.getUint8(u),p=(o===4?x>>4*(f%2)&15:x).toString(2).padStart(o,"0"),b=(s[t].latent?"Latent":f<l.length/2?"K":"V")+" "+(1+f%(s[t].latent?l.length:l.length/2)),M=t%i.pageSize*i.stride+u;return{packet:a,reference:l,errors:c,rmse:d,maximum:h,d:f,binary:p,raw:x,pageByte:M,name:b}}var Pu=new Map;for(let[n,t]of Object.entries(Au))if(n!=="embed"){if(!/^[0-2]\/[QKV]$/.test(n)){Pu.set(n,t);continue}for(let e=0;e<4;e++)Pu.set(n+e,t.slice(4*e,4*e+4))}var V6=n=>Ma.indexOf(n.toLowerCase()),vn=(n,t)=>Array.from({length:n},(e,i)=>t(i)),dn=(n,t)=>n.reduce((e,i,s)=>e+i*t[s],0),ll=(n,t)=>n.map((e,i)=>e+t[i]);function sr(n){let t=Math.max(...n),e=n.map(s=>Math.exp(s-t)),i=e.reduce((s,r)=>s+r);return e.map(s=>s/i)}function H6(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}var Ru=new Map;function hl(n,t,e,i){if(i?.checkpoint==="Trained"){let r=Pu.get(e);if(r?.length===t&&r[0].length===n.length)return r}let s=[e,n.length,t].join("/");if(!Ru.has(s)){let r=H6([...s].reduce((o,a)=>Math.imul(31,o)+a.charCodeAt(0),17));Ru.set(s,vn(t,()=>n.map(()=>(r()-.5)*Math.sqrt(12/n.length))))}return Ru.get(s)}function Ip(n,t,e,i){return hl(n,t,e,i).map(s=>dn(s,n))}function wa(n,t){let e=n.reduce((o,a)=>o+a)/n.length,i=dn(n,n)/n.length,s=i-e*e,r=t==="LayerNorm";return{mean:e,variance:s,rms:Math.sqrt(i),output:n.map(o=>(o-(r?e:0))/Math.sqrt((r?s:i)+1e-5))}}function Ki(n,t){return vn(n/2,e=>t/1e4**(2*e/n))}function G6(n,t){let e=Ki(n.length,t);return n.map((i,s)=>{let r=e[Math.floor(s/2)];return i*Math.cos(r)+(s%2?1:-1)*n[s^1]*Math.sin(r)})}var ul={checkpoint:"Trained",architecture:"Decoder",source:"A distant signal",attention:"MHA",position:"RoPE",norm:"RMSNorm",mlp:"SwiGLU",mask:"Causal",layout:"Dense",precision:"FP32",temperature:1};function Iu(n,t=ul){let e=V6(n);return e>=0&&t.checkpoint==="Trained"?Au.embed[e].slice():Ip([1],16,"token/"+(Ma[e]??n))}function dl(n,t={},e=null){let i={...ul,...t},s=n.match(/[\p{L}\p{N}]+|[^\s]/gu)||[],r=s.length?s.slice(-16):["\u2205"],o=s.length,a=Ap.slice(),l=r.map(S=>Iu(S,i)),c=r.map((S,T)=>{let y=Ki(16,T);return vn(16,_=>i.position==="Sinusoidal"?Math.sin(y[Math.floor(_/2)]+_%2*Math.PI/2):0)}),h=l.map((S,T)=>ll(S,c[T])),d=h,f=i.attention==="MLA",u={GQA:2,MQA:1}[i.attention]||4,m=i.architecture!=="Encoder"&&e&&JSON.stringify(e.cfg)===JSON.stringify(i)&&e.tokens.length===r.length-1&&e.tokens.every((S,T)=>r[T]===S)?e.tokens.length:0,x=i.architecture==="Encoder",g=i.architecture==="Encoder\u2013decoder"?m?e.encoder:dl(i.source,{...i,architecture:"Encoder",mask:"Full",precision:"FP32",temperature:1,layout:"Dense"}):null,p=vn(3,S=>{let T=(x?"source/":"")+S+"/",y=(D,F,N)=>Ip(D,F,T+N,i),_=(D,F)=>i.position==="RoPE"?G6(D,F):D,A=e?.layers[S],R=Rp(r.length,f?4:u*8,i,m?A.store:null),C=d.map((D,F)=>{let N=F<m?A.cache[F].pre:wa(D,i.norm),z=F<m?A.cache[F].q0:vn(4,rt=>y(N.output,4,"Q"+rt)),V=F<m&&!f?A.cache[F].k0:f?null:vn(u,rt=>y(N.output,4,"K"+rt)),W=A?.cache[F]?.payload;F>=m&&(W=f?y(N.output,4,"latent"):[...V.flatMap(rt=>_(rt,F)),...vn(u,rt=>y(N.output,4,"V"+rt)).flat()],Pp(R,F,W));let{values:j}=Sa(R,F),it=f?j:null,pt=f?vn(u,rt=>y(it,4,"K"+rt)):V;return{pre:N,payload:W,latent:it,q0:z,k0:pt,Q:z.map(rt=>_(rt,F)),K:vn(u,rt=>f?_(pt[rt],F):j.slice(rt*4,rt*4+4)),V:vn(u,rt=>f?y(it,4,"V"+rt):j.slice((u+rt)*4,(u+rt+1)*4))}}),P=g?m?A.memory:g.context.map(D=>({K:vn(4,F=>y(D,4,"crossK"+F)),V:vn(4,F=>y(D,4,"crossV"+F))})):null,L=C.map(({Q:D},F)=>{if(F<m){let J=A.rows[F];return{...J,heads:J.heads.map(ft=>({...ft,scores:[...ft.scores,-1/0],weights:[...ft.weights,0]}))}}let N=D.map((J,ft)=>{let O=Math.floor(ft*u/4),_t=C.map(({K:Ut},Pt)=>!x&&(Pt>F||i.mask==="Window 4"&&F-Pt>=4)?-1/0:dn(J,Ut[O])/2),At=sr(_t),Lt=vn(4,Ut=>At.reduce((Pt,gt,Yt)=>Pt+gt*C[Yt].V[O][Ut],0));return{group:O,scores:_t,weights:At,value:Lt}}),z=y(N.flatMap(J=>J.value),16,"O"),V=ll(d[F],z),W=V,j=null;if(P){let J=wa(V,i.norm),ft=vn(4,_t=>{let At=y(J.output,4,"crossQ"+_t),Lt=P.map(gt=>dn(At,gt.K[_t])/2),Ut=sr(Lt),Pt=vn(4,gt=>Ut.reduce((Yt,de,fe)=>Yt+de*P[fe].V[_t][gt],0));return{q:At,scores:Lt,weights:Ut,value:Pt}}),O=y(ft.flatMap(_t=>_t.value),16,"crossO");j={pre:J,heads:ft,update:O},W=ll(V,O)}let it=wa(W,i.norm),pt=i.mlp==="MoE"?sr(y(it.output,4,"router")):[1],rt=pt.indexOf(Math.max(...pt)),$=y(it.output,32,"gate"+rt),tt=y(it.output,32,"up"+rt),yt=$.map((J,ft)=>J/(1+Math.exp(-J))*tt[ft]),St=hl(yt,16,T+"down"+rt,i),Rt=St.map(J=>dn(J,yt)*pt[rt]);return{heads:N,attention:z,selfResidual:V,cross:j,residual:W,post:it,routing:pt,expert:rt,gate:$,up:tt,product:yt,downWeights:St,down:Rt,output:ll(W,Rt)}});return d=L.map(D=>D.output),{cache:C,rows:L,store:R,memory:P}});if(x)return{tokens:r,tokenCount:o,embeddings:l,offsets:c,input:h,cfg:i,layers:p,groups:u,reuse:m,context:d.map(S=>wa(S,i.norm).output)};let v=wa(d.at(-1),i.norm),b=hl(v.output,a.length,"unembed",i),M=b.map(S=>dn(S,v.output)),{ranking:E,probabilities:w}=Ta({vocab:a,logits:M},i.temperature);return{tokens:r,tokenCount:o,encoder:g,embeddings:l,offsets:c,vocab:a,cfg:i,input:h,layers:p,final:v,unembedding:b,logits:M,probabilities:w,ranking:E,groups:u,reuse:m}}function Ta({vocab:n,logits:t},e=1){if(!(e>0&&Number.isFinite(e)))throw RangeError("Invalid temperature");let i=sr(t.map(r=>r/e)),s=n.map((r,o)=>({token:r,p:i[o],logit:t[o]})).sort((r,o)=>o.p-r.p);return{probabilities:i,ranking:s}}function fl(n,t=Math.random()){if(!Number.isFinite(t)||t<0||t>=1)throw RangeError("A draw must lie in [0, 1)");let e=n.ranking,i=0;for(let[s,r]of e.entries()){let o=s===e.length-1?1:Math.min(1,i+r.p);if(t<o)return{rank:s,...r,low:i,high:o,r:t,ranking:e};i=o}}function pl(n,t=-1){let e=n.product.map((i,s)=>Math.abs(i*(n.downWeights[t]?.[s]??1)));return e.indexOf(Math.max(...e))}function Lp(n,t,e,i,s){let r=n.layers[t].cache[e],o=i==="Latent",a=!!r.latent&&(i==="K"||i==="V"),l=a?r.latent:r.pre.output,c=Math.floor(s/4),h=s%4,d=(n.cfg.architecture==="Encoder"?"source/":"")+t+"/",f=hl(l,4,d+(o?"latent":i+c),n.cfg),u=f[h].map((E,w)=>l[w]*E),m=u.reduce((E,w)=>E+w,0),x=(i==="Q"||i==="K")&&n.cfg.position==="RoPE",g=x?Ki(4,e)[Math.floor(h/2)]:null,p=x?dn(l,f[h^1]):null,v=x?m*Math.cos(g)+(h%2?1:-1)*p*Math.sin(g):m,b=o||!a&&i!=="Q",M=o?r.latent[h]:r[i][c][h];return{input:l,weights:f[h],terms:u,direct:m,angle:g,mate:p,before:v,value:M,group:c,d:h,reconstructed:a,storage:b?n.cfg.precision:null}}var Ai=(...n)=>new k(...n),{smoothstep:Lu}=ge,rr=2450,Dp=3700;function W6({ranking:n,rank:t,count:e,loop:i,heightScale:s}){let{x:r,z:o,height:a}=ys(t,n,s),l=Ai(r,a-1.916,o),c=Math.min(16,e+1),h=.5*(c-1)*Math.min(.94,6/c);return new us(i?[l,Ai(r,a-1.02,o),Ai(13.48,5.38,3.61),Ai(6.88,6.77,4.4),Ai(-1.1,6.68,4.15),Ai(-8.2,5.65,4.08),Ai(-12.52,3.68,h+.48),Ai(-13,1.134,h)]:[l,Ai(r,a-1.17,o),Ai(r,a-.54,o)])}function Up(n,t){let e={depthMap:t.depthMap,resolution:t.resolution,head:{value:0},alpha:{value:0},clock:t.clock},i=(u,m)=>new ue({uniforms:e,depthTest:!1,depthWrite:!1,transparent:!0,blending:An,vertexShader:u,fragmentShader:m}),s=i(`
 varying vec2 st;
 void main(){
  st=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,`
 uniform sampler2D depthMap;
 uniform vec2 resolution;
 uniform float head,alpha,clock;
 varying vec2 st;
 void main(){
   float gap=head-st.x;
   if(gap<0.)discard;
   float depth=texture2D(depthMap,gl_FragCoord.xy/resolution).r;
   float occluded=gl_FragCoord.z>depth+.000013?.25:1.;
   float untilEnd=1.-smoothstep(.09,.45,gap);
   float lengthwise=smoothstep(.35,1.,sin(6.283*(st.x*21.-clock*3.)));
   float along=.04+.68*untilEnd+.28*lengthwise;
   gl_FragColor=vec4(mix(vec3(1.,.34,.057),vec3(1.,.88,.47),untilEnd),occluded*alpha*along);
 }`),r=i(`
  uniform float head,clock;
  uniform vec2 resolution;
  attribute vec3 seed;
  varying float amount;
  void main(){
   float behind=head-seed.x;
   float pulse=exp(-abs(behind)*11.);
   float activeWave=step(0.,behind);
   float a=seed.y*6.283+clock*3.41;
   vec3 p=position+vec3(cos(a),sin(a),cos(2.*a))*seed.z*(.04+.31*pulse);
   vec4 eye=modelViewMatrix*vec4(p,1.);
   amount=activeWave*(.045+.85*pulse);
   gl_Position=projectionMatrix*eye;
   gl_PointSize=clamp((.21+.88*pulse)*resolution.y/max(.1,-eye.z),1.,88.);
  }`,`
  uniform float alpha;
  uniform sampler2D depthMap;
  uniform vec2 resolution;
  varying float amount;
  void main(){
   float depth=texture2D(depthMap,gl_FragCoord.xy/resolution).r;
   float front=gl_FragCoord.z<depth+.000009?1.:.15;
   float r=length(gl_PointCoord-.5);
   float lum=.91*exp(-180.*r*r)+.065*exp(-21.*r*r);
   gl_FragColor=vec4(1.,.593,.135,front*alpha*amount*lum);
  }`),o,a,l,c,h;function d(){l&&(n.remove(l,c),l.geometry.dispose(),c.geometry.dispose(),l=c=h=a=o=null)}function f(u){d(),o=u,a=W6(u),l=new he(new ia(a,u.loop?112:8,.037,6),s);let m=new le,x=[],g=[],p=u.loop?608:54;for(let v=0;v<p;v++)x.push(...a.getPointAt(v/p).toArray()),g.push(v/p,v*.61803399%1,v*.821955%1);m.setAttribute("position",new ee(x,3)),m.setAttribute("seed",new ee(g,3)),c=new jn(m,r),l.frustumCulled=c.frustumCulled=!1,n.add(l,c),h={source:!1,focus:0,skip:0,tokens:[u.token],values:[Iu(u.token,u.cfg)]}}return u=>{if(!u||u.elapsed>(u.loop?rr:Dp))return d(),null;u!==o&&f(u);let m=u.elapsed/(u.loop?rr:Dp),x=Lu(m,0,u.loop?1:.28),g=Lu(m,0,.075)*(u.loop?1:1-Lu(m,.77,1));return e.head.value=x,e.alpha.value=g,{step:h,sample:!0,pose:a.getPointAt(x),phase:m,fade:g}}}var gi=n=>document.getElementById(n),Du=n=>(100*n).toFixed(3)+"%";function Np(n,t,e){let{token:i,ranking:s,rank:r,r:o,low:a,high:l,temperature:c}=n;t("How the token was sampled",`
 <div id="sampleDetail">
 <div id="actualPick"></div>
 <p>Temperature <span id="usedTemperature"></span>. Each word occupies its share of the interval from zero to one. The random draw lands in exactly one band.</p>
 <div id="cdf"></div>
 <input type="range" min="0" step="any" max="0.9999999999999999" id="probe" aria-label="Explore a random draw"/>
 <output id="probeWord"></output>
 <p>Move the slider or select a row to test another draw. This leaves the generated text unchanged.</p>
 <div id="drawActions"><button id="originalDraw">Original draw</button><button id="resumeLoop" class="primary">\u25B6 Resume</button></div>
 <div id="bands"></div></div>`),gi("actualPick").textContent="\u201C"+i+"\u201D \xB7 rank "+(r+1)+" \xB7 "+Du(n.p),gi("actualPick").title="Actual draw "+o+" in ["+a+", "+l+")",gi("usedTemperature").textContent=String(c),gi("resumeLoop").hidden=!e,e&&(gi("resumeLoop").onclick=e);let h=gi("cdf"),d=gi("probe"),f=gi("bands"),u=0;for(let[x,g]of s.entries()){let p=x===s.length-1?1:Math.min(1,u+g.p),v=u+(p-u)/2,b=document.createElement("span");b.style.width=g.p*100+"%",b.title=g.token+" \xB7 "+Du(g.p),h.append(b);let M=document.createElement("button");M.title="["+u+", "+p+")",M.disabled=!(u<p),M.innerHTML="<span></span><span></span><span></span>",M.children[0].textContent=x+1+"  "+g.token,M.children[1].textContent=Du(g.p),M.children[2].textContent="\u03A3 "+p.toFixed(6),M.onclick=()=>m(v),x===r&&M.classList.add("actual"),f.append(M),u=p}function m(x){d.value=x;let g=fl(n,x);gi("probeWord").textContent="r = "+x.toFixed(7)+" \u2192 "+g.token+`
[`+g.low.toFixed(7)+", "+g.high.toFixed(7)+")",gi("probeWord").title=x+" in ["+g.low+", "+g.high+")",h.style.setProperty("--at",x*100+"%"),[...h.children].forEach((p,v)=>{p.classList.toggle("chosen",v===g.rank),f.children[v].setAttribute("aria-pressed",String(v===g.rank))})}d.oninput=()=>m(Math.min(1-Number.EPSILON/2,d.valueAsNumber)),gi("originalDraw").onclick=()=>m(o),m(o)}var Uu=[3,4,5,6,7,10,"encoder","cross"],Fp={1:[-12.89,.15,0,3.6,3.23,6.34],2:[-10.81,.38,0,.64,6.41,6.75],3:[-9.6,.48,0,.54,6.84,6.66],4:[-7.96,2.13,0,3.36,7.19,6.46],5:[-7.95,-2.24,2.5,3.43,2.54,2.83],6:[-6.4,.08,0,6.66,1.2,6.82],7:[-4.7,.03,0,2.96,8.34,6.48],8:[13.91,.67,0,4.16,7,6.88],9:[2.65,-3.1,4.08,4.88,1.94,1.46],10:[-3.5,-3.05,3.89,2.17,2.28,1.77],encoder:[-6.91,3.16,-11,6.51,5.72,6.39],cross:[-7.76,2.86,-5.3,3.22,5.83,5.42]};function X6(n,t){if(!Fp[n])return null;let[e,i,s,...r]=Fp[n];return{x:e+(Uu.includes(n)?7*t:0),y:i,z:s,size:r}}function Op(n,t){let e={tone:{value:new ut},dimensions:{value:new k}},i=new ue({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:An,vertexShader:`
    varying vec3 coord;
    void main(){coord=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec3 coord;
    uniform vec3 tone,dimensions;
    void main(){
      vec3 d=(.5-abs(coord))*dimensions;
      float border=max(min(d.x,d.y),min(max(d.x,d.y),d.z));
      float farSide=max(d.x,max(d.y,d.z));
      float px=max(.009,fwidth(border));
      float edge=1.-smoothstep(.022,.048+px*1.85,border);
      float corner=1.-smoothstep(.1,.47,farSide);
      float glow=exp(-border*10.);
      gl_FragColor=vec4(mix(tone,vec3(1.),corner*.65),.025+glow*.16+edge*(.77+.22*corner));
    }`}),s=new he(new on,i);return s.renderOrder=8,s.visible=!1,n.add(s),(r,o)=>{s.visible=!!r,r&&(s.position.set(r.x,r.y,r.z),s.scale.set(...r.size),e.tone.value.set(o),e.dimensions.value.copy(s.scale)),t.locate(r)}}var kp=n=>document.querySelector(n);function Bp({stages:n,world:t,entries:e,current:i,block:s,dual:r,leave:o,visit:a,library:l}){let c=kp("#content"),h=n.map(([E,w,S],T)=>({stage:T,name:E,tone:S,count:e.filter(y=>y.stage===T).length}));h.push({name:"Encoder",stage:"encoder",tone:"#65ffe5"},{name:"Cross-attention",stage:"cross",tone:"#ffcb76"});let d=document.createElement("div");d.id="destinations";let f=Math.max(0,h.findIndex(E=>E.stage===i)),u=0,m=[],x=[];d.innerHTML='<div class="blockSwitch"><span>Block</span><div></div></div>';let g=d.querySelector(".blockSwitch div");for(let E=0;E<3;E++){let w=document.createElement("button");w.textContent=String(E+1),w.setAttribute("aria-label","Block "+(E+1)),w.onclick=()=>p(E),x.push(w),g.append(w)}function p(E){s=(E+3)%3,x.forEach((w,S)=>w.setAttribute("aria-pressed",String(S===s))),m.forEach(([w],S)=>{let{stage:T}=h[S];w.href="#flight/"+(r&&T===0?"dual":T)+(Uu.includes(T)?"/"+(s+1):"")}),v(f,u)}function v(E,w,S=!1){f=E,u=Math.max(0,Math.min(w,m[E].length-1));let T=m[f][u],{stage:y,tone:_}=h[f];kp("#heading").textContent="Flight map \xB7 "+e.length,d.querySelector(".blockSwitch span").textContent=Uu.includes(y)?"Block "+(s+1):"Block";for(let A of m)A[0].parentNode.classList.toggle("highlighted",A.includes(T));if(t.locate(X6(y,s),_),S){T.focus({preventScroll:!0});let A=c.closest("aside"),R=T.getBoundingClientRect(),C=A.getBoundingClientRect(),P=d.firstChild.getBoundingClientRect().bottom;R.top<P?A.scrollTop+=R.top-P-4:R.bottom>C.bottom-4&&(A.scrollTop+=R.bottom-C.bottom+8)}}function b(E,w){let S=(f+w+h.length)%h.length;v(S,Math.max(0,u+E),!0)}for(let[E,{name:w,stage:S,count:T,tone:y}]of h.entries()){if(S==="encoder"){let C=document.createElement("small");C.textContent="Encoder\u2013decoder",d.append(C)}let _=document.createElement("div");_.className="destination",_.style.setProperty("--tone",y);let A=document.createElement("a");A.textContent=w,A.setAttribute("aria-label","Fly to "+w),S===i&&A.setAttribute("aria-current","location"),A.dataset.place=S,A.onclick=C=>{C.ctrlKey||C.shiftKey||C.altKey||C.metaKey||(C.preventDefault(),a(A.hash))};let R=[A];if(T){let C=document.createElement("button");C.textContent=T,C.title="Browse "+T+" entries",C.setAttribute("aria-label","Browse "+T+" "+w+" entries"),C.onclick=()=>l(S),R.push(C)}R.forEach((C,P)=>{C.onfocus=()=>v(E,P),C.onpointerenter=L=>{L.pointerType!=="touch"&&v(E,P)},_.append(C)}),m.push(R),d.append(_)}c.replaceChildren(d),p(s);let M=()=>{let E=innerWidth/innerHeight,w=innerWidth<=760,S=(w?new k(-10,49,17):new k(-11,32,23)).multiplyScalar(w?Math.max(1,.66/E):Math.max(.91,1.67/E));r&&S.multiplyScalar(w?1.05:1.16),t.fly(new k(0,.22,r?-4.9:.61),S)};return M(),v(f,0,!0),{view:M,end(){t.locate(null),d.remove()},key(E){let w={ArrowDown:[0,1],ArrowUp:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]};if(w[E])return b(...w[E]),!0;if(E==="[")p(s-1);else if(E==="]")p(s+1);else return!1;return!0},pad(E){if(E(1)){o();return}(E(4)||E(5))&&p(s+(E(4)?-1:1)),(E(12)||E(13))&&b(0,E(12)?-1:1),(E(14)||E(15))&&b(E(14)?-1:1,0),E(0)&&m[f][u].click()}}}function xi(n,t,e,i,s,r=-1){let o=n.encoder,a=(t?n:o).tokens,l=o.tokens,c=a[i]===void 0?a.length-1:i,h=(t?n:o).layers[e],d=h.rows[c],f=(t?d.cross:d).heads[s],u=t?h.memory:h.cache,m=t?s:f.group,x=t?f.q:h.cache[c].Q[s],{weights:g,scores:p,value:v}=f,b=g.indexOf(Math.max(...g)),M=l[r]===void 0?b:r,E=u[M].K[m],w=u[M].V[m],S=x.map((y,_)=>y*E[_]/Math.sqrt(x.length)),T=w.map(y=>y*g[M]);return{queries:a,keys:l,q:c,h:s,k:M,group:m,Q:x,K:E,V:w,weights:g,scores:p,value:v,scaled:S,contribution:T,layer:e,cross:t,best:b}}var Zi=n=>Number(n.toPrecision(6)).toString(),zp=n=>document.getElementById(n),Vp=`<details id="dotTerms" hidden>
  <summary>Trace projection</summary>
  <div class="dotMath"></div>
  <table><thead><tr><th>i</th><th>Input</th><th>Weight</th><th>Product</th></tr></thead>
  <tbody></tbody></table>
  <output id="factor" hidden></output>
</details>`;function Hp(n,t,e,i,s){let r=n.source?t.encoder:t,o=Lp(r,n.layer,e,i,s),{d:a,group:l,angle:c,mate:h,direct:d,before:f,storage:u,value:m,input:x,weights:g,terms:p,reconstructed:v}=o,b=i==="Q"||v?"Head "+(l+1):i==="Latent"?"Latent":"KV group "+(l+1),M=zp("dotTerms"),E=i==="Latent"?b:b+" \xB7 "+i;M.querySelector("summary").textContent=E+" \xB7 C"+(s+1)+" \xB7 "+x.length+" products";let w=M.querySelector(".dotMath");w.replaceChildren();let S=A=>{let R=document.createElement("p");R.textContent=A,w.append(R)};S("Dot product of "+(v?"stored latent channels":"normalized inputs")+" and weight row "+(a+1)+" = "+Zi(d)),c!==null&&(S("RoPE \xB7 \u03B8 = "+Zi(c)+" rad at position "+e),S(Zi(d)+" \xD7 cos \u03B8 "+(a%2?"+":"\u2212")+" ("+Zi(h)+") \xD7 sin \u03B8 = "+Zi(f))),u&&S(u+" write and read \xB7 "+Zi(f)+" \u2192 "+Zi(m)+" \xB7 \u0394 "+Zi(m-f));let T=zp("factor");T.hidden=!0;let y=Math.max(1e-12,...p.map(Math.abs)),_=M.querySelector("tbody");_.replaceChildren();for(let[A,R]of p.entries()){let C=_.insertRow();for(let D of[A+1,x[A],g[A],R]){let F=C.insertCell();F.textContent=Zi(D),F.title=D,F.dataset.exact=D}let P=C.lastElementChild,L=document.createElement("button");L.textContent=P.textContent,L.style.setProperty("--bar",100*Math.abs(R)/y+"%"),L.style.setProperty("--ink",R<0?"#ff529443":"#32ffee32"),L.setAttribute("aria-label","Show full calculation for product "+(A+1)+", "+R),L.setAttribute("aria-pressed","false"),L.setAttribute("aria-controls","factor"),L.onclick=()=>{let D=L.getAttribute("aria-pressed")==="true";for(let N of _.querySelectorAll('[aria-pressed="true"]'))N.setAttribute("aria-pressed","false");if(T.hidden=D,D)return;L.setAttribute("aria-pressed","true"),T.textContent="i = "+(A+1)+" \xB7 "+x[A]+" \xD7 "+g[A]+" = "+R;let F=L.getBoundingClientRect().bottom+8-T.getBoundingClientRect().top;F>0&&(M.closest("aside").scrollTop+=F)},P.replaceChildren(L)}return i!=="Q"&&!v&&i!=="Latent"?l*4/r.groups:l}var Vn=n=>document.getElementById(n),q6=`<section id="signal">
<div class="signalBar">
<button id="priorStep" aria-label="Previous operation">\u2190</button>
<button id="resumeSignal">\u25B6 Resume</button>
<button id="nextStep" aria-label="Next operation">\u2192</button>
</div>
<p id="stepName"></p>
<label>Token<select id="packetLane"></select></label>
<div id="roles" role="group" aria-label="Attention projections" hidden></div>
<div id="flowCells"></div>
<output id="datum"></output>
${Vp}
<p id="stepDescription"></p>
</section>`;function Y6(n,t){return n.section==="Position"&&t.position==="None"?"No positional offset or rotation is applied.":n.section==="Position"?t.position==="RoPE"?"The input is unchanged here. RoPE rotates paired channels of Q and K in each attention block.":"Each channel adds its sinusoidal offset to the embedding.":n.label.endsWith("Weighted values")?"Each row is one head\u2019s weighted sum of value vectors. Read the four rows together for the input to the output projection.":n.label.includes("Q \xB7 ")?"Four projected queries, one per row. Select K or V to inspect the vectors read by attention.":n.label.includes("Residual")?n.readout.split(" \xB7 ")[0]+" addition.":n.label.endsWith("Attention")||n.section==="Cross-attention"?"The output projection combines the four heads. This is the update before residual addition.":n.section==="Feed-forward"?"Sixteen channels after the down projection, before residual addition.":n.label==="Logits"?"Dot products with the rows of the output matrix, in vocabulary order.":n.label==="Sampling"?"Softmax of the logits divided by temperature, in vocabulary order. Sampling draws from this distribution.":n.label.endsWith("norm")||n.label.endsWith("Norm")?t.norm+" output.":n.label.endsWith("Embedding")?t.checkpoint==="Initial"?"Each distinct spelling has an initial embedding. Known words ignore case.":"The decoder learned 20 word embeddings. Unseen tokens use the initial vector for that spelling.":"Normalized encoder output for cross-attention."}function Nu(n,t,e,i,s=()=>{}){n("Live tensor",q6,!0);let r=Vn("packetLane"),o=0,a;Vn("priorStep").onclick=()=>t(-1),Vn("nextStep").onclick=()=>t(1),Vn("resumeSignal").onclick=e;function l({step:c},h,d){if(c===a)return;let f=h.indexOf(c);a=c,Vn("stepName").textContent=f+1+" / "+h.length+" \xB7 "+c.label,Vn("priorStep").disabled=f===0,Vn("nextStep").disabled=f===h.length-1;let u=Math.max(c.focus,c.skip);i=i>=u&&i<c.tokens.length?i:c.tokens.length-1,r.replaceChildren();for(let w=u;w<c.tokens.length;w++)r.add(new Option(w+1+" \xB7 "+c.tokens[w],w));r.value=i,r.disabled=r.length<2;let m=!!c.values.length,x=Vn("flowCells");x.classList.toggle("vocabulary",!m);let g=c.source?d.encoder:d,p=c.label.includes("Q \xB7 "),v="Q",b=Vn("roles");b.hidden=Vn("dotTerms").hidden=!p,Vn("dotTerms").open=!1,b.replaceChildren();let M=(m?" Mint is nonnegative. Pink is negative.":"")+(c.skip&&c.values.length>1?" "+c.skip+" cached tokens skipped.":"");if(p)for(let w of["Q","K","V",...g.cfg.attention==="MLA"?["Latent"]:[]]){let S=document.createElement("button");S.textContent=w,S.title={Q:"Queries",K:"Keys",V:"Values",Latent:"Compressed latent channels"}[w],S.onclick=()=>{v=w,E()},b.append(S)}function E(){for(let _ of b.children)_.setAttribute("aria-pressed",String(v===_.textContent));let w=p&&g.layers[c.layer].cache[i],S=v==="Q"?Y6(c,d.cfg):v==="Latent"?"These four stored channels reconstruct all keys and values for this token.":{K:"Keys",V:"Values"}[v]+" as read by attention. "+(w.latent?"Each row is one reconstructed head.":"One row for each stored KV group.");Vn("stepDescription").textContent=S+M+(p?" Expand the products and select a bar for full precision.":"");let T=v==="Latent"?w.latent:v!=="Q"?w[v].flat():m?c.values[i-c.focus]:c.label==="Logits"?d.logits:d.probabilities;o>=T.length&&(o=0),x.replaceChildren();let y=_=>{o=_;for(let[C,P]of Array.from(x.children).entries())P.setAttribute("aria-pressed",String(C===_));Vn("datum").textContent=(m?"C"+(_+1):d.vocab[_])+" = "+T[_];let A=p?Hp(c,d,i,v,_):null,R=A===null?_:4*A+_%4;l.highlight=()=>s(c,i,R),l.highlight()};for(let[_,A]of T.entries()){let R=document.createElement("button"),C=m?"C"+(_+1):d.vocab[_];R.title=C+" = "+A,R.setAttribute("aria-label",R.title),R.dataset.value=A,R.textContent=m?A.toFixed(3):C+" "+A.toFixed(3),R.style.setProperty("--fill",A<0?"255 64 138":"31 255 209"),R.style.setProperty("--energy",.05+.26*Math.abs(Math.tanh(A))),R.onclick=()=>y(_),x.append(R)}y(o)}r.onchange=()=>{i=+r.value,E()},E()}return l}var Ea={self:2.69,cross:3.15,mlp:6.22};function Gp(n,t=n.tokens.length-1){let e=n.input[t],i=[];for(let[s,r]of n.layers.entries()){let a=function(l,c,h,d,f){let u=0;for(let x=1;x<d.length;x++)Math.abs(d[x])>Math.abs(d[u])&&(u=x);let m=Math.sqrt(d.reduce((x,g)=>x+g*g,0)/d.length);i.push({kind:l,l:s,token:t,name:c,color:h,channel:u,rms:m,at:-9.6+s*7+Ea[l],before:e[u],update:d[u],after:f[u]}),e=f},o=r.rows[t];a("self","Self","#ffbb67",o.attention,o.selfResidual),o.cross&&a("cross","Cross","#ff7eaf",o.cross.update,o.residual),a("mlp","MLP","#bc8aff",o.down,o.output)}return i}function Fu(n,t,e){let i=-12+24*n,s=(i+10.395)*Math.PI/3.5,r=Math.min(1,Math.max(0,(12-Math.abs(i))/1.42)),o=r*r*(3-2*r);return[i,.038+t*.134+.158*o*Math.sin(2*s),e*(2.5+o*(1.58-.47*Math.cos(2*s)))]}var Wp=`
vec3 bypassPoint(float t,float lane,float side) {
 float x=-12.+24.*t, angle=(x+10.395)*1.795195802;
 float envelope=smoothstep(0.,1.42,12.-abs(x));
 return vec3(x,.038+lane*.134+.158*envelope*sin(angle),side*(2.5+envelope*(1.58-.47*cos(angle))));
}`;var Xp=n=>n.map(t=>(100*t).toFixed(1)+"%").join("  "),ml=(n,t)=>n==="LayerNorm"?"\u03BC "+t.mean.toFixed(4)+" \xB7 \u03C3\xB2 "+t.variance.toFixed(4):"RMS "+t.rms.toFixed(4);function Aa(n,t=!1){let e=t?n.encoder:n,{tokens:i,embeddings:s,layers:r,cfg:o}=e,a=[],l=(h,d,f,u,m,x=0,g=0)=>{a.push({x:h,label:(t?"Encoder \xB7 ":"")+d,section:f,values:u,readout:m,layer:x,focus:g,source:t,tokens:i,skip:e.reuse})},c=i.join("  \xB7  ");l(-13,"Embedding","Input",s,c),l(-11.24,"Position","Position",e.input,o.position+" \xB7 "+c);for(let[h,{cache:d,rows:f,store:u}]of r.entries()){let m=-9.6+7*h,x=(b,M,...E)=>l(m+b,"Block "+(h+1)+" \xB7 "+M,...E,h),g=f.at(-1),p=o.norm,v=b=>f.map(M=>M[b]);x(0,p,"Normalization",d.map(b=>b.pre.output),ml(p,d.at(-1).pre)),x(.79,t?"Q \xB7 K \xB7 V":"Q \xB7 KV cache",t?"Encoder":"KV cache",d.map(b=>b.Q.flat()),t?"4 queries \xB7 "+e.groups+" KV groups":o.precision+" \xB7 "+u.bytes+" B \xB7 "+e.reuse+" reused tokens"),x(1.26,"Weighted values","Attention",f.map(b=>b.heads.flatMap(M=>M.value)),"Head 1 \xB7 "+Xp(g.heads[0].weights)),a.at(-1).transfer=t?"encoder":"self",x(1.72,"Attention","Attention",v("attention"),"Output projection \xB7 C1 "+g.attention[0].toFixed(4)),x(Ea.self,"Residual","Residual",v("selfResidual"),"After attention \xB7 C1 "+g.selfResidual[0].toFixed(4)),g.cross&&(x(2.805,p,"Normalization",f.map(b=>b.cross.pre.output),ml(p,g.cross.pre)),x(2.92,"Cross-attention","Cross-attention",f.map(b=>b.cross.update),"Source \xB7 "+Xp(g.cross.heads[0].weights)),a.at(-1).transfer="cross",x(Ea.cross,"Residual","Residual",v("residual"),"After cross-attention \xB7 C1 "+g.residual[0].toFixed(4))),x(3.42,p,"Normalization",f.map(b=>b.post.output),ml(p,g.post)),x(4.88,"Feed-forward","Feed-forward",v("down"),o.mlp+" \xB7 16 \u2192 32 \u2192 16"+(g.routing.length>1?" \xB7 Expert "+(g.expert+1):"")),x(Ea.mlp,"Residual","Residual",v("output"),"After MLP \xB7 C1 "+g.output[0].toFixed(4))}if(t)l(11.3,"Source memory","Encoder",e.context,i.length+" normalized source vectors",2);else{let h=e.ranking.slice(0,3).map(f=>f.token+" "+(100*f.p).toFixed(2)+"%").join(" \xB7 "),d=i.length-1;l(11.93,"Final norm","Output",[e.final.output],o.norm+" \xB7 "+ml(o.norm,e.final),2,d),l(13.46,"Logits","Output",[],h,2,d),l(14.87,"Sampling","Output",[],h,2,d)}return a}function Z6(n,t){let e=n.length*Math.max(0,Math.min(1,t)),i=Math.min(n.length-1,Math.floor(e)),s=n[i],r=n[i+1]||s;return{step:s,x:s.x+(e-i)*(r.x-s.x),phase:e-i}}function qp(n,t){let e=t>8e3,i=n.encoder&&!n.reuse?e?t*30/27:3200:0,s=e?.17:0,r=e?4/30:0,o=e?18/30:1,a=Aa(n),l=i?Aa(n,!0):[],c=[...l,...a];function h(m){let x=m<i,g=x?(m/i-r)/o:((m-i)/t-s)/(1-s);return{...Z6(x?l:a,g),elapsed:m,done:m>=i+t}}function d(m){return m<l.length?(r+m/l.length*o)*i:i+t*(s+(1-s)*(m-l.length)/a.length)}function f(m){return d(Math.min(c.length-1,Math.max(0,m))+.33)}function u(m){return m<=0?0:m>=c.length?t+i:m===l.length?i:d(m)}return{steps:c,trace:h,seek:f,startAt:u,prefill:i,duration:t}}function Ca(n,t){let e=n/t,i=e<.9,s=i?Math.max(1,.51/e,.52+364/t):Math.max(.84,1.46/e,.56+295/t);return{target:[-1.6,.02,0],offset:(i?[-39.5,24.14,3.06]:[-16.35,14.1,30.29]).map(r=>s*r)}}var ti=["Architecture","Embedding","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Training","Quantization"];function Yp(n,t){return n==="architectures"?0:n==="cache"?5:t.family==="positional"?2:n==="attention"?4:["fp8","gptq","awq"].includes(t.slug)?10:{"embeddings-tokenization":1,normalization:3,"residual-depth":6,activations:7,"ffn-moe":7,inference:8,training:9}[t.family]}var j6=[[-12.68,-2.5,4.13,6],[-12.68,-1.45,4.13,5],[-11.42,3.43,-4.04,7],[-9.57,3.26,3.95,4,3],[-8,3.74,-4.04,6,3],[-8,-3.68,4.42,8,3],[-6.18,-1.04,3.95,3,3],[-4.6,3.86,-4.04,6,3],[14,-1.49,4.07,5],[2.65,-3.68,4.42,5],[10.5,-3.82,4,3]],J6={attention:"attention",techniques:"techniques",cache:"kv-cache",architectures:"architectures"};function $6(n){let t=ti.map(()=>0),e=[...t];for(let[i,s]of Object.entries(n))for(let r of s)e[Yp(i,r)]++;return Object.entries(n).flatMap(([i,s])=>s.map(r=>{let o=Yp(i,r),a=i+"-"+(r.slug||r.id),[l,c,h,d,f=1]=j6[o],u=t[o]++,m=Math.ceil(e[o]/f),x=Math.floor(u/m),g=u%m,p=h<0?-1:1,v=Math.min(m,e[o]-m*x),b=Math.ceil(v/d),M=[l+7*x+p*(g%d-(d-1)/2)*.38,c+.36*(b-1-Math.floor(g/d)),h];return{id:a,stage:o,bank:x,point:M,index:u,total:e[o],banks:f,side:p,rack:{center:[l+7*x,c+.18*(b-1),h],cols:d,rows:b},raw:r,search:(ti[o]+" "+i+" "+Object.values(r).join(" ")).toLowerCase()}}))}async function Kp(){let n=$6(Object.fromEntries(await Promise.all(Object.entries(J6).map(async([t,e])=>{let i=await fetch("./data/"+e+".json");if(!i.ok)throw Error(e);return[t,await i.json()]}))));if(n.length!==256||new Set(n.map(t=>t.id)).size!==256)throw Error("Incomplete atlas");return n}var lo=n=>document.querySelector(n),_n=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),Ra=n=>String(n).normalize("NFKD").toLowerCase().replace(/\p{M}+/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim(),Ou=n=>n.raw.slug||n.raw.id,ku=n=>({architectures:"Architecture",attention:"Attention",techniques:"Technique",cache:"KV cache"})[n.id.split("-")[0]],Zp={formula:"Formula",composition:"Component ratio",complexity:"Time and memory",stateNote:"KV state",shrinks:"What shrinks",claim:"Reported result",claimX:"Reported multiplier",phase:"Phase",training:"Training requirements",tradeoff:"Tradeoff",risk:"Risks",adopters:"Adopters",usedIn:"Used in",impl:"Implementations",kernelNote:"Kernel notes",role:"Role",exactness:"Exactness",maturity:"Maturity",pattern:"Attention pattern",status:"Status",aliases:"Also known as",tags:"Explore tags",verification:"Source verification",verified:"Verified in the catalog",prominence:"Prominence",inPost:"Included in the original post"},gl=["#66e6db","#9daeff","#ffbd80","#f599be"];function Q6(n){return'<div class="shares" aria-hidden="true">'+n.map((e,i)=>'<i style="flex:'+e.share+";background:"+gl[i%gl.length]+'"></i>').join("")+"</div>"+n.map((e,i)=>'<div class="portion" style="--c:'+gl[i%gl.length]+'"><span>'+_n(e.label)+"</span><b>"+e.share+"</b></div>").join("")}function tx(n,t){return n==="composition"?Q6(t):n==="formula"?'<code class="formula" role="math">'+_n(t)+"</code>":n==="tags"||n==="aliases"?t.map(e=>'<button type="button" data-tag="'+_n(e)+'">'+_n(e)+"</button>").join(""):n==="claimX"?_n(t)+"\xD7":typeof t=="boolean"?t?"Yes":"No":_n(t)}function ex(n,t,e){if(!t)return 0;let{name:i,slug:s,terms:r,aliases:o,compact:a}=n;return s===t||i===t?500:o.includes(t)?450:a===t.replaceAll(" ","")?410:e.every(l=>r.includes(l))?(i.startsWith(t)?180:i.includes(t)?110:0)+(s.startsWith(t)?90:s.includes(t)?60:0)+(e.every(l=>i.includes(l))?35:0):-1}function nx(n,t){let e=n.raw,i=t.raw;return Ou(n)===Ou(t)?1e3:e.sourceUrl===i.sourceUrl?900:(e.tags||[]).filter(r=>i.tags?.includes(r)).length*16+(e.family===i.family?12:0)+(n.stage===t.stage?4:0)+(e.pattern&&e.pattern===i.pattern?5:0)}function Bu(n){return"#flight/"+n.stage+(n.banks>1?"/"+(n.bank+1):"")}function jp(n,t,{panel:e,close:i,highlight:s}){let r=ti.map((d,f)=>n.filter(u=>u.stage===f)),o=n.map(d=>{let f=d.raw,u=Ra(f.name);return{entry:d,name:u,compact:u.replaceAll(" ",""),slug:Ra(Ou(d)),aliases:(f.aliases||[]).map(Ra),terms:Ra(d.search+" "+JSON.stringify(f.composition||[]))}}),a=new Map(n.map(d=>[d.id,d]));function l(d){let f=ti[d.stage]+(ku(d)===ti[d.stage]?"":" / "+ku(d));return'<a class="result" style="--c:'+t[d.stage][2]+'" href="#node/'+d.id+'">'+_n(d.raw.name)+"<small>"+_n(f)+" \xB7 "+_n(d.raw.family)+" \xB7 "+d.raw.year+"</small></a>"}function c(d=-1,f=""){i(),e("Search atlas",'<input type="search" id="query" placeholder="Name, formula, family\u2026" aria-label="Search entries" autocomplete="off" aria-controls="matches"><select id="district" aria-label="District"><option value="-1">All districts</option>'+ti.map((p,v)=>'<option value="'+v+'">'+p+" \xB7 "+r[v].length+"</option>").join("")+'</select><p id="total" aria-live="polite"></p><div id="matches"></div>');let u=lo("#query"),m=lo("#district"),x=lo("#matches");u.value=f,m.value=d;function g(){s(null);let p=Ra(u.value),v=p.split(" "),b=o.filter(({entry:M})=>m.value==="-1"||M.stage===+m.value).map(M=>({e:M.entry,score:ex(M,p,v)})).filter(M=>M.score>=0).sort((M,E)=>E.score-M.score);x.innerHTML=b.map(({e:M})=>l(M)).join("")||'<p>No stations match these terms.</p><button id="resetFilter">Clear filters</button>',b.length||(lo("#resetFilter").onclick=()=>c()),lo("#total").textContent=b.length+" of "+n.length+" entries"}u.oninput=m.onchange=g,g(),u.focus(),f&&u.select(),u.onkeydown=p=>{p.key==="Enter"&&x.querySelector("a")?.click(),p.key==="ArrowDown"&&(p.preventDefault(),x.querySelector("a")?.focus())},x.onkeydown=p=>{if(!["ArrowDown","ArrowUp"].includes(p.key))return;p.preventDefault(),p.stopPropagation();let v=p.key==="ArrowDown"?p.target.nextElementSibling:p.target.previousElementSibling;v?v.focus():p.key==="ArrowUp"&&u.focus()},x.onfocusin=x.onpointerover=p=>{let v=p.target.closest("a");v&&s(a.get(v.hash.slice(6)))},x.onfocusout=x.onpointerleave=()=>s(null)}function h(d){let{raw:f,stage:u,bank:m,banks:x}=d,g=r[u],p=t[u][2],v=ti[u]+(x>1?" / Block "+(m+1):""),b=y=>"#node/"+g[(d.index+y+g.length)%g.length].id,M=ku(d),E=(M===ti[u]?"":M+" \xB7 ")+f.family+" \xB7 "+f.year,w='<div class="neighbors"><a href="'+b(-1)+'" aria-label="Previous station">\u2190</a><span>'+(d.index+1)+" / "+g.length+'</span><a href="'+b(1)+'" aria-label="Next station">\u2192</a><button id="nearby">Browse '+ti[u]+"</button></div>",S=Object.keys(Zp).filter(y=>f[y]!=null&&String(f[y])!=="").map(y=>"<dt>"+Zp[y]+'</dt><dd data-field="'+y+'">'+tx(y,f[y])+"</dd>").join(""),T=n.filter(y=>y!==d).map(y=>({other:y,score:nx(d,y)})).filter(y=>y.score>0).sort((y,_)=>_.score-y.score).slice(0,3);e(v,'<article class="entry" style="--tone:'+p+'">'+w+'<div class="stamp">'+_n(E)+"</div><h2>"+_n(f.name)+'</h2><p class="intro">'+_n(f.mechanism||f.tagline)+'</p><div id="nodeActions"><a class="button" href="'+Bu(d)+'">Fly to '+(u?t[u][0]:"stack")+" \u2197</a></div><dl>"+S+'</dl><a class="source" target="_blank" rel="noopener" href="'+_n(f.sourceUrl)+'">'+_n(f.sourceLabel)+' \u2197</a><h3>Related stations</h3><div id="related">'+T.map(({other:y})=>l(y)).join("")+'</div><details id="source-record"><summary>Original record</summary><pre>'+_n(JSON.stringify(f))+"</pre></details></article>"),lo("#nearby").onclick=()=>c(u);for(let y of document.querySelectorAll("[data-tag]"))y.onclick=()=>c(-1,y.dataset.tag)}return{open:h,search:c}}function Jp(n,t,e){let{point:i,side:s,rack:r}=n,o=t<=760,a=o?10:t>=1210?190:18,l=o?t-10:t*.98-420,c=o?64:96,h=o?e*.42:e-(e<490?110:149),d=e/(2*Math.tan(21*Math.PI/180)),f=i[2]+s*.19,u=o||l-a<468||h-c<290,m=u?i:r.center,x=Math.min((l-a)/(.38*r.cols+.28),(h-c)/(.36*r.rows+.25)),g=u?Math.max(160,Math.min(278,e*.31)):Math.max(177,Math.min(290,x)),p=d/g,v=-.136+s*(i[0]-m[0])*.075,b=.102+(i[1]-m[1])*.06,[M,E,w,S]=[Math.sin(v),Math.cos(v),Math.sin(b),Math.cos(b)],T=(t-a-l)*.5/g,y=(c+h-e)*.5/g;return{target:[m[0]+s*(E*T-w*M*y),m[1]+S*y,f-s*(M*T+w*E*y)],offset:[s*M*S*p,w*p,s*E*S*p]}}function $p(n,t){let e=Math.max(...n);return e+Math.log(n.reduce((s,r)=>s+Math.exp(r-e),0))-dn(n,t)}function ix(n,t,e=.1,i="SGD"){let s=n.final.output,r=i==="Smooth 0.1"?.1:0,o=n.vocab.map((x,g)=>r/n.vocab.length+(g===t?1-r:0)),a=sr(n.logits),l=a.map((x,g)=>x-o[g]),c=l.map(x=>s.map(g=>x*g)),h=Math.sqrt(c.reduce((x,g)=>x+dn(g,g),0)),d=i==="Clip 1.0"&&h>1?1/h:1,f=n.unembedding.map((x,g)=>x.map((p,v)=>p-e*d*c[g][v])),u=f.map(x=>dn(x,s)),m=sr(u);return{target:t,rate:e,method:i,labels:o,current:a,delta:l,gradient:c,magnitude:h,clip:d,weights:f,logits:u,next:m,before:$p(n.logits,o),after:$p(u,o)}}function Qp(){let n=new Map,t=new WeakMap,e={target:5,method:"SGD",rate:.1};function i(r){t.has(r)||t.set(r,r.unembedding);let{weights:o,steps:a}=n.get(r.cfg.checkpoint)??{weights:null,steps:0};return r.unembedding=o??t.get(r),r.logits=r.unembedding.map(l=>dn(l,r.final.output)),Object.assign(r,Ta(r,r.cfg.temperature)),r.lesson={...ix(r,e.target,e.rate,e.method),steps:a},r}function s(r,o){return o==="step"?n.set(r.cfg.checkpoint,{weights:r.lesson.weights,steps:r.lesson.steps+1}):o==="reset"?n.delete(r.cfg.checkpoint):e={...e,...o},i(r)}return{attach:i,change:s}}function xl(n,t,e,i=!1){let{lesson:s}=t;n.replaceChildren();let r=(a,l,c,h,d=f=>f)=>{let f=document.createElement("select");f.setAttribute("aria-label",a),f.id=(i?"learn-":"train-")+l,c.forEach((u,m)=>f.add(new Option(d(u),m))),f.selectedIndex=h,f.onchange=()=>e({[l]:l==="target"?f.selectedIndex:c[f.selectedIndex]}),n.append(f)};if(r("Target word","target",t.vocab,s.target,a=>"\u2192 "+a),i){let a=["SGD","Smooth 0.1","Clip 1.0"];r("Update rule","method",a,a.indexOf(s.method));let l=[.01,.05,.1,.2];r("Learning rate","rate",l,l.indexOf(s.rate),c=>"\u03B7 "+c)}let o=(a,l)=>{let c=document.createElement("button");c.type="button",c.id=(i?"learn-":"train-")+a,c.textContent=l,a==="step"&&(c.className="teach"),a==="reset"&&(c.disabled=s.steps===0),c.onclick=()=>e(a),n.append(c)};o("step","Train \xD71"),o("reset","Reset")}function t1(n,t){let{target:e,labels:i,current:s,next:r,gradient:o,delta:a,method:l,steps:c,before:h,after:d,clip:f,magnitude:u,rate:m,weights:x}=n.lesson,g=v=>v.toFixed(5),p=v=>(100*v).toFixed(3)+"%";return"<dt>Step "+c+" \xB7 target \u201C"+n.vocab[e]+'\u201D</dt><dd id="loss">Loss '+g(h)+" \u2192 "+g(d)+"<br>Probability "+p(s[e])+" \u2192 "+p(r[e])+'</dd><dd id="trainingControls"></dd><dd>This previews one update to the output matrix at temperature 1. Train \xD71 applies it to future predictions in this tab. Reset restores this checkpoint. Reload clears your updates to both checkpoints.</dd><dt>Target logit gradient</dt><dd>p \u2212 y = '+g(s[e])+" \u2212 "+g(i[e])+" = "+g(a[e])+"</dd><dt>Cross-entropy \xB7 \u2212\u03A3 y log p</dt><dd>"+(l==="Smooth 0.1"?"Mix the target with 10% uniform probability. ":"")+"\u2016\u2207W\u2016 = "+g(u)+(l==="Clip 1.0"?" \xB7 clip factor "+g(f):"")+"<br>W\u2032 = W \u2212 "+m+" \xD7 "+g(f)+" \xD7 \u2207W</dd>"+t("Label distribution",i,e)+t("Current softmax",s,e)+t("\u2202L / \u2202logits",a,e)+t("Hidden state",n.final.output)+t("\u2202L / \u2202W \xB7 target row",o[e])+t("Current weights",n.unembedding[e])+t("Weights after step",x[e])+t("Next softmax",r,e)}var yl=n=>new us(n.map(t=>new k(...t)),!1,"catmullrom",.5),e1=yl([[-22,10,19],[-22,7,13],[-21,6,8],[-19,4.9,5],[-17.3,3.2,3.1],[-15.3,1.7,1.3],[-13.2,1.06,.3],[-11.42,.6,.17],[-10,.41,.16],[-8.3,.397,.14],[-6.6,.395,.08],[-4.85,.396,.06],[-3.1,.399,.1],[-1.5,.4,.18],[-.82,.39,.67],[-.84,.39,2.2],[-.88,.52,4.46],[-.68,1.42,6.8],[.26,3.08,8.36],[1.42,5,9.03],[3.14,7,8.82],[5.05,8,8.1],[7.32,8,7.9],[9.87,7.6,8.33],[12.6,7.2,9.59],[15.2,6.6,10],[17.5,6.27,9.83],[19,6,9]]),n1=yl([[-13,0,0],[-13,.05,0],[-13,.15,0],[-13,.3,0],[-12.8,.42,0],[-12,.44,0],[-10.4,.4,.1],[-8,.42,.14],[-6.1,.4,.14],[-4.4,.4,.18],[-3,.41,.18],[-1.7,.41,.21],[.13,.4,.15],[1.6,.4,.12],[2.3,.41,.15],[2.55,.43,.35],[2.36,.6,1],[2.15,.88,1.4],[2.17,1,1.6],[2.6,1.3,1.6],[3.9,1.38,1.38],[6,1.5,.73],[7.7,1.47,.36],[9.65,1.3,.15],[12,1.3,0],[13.6,1.32,0],[13.77,1.24,0],[13.8,1.18,0]]),sx=yl([[-29,23,8],[-26,19,3],[-23,14,-1.5],[-20,10,-4.6],[-18,8.7,-6.12],[-16.27,9.12,-6.41],[-14.4,9.65,-6.35],[-12.77,10.1,-6.11],[-11.36,10.67,-6.27],[-9.9,10.96,-6.82],[-8.46,10.86,-7.65],[-6.98,10.28,-8.34],[-5.76,9.62,-8.98],[-4.45,9.37,-9.66],[-2.87,9.14,-10.17],[-1.11,9.22,-10.01],[.67,9.54,-9.42],[2.56,10.27,-8.65],[4.52,11.25,-7.11],[6.78,12.03,-5.91],[9.28,12.18,-4.63],[11.71,11.52,-3.72],[13.46,11.28,-2.02],[14.1,11.67,.8],[12.2,14.3,5.6],[7.34,17,11.65],[.04,18.4,17.26],[-8.43,17.96,21.35],[-15.61,16.12,23.2],[-20.15,13.19,22.14],...e1.points.map(n=>n.toArray())]),rx=yl([[-9.6,2.7,-10],[-11.05,2.9,-10.5],[-12.2,3.12,-11],[-13.2,3.71,-11],[-12.7,4.07,-11],[-11.07,4.52,-11],[-9.17,4.91,-11],[-7.98,5.22,-11],[-6.8,5.25,-11],[-5.27,5.24,-11],[-3.66,5.25,-11],[-2.33,5.25,-11],[-1.23,5.26,-11],[-.26,5.26,-11],[1.05,5.26,-11],[2.8,5.28,-11],[4.27,5.29,-11],[5.29,5.31,-11],[6.21,5.36,-11],[7.66,5.82,-11],[9.36,6.87,-11],[10.76,7.29,-11],[11.23,7.37,-11],[10.51,6.73,-10.7],[7.7,5.16,-9.34],[4.35,3.97,-7.1],[.15,3.22,-5.4],[-4.56,2.42,-3.7],[-8.97,1.13,-1.77],[-12.12,.33,-.53],...n1.points.map(n=>n.toArray())]),ox=n=>n*n*(3-2*n);function i1(n,t,e,i,s,r,o){let a=Math.min(1,Math.max(0,t/(e+i))),l=ox(Math.min(1,t*6/e)),c=(i?rx:n1).getPoint(a),h=(i?sx:e1).getPoint(a);if(i){let d=30*t/i,f=ge.smoothstep(d,0,3.65)*(1-ge.smoothstep(d,22,26)),u=Math.hypot(.83,.5*(.641+(s-1)*Math.min(.86,5/s))),m=ge.clamp(1-2*(o<465?119:177)/o,.3,.7),x=Math.tan(21*Math.PI/180),g=Math.max((u+.61)/(x*r)+1.17,(u+.18)/(x*m)+.64),p=h.distanceTo(c),v=g-p,b=.5*(v+Math.hypot(v,.84));h.sub(c).setLength(p+b*f).add(c)}if(l<1){let d=new fi().setFromVector3(n.eye.clone().sub(n.center)),f=new fi().setFromVector3(h.clone().sub(c)),u=-Math.PI/4,m=2*Math.PI;d.theta+=m*Math.round((u-d.theta)/m),c.lerp(n.center,1-l),h.setFromSphericalCoords(ge.lerp(d.radius,f.radius,l),ge.lerp(d.phi,f.phi,l),ge.lerp(d.theta,f.theta,l)).add(c)}return{to:c,eye:h}}function s1(n){let t,{camera:e,controls:i}=n;function s(){n.interrupt(),i.enableDamping=!1,i.update(),i.enableDamping=!0,t={eye:e.position.clone(),center:i.target.clone()}}function r(a,l,c,h){if(!t)return;let{to:d,eye:f}=i1(t,a,l,c,h,e.aspect,innerHeight);i.target.copy(d),e.position.copy(f)}function o(){t=null}return{begin:s,update:r,end:o,active:()=>!!t}}var r1=/SwiftShader|llvmpipe|softpipe/i;function o1(n){let t=n.getParameter(n.RENDERER);if(r1.test(t))return!0;if(t&&t!=="WebKit WebGL")return!1;let e=n.getExtension("WEBGL_debug_renderer_info");return!!e&&r1.test(n.getParameter(e.UNMASKED_RENDERER_WEBGL))}var zu=[["gate","Gate","#5eb4ff"],["up","Up","#ca80ff"],["product","SiLU \xD7 Up","#46efc1"],["down","Down","#ffae66"]],_s=(n,t)=>-9.6+7*n+3.87+.676*t;function a1(n,t){let e=t*8,i=t*16,s=-1;for(let r=i;r<16+t*16;r++){let o=Math.abs(n.downWeights[e][r]*n.product[r]);o>s&&(i=r,s=o)}return{index:i,out:e}}function c1(n,t,e){let i=[],s=[a1(n,0),a1(n,1)];return zu.forEach(([r,o,a],l)=>{let c=n[r],h=c.length/2,d=Math.max(...c.map(Math.abs),1e-10);c.forEach((f,u)=>{let m=u<h?0:1,x=1-2*m,g=Math.abs(f)/d,p=.37+g*1.79,v=_s(t,l),b=(u%h-(h-1)/2)*(6.4/h),M=x>0?.935:-.56,E=M+x*p,w=l===3?.251:.233,{index:S,out:T}=s[m],y=l===3?u===T:u===S;i.push({l:t,b:l,d:u,x:v,y:(M+E)*.5,z:b,h:p,base:M,tip:E,side:x,w,depth:l===3?.304:.17,strength:g,value:f,token:e,tint:a,active:y,caption:o+" "+(u+1)+" \xB7 "+f.toFixed(4),key:y?{neuron:S,index:T}:l===3?32+u:u})})}),i}var yi=8,vl=Array.from({length:yi},(n,t)=>{let e=t*2*Math.PI/yi;return[Math.cos(e),Math.sin(e)]}),Vu=Math.cos(Math.PI/yi);function l1(n,{origin:t,direction:e}){let i=(t.x-n.x)/n.w,s=t.y-n.y,r=(t.z-n.z)/n.depth,o=e.x/n.w,a=e.z/n.depth,l=0,c=1/0;if(Math.abs(e.y)<1e-12){if(Math.abs(s)>.5*n.h)return 1/0}else{let h=-s/e.y,d=.5*n.h/Math.abs(e.y);l=Math.max(0,h-d),c=h+d}for(let[h,d]of vl){let f=Vu-h*i-d*r,u=h*o+d*a;if(Math.abs(u)<1e-12){if(f<0)return 1/0}else u>0?c=Math.min(c,f/u):l=Math.max(l,f/u);if(l>c)return 1/0}return l>0?l:1/0}function h1(n,t,e){let i=t===e,s=i?.46:1.5+Math.abs(e-t)*.75;return(r,o=new k)=>{let a=Math.sin(Math.PI*r);return o.set(n+(i?.14*Math.sin(2*Math.PI*r):.08*a),.62+s*a,t+(e-t)*r)}}function u1(n,t,e){let i=.71+.57*Math.abs(e-t);return(s,r=new k)=>r.set(n+.13*Math.sin(2*Math.PI*s),3.226+i*Math.sin(Math.PI*s),t+(e-t)*s)}function d1(n,t,e){let i=5.04+.61*e;return(s,r=new k)=>r.set(n+t*(1-s),4.09-3.39*s+i*Math.sin(s**1.7*Math.PI),-7.1+4.4*s)}var or=7,ar=13,f1=1088/2;function p1(n,t,e){let i={self:[[],[],[]],encoder:[[],[],[]],cross:[[],[],[]]},s=new k,r=new Map;function o(l,c,h,d,f,u,m,x){r.has(m)||r.set(m,new ut(m)),i[l][c].push({l:c,head:h,token:d,key:f,weight:u,tint:r.get(m),point:x})}function a(l,c){let{step:h,phase:d}=l,f=h.transfer;if(!f)return 0;let u=f==="self",m=u?e.getComponent(h.layer):0,x=Math.max(1,h.tokens.length-1),g=0;for(let p of i[f][h.layer]){let{l:v,head:b,token:M,key:E,weight:w,tint:S,point:T}=p;if(M<h.skip||w<=0||u&&(!n(p)||t.x===v*4+b+1&&t.z>=0&&t.z!==E))continue;let y=1.2*d-.11*M/x-.03*b,_=Math.sqrt(w);for(let A=0;A<or;A++){let R=A/(or-1),C=y-R*.105;if(C<0||C>=1.042)continue;T(Math.min(1,C),s);let P=ge.smoothstep(C,0,.036)*(1-ge.smoothstep(C,1,1.042)),L=(.11+1.56*_)*P*(1-.9*R)**2,D=(.53+.56*_)*(1-.45*R);c[g++]=s.x,c[g++]=s.y+m,c[g++]=s.z,c[g++]=-8,c[g++]=D,c[g++]=C,c[g++]=w,c[g++]=S.r*L,c[g++]=S.g*L,c[g++]=S.b*L,c[g++]=b,c[g++]=M,c[g++]=E}}if(g>c.length)throw new Error("Attention pulse capacity exceeded");return g/ar}return{register:o,write:a,pipes:[]}}var cr=(...n)=>new k(...n);function ho(n,t,e=0,i=0){return(s,r=cr())=>(r.copy(n).lerp(t,s),r.y+=e*4*s*(1-s),i&&(r.z+=i*Math.sin(s*Math.PI)),r)}var m1=n=>n/(1+Math.exp(-n));function uo(n,t,e,i,s,r=0,o){return{b:n.b,d:n.d,value:t,tint:new ut(n.tint),point:e,start:i,end:s,kind:r,active:n.active,key:n.key,caption:o??n.caption,energy:Math.sqrt(Math.tanh(Math.abs(t)))}}function g1(n,t,e){let i=n.routing.length>1,s=[];if(i){let r=n.expert,o=n.routing[r];for(let a of[0,1]){let l=ho(cr(_s(t,r),3.59,3.322),cr(_s(t,a),.984,3.322),0,.19);s.push(uo({b:a,d:r,tint:"#ffc15f",active:!0,key:-1},o,l,0,.167,3,"Expert "+(r+1)+" \xB7 "+(100*o).toFixed(2)+"%"))}}for(let r of e){let{x:o,base:a,tip:l,z:c,w:h,b:d}=r,f=(x,g=cr())=>{let p=(d<2?x:1-x)*1.1;return g.set(o-.96*h*Math.min(1,Math.max(0,11-10*p)),a+(l-a)*Math.min(p,1),c)},[u,m]=d<2?[i?.167:0,.332]:d===2?[.519,.7]:[.822,1];s.push(uo(r,r.value,f,u,m))}for(let r of[1,-1]){let o=e.filter(x=>x.active&&x.side===r),a=r>0?3.285:-2.787,l=o.map(x=>cr(x.x,a,x.z));o.forEach((x,g)=>{let p=cr(x.x,x.tip,x.z);s.push(uo(x,x.value,g<2?ho(p,l[g]):ho(l[g],p),g<2?.332:g===2?.493:.786,g<2?.389:g===2?.519:.822,1))});let[c,h,d,f]=o,u=d.value*n.downWeights[f.d][d.d]*n.routing[n.expert],m="N"+(d.d+1)+" \u2192 C"+(f.d+1)+" \xB7 ";s.push(uo(c,m1(c.value),ho(l[0],l[2],r>0?.423:-.104),.389,.493,2,"SiLU \xB7 "+m1(c.value).toFixed(4))),s.push(uo(h,h.value,ho(l[1],l[2],r>0?.161:-.045),.389,.493,2)),s.push(uo(d,u,ho(l[2],l[3],r>0?.35:-.11),.57,.786,2,m+u.toFixed(4)))}return s}var _l=cr();function x1(n,t,e){let{step:i,phase:s}=n;if(i.source||i.section!=="Feed-forward"||i.skip>=i.tokens.length)return 0;let r=0;for(let{start:o,end:a,b:l,d:c,kind:h,value:d,point:f,tint:u,energy:m,active:x}of t[i.layer]){let g=(s-o)/(a-o);if(g<0||g>=1||m===0)continue;let p=h!==0||x,v=p?.196:.145;for(let b=0;b<or;b++){let M=b/(or-1),E=g-M*v;if(E<0)break;f(E,_l);let w=Math.min(1,g*10,(1-g)*10),S=(p?1.37:.638)*m*w*(1-.81*M)**2;e[r++]=_l.x,e[r++]=_l.y,e[r++]=_l.z,e[r++]=-8,e[r++]=(p?.78:.425)*(1-.345*M)*(.63+.37*m),e[r++]=E,e[r++]=d,e[r++]=u.r*S,e[r++]=u.g*S,e[r++]=u.b*S,e[r++]=l,e[r++]=c,e[r++]=h}}if(r>e.length)throw new Error("Feed-forward pulse capacity exceeded");return r/ar}function v1(){return new ue({vertexShader:`
 attribute vec4 charge;
 attribute vec3 pigment;
 varying vec4 data;
 varying vec3 tint,shell;
 varying vec2 f;
 void main(){
   data=charge;f=uv;tint=pigment;
   vec3 eye=normalize(cameraPosition-position);
   vec3 n=normal;
   float key=max(0.,dot(n,normalize(vec3(-.42,.61,.47))));
   float edge=max(0.,dot(n,normalize(vec3(.25,.39,-.8))));
   float rim=pow(max(0.,1.-abs(dot(eye,n))),2.);
   float shiny=pow(max(0.,dot(n,normalize(eye+vec3(-.62,.24,.43)))),18.);
   shell=vec3(.012,.026,.054)+key*vec3(.088,.136,.212)+
    edge*vec3(.058,.041,.13)+vec3(.055,.137,.21)*rim+vec3(.32,.53,.76)*shiny;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`
 varying vec3 tint,shell;
 varying vec2 f;
 varying vec4 data;
 float band(float d,float h,float aa){
   return 1.-smoothstep(h-aa,h+aa,abs(d));
 }
 void main(){
   float peak=data.x, negative=data.y, selected=data.z;
   vec3 tube=tint*(.173+.562*peak+.467*selected);
   float w=fwidth(f.x), h=fwidth(f.y);
   vec3 c;
   if(data.w<0.){
     // Cap lighting uses local radial coordinates to continue around corners.
     float r=length(f);
     float scale=clamp(w+h,.008,.24);
     float disc=1.-smoothstep(.57-scale,.57+scale,r);
     c=mix(shell*.83,tube,disc)+tube*band(r-.84,.048,scale)*.59;
     c+=vec3(.83,.92,1.)*max(0.,1.-1.76*r)*(.13+selected);
   }else{
     float h0=clamp(h*.52,.002,.048);
     float d=min(f.y,data.w-f.y);
     float gate=smoothstep(.083-h0,.083+h0,d);
     float flutes=1.-smoothstep(.25,.97,w);
     float groove=(1.-smoothstep(.022,.085,h))*band(fract(9.*f.y)-.5,.27,.14);
     float slot=band(fract(f.x)-.5,.24,.11);
     float core=band(fract(f.x)-.5,.097,.072);
     float fill=mix(.203,.031+.24*slot+.63*core,flutes);
     c=mix(shell*.57,shell*.18+tube*fill*(.88+.12*groove),gate);
     float tie=band(d-.128,.034,h0);
     c=mix(c,shell*.93,tie*gate);
     c+=shell*(1.3*band(d-.15,.011,h0)*gate+band(d-.011,.01,h0));
     c+=tube*band(data.w-f.y-.061,.022,h0);
     c+=mix(tube,vec3(1.,.035,.142),negative)*band(f.y-.051,.024,h0);
     c+=tube*.046*max(0.,1.-d*6.);
   }
   gl_FragColor=vec4(c,1.);
 }`})}var y1=Array.from({length:yi},(n,t)=>{let e=(t-.5)*Math.PI*2/yi;return[Math.cos(e),Math.sin(e)]});function _1(n,t,e){let i=[],s=[],r=[],o=[],a=[],l=[],c=[];for(let{x:d,y:f,z:u,h:m,w:x,depth:g,side:p,strength:v,tint:b,value:M,active:E}of n){let w=new ut(b),S=[],T=i.length/3,y=f-.5*m,_=f+.5*m,A=(C,P,L,D,F,N)=>{i.push(d+x*C,f+m*L*.5,u+P*g),a.push(w.r,w.g,w.b),o.push(v,M<0?1:0,+E,N),r.push(...D),s.push(...F)},R=l.length;for(let C=0;C<=yi;C++){let[P,L]=y1[C%yi],D=new k(P/x,0,L/g).normalize().toArray();for(let N of[-1,1])A(P,L,N,D,[C,N===p?m:0],m);if(C===yi)break;let F=T+2*C;if(l.push(F,F+1,F+2,F+2,F+1,F+3),e){let N=vl[C][0]/x,z=vl[C][1]/g;S.push([N,z,Vu-.063*Math.hypot(N,z)])}}for(let C of[-1,1]){let P=i.length/3;for(let[L,D]of y1)A(L,D,C,[0,C,0],[L,D],-1);for(let L=1;L<yi-1;L++)C>0?l.push(P,P+L+1,P+L):l.push(P,P+L,P+L+1)}e&&c.push({x:d,z:u,bottom:y,top:_,end:S,start:R,bounds:new Ae(new k(d-x,y,u-g),new k(d+x,_,u+g))})}let h=new le;for(let[d,f,u]of[["position",i,3],["normal",r,3],["charge",o,4],["pigment",a,3],["uv",s,2]])h.setAttribute(d,new ee(f,u));if(h.setIndex(l),e){let d=h.index.setUsage(gs),f=d.array;e.push((u,m)=>{let x=0;for(let{start:g,end:p,x:v,z:b,top:M,bottom:E,bounds:w}of c){if(!u.intersectsBox(w))continue;let S=g;for(let[y,_,A]of p){if((m.x-v)*y+(m.z-b)*_>=A)for(let R=0;R<6;R++)f[x++]=l[S+R];S+=6}let T=(yi-2)*3;if(m.y<E+.064)for(let y=0;y<T;y++)f[x++]=l[S+y];if(m.y>M-.064)for(let y=0;y<T;y++)f[x++]=l[S+T+y]}h.setDrawRange(0,x),x&&(d.clearUpdateRanges(),d.addUpdateRange(0,x),d.needsUpdate=!0)})}return new he(h,t)}function M1(n,t,e,{pipes:i,box:s,led:r,plaque:o,zone:a,glow:l,path:c,seed:h}){let d=[];for(let[f,{rows:u}]of n.layers.entries()){let m=u.length-1,x=u[m],g=c1(x,f,m);d.push(...g);let p="#14243e",v="#2e4063";zu.forEach(([,b,M],E)=>{let w=_s(f,E);for(let T of[-1,1])s(w,T>0?.764:-.488,0,.563,T>0?.342:.136,6.45,v),r(w,T>0?.637:-.456,0,.584,.032,6.51,M);let S=E===2?"SiLU\xD7U":b.toUpperCase();s(w,.832,3.28,.634,.303,.145,p),o(S,M,w,.832,3.354,.619,.202),l(w,1.36,1.69,2.77,M),l(w,-1.26,-1.63,2.31,M),a("Feed-forward",f,w,.832,3.3,.634,.3,.16,0,m,b)});for(let b of g){let{x:M,y:E,z:w,h:S,side:T,depth:y,w:_,base:A,strength:R,tint:C,key:P,caption:L,active:D}=b;a("Feed-forward",f,M,E,w,2*_,S,2*y,0,m,L,-1,P,F=>l1(b,F)),(D||R>.34)&&h(M-_,A,w,-9,S*T,.29+.17*R,C)}i[f]=g1(x,f,g);for(let{kind:b,point:M,tint:E,key:w,caption:S,b:T}of i[f]){if(!b)continue;let y={section:"Feed-forward",l:f,head:0,token:m,key:w,caption:S},_=[0,1,16,18][b];if(c(M,_,[0,.032,.027,.024][b],E,null,y),b===1){let A=M(T<2?1:0);r(A.x,A.y,A.z,.145,.113,.144,E)}}x.routing.length>1&&x.routing.forEach((b,M)=>{let E=_s(f,M),w=3.39,S=M===x.expert,T=S?"#ffc15f":"#667196",y=.21+1.55*b,_=3.62+y*.5;s(E,_,w,.57,y,.47,v),r(E,_,w+.245,.43,y,.016,T),r(E,_+y*.5,w,.5,.068,.43,T),o("E"+(M+1),T,E,3.492,3.63,.51,.23),s(E,3.49,w,.57,.245,.469,p),a("Feed-forward",f,E,_,w,.587,y+.078,.49,0,m,"Expert "+(M+1)+(S?" \xB7 routed":"")+" \xB7 "+(b*100).toFixed(2)+"%")}),a("Feed-forward",f,_s(f,1.5),0,0,2.672,1.1,6.51,0,m,x.routing.length===1?"SwiGLU":"Expert "+(x.expert+1))}return _1(d,t,e)}function b1(n,t){let e=[],i=[],s=[],r=[],o=new ae,a=new k,l=new ut,c=n.geometry.attributes,h=[];for(let x=0;x<c.position.count;x+=3)h.push(new k().fromBufferAttribute(c.normal,x));let d=h[0].dot(a.fromBufferAttribute(c.position,0));for(let x=0;x<t;x++){n.getMatrixAt(x,o),n.getColorAt(x,l);let g=new Ae;for(let p=0;p<c.position.count;p++)a.fromBufferAttribute(c.position,p).applyMatrix4(o),e.push(a.x,a.y,a.z),g.expandByPoint(a),s.push(...h[Math.floor(p/3)].toArray()),i.push(l.r,l.g,l.b);r.push({bounds:g,center:new k().setFromMatrixPosition(o)})}function f(x,g,p){let v=x.length/3;x.push(...e),g.push(...i);let b=new Float32Array(x.length);b.set(s,3*v);for(let M=0;M<e.length/3;M++)p.push(v+M);return{normalData:b,clip:(M,E,w,S)=>m(M,E,w,S,v)}}let u=new k;function m(x,g,p,v,b){for(let{center:M,bounds:E}of r){if(x.intersectsBox(E)){u.subVectors(g,M);for(let w=0;w<h.length;w++){if(u.dot(h[w])<d-.085)continue;let S=b+3*w;p[v++]=S,p[v++]=S+1,p[v++]=S+2}}b+=c.position.count}return v}return{append:f}}var Hu="#101d36",Gu="#3a5478";function S1(n,{box:t,led:e,path:i,seed:s,zone:r}){let o=["#1da8ed","#3fe7ff","#a8ffef","#20ecc4"],a=Gp(n).map(h=>({...h,section:"Residual",key:h.channel,head:0,caption:h.name+" add \xB7 C"+(h.channel+1)+" \xB7 \u0394 "+h.update.toFixed(4)})),c={segments:Array.from({length:169},(h,d)=>{let f=-12+24*d/168,u=a.find(m=>m.at>=f)??a.at(-1);return{...u,caption:"Skip to "+u.name+" \xB7 C"+(u.channel+1)}})};for(let h of[-1,1]){for(let[d,f]of o.entries()){i(m=>new k(...Fu(m,d,h)),168,d===2?.051:.034,new ut(f).multiplyScalar(d===2?.85:.73),null,c);for(let m=0;m<6;m++){let x=(m+.05*d+.3*h)/6;for(let g=0;g<=7;g++)s(x,d,h,4,g/7,.126,f)}}for(let{l:d,token:f,kind:u,at:m,channel:x,caption:g,rms:p,color:v}of a){let M=Fu((m+12)/24,1.5,h)[2],E=M+h*.2,w=n.encoder&&u!=="mlp"?.344:.448,S=h*3.32,T=u==="cross"?1:-1,y=.237+T*.554;t(m-.56,y,h*2.98,.25,.174,.865,Hu),t(m-.56,y,S,.287,.226,.217,Gu),e(m-.56,y,S+h*.115,.162,.059,.024,v),i(_=>{let A=_*_*(3-2*_);return new k(m-.56*(1-A),y-T*.18*_*_*_,S+(M-S)*(2*_-_*_))},12,.064,v,null,{section:"Residual",l:d,token:f,caption:g,head:0,key:x}),s(m,h,M,-6,T,.86,v),t(m,.237,M,w,.798,.358,Hu);for(let _ of[-1,1])t(m,.237+_*.351,M,w+.052,.118,.457,Gu),e(m,.237+_*.351,E+h*.033,w*.81,.036,.018,v);t(m,.237,E,w-.01,.47,.052,Gu),t(m,.237,E+h*.036,w-.05,.398,.035,Hu);for(let[_,A]of[[.235,.05],[.05,.264]])e(m,.237,E+h*.062,_,A,.011,v);s(m,.237,E+h*.076,-5,p,0,v),r("Residual",d,m,.237,E,w+.04,.8,.39,0,f,g,-1,x)}}}function w1(){return new ue({vertexShader:`
 varying vec3 point,dir,side;
 varying vec4 height;
 void main(){
   vec4 p=instanceMatrix*vec4(position,1.);
   vec3 size=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
   point=position*size;
   dir=cameraPosition-p.xyz;
   side=normal;
   height=vec4(size.y,instanceColor.r,instanceColor.g,instanceColor.b);
   gl_Position=projectionMatrix*modelViewMatrix*p;
 }`,fragmentShader:`
 varying vec3 point,dir,side;
 varying vec4 height;
 float hash(vec2 q){
   vec3 p=fract(q.xyx*vec3(.1031,.103,.0973));
   p+=dot(p,p.yzx+33.33);
   return fract((p.x+p.y)*p.z);
 }
 float stripe(float value,float center,float radius,float aa){
   return 1.-smoothstep(radius-aa,radius+aa,abs(value-center));
 }
 void main(){
   float mainFace=abs(side.x);
   float u=mix(point.x,point.z,mainFace);
   float edge=mix(.351,.445,mainFace)-abs(u);
   float y=point.y+.5*height.x;
   vec3 eye=normalize(dir);
   vec3 reflectDir=reflect(-eye,side);
   float fresnel=pow(1.-abs(dot(eye,side)),3.);
   float reflected=pow(max(0.,dot(reflectDir,normalize(vec3(.15,.4,-.65)))),8.);
   float px=max(.001,length(fwidth(vec2(u,y)))*.54);
   vec2 st=vec2(u/.108,y/.161);
   vec2 windowCoord=abs(fract(st)-.5);
   float d=max((windowCoord.x-.36)*.108,(windowCoord.y-.273)*.161);
   float mask=1.-smoothstep(-px,px,d);
   float power=hash(floor(st)+height.z*3.78);
   float details=1.-smoothstep(.021,.088,px);
   float lights=mix(.13,mask*(.06+pow(power,2.3)),details);
   float wash=1.-smoothstep(.1,.87,abs(.23+point.y*.5-reflectDir.y*2.));
   vec3 glass=vec3(.024,.02,.042)+vec3(.062,.09,.13)*(fresnel+reflected+.48*wash);
   vec3 gold=mix(vec3(.93,.3,.055),vec3(1.,.77,.29),smoothstep(.02,.84,height.y));
   float contour=1.-smoothstep(.008-px,.021+px,edge);
   float column=stripe(edge,.064,.009,px)*min(1.,.012/px);
   float split=stripe(u,0.,.029,px);
   float level=fract(y/.804);
   float band=(1.-smoothstep(.014-px,.024+px,abs(level-.5)*.804))*min(1.,.025/px);
   float low=smoothstep(.0,.19,y);
   vec3 color=glass+gold*(lights*(.48+.36*height.y))*(1.-.87*split)*smoothstep(.042,.086,edge);
   color=mix(color,vec3(.11,.078,.072)+gold*.18,band);
   color+=gold*(.5*contour+.71*column+.093*split+.36*band+.23*pow(clamp(y/height.x,0.,1.),6.));
   color*=.72+.28*low;
   gl_FragColor=vec4(color,1.);
 }`})}function T1(n,t,e,i,s,r){let o=Math.min(1.65,e)*(i==="Performance"?.8:1),a=Math.max(1,n*t),l=i==="Cinematic"?8294400:i==="Performance"?11e5:s?161e4:27e5,c=Math.floor(r/1.55)/Math.max(1,n,t);return Math.min(o,Math.sqrt(l/a),c)}function E1(){let n=0,t=0,e=0,i=1,s=1;function r(){n=t=0}function o(l){return r(),e=0,s=i=l,s}function a(l,c,h){return!c||l<3||l>100?(e>=105&&(s=Math.min(i,s+(h?.045:.095)),e=0),r(),s):(n++,l>22?(t+=l>40?2:1,e=Math.max(0,e-20)):e++,n>=21&&(t>=4&&(s=Math.max(h?.435:.57,s*(t>=9?.82:.9)),e=0),r()),s)}return{observe:a,reset:o}}function A1(){let n=new ue({vertexShader:`
  attribute vec4 engraving;
  attribute vec3 paint;
  varying vec3 face,signal;
  varying vec4 pattern;
  void main(){
    vec3 n=normal;
    vec3 toEye=normalize(cameraPosition-position);
    vec3 sun=normalize(vec3(-6.,14.,5.));
    vec3 key=normalize(vec3(4.,2.,-7.));
    float edge=1.-abs(dot(n,toEye));
    float spec=pow(max(0.,dot(n,normalize(sun+toEye))),32.);
    vec3 metal=vec3(.021,.043,.084)*(.58+max(0.,dot(n,sun))+.54*max(0.,dot(n,key)));
    vec3 reflected=reflect(-toEye,n);
    float sky=smoothstep(.17,.96,reflected.y);
    face=metal*(.84+.25*n.y)+sky*vec3(.031,.065,.103)+.25*spec;
    face+=paint*(.008+.048*(edge*edge)+.12/(1.+9.*position.y*position.y));
    signal=paint;pattern=engraving;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`
  varying vec3 face,signal;
  varying vec4 pattern;
  float stripe(float d,float w,float aa){
   return (1.-smoothstep(max(0.,w-aa),w+aa,abs(d)))*min(1.,w/aa);
  }
  void main(){
    float u=pattern.x,v=pattern.y,kind=pattern.w;
    float side=min(u,pattern.z-u);
    float dx=clamp(fwidth(u)*.58,.001,.24),dy=clamp(fwidth(v)*.58,.001,.24);
    vec3 c=face;
    if(kind>2.5) {
      c=face*1.79+vec3(.026,.046,.087)+signal*.052;
    }else{
      float slit=stripe(side-.083,.014,dx);
      c*=.92-.71*slit;
      float polar=.016*stripe(side-.1,.009,dx);
      c+=vec3(.58,.85,1.)*polar;
      if(kind<.5){
        float band=stripe(v+.064,.047,dy);
        float line=stripe(v+.064,.017,dy);
        float edge=stripe(v+.064,.0036,dy);
        float key=smoothstep(.011,.055,side);
        c=c*(1.-.79*band)+signal*key*(line*.83+.093*band+edge*.42);
        c+=vec3(.33,.61,.8)*key*edge;
        float ticks=stripe(mod(u,.182)-.091,.021,dx)*stripe(v-.066,.028,dy);
        c+=signal*ticks*.37;
      }else{
        float joint=abs(fract(u*.98+.5)-.5);
        c*=1.-stripe(joint,.014,dx)*.72;
        float vents=stripe(mod(u,.113)-.0565,.023,dx)*stripe(v,.069,dy);
        float ventMask=1.-smoothstep(.271,.316,joint);
        c*=1.-vents*ventMask*.84;
        float led=stripe(abs(v)-.097,.008,dy);
        float channel=stripe(abs(v)-.097,.024,dy);
        c=c*(1.-.82*channel)+signal*(led+.09*channel)*(kind>1.5?.66:.38);
        c+=signal*stripe(abs(joint)-.38,.054,dx)*stripe(v,.011,dy)*.48;
      }
    }
    gl_FragColor=vec4(c,1.);
  }`}),t,e,i,s,r;function o(){t=[],e=[],i=[],s=[],r=[]}function a(c,h,d=0,f=0,u=1){let m=new ut(h).toArray(),x=[[-.191,-.134],[-.191,.134],[-.132,.193],[.132,.193],[.191,.134],[.191,-.134],[.132,-.193],[-.132,-.193]];function g(p,v){let b=2.92+p,M=3.45+p,E=.627+p*(2-Math.SQRT2);return[[b,M-E],[b-E,M],[-b+E,M],[-b,M-E],[-b,-M+E],[-b+E,-M],[b-E,-M],[b,-M+E]][v%8]}for(let p=0;p<8;p++){let[v,b]=g(0,p),[M,E]=g(0,p+1),w=Math.hypot(M-v,E-b),S=(E-b)/w,T=-(M-v)/w;for(let y=0;y<x.length;y++){let _=x[y],A=x[(y+1)%x.length],R=A[0]-_[0],C=A[1]-_[1],P=Math.hypot(R,C),L=y%2?3:y===2?1:y===6?2:0,D=t.length/3;for(let[F,[N,z]]of[[0,_],[1,_],[1,A],[0,A]]){let[V,W]=g(z,p+F);t.push(c+N*u,d+V*u,f+W*u),e.push(-C/P,S*R/P,T*R/P),i.push(...m),s.push(w*u*F,(L===0?z:N)*u,w*u,L)}r.push(D,D+1,D+2,D,D+2,D+3)}}}function l(){let c=new le;c.setIndex(r);for(let[h,d]of[["position",t],["normal",e],["paint",i],["engraving",s]])c.setAttribute(h,new ee(d,h==="engraving"?4:3));return new he(c,n)}return{begin:o,add:a,finish:l}}function C1(n,t,e){for(let{rack:i,stage:s,color:r}of n){let{center:[o,a,l],rows:c,cols:h}=i,d=.38*h,f=.36*c,u=Math.sign(l),m=a-f/2,x=a+f/2,g="#102036",p="#293f61",v=new ut(r).multiplyScalar(.45);for(let M=0;M<=c;M++)t(o,m+M*.36,l,d,.032,.284,g);for(let M of[-1,1]){let E=o+M*(d*.5+.027);t(E,a,l,.058,f+.11,.225,p),e(E,a,l-u*.123,.018,f,.025,v),e(E,a,l+u*.123,.018,f,.025,v)}if(t(o,m-.075,l,d+.16,.115,.29,p),t(o,x+.05,l,d+.12,.062,.26,g),e(o,x+.085,l,d*.67,.016,.083,v),s===4||s===7||s===2)for(let M of[-1,1]){let E=o+M*d*.34;t(E,(m-3.1)*.5,l,.118,m+3.1,.14,g),e(E,(m-3.1)*.5,l+.079,.034,m+3.1,.018,v),t(E,-3.07,l+.22,.205,.263,.69,p)}else if(s===3||s===6){let M=s===3?2.23:-1.74;t(o,(m+M)/2,l,.21,m-M,.22,g),t(o,M,l-.234,.24,.261,.646,p)}else if(s===1)for(let M of[-1,1])t(o+.29*M,m-.137,l,.08,.164,.09,p);else m>-2.92?(t(o,(m-3.02)/2,l,.24,m+3.02,.17,p),t(o,-3.05,l-.26,.46,.19,.67,g)):t(o,x+.09,l-.28,d*.8,.18,.87,p)}}function R1(){return new ue({vertexColors:!0,vertexShader:`
  varying vec4 face;
  varying vec3 surface,highlight;
  #ifndef USE_INSTANCING
   attribute vec4 section;
  #endif
  void main(){
   vec3 n=normal;
   #ifdef USE_INSTANCING
    vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
    vec3 paint=instanceColor;
    vec3 size=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
    vec3 loc=position*size;
    if(abs(n.x)>.5)face=vec4(loc.zy,.5*size.zy);
    else if(abs(n.y)>.5)face=vec4(loc.xz,.5*size.xz);
    else face=vec4(loc.xy,.5*size.xy);
   #else
    vec3 p=position;
    vec3 paint=color;
    face=section;
   #endif
   vec3 eye=normalize(cameraPosition-p);
   vec3 sun=normalize(vec3(-6.,14.,5.));
   vec3 rim=normalize(vec3(4.,2.,-7.));
   float edge=1.-abs(dot(n,eye));
   float spec=pow(max(0.,dot(n,normalize(eye+sun))),28.);
   float reflectivity=edge*edge*edge;
   vec3 sky=mix(vec3(.035,.05,.13),vec3(.38,.52,.78),.5+.5*n.y);
   vec3 irradiance=sky+vec3(.55,.76,.98)*max(0.,dot(n,sun))+.83*vec3(.44,.25,1.)*max(0.,dot(n,rim));
   float slot=.5-.5*cos((p.x+8.)*.8975979);
   vec3 local=mix(vec3(.10,.59,1.),vec3(.67,.28,.92),slot);
   local=mix(local,vec3(.04,.93,.74),1.-smoothstep(-12.,-9.,p.x));
   local=mix(local,vec3(1.,.55,.1),smoothstep(10.,13.5,p.x));
   float flow=1./(1.+8.*p.y*p.y);
   vec3 spill=mix(local,vec3(.08,.98,.85),flow)*(.025+.18*flow);
   vec3 ray=reflect(-eye,n);
   float sheen=smoothstep(.53,.99,ray.y);
   surface=paint*irradiance+local*(.005+.044*reflectivity)+vec3(.48,.73,.95)*spec*.17;
   surface+=sheen*vec3(.02,.045,.066)+spill*(.44+.45*reflectivity);
   highlight=vec3(.088,.136,.20)+local*.081+spill+vec3(.14,.19,.26)*sheen;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`,fragmentShader:`
    varying vec4 face;varying vec3 surface,highlight;
    void main(){
     vec2 d=face.zw-abs(face.xy);
     float a=min(d.x,d.y);
     float pixel=max(.001,fwidth(a));
     float radius=min(.024,.17*min(face.z,face.w));
     float edge=1.-smoothstep(radius*.31,radius+pixel*.5,a);
     float line=1.-smoothstep(.0015,.006+pixel*.5,abs(a-.045));
     float big=smoothstep(.068,.13,min(face.z,face.w));
     vec3 c=surface*(1.-.66*big*line);
     float corners=.25+.38*smoothstep(-.07,.07,face.y)+.37*smoothstep(-.07,.07,face.x);
     c+=edge*highlight*min(1.,radius/(pixel*.58))*corners;
     gl_FragColor=vec4(c,1.);
    }`})}function P1(){return new ue({vertexShader:`
  varying vec3 center,ray,tint;
  varying float radius;
  void main(){
    center=(modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;
    tint=instanceColor;
    radius=length(instanceMatrix[0].xyz);
    float d=max(.001,length(center));
    vec3 eye=center/d;
    vec3 lateral=normalize(cross(eye,abs(eye.y)>.99?vec3(1.,0.,0.):vec3(0.,1.,0.)));
    vec3 up=cross(lateral,eye);
    float cone=radius*d*inversesqrt(max(.00001,d*d-radius*radius));
    ray=center+cone*(lateral*position.x+up*position.y);
    gl_Position=projectionMatrix*vec4(ray,1.);
  }`,fragmentShader:`
  varying vec3 center,ray,tint;
  varying float radius;
  uniform mat4 projectionMatrix;
  void main(){
    vec3 dir=normalize(ray);
    float t=dot(dir,center);
    vec3 perp=t*dir-center;
    float chord=radius*radius-dot(perp,perp);
    if(chord<0.)discard;
    vec3 p=(t-sqrt(chord))*dir;
    vec3 n=(p-center)/radius;
    vec4 clip=projectionMatrix*vec4(p,1.);
    if(clip.z< -clip.w)discard;
    gl_FragDepth=.5+.5*clip.z/clip.w;
    vec3 axis=vec3(viewMatrix[1].xyz);
    float h=abs(dot(n,axis));
    float f=clamp(-dot(n,dir),0.,1.);
    float rim=(1.-f)*(1.-f);
    float detail=smoothstep(.12,.32,1./(1.+fwidth(h)));
    float ring=(1.-smoothstep(.012,.052,abs(h-.53)))*detail;
    float line= (1.-smoothstep(.011,.032,abs(h-.43)))*detail;
    float spec=pow(max(0.,dot(n,normalize(vec3(-.36,.53,.88)))),48.);
    float bevel=.58+.42*smoothstep(.03,.36,h);
    vec3 lit=tint*(.18+.17*f+.88*rim+.24*h*h)*bevel;
    lit+=vec3(.36,.52,.64)*rim+.89*spec;
    lit=mix(lit,tint+.17,ring);
    lit*=1.-.8*line;
    gl_FragColor=vec4(lit,1.);
  }`})}function I1(){return new ue({transparent:!0,depthWrite:!1,blending:An,vertexShader:`
  varying vec3 glow;
  void main(){
   vec4 p=modelViewMatrix*vec4(position,1.);
   float size=fract(dot(position,vec3(14.3,37.0,86.1)));
   float distance=max(.01,-p.z);
   float light=smoothstep(2.5,17.,distance)*(.26+.74*size);
   glow=vec3(.23,.48,.92)*light;
   gl_Position=projectionMatrix*p;
   gl_PointSize=clamp((48.+size*83.)/distance,1.,7.);
  }`,fragmentShader:`
   varying vec3 glow;
   void main(){vec2 c=gl_PointCoord-.5;float r=dot(c,c);
   gl_FragColor=vec4(glow,.82*exp(-35.*r)+.08*exp(-10.*r));}
  `})}function L1(n){let t=new ue({uniforms:{twin:{value:0},horizon:{value:n.background}},vertexShader:"varying vec3 pos; void main(){vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`
 varying vec3 pos;
 uniform float twin;
 uniform vec3 horizon;
 float saturate1(float k){return clamp(k,0.,1.);}
 float profile(float d){return 1./(1.+d*d);}
 vec3 bulbs(float x){
   float u=.5-.5*cos((x+8.)*.8975979);
   vec3 color=mix(vec3(.06,.56,.98),vec3(.65,.19,.92),smoothstep(.136,.94,u));
   color=mix(color,vec3(.08,.94,.75),1.-smoothstep(-11.7,-9.6,x));
   return mix(color,vec3(1.,.56,.09),smoothstep(10.,13.,x));
 }
 float grid(vec2 p,vec2 g,float size){
  vec2 nearest=abs(fract(p-.5)-.5);
  vec2 d=(nearest-size)/max(.00001*vec2(1.),g);
  return saturate1(.66-min(d.x,d.y))*saturate1(20.*size/(.01+g.x+g.y));
 }
 vec3 bounce(vec3 ray,float centerZ){
  vec2 p=pos.xz-vec2(.35,centerZ);
  vec2 delta=abs(p)-vec2(15.17,3.93);
  float dist=length(max(delta,0.))+min(max(delta.x,delta.y),0.);
  float shadow=smoothstep(-.45,.62,dist);
  vec3 tint=bulbs(p.x);
  float edge=profile((dist-.06)*1.56);
  vec3 light=tint*(.028*edge+.019*profile(dist*.43))*shadow;
  // Project a soft vertical strip into the floor in the reflection direction.
  vec2 signRay=sign(ray.xz+vec2(.00001));
  vec2 safe=signRay*max(abs(ray.xz),vec2(.0001));
  vec2 t=(-signRay*vec2(15.08,3.88)-p)/safe;
  float moment=max(t.x,t.y);
  vec2 point=p+moment*ray.xz;
  float height=-ray.y*moment;
  float extent=max(abs(point.x)-15.08,abs(point.y)-3.88);
  float projected=smoothstep(0.,.78,moment)*(1.-smoothstep(.03,1.,extent));
  float u=t.x<t.y?point.x:point.y;
  float sharp=.19+.17*min(11.,abs(height));
  float bands=.28+.52*profile((fract((u+2.6)/3.5+.5)-.5)*3.5/sharp)+.24*profile((fract(u/.88)-.5)*.88/sharp);
  vec3 reflected=bulbs(point.x);
  light+=reflected*(.076*profile((height-1.39)/.42)+.032*profile((height-3.1)/2.1))*bands*projected;
  return light;
 }
 void main(){
   vec3 delta=pos-cameraPosition;
   float distance=length(delta);
   vec3 ray=delta/max(distance,.001);
   vec2 p=pos.xz;
   float fade=1.-smoothstep(25.,64.,distance);
   vec2 pixel=fwidth(p);
   vec3 light=bounce(ray,0.);
   if(twin>0.)light+=bounce(ray,-11.);
   float ruling=grid(p*.54,pixel*.54,.0042);
   float fine=grid(p*2.7,pixel*2.7,.006);
   float edge=1.-smoothstep(10.,35.,length(p));
   vec3 surface=vec3(.001,.003,.009)+light;
   surface+=edge*vec3(.01,.016,.028)*(.7*ruling+.06*fine);
   float rim=1.-smoothstep(.021,.042,abs(length(vec2(p.x,p.y*.93))-18.3));
   surface+=vec3(.008,.021,.038)*rim;
   surface=mix(horizon,surface,fade);
   float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   surface+=(dither-.5)*(1./255.)*fade;
   gl_FragColor=vec4(surface,1.);
 }`}),e=new he(new $n(154,154),t);e.rotation.x=-Math.PI*.5,e.position.y=-4.43,e.renderOrder=4,n.add(e);function i(s){t.uniforms.twin.value=+!!s.encoder}return i.plane=e,i}var D1=(...n)=>new k(...n),U1=6,Ml=168,N1={"scaled-dot-product-mha":"Scaled dot|product",mla:"MLA",yoco:"YOCO",csa:"CSA",dsa:"DSA",hca:"HCA",nca:"NCA","infini-attention":"Infini|Attention","hyper-connections":"Hyper|Connections","looped-recurrent-depth":"Recurrent|Depth","mixture-of-depths":"Mixture of|Depths","early-exit":"Early exit","pre-post-ln":"Pre-LN|Post-LN","yarn-ntk":"NTK / YaRN","shaw-relative":"Shaw|Relative","radix-attention":"Radix|Attention","striped-attention":"Striped|ZigZag","nemotron-hybrid":"Nemotron|Hybrid","qwen3-next-stack":"Qwen3-Next|Qwen3.5","stochastic-depth":"Stochastic|depth","peri-ln":"Peri-LN",ul2:"UL2",griffin:"Griffin|Hawk","mamba2-ssd":"Mamba-2|SSD",hgrn2:"HGRN|HGRN2","sparsemax-entmax":"Sparsemax|\u03B1-Entmax","contention-aware-on-device-llm-inference-with-quality-predicted-kv-cache-compres":"On-device|contention","sliding-window":"Sliding|window","multiplicative-attention":"Luong","additive-attention":"Bahdanau","cross-attention":"Cross|attention","learned-absolute-position":"Learned|positions","decoder-only":"Decoder|only","encoder-decoder":"Encoder|Decoder","encoder-only":"Encoder|only","sinusoidal-position":"Sinusoidal","cross-attention-adapter":"Cross-attn|adapter",residual:"Residual","grad-clipping":"Gradient|clipping",sinusoidal:"Sinusoidal",layernorm:"LayerNorm",rmsnorm:"RMSNorm",rope:"RoPE","switch-moe":"Switch|MoE"};function ax(n){let t=n.slug||n.id;if(n.family==="positional"&&["alibi","rope","fire","nope","longrope","sinusoidal","sinusoidal-position"].includes(t))return[{alibi:"ALiBi",rope:"RoPE",fire:"FIRE",nope:"NoPE",longrope:"LongRoPE"}[t]||"Sinusoidal",n.slug?"Technique":"Attention"];if(N1[t])return N1[t].split("|");let e=n.name.split(/ (?=—|–|\()/)[0].trim();if(e.length<=13)return[e];if(!e.includes(" ")&&e.length<=23){let a=e.search(/[a-z0-9][A-Z]/)+1;if(a>=4&&Math.max(a,e.length-a)<=13)return[e.slice(0,a),e.slice(a)]}let i=e.split(/\s+/),s=1/0,r;for(let a=1;a<i.length;a++){let l=i.slice(0,a).join(" "),c=i.slice(a).join(" ");Math.max(l.length,c.length)<s&&(r=[l,c],s=Math.max(l.length,c.length))}if(s<=13)return r;let o=t.replaceAll("-"," ");return o.length<12?[o]:s<=19?r:[e.slice(0,11)+"\u2026"]}function cx(n,t,e,i,s){let r=t%U1*Ml,o=Math.floor(t/U1)*Ml;n.save(),n.translate(r,o);let a=n.createLinearGradient(9,0,91,160);a.addColorStop(0,"#223953"),a.addColorStop(.52,"#0c192b"),a.addColorStop(1,"#0b1424"),n.fillStyle=a,n.fillRect(0,0,Ml,Ml),n.lineWidth=2,n.strokeStyle="#466180",n.beginPath(),n.roundRect(6,6,156,156,10),n.stroke(),n.fillStyle=i,n.beginPath(),n.roundRect(12,14,5,29,2),n.fill(),n.font="600 20px monospace",n.textAlign="left",n.textBaseline="middle",n.fillText(String(s).padStart(2,"0"),24,29),n.fillStyle="#9fb7d3",n.font="500 17px monospace",n.textAlign="right",n.fillText(String(e.raw.year),149,29),n.fillStyle="#0a1525",n.beginPath(),n.roundRect(11,52,146,104,7),n.fill(),n.textAlign="center",n.fillStyle="#bfd1ea";let l=ax(e.raw),c=Math.max(...l.map(d=>d.length)),h=Math.min(30,Math.max(16,241/c));n.font="600 "+h+"px Arial,sans-serif",l.forEach((d,f)=>n.fillText(d,84,104+(f-(l.length-1)/2)*31,134)),n.restore()}function F1(n,t,e,i){let s,r,o,a,l,c=!1,h,d,f,u=1,m=new Map,x=new Map;for(let[y,_]of n.entries()){let A=_.stage+"/"+_.bank;m.has(A)||m.set(A,[]);let R={entry:_,index:y,slot:m.get(A).length,number:_.index+1,key:A};m.get(A).push(R),x.set(_,R)}function g(){let y=document.createElement("canvas");y.width=y.height=1024,a=y.getContext("2d"),l=new qs(y),l.anisotropy=4,l.colorSpace=sn,s=new ls(new on,new Zs({color:16777215,specular:5137015,shininess:31,transparent:!0}),140),s.renderOrder=1,s.frustumCulled=!1,e.add(s),o=new ue({uniforms:{map:{value:l},tone:{value:new ut},chosen:{value:-1},hover:{value:-1},weight:{value:1}},transparent:!0,depthWrite:!0,vertexShader:`
   varying vec2 xy;varying float id;
   attribute float slot;
   void main(){xy=uv; id=slot;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
   uniform sampler2D map;
   uniform vec3 tone;
   uniform float chosen,hover,weight;
   varying vec2 xy;varying float id;
   void main(){
    float k=floor(id+.5); vec2 st=(vec2(mod(k,6.),floor(k/6.))*168.+2.+164.*vec2(xy.x,1.-xy.y))/1024.;
    vec3 c=texture2D(map,vec2(st.x,1.-st.y)).rgb;
    vec2 d=abs(xy-.5)-.436;
    float sdf=length(max(d,0.))+min(max(d.x,d.y),0.)-.059;
    if(sdf>0.)discard;
    float sel=1.-step(.1,abs(chosen-id));
    float focus=max(sel,1.-step(.1,abs(hover-id)));
    vec3 hue=mix(tone,vec3(1.,.59,.19),sel);
    float trim=1.-smoothstep(.004,.022,abs(sdf+.020));
    c+=hue*(.018+.125*focus)*(.42+.58*xy.y);
    c+=hue*(.072+1.3*focus)*trim;
    c+=sel*hue*.8*step(.69,xy.y)*step(.14,xy.x)*step(xy.x,.87)*step(xy.y,.71);
    gl_FragColor=vec4(c,weight);
   }`})}function p({rack:{center:y,rows:_,cols:A}},R){let C=.38*A,P=.36*_;s.count=0;function L(z,V,W,j,it,pt,rt){let $=s.count++;s.setMatrixAt($,new ae().makeScale(j,it,pt).setPosition(y[0]+z*u,y[1]+V,y[2]+W*u)),s.setColorAt($,new ut(rt))}let D="#253853",F="#0c1a2e",N="#546d87";L(0,0,.07,C+.086,P+.086,.21,F);for(let z of[-1,1]){L(.5*z*(C+.052),0,.09,.047,P+.091,.19,D),L(.5*z*(C+.066),0,.191,.011,P+.009,.009,R),L(0,.5*z*(P+.056),.07,C+.045,.038,.22,D);for(let V of[-1,1])L(V*(.5*C-.061),z*(.5*P+.027),.11,.146,.063,.162,N),L(V*(.5*C-.061),z*(.5*P+.027),.198,.09,.021,.01,F),L(V*(.5*C-.061),z*(.5*P+.027),.206,.044,.01,.01,R);for(let V=0;V<_;V++){let W=(V-(_-1)*.5)*.36;L(z*(C*.5+.045),W,.16,.062,.224,.098,D);for(let j=-2;j<=2;j++)L(z*(C*.5+.046),W+j*.038,.21,.049,.017,.006,F)}for(let V=0;V<A;V++)L(.38*(V-(A-1)*.5),z*(P*.5+.031),.19,.088,.012,.014,V%2===0?R:N)}s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0}let v=null,b=0;function M(y){r||g(),h=y;let _=m.get(x.get(y).key);if(_!==f){f=_,r&&(e.remove(r),r.geometry.dispose());let A=t[y.stage][2];o.uniforms.tone.value.set(A),a.fillStyle="#0b1727",a.fillRect(0,0,1024,1024),u=y.point[2]<0?-1:1,p(y,A);let R=[],C=[],P=[],L=[];for(let F of f){let{entry:N,slot:z,number:V}=F;cx(a,z,N,A,V);let[W,j,it]=N.point;for(let[pt,rt]of[[0,0],[1,0],[1,1],[0,1]])R.push(W+u*(pt-.5)*.366,j+(rt-.5)*.348,it+u*.19),C.push(z),P.push(pt,rt);for(let pt of[0,1,2,0,2,3])L.push(z*4+pt)}let D=new le;D.setAttribute("position",new ee(R,3)),D.setAttribute("uv",new ee(P,2)),D.setAttribute("slot",new ee(C,1)),D.setIndex(L),l.needsUpdate=!0,r=new he(D,o),r.renderOrder=2,e.add(r)}o.uniforms.chosen.value=x.get(y).slot,E(d),i.refresh()}function E(y){if(d=y,!f)return;let _=x.get(y),A=_&&f[_.slot]===_?_.slot:-1;o.uniforms.hover.value!==A&&(o.uniforms.hover.value=A,i.refresh())}function w(y,_=!1){let A=_||matchMedia("(prefers-reduced-motion: reduce)").matches;if(!y&&b===0&&!v)return;let R=y&&f===m.get(x.get(y).key);if(y&&(A||R||!c)){if(M(y),v=null,A||R&&b===1){b=1;return}v={from:0,to:1,start:performance.now()}}else r&&(v={from:b,to:0,start:performance.now(),next:y,duration:A?1:230})}function S(y,_){if(!r)return;if(v){let P=ge.smoothstep(_-v.start,0,v.duration||310);if(b=ge.lerp(v.from,v.to,P),P>=1){let L=v.next;v=null,L&&(M(L),v={from:0,to:1,start:_})}i.refresh()}let A=y.position.distanceTo(D1(...h.point))/Math.max(1,innerHeight/1480),R=(y.position.z-h.point[2])*u,C=b*(1-ge.smoothstep(A,8.5,11.6))*ge.smoothstep(R,.18,1);return o.uniforms.weight.value=C,c=C>.2,r.visible=s.visible=C>.001,s.material.opacity=C,i.reading(h.point[2],C),c&&d&&x.get(d).key===x.get(h).key}function T(y){if(!c||Math.abs(y.direction.z)<1e-5)return;let _=(h.point[2]+.19*u-y.origin.z)/y.direction.z;if(_<0)return;let A=y.at(_,D1());for(let R of f){let[C,P]=R.entry.point;if(Math.abs(A.x-C)<.191&&Math.abs(A.y-P)<.181)return{entry:R.index}}}return{pick:T,tick:S,show:w,mark:E,delay(y){v&&(v.start+=y)}}}var Pa=(...n)=>new k(...n),ei="#233853",lr="#112138",Wu="#6283a7",Ia="#ffcb76",hr="#5debe3",lx="#ff84a9",bl=["#54ffe2","#62bdff","#bc8aff","#ff75af"],Xu=(n,t)=>new ut(n).multiplyScalar(t),k1=(n,t=10)=>Array.from(n).length>t?Array.from(n).slice(0,t-1).join("")+"\u2026":n,Sl=n=>(100*n).toFixed(1)+"%";function O1(n,t,e,i,s,r,o,a){let{hit:l,box:c,ring:h,dial:d,beam:f,strand:u}=e,m=xi(n,a,t,s,r,o),{h:x,q:g,k:p,queries:v,keys:b,weights:M}=m,E=b.length,w=bl[x],T=innerWidth/innerHeight<.76?2.78:0,y=N=>3.94+T-(1.13+T/3)*N,_=(N,z,V)=>({section:a?"Cross-attention":"Encoder",l:t,token:a?g:n.tokens.length-1,head:z,key:{query:g,key:N},caption:V}),A=-3,R=3.05,C=Math.min(1.12+T/5,(4.55+T)/E),P=N=>2.245+T*.5+C*((E-1)/2-N);for(let N of[-1,1]){let z=N*3.03;c(z,-.26,0,2.39,.42,1.63,ei),c(z,-.48,0,2.06,.12,1.44,lr);for(let V of[-.83,.83])c(z+V,-2.92,.05,.26,4.92+T,.54,lr),c(z+V,-2.92,.33,.083,4.8,.036,N<0?hr:w,!0);c(z,2.36+T*.5,-.726,1.98,4.75+T,.167,lr);for(let V=0;V<7;V++){let W=(V-3)*.222;c(z+W,2.36+T*.5,-.627,.051,4.72+T,.034,ei),V%2===0&&c(z+W,2.36+T*.5,-.603,.018,4.71+T,.021,Xu(N<0?hr:w,.136),!0)}for(let V of[-1,1]){c(z+V,2.38+T*.5,-.4,.16,5.07+T,.52,Wu),c(z+V,2.36+T*.5,-.13,.035,5.05+T,.018,N<0?hr:w,!0);for(let W=0;W<9;W++)c(z+V,.03+W*(.597+T/8),-.099,.185,.061,.121,ei)}c(z,4.92+T,-.12,2.2,.44,.98,lr),c(z,5.16+T,-.12,2.26,.038,1.02,N<0?hr:w,!0)}i(a?"MEMORY":"SOURCE",hr,A,4.92+T,.39,1.97,.38),i("Q"+(g+1)+" "+k1(v[g]),w,R,4.92+T,.39,1.97,.38),c(.02,-.228,-.29,4.14,.3,.7,ei);for(let N of[-1,1])f(Pa(0,-.27,-.39),Pa(1.91*N,.42,-.39),.12,Wu,!1);c(0,-.21,.258,3.63,.555,.413,lr),i("Q"+(g+1)+" \xB7 K"+(p+1)+"    "+Sl(M[p]),Ia,0,-.21,.47,3.39,.459),c(0,.112,.285,3.44,.041,.153,ei),c(-1.72*(1-M[p]),.119,.291,3.44*M[p],.061,.17,Ia,!0);let L=(N,z=x)=>_(N,z,"H"+(z+1)+" \xB7 Q"+(g+1)+" \u2192 K"+(N+1)+" \xB7 "+b[N]+" \xB7 "+Sl(M[N])),D=N=>Pa(-1.86,P(N),.41),F=N=>Pa(1.913,y(N),.34);for(let N=0;N<E;N++){let z=P(N),V=p===N,W=V?Ia:hr,j=M[N],it=V?.44:.307;c(A,z,-.035,2.053,C*.882,.63,ei),c(A,z,it-.11,2,C*.82,.225,lr);let pt=E>9?"K"+(N+1)+" "+Sl(j):k1(b[N],12);i(pt,V?Ia:"#dcefff",A,E>9?z:z+C*.14,it+.018,1.908,Math.min(E>9?.353:.389,C*(E>9?.78:.418))),E<=9&&(i(Sl(j),W,A-.5,z-C*.206,it+.018,.86,Math.min(.253,C*.258)),c(A+.445,z-C*.21,it,.868,.054,.034,ei),c(A+.011+j*.434,z-C*.21,it+.027,Math.max(.012,j*.868),.059,.037,W,!0)),c(-1.899,z,.26,.29,Math.min(.32,C*.48),.31,ei),c(-1.855,z,.425,.18,Math.min(.16,C*.305),.04,W,!0),l(-3.01,z,2.34,C*.94,L(N),it,.54)}for(let N=0;N<4;N++){let z=xi(n,a,t,g,N),V=N===x,W=y(N),j=bl[N],it=V?.586:.362;c(R,W,-.06,2.06,1.042,.703,ei),c(R,W,it-.117,2.048,.973,.25,lr),c(4.039,W,it,.039,.958,.045,j,!0),d(2.475,W,it,.371,.093,ei),h(2.475,W,it+.056,.338,V?.068:.032,j,!0),h(2.475,W,it+.057,.404,.014,Wu,!0),i("H"+(N+1),j,2.475,W,it+.063,.448,.263),c(1.933,W,.222,.329,.382,.335,ei),c(1.893,W,.402,.19,.237,.09,j,!0);for(let[pt,rt]of z.value.entries()){let $=3.039+pt*.234,tt=.393*Math.tanh(rt);c($,W,it+.02,.183,.848,.051,ei),c($,W+tt/2,it+.051,.149,Math.max(.02,Math.abs(tt)),.039,rt<0?lx:hr,!0),c($,W,it+.079,.184,.013,.026,"#c4e4ff",!0)}l(3.01,W,2.25,1.083,_(N===x?p:z.best,N,"Head "+(N+1)+" \xB7 "+v[g]),it,.59)}for(let N of[0,1,2,3]){let{weights:z,best:V}=xi(n,a,t,g,N),W=N===x;for(let[j,it]of z.entries()){if(!W&&j!==V)continue;let pt=W&&j===p,rt=D(j),$=F(N),tt=[],yt=W?pt?Ia:Xu(bl[N],.38+.62*Math.sqrt(it)):Xu(bl[N],.157),St=W?.023+.115*Math.sqrt(it):.026;for(let Rt=0;Rt<=26;Rt++){let J=Rt/26,ft=J*J*(3-2*J),O=Math.sin(Math.PI*J),_t=Pa(rt.x+($.x-rt.x)*J,(1-ft)*rt.y+ft*$.y+O*(.68+.46*it),(1-J)*rt.z+J*$.z+O*(W?.59+.96*it:-1.51));if(W&&Rt&&Rt<26){let At=Math.max(.082,St*1.07);l(_t.x,_t.y,At+.16,At+.2,L(j),_t.z,At+.145)}tt.push(_t)}if(u(tt,St,yt,W?.37+.34*it:.27,j*.641+N*.273),pt)for(let Rt of[6,12,18]){let J=tt[Rt];c(J.x,J.y,J.z,.152,.152,.152,"#fff6d8",!0,.785)}}}}var ur=(...n)=>new k(...n),qu="#71beff",wl="#56f5d6",B1="#ff87b2",Tl="#ffd591",La="#0a1931",dr="#263d5a",El="#577399",fr="#ecffff",Al=(n,t)=>new ut(n).multiplyScalar(t);function z1(n,t,{box:e,hit:i,packet:s,strand:r},o,a,l){let{tokens:c,embeddings:h,offsets:d,input:f}=n,u=c.length,m=Math.min(.94,6/u),x=m*.89,g=Math.min(1,m/.9),p=u*m,v=A=>(A-(u-1)/2)*m,b=A=>4.79-A*.218,M=l>=0?l:0,E=h[a][M],w=d[a][M],S=f[a][M],T=A=>Array.from(c[A]).slice(0,13).join(""),y=(A,R)=>({l:0,head:0,section:"Input",token:A,key:R,caption:"E"+(A+1)+" \xB7 C"+(R+1)+" \xB7 "+c[A]+" \xB7 "+h[A][R].toFixed(5)}),_=-p*.5;e(0,.02,.06,Math.max(2.85,p+.64),.214,1.78,La);for(let A=0;A<u;A++){let R=v(A),C=a===A,P=C?wl:qu,L=.08+(C?.36*g:0),D=C?1:.59;e(R,2.61,L-.24,x,5.07,.41,dr),e(R,3.1,L-.012,x*.94,3.71,.083,La),e(R,1.05,L-.125,x+.02,.325,.66,dr),e(R,.35,L-.19,x+.02,.33,.51,dr),e(R,1.04,L+.212,x*.77,.047,.043,P,!0),s(ur(R,.05,L+.098),ur(R,1.04,L+.098),P,.58,.22*A,.51);for(let N of[-1,1])e(R+N*x*.464,3.08,L+.024,.026,3.76,.092,El),e(R+N*x*.464,3.08,L+.084,.015,3.72,.028,Al(P,D*.37),!0);e(R,5.183,L-.02,x+.043,.404,.68,C?El:dr),e(R,5.395,L-.018,x*.87,.02,.55,Al(P,D),!0);let F=m<.61?String(A+1).padStart(2,"0"):T(A);o(F,C?wl:fr,R,5.181,L+.327,x*.99,.267),i(R,5.182,x,.42,y(A,M),L,.674);for(let N=0;N<16;N++){let z=h[A][N],V=Math.abs(z)/Math.sqrt(3),W=M===N&&C,j=z<0?B1:wl,it=.072+.385*V*g,pt=W?.168:.133,rt=L+.029+it,$=b(N);if(e(R,$,L+.029+it*.5,x*.786,pt,it,W?El:dr),e(R,$,rt+.007,x*.783,pt*.85,.028,Al(j,D*(.058+.42*V)),!0),e(R+x*.185*Math.sign(z),$,rt+.023,x*.312,pt*.4,.012,W?fr:Al(j,D*(.38+.58*V)),!0),i(R,$,x*.96,.218,y(A,N),L+.029+it*.5,it+.03),W){for(let St of[-1,1])e(R,$+St*.098,rt,x*.89,.021,.054,Tl,!0);let tt=ur(R,$,rt+.03),yt=ur(R+x*.483,$,1.37);r([tt,yt,ur(R+x*.483,1.061,1.37),ur(-2.04,.91,1.37),ur(-2.04,.66,1.39)],.02,Tl,.68)}}}for(let A=0;A<16;A++){let R=_-.201;e(R,b(A),.134,.333,.196,.447,La),o(String(A+1).padStart(2,"0"),A===M?Tl:qu,R,b(A),.362,.286,.183),i(R,b(A),.324,.216,y(a,A),.134,.448)}e(0,.416,1.41,6.31,.66,.473,La),e(0,.07,1.45,6.35,.039,.416,El);for(let[A,[R,C,P]]of[["E",E,wl],["P",w,qu],["IN",S,Tl]].entries()){let L=(A-1)*2.064;e(L,.434,1.65,1.82,.56,.18,dr),o(R+" "+C.toFixed(4),P,L,.458,1.746,1.71,.339),e(L,.219,1.75,1.76,.048,.03,La);let D=C*.288;Math.abs(D)>1e-5&&e(L+D*.5,.219,1.782,Math.abs(D),.037,.021,C<0?B1:P,!0),e(L,.219,1.798,.018,.081,.016,fr,!0),i(L,.43,1.85,.53,y(a,M),1.662,.237)}for(let A of[-1,1]){let R=A*1.036;e(R,.435,1.716,.151,.031,.031,fr,!0),A===-1?e(R,.435,1.716,.029,.146,.031,fr,!0):e(R,.357,1.716,.151,.031,.031,fr,!0)}e(0,.91,1.57,2,.26,.169,dr),o("C"+(M+1)+" / "+T(a),fr,0,.909,1.667,1.92,.217)}var Cl=(...n)=>new k(...n),Yu="#233b61",V1="#0a162c",hx="#69b7ff",ux="#bf90ff",H1="#ffbb61";function G1(n,t,e,i,s,{box:r,hit:o,strand:a},l,c,h){let{cache:d,rows:f}=n.layers[t],u=d[i],m=!!u.latent,x=m?1:n.groups,g=E=>m?0:f[i].heads[E].group,p=E=>h*((E+.5)/4-.5),v=E=>h*((E+.5)/x-.5),b=-1.553;r(b+.172,-1.548,0,.254,1.516,h+.1,V1);for(let E of[-1,1])r(b+.08,-1.536,E*(h/2+.021),.146,1.51,.052,Yu),r(b,-1.54,E*(h/2+.021),.027,1.16,.013,"#35516f",!0);for(let E=0;E<4;E++){let w=p(E),S=g(E),T=!s||E===e,y=T?c[E]:"#435472",_=v(S);r(b,-1.035,w,.15,.286,.64,Yu),l("H"+(E+1),y,b-.077,-1.035,w,.54,.22,"left"),o(b,-1.032,.21,.29,{section:"Attention",l:t,token:i,head:E,caption:"H"+(E+1)+" \xB7 "+(m?"Latent KV":"KV "+(S+1))},w,.68);let A=_+(w-_)*.225;a([Cl(b-.044,-1.739,A),Cl(b-.044,-1.606,A),Cl(b-.044,-1.321,w),Cl(b-.044,-1.156,w)],.02,y,T?.71:0,E*.14),r(b-.045,-1.184,w,.04,.064,.145,y,!0)}let M=h/x;for(let E=0;E<x;E++){let w=v(E),S=M-.083,T=!s||g(e)===E,y=g(e)===E?e:f[i].heads.findIndex(P=>P.group===E),_=m?"LATENT":x===1?"SHARED KV":"KV "+(E+1),A=m?"Latent KV":_;r(b,-1.997,w,.174,.618,S,Yu),r(b-.088,-2.084,w,.016,.336,S-.061,V1),l(_,T?m?H1:"#ceeffe":"#778ca8",b-.091,-1.843,w,Math.min(S-.038,2.48),.228,"left"),(m?[u.latent]:[u.K[E],u.V[E]]).forEach((P,L)=>P.forEach((D,F)=>{let N=m?H1:L===0?hx:ux,z=new ut(N).multiplyScalar((T?1:.26)*(.102+.84*Math.abs(Math.tanh(D)))),V=w+(F-1.5)*.218*S,W=m?-2.102:-2.018-.133*L;r(b-.101,W,V,.024,m?.21:.094,.187*S,z,!0)})),o(b-.014,-2.01,.218,.636,{section:"KV cache",l:t,head:y,token:i,caption:A+" \xB7 "+n.tokens[i]+" \xB7 "+(m?4:8)+" channels"},w,S)}}var Ms=(...n)=>new k(...n),Rl="#0c1932",fo="#233b61",dx="#4d628b",Da="#ffd18b",Ua=["#50f6e3","#66bcff","#c894ff","#ff84bd"],W1=n=>-1.08+.72*n;function X1(n,t,e,i,s){let{box:r,hit:o,beam:a,packet:l}=e,{rows:c,cache:h}=n.layers[t],d=c.length,f=innerWidth/innerHeight<.76,{pitch:u,len:m,span:x,size:g,center:p,panelX:v,mid:b}=sl(d,f),M=Math.floor((s.x-1)/4)===t,E=M?(s.x-1)%4:0,w=M&&s.y>=0&&s.y<d?s.y:d-1,S=M&&s.z>=0?s.z:-1,T=Ua[E],y=c[w].heads[E].group;for(let C=0;C<4;C++){let P=W1(C),L=!M||C===E,D=L?Ua[C]:dx;r(P,-.29,0,.645,.31,m,fo),r(P,-.135,0,.612,.063,m,Rl),r(P-.302,-.118,0,.024,.019,m,D,!0),L&&l(Ms(P-.302,-.089,-m/2),Ms(P-.302,-.089,m/2),D,.43,.21*C,.42),r(P,-.309,m*.5+.017,.691,.44,.115,Rl),r(P,-.31,m*.5+.08,.432,.092,.027,D,!0),o(P,-.31,.66,.51,{section:"Attention",l:t,token:w,head:C,caption:"Inspect H"+(C+1)},m*.5,.28);for(let F=0;F<d;F++){let N=(F-(d-1)/2)*u,z=C===E&&(w===F||S===F),V=Math.min(.355,u*.779);r(P,-.079,N,.426,.079,V,fo),r(P,-.027,N,.312,.036,.67*V,z?Da:D,!0),r(P,0,N,.193,.093,.19,z?"#e4ffff":D,!0),o(P,-.041,.43,.31,{section:"Attention",l:t,token:F,head:C,caption:"H"+(C+1)+" \xB7 "+n.tokens[F]},N,V)}}let _=-1.536;r(_+.049,-.432,0,.168,.862,m+.12,Rl);for(let C=0;C<d;C++){let P=(C-(d-1)/2)*u,L=d===1?1.76:u*.969,D=w===C||S===C,F=Array.from(n.tokens[C]),N=d>10?String(C+1):F.length>12?F.slice(0,11).join("")+"\u2026":n.tokens[C];i(N,D?Da:"#d9eaff",_-.044,-.116,P,L,Math.min(.245,L*.55),"left"),[h[C].Q[E],h[C].K[y],h[C].V[y]].forEach((V,W)=>{V.forEach((j,it)=>{let pt=-.327-W*.193,rt=P+L*(it-1.5)*.213,$=.24+.74*Math.abs(Math.tanh(j)),tt=new ut(Ua[W]).multiplyScalar($);r(_-.052,pt,rt,.043,.117,.164*L,tt,!0)})}),o(_,-.412,.176,.886,{section:"Attention",l:t,token:C,head:E,caption:"Q"+(C+1)+" \xB7 "+n.tokens[C]+(h[C].latent?" \xB7 Latent \u2192 H"+(E+1):" \xB7 KV "+(y+1))},P,L)}for(let C=0;C<3;C++)i(["Q","K","V"][C],Ua[C],_-.066,-.327-C*.193,-m*.5-.188,.261,.191,"left");G1(n,t,E,S>=0?S:w,M,e,i,Ua,x);let A=g/d;for(let C of[-1,1]){let P=p+C*(g*.5+.046);r(v+.09,b,P,.316,g+.176,.075,fo),r(v-.071,b,P,.022,g+.112,.019,T,!0)}r(v+.161,b,p,.214,g+.105,g+.095,Rl),r(v,b+g*.5+.214,p,.201,.421,g+.246,fo),o(v,b+g*.5+.214,.21,.45,{section:"Attention",l:t,token:w,head:E,maskSwitch:!0,caption:"Switch to "+(n.cfg.mask==="Causal"?"Window 4":"Causal")},p,g+.246);let R="H"+(E+1)+"   "+n.cfg.mask.toUpperCase()+"  \u21C4";if(i(R,T,v-.111,b+g*.5+.208,p,g+.112,.283,"left"),i(d<=5?"SOFTMAX  %":"P = SOFTMAX",Da,v-.085,b-g*.5-.193,p,g,.25,"left"),f)for(let C of[-1,1]){let P=p+C*g*.395;a(Ms(v+.018,b+g*.5,P),Ms(-1.4,-2.26,P),.091,fo,!1)}else a(Ms(v,b-.77,p-g*.5),Ms(W1(1),-.296,m*.5),.047,fo,!1);c.forEach(({heads:C},P)=>C[E].weights.forEach((L,D)=>{let F=b+((d-1)*.5-P)*A,N=p+(D-(d-1)*.5)*A,z=P===w&&D===S,V=.078+.81*L,W=z?Da:L?new ut(T).multiplyScalar(V):"#71304e",j=.04+Math.min(.234,A)*L;if(r(v-j*.5,F,N,j,.84*A,.84*A,W,!0),L&&d<=5){let pt=L<5e-4?"<.1":(100*L).toFixed(L>.9995?0:1);i(pt,z?Da:"#ebffff",v-j-.006,F,N,Math.min(1.56,A*.755),Math.min(.64,A*.367),"left")}if(!L&&d<=9){let pt=A*.21;a(Ms(v-j-.009,F-pt,N-pt),Ms(v-j-.009,F+pt,N+pt),A*.049,"#d57c99")}let it="Q"+(P+1)+" \u2192 K"+(D+1)+" \xB7 "+(L?(L*100).toFixed(2)+"%":"Masked");o(v-j/2,F,j+.058,A,{section:"Attention",l:t,token:P,key:D,head:E,caption:it},N,A)}))}var Hn=(...n)=>new k(...n),Na="#5cf5ce",Pl="#6bd8ff",fx="#ffbb67",px="#ff7eaf",mx="#bc8aff",Fa="#0f213c",pr="#344c70";function q1(n,t,{box:e,beam:i,packet:s,strand:r,hit:o},a,l,c){let h=n.layers[t].rows[l],d=t?n.layers[t-1].rows[l].output:n.input[l],f=Math.max(0,c),u=[[-3.95,"INPUT",d,Pl],[h.cross?-1.73:-.93,"SELF",h.selfResidual,fx,h.attention],...h.cross?[[.69,"CROSS",h.residual,px,h.cross.update]]:[],[3.21,"MLP",h.output,mx,h.down]],m=1.33/Math.max(...u.flatMap(p=>p[2].map(Math.abs)),.01),x=2.39,g=p=>x+m*p;e(0,.25,0,9.09,.39,4.51,Fa),e(0,.457,-.032,9.01,.036,4.36,pr);for(let p of[-1,1])e(0,.54,p*2.163,9.12,.181,.115,Fa),e(0,.632,p*2.163,9.12,.019,.044,Pl,!0),i(Hn(p*4,.23,-1.9),Hn(p*2,1.15,-2.97),.157,pr,!1);for(let p=0;p<16;p++){let v=p===f,b=(p-7.5)*.546,M=1.97-p*.262,E=v?Na:Pl,w="Channel "+(p+1)+" \xB7 "+d[p].toFixed(3)+" \u2192 "+h.output[p].toFixed(3),S={l:t,token:l,head:0,section:"Residual",key:p,caption:w};e(b,.421,2.394,.504,.562,.42,v?Na:pr,v),a(String(p+1).padStart(2,"0"),E,b,.42,2.612,.475,.32),o(b,.421,.537,.69,S,2.39,.54),e(0,.487,M,8.77,.021,.024,Fa);for(let _ of[-1,1]){let A=_===1?h.output[p]:d[p],R=_*4.48,C=g(A);e(R,(C+.49)/2,M,.134,C-.45,.219,Fa),e(R,C,M,.196,.099,.211,E,!0),e(R-.08,(C+.58)/2,M,.022,C-.58,.035,v?Na:pr,!0),o(R,C-.062,.239,.351,S,M,.237)}for(let _ of[-1,1]){let A=_*4.472;e(A,x,M,.138,.022,.19,pr,!0)}let T=[Hn(-4.47,g(d[p]),M)];u.forEach(([_,A,R,C,P],L)=>{let D=g(R[p]),F=Hn(_,D,M),N=T.at(-1),z=_-N.x,V=new Wi(N,N.clone().add(Hn(z*.43,0,0)),F.clone().sub(Hn(z*.43,0,0)),F);if(T.push(...V.getPoints(Math.max(2,Math.round(z*3.5))).slice(1)),e(_,D,M,v?.159:.094,v?.159:.094,v?.166:.101,v?"#ffffff":new ut(C).multiplyScalar(.44),!0),o(_,D,.216,.205,S,M,.19),v&&P){let W=Hn(_-1.47,g(u[L-1][2][p]),M-.84);i(W,Hn(W.x,.54,W.z),.057,pr,!1),e(W.x,.62,W.z,.18,.083,.19,C,!0);let j=new Wi(W,W.clone().add(Hn(.55,0,.11)),F.clone().sub(Hn(.45,0,.14)),F);r(j.getPoints(15),.062,C,.81,p*.371),e(W.x,W.y,W.z,.167,.219,.148,C,!0)}});for(let _=1;_<=4;_++)T.push(Hn(3.21+_*1.25/4,g(h.output[p]),M));let y=new ut(Na).lerp(new ut(Pl),p/15);r(T,v?.072:.029,v?Na:y.multiplyScalar(.39),.19+p%4*.017,p*.439),v&&T.forEach((_,A)=>{A%2===0&&o(_.x,_.y,.24,.188,S,_.z,.19)})}u.forEach(([p,v,b,M,E],w)=>{let S=u.length===4?(w-1.5)*2.24:(w-1)*2.94,T=g(b[f]),y=1.97-f*.262,_=Hn(S,4.12,-1.98);e(S,4.461,-2.034,2.149,1.044,.203,Fa),e(S,4.968,-1.911,2.1,.035,.088,M,!0),e(S,2.22,-2.227,.091,3.99,.125,pr);let A=E?(E[f]>=0?"+":"")+E[f].toFixed(4):"CH "+(f+1);a(v+" "+A,M,S,4.672,-1.922,2.014,.272),a(b[f].toFixed(4),"#effdff",S,4.262,-1.922,1.86,.382);let R=Hn(p,T,y);i(_,R,.013,M),s(_,R,M,.42,w*.21,.387)})}var bs=(...n)=>new k(...n),Il="#6ec7ff",Ll="#ff86ae",po="#ffbb6a",Dl="#49ffd0",Ul="#152343",mr="#283a5f";function Y1(n,t,{box:e,hit:i,beam:s,packet:r},o){let a=n.lesson,{current:l,next:c,target:h,steps:d}=a,f=Math.max(...l,...c),u=4.31,m={section:"Training",l:2,token:n.tokens.length-1,head:0},x=p=>(p*100).toFixed(2)+"%";e(0,-.028,.225,9,.11,4.75,Ul);for(let p of[-1,1])e(0,.205,p*2.046,8.98,.019,.024,Ll,!0),e(p*u,.18,-.12,.37,.28,4.29,mr),e(p*u,2.31,-1.908,.224,4.47,.41,Ul),e(p*u,2.31,-1.678,.062,4.38,.037,Ll,!0),s(bs(p*u,4.53,-1.89),bs(p*u,.29,1.71),.106,mr,!1),s(bs(p*u,4.58,-1.795),bs(p*u,.28,1.81),.03,Il);e(0,4.56,-1.89,8.94,1.1,.43,Ul),e(0,4.09,-1.642,8.86,.03,.021,mr),e(0,4.97,-1.648,8.86,.024,.028,Ll,!0),o("STEP "+d+" / "+a.method,Ll,-2.74,4.661,-1.654,2.78,.33),o("\u03B7 "+a.rate+"   T 1",po,-2.74,4.282,-1.654,2.32,.243),o("LOSS  "+a.before.toFixed(4)+" \u2192 "+a.after.toFixed(4),"#fdf0fe",1.48,4.68,-1.645,5.65,.37);let g=n.vocab[h];o(g+"   "+x(l[h])+" \u2192 "+x(c[h]),Dl,1.48,4.315,-1.644,5.14,.294);for(let p=0;p<19;p++){let v=p===h,b=(p-9)*.426;e(b,.421,-.355,.396,.886,2.65,v?"#364973":mr),e(b,.379,1.66,.398,.092,1.78,v?po:mr,v,new Ke().setFromAxisAngle(bs(1,0,0),Math.PI/6)),o(n.vocab[p],v?po:"#c6dcf1",b,.434,1.69,1.718,.338,"ramp"),i(b,.433,.405,.9,{...m,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},1.682,1.45);let M=[];for(let[y,_]of[l[p],c[p]].entries()){let A=y?-1.24:.628,R=2.788*_/f,C=new ut(y?Dl:Il).multiplyScalar(v?1.2:.615),P=v?.361:.311;e(b,.904+R/2,A,P,.105+R,.41,Ul),e(b,.904+R/2,A+.215,P*.48,R+.021,.018,C,!0),e(b-P*.5-.01,.904+R/2,A,.018,R+.028,.09,C,!0),e(b,.958+R,A,P+.046,.054,.461,v?"#ffffff":C,!0),(v||_>.6*f)&&r(bs(b,.887,A+.23),bs(b,.992+R,A+.23),C,.69,p*.75,.337),M.push(bs(b,1.007+R,A)),i(b,.904+R/2,.389,R+.323,{...m,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},A,.61)}let[E,w]=M,S=v?po:c[p]>=l[p]?Dl:Il,T=new ut(S).multiplyScalar(v?.86:.16);s(E,w,v?.043:.016,T),(v||p%2===0)&&r(E,w,S,.423,p*.231,v?.638:.259),e(b,.035,2.436,.38,.065,.125,v?po:mr,v),i(b,.44,.407,.622,{...m,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},1.982,.35)}e(0,-.089,2.513,6.72,.323,.187,mr),o("NOW",Il,-2.611,-.087,2.619,1.08,.29),o("TARGET   "+g,po,-.121,-.087,2.619,3.69,.296),o("STEP +1",Dl,2.453,-.087,2.619,1.648,.282)}var Ci=(...n)=>new k(...n),Ku="#0f1d38",Ss="#243653",ka="#435878",Ri="#60d5ff",mo="#70f4ca",Ba="#ffbc65",Zu="#ff7395",gx={Sign:Zu,Exponent:Ba,Fraction:Ri,Integer:mo},Oa=Math.PI*2;function go(n,t){return t===0?"Sign":n.precision.startsWith("INT")?"Integer":t<=(n.bits===32?8:4)?"Exponent":"Fraction"}function K1(n,t,{box:e,beam:i,hit:s,dial:r,ring:o,packet:a},l,c,h,d){let f=n.layers[t],{store:u}=f,{reference:m,packet:x,errors:g,d:p,binary:v,raw:b,name:M}=cl(f,c,h),E={section:"Quantization",l:t,token:c,head:0},w=-1.95,S=2.68;e(-.04,.1,-.12,8.96,.27,1.94,Ss),e(-.04,.173,.864,8.87,.032,.018,Ri,!0);for(let D of[-3.78,-.1,1.7,3.86])i(Ci(D,.08,-.54),Ci(D*.4,1,-2.58),.21,Ss,!1),i(Ci(D,.08,-.39),Ci(D*.4,1.13,-2.58),.04,Ri);r(w,S,-.54,2.57,.68,Ss),r(w,S,-.13,2.47,.31,Ku),o(w,S,.039,2.416,.022,Ri,!0),o(w,S,.049,2.33,.067,Ss),o(w,S,.05,1.63,.064,ka),o(w,S,.055,1.108,.015,Ri,!0);let T=u.bits===4?v:"0x"+b.toString(16).toUpperCase().padStart(u.bits/4,"0");l(M+" / "+u.precision,mo,w,S+.543,.084,1.74,.273),l(T,"#f0feff",w,S+.195,.091,1.978,.379),l(m[p].toFixed(5),Ri,w,S-.181,.091,1.82,.242),l(x.values[p].toFixed(5),Ba,w,S-.47,.091,1.72,.242),l("\u0394 "+g[p].toExponential(1),Zu,w,S-.751,.091,1.451,.204);for(let D=0;D<64;D++){let F=Oa*D/64;e(w+2.324*Math.sin(F),S+2.324*Math.cos(F),.065,.017,D%8?.048:.12,.015,D%8?ka:Ri,!0,-F)}for(let D=0;D<u.bits;D++){let F=Oa*D/u.bits,N=Math.sin(F),z=Math.cos(F),V=Math.min(.61,10.41/u.bits),W=w+1.93*N,j=S+1.93*z,it=Number(v[D]),pt=gx[go(u,D)],rt=d===D,$=(it?.447:.133)+(rt?.29:0);e(W,j,.051+$*.5,V,.624,$,rt?ka:Ss,!1,-F),e(W,j,.054+$,V*.81,.486,.034,it?pt:new ut(pt).multiplyScalar(.075),!0,-F),e(w+2.21*N,S+2.21*z,$+.08,V*.94,.051,.028,rt?"#ffffff":pt,!0,-F),(rt||it)&&a(Ci(W,j,.041),Ci(W,j,$+.16),pt,.68,D*.646,.34);let tt=Oa*(.25-(D+.5)/u.bits);o(w,S,.073,1.55,.104,pt,!0,tt+.021,tt+Oa/u.bits-.021),rt&&(o(w,S,.092,1.413,.05,"#ffffff",!0,tt+.015,tt+Oa/u.bits-.015),i(Ci(w+N*1.06,S+z*1.06,.11),Ci(W,j,$+.197),.033,"#ffffff"));let yt=Math.min(.66,11.3/u.bits);s(W,j,yt,yt,{...E,key:{scalar:p,bit:D},caption:go(u,D)+" bit "+(u.bits-1-D)+" \xB7 "+it},.05+$/2,$+.176)}let y=Math.max(.001,...m.map(Math.abs),...x.values.map(Math.abs)),_=n.cfg.attention==="MLA",A=_?1:2,R=u.width/A,C=Math.min(.91,4.21/R),P=D=>1.72+D*1.85+(_?.944:0),L=2.43;e(2.66,2.69,-.336,3.89,4.98,.811,Ku);for(let D=0;D<A;D++){let F=P(D);e(F,L,.096,1.78,4.52,.17,Ss),e(F,L,.209,1.66,4.38,.11,Ku),l(_?"LATENT":D?"VALUE":"KEY",D?Ba:Ri,F,4.926,.22,1.73,.31);for(let N=0;N<R;N++){let z=D*R+N,V=z===p,W=L+((R-1)/2-N)*C,j=V?.735:.422;if(e(F,W,(j+.2)/2,1.65,C*.95,j-.2,V?ka:Ss),V){e(F,W+C*.432,j+.034,1.64,.026,.044,mo,!0),e(F,W-C*.432,j+.034,1.64,.026,.044,mo,!0);let rt=Ci(F-.82,W,j+.13),$=Ci(.73,W,j+.13);i(rt,$,.03,mo),a(rt,$,mo,.64,0,.37)}[m[z],x.values[z]].forEach((rt,$)=>{let tt=.036+1.33*Math.abs(rt)/y,yt=W+($?-.185:.185)*C;e(F-.749,yt,j+.057,.077,C*.249,.066,rt<0?Zu:ka,rt<0),e(F-.642+tt/2,yt,j+.056,tt,C*.28,.091,$?Ba:Ri,!0)});let pt=(_?"Latent":D?"Value":"Key")+" "+(N+1);s(F,W,1.66,C,{...E,key:{scalar:z,bit:-1},caption:pt+" \xB7 "+m[z].toFixed(4)+" \u2192 "+x.values[z].toFixed(4)},(j+.2)/2,j+.012)}}for(let D of[.72,4.59])e(D,2.72,.204,.106,4.96,.68,Ss),e(D,2.72,.55,.03,4.89,.026,Ri,!0);l(u.stride+" B / TOKEN",Ba,2.645,.216,.926,2.93,.231)}var ji=(...n)=>new k(...n),Nl="#0d1c39",gr="#243b61",ju="#060e22",Fl="#547597",za="#5ed9ff",xx="#ce8aff",Va="#6cffd6",Z1="#ffbe7a",j1=["#50f6e3","#66bcff","#c894ff","#ff84bd"];function J1(n,t,{box:e,beam:i,packet:s,hit:r},o,a,l){let{cache:c,store:h}=n.layers[t],d=!!c[0].latent,f=d?1:n.groups,u=P=>Math.floor(P*f/4),m=P=>.65+(P-(f-1)*.5)*x,x=f===4?1.56:f===2?2.39:3.07,g=m(0)-x/2,p=m(f-1)+x/2,v=h.pageSize*h.pages.length,b=n.cfg.layout==="Paged",M=.101,E=Math.min(.648,(3.88-M*(h.pages.length-1))/v),w=E*v+(h.pages.length-1)*M,S=.47+(3.88-w)*.5,T=S+w,y=p-g+1.67,_=.65-.72,A=T+.33;e(_,(T+S)/2,-.71,y,w+.44,.35,Nl);for(let P of[-1,1]){let L=_+P*y*.5;e(L,T*.5,-.05,.156,T+.35,1.78,gr),e(L,T*.5,.848,.041,T+.33,.027,za,!0),e(L,.05,-.084,.47,.125,2.06,gr),e(L,.08,.95,.36,.04,.028,za,!0),i(ji(L,1,-1),ji(L*.31,1,-2.42),.105,gr,!1),s(ji(L,1,-1),ji(L*.31,1,-2.42),za)}for(let P of[S-.106,T+.14])e(_,P,-.02,y,.22,1.65,gr),e(_,P,.812,y-.14,.024,.026,Fl,!0);for(let P=0;P<4;P++){let L=(P-1.5)*1.74+.38,D=j1[P],F=u(P),N=m(F),z=ji(N,A-.04,.23),V=ji(L,5.5,-.26);e(V.x,V.y,V.z,1.25,.55,.57,gr),e(V.x,V.y-.223,V.z+.297,1.14,.036,.026,D,!0),o("HEAD "+(P+1),D,V.x,V.y,V.z+.29,1.17,.32);let W=l<0||P===l,j=new ut(D).multiplyScalar(W?.86:.29);z.x+=((P+.5)%(4/f)-2/f)*.14,i(z,V,.073,ju,!1);let it=ji(0,0,.046);z.add(it),V.add(it),i(z,V,.037,j),W&&s(z,V,D,.52,.13*P),r(V.x,V.y,1.28,.55,{section:"KV cache",token:a,head:P,l:t,caption:"Head "+(P+1)+" \xB7 "+(d?"latent":"group "+(F+1))},V.z,.57)}let R=l<0?-1:u(l);for(let P=0;P<f;P++){let L=m(P),D=d?"LATENT \xB7 4":"K"+(P+1)+" / V"+(P+1);e(L,A,.24,x-.03,.53,.89,Nl),o(D,P===R?Va:za,L,A,.699,x-.08,.28),e(L,A+.23,.695,x-.16,.035,.02,P===R?Va:Fl,!0)}for(let P=0;P<h.pages.length;P++){let L=h.pageSize*E,D=T-P*(L+M)-L*.5,F=j1[P];e(_,D,-.458,y-.06,L,.077,ju),b&&(e(_,D+L*.5+.022,.824,y-.14,.035,.032,F,!0),o("P"+(P+1),F,p+.55,D,.959,.47,.282),e(p+.498,D,.81,.73,.38,.27,gr));for(let N=0;N<h.pageSize;N++){let z=P*h.pageSize+N,V=D+((h.pageSize-1)/2-N)*E,W=z<h.count,j=(z+1).toString().padStart(2,"0")+"  "+(W?Array.from(n.tokens[z]).slice(0,12).join("")+(Array.from(n.tokens[z]).length>12?"\u2026":""):"FREE");o(j,W?z===a?Va:"#bccfed":Fl,g-.72,V,.86,1.33,Math.min(.31,E*.93));for(let it=0;it<f;it++){let pt=m(it),rt=z===a&&(R<0||R===it),$=h.bits===32?1:h.bits===8?.72:.54,tt=W?.62+(rt?.26:0)+$*.076:.12;if(e(pt,V,tt-$*.5,x-.052,E*.9,$,W?gr:Nl),e(pt,V,tt+.022,x-.133,E*.767,.041,ju),!W){e(pt,V,tt+.055,x-.32,.026,.022,Fl);continue}let yt=d?c[z].latent:[...c[z].K[it],...c[z].V[it]],St=(x-.27)/(yt.length+(d?0:.53));if(yt.forEach((J,ft)=>{let O=ft-(yt.length-1)*.5,_t=pt+(O+(d?0:Math.sign(O)*.265))*St,At=Math.abs(Math.tanh(J)),Lt=new ut(d?Z1:ft<4?za:xx).multiplyScalar((rt?1:.73)*(.133+At));e(_t,V,tt+.069,St*.755,E*.535,.079,Lt,!0)}),rt){for(let J of[-1,1])e(pt,V+E*J*.417,tt+.092,x-.108,.023,.031,Va,!0);s(ji(pt-x/2+.09,V-E*.417,tt+.12),ji(pt+x/2-.09,V-E*.417,tt+.12),Va,.45,0,.44)}let Rt="Token "+(z+1)+" \xB7 "+(d?"latent":"KV "+(it+1))+" \xB7 "+h.stride+" B / token";r(pt,V,x-.026,E,{section:"KV cache",l:t,head:it*(4/f),token:z,caption:Rt+" \xB7 "+n.tokens[z]},tt-$*.5,$+.23)}}}let C=n.cfg.attention+"   "+n.cfg.precision+"   "+h.count+"/"+v+"   "+h.bytes+" B";e(_,S-.31,.733,y-.19,.44,.294,Nl),o(C,Z1,_,S-.306,.887,Math.min(4.4,y-.36),.334)}function kl(n=1024){let t=document.createElement("canvas");t.width=1024,t.height=n;let e=t.getContext("2d"),i=new qs(t);i.colorSpace=sn,i.anisotropy=4;let s=new Bn({map:i}),r=new Map,o=[],a=[],l=0;function c(){l=0,r.clear(),o=[],a=[],e.fillStyle="#081422",e.fillRect(0,0,t.width,t.height),e.textAlign="center",e.textBaseline="middle"}function h(f,u,m,x,g,p,v,b="front"){let M=JSON.stringify([f,u,p,v]),E=r.get(M)??l,w=E%4*256,S=Math.floor(E/4)*52;if(S+52>t.height)throw Error("Label atlas is full");let T=Math.min(244,44*p/v),y=T*v/p,_=w+128,A=S+26;if(E===l){r.set(M,l++),e.fillStyle=u;let R=Math.floor(y*.76);for(e.font="600 "+R+"px monospace";e.measureText(f).width>T*.95&&R>8;)e.font="600 "+--R+"px monospace";e.fillText(f,_,A,T*.96)}for(let[R,C]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let P=p*R/2,L=v*C/2;if(b==="up")o.push(m+P,x,g-L);else if(b==="summit"){let D=.515*P-.636*L,F=-.857*P-.382*L;o.push(m+D,x+.671*L,g+F)}else b==="ramp"?o.push(m-L,x+P*.5,g-P*Math.sqrt(.75)):b==="left"?o.push(m,x+L,g+P):o.push(m+P,x+L,g);a.push((_+R*T/2)/1024,1-(A-C*y/2)/t.height)}}function d(){let f=new le;return f.setAttribute("position",new ee(o,3)),f.setAttribute("uv",new ee(a,2)),i.needsUpdate=!0,new he(f,s)}return{begin:c,plaque:h,finish:d}}var xo=(...n)=>new k(...n),ws="#25345c",Ju="#101e36",$1="#a4bfe3",Ol="#46f7d4",yx="#ff5b99",Q1=["Gate","Up","SiLU \xD7 Up","Down"],Ts=["#55c8ff","#be8aff","#58f6d4","#ffad6b"];function tm(n,t,{box:e,hit:i,beam:s,packet:r},o,a,l,c){let h=n.layers[t].rows[a],d=Math.max(0,l),f=c<0?pl(h,l):c,u=[];[h.gate,h.up,h.product,h.down].forEach((p,v)=>{let b=(v-1.5)*1.71,M=Ts[v],E=v===3?d:f;e(b,.21,0,1.57,.44,6.25,ws),e(b,.38,0,1.47,.22,6.15,Ju),e(b,.052,0,1.5,.04,6.3,M,!0);for(let S of[-1,1]){let T=b+S*.713;e(T,.45,0,.09,.22,6.08,ws),e(T,.564,0,.024,.014,6.06,M,!0);for(let y=0;y<16;y++)e(T,.565,(y-7.5)*.35,.084,.02,.024,y%4?M:$1,!0)}e(b,.39,3.109,1.62,.63,.144,ws),o(Q1[v].toUpperCase(),M,b,.41,3.184,1.58,.4);let w=Math.max(1e-5,...p.map(Math.abs));p.forEach((S,T)=>{let y=v===3?b:b+(T<16?-.314:.314),_=(T%16-7.5)*.35,A=Math.abs(S)/w,R=.32+2.44*A,C=.52+R*.5,P=v===3?.88:.44,L=E===T,D=new ut(M).multiplyScalar(L?1.05:.35+.38*A);if(e(y,.53,_,P+.052,.091,.298,S<0?yx:ws,S<0),e(y,C,_,P,R,.274,Ju),e(y,C,_,P-.056,R+.016,.241,ws),e(y,.52+R,_,P+.012,.067,.294,L?"#ffffff":D,!0),e(y-P/2-.002,C,_,.011,R,.056,D,!0),e(y,C,_+.138,L?P*.74:P*.18,R,.018,D,!0),L){let F=xo(y,.565+R,_);u.push(F),e(y,C,_,P+.025,R,.228,M,!0),e(y,.62+R,_,P*.42,.092,.165,M,!0)}(L||A>.37)&&r(xo(y-P/2-.02,.51,_),xo(y-P/2-.02,.5+R,_),M,.32+.19*A,T*.614,.27),i(y,C,P+.043,R+.13,{section:"Feed-forward",l:t,head:0,token:a,key:v===3?32+T:T,caption:Q1[v]+" "+(T+1)+" \xB7 "+S.toFixed(4)},_,.31)})});let m=3.97,x=u.map((p,v)=>{let b=xo(p.x,m,p.z);return s(p,b,.029,Ts[v]),v===0||v===1?r(p,b,Ts[v],.65,0):r(b,p,Ts[v],.65,-.65),e(b.x,b.y,b.z,.155,.155,.155,Ts[v],!0),b}),g=(p,v,b,M)=>{r(p,v,b,.6,-.34,.5,M);let E=new Ks(p,p.clone().lerp(v,.5).add(xo(0,M,0)),v),w=p;for(let S=1;S<=20;S++){let T=E.getPoint(S/20);s(w,T,.028,b),w=T}};g(x[0],x[2],Ts[0],1.55),g(x[1],x[2],Ts[1],.47),g(x[2],x[3],Ts[3],1.12),h.routing.length>1&&h.routing.forEach((v,b)=>{let M=(b-1.5)*1.72,E=-3.16,w=h.expert===b,S="E"+(b+1)+" "+(v*100).toFixed(1)+"%",T=w?Ol:$1;if(e(M,2.36,E,.056,4.04,.07,ws),e(M,4.48,E,1.61,1.25,.34,Ju),e(M,4.48-.42,E+.18,1.45,.123,.06,ws),e(M-1.45*(1-v)/2,4.48-.42,E+.22,v*1.45,.12,.04,T,!0),e(M,4.48+.573,E,1.61,.044,.41,w?Ol:ws,w),o(S,T,M,4.48+.11,E+.178,1.52,.41),w){let y=xo(M,4.0200000000000005,E+.17);for(let _ of[x[0],x[1]])s(y,_,.021,Ol),r(y,_,Ol,.62)}i(M,4.48,1.6,1.24,{section:"Feed-forward",l:t,token:a,head:0,caption:"Expert "+(b+1)+(w?" \xB7 routed":"")+" \xB7 "+(v*100).toFixed(2)+"%"},E,.42)})}var yo="#25395b",nm="#101d34",Ha="#456180",vo="#57f5cf",$u="#ca9efe",em="#5edaff",vx="#ff8cba",Ga=Math.PI*2,Pi=(...n)=>new k(...n);function _x(){let n=[[],[]],t=[[],[]],e=[[],[]],i=[[],[]],s=[],r=[],o=new ae,a=new Ke,l=Pi(),c=Pi(),h=new se,d=Pi(0,0,1),f=new on;function u(w,S,T,y,_,A,R,C,P=!1,L=0){let D=Number(P);o.compose(Pi(S,T,y),L?.isQuaternion?L:a.setFromAxisAngle(d,L),Pi(_,A,R)),h.getNormalMatrix(o);let F=new ut(C),N=w.attributes,z=w.index?.array,V=n[D].length/3;for(let W=0;W<(z?.length??N.position.count);W++)t[D].push(V+(z?z[W]:W));for(let W=0;W<N.position.count;W++)l.fromBufferAttribute(N.position,W).applyMatrix4(o),P||c.fromBufferAttribute(N.normal,W).applyNormalMatrix(h),n[D].push(l.x,l.y,l.z),P||i[D].push(c.x,c.y,c.z),e[D].push(F.r,F.g,F.b)}let m=(...w)=>u(f,...w),x=(w,S,T,y,_,A,R=!1,C=0,P=Ga)=>{let L=Math.max(4,Math.ceil(84*(P-C)/Ga)),D=new na(y-_,y,L,1,C,P-C);u(D,w,S,T,1,1,1,A,R),D.dispose()},g=(w,S,T,y,_,A)=>{let R=new Qo(y*.96,y,_,64);R.rotateX(Math.PI*.5),u(R,w,S,T,1,1,1,A),R.dispose()},p=Pi(0,1,0);function v(w,S,T,y,_=!0){let A=S.clone().sub(w),R=A.length();R<1e-5||m((w.x+S.x)/2,(w.y+S.y)/2,(w.z+S.z)/2,T,R,T,y,_,a.setFromUnitVectors(p,A.normalize()))}function b(w,S,T,y=.8,_=0,A=.48,R=0){r.push([...w.toArray(),R?8:7,R||A,y,_,...new ut(T).toArray(),...S.toArray()])}function M(w,S,T,y=.31,_=0){let A=w.length-1,R=new ut(T).toArray();for(let C=0;C<A;C++){let P=w[C],L=w[C+1];v(P,L,S,T),y&&r.push([...P.toArray(),9,A,y,_-C/A,...R,...L.toArray()])}}return{box:m,beam:v,strand:M,packet:b,packets:r,dial:g,ring:x,hit:(w,S,T,y,_,A=0,R=.7)=>s.push({box:new Ae().setFromCenterAndSize(Pi(w,S,A),Pi(T,y,R)),data:_}),zones:s,finish(w,S){f.dispose(),n.forEach((T,y)=>{let _=new le;_.setAttribute("position",new ee(T,3)),_.setAttribute("color",new ee(e[y],3)),_.setIndex(t[y]),i[y].length&&_.setAttribute("normal",new ee(i[y],3)),w.add(new he(_,S[y]))})}}}function Mx(n,{box:t,dial:e,ring:i,hit:s},r){let o=n.tokens.length,a=o>6?Math.ceil(o/2):o,l=Math.min(2.01,6.96/a),c=l*.44;n.tokens.forEach((h,d)=>{let f=Math.floor(d/a),u=l*(d%a-(Math.min(a,o-f*a)-1)/2),m=.51+c+f*(l+.28),x=n.cfg.position==="RoPE"?vo:n.cfg.position==="None"?Ha:em;t(u,m*.5,-.07,.094,m,.13,yo),t(u+.03,m*.5,.008,.025,m,.022,x,!0),e(u,m,.01,c,.18,nm),i(u,m,.105,c*.96,c*.095,yo),i(u,m,.115,c*.932,.019,x,!0),i(u,m,.119,c*.825,.016,Ha,!0);for(let b=0;b<24;b++){let M=b*Ga/24,E=c*.777;t(u+E*Math.cos(M),m+E*Math.sin(M),.123,c*(b%6?.043:.128),.012,.012,b%6?Ha:em,!0,M)}if(n.cfg.position!=="Sinusoidal"){let b=n.cfg.position==="RoPE";Ki(4,d).forEach((E,w)=>{let S=b?E:0,T=b?w?$u:vo:Ha,y=c*(w?.39:.71);i(u,m,.133+w*.04,y,.016,Ha),S!==0&&i(u,m,.14+w*.04,y,.025,T,!0,0,S%Ga);let _=y*Math.cos(S),A=y*Math.sin(S);t(u+_/2,m+A/2,.157+w*.04,y,.021,.018,T,!0,S),i(u+_,m+A,.173+w*.04,.048,.047,T,!0)})}else n.offsets[d].forEach((b,M)=>{let E=M*Ga/16,w=c*(.43+.25*b);t(u+Math.cos(E)*w/2,m+Math.sin(E)*w/2,.16,w,.032,.02,b<0?vx:vo,!0,E)});e(u,m,.22,.037,.07,yo);let p=Array.from(h).slice(0,14).join("");r(d+1+" / "+p,x,u,m-c-.123,.129,l*.94,.21);let v=n.cfg.position==="RoPE"?" \xB7 "+Ki(4,d).join(" / ")+" rad":" \xB7 "+n.cfg.position;s(u,m-.07,c*2,c*2+.25,{section:"Position",l:0,token:d,head:0,caption:h+v})})}function bx(n,t,{box:e,hit:i},s,r,o){let a=t?n.layers[t-1].rows[r].output:n.input[r],{pre:l}=n.layers[t].cache[r],h=1.44/Math.max(1,...a.map(Math.abs),...l.output.map(Math.abs));e(0,1.88,-.095,6.9,3.72,.25,nm);for(let f=0;f<9;f++)e(0,1.87+.36*(f-4),.04,6.57,.01,.012,f===4?"#929aba":"#26314d",!0);for(let f=0;f<16;f++){let u=(f-7.5)*.403;f===o&&(e(u,1.87,.061,.39,3.07,.018,"#283148",!0),e(u,.29,.129,.39,.045,.03,"#ffcc80",!0));for(let[m,x]of[a[f],l.output[f]].entries()){let g=h*x,p=u+(m?.077:-.077),v=m?vo:$u;e(p,1.87+g/2,.112,.127,Math.max(.016,Math.abs(g)),.127,yo),e(p,1.87+g/2,.185,.092,Math.max(.015,Math.abs(g)),.013,new ut(v).multiplyScalar(.61),!0),e(p,1.87+g,.16,.14,.026,.135,v,!0)}i(u,1.87,.395,3.45,{section:"Normalization",l:t,token:r,head:0,key:f,caption:"Channel "+(f+1)+" \xB7 "+a[f].toFixed(3)+" \u2192 "+l.output[f].toFixed(3)})}for(let f of[-1,1])e(f*3.44,1.87,0,.12,3.88,.41,yo),e(f*3.44,1.87,.211,.034,3.84,.022,vo,!0),e(0,1.87+f*1.86,0,6.88,.117,.44,yo);let d=n.cfg.norm==="LayerNorm";d&&e(0,1.87+l.mean*h,.27,6.4,.023,.03,"#ffbd60",!0),s("IN",$u,-2.18,3.52,.17,.89,.23),s(n.cfg.norm,vo,-.75,3.52,.17,1.76,.23),s(d?"MEAN "+l.mean.toFixed(3):"RMS "+l.rms.toFixed(3),"#ffcc79",1.85,3.52,.17,2.34,.23)}function im(n,t,e,i,s){let r=[new sa({metalness:.56,roughness:.415,vertexColors:!0}),new Bn({vertexColors:!0})],o={query:-1,h:0,key:-1},a,l,c=[],h,d=0,f=0,u=0,m,x=-1,g=-1,p=-1,v=2.99;function b(){l&&(n.remove(l),t.packets(),l.traverse(y=>y.geometry?.dispose()),l=null,c=[])}function M(y){u=y,l.userData.instrument===4?(l.position.y=.62+s.getComponent(f),l.scale.set(1,Math.max(1e-4,y),1),l.visible=y>.012):l.scale.setScalar(Math.max(1e-4,y)),e.set(l.position.x,y,l.userData.instrument),t.refresh()}function E(){if(b(),![1,2,3,4,5,6,7,9,10,11,12].includes(d))return;if(d>=11&&!h.encoder){d=0,m=null,e.set(0,0,0);return}l=new ui,l.userData.instrument=d,l.userData.narrow=innerWidth/innerHeight<.76,l.rotation.y=d>=4?0:-Math.PI/2,d>=11?(l.position.set(-7.94+7*f,8.35,d===11?-11:-5.77),l.rotation.y=-Math.PI/2):d===1?l.position.set(-13,.862,0):d===4?l.position.set(-7.97+f*7,3.74,0):d===6?l.position.set(-7.9+7*f,-3.45,7.63):d===9?l.position.set(2.65,-3.75,7.45):d===10?l.position.set(-3.5+7*f,-3.75,7.45):d===5?l.position.set(-8+7*f,-3.75,7.45):l.position.set(d===2?-10.75:(d===7?-4.7:-9.6)+f*7,v,0);let y=_x();if(a??=kl(512),a.begin(),d>=11)O1(h,f,y,a.plaque,o.query,o.h,o.key,d===12);else if(d===4)X1(h,f,y,a.plaque,i);else if(d===2)Mx(h,y,a.plaque);else{let _={1:z1,3:bx,5:J1,6:q1,7:tm,9:Y1,10:K1}[d];_(h,f,y,a.plaque,h.tokens[x]?x:h.tokens.length-1,g,p)}y.finish(l,r),y.packets.length&&t.packets(y.packets,l),l.add(a.finish()),n.add(l),c=y.zones,M(u)}function w(y,_=0,A=!1){[1,2,3,4,5,6,7,9,10,11,12].includes(y)||(y=0);let R=innerWidth/innerHeight<.76,C=d!==y||f!==_||(y===4||y>=11)&&l?.userData.narrow!==R;if(!y&&!l)return;d=y,y&&(f=_),y&&C&&(u=0,E());let P=y?1:0;A||matchMedia("(prefers-reduced-motion: reduce)").matches?(m=null,M(P),y||b()):m={from:u,to:P,start:performance.now()}}function S(y){if(!m)return;let _=ge.smoothstep(y-m.start,0,l.userData.instrument===4?1100:860);M(ge.lerp(m.from,m.to,_)),_>=1&&(m=null,d||b())}function T(y){if(!d||!l||u<.25)return;l.updateMatrixWorld();let _=y.clone().applyMatrix4(l.matrixWorld.clone().invert()),A=Pi(),R=null,C=1/0;for(let P of c)if(_.intersectBox(P.box,A)){let L=A.distanceTo(_.origin);L<C&&(R=P.data,C=L)}return R}return{set:w,animate:S,pick:T,subject(){if(!d||!l)return;let y=[];for(let{geometry:_}of l.children){if(!_?.attributes.position.count)continue;_.boundingBox||_.computeBoundingBox();let{min:A,max:R}=_.boundingBox;for(let C of[A.x,R.x])for(let P of[A.y,R.y])for(let L of[A.z,R.z])y.push(Pi(C,P,L).applyQuaternion(l.quaternion).add(l.position))}return y},delay(y){m&&(m.start+=y)},source(y,_,A){y===o.query&&_===o.h&&A===o.key||(o={query:y,h:_,key:A},d>=11&&E())},edge(){d===4&&E()},channel(y=-1,_=-1,A=-1){x===y&&g===_&&p===A||(p=A,x=y,g=_,(d===1||d>=3&&d!==4&&d<11)&&E())},load(y){h=y,d&&E()}}}function sm(n,t,e){let i=n.index.setUsage(gs),s=i.array.slice(),r=i.array;return(o,a)=>{let l=0;for(let c of t){let{bounds:h,offset:d,plane:f}=c;if(!o.intersectsBox(h))continue;let{min:u,max:m}=h;for(let x=0;x<3;x++){if(f>=0&&x!==f)continue;let g=x===0?"x":x===1?"y":"z",p=d+(f<0?x*12:0),v=a[g]>m[g]?p:a[g]<u[g]?p+6:-1;if(Math.min(Math.abs(a[g]-u[g]),Math.abs(a[g]-m[g]))<.085){for(let b=0;b<12;b++)r[l++]=s[p+b];continue}if(!(v<0))for(let b=0;b<6;b++)r[l++]=s[v+b]}}e&&(l=e(o,a,r,l)),n.setDrawRange(0,l),l&&(i.clearUpdateRanges(),i.addUpdateRange(0,l),i.needsUpdate=!0)}}function rm(n,t,e,i,s){let r=n.index.setUsage(gs),o=r.array.slice();r.array=o;let a=new Ae;return(l,c,h)=>{s.value=h;let d=l.planes[5],f=d.normal,u=0;for(let m of t){if(!i(m.data))continue;if(a.copy(m.bounds),m.bank>=0){let g=e.getComponent(m.bank);a.max.y+=g,m.data?.stem||(a.min.y+=g)}if(!l.intersectsBox(a))continue;let x=m.range;if(m.options.length){let{min:g,max:p}=a,v=d.constant+f.x*(f.x>0?g.x:p.x)+f.y*(f.y>0?g.y:p.y)+f.z*(f.z>0?g.z:p.z);for(let b of m.options){if(b.limit>v*h)break;x=b.indices}}o.set(x,u),u+=x.length}n.setDrawRange(0,u),u&&(r.clearUpdateRanges(),r.addUpdateRange(0,u),r.needsUpdate=!0)}}function om(n,{V:t,box:e,led:i,base:s,arch:r,glow:o,path:a,plaque:l,seed:c,zone:h,facadeGlass:d}){let f="#ffb44a",u="#ffdb83",m="#191e34",{ranking:x}=n;s(14.04,4.45,f),r(11.98,f);let g=-2.37,p=6.14/x.length;x.forEach(({token:v,p:b},M)=>{let E=n.vocab.indexOf(v),w=(M-(x.length-1)/2)*p;n.unembedding[E].forEach((P,L)=>{let D=P*n.final.output[L],F=new ut(D>=0?"#ffbc63":"#b188e5").multiplyScalar(.028+.5*Math.tanh(Math.abs(D)*2));i(12.02,.29*(L-7.5),w,.022,.178,p*.66,F)});let{height:S,x:T,z:y}=ys(M,x,n.heightScale),_=g+S,A=b/x[0].p,R=new ut(u).multiplyScalar(.55+.45*Math.sqrt(A));h("Output",2,T,(_-2.5)/2,y,.85,_+3.24,1.06,0,n.tokens.length-1,v+" \xB7 "+(b>0&&b<5e-5?"<0.01":(b*100).toFixed(2))+"%",M);let C=new ut(f).multiplyScalar(.58);e(T,-2.645,y,.83,.43,1.075,m),i(T,-2.46,y,.89,.026,1.085,C),e(T,-2.405,y,.806,.07,.982,"#45516e"),S>1e-4&&e(T,g+S/2,y,.702,S,.89,new ut(A,M/19,0),d);for(let P of[-1,1])i(T+.425,-2.63,y+P*.36,.01,.125,.035,R),i(T+P*.35,_+.068,y,.023,.035,.884,R);e(T,_+.038,y,.79,.079,1.01,"#574857"),e(T,_+.092,y,.724,.067,.909,"#141c30"),i(T,_+.087,y,.748,.016,.967,R),l(v,"#fff0d1",T+.037,_+.249,y+.011,.98,.34,"summit"),o(T,_+.16,y,M<3?1.82:.58,f),c(T+.375,g,y,2,S,.28+.11*A,u),a(P=>t(12.025+(T-12.025)*P,-2.47+.33*Math.sin(Math.PI*P),w+(y-w)*P),8,.013+.033*A,R)})}function am(n){let t=new ue({side:En,uniforms:{selection:{value:n}},vertexShader:`
      uniform vec3 selection;
      attribute vec3 cell;
      attribute vec4 weights;
      varying vec3 tint;
      void main(){
        bool here=floor((selection.x-1.)/4.)==cell.z;
        int head=here?int(mod(selection.x-1.,4.)):0;
        float w=weights[head];
        vec3 hue=vec3(.08,.88,.74);
        if(head==1)hue=vec3(.14,.52,1.);
        if(head==2)hue=vec3(.59,.28,1.);
        if(head==3)hue=vec3(1.,.26,.51);
        tint=w>0.?hue*(.17+.96*w):vec3(.138,.018,.065);
        if(here&&selection.y==cell.x&&selection.z==cell.y)tint=mix(tint,vec3(1.,.88,.61),.66);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:"varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}"}),e;function i(r){let o=[],a=[],l=[],c=[];e=r.layers.map(d=>d.rows),e.forEach((d,f)=>{let u=1.47/d.length;d.forEach(({heads:m},x)=>m[0].weights.forEach((g,p)=>{let v=-9.6+7*f+1.84+u*(p-(d.length-1)/2),b=2.01-u*(x-(d.length-1)/2),M=o.length/3;for(let[E,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(v+E*.405*u,b+w*.405*u,3.55),a.push(x,p,f),l.push(...m.map(S=>S.weights[p]));c.push(M,M+1,M+2,M,M+2,M+3)}))});let h=new le;for(let[d,f,u]of[["position",o,3],["cell",a,3],["weights",l,4]])h.setAttribute(d,new ee(f,u));return h.setIndex(c),new he(h,t)}function s(r,o){let a=e[r],l=Math.floor((n.x-1)/4)===r?(n.x-1)%4:0,c=u=>Math.max(0,Math.min(a.length-1,Math.floor((.5+u/1.47)*a.length))),h=c(o.x-(-9.6+7*r+1.84)),d=c(2.01-o.y),f=a[d].heads[l].weights[h];return{section:"Attention",l:r,head:l,token:d,key:h,caption:"Q"+(d+1)+" \u2192 K"+(h+1)+" \xB7 "+(f?(f*100).toFixed(2)+"%":"Masked")}}return{build:i,cellAt:s}}var Bl=[.0025,.005,.0075,.01,.015,.02,.03,.04,.06,.08],Sx=Bl.map(n=>n*n);function cm(n,t,e,i,s){if(e-t<2)return[];let r=new Uint8Array(e-t),o=n[t].clone(),a=o.clone(),l=0;function c(f,u,m){a.subVectors(n[f],u);let x=m>0?Math.max(0,Math.min(1,a.dot(o)/m)):0;return a.addScaledVector(o,-x)}function h(f,u,m){if(u-f<=1)return;let x=n[f],g=o.subVectors(n[u],x).lengthSq(),p=-1,v;for(let M=f+1;M<u;M++){let E=c(M,x,g).lengthSq();E>p&&(p=E,v=M)}let b=0;for(;b<m&&p>Sx[b];)b++;r[v-t]=b,l|=1<<b,h(f,v,b),h(v,u,b)}h(t,e,Bl.length);let d=[];for(let f=0;f<Bl.length;f++){if(!(l&1<<f))continue;let u=Bl[f],m=[],x=t;for(let g=t+1;g<=e;g++){if(g<e&&r[g-t]<=f)continue;let p=i+2*x,v=i+2*g;if(m.push(p,p+1,v,v,p+1,v+1),g>x+1){let b=n[x],M=o.subVectors(n[g],b).lengthSq();for(let E=x+1;E<g;E++)r[E-t]===f&&s(E,c(E,b,M),u)}x=g}d.push({limit:u,indices:new Uint32Array(m)})}return d}function lm(n,t,e,i){let s={value:0},r=new ue({defines:i?{CURVE_DETAIL:1}:{},side:En,uniforms:{rowScope:e,tolerance:s,selection:{value:n},rise:{value:t}},vertexShader:`
      uniform vec3 selection,rise;uniform float rowScope;
      attribute vec3 hue, axis;
      attribute vec4 edge;
      #ifdef CURVE_DETAIL
        attribute vec4 chord;
        uniform float tolerance;
      #endif
      varying vec3 tint;
      varying float span;
      void main(){
        float side=sign(edge.x);
        float lateral=abs(edge.x);
        tint=hue;
        span=side;
        if(rowScope>=0. && edge.y>0. && edge.z!=rowScope &&
          !(selection.x==edge.y && selection.y==edge.z)){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        vec3 pos=position;
        if(edge.y!=0.){
          int bank=int(floor((abs(edge.y)-1.)/4.));
          pos.y+=rise[bank]*(edge.y<0.?edge.w:1.);
        }
        if(selection.x>0. && edge.y!=0.) {
          bool sameBank=floor((abs(edge.y)-1.)/4.)==floor((selection.x-1.)/4.);
          if(sameBank && (abs(edge.y)!=selection.x || (edge.y>0. && selection.y>=0. && selection.y!=edge.z))) {
            gl_Position=vec4(2.,2.,2.,1.);
            return;
          }
          if(edge.y==selection.x){
            bool chosen=selection.z<0.||selection.z==edge.w;
            lateral*=chosen?1.8:.75;
            tint*=chosen?1.85:.46;
          }
        }
        vec4 p=modelViewMatrix*vec4(pos,1.);
        #ifdef CURVE_DETAIL
          // Move onto the shorter chord before the index buffer drops
          // this sample. Endpoints of every culling span never shift.
          if(chord.w>0.)p.xyz-=mat3(modelViewMatrix)*chord.xyz*
             smoothstep(.77*chord.w,chord.w,-p.z*tolerance);
        #endif
        vec3 normal=cross(mat3(modelViewMatrix)*axis,p.xyz);
        p.xyz+=normal*inversesqrt(max(1.e-9,dot(normal,normal)))*side*max(.5*lateral,-p.z*.00056);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 tint;
      varying float span;
      void main(){
        float core=1.-abs(span);
        gl_FragColor=vec4(tint*(.55+.86*core)+.128*core*core*length(tint),1.);
      }`}),o=[],a=[],l=[],c=[],h=[],d=[],f=[];function u(S){if(!S)return!0;let{l:T,head:y,token:_,stem:A}=S,R=Math.floor((n.x-1)/4)===T;if(R&&n.x!==T*4+y+1)return!1;if(A)return!0;let C=R&&n.y>=0?n.y:e.value;return C<0||_===C}let m=[],x=[],g=new k;function p(S,T,y,_,A=null,R=null){let C=Array.from({length:T+1},(V,W)=>S(W/T));if(R){let V=new Ae().setFromPoints(C).expandByScalar(1.4);a.push({points:C,width:y,bounds:V,bridge:R})}let P=new ut(_),L=l.length/3,D=(V,W,j)=>{let it=(L+2*V)*4;for(let pt of[it,it+4])x[pt]=W.x,x[pt+1]=W.y,x[pt+2]=W.z,x[pt+3]=j};if(i)for(let V=0;V<C.length;V++)x.push(0,0,0,0,0,0,0,0);let F=T>=64?12:T>=20?10:T,N=f.length;for(let V=0;V<T;V+=F){let W=Math.min(T,V+F);m.push({options:i?cm(C,V,W,L,D):[],bounds:new Ae().setFromPoints(C.slice(V,W+1)).expandByScalar(.18),bank:A?.l??-1,data:A,offset:N+V*6,count:(W-V)*6})}let z=A?A.l*4+A.head+1:0;A&&!A.stem&&o.push({data:A,points:C,width:y,id:z});for(let V=0;V<=T;V++){let W=l.length/3,j=C[V];g.subVectors(C[Math.min(V+1,T)],C[Math.max(0,V-1)]).normalize();for(let it of[-1,1])l.push(j.x,j.y,j.z),c.push(g.x,g.y,g.z),d.push(y*it,A?.stem?-z:z,A?.token??-1,A?.stem?V/T:A?.key??-1),h.push(P.r,P.g,P.b);V&&f.push(W-2,W-1,W,W,W-1,W+1)}}function v(S){let T=new le;for(let[y,_,A]of[["position",l,3],["axis",c,3],["hue",h,3],["edge",d,4]])T.setAttribute(y,new ee(_,A));if(T.setIndex(f),S){for(let y of m)y.range=T.index.array.subarray(y.offset,y.offset+y.count);T.setAttribute("chord",new ee(x,4)),S.push(rm(T,m,t,u,s))}return m=[],x=[],T.computeBoundingSphere(),T.boundingSphere.radius+=4,l=[],c=[],h=[],d=[],f=[],new he(T,r)}let b=new k,M=new k;function E(S,T,y,_,A){let R=null;for(let{points:C,width:P,id:L,data:D}of o)if(!(D.l!==A||!u(D)))for(let F=1;F<C.length;F++){let N=S.distanceSqToSegment(C[F-1],C[F],b),z=M.subVectors(b,S.origin).dot(S.direction);z>T&&z<y&&z<_&&N<(P*.55+z*3.2/innerHeight)**2&&(R={...D,d:z},_=z)}return R}function w(S,T,y,_){let A=null,R=1/0,C=null;for(let{points:P,bounds:L,width:D,bridge:F}of a)if(S.intersectsBox(L)){if(F.peak){let N=.025281-S.distanceSqToPoint(F.peak);if(N>=0){let z=M.subVectors(F.peak,S.origin).dot(S.direction)-Math.sqrt(N);z>=T&&z<y&&z<_&&(C=F,_=z)}}if(!C)for(let N=1;N<P.length;N++){let z=S.distanceSqToSegment(P[N-1],P[N],b),V=M.subVectors(b,S.origin).dot(S.direction);if(V<T||V>y||V>_+.05)continue;let W=D*.5+V*2.1/innerHeight;if(z>W*W)continue;let j=z/(V*V);j>=R||(A=F.segments?F.segments[N]:F,R=j)}}return C??A}return{crossHit:w,visible:u,begin(){o=[],a=[]},path:p,finish:v,intersect:E,line(S,T,y,_){p(A=>A===0?S:T,1,y,_)}}}var _o="#223958",Mo="#294966",xr="#0a172c",Mn="#46f7dd",hm="#8ccaff",bn="#ffc066",Cn=(n,t)=>new ut(n).multiplyScalar(t),Qu=(n,t)=>Cn(t,.12+.78*Math.abs(Math.tanh(n))),zl=n=>n.indexOf(Math.max(...n));function um(n,{V:t,frames:e,orb:i,glass:s,box:r,led:o,glow:a,line:l,path:c,plaque:h,zone:d,seed:f,register:u,colors:m}){let{encoder:x}=n,g=x.tokens.length,p=S=>-11+(S-(g-1)/2)*Math.min(.86,5/g),v=Math.min(.713,4.05/g),b=n.tokens.length-1,M=(S,T,y,_)=>l(t(...S),t(...T),y,_);function E(S,T,y){r(S,.58,-11,T,.51,6.85,xr),r(S,.91,-11,T-.24,.175,6.656,_o),r(S,.254,-11,T-.48,.168,6.285,Mo);for(let _ of[-1,1]){let A=-11+3.44*_;o(S,.423,A,T-.054,.044,.048,Cn(y,.54)),o(S,.844,A-.107*_,T-.26,.028,.048,y);for(let R of[-1,1]){let C=S+T*.351*R,P=-11+2.663*_;r(C,-2.04,P,T*.19,4.5,.963,xr),r(C,-.352,P,T*.233,.854,1.3,_o),r(C,-4.089,P,T*.25,.634,1.4,Mo),o(C,-.716,P,T*.241,.052,1.32,Cn(y,.4)),o(C,-3.899,P,T*.253,.062,1.41,Cn(y,.4));for(let L of[-1,1])o(C+L*T*.062,-2.372,P+_*.49,.033,2.28,.025,Cn(y,.26))}for(let R=0;R<4;R++)o(S+(R-1.5)*T*.2,1.009,A-_*.35,T*.165,.019,.063,Cn(y,.42))}}function w(S,T){e.add(S,T,3.602,-11,.891),r(S,3.602,-11,.032,4.96,5.9,T,s);for(let y of[-1,1])a(S,5.93,-11+y*2.78,1.63,T)}E(-12.847,3.64,Mn),E(11.31,2.405,bn),w(-10.696,Mn),w(10.18,bn);for(let S=0;S<g;S++){let T=p(S),y=x.tokens[S],_=x.input[S],A=Array.from(y).slice(0,14).join("");r(-12.845,2.383,T,2.89,1.294,v,xr),o(-12.845,3.046,T,2.84,.042,.88*v,Mn),r(-12.845,3.093,T,2.653,.038,.948*v,Mo),h(A,Mn,-12.845,3.124,T,2.55,.876*v,"up");let R=x.context[S];for(let C=0;C<16;C++){let P=C%4,L=Math.floor(C/4),D=(P-1.5)*v*.22;o(-14.299,2.746-L*.241,T+D,.051,.186,.166*v,Qu(_[C],_[C]<0?m[3]:Mn)),o(10.75+L*.365,6.982,T+D,.297,.059,.176*v,Qu(R[C],R[C]<0?m[3]:bn))}r(-12.842,1.467,T,2.904,.27,v,_o),o(-12.84,1.63,T,2.822,.035,.65*v,Cn(Mn,.62)),r(11.3,3.976,T,1.746,5.898,v,_o),r(11.3,6.907,T,1.74,.087,v,xr);for(let C of[-1,1])o(11.3+C*.886,5.388,T,.061,2.651,.193*v,bn),o(11.3+C*.908,6.894,T,.089,.11,v,bn);for(let C=0;C<5;C++)o(11.3,4.183+.559*C,T,1.776,.061,v,Cn(bn,.52));a(11.3,7.022,T,1.091,bn),o(10.411,2.864,T,.052,3.143,.193*v,bn),o(11.3,1.734,T,1.78,.058,v*1.018,bn),o(-1.079,3.068,T,23,.036,.043,Mn);for(let C=0;C<9;C++)f(0,3.098,T,-4,0,.119+.006*C,C%2?Mn:hm);d("Encoder",0,-12.845,2.437,T,2.92,1.437,v,0,b,"Source "+(S+1)+" \xB7 "+y,-1,{query:S,key:zl(x.layers[0].rows[S].heads[0].weights)}),d("Cross-attention",0,11.3,4.024,T,1.778,6.042,v,0,b,"Memory "+(S+1)+" \xB7 "+y,-1,{query:b,key:S})}h("SOURCE",Mn,-12.844,.631,-7.56,2.92,.348),h("MEMORY",bn,11.31,.631,-7.56,2.116,.339);for(let S of[-1,1])for(let T=0;T<3;T++){let y=3.266+T*.126,_=T===1?"#d1fff4":Mn;c(A=>t(-10.2+21*A,y+.11*Math.sin(12*Math.PI*A),-11+S*(2.67+.81*Math.sin(6*Math.PI*A)**2)),144,T===1?.052:.031,_);for(let A=0;A<11;A++)f(0,y,S,-3,0,.123+T*.011,_)}x.layers.forEach(({rows:S},T)=>{let y=-9.6+7*T;E(y+2.91,6.7,Mn),w(y,Mn),w(y+3.25,hm),h("ENCODER 0"+(T+1),Mn,y+2.91,.63,-7.56,3.8,.358);let _=S.at(-1);d("Encoder",T,y+4.92,3.25,-11,3.14,4.81,6.32,0,b,"Encoder "+(T+1)+" \xB7 MLP",-1,{query:g-1,key:zl(_.heads[0].weights)}),r(y+1.58,2.495,-11,2.666,.639,5.92,xr),r(y+1.58,2.164,-11,2.79,.136,6.026,_o),o(y+1.58,2.064,-11,2.74,.052,5.92,Mn);for(let R=0;R<4;R++){let C=y+.626+R*.645,P=m[R];r(C,2.935,-11,.61,.267,6,Mo),o(C,3.074,-11,.526,.044,5.94,Cn(P,.48));for(let D=0;D<g;D++){let F=p(D);o(C,3.156,F,.286,.118,v*.485,P),o(C,3.201,F,.126,.103,v*.314,"#ceffff")}for(let D=0;D<4;D++)o(C,2.739-D*.136,-8.015,.542,.087,.053,Qu(_.heads[R].value[D],P));for(let D of g===1?[0]:[0,g-1])S[D].heads[R].weights.forEach((N,z)=>{let V=p(z),W=p(D),j=.38+Math.sqrt(N)*.7,it=Cn(P,j),pt=u1(C,V,W);u("encoder",T,R,D,z,N,P,pt),c(pt,20,.019+.115*N,it),f(C,3.226,V,-1,W,.42+.35*N,it)});a(C,3.55,-11,3.42,P);let L=R%2?g-1:0;d("Encoder",T,C,4.411,-11,.639,4.41,6.14,R,b,"Encoder "+(T+1)+" \xB7 H"+(R+1),-1,{query:L,key:zl(S[L].heads[R].weights)})}for(let R=0;R<32;R++){let C=y+3.765+R%4*.65,P=-13.463+Math.floor(R/4)*.701,L=_.product[R],D=.86+2.38*Math.abs(Math.tanh(L*1.62)),F=L<0?m[3]:Mn;r(C,1.225,P,.589,.433,.61,Mo),r(C,1.43+D*.5,P,.516,D,.535,_o),r(C,1.43+D,P,.557,.156,.595,xr),o(C,1.544+D,P,.48,.078,.519,F),o(C-.262,1.398+D*.5,P,.026,D,.153,Cn(F,.59)),o(C,1.503,P,.549,.076,.564,Cn(F,.58)),f(C-.285,1.514,P,2,D,.437+.067*(R%6),F)}n.layers[T].rows.at(-1).cross.heads.forEach(({weights:R},C)=>{let P=y+.52+C*.77,L=m[C];r(P,2.731,-7.1,.668,2.51,.62,xr),r(P,2.92,-7.1,.611,1.684,.67,Mo),o(P,3,-6.749,.316,1.58,.05,L),o(P,4.011,-7.1,.639,.064,.599,bn),f(11.29,4.069,-7.1,-2,P,.229+.018*C,bn);let D=zl(R),F=N=>"Cross "+(T+1)+" \xB7 H"+(C+1)+" \u2192 K"+(N+1);d("Cross-attention",T,P,2.77,-7.1,.69,2.63,.67,C,b,F(D),-1,{query:b,key:D}),R.forEach((N,z)=>{let V=(z-(g-1)/2)*.61/g;f(P,4.09,-7.1,5,N,.28+.47*N,L,0,V);let W=d1(P,V,N);u("cross",T,C,b,z,N,L,W);let j=z===D?W(15/24):null;j&&(i(j.x,j.y,j.z,.159,Cn(L,1.64)),a(j.x,j.y,j.z,1.64,L)),c(W,24,.021+.094*N,Cn(L,.48+.69*Math.sqrt(N)),null,{section:"Cross-attention",peak:j,l:T,head:C,token:b,caption:F(z)+" \xB7 "+(N*100).toFixed(2)+"%",key:{query:b,key:z}})})}),h("CROSS",bn,y+1.638,1.78,-6.706,2.582,.337)}),M([11.3,4.069,-7.93],[11.3,4.069,-7.1],.086,bn),M([11.3,4.069,-7.1],[-9.15,4.069,-7.1],.067,bn)}function dm(n,t){let e=new Float32Array(ar*f1*or),i=new Zo(e,ar).setUsage(eu),s=new le;for(let[o,a,l]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])s.setAttribute(o,new jo(i,a,l));let r=new jn(s,t);return r.frustumCulled=!1,r.visible=!1,n.add(r),(o,a)=>{let l=o?.step.transfer?a.write(o,e):o?x1(o,a.pipes,e):0;r.visible=l>0,l&&(s.setDrawRange(0,l),i.clearUpdateRanges(),i.addUpdateRange(0,l*ar),i.needsUpdate=!0)}}function fm(n,t){let e=new Set,i=new Set,s=new Set;for(let r of t){for(let o of r.textures)s.add(o);s.add(r.depthTexture)}for(let r of n)r.traverse(o=>{if(o.isInstancedMesh&&e.add(o),o.geometry&&e.add(o.geometry),!o.material)return;let a=Array.isArray(o.material)?o.material:[o.material];for(let l of a)if(!e.has(l)){e.add(l);for(let c of Object.values(l))c?.isTexture&&i.add(c);for(let c of Object.values(l.uniforms??{}))c.value?.isTexture&&i.add(c.value)}});for(let r of e)r.dispose();for(let r of i)s.has(r)||r.dispose();for(let r of t)r.dispose()}function wx(n,t,e){return e.position.copy(n.position),e.position.y=t*2-n.position.y,e.quaternion.copy(n.quaternion),e.quaternion.x*=-1,e.quaternion.z*=-1,e.projectionMatrix.copy(n.projectionMatrix),e.projectionMatrix.elements[9]*=-1,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld(),e}function pm(n,t){let e=new en(1,1),i=new tn,s={horizon:{value:n.background},groundY:{value:t.position.y}},r=new ae,o=new k,a=new Ft;Object.assign(s,{reflected:{value:null},mirrorView:{value:r},mirrorEye:{value:o},mirrorPixel:{value:a},strength:{value:0}});let l=!1;function c(){l=!1,s.reflected.value=null}function h(d,f,u,m,x,g,p,v){let b=t.position.y;s.strength.value=0;let M=g*ge.smoothstep(f.position.y-b,.12,1.5);if(!(M<=1e-4)){if(!p){wx(f,b,i),e.setSize(Math.ceil(m/5),Math.ceil(x/8)),u(e.height,!0,i),t.visible=!1;try{d.setRenderTarget(e),d.render(n,i)}finally{t.visible=!0}v&&d.getContext().flush(),l=!0,r.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o.copy(f.position),a.set(1/m,1/x),s.reflected.value=e.texture}l&&(s.strength.value=M)}}return{uniforms:s,reset:c,render:h,target:e}}var mm=`
void main(){
 vec3 amount=vec3(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec3 c=texture2D(source,v+vec2(float(i),float(j))*pixel*2.).rgb;
  amount+=c*smoothstep(.155,.86,max(max(c.r,c.g),c.b));
 }
 gl_FragColor=vec4(amount/9.,1.);
}`,gm=`
uniform sampler2D atmosphere;
// Opposed samples cancel on a shallow slope. Fade out blockers
// beyond the local radius to avoid dark outlines against empty space.
float contact(vec2 stepUV,float z,float width){
 vec2 samples=vec2(linearDepth(texture2D(depthMap,v+stepUV).r),
                   linearDepth(texture2D(depthMap,v-stepUV).r));
 vec2 reach=vec2(z)-samples;
 // Convert a displacement on the screen to a radius in scene units.
 vec2 falloff=1.-smoothstep(.42,1.65,abs(reach));
 vec2 influence=reach*inversesqrt(reach*reach+width*width);
 return max(0.,dot(influence,falloff)*.5-.04);
}
void main(){
 float depth=texture2D(depthMap,v).r;
 float z=linearDepth(depth);
 vec3 ray=worldRay*z;
 vec3 p=ray+eye[3].xyz;
 float blur=smoothstep(.23,1.29,abs(z-focus)/focus)*(1.-smoothstep(54.,73.,z));
 vec2 r=pixel*(.584+blur*(1.3+reading.y*1.6));
 vec3 center=texture2D(source,v).rgb;
 vec3 a=texture2D(source,v+r).rgb;
 vec3 b=texture2D(source,v-r).rgb;
 vec3 c=texture2D(source,v+vec2(r.x,-r.y)).rgb;
 vec3 d=texture2D(source,v+vec2(-r.x,r.y)).rgb;
 vec3 average=(a+b+c+d)*.25;
 vec3 difference=abs(average-center);
 float alias=smoothstep(.025,.32,max(difference.x,max(difference.y,difference.z)));
 vec3 rgb=mix(center,average,min(.94,.398+.27*alias+.53*blur));
 // Use the true pixel footprint of this camera, including its view offset.
 float footprint=max(.00001,abs(projectInv[1][1])*2.*z*pixel.y);
 float occ=0.;
 if(depth<.99999 && z<70.) {
   float distance=clamp(.25/footprint,2.5,16.);
   vec2 s=pixel*distance;
   float width=distance*footprint;
   occ+=contact(s*vec2(.84,.54),z,width);
   occ+=contact(s*vec2(-.54,.84),z,width);
   occ+=contact(s*vec2(.33,-.059),z,width*.335);
   occ+=contact(s*vec2(.059,.33),z,width*.335);
 }
 float peak=max(rgb.r,max(rgb.g,rgb.b));
 rgb*=1.-min(.64,occ*.35)*(1.-smoothstep(.16,.73,peak));
 vec3 haze=texture2D(atmosphere,v).rgb;
 rgb+=haze*haze;
 rgb*=spot(p);
 rgb*=1.08-.65*dot(v-.5,v-.5);
 gl_FragColor=vec4(pow(max(rgb,vec3(0.)),vec3(.512)),1.);
}`,xm=`
uniform float twin,groundY,strength;
uniform vec2 mirrorPixel;
uniform vec3 mirrorEye,horizon;
uniform mat4 mirrorView;
uniform sampler2D reflected;
// Integrate an ellipsoidal light volume along the ray up to the
// nearest surface. Two smooth boundaries approximate the Gaussian CDF.
float column(vec3 ray,vec3 center,vec3 scale) {
 vec3 delta=(center-eye[3].xyz)*scale;
 vec3 axis=ray*scale;
 float dist=max(.001,length(axis));
 axis/=dist;
 float along=dot(delta,axis);
 vec3 perp=delta-axis*along;
 float coverage=smoothstep(-1.45,1.45,dist-along)*smoothstep(-1.45,1.45,along);
 return exp(-dot(perp,perp))*coverage;
}

void main(){
 float z=linearDepth(texture2D(depthMap,v).r);
 vec3 ray=worldRay*z;
 vec3 rgb=vec3(0.);
 vec3 haze=texture2D(bloom,v).rgb*.28;
 for(int i=0;i<8;i++){
  float angle=.785398*float(i);
  vec2 offset=vec2(cos(angle),sin(angle))*pixel;
  haze+=texture2D(bloom,v+offset*6.).rgb*.0625;
  haze+=texture2D(bloom,v+offset*15.).rgb*.0275;
 }
 rgb+=haze*.66;
 // Haze stays in world space as the view moves.
 float fog=1.-exp(-min(z,65.)*.013);
 rgb+=vec3(.002,.006,.026)*fog*(.1+.9*pow(1.-abs(v.y-.52),6.));
 for(int i=0;i<3;i++){
   float x=float(i)*7.-8.;
   rgb+=vec3(.003,.023,.039)*column(ray,vec3(x,2.,0.),vec3(.37,.18,.24));
   rgb+=vec3(.024,.006,.034)*column(ray,vec3(x+3.65,1.,0.),vec3(.46,.24,.32));
   if(twin>0.)rgb+=vec3(.002,.025,.021)*column(ray,vec3(x,4.,-11.),vec3(.4,.27,.24));
 }
 rgb+=vec3(.002,.043,.043)*column(ray,vec3(-12.5,.6,0.),vec3(.36,.31,.25));
 rgb+=vec3(.046,.016,.003)*column(ray,vec3(13.6,2.,0.),vec3(.41,.2,.33));

   vec3 pos=eye[3].xyz+worldRay*z;
   if(strength>0. && abs(pos.y-groundY)<.049){
      vec2 p=pos.xz;
      vec3 ray=normalize(worldRay);
      float fade=1.-smoothstep(25.,64.,length(pos-eye[3].xyz));
      vec4 clip=mirrorView*vec4(pos,1.);
      vec2 uv=.5+.5*clip.xy/max(.01,clip.w);
      float border=max(abs(uv.x-.5),abs(uv.y-.5));
      float ground=length(max(vec2(0.),abs(p)-vec2(15.1,3.89)));
      if(twin>.0)ground=min(ground,length(max(vec2(0.),abs(p+vec2(0.,11.))-vec2(14.27,3.4))));
      if(border<.5 && clip.w>0. && ground<9.4) {
        float similarity=1.-smoothstep(.018,.16,length(ray-normalize(pos-mirrorEye)));
        float spread=1.-exp(-.55*ground);
        vec2 blur=vec2(3.62+spread*5.87,5.74+spread*10.9)*mirrorPixel;
        vec3 reflection=texture2D(reflected,uv).rgb*.2;
        for(int i=0;i<8;i++){
          float angle=.785398*float(i);
          reflection+=texture2D(reflected,uv+vec2(sin(angle),cos(angle))*blur).rgb*.1;
        }
        float fresnel=pow(1.-min(1.,abs(ray.y)),3.);
        float amount=strength*(.146+.31*fresnel)*(1.-smoothstep(1.7,9.4,ground));
        rgb+=fade*max(vec3(0.),reflection-horizon)*amount*similarity*(1.-smoothstep(.452,.5,border));
      }
   }
 gl_FragColor=vec4(sqrt(max(rgb,vec3(0.))),1.);
}`;function td(n,t){return t?4.027+1.249*ge.smoothstep(n,-12.5,-8)+2.33*ge.smoothstep(n,7.5,9.15):.076+1.058*(1-ge.smoothstep(n,-10.93,-9.57))}var Wa=new k;function ni(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Wa.copy(t),Wa[i]=0,Wa.normalize();let c=.5*o/(o+a),h=1-Wa.angleTo(n)/l;return Math.sign(Wa[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Vl=class n extends on{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,h=new k(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,m=d.length/6,x=new k,g=.5/o;for(let p=0,v=0;p<d.length;p+=3,v+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),u[v+0]=ni(x,c,"z","y",r,i),u[v+1]=1-ni(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),u[v+0]=1-ni(x,c,"z","y",r,i),u[v+1]=1-ni(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),u[v+0]=1-ni(x,c,"x","z",r,t),u[v+1]=ni(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),u[v+0]=1-ni(x,c,"x","z",r,t),u[v+1]=1-ni(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),u[v+0]=1-ni(x,c,"x","y",r,t),u[v+1]=1-ni(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),u[v+0]=ni(x,c,"x","y",r,t),u[v+1]=1-ni(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function ym(n,t){let e=new Vl(1.66,.46,.58,1,.045),i=new la;i.index=e.index;for(let w of["position","normal","uv"])i.setAttribute(w,e.getAttribute(w));let s=["lane","first","second","third","fourth"].map(w=>{let S=new Ws(new Float32Array(64),4);return S.setUsage(gs),i.setAttribute(w,S),S}),r=document.createElement("canvas");r.width=512,r.height=2048;let o=r.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(r.width*r.height),l=new Zr(a,512,2048,io);l.minFilter=wi,l.magFilter=On,l.generateMipmaps=!0,l.anisotropy=4;let c=new ue({uniforms:{...t,words:{value:l},height:{value:0},launch:{value:new Fe},fade:{value:1},burst:{value:1},follow:{value:0},ghost:{value:1}},depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
    uniform float sweep,plane,height;
    uniform vec4 launch;
    attribute vec4 lane,first,second,third,fourth;
    varying vec4 a,b,c,d;
    varying vec3 side,dims,coord;
    varying float eyeDepth,tag,last;
    void main(){
      vec3 origin=vec3(sweep,height,lane.x+plane);
      if(launch.w>0.)origin=launch.xyz;
      vec4 center=modelViewMatrix*vec4(origin,1.);
      eyeDepth=-center.z;
      dims=vec3(1.66,.46,lane.y);
      side=normal;coord=position;
      coord.z+=sign(position.z)*(lane.y-.58)*.5;
      tag=lane.z;last=lane.w;
      a=first;b=second;c=third;d=fourth;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(origin+coord,1.);
    }`,fragmentShader:`
   uniform sampler2D depthMap,words;
   uniform vec2 resolution;
   uniform float fade,burst,ghost,follow;
   varying vec4 a,b,c,d;
   varying vec3 side,dims,coord;
   varying float eyeDepth,tag,last;
   void main(){
     bool top=abs(side.y)>.707;
     bool endCap=abs(side.x)>.707;
     vec2 size=top?dims.xz:(endCap?dims.zy:dims.xy);
     vec2 pos=top?coord.xz:(endCap?vec2(-sign(side.x)*coord.z,coord.y):vec2(sign(side.z)*coord.x,coord.y));
     vec2 dist=size*.5-abs(pos);
     float edge=min(dist.x,dist.y);
     float px=clamp(fwidth(edge),.001,.061);
     float rim=1.-smoothstep(.006,.028+px,abs(edge-.046));
     float inset=1.-smoothstep(.001,.008+px,abs(edge-.083));
     vec3 frame=mix(vec3(.16,.89,1.),vec3(1.,.70,.19),last);
     vec3 n=normalize(mat3(viewMatrix)*side);
     float shine=pow(max(0.,dot(n,normalize(vec3(-.36,.53,.88)))),24.);
     vec3 paint=vec3(.022,.057,.118)+frame*.042;
     if(top){
       float texels=min(448./size.x,124./size.y);
       float ink=texture2D(words,vec2(.5+pos.x*texels/512.,(128.*(tag+.5)+pos.y*texels)/2048.)).r;
       paint+=ink*vec3(.91,1.,1.)+frame*.037;
       paint+=frame*.42*(1.-smoothstep(.004,.012+px,abs(dist.y-.095)))*smoothstep(.50,.68,abs(pos.x));
     }else{
       vec2 grid=(pos/(size-vec2(.117,.128))+.5)*4.;
       vec2 valid=clamp(grid,0.,3.999);
       int j=int(floor(valid.x));
       vec4 row=valid.y>=3.?a:(valid.y>=2.?b:(valid.y>=1.?c:d));
       float s=row[j];
       vec2 r=abs(valid-floor(valid)-.5);
       float f=length(max(r-.273,0.));
       float cell=1.-smoothstep(.025,.145,f);
       vec3 signedColor=s<0.?vec3(1.,.25,.54):vec3(.12,1.,.82);
       paint+=signedColor*(.23+.69*abs(tanh(s)))*cell;
       paint+=signedColor*(.031+.23*burst)*exp(-f*7.);
     }
     vec3 trim=vec3(.062,.132,.19)+frame*.08+shine*.3+.12*abs(n.z);
     paint=mix(trim,paint,smoothstep(.034,.066,edge));
     paint*=1.-.55*inset;
     paint+=frame*(.047*burst+rim*(.67+.22*burst));
     paint+=vec3(.46,.61,.8)*(.12+.55*rim)*shine;
     float depth=texture2D(depthMap,gl_FragCoord.xy/resolution).r;
     float front=step(gl_FragCoord.z,depth+.000009);
     // Preserve the word while it passes a gate under the tracking camera.
     // Keep the side cells transparent enough to see the physical crossing.
     float plate=top?follow:0.;
     float behind=mix(.255+.235*rim,.84+.083*rim,plate);
     float alpha=mix(behind*ghost,.965,front)*smoothstep(.38,1.88,eyeDepth)*fade;
     gl_FragColor=vec4(paint,alpha);
   }`}),h=new he(i,c);h.frustumCulled=!1,h.visible=!1,h.renderOrder=2,n.add(h);let d,f,u,m=new Ae,x=new k,g=new k,p=new k;function v(w){let S=w.source?Math.min(.86,5/w.tokens.length):Math.min(.94,6/w.tokens.length),T=Math.min(.641,.825*S);return{pitch:S,width:T}}function b(w){if(!h.visible||c.uniforms.fade.value<.2||u.guided)return;if(u.sample)return m.setFromCenterAndSize(u.pose,p.set(1.66,.46,.641)),w.intersectBox(m,x)?{receipt:!0,caption:u.step.tokens[0]+" \xB7 Inspect sample"}:void 0;let{step:S,x:T}=u,{pitch:y,width:_}=v(S),A=td(T,S.source),R=(S.source?-11:0)-y*.5*(S.tokens.length-1),C=1/0,P;p.set(1.66,.46,_);for(let L=S.focus;L<S.focus+S.values.length;L++){if(L<S.skip||(g.set(T,A,R+y*L),m.setFromCenterAndSize(g,p),!w.intersectBox(m,x)))continue;let D=w.origin.distanceTo(x);D>=C||w.origin.distanceTo(g)<.45||(C=D,P={packet:u,token:L,caption:S.tokens[L]+" \xB7 "+S.label})}return P}function M(w){o.fillStyle="black",o.fillRect(0,0,512,2048),o.textAlign="center",o.textBaseline="middle",o.fillStyle="white";for(let[T,y]of w.entries()){let _=Array.from(y).slice(0,14).join(""),A=v(d).width,R=Math.min(448/1.66,124/A),C=Math.floor(.61*A*R);do o.font="600 "+C--+"px monospace";while(o.measureText(_).width>1.442*R&&C>10);o.fillText(_,256,128*T+64)}let S=o.getImageData(0,0,r.width,r.height).data;for(let T=0;T<a.length;T++)a[T]=S[T*4];l.needsUpdate=!0,f=w}function E(w){u=w;let S=w?.step;if(h.visible=!!S?.values.length,!h.visible)return;if(S!==d){d=S,S.tokens!==f&&M(S.tokens);let y=f.length,{pitch:_,width:A}=v(S),R=0;S.values.forEach((C,P)=>{let L=S.focus+P;if(!(L<S.skip)){s[0].setXYZW(R,_*(L-.5*(y-1)),A,L,+(L===y-1));for(let D=0;D<4;D++)s[D+1].setXYZW(R,...C.slice(4*D,4*D+4));R++}}),i.instanceCount=R;for(let C of s)C.needsUpdate=!0}let T=c.uniforms;w.sample||(T.height.value=td(w.x,w.step.source)),w.sample?T.launch.value.set(w.pose.x,w.pose.y,w.pose.z,1):T.launch.value.setScalar(0),T.fade.value=w.sample?w.fade:1-ge.smoothstep(w.x,12.38,13.42),T.burst.value=1-w.phase,T.ghost.value=w.guided?0:1,T.follow.value=w.follow?1:0}return{carry:E,pick:b}}function vm(n,t,e,i,s,r,o,a,l){let c=new en(1,1,{depthTexture:new Ys(1,1,Ti)}),h=new en(1,1,{depthBuffer:!1}),d=new en(1,1,{depthBuffer:!1}),f=new en(1,1,{depthBuffer:!1}),u=new en(1,1,{depthBuffer:!1}),m=pm(t,l.plane),x={...m.uniforms,twin:{value:0},district:{value:new k},districtSize:{value:new k},reading:{value:new Ft},held:{value:f.texture},blend:{value:1},source:{value:c.texture},rowScope:o,focal:{value:a},rise:{value:r},selection:{value:s},depthMap:{value:c.depthTexture},bloom:{value:h.texture},atmosphere:{value:d.texture},focus:{value:35},pixel:{value:new Ft},clock:{value:0},sweep:{value:-60},inPass:{value:0},fillKV:{value:new k},addressing:{value:new k},projecting:{value:-1},addAt:{value:-100},plane:{value:0},eye:{value:e.matrixWorld},projectInv:{value:e.projectionMatrixInverse},still:{value:f.texture},resolution:{value:new Ft}},g=new $n(2,2);function p(Pt){return new he(g,new ue({uniforms:x,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 v;
          varying vec3 worldRay;
          uniform mat4 projectInv,eye;
          void main(){
            v=uv;
            // A perspective ray per unit of view depth is affine in NDC.
            // Interpolate its direction across both screen triangles.
            vec3 dir=(projectInv*vec4(position.xy,0.,1.)).xyz;
            worldRay=mat3(eye)*dir;
            gl_Position=vec4(position.xy,0.,1.);
          }`,fragmentShader:`varying vec2 v; varying vec3 worldRay; uniform sampler2D source,depthMap,bloom,still;uniform float focus,clock,sweep,plane;uniform vec3 rise,focal,district,districtSize;uniform vec2 pixel,reading;uniform vec3 fillKV,addressing;uniform mat4 eye,projectInv;
float linearDepth(float d){return .09*180./(180.-d*(180.-.09));}
float spot(vec3 p){
 if(districtSize.x>0.){
  vec3 outside=max(abs(p-district)-districtSize*.5,vec3(0.));
  return 1.22-1.05*smoothstep(.0,.79,length(outside));
 }
 if(dot(rise,rise)==0. && focal.y==0. && reading.y==0.)return 1.;
 float factor=1.-reading.y*smoothstep(.25,.94,abs(p.z-reading.x))*.855;
 for(int i=0;i<3;i++){
   if(rise[i]==0.)continue;
   float activeHead=smoothstep(0.,3.12,rise[i]);
   float center=-7.97+7.*float(i);
   float y=p.y-max(0.,rise[i]-3.12);
   float selected=(1.-smoothstep(1.79,1.99,abs(p.x-center)))*smoothstep(1.18,1.41,y)*(1.-smoothstep(3.03,3.4,abs(p.z)));
   float maskPlate=(1.-smoothstep(.57,.86,abs(p.x-center+.37)))*smoothstep(3.1,3.51,y)*smoothstep(.65,1.02,p.z)*(1.-smoothstep(6.28,6.56,p.z));
   float foldMask=(1.-smoothstep(.31,.42,abs(p.x-center+2.63)))*smoothstep(-2.93,-2.61,y)*(1.-smoothstep(2.89,3.13,y))*(1.-smoothstep(1.62,1.73,abs(p.z-.816)));
   selected=max(selected,mix(maskPlate,foldMask,smoothstep(5.64,7.52,rise[i])));
   factor*=1.-activeHead*(1.-selected)*.94;
 }
if(focal.z==4.||focal.y==0.)return factor;
float radius=focal.z==7.?3.52:.34;
float depth=focal.z==7.?3.19:3.7;
float local=(1.-smoothstep(radius,radius+.31,abs(p.x-focal.x)))*smoothstep(2.84,3.1,p.y)*(1.-smoothstep(depth,depth+.2,abs(p.z)));
if(focal.z==1.)local=smoothstep(.62,.83,p.y)*(1.-smoothstep(3.49,3.82,abs(p.z)))*(1.-smoothstep(1.85,2.12,abs(p.x-focal.x)));
if(focal.z==5.||focal.z==6.||focal.z>=9.)local=smoothstep(4.56,5.1,p.z)*(1.-smoothstep(4.8,5.3,abs(p.x-focal.x)))*smoothstep(-4.2,-3.85,p.y);
if(focal.z>=11.)local=smoothstep(7.69,7.97,p.y)*(1.-smoothstep(1.9,2.4,abs(p.x-focal.x)));
return factor*(1.-focal.y*(1.-local)*.95);}
 ${Pt}`}))}let v=p(mm),b=p(gm),M=p(xm);M.frustumCulled=!1;let E=` if(sweep>-40.){
 float z=texture2D(depthMap,v).r;
 vec3 p=worldRay*linearDepth(z)+eye[3].xyz;
 // A soft boundary avoids frame-to-frame shimmer on the vault faces
 // near z = \xB14.5, including roundoff in depth reconstruction.
 float corridor=1.-smoothstep(4.47,4.53,abs(p.z-plane));
 float energy=exp(-1.55*abs(sweep-p.x))*corridor;
 float inMachine=corridor*(1.-smoothstep(15.97,16.03,abs(p.x)))*(1.-smoothstep(5.97,6.03,abs(p.y)));
 c*=1.-.44*inMachine*smoothstep(.7,2.,p.x-sweep);
 c+=energy*(.5*c+vec3(.085,.19,.21));
 // A drawer stays dark until its K/V record is deposited. Limit the
 // effect to the three memory faces, excluding the header and page rails.
 if(p.z>3.66 && p.z<4.41 && p.y> -3.07 && p.y < -1.87){
    int bank=int(clamp(floor((p.x+11.4)/7.),0.,2.));
    vec2 local=vec2((p.x+7.9-float(bank)*7.)/.64+.5*(addressing.z-1.),(p.y+2.97)/addressing.x);
    vec2 cell=floor(local+.5);
    float row=cell.y;
    if(cell.x>=0.&&cell.x<addressing.z&&row>=0.&&row<addressing.y&&all(lessThan(abs(cell-local),vec2(.412,.45)))){
      float amount=clamp(fillKV[bank]-row,0.,1.);
      c=mix(c*.216+vec3(.001,.007,.02),c,amount);
      c+=vec3(.27,.41,.32)*amount*(1.-amount)*3.;
    }
 }
 }
`,w=p(`
 uniform sampler2D atmosphere;
 void main(){
 vec3 color=texture2D(source,v).rgb;
 vec3 haze=texture2D(atmosphere,v).rgb;
 color+=haze*haze;
 if(dot(rise,rise)>.001||focal.y>0.||reading.y>0.||districtSize.x>0.){
   color*=spot(worldRay*linearDepth(texture2D(depthMap,v).r)+eye[3].xyz);
 }
 color*=1.08-.65*dot(v-.5,v-.5);
 vec3 c=pow(max(color,vec3(0.)),vec3(.512));
 ${E}
 gl_FragColor=vec4(c,1.);
 }`);w.frustumCulled=v.frustumCulled=b.frustumCulled=!1;let S=p(`
 uniform sampler2D held;
 uniform float blend;
 void main(){
 vec3 c=texture2D(still,v).rgb;
 if(blend<1.)c=mix(texture2D(held,v).rgb,c,blend);
 ${E}
 gl_FragColor=vec4(c,1.);
 }`);S.frustumCulled=!1;let T=new Gs,{carry:y,pick:_}=ym(T,x),A=Up(T,x),R=new le,C=new ue({uniforms:x,transparent:!0,depthWrite:!1,depthTest:!1,blending:An,vertexShader:`${Wp}
uniform vec3 fillKV; uniform float clock,sweep,plane,addAt,projecting,inPass;uniform vec2 resolution;attribute vec4 path;attribute vec3 tint;attribute vec3 edge;uniform vec3 selection,rise,focal;uniform float rowScope;varying vec3 color;
 void main(){
 vec3 p=position;float phase=fract(clock*path.z+path.w);
 if(path.x==-8.){
    vec4 eye=modelViewMatrix*vec4(p,1.);
    color=tint;
    gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp(path.y*resolution.y/max(.1,-eye.z),1.,96.);
    return;
 }
 if(inPass>0. && (path.x==1. || path.x==-1. || path.x==5. || path.x==-9.)){
    gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
 }
 if(path.x==-7.){
    if(projecting!=path.z) {gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
    p.y+=path.y*(fillKV[int(path.z)]-.5);
    phase=.5;
 }
 else if(path.x==9.){
  float f=phase*path.y;
  if(f>=1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
  p=mix(position,edge,f);phase=.5;
 }
 else if(path.x>=7.){p=mix(position,edge,phase);if(path.x==8.)p.y+=2.*path.y*phase*(1.-phase);}
 else if(edge.x>0.){
   int bank=int(floor((edge.x-1.)/4.));
   bool solo=selection.x>0.&&int(floor((selection.x-1.)/4.))==bank;
   if(path.x==1. && rowScope>=0. && edge.y!=rowScope && !(selection.x==edge.x && selection.y==edge.y)){
     gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
   }
   if(solo&&(selection.x!=edge.x||(path.x==1.&&selection.y>=0.&&selection.y!=edge.y)||(path.x==1.&&selection.z>=0.&&selection.z!=edge.z))){
     gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
   }
   p.y+=rise[bank];
 }
 // Source keys travel toward a query above the encoder. The memory
 // bus runs back from the final normalization to each cross projection.
 if(path.x==-1.){
   p.x+=.13*sin(phase*6.2831853);
   p.z=mix(position.z,path.y,phase);
   p.y+=sin(phase*3.14159265)*(.71+abs(path.y-position.z)*.57);
 }
 else if(path.x==-2.)p.x=mix(position.x,path.y,phase);
 else if(path.x==-3.){
   p.x=-10.2+21.*phase;
   p.y+=.11*sin(phase*37.699);
   p.z=-11.+position.z*(2.67+.81*pow(abs(sin(phase*18.84956)),2.));
 }
 else if(path.x==-4.)p.x=-12.579+23.*phase;
 else if(path.x==0.){p.x=-14.+phase*28.;p.y+=.08*sin(6.28*phase+path.w);}
 else if(path.x==1.){p.x+=.08*sin(phase*3.14159);p.z=mix(position.z,path.y,phase);p.y+=sin(phase*3.14159)*(1.5+abs(path.y-position.z)*.75);}
 else if(path.x==2. || path.x==-9.){p.y+=phase*path.y;}
 else if(path.x==4.){
   phase=fract(clock*path.z+position.x-.034*path.y*path.y);
   p=bypassPoint(phase,position.y,position.z);
 }
 else if(path.x==-5.) phase=.5;
 else if(path.x==-6.){
   float s=smoothstep(0.,1.,phase);
   p=vec3(position.x-.56*(1.-s),.237+path.y*(.554-.18*phase*phase*phase),mix(position.y*3.32,position.z,2.*phase-phase*phase));
 }
 else if(path.x==5.){p.x+=edge.y*(1.-phase);p.z=-7.1+4.4*phase;p.y=4.09-3.39*phase+(5.04+.61*path.y)*sin(pow(phase,1.7)*3.14159265);}
 else if(path.x==3.){p.y+=2.*phase;}
 float wake=exp(-abs(sweep-p.x))*step(abs(p.z-plane),6.);
 color=tint*(.58+1.8*wake)*(.5+.5*sin(3.14159*phase));
 if(path.x>=7.)color*=2.4*focal.y;else if(focal.z!=4.)color*=1.-.92*focal.y;
 if(path.x==6.)color*=1.8;
 if(path.x==-7.)color*=2.7;
 if(path.x==4.){
   float core=1.-path.y;
   color=mix(tint,vec3(.94,1.,1.),.29*core*core)*core*(.86+wake)*
     smoothstep(0.,.04,min(phase,1.-phase))*(1.-.92*focal.y);
 }
 if(path.x==-5.){
   // Active additions respond to the final token's actual update RMS.
   float lit=1.-step(.01,abs(addAt-position.x));
   color=tint*(.28+lit*(1.+4.*path.y/(.5+path.y)))*(1.-.92*focal.y);
 }
 if(edge.x<1.&&path.x<7.)color*=1.-.8*smoothstep(0.,3.12,max(max(rise.x,rise.y),rise.z));
 vec4 eye=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*eye;
 gl_PointSize=clamp((path.x==3.? .12:path.x==7.?path.y:path.x==-5.?1.23:path.x==4.? .69-.29*path.y:.50)*resolution.y/max(.1,-eye.z),1.,85.);
 }`,fragmentShader:`uniform sampler2D depthMap;uniform vec2 resolution;varying vec3 color;
 void main(){
 float depth=texture2D(depthMap,gl_FragCoord.xy/resolution).r;
 float visibility=gl_FragCoord.z<depth+.000012?1.:.075;
 float d=length(gl_PointCoord-.5);
 float core=exp(-d*d*190.)+.25*exp(-d*d*17.);
 gl_FragColor=vec4(color,core*visibility);
 }`}),P,L=dm(T,C),D=new jn(R,C);D.frustumCulled=!1,T.add(D);let F=!0,N=!1,z=0,V=!1,W=1/0,j=1,it=!0,pt=0,rt=E1(),$=new ae,tt=new ae;function yt(Pt,gt){Pt.dispose();for(let[Yt,de,fe]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])Pt.setAttribute(Yt,new ee(gt.flatMap(B=>B.slice(fe,fe+de)),de))}let St;function Rt(Pt,gt){if(St&&(T.remove(St),St.geometry.dispose(),St=null),!Pt?.length)return;let Yt=new le;yt(Yt,Pt),St=new jn(Yt,C),St.matrixAutoUpdate=!1,St.frustumCulled=!1,St.matrix=gt.matrix,T.add(St)}function J(Pt,gt,Yt,de,fe){P=fe,x.addressing.value.set($a(de).pitch,gt,Math.max(1,de.width/8)),m.reset(),x.twin.value=Yt?1:0,W=42e4-Math.max(0,gt-8)*14500,yt(R,Pt),F=!0}let ft=new Ft,O=!0,_t=0,At=0;function Lt(Pt,gt,Yt){if(Yt){let de=x.sweep.value;x.sweep.value=-50,u.setSize(c.width,c.height),n.setRenderTarget(u),n.render(w,e),n.setRenderTarget(null),x.sweep.value=de,x.held.value=u.texture,_t=210,At=Pt}_t>0&&(_t=gt?0:Math.max(0,_t-Math.min(34,Pt-At)),At=Pt,x.blend.value=1-ge.smoothstep(_t,0,210),_t||(x.held.value=f.texture,u.setSize(1,1)))}function Ut(Pt,gt,Yt,de,fe,B,I,Q){y(A(Q)??I),x.inPass.value=I?1:0,L(I,P);let et=!tt.equals(e.projectionMatrix);for(let Qt=0;Qt<16&&!et;Qt++)et=Math.abs($.elements[Qt]-e.matrixWorld.elements[Qt])>1e-10;et&&(tt.copy(e.projectionMatrix),$.copy(e.matrixWorld)),it&&(j=rt.observe(Pt-pt,et&&V,B)),pt=Pt,N?(z=0,N=!1):et&&(z=Pt+160);let ct=Pt<z;n.getSize(ft);let st=ft.x*ft.y*fe*fe,Wt=ct&&j<.8,wt=it&&j<.62?Math.min(j,Math.max(.38,Math.sqrt(W/st))):j,Vt=Wt&&it&&B&&st>56e4;Lt(Pt,et||F,V&&!ct&&j<.8&&!et&&!F);let Kt=Vt?fe*wt:fe;n.getPixelRatio()!==Kt&&(n.setPixelRatio(Kt),F=!0);let mt=n.getDrawingBufferSize(x.resolution.value),Tt=gt==null?-50:-14+gt*28;if(x.sweep.value=Tt,x.plane.value=Yt,I&&x.fillKV.value.set(Co(I,0),Co(I,1),Co(I,2)),x.projecting.value=I?.step.section==="KV cache"?I.step.layer:-1,x.addAt.value=I&&!I.step.source&&I.step.section==="Residual"?I.step.x:-100,et||F||ct!==V||Wt&&gt!=null){let Qt=ct?Vt?1:wt:Math.max(1,Math.min(1.55,Math.sqrt(26e5/(mt.x*mt.y)))),Xt=Math.ceil(mt.x*Qt),Y=Math.ceil(mt.y*Qt);c.setSize(Xt,Y),f.setSize(Vt?1:Math.min(Xt,mt.x),Vt?1:Math.min(Y,mt.y)),h.setSize(Math.ceil(Xt/6),Math.ceil(Y/6)),x.pixel.value.set(1/Xt,1/Y),x.focus.value=e.position.distanceTo(i.target);let bt=Math.max(a.y,Math.min(1,r.x+r.y+r.z),x.reading.value.y);m.render(n,e,de,Xt,Y,1-bt,Wt,B),de(Y,Wt),n.setRenderTarget(c),n.render(t,e),n.setRenderTarget(h),n.render(v,e),d.setSize(h.width,h.height),n.setRenderTarget(d),n.render(M,e),Vt||(n.setRenderTarget(f),n.render(Wt?w:b,e)),n.setRenderTarget(null),F=!1,V=ct}Wt&&!Vt&&(x.sweep.value=-50),x.clock.value=(I?.elapsed??Pt)*.001,n.render(Vt?w:S,e),x.sweep.value=Tt,n.autoClear=!1,n.render(T,e),n.autoClear=!0,Wt&&B&&O&&(O=!1,n.getContext().flush())}return{pick:_,load:J,packets:Rt,render:Ut,release(){fm([t,T,v,M,b,w,S],[c,h,d,f,u,m.target])},restore(){O=!0,m.reset(),x.held.value=f.texture,x.blend.value=1,_t=z=pt=0,V=!1,F=!0,u.setSize(1,1)},refresh(Pt=!1){Pt&&(N=!0),F=!0},locate(Pt){Pt?(x.district.value.set(Pt.x,Pt.y,Pt.z),x.districtSize.value.set(...Pt.size)):x.districtSize.value.setScalar(0),F=!0},reading(Pt,gt){x.reading.value.set(Pt,gt)},quality(Pt,gt=!0){it=gt,j=rt.reset(Pt),F=!0}}}var _m={type:"change"},nd={type:"start"},bm={type:"end"},Hl=new Gi,Mm=new Kn,Tx=Math.cos(70*ge.DEG2RAD),Je=new k,Rn=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ed=1e-6,Gl=class extends ua{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ps.ROTATE,MIDDLE:ps.DOLLY,RIGHT:ps.PAN},this.touches={ONE:ms.ROTATE,TWO:ms.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Ke,this._lastTargetPosition=new k,this._quat=new Ke().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fi,this._sphericalDelta=new fi,this._scale=1,this._panOffset=new k,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new k,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ax.bind(this),this._onPointerDown=Ex.bind(this),this._onPointerUp=Cx.bind(this),this._onContextMenu=Nx.bind(this),this._onMouseWheel=Ix.bind(this),this._onKeyDown=Lx.bind(this),this._onTouchStart=Dx.bind(this),this._onTouchMove=Ux.bind(this),this._onMouseDown=Rx.bind(this),this._onMouseMove=Px.bind(this),this._interceptControlDown=Fx.bind(this),this._interceptControlUp=kx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_m),this.update(),this.state=Ce.NONE}update(t=null){let e=this.object.position;Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Rn:i>Math.PI&&(i-=Rn),s<-Math.PI?s+=Rn:s>Math.PI&&(s-=Rn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Je.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Hl.origin.copy(this.object.position),Hl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hl.direction))<Tx?this.object.lookAt(this.target):(Mm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hl.intersectPlane(Mm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ed||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ed||this._lastTargetPosition.distanceToSquared(this.target)>ed?(this.dispatchEvent(_m),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Rn/60*this.autoRotateSpeed*t:Rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){this.screenSpacePanning===!0?Je.setFromMatrixColumn(e,1):(Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je)),Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Je.copy(s).sub(this.target);let r=Je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Ex(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Ax(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Cx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bm),this.state=Ce.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Rx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ps.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ce.DOLLY;break;case ps.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}break;case ps.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(nd)}function Px(n){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Ix(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(n.preventDefault(),this.dispatchEvent(nd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(bm))}function Lx(n){this.enabled!==!1&&this._handleKeyDown(n)}function Dx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ms.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ce.TOUCH_ROTATE;break;case ms.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case ms.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ce.TOUCH_DOLLY_PAN;break;case ms.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(nd)}function Ux(n){switch(this._trackPointer(n),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ce.NONE}}function Nx(n){this.enabled!==!1&&n.preventDefault()}function Fx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function kx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Gt=(...n)=>new k(...n),ii=["#50f6e3","#66bcff","#c894ff","#ff84bd"],{sin:Wl,cos:oM,PI:id}=Math;function Sm(n){let t=new nl({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"}),e=o1(t.getContext()),i=new Gs,s=new tn(42,1,.09,180);i.background=new ut("#040813"),i.fog=new Ko("#061024",.013);let r=new Gl(s,n);r.enableDamping=!0,r.dampingFactor=.13,r.minDistance=.65,r.maxDistance=139,r.zoomToCursor=!0;let o=new $r(13036287,2.15);o.position.set(-6,14,5);let a=new $r(9796351,2.6);a.position.set(4,2,-7),i.add(o,a,new aa(10141695,4531830,1.65));let l=new le,c=[];for(let Y=0;Y<5400;Y++)c.push(...Gt(Math.random()-.5,Math.random()-.5,Math.random()-.5).setLength(24+Math.random()*56).toArray());l.setAttribute("position",new ee(c,3)),i.add(new jn(l,I1()));let h=L1(i),d,f="Auto",u=0,m=0,x=0,g=0,p;function v(){let Y=innerWidth,bt=innerHeight;if(u===0&&m===0){s.clearViewOffset();return}let H=Y<=760,lt=Y>=1210?172:0,dt=400+Y*.02,xt=Y-dt-lt,ot=H?.82:Math.max(.4,Math.min(.92,xt/(Y*.63))),nt=bt<=528&&Y>=450,Ct=nt?Math.min(10,.02*bt):Math.min(54,.075*bt),$t=nt?.044:bt<760?.095:.071,Ht=ge.lerp(1,ot,u)-$t*m,Bt=H?0:(dt-lt)*.5,ie=H?.25*bt:0;s.setViewOffset(Y*Ht,bt*Ht,(Ht-1)*Y/2+Bt*u,(Ht-1)*bt/2+ie*u+Ct*m,Y,bt)}function b(Y,bt,H=!1,lt=!1){let dt=Number(lt&&!Y);if((+Y!==g||dt!==x)&&(g=+Y,x=dt,p={from:u,play:m,start:bt}),!p)return;let xt=H||matchMedia("(prefers-reduced-motion: reduce)").matches?1:ge.smoothstep(bt-p.start,0,550);u=ge.lerp(p.from,g,xt),m=ge.lerp(p.play,x,xt),v(),xt>=1&&(p=null)}function M(){return T1(innerWidth,innerHeight,devicePixelRatio,f,e,t.capabilities.maxTextureSize)}function E(){let Y=innerWidth,bt=innerHeight;s.aspect=Y/bt,v(),t.setPixelRatio(M()),t.setSize(Y,bt,!1)}E();function w(Y=Gt(),bt,H=!1){bt??=Gt(...Ca(innerWidth,innerHeight).offset),r.enableDamping=!1,r.update(),r.enableDamping=!0,d={start:performance.now(),from:r.target.clone(),a:s.position.clone().sub(r.target),target:Y,offset:bt},(H||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(s.position.copy(Y).add(bt),r.target.copy(Y),d=null,r.update())}r.addEventListener("start",()=>d=null),w(Gt(...Ca(innerWidth,innerHeight).target),null,!0);let S=new on,T=new $n(2,2),y=R1(),_=w1(),A=A1(),R=v1(),C=P1(),P=new Bn,L=new ue({uniforms:{haze:{value:i.fog.color},density:{value:i.fog.density}},vertexColors:!0,vertexShader:`
      varying vec3 radiance;
      varying float distanceFog;
      uniform float density;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        if(dot(normal,normal)<.1){
          radiance=color;
          distanceFog=density*p.z;
          return;
        }
        distanceFog=0.;
        vec3 n=normal;
        vec3 view=normalize(cameraPosition-position);
        vec3 key=normalize(vec3(-6.,14.,5.));
        vec3 edge=normalize(vec3(4.,2.,-7.));
        vec3 sky=mix(vec3(.08,.045,.17),vec3(.36,.49,.77),.5+.5*n.y);
        float glint=pow(max(0.,dot(n,normalize(key+view))),32.);
        float rim=pow(max(0.,1.-abs(dot(n,view))),4.);
        radiance=color*(sky+vec3(.62,.79,1.)*max(0.,dot(n,key))+vec3(.4,.26,1.)*max(0.,dot(n,edge)));
        radiance+=vec3(.065,.14,.22)*rim+vec3(.48,.78,1.)*glint*.27;
      }`,fragmentShader:`varying vec3 radiance;varying float distanceFog;uniform vec3 haze;
     void main(){gl_FragColor=vec4(mix(haze,radiance,exp(-distanceFog*distanceFog)),1.);}`}),D=new Bn({transparent:!0,opacity:.12,depthWrite:!1,blending:An}),F=new $n,N=new ue({transparent:!0,depthWrite:!1,blending:An,vertexShader:"varying vec2 v;varying vec3 tint;void main(){v=uv-.5;tint=instanceColor;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*instanceMatrix[0][0]*smoothstep(1.,7.,-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 v;varying vec3 tint;void main(){float a=max(0.,1.-2.*length(v));gl_FragColor=vec4(tint,a*a*a*.36);}"}),z=new k,V=new k(0,-1,-1),W={value:-1},j=new k,it=vm(t,i,s,r,V,z,W,j,h),pt=im(i,it,j,V,z);it.quality(e?.58:1);let rt,$=lm(V,z,W,e),tt=am(V),{path:yt,line:St}=$,Rt=kl(),J=Rt.plaque,ft=[],O=[],_t,At=-1,Lt=new hs,Ut=new ae,Pt=[];function gt(Y,bt,H=s){if(Pt.length){Lt.setFromProjectionMatrix(Ut.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse));for(let lt of Pt)lt(Lt,H.position,bt?.32*2/(Y*H.projectionMatrix.elements[5]):0)}}let Yt=new Jo(new ta(new on(1,1,1)),new Xs({color:"#fffdee"}));Yt.visible=!1;let de=new jr(new le().setAttribute("position",new rn(new Float32Array(102),3)),new Xs({color:"#fff1ae"}));de.frustumCulled=!1,de.visible=!1,i.add(Yt,de);function fe(Y=-1){let bt=!!O[Y];if(Y=bt?Y:-1,Y!==At){if(At=Y,bt){let{x:H,z:lt,height:dt}=ys(Y,O,_t),xt=(Y-(O.length-1)/2)*6.14/O.length,ot=de.geometry.getAttribute("position"),nt=12.057;ot.setXYZ(0,nt,2.35,xt),ot.setXYZ(1,nt,2.35,xt-.145),ot.setXYZ(2,nt,-2.35,xt-.145),ot.setXYZ(3,nt,-2.35,xt+.145),ot.setXYZ(4,nt,2.35,xt+.145);let Ct=Gt(nt,2.35,xt),$t=Gt(H,dt-2.37+.45,lt),Ht=Math.max(Ct.y,$t.y)+1,Bt=new Wi(Ct,Gt(nt+.2,Ht,xt),Gt(H,Ht,lt),$t);for(let ie=0;ie<=28;ie++){let Me=Bt.getPoint(ie/28);ot.setXYZ(ie+5,Me.x,Me.y,Me.z)}ot.needsUpdate=!0,Yt.position.set(H,-2.16+dt*.5,lt),Yt.scale.set(.93,dt+.6,1.13)}(bt||Yt.visible)&&it.refresh(),Yt.visible=de.visible=bt}}function B(Y){h(Y),ft=[],Pt=[],O=Y.ranking,_t=Y.heightScale,fe(),Rt.begin(),A.begin(),$.begin();let bt=[],H=p1($.visible,V,z),lt=3299394;function dt(){return lt=Math.imul(lt,1664525)+1013904223>>>0,lt/4294967296}function xt(Ot,Nt,ce,te,Jt,Ie,U,X=0,Z=-1,K=-1){bt.push([Ot,Nt,ce,te,Jt,Ie,dt(),...new ut(U).toArray(),X,Z,K])}for(let Ot=0;Ot<580;Ot++)xt(dt()*38-19,dt()*10-5,dt()*12-6,3,0,.08,ii[Ot%4]);let ot=(Ot,Nt,ce,te,Jt,Ie,U,X,Z=0,K=Y.tokens.length-1,q="",at=-1,vt=-1,It=null)=>{ft.push({contact:It,box:new Ae().setFromCenterAndSize(Gt(ce,te,Jt),Gt(Ie,U,X)),section:Ot,l:Nt,head:Z,token:K,caption:q,rank:at,key:vt})};rt&&(i.remove(rt),rt.traverse(Ot=>{Ot.isInstancedMesh?Ot.dispose():Ot.isMesh&&Ot.geometry.dispose()})),rt=new ui,i.add(rt);let nt=new Map,Ct=new Xe;function $t(Ot,Nt,ce,te,Jt,Ie,U,X,Z,K){Ct.position.set(ce,te,Jt),Ct.scale.set(Ie,U,X),Ct.rotation.set(0,0,0),K&&Ct.quaternion.copy(K),Ct.updateMatrix();let q=Ot.uuid+Nt.uuid;nt.has(q)||nt.set(q,{geo:Ot,mat:Nt,items:[]}),nt.get(q).items.push([Ct.matrix.clone(),new ut(Z)])}let Ht=(Ot,Nt,ce,te,Jt,Ie,U,X=y)=>$t(S,X,Ot,Nt,ce,te,Jt,Ie,U),Bt=(...Ot)=>Ht(...Ot,P),ie=(Ot,Nt,ce,te,Jt)=>$t(F,N,Ot,Nt,ce,te,te,te,Jt),Me=(Ot,Nt,ce,te,Jt)=>$t(T,C,Ot,Nt,ce,te,te,te,Jt),Ye="#233653",Ge="#0d192f",Ue=ii[0],Wn=ii[1],wr=ii[2],Tr="#ffbd62",cn=Y.tokens.length,Pe=Ot=>(Ot-(cn-1)/2)*Math.min(.94,6/cn);for(let Ot=0;Ot<200;Ot++)xt(0,.29*Wl(Ot),Pe(Ot%cn),0,0,.11+.006*(Ot%9),Ot%3?Ue:"#ffffff");C1(Wt,Ht,Bt);function Ls(Ot,Nt){A.add(Ot,Nt);for(let ce of[-1,1])ie(Ot,2.51,ce*3.26,1.94,Nt);Ht(Ot,0,0,.03,5.6,6.8,Nt,D)}function Er(Ot,Nt,ce){Ht(Ot,-3.12,0,Nt,.42,7.65,Ge),Ht(Ot,-3.39,0,Nt*.93,.19,7.35,Ye);for(let Jt of[-1,1])Bt(Ot,-3.09,3.84*Jt,Nt,.042,.04,ce),Bt(Ot+Jt*Nt/2,-3.1,0,.046,.056,7.6,ce);let te=new ut(ce).multiplyScalar(.47);for(let Jt=0;Jt<7;Jt++){let Ie=(Jt-3)*1.035;Ht(Ot,-2.89,Ie,Nt*.95,.072,.997,Ye);for(let U of[-1,1])Ht(Ot+Nt*.435*U,-2.851,Ie,.065,.026,.794,Ge),Bt(Ot+Nt*.435*U,-2.832,Ie,.034,.013,.44,te)}for(let Jt of[-1,1]){Ht(Ot+Nt*.5*Jt,-3.11,0,.11,.34,7.3,Ye),Bt(Ot+Nt*.5*Jt+.061*Jt,-3.12,0,.014,.04,7.24,ce);for(let Ie of[-1,1]){let U=Ot+Jt*Nt*.343,X=Ie*2.92;Ht(U,-3.88,X,Nt*.22,1,1.1,Ge),Ht(U,-4.28,X,Nt*.26,.29,1.41,Ye),Ht(U,-3.72,X,Nt*.247,.145,1.26,Ye),Bt(U,-4.12,X,Nt*.249,.05,1.33,te);for(let Z=0;Z<4;Z++)Bt(U+(Z-1.5)*Nt*.034,-3.949,X+Ie*.56,.064,.179,.021,te)}}}S1(Y,{box:Ht,led:Bt,path:yt,seed:xt,zone:ot}),Er(-12.6,4.4,Ue),Ls(-10.75,Ue),Ht(-12.99,-2.62,0,3.08,.43,6.65,Ge),Ht(-12.99,-2.41,0,2.96,.16,6.4,Ye),Ht(-12.99,-.934,0,2.93,.16,6.48,Ye),Bt(-12.99,-1.03,0,2.92,.037,6.44,Ue);for(let Ot of[-1,1]){Ht(-12.99,-1.68,Ot*3.04,2.8,1.46,.31,Ge);for(let Nt=0;Nt<7;Nt++)Bt(-14.4,-2.11+Nt*.132,Ot*3.04,.02,.046,.265,Ue)}if(Y.input.forEach((Ot,Nt)=>{Ht(-12.98,-1.72,Pe(Nt),2.57,1.17,Math.min(.68,4.81/cn),Ge),Bt(-14.28,-1.72,Pe(Nt),.05,.89,Math.min(.072,1/cn),Ue),Bt(-12.99,-.77,Pe(Nt),2.54,.08,Math.min(.49,4.21/cn),Ue);let ce=Math.min(.65,4.8/cn);ot("Input",0,-13,0,Pe(Nt),2.8,1.6,ce,0,Nt,Y.tokens[Nt]),J(Array.from(Y.tokens[Nt]).slice(0,14).join(""),Ue,-13,.79,Pe(Nt),2.33,ce*.9,"up"),Ht(-13,0,Pe(Nt),2.72,1.42,ce,Ge),Bt(-13,.735,Pe(Nt),2.73,.05,ce*.36,Ue);for(let te=0;te<7;te++)Bt(-14.2+te*.39,.73,Pe(Nt),.051,.04,ce*.98,Ue);for(let te=0;te<4;te++)Bt(-13,te*.3-.4,Pe(Nt)+ce*.51,2.56,.032,.022,Ue);Ot.forEach((te,Jt)=>Bt(-14.38,Jt%8*.15-.5,Pe(Nt)+(Jt<8?-1:1)*ce*.22,.04,.095,ce*.3,new ut(Ue).multiplyScalar(.38+te*.19))),ie(-13,.85,Pe(Nt),2.5,Ue);for(let te=0;te<5;te++){let Jt=(te-2)*.12;Bt(-.7,Jt,Pe(Nt)+.06*Wl(te),25,.018,.018,[Ue,Wn,"#ffffff",wr,Wn][te])}}),Y.cfg.position!=="None")for(let Ot=0;Ot<(Y.cfg.position==="RoPE"?2:1);Ot++)yt(ce=>Gt(-12+ce*1.8,.95+.52*Wl(ce*id*5+Ot*id),6*ce-3),96,.045,Ot?Ue:Wn);Y.layers.forEach(({rows:Ot,cache:Nt,store:ce},te)=>{let Jt=-9.6+te*7;Er(Jt+2.9,6.62,Wn),J("0"+(te+1)+" / "+Y.cfg.attention,Wn,Jt+1.4,-3.11,3.88,2.43,.34),J(Y.cfg.norm,Ue,Jt-.24,2.92,0,2.2,.24,"left"),J("KV \xB7 "+Y.cfg.precision,Wn,Jt+1.74,-1.685,4.49,1.92,.25),J("MASK",Ue,Jt+1.84,2.99,3.57,1.5,.3),J(Y.cfg.mlp,wr,Jt+4.88,-3.11,3.88,2.4,.34),Ls(Jt,Y.cfg.norm==="RMSNorm"?Wn:Ue),ot("Normalization",te,Jt,0,0,.4,6.2,7.1),ot("Normalization",te,Jt+3.42,0,0,.4,6.2,7.1),ot("Residual",te,Jt+1.7,0,0,2.94,.82,6.3),ot("Attention",te,Jt+1.7,-2.38,0,2.94,.88,6.3,0,cn-1,"KV cache"),ot("Attention",te,Jt+1.87,1.98,3.55,1.55,1.55,.14,0,cn-1,"Mask");for(let Z=0;Z<4;Z++){let K=Jt+.55+Z*.72;ot("Attention",te,K,3.43,0,.7,5.92,6.3,Z,cn-1,"Head "+(Z+1))}Ls(Jt+3.42,wr);for(let Z=0;Z<3;Z++){let K=[Nt.at(-1).Q,Nt.at(-1).K,Nt.at(-1).V][Z],q=-.57-Z*.36;K.forEach((at,vt)=>{let It=Jt+.8+vt*.64;Ht(It,q,0,.55,.28,6.4,Ye),at.forEach((Et,Dt)=>Bt(It-.18+Dt*.12,q,3.22,.095,.2,.04,new ut(ii[vt]).multiplyScalar(.5+.4*Math.tanh(Et))))})}let Ie=Nt[0].latent?1:Y.groups,{depth:U,pitch:X}=$a(ce);for(let Z=0;Z<Ie;Z++){let K=Jt+1.7+.64*(Z-(Ie-1)/2),q=3.67+U+(ce.pages.length>1?.15:0);for(let at of[-1,1])Ht(K+at*.283,-2.47,3.67+U*.5,.038,1.31,U+.06,Ye),xt(K+at*.237,-2.97,q+.062,-7,X,te,Ue)}Ht(Jt+1.7,-2.3,3.57,2.88,1.58,.11,Ge);for(let Z of[-1,1])Bt(Jt+1.7+Z*1.42,-2.32,4.12,.04,1.6,.05,Wn);for(let Z=0;Z<3;Z++)J(["Q","K","V"][Z],ii[Z],Jt+.29,-.57-Z*.36,3.36,.32,.28);Ot.forEach((Z,K)=>{Z.heads.forEach(({weights:q},at)=>{let vt=Jt+.55+at*.72,It=ii[at];Me(vt,.62,Pe(K),.087,It),yt(Et=>Gt(vt,.62+.005*Et,Pe(K)),1,.032,new ut(It).multiplyScalar(.43),{l:te,head:at,stem:!0}),xt(vt,.62,Pe(K),6,0,.33,It,1+te*4+at,K),q.forEach((Et,Dt)=>{if(!Et)return;let qt=h1(vt,Pe(Dt),Pe(K));H.register("self",te,at,K,Dt,Et,It,qt);let Zt=new ut(It).multiplyScalar(.13+1.37*Et);K!==Dt&&xt(vt,.62,Pe(Dt),1,Pe(K),.4+Et*.52,It,1+te*4+at,K,Dt);let jt=K===Dt?16:cn>9?14:28;yt(K===Dt?qt:ye=>qt(ye+.075*Wl(2*id*ye)),jt,.019+.074*Et,Zt,{section:"Attention",l:te,head:at,token:K,key:Dt,caption:"Head "+(at+1)+" \xB7 "+Y.tokens[K]+" \u2192 "+Y.tokens[Dt]+" \xB7 "+(Et*100).toFixed(2)+"%"})})});for(let q=0;q<(Y.cfg.attention==="MLA"?1:Y.groups);q++){let at=Nt[K].latent||Nt[K].K[q],vt=Jt+1.7+.64*(q-(Ie-1)/2),It=Math.floor(K/ce.pageSize),Et=3.67+U/2+It%2*.15,Dt=-2.97+K*X,qt=Et+U/2+.012;Ht(vt,Dt,Et,.51,X*.82,U,Ye);let Zt=(jt,oe,ye,pe)=>Bt(vt+jt,Dt,qt,oe,X*.593,.023,new ut(pe).multiplyScalar(.178+.87*Math.tanh(Math.hypot(...ye)/2)));Nt[K].latent?Zt(0,.411,at,Tr):(Zt(-.109,.19,at,"#50d3ff"),Zt(.109,.19,Nt[K].V[q],"#c787ff")),K<Y.reuse&&Bt(vt,Dt,qt+.017,.023,X*.706,.018,Ue),ot("KV cache",te,vt,Dt,qt,.507,X*.994,.053,Nt[K].latent?0:q*4/Y.groups,K,(Nt[K].latent?"Latent":"KV "+(q+1))+" \xB7 T"+(K+1)+" \xB7 P"+(It+1)+(K<Y.reuse?" \xB7 Reused":"")),Y.cfg.layout==="Paged"&&K%4===0&&Bt(vt,Dt-X*.51,Et,.56,.028,U+.04,ii[It]),Ht(vt,-2.38,Pe(K),.53,U,Math.min(.78,4.9/cn),Ge),at.forEach((jt,oe)=>Bt(vt-.27,-2.38+(oe-1.5)*U*.22,Pe(K),.03,.055,Math.min(.65,4.2/cn),new ut(Wn).multiplyScalar(.6+.35*Math.tanh(jt))))}});for(let Z=0;Z<4;Z++)ie(Jt+.55+Z*.72,1,0,5,ii[Z])}),rt.add(M1(Y,R,e?Pt:null,{pipes:H.pipes,V:Gt,box:Ht,led:Bt,plaque:J,zone:ot,glow:ie,path:yt,seed:xt})),om(Y,{V:Gt,box:Ht,led:Bt,base:Er,arch:Ls,glow:ie,path:yt,plaque:J,seed:xt,zone:ot,facadeGlass:_}),Y.encoder&&um(Y,{register:H.register,V:Gt,frames:A,orb:Me,glass:D,box:Ht,led:Bt,glow:ie,line:St,path:yt,plaque:J,zone:ot,seed:xt,colors:ii});for(let{geo:Ot,mat:Nt,items:ce}of nt.values()){if(e&&(Nt===y||Nt===P)){let Jt=new le,Ie=[],U=[],X=[],Z=[],K=[],q=[],at=Gt(),vt=Gt(),It=new se;for(let[Dt,qt]of ce){let Zt=U.length/3;if(It.getNormalMatrix(Dt),Ot===S){let jt=Dt.elements,oe=new Ae().setFromCenterAndSize(Gt(jt[12],jt[13],jt[14]),Gt(jt[0],jt[5],jt[10]));Ie.push({bounds:oe,offset:q.length,plane:-1})}if(Nt===P&&Ot===S){let jt=[Dt.elements[0],Dt.elements[5],Dt.elements[10]],oe=Math.min(...jt);if(oe<=.06){let ye=jt.indexOf(oe)*8;Ie.at(-1).plane=ye/8;for(let pe=ye;pe<ye+8;pe++)U.push(...at.fromBufferAttribute(Ot.attributes.position,pe).applyMatrix4(Dt).toArray()),K.push(qt.r,qt.g,qt.b);for(let pe=0;pe<12;pe++)q.push(Ot.index.array[ye*1.5+pe]-ye+Zt);continue}}for(let jt=0;jt<Ot.attributes.position.count;jt++){if(at.fromBufferAttribute(Ot.attributes.position,jt),Nt===y){let oe=Dt.elements,ye=oe[0],pe=oe[5],be=oe[10];jt<8?Z.push(at.z*be,at.y*pe,be*.5,pe*.5):jt<16?Z.push(at.x*ye,at.z*be,ye*.5,be*.5):Z.push(at.x*ye,at.y*pe,ye*.5,pe*.5)}U.push(...at.applyMatrix4(Dt).toArray()),K.push(qt.r,qt.g,qt.b),Nt===y&&X.push(...vt.fromBufferAttribute(Ot.attributes.normal,jt).applyNormalMatrix(It).toArray())}if(Ot.index)for(let jt of Ot.index.array)q.push(jt+Zt)}let Et=Nt===P?st.append(U,K,q):null;q.length&&Jt.setIndex(q);for(let[Dt,qt,Zt]of[["position",U,3],["normal",Et?.normalData??X,3],["section",Z,4],["color",K,3]])qt.length&&Jt.setAttribute(Dt,new ee(qt,Zt));Ie.length&&Pt.push(sm(Jt,Ie,Et?.clip)),rt.add(new he(Jt,Nt===P?L:y));continue}let te=new ls(Ot,Nt,ce.length);ce.forEach(([Jt,Ie],U)=>{te.setMatrixAt(U,Jt),te.setColorAt(U,Ie)}),rt.add(te)}rt.add(Rt.finish(),A.finish(),$.finish(e?Pt:null),tt.build(Y)),it.load(bt,Y.tokens.length,Y.encoder,Y.layers[0].store,H),pt.load(Y)}let I=new ha,Q=new ls(new Jr(.122),new Zs({emissive:528937,shininess:16,specular:1316642}),256),et=new he(new Jr(.235),new Bn({color:16777215,wireframe:!0}));et.visible=!1;let ct,st,Wt=[];function wt(Y,bt){ct=F1(Y,bt,i,it);let H=new Set;Y.forEach(({point:lt,stage:dt,bank:xt,rack:ot},nt)=>{let[Ct,$t,Ht]=lt,Bt=bt[dt][2];Q.setMatrixAt(nt,new ae().makeTranslation(Ct,$t,Ht)),Q.setColorAt(nt,new ut(Bt).multiplyScalar(.58));let ie=dt+"/"+xt;H.has(ie)||(Wt.push({rack:ot,stage:dt,color:Bt}),H.add(ie))}),e?st=b1(Q,Y.length):i.add(Q),i.add(et)}function Vt(Y,bt){s.updateMatrixWorld(),I.setFromCamera({x:Y/innerWidth*2-1,y:1-bt/innerHeight*2},s);let H=it.pick(I.ray);if(H)return H;let lt=pt.pick(I.ray);if(lt)return lt;let dt=ct.pick(I.ray);if(dt)return dt;let xt=I.intersectObject(Q,!1)[0];if(xt)return{entry:xt.instanceId};let ot=1/0,nt=null,Ct=Gt(),$t=[0,1,2].map(ie=>{let Me=I.ray.clone();return Me.origin.y-=z.getComponent(ie),Me}),Ht=new Set;for(let ie of ft){let Me=ie.caption.startsWith("Head "),Ye=Me?$t[ie.l]:I.ray;if(!Ye.intersectBox(ie.box,Ct))continue;let Ge=ie.contact?ie.contact(Ye):Ct.distanceTo(Ye.origin);if(Me){if(Math.floor((V.x-1)/4)===ie.l&&V.x!==ie.l*4+ie.head+1)continue;Ht.add(ie.l)}Ge<ot&&(ot=Ge,nt=ie.caption==="Mask"?tt.cellAt(ie.l,Ct):ie)}let Bt=nt?.caption.startsWith("Head ")?1/0:ot;for(let ie of Ht){let Me=$.intersect($t[ie],s.near,s.far,Bt,ie);Me&&(nt=Me,Bt=Me.d)}return $.crossHit(I.ray,s.near,s.far,Bt)??nt}let Kt;function mt(Y){Y!==Kt&&it.refresh(),Kt=Y,ct.mark(Y),Y&&et.position.set(...Y.point)}let Tt;function Qt(Y=-1,bt=!1){let H=Gt();Y>=0&&H.setComponent(Y,va(innerWidth/innerHeight<.76)),bt||matchMedia("(prefers-reduced-motion: reduce)").matches?(Tt=null,z.copy(H),it.refresh()):H.equals(Tt?.destination||z)||(Tt={start:performance.now(),from:z.clone(),destination:H})}function Xt(Y,bt,H,lt,dt){if(Tt){let nt=ge.smoothstep(Y-Tt.start,0,1100);z.lerpVectors(Tt.from,Tt.destination,nt),it.refresh(),nt>=1&&(Tt=null)}if(d){let{start:nt,a:Ct,from:$t,target:Ht,offset:Bt}=d,ie=Math.min(1,Math.max(0,(Y-nt)/1200)),Me=ie*ie*(3-2*ie);r.target.lerpVectors($t,Ht,Me);let Ye=new Ke().setFromUnitVectors(Ct.clone().normalize(),Bt.clone().normalize());s.position.copy(Ct).applyQuaternion(new Ke().slerp(Ye,Me)).setLength(Ct.length()*(1-Me)+Bt.length()*Me).add(r.target),ie===1&&(d=null)}r.update(),s.updateMatrixWorld();let xt=Math.hypot(s.position.y,s.position.z);D.opacity=.019+.054*ge.smoothstep(xt,1,9),pt.animate(Y);let ot=ct.tick(s,Y);et.visible=!!Kt&&!ot,it.render(Y,bt,H,gt,M(),e,lt,dt)}return{interrupt(){d=null},scope(Y){W.value!==Y&&(W.value=Y,it.refresh())},locate:Op(i,it),gates:pt.set,subject:pt.subject,selectSource:pt.source,selectChannel:pt.channel,expand:Qt,selectEdge(Y=-1,bt=-1,H=-1,lt=-1){let dt=Y<0||bt<0?0:Y*4+bt+1;V.x===dt&&V.y===H&&V.z===lt||(V.set(dt,H,lt),pt.edge(),it.refresh())},compose:b,outline:fe,install:wt,dock(Y,bt){ct.show(Y,bt)},pick:Vt,highlight:mt,frame:Xt,build:B,fly:w,resize(){E(),it.refresh(matchMedia("(prefers-reduced-motion: reduce)").matches)},camera:s,controls:r,renderer:t,release:it.release,recover(Y){for(let bt of[d,Tt,p])bt&&(bt.start+=Y);pt.delay(Y),ct.delay(Y),it.restore(),E()},quality(Y){f=Y,it.quality(Y==="Cinematic"?1:Y==="Performance"?.54:e?.58:1,Y==="Auto"),E()}}}function wm(n,t){let e=new Set,i=0,s=[],r=0,o=(p,v,b)=>Math.min(b,Math.max(v,p)),a=p=>p.target.matches("input,select,textarea");function l(p,v){let b=h.querySelector("#packetLane");if(!b||h.hidden)return!1;v&&b.options.length>1&&(b.selectedIndex=o(b.selectedIndex+v,0,b.options.length-1),b.dispatchEvent(new Event("change")));let M=[...h.querySelectorAll("#flowCells button")],E=M.findIndex(S=>S.getAttribute("aria-pressed")==="true"),w=M[o(E+p,0,M.length-1)];if(w){p&&w.click(),w.focus({preventScroll:!0});let S=w.getBoundingClientRect();(S.top<h.querySelector(".row").getBoundingClientRect().bottom||S.bottom>h.getBoundingClientRect().bottom)&&w.scrollIntoView({block:"center",behavior:"instant"})}return!0}addEventListener("keydown",p=>{if(p.target.closest("dialog")||a(p)||p.metaKey||p.altKey||p.ctrlKey||p.defaultPrevented)return;let v=p.key.toLowerCase();if(v==="m"&&!p.repeat){p.preventDefault(),t.map();return}if(t.board()?.key(p.key)){p.preventDefault();return}if(v.startsWith("arrow")&&p.target.closest("#signal")&&l(+(v==="arrowright")-+(v==="arrowleft"),+(v==="arrowdown")-+(v==="arrowup"))){p.preventDefault();return}(v.startsWith("arrow")||"wasdqe".split("").includes(v))&&(p.preventDefault(),e.add(v)),!p.repeat&&(v==="home"&&t.home(),v==="i"&&t.inspect(),v==="t"&&t.tour(),(v==="["||v==="]")&&t.step(v==="["?-1:1))}),addEventListener("keyup",p=>e.delete(p.key.toLowerCase())),addEventListener("blur",()=>e.clear());let c=document.querySelector("#mini"),h=document.querySelector("aside"),d=document.querySelector("#cursor");c.onclick=p=>{if(!p.detail)return t.map();let v=c.querySelector("svg").getBoundingClientRect(),b=o((p.clientX-v.left)/v.width,0,1),M=o((p.clientY-v.top)/v.height,0,1),E=c.classList.contains("pair"),w=E?M<.37?"encoder":M<.6?"cross":null:null;t.jump(b*32-16,(E?M*2-1:M)*10-5,w)};let{camera:f,controls:u}=n,m=new fi,x=document.getElementById("snapshot");function g(p){if(x.open){e.clear();let P=navigator.getGamepads?.()?.find(Boolean)?.buttons.map(D=>D.pressed)??[];P[1]&&!s[1]&&x.close(),P[0]&&!s[0]&&document.activeElement?.click();let L=Number(P[13]&&!s[13])-Number(P[12]&&!s[12]);if(L){let D=[...x.querySelectorAll("button,input:not(:disabled)")];D[(D.indexOf(document.activeElement)+D.length+L)%D.length]?.focus()}s=P,i=p;return}let v=Math.min(.05,(p-i)/1e3);i=p;let b=navigator.getGamepads?.()?.find(Boolean),M=P=>Math.abs(b?.axes[P])>.18?b.axes[P]:0,E=P=>Number(e.has(P)),w=E("d")-E("a")+M(0),S=E("w")-E("s")-M(1),T=E("e")-E("q")+(b?.buttons[7]?.value||0)-(b?.buttons[6]?.value||0),y=E("arrowright")-E("arrowleft")+M(2),_=E("arrowdown")-E("arrowup")+M(3);if(b){let P=b.buttons.map(D=>D.pressed),L=D=>P[D]&&!s[D];if(L(2))t.map();else if(L(9))t.home();else if(t.board())t.board().pad(L);else if(!h.hidden&&h.querySelector("#matches")){if(L(1)&&t.close(),L(12)||L(13)||L(0)){let D=Array.from(h.querySelectorAll(".result")),F=D.indexOf(document.activeElement),N=L(0)?Math.max(F,0):F<0?0:o(F+(L(12)?-1:1),0,D.length-1);L(0)?D[N]?.click():D[N]?.focus()}}else{if(!h.hidden){if(h.querySelector("#packetLane")){let D=Number(L(15))-Number(L(14)),F=Number(L(13))-Number(L(12));(D||F)&&l(D,F)}else h.scrollTop+=((P[13]?1:0)-(P[12]?1:0))*v*415;h.querySelector(".neighbors")&&(L(14)||L(15))&&t.step(L(14)?-1:1)}if(L(0)){let D=h.hidden?null:h.querySelector("#source-record");D?(D.open=!D.open,D.open&&D.scrollIntoView({block:"center"})):!h.hidden&&h.querySelector("#resumeSignal")?h.querySelector("#resumeSignal").click():t.inspect()}L(1)&&t.close(),L(3)&&t.tour(),(L(4)||L(5))&&t.step(L(4)?-1:1)}s=P}else s=[];if(w||S||T||y||_){n.interrupt();let P=Gt(w,T,-S).applyQuaternion(f.quaternion).multiplyScalar(v*7);u.target.add(P),f.position.add(P),(y||_)&&(m.setFromVector3(f.position.clone().sub(u.target)),m.theta-=y*v*1.55,m.phi=o(m.phi+_*v*1.55,.025,Math.PI-.025),f.position.setFromSpherical(m).add(u.target)),u.update()}let A=!!(w||S||T||y||_);if(document.body.classList.contains("riding")||!h.hidden)return A;let R=u.target;r=Math.atan2(f.position.x-R.x,f.position.z-R.z)*180/Math.PI;let C="translate("+o(80+R.x*5,3,157)+" "+o(c.classList.contains("pair")?37.5+R.z*(25/11):25+R.z*5,3,47)+") rotate("+-r+")";return d.getAttribute("transform")!==C&&d.setAttribute("transform",C),A}return g}function Tm(n,t="Forward pass"){let{cfg:e,tokens:i,ranking:s,layers:r,encoder:o}=n,a=o?Aa(n,!0):[],l=Aa(n),c=[...a,...l],h=[],d=0;function f(m,x,g,p,v,b,M){let E=c.slice(d,d+p);d+=p;let w=c[d];h.push({stage:m,title:x,caption:g,block:v,view:b,key:M,operations:E,next:w?.source===E.at(-1).source?w:null})}let u=m=>(100*m).toFixed(2)+"%";if(o){f(0,"Encode the source",o.tokens.length+" source tokens enter a bidirectional stack. Each token gets a 16-channel embedding. The decoder will read the encoded sequence after its own self-attention.",2,void 0,"source");for(let m=0;m<3;m++){let x=o.tokens.length-1,g=xi(n,!1,m,0,0,x),p=x===0?"There is only one source token, so it gets all the weight.":"The first query can read later tokens. In H1, source key "+(x+1)+" receives "+u(g.weights[x])+" of its attention.";f(0,"Encoder block "+(m+1),p+(m===2?" The final norm prepares the source memory.":" The weighted values feed the residual path and the gated MLP."),m===2?9:8,m+1,"encoder",x)}}f(1,"From words to vectors",(i.length===1?"One token enters.":i.length+" tokens enter in parallel.")+" Each lane carries a 16-channel embedding. "+(e.checkpoint==="Trained"?"This decoder learned from 76 short sentences.":"The decoder starts from seeded weights."),1),f(2,e.position,e.position==="RoPE"?"The input stays unchanged. Each attention block rotates query and key pairs so their dot products can depend on relative position.":e.position==="None"?"No position signal is added. The causal mask still limits each query to its prefix.":"Each channel adds a sinusoid to its embedding. Pairs of channels share a frequency, with a quarter turn between them.",1);for(let m=0;m<3;m++){let x=m+1,g=r[m].rows.at(-1),p=r[m].cache.at(-1).pre,v=g.heads[0],b=v.weights.indexOf(Math.max(...v.weights));if(f(3,e.norm+" gate",e.norm==="LayerNorm"?"The last token has mean "+p.mean.toFixed(3)+" and variance "+p.variance.toFixed(3)+". Center its channels and divide by \u221A(variance + \u03B5).":"The last token has RMS "+p.rms.toFixed(3)+". Scale each token by 1 / \u221A(mean square + \u03B5). The skip path keeps the original vector.",1,x),f(5,"Inside the KV vault",(e.attention==="MLA"?"A four-channel latent reconstructs each head\u2019s key and value.":e.attention+" stores "+n.groups+" key\u2013value "+(n.groups===1?"pair":"pairs")+" per token.")+" This block allocates "+r[m].store.bytes+" bytes in "+e.precision+". The next token can reuse these records.",1,x),f(4,"Four attention heads","Divide the dot products by \u221A4, mask "+(e.mask==="Causal"?"future positions":"future positions and keys outside the last four positions")+", then apply softmax. H1\u2019s strongest weight for the last query is "+u(v.weights[b])+" at K"+(b+1)+".",2,x,void 0,b),f(6,"Add the attention update","Project the four concatenated head outputs and add the result to the incoming stream. For the final token, channel 1 becomes "+g.selfResidual[0].toFixed(3)+".",1,x),o){let M=xi(n,!0,m,-1,0);f(4,"Cross-attention","The decoder reads the source memory. In H1 the final query gives source key "+(M.k+1)+" a weight of "+u(M.weights[M.k])+". Add the projected value mixture to the stream.",3,x,"cross",M.k)}f(7,e.mlp==="MoE"?"Route to expert "+(g.expert+1):"Expand and gate","Normalize again. Expand 16 channels to 32. Multiply SiLU(gate) by up, project down to 16"+(e.mlp==="MoE"?", scale by the selected router probability":"")+" and add the residual.",3,x)}if(f(8,"Predict the next token","Normalize the last state and project to logits. Softmax at temperature "+e.temperature.toFixed(2)+" gives \u201C"+s[0].token+"\u201D "+u(s[0].p)+". Finish to sample from all 19 words.",3),d!==c.length)throw new Error("Forward pass and tour disagree");return t==="Attention"?h.filter(m=>[2,3,4,5,6].includes(m.stage)&&(!m.block||m.block===1)):t==="Generation"?h.filter(m=>[1,5,7,8].includes(m.stage)&&(!m.block||m.block===3)):h}function bo(n,t){let e=n.operations,i=Math.min(.999999,Math.max(0,t))*e.length,s=Math.floor(i),r=e[s],o=e[s+1]||n.next||r,a=i-s;return{step:r,phase:a,guided:!0,x:r.x+a*(o.x-r.x)}}function Em({model:n,fly:t,reset:e,release:i,complete:s,openTensor:r,closeTensor:o}){let a=P=>document.getElementById(P),l=typeof SpeechSynthesisUtterance=="function"&&window.speechSynthesis,c=[],h=0,d=0,f=0,u=!1,m=!1,x,g,p,v=0;function b(){!m||!l||(l.cancel(),l.paused&&l.resume())}function M(){if(!m||!l)return;l.cancel();let P=new SpeechSynthesisUtterance(c[h].title+". "+c[h].caption);P.lang="en-US",l.speak(P)}function E(){if(!c.length)return;let P=performance.now();if(g)return C(!0);u?(d=P-v,u=!1,m&&l.paused?l.resume():M()):(u=!0,m&&l.speaking&&l.pause()),a("pause").textContent=u?"Play":"Pause"}function w(P){if(P>=c.length){let D=c.at(-1).stage===8;S(),D&&s();return}b(),h=Math.max(0,P);let L=c[h];a("story").textContent=L.caption,a("storytitle").textContent=L.title,a("counter").textContent=h+1+" / "+c.length+(L.block?" \xB7 Block "+L.block:""),a("back").disabled=!h,a("next").textContent=h===c.length-1?"Finish":"Next \u2192",f=Math.max(6800,L.caption.split(" ").length*375),d=performance.now(),v=0,y(bo(L,0).step),t(L),u||M()}function S(){c.length&&(b(),g&&R(),c=[],p=null,x=null,a("narrator").hidden=!0,a("tour").textContent="Start tour",i())}function T(){e(),c=Tm(n(),a("route").value),p=c.flatMap(P=>P.operations),u=matchMedia("(prefers-reduced-motion: reduce)").matches,a("pause").textContent=u?"Play":"Pause",a("narrator").hidden=!1,a("tour").textContent="End tour",w(0)}function y(P){if(x===P)return;x=P;let D=P.values.at(-1)||(P.label==="Logits"?n().logits:n().probabilities);a("operation").textContent=P.label.split(" \xB7 ").slice(P.source?1:0).join(" \xB7 ").replace(/^Block \d · /,""),a("operation").title=P.label;let F=a("traceValues");F.replaceChildren();for(let N of D){let z=document.createElement("i");z.style.backgroundColor=N<0?"#ff558e":"#50f9d7",z.style.opacity=.26+.74*Math.abs(Math.tanh(N)),z.style.height=(.38+.62*Math.abs(Math.tanh(N)))*100+"%",F.append(z)}}function _(){if(c.length){if(g)return C(!0);u||E(),a("narrator").inert=!0,g=r(A,()=>C(!0)),t(c[h]),g(bo(c[h],v/f),p,n())}}function A(P){let L=bo(c[h],v/f).step,D=p[p.indexOf(L)+P];if(!D)return;let F=c.findIndex(V=>V.operations.includes(D));F!==h&&w(F);let N=c[h].operations;v=(N.indexOf(D)+.35)*f/N.length;let z=bo(c[h],v/f);y(z.step),g(z,p,n())}function R(){g=null,o(),a("narrator").inert=!1}function C(P=!1){g&&(R(),t(c[h]),P&&E(),a("pause").focus({preventScroll:!0}))}return a("tourActivity").onclick=_,a("route").onchange=T,a("tour").hidden=!1,a("tour").onclick=()=>c.length?S():T(),a("back").onclick=()=>w(h-1),a("next").onclick=()=>w(h+1),a("pause").onclick=E,a("voice").hidden=!l,a("voice").onclick=()=>{m&&b(),m=!m,a("voice").setAttribute("aria-pressed",m),m&&M()},{end:S,pause:E,active:()=>c.length>0,reading:()=>!!g,inspect:_,back:C,step:P=>g?A(P):w(h+P),refocus(){t(c[h]),g?.highlight?.()},delay(P){c.length&&!u&&(d+=P)},tick(P){if(!c.length||(P-d>=f&&!u&&(!m||!l?.speaking)&&w(h+1),!c.length))return null;u||(v=Math.max(0,Math.min(f,P-d)));let L=v/f,D=bo(c[h],L);y(D.step);let F="scaleX("+L+")";return a("stopProgress").style.transform!==F&&(a("stopProgress").style.transform=F),D}}}var we=n=>n===-1/0?"\u2212\u221E":n.toFixed(4);function zt(n,t,e=-1){return"<dt>"+n+'</dt><dd class="tensor">'+t.map((i,s)=>"<span "+(e===s?'class="term" ':"")+'title="['+s+"] "+i+'" style="background:rgba('+(i>=0?"52,220,194":"229,112,168")+","+(.08+.36*Math.abs(Math.tanh(i)))+')">'+we(i)+"</span>").join("")+"</dd>"}function So(n,t){return"<dt>"+n+"</dt><dd>\u03BC "+we(t.mean)+" \xB7 \u03C3\xB2 "+we(t.variance)+" \xB7 RMS "+we(t.rms)+"</dd>"+zt("Normalized",t.output)}function Am(n,t,e=0,i=n.tokens.length-1,s=0,r="Attention",o=-1,a=()=>{},l=()=>{},c=()=>{},h=()=>{},d=()=>{}){let f=["Input","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Quantization","Training",...n.encoder?["Encoder","Cross-attention"]:[]];t("Tensor inspector",'<div class="pickers"><select id="layer" aria-label="Block"></select><select id="token" aria-label="Token"></select><select id="head" aria-label="Head"></select></div><select id="section" aria-label="Operation"></select><select id="sourceToken" aria-label="Source token" hidden></select><select id="originKey" aria-label="Source key" hidden></select><select id="candidate" aria-label="Predicted token" hidden></select><select id="scalar" hidden aria-label="Stored scalar"></select><select id="neuron" hidden aria-label="Hidden neuron"></select><select id="channel" hidden aria-label="Residual channel"></select><dl id="data"></dl><small>'+n.cfg.checkpoint+" decoder \xB7 \u03B5 = 0.00001 \xB7 hover a value for full precision.</small>");let u=(F,N,z)=>{let V=document.getElementById(F);return N.forEach(W=>V.add(new Option(W))),V.selectedIndex=z,V.onchange=()=>{o=-1,D()},V},m=u("layer",["Block 1","Block 2","Block 3"],e),x=u("token",n.tokens.map((F,N)=>N+1+" \xB7 "+F),i),g=u("head",["Head 1","Head 2","Head 3","Head 4"],s),p=u("section",f,Math.max(0,f.indexOf(r))),v=n.encoder?.tokens||[],b=v.length-1,M=F=>v[F]!==void 0?F:b,E=u("originKey",v.map((F,N)=>"Key "+(N+1)+" \xB7 "+F),M(o?.key)),w=u("sourceToken",(n.encoder?.tokens||[]).map((F,N)=>"Source "+(N+1)+" \xB7 "+F),M(r==="Encoder"?o?.query:o?.key));["Encoder","Cross-attention"].includes(r)&&(o=-1);let S=u("candidate",n.ranking.map(F=>F.token+" \xB7 "+(100*F.p).toFixed(3)+"%"),r==="Output"?Math.max(0,o):0),T=n.layers[0].store.width,y=r==="Quantization"?o:null,_=u("scalar",["Largest absolute error",...Array.from({length:T},(F,N)=>n.cfg.attention==="MLA"?"Latent "+(N+1):(N<T/2?"Key ":"Value ")+(N%(T/2)+1))],Math.min(T,(y?.scalar??-1)+1)),A=y?.bit??-1;r==="Quantization"&&(o=-1);let R=r==="Feed-forward",C=R?o?.index??(o>=32?o-32:0):0,P=u("neuron",Array.from({length:32},(F,N)=>"Neuron "+(N+1)),R?o?.neuron??(o>=0&&o<32?o:pl(n.layers[e].rows[i],o>=32?C:-1)):0),L=u("channel",Array.from({length:16},(F,N)=>"Channel "+(N+1)),["Input","Normalization","Residual"].includes(r)?Math.max(0,o):C);(["Output","Input","Normalization","Residual"].includes(r)||R)&&(o=-1);function D(){S.hidden=p.value!=="Output",l(p.value==="Output"?S.selectedIndex:-1),m.disabled=["Output","Training"].includes(p.value),m.disabled&&(m.selectedIndex=2,x.selectedIndex=n.tokens.length-1),E.hidden=p.value!=="Encoder",w.setAttribute("aria-label",p.value==="Encoder"?"Encoder query":"Source key"),w.hidden=!["Encoder","Cross-attention"].includes(p.value),x.disabled=p.value==="Encoder"||m.disabled,g.disabled=!["Attention","Position","KV cache","Cross-attention","Encoder"].includes(p.value);let F=x.selectedIndex,N=g.selectedIndex,z=m.selectedIndex;_.hidden=p.value!=="Quantization",P.hidden=p.value!=="Feed-forward",L.hidden=P.hidden&&!["Input","Normalization","Residual"].includes(p.value),p.value==="Quantization"?(A>=n.layers[z].store.bits&&(A=-1),c(z,F,_.selectedIndex-1,A,p.value)):p.value==="KV cache"?c(z,F,N,-1,p.value):L.hidden?c():c(z,F,L.selectedIndex,P.hidden?-1:P.selectedIndex,p.value);let{cache:V,rows:W}=n.layers[z],j=W[F],{pre:it,Q:pt}=V[F],rt=j.heads[N],$=z?n.layers[z-1].rows[F].output:n.input[F],tt=n.cfg.norm,yt=()=>{if(V[F].latent)return"One latent vector is shared by H1, H2, H3 and H4. Each head reconstructs its own key and value.";let J=j.heads.flatMap((ft,O)=>ft.group===rt.group?["H"+(O+1)]:[]);return"Head "+(N+1)+" reads KV group "+(rt.group+1)+(J.length===1?" exclusively":", shared by "+J.join(" + "))+"."},St="";switch(p.value){case"Encoder":case"Cross-attention":{let J=p.value==="Cross-attention",ft=J?F:w.selectedIndex,O=J?w.selectedIndex:E.selectedIndex,_t=xi(n,J,z,ft,N,O),At=_t.weights[O],Lt=_t.scores[O],Ut=_t.weights.reduce((Pt,gt)=>Pt+gt,0);if(d(J,z,ft,N,O),St='<dt id="sourceRead">H'+(N+1)+" \xB7 Q"+(ft+1)+" \u2192 K"+(O+1)+" \xB7 "+(100*At).toFixed(3)+"%</dt><dd>"+(J?"A target query reads every source position. This projection uses four KV heads.":n.cfg.attention==="MLA"?"Each source query can read earlier and later positions. All four heads reconstruct keys and values from the shared latent.":"Each source query can read earlier and later positions. KV group "+(_t.group+1)+" of "+n.encoder.groups+".")+" The highlighted beam carries the chosen key\u2019s weight. Faint lines mark the strongest key at each other head. The four bars show the signed value mixture, with mint above zero and pink below.</dd>"+zt(J?"Decoder Q":"Source query",_t.Q)+zt("Encoder K",_t.K)+zt("Encoder V",_t.V)+zt("Products / \u221A4",_t.scaled)+zt("QK\u1D40 / \u221A4",_t.scores,O)+"<dt>Score = "+we(Lt)+" \xB7 softmax sum = "+we(Ut)+"</dt>"+zt(J?"Weights over source":"Bidirectional weights",_t.weights,O)+zt("Weighted V from K"+(O+1),_t.contribution)+zt("Value mixture",_t.value),J)St+=zt("Source memory at K"+(O+1),n.encoder.context[O])+So(tt+" before cross-attention",j.cross.pre)+zt("Cross update",j.cross.update)+zt("Residual",j.residual);else{let Pt=n.encoder.layers[z],gt=Pt.rows[ft];St+=zt("Source embedding",n.encoder.embeddings[ft])+zt("Position offset",n.encoder.offsets[ft])+zt("Encoder input",n.encoder.input[ft])+So(tt+" before source attention",Pt.cache[ft].pre)+zt("After attention",gt.residual)+So(tt+" before source MLP",gt.post)+zt("SiLU(gate) \u2299 up",gt.product)+zt("MLP update",gt.down)+zt("Block output",gt.output)+zt("Final source memory",n.encoder.context[ft])}break}case"Position":{St="<dt>"+n.cfg.position+" \xB7 position "+F+"</dt>",n.cfg.position==="RoPE"?St+="<dd>Each hand shows the angle of one query and key pair. Mint is the first pair, violet the second. Values use zero-based positions and radians.</dd>"+zt("Pair angles \xB7 radians",Ki(4,F))+zt("Q before rotation",V[F].q0[N])+zt("Q after rotation",pt[N])+zt("K before rotation",V[F].k0[rt.group])+zt("K after storage",V[F].K[rt.group]):St+="<dd>"+(n.cfg.position==="None"?"No sinusoidal offsets or rotations are applied.":"Each spoke shows one of sixteen sine and cosine offsets. Mint is positive and rose is negative.")+"</dd>"+zt("Token embedding",n.embeddings[F])+zt("Position offset",n.offsets[F])+zt("Embedding + offset",n.input[F]);break}case"Input":{let J=L.selectedIndex,ft=Math.max(0,n.tokenCount-n.tokens.length),O=n.embeddings[F][J],_t=n.offsets[F][J];St="<dt>"+(n.tokenCount?"Token "+(ft+F+1)+" of "+n.tokenCount+(ft?" \xB7 "+ft+" earlier tokens omitted":""):"Empty prompt \xB7 \u2205 placeholder")+"</dt><dd>Position "+F+" \xB7 Channel "+(J+1)+'</dd><dd id="lookup">E '+O.toFixed(6)+" + P ("+_t.toFixed(6)+") = "+n.input[F][J].toFixed(6)+"</dd><dd>"+(n.cfg.position==="Sinusoidal"?"The sinusoidal position vector is added before the first block.":n.cfg.position==="RoPE"?"RoPE rotates queries and keys inside attention. The input offset is zero.":"Position is disabled. The input offset is zero.")+"</dd>"+zt("Token embedding E",n.embeddings[F],J)+zt("Position offset P",n.offsets[F],J)+zt("Embedding input \xB7 "+n.cfg.position,n.input[F],J)+zt("Block input",$,J)+"<dt>Reading the columns</dt><dd>One column per token. Longer bars show larger embedding magnitudes. Mint is positive and rose is negative. The first channel is at the top.</dd><dd>This demo groups consecutive letters and digits, splits punctuation into separate tokens and ignores spaces. It keeps the last 16 tokens. Known inputs ignore case. "+(n.cfg.checkpoint==="Trained"?"The decoder learned 20 word vectors. Unseen tokens keep a fixed initial vector for each spelling.":"The demo uses a fixed initial vector for each spelling.")+"</dd>";break}case"Normalization":{let J=L.selectedIndex,ft=tt==="LayerNorm"?it.mean:0,O=Math.sqrt((tt==="LayerNorm"?it.variance:it.rms*it.rms)+1e-5);St="<dt>"+tt+" \xB7 channel "+(J+1)+"</dt><dd id='normEquation'>("+we($[J])+" \u2212 "+we(ft)+") / "+we(O)+" = "+we(it.output[J])+"</dd><dd>Violet shows the input and mint shows the result. The orange line marks the mean for LayerNorm. Values are rounded for display.</dd>"+zt("Pre-attention input",$)+So("Pre-attention \xB7 "+tt,it)+So("Pre-MLP \xB7 "+tt,j.post);break}case"Training":St=t1(n,zt);break;case"Quantization":{let J=n.layers[z],{store:ft}=J,{d:O,binary:_t,raw:At,packet:Lt,pageByte:Ut,name:Pt,maximum:gt,rmse:Yt,errors:de,reference:fe}=cl(J,F,_.selectedIndex-1),B=et=>et.toPrecision(7),I=A<0?"Choose a bit to trace it.":go(ft,A)+" \xB7 bit "+(ft.bits-1-A)+" = "+_t[A],Q=O%2?"upper":"lower";St="<dt>"+(ft.precision==="FP8"?"FP8 \xB7 E4M3FN":ft.precision)+" \xB7 "+Pt+'</dt><dd id="quantEquation">Before storage '+B(fe[O])+"<br>"+(ft.header?(ft.precision==="FP8"?al(Lt.codes[O]):Lt.codes[O])+" \xD7 "+B(Lt.scale)+" = ":"Stored ")+B(Lt.values[O])+"<br>Signed error "+B(de[O])+'</dd><dd id="bits" data-bit="'+A+'">'+[..._t].map((et,ct)=>'<button data-kind="'+go(ft,ct)+'" aria-pressed="'+(A===ct)+'" aria-label="'+go(ft,ct)+" bit "+(ft.bits-1-ct)+" equals "+et+'">'+et+"</button>").join("")+'</dd><dd id="bitDetail">'+I+"<br>Page "+(1+Math.floor(F/ft.pageSize))+" \xB7 byte offset "+Ut+(ft.bits===4?" \xB7 "+Q+" half of 0x"+At.toString(16).padStart(2,"0"):ft.bits===32?" \xB7 little-endian storage":"")+"</dd><dd>Largest error "+B(gt)+" \xB7 RMS error "+B(Yt)+" over "+fe.length+" stored values.</dd><dd>Blue shows the original magnitude and amber the stored magnitude. Rose lamps mark negative values. Read the dial clockwise from the top. Rose is the sign, gold the exponent, blue the fraction and mint the remaining integer bits. A raised light is a one.</dd>"+zt("Before storage",fe,O)+zt("After storage",Lt.values,O)+zt("Signed errors",de,O);break}case"KV cache":{let J=n.layers[z].store,ft=Sa(J,F);St="<dt>"+n.cfg.layout+" \xB7 "+n.cfg.precision+"</dt><dd>Page "+(1+Math.floor(F/J.pageSize))+" of "+J.pages.length+" \xB7 slot "+(F%J.pageSize+1)+" of "+J.pageSize+"<br>"+J.bytes+" bytes in this block \xB7 "+n.reuse+" prefix tokens reused</dd><dd id='occupancy'>"+J.count+" / "+J.pageSize*J.pages.length+" slots \xB7 "+J.count*J.stride+" B used \xB7 "+(J.bytes-J.count*J.stride)+" B padding</dd><dd>"+yt()+(V[F].latent?" Amber lamps show the latent channels.":" Blue lamps show keys and violet lamps show values.")+" Each lamp gets brighter with magnitude.</dd>",J.header&&(St+="<dt>Per-token scale</dt><dd>"+ft.scale+"</dd>"+zt(J.precision==="FP8"?"E4M3FN \xB7 unsigned bytes":"Signed codes",ft.codes)),St+=zt(V[F].latent?"Latent KV":"All keys, then values",ft.values)+zt("Head key",V[F].K[rt.group])+zt("Head value",V[F].V[rt.group]);break}case"Attention":{let J=rt.group;St="<dt>"+n.cfg.attention+" \xB7 "+n.cfg.mask+(V[F].latent?" \xB7 H"+(N+1)+" reconstruction":" \xB7 KV group "+(J+1))+"</dt><dd>"+yt()+"</dd><dd>"+n.reuse+" cached prefix tokens reused</dd>"+(n.cfg.position==="RoPE"?zt("Q before RoPE",V[F].q0[N])+zt("K before RoPE",V[F].k0[J])+zt("Rotation angles \xB7 radians",Ki(4,F)):"")+zt("Q \xB7 query",pt[N])+zt("K \xB7 this token",V[F].K[J])+zt("V \xB7 this token",V[F].V[J])+(V[F].latent?zt("Latent KV",V[F].latent):"")+zt("QK\u1D40 / \u221A4",V.map(ft=>dn(pt[N],ft.K[J])/2))+zt("After mask",rt.scores)+zt("Softmax weights",rt.weights)+zt("\u03A3 weight \xD7 V",rt.value)+zt("Concatenate heads \xB7 project",j.attention);break}case"Residual":{let J=L.selectedIndex,ft=(O,_t,At)=>we(O[J])+" + ("+we(_t[J])+") = "+we(At[J]);St="<dt>Channel "+(J+1)+' \xB7 residual additions</dt><dd id="residualEquation">Self \xB7 '+ft($,j.attention,j.selfResidual)+(j.cross?"<br>Cross \xB7 "+ft(j.selfResidual,j.cross.update,j.residual):"")+"<br>MLP \xB7 "+ft(j.residual,j.down,j.output)+"</dd><dd>Each strand carries one channel. Height at a junction gives its value on a shared scale. Amber, rose and violet show the attention, cross-attention and feed-forward updates.</dd>"+zt("x",$,J)+zt("Attention",j.attention,J)+zt("x + self-attention",j.selfResidual,J)+(j.cross?zt("Cross update",j.cross.update,J)+zt("r after cross-attention",j.residual,J):"")+zt("MLP",j.down,J)+zt("y = r + MLP",j.output,J);break}case"Feed-forward":{let J=P.selectedIndex,ft=L.selectedIndex,O=j.downWeights[ft],_t=O.map((Ut,Pt)=>Ut*j.product[Pt]),At=j.gate[J],Lt=At/(1+Math.exp(-At));St="<dt>"+n.cfg.mlp+" \xB7 neuron "+(J+1)+" \u2192 channel "+(ft+1)+'</dt><dd id="mlpEquation">SiLU('+we(At)+") = "+we(Lt)+"<br>"+we(Lt)+" \xD7 "+we(j.up[J])+" = "+we(j.product[J])+"<br>\xD7 W\u2193 = "+we(j.product[J])+" \xD7 "+we(O[J])+" = "+we(_t[J])+'<br><span id="routedTerm" title="'+_t[J]*j.routing[j.expert]+'">N'+(J+1)+" \u2192 C"+(ft+1)+" \xB7 "+we(_t[J])+" \xD7 "+we(j.routing[j.expert])+" = "+we(_t[J]*j.routing[j.expert])+"</span><br>\u03A3\u2083\u2082 \xD7 route = "+we(dn(O,j.product))+" \xD7 "+we(j.routing[j.expert])+" = "+we(j.down[ft])+"</dd><dd>One routed term feeds the selected channel. The last line sums all 32 terms with the same route weight. Height scales by the peak magnitude of each bank. A rose base marks a negative value.</dd>"+(j.routing.length>1?zt("Router \xB7 expert "+(j.expert+1),j.routing,j.expert):"")+zt("Gate",j.gate,J)+zt("Up",j.up,J)+zt("SiLU(gate) \u2299 up",j.product,J)+zt("Down row \xB7 weights",O,J)+zt("Terms before routing",_t,J)+zt("Down \xB7 weighted output",j.down,ft);break}case"Output":{let J=n.ranking[S.selectedIndex],ft=n.vocab.indexOf(J.token),O=n.unembedding[ft].map((_t,At)=>_t*n.final.output[At]);St="<dt>Unembedding \xB7 "+J.token+"</dt><dd id='logit'>Logit "+we(J.logit)+" \xB7 T "+n.cfg.temperature.toFixed(2)+" \xB7 softmax(logits / T) \u2192 "+(100*J.p).toFixed(3)+"%</dd>"+zt("W \xD7 final state \xB7 16 terms",O)+"<dd>Sum the 16 terms to get this logit. Each column of the projection wall represents one token, ranked left to right from the input side.</dd><dt>Probability tower \xB7 rank "+(S.selectedIndex+1)+"</dt><dd>The line connects this word to its projection column. Above the plinth, height is proportional to "+(n.heightScale==="Linear"?"p, the sampling probability.":"\u221Ap, the square root of the sampling probability. This makes small values easier to see.")+" The tallest word sets the scale. The sampler always uses p.</dd>"+So("Final token \xB7 "+tt,n.final)+zt("Unembedding row",n.unembedding[ft])+"<dt>Vocabulary \xB7 logit \xB7 probability</dt>"+n.ranking.map((_t,At)=>'<button class="prob" aria-pressed="'+(At===S.selectedIndex)+'" style="--p:'+_t.p*100/n.ranking[0].p+'%"><b>'+_t.token+"</b><span>"+we(_t.logit)+"</span><span>"+(100*_t.p).toFixed(3)+"%</span></button>").join("");break}}p.value==="Attention"?a(z,N,F,o):a();let Rt=document.getElementById("data");if(Rt.innerHTML=St,p.value==="Training"&&xl(document.getElementById("trainingControls"),n,J=>{let ft=document.activeElement?.id;h(J),D(),ft&&document.getElementById(ft)?.focus({preventScroll:!0})},!0),p.value==="Quantization"&&Rt.querySelectorAll("#bits button").forEach((J,ft)=>J.onclick=()=>{A=ft,D(),Rt.querySelectorAll("#bits button")[ft].focus({preventScroll:!0})}),p.value==="Output"&&Rt.querySelectorAll(".prob").forEach((J,ft)=>J.onclick=()=>{S.selectedIndex=ft,D(),S.closest("aside").scrollTop=0}),p.value==="Attention"){let J=document.createElement("div");if(J.className="heat",J.style.setProperty("--n",W.length),W.forEach((ft,O)=>ft.heads[N].weights.forEach((_t,At)=>{let Lt=document.createElement("button");Lt.style.background=_t?"rgba(83,242,216,"+(.12+_t*.88)+")":"#472838",Lt.title="Query "+(O+1)+" \u2192 key "+(At+1)+" \xB7 "+_t,Lt.setAttribute("aria-label",Lt.title),Lt.onclick=()=>{x.selectedIndex=O,o=At,D()},O===F&&(Lt.style.outline="1px solid white"),O===F&&At===o&&Lt.classList.add("chosen"),J.append(Lt)})),Rt.insertAdjacentHTML("afterbegin",'<dt>Queries \u2193 \xB7 keys \u2192</dt><dd id="edge">Select a square. Rose means masked.</dd>'),Rt.firstChild.after(J),o>=0){let ft=document.getElementById("edge"),O=V[o],_t=dn(pt[N],O.K[rt.group])/2;ft.textContent="Q"+(F+1)+" \u201C"+n.tokens[F]+"\u201D \u2192 K"+(o+1)+" \u201C"+n.tokens[o]+"\u201D \xB7 "+we(_t)+(rt.weights[o]===0?" \xB7 masked to \u2212\u221E":"")+" \xB7 "+(100*rt.weights[o]).toFixed(3)+"%",ft.insertAdjacentHTML("afterend",zt("Selected key",O.K[rt.group])+zt("V \xD7 attention weight",O.V[rt.group].map(At=>At*rt.weights[o])))}}}D()}var G=n=>document.querySelector(n),Ox={search:"M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",settings:"M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M7 4h4v4H7zM13 10h4v4h-4zM9 16h4v4H9z",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",home:"M3 10 12 2l9 8v11h-6v-7H9v7H3Z",terminal:"M4 6l6 6-6 6m9 0h7",loop:"M4 11V6h16l-4-4m4 11v5H4l4 4",play:"M6 3v18l14-9Z"};function Fm(){document.querySelectorAll("i[data-icon]").forEach(n=>n.outerHTML='<svg viewBox="0 0 24 24"><path d="'+Ox[n.dataset.icon]+'"/></svg>')}Fm();var In=[["Overview",-1.6,"#64f7dc"],["Embedding",-13,"#62efd6"],["Position",-10.8,"#54d6f7"],["Normalization",-9.6,"#66bcff"],["Attention",-8,"#82a0ff"],["KV cache",-8,"#6699ee"],["Residual",-.9,"#a89bff"],["Feed-forward",2.2,"#ce91ff"],["Output",13.5,"#ffc778"],["Training",2.65,"#ff94ab"],["Quantization",10.5,"#ffb986"]],_i=await Kp().catch(n=>{throw G("#boot").firstChild.textContent="Could not load the four data files. Reload or ",n});function Bx(){try{return Sm(G("#world"))}catch(n){throw G("#boot").firstChild.textContent="WebGL 2 is unavailable. Enable acceleration or ",n}}var Le,hd=Qp(),Re={...ul},Mt=Bx(),$i=G("#prompt"),ud=wd($i),Gn=s1(Mt),Cs=8e3,an=null,Cm="Auto",Ji="Auto";function si(){Gn.end(),document.body.classList.remove("riding"),G("#ride").setAttribute("aria-pressed","false")}function km(){if(G("#tip").hidden=!0,Gn.active()){si(),$e(0);return}He(),Mt.dock(null),nh(),Cs=16500,qe=-1,G("#headbar").hidden=!0,Mt.gates(0),G("#gatebar").hidden=!0,Mt.expand(),Mt.selectEdge(),Gn.begin(),document.body.classList.add("riding"),G("#ride").setAttribute("aria-pressed","true")}G("#ride").onclick=km;G("#rowScope").onchange=Xm;for(let n of["mask","attention"]){let t=G("#deck-"+n);t.onchange=()=>{Re[n]=t.value,nn(),G("#phase").textContent=t.value+" active"}}var ht,ve=null,re=0,wo=!1,yr="",fn,Rm,Pm,vi,Ln;function $l(){ht===Rm&&Pm===ht.ranking&&fn.duration===Cs||(Rm=ht,Pm=ht.ranking,fn=qp(ht,Cs))}function Om(n,t=vi){ve===null||!t||!fn.steps.includes(t.step)||(an===null&&Is(),sh(t.elapsed),Le&&He(),Ln=Nu(Dn,dd,Is,n),Ln(t,fn.steps,ht))}var Ql=1;function sd(n){return ve===null?0:Math.max(0,((an??n)-ve)*Ql)}function zx(n){if(!Number.isFinite(n)||n<.1||n>2)return;let t=an??vr??performance.now();ve!==null&&(ve=t-sd(t)/n),Ql=n}function dd(n){if(ve===null||Pn)return;an===null&&Is(),$l();let t=fn.steps.indexOf(vi?.step);sh(fn.seek(Math.max(0,t)+n)),Ln&&Ln(vi,fn.steps,ht)}var Bm=gd(zx,dd);G("#readout").onclick=()=>Om();var Ve=null,Pn=!1;function Qi(){Ve=null,Pn=!1,G("#phase").disabled=!0,G("#phase").title=""}function zm(){Ve&&(Pn&&an===null&&Is(),Np(Ve,Dn,Pn?()=>{He(),an!==null&&Is()}:null))}G("#phase").onclick=zm;function Vm(n=performance.now(),t=!1){let e=fl(ht),i=e.token;Ve={...e,started:n,elapsed:0,count:ht.tokenCount,loop:t,heightScale:ht.heightScale,temperature:ht.cfg.temperature,cfg:{...ht.cfg}},G("#phase").disabled=!1,G("#phase").title="Inspect the random draw",$i.value=(yr?yr+" ":"")+i,ud.settle();let s=e.p;G("#phase").textContent="Sampled \u201C"+i+"\u201D \xB7 "+(100*s).toFixed(2)+"%",G("#readout").textContent=ht.ranking.slice(0,3).map(r=>r.token+" "+(100*r.p).toFixed(1)+"%").join("   \xB7   "),G("#readout").hidden=!1}var rd;$i.addEventListener("input",Hm);$i.addEventListener("compositionend",Hm);function Hm(n){Qi(),ve!==null&&Li(),ke.active()&&ke.end(),clearTimeout(rd),n.isComposing||(rd=setTimeout(()=>nn(ht),220)),G("#readout").hidden=!0,G("#phase").textContent="\u25CF  Ready for input"}Mt.install(_i,In);function Gm(){if(!G("#bytes"))return;let n=ht.layers[0].store;G("#bytes").textContent=n.bytes*3+" bytes allocated across 3 decoder self-attention KV stores \xB7 "+n.pages.length+" "+(n.pages.length===1?"page":"pages")+" per block \xB7 "+n.stride+" bytes per token per block. Includes padding and scales. Inspector copies excluded."}function fd(){let n=G("#leaders");n.replaceChildren(),ht.ranking.slice(0,3).forEach(({token:t,p:e},i)=>{let s=document.createElement("button");s.textContent=t+" "+(100*e).toFixed(1)+"%",s.onmouseenter=()=>Mt.outline(i),s.onmouseleave=()=>{G("aside").hidden&&Mt.outline()},s.onclick=()=>To(ht,Dn,2,ht.tokens.length-1,0,"Output",i),n.append(s)}),G("#degree").textContent=Re.temperature.toFixed(2)}G("#heightScale").onchange=n=>{ht.heightScale=n.target.value,Ve&&(Ve={...Ve,heightScale:ht.heightScale}),Mt.build(ht)};var qa=0;G("#temperature").oninput=n=>{Ve&&(Pn&&Li(),Qi(),G("#phase").textContent="Temperature changed",G("#readout").hidden=!0),Re.temperature=Number(n.target.value),ht.cfg.temperature=Re.temperature,Object.assign(ht,Ta(ht,Re.temperature)),fd(),cancelAnimationFrame(qa),qa=requestAnimationFrame(()=>{qa=0,Mt.build(ht)})};function nn(n,t=!1){clearTimeout(rd);let e=$i.value.trim();if(!ht||t&&ht.reuse||e!==yr||JSON.stringify(Re)!==JSON.stringify(ht.cfg)){Qi(),yr=e,cancelAnimationFrame(qa),qa=0;let s=ht?.tokens.length;if(ht=hd.attach(dl(yr,Re,n)),ht.heightScale=G("#heightScale").value,Mt.build(ht),qe>=0&&s!==ht.tokens.length&&!Mr){let r=ts;$e(4,!1,Gt(-8+qe*7,0,0)),Eo(r)}}Wm(),fd(),G("#sourceNav").hidden=!ht.encoder;let i=G("#mini");i.classList.toggle("pair",!!ht.encoder),i.setAttribute("aria-label",ht.encoder?"Minimap. Encoder above, cross-attention between stacks and decoder below. Enter opens the flight map.":"Minimap. Choose a location in the decoder. Enter opens the flight map."),Gm(),pd(),!G("aside").hidden&&G("#compare")&&jm(),!G("aside").hidden&&G("#layer")&&To(ht,Dn,G("#layer").selectedIndex,Math.min(ht.tokens.length-1,G("#token").selectedIndex),G("#head").selectedIndex,G("#section").value,["Encoder","Cross-attention"].includes(G("#section").value)&&pn?{query:pn.q,key:pn.k}:G("#section").value==="Output"?G("#candidate").selectedIndex:G("#section").value==="Feed-forward"?{index:G("#channel").selectedIndex,neuron:G("#neuron").selectedIndex}:G("#section").value==="Quantization"?{scalar:G("#scalar").selectedIndex-1,bit:Number(G("#bits")?.dataset.bit??-1)}:["Input","Normalization","Residual"].includes(G("#section").value)?G("#channel").selectedIndex:-1),ja()}function od(){return Ji==="Last query"||Ji==="Auto"&&ht.tokens.length>8}function Wm(){for(let n of["mask","attention"])G("#deck-"+n).value=ht.cfg[n];Mt.scope(od()?ht.tokens.length-1:-1),G("#rowScope").value=od()?"Last query":"All queries",G("#rowScope").title=Ji==="Auto"?"Auto shows the last query above eight tokens":Ji,G("#beamScope")&&(G("#beamScope").value=Ji),ja()}function Xm(n){Ji=n.target.value,Wm()}function ja(){if(De&&ht.encoder){G("#meta").textContent="Block "+(Sn+1)+" / "+ht.encoder.tokens.length+" source \xB7 "+ht.tokens.length+" target";return}let n=ht.tokens.length,t=In[re][0],e=n===1?" token":" tokens";G("#meta").textContent=qe>=0?"Block "+(qe+1)+" / "+ht.cfg.attention+" \xB7 "+n+e:re?([3,5,6,7,10].includes(re)?"Block "+(Sn+1):"Decoder")+" / "+t+" \xB7 "+n+e:ht.encoder?"3 + 3 blocks \xB7 "+ht.encoder.tokens.length+" source \xB7 "+n+" target":"3 layers \xB7 4 heads \xB7 "+n+" tokens \xB7 "+_i.length+" entries",od()&&(qe>=0||!re)&&(G("#meta").textContent+=" \xB7 Q"+n),ht.lesson.steps>0&&(G("#meta").textContent+=" \xB7 "+ht.lesson.steps+" SGD")}var Mr=!1;function Sr(n=!0){G("#tip").hidden=!0,n!==Mr&&(Mr=n,document.body.classList.toggle("free-camera",n))}var qe=-1,ts=-1;function Eo(n){ts=n,Mt.selectEdge(qe,n),G("#headbar").querySelectorAll("button").forEach((t,e)=>t.setAttribute("aria-pressed",String(e-1===n)))}for(let n=-1;n<4;n++){let t=document.createElement("button");t.textContent=n<0?"All":"H"+(n+1),t.style.setProperty("--tone",ii[n]||"#d4e3fa"),t.setAttribute("aria-label",n<0?"All heads":"Isolate head "+(n+1)),t.onclick=()=>Eo(n===ts?-1:n),G("#headbar").append(t)}function To(n,t,e,i,s,r,o=-1){Am(n,t,e,i,s,r,o,(a,l,c,h)=>{a==null?Mt.selectEdge(qe,ts):(qe>=0&&qe!==a&&($e(4,!1,Gt(-8+a*7,5.43,0)),history.replaceState(null,"","#flight/4/"+(a+1))),Mt.selectEdge(a,l,c,h))},Mt.outline,(a,l,c,h,d)=>{if(d&&d!==(re===1?"Input":In[re][0])){Mt.selectChannel();return}a!=null&&[3,5,6,7,10].includes(re)&&Sn!==a&&($e(re,!1,Gt(-9.6+a*7,0,0)),history.replaceState(null,"","#flight/"+re+"/"+(a+1))),re===1&&d==="Input"?Ka(l,c):Mt.selectChannel(l,c,h)},th,(a,l,c,h,d)=>{if(!n.encoder||!De)return;let f=a?"cross":"encoder";(De!==f||l!==Sn)&&ri(f,!1,l,!0),_r(c,h,d)})}var Sn=0,De=null,pn=null,Rs=-1,br=0;function qm(){return ht.tokens[Rs]?Rs:ht.tokens.length-1}function Ka(n,t){Rs=n<ht.tokens.length?n:-1,br=t;let e=qm();if(Mt.selectChannel(e,t),G("#lane")){G("#lane").selectedIndex=e,G("#component").selectedIndex=t;let i=s=>s.toFixed(4);G("#sum").textContent="E "+i(ht.embeddings[e][t])+" + P ("+i(ht.offsets[e][t])+") = "+i(ht.input[e][t])}}function Vx(n){function t(o,a,l){let c=document.createElement("select");return c.id=o,c.setAttribute("aria-label",a),l.forEach(h=>c.add(new Option(h))),n.append(c),c}let e=t("lane","Input token",ht.tokens.map((o,a)=>a+1+" \xB7 "+o)),i=t("component","Embedding channel",Array.from({length:16},(o,a)=>"Ch "+(a+1))),s=document.createElement("output");s.id="sum",n.append(s),e.onchange=i.onchange=()=>Ka(e.selectedIndex,i.selectedIndex),Ka(Rs,br);let r=t("embeddingMode","Position encoding",["RoPE","Sinusoidal","None"]);r.value=ht.cfg.position,r.onchange=()=>{Re.position=r.value,nn(),G("#phase").textContent="Embedding \xB7 "+Re.position}}function th(n){ve!==null&&Li(),$i.value.trim()!==yr&&nn();let t=ht.lesson;Qi(),hd.change(ht,n),Mt.build(ht),fd(),ja(),pd(),G("#readout").hidden=!0,G("#phase").textContent=n==="step"?"Loss "+t.before.toFixed(3)+" \u2192 "+ht.lesson.before.toFixed(3):n==="reset"?Re.checkpoint+" weights restored":"Target \u201C"+ht.vocab[ht.lesson.target]+"\u201D \xB7 "+ht.lesson.method}function pd(){let n={1:["position","RoPE","Sinusoidal","None"],2:["position","RoPE","Sinusoidal","None"],3:["norm","RMSNorm","LayerNorm"],5:["layout","Dense","Paged"],7:["mlp","SwiGLU","MoE"],10:["precision","FP32","FP8","INT8","INT4"]},t=G("#gatebar");if(De&&ht.encoder&&!Le){t.hidden=!1,Jx(t);return}let e=n[re];if(re===9&&!Le){t.hidden=!1,xl(t,ht,th);return}if(t.hidden=!e||!!Le,t.hidden)return;t.replaceChildren(),re===1&&Vx(t);let[i,...s]=e;if(re===5)for(let[r,o,a]of[["attention","KV grouping",["MHA","GQA","MQA","MLA"]],["precision","KV precision",["FP32","FP8","INT8","INT4"]]]){let l=document.createElement("select");l.id="vault-"+r,l.setAttribute("aria-label",o),a.forEach(c=>l.add(new Option(c))),l.value=ht.cfg[r],l.onchange=()=>{Re[r]=l.value,nn(),G("#phase").textContent=Re[r]+" active"},t.append(l)}for(let r of s){let o=document.createElement("button");o.type="button",o.textContent=r,o.setAttribute("aria-pressed",String(ht.cfg[i]===r)),o.onclick=()=>{Re[i]=r,nn(),G("#readout").hidden=!0,G("#phase").textContent=r==="None"?"Position disabled":r+" active",t.querySelectorAll("button").forEach(a=>a.setAttribute("aria-pressed",String(a.textContent===r)))},t.append(o)}}var Hx=[null,[-7,8,6],[-7,3,8],[-7,4,10],[-10,3.05,5.65],[-2,1,7],[-3,4,9],[-5,7,9],[13.75,6.2,10.5],[-2,1,8],[-2,1,6]],Jl=null,Xa;function $e(n,t=!1,e=null,i=null,s=null){De=s,s||(pn=null),si(),re=n,Le||Mt.dock(null,t),n!==1&&(Rs>=0||br!==0)&&(Rs=-1,br=0,Mt.selectChannel()),Sr(!1),Mt.outline(),G("#prediction").hidden=n!==8||!!Le;let r=n===4&&!Le&&(e?.z??0)>-4,o=Math.max(0,Math.min(2,Math.floor(((e?.x??In[n][1])+10)/7)));qe=r?o:-1,G("#headbar").hidden=qe<0,Eo(-1),Mt.expand(qe,t),Sn=o;let a=!Le&&[1,2,3,5,6,7,9,10].includes(n);if(Mt.gates(De?De==="cross"?12:11:a||r?n:0,o,t),a&&n===1){let h=innerWidth/innerHeight;e=Gt(-13.48,2.82,0),i=(h<.76?Gt(-11.8,1.64,.92):Gt(-12.56,2.46,3.76)).multiplyScalar(Math.max(1,1.03/h,Math.min(1.41,720/innerHeight)))}else if(a&&n===6)e=Gt(-7.9+7*o,-1.35,7.63),i=Gt(-4.5,6.9,14.3).multiplyScalar(Math.max(1,1.02*innerHeight/innerWidth,Math.min(1.3,720/innerHeight)));else if(a&&n===9)e=Gt(2.65,-2.15,7.45),i=Gt(-2.62,8.17,15.12).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,732/innerHeight)));else if(a&&n===10)e=Gt(-3.5+o*7,-1.34,7.94),i=Gt(-3.55,4.52,12.44).multiplyScalar(Math.max(1,1.1*innerHeight/innerWidth,Math.min(1.36,720/innerHeight)));else if(a&&n===5)e=Gt(-8+o*7,-1.33,7.54),i=Gt(-3.28,1.68,13.64).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,714/innerHeight)));else if(a&&n===7)e=Gt(-4.7+o*7,4.36,0),i=Gt(-3.25,9.25,14.05).multiplyScalar(Math.max(1,.94*innerHeight/innerWidth));else if(a){let h=n===2?-10.75:-9.6+o*7,d=innerWidth/innerHeight;e=Gt(h,n===3?4.78:ht.tokens.length>6?4.74:4.02,0),i=d<.8?Gt(-10,1.5,.9).multiplyScalar(1.15/d):Gt(-9.65,2.27,3.48).multiplyScalar(Math.max(1,.99/d))}if(pd(),r&&({position:e,offset:i}=Sp(ht.tokens.length,o,innerWidth,innerHeight),ve===null&&(G("#readout").hidden=!0)),n===8&&!e){let h=Tp(innerWidth,innerHeight);e=Gt(...h.target),i=Gt(...h.offset)}!n&&ht.encoder&&!e&&({position:e,offset:i}=rl(innerWidth,innerHeight)),!n&&!e&&(e=Gt(...Ca(innerWidth,innerHeight).target)),G("#browse").textContent=ti[n]+" \xB7 "+_i.filter(h=>h.stage===n).length+" \u2197";let[l,c]=In[n];if(document.body.classList.toggle("detail-view",!!n),G("#crumb").textContent=n?l:ht.encoder?"Encoder\u2013decoder":"Decoder stack",ja(),G("#map").querySelectorAll("button").forEach((h,d)=>h.classList.toggle("active",n===d)),e??=Gt(c,n===5?-2:n>=9?-3.6:n===4?5.43:n===8?1:-.25,n>=9?4:n===5||n===6?3.55:0),i??=n?Gt(...Hx[n]).multiplyScalar(innerWidth<700?1.5:1):null,Jl){Xa={position:e,offset:i};let h=Ep(Mt,ht,Jl,i,ke.reading());h&&({position:e,offset:i}=h)}Mt.fly(e,i,t)}In.forEach(([n,t,e],i)=>{let s=document.createElement("button");s.style.setProperty("--c",e),s.innerHTML="<span>"+n+"</span>",s.title=n,s.setAttribute("aria-label",n),s.onclick=()=>Di(i),G("#map").append(s)});function Ym(n){Sr(),si(),Mt.interrupt();let t=Mt.controls.target;Mt.camera.position.sub(t).multiplyScalar(n).add(t),Mt.controls.update()}var Ii=null,ad;function eh(n=!0){if(Ii&&(Ii.end(),Ii=null,document.body.classList.remove("mapping"),G("#crumb").setAttribute("aria-expanded","false"),n)){let t=De?De==="cross"?12:11:[1,2,3,4,5,6,7,9,10].includes(re)?re:0;Mt.gates(t,Sn),Mt.expand(qe),Mt.fly(ad.target,ad.offset),G("#crumb").focus({preventScroll:!0})}}function Km(){if(Ii){He();return}Le&&(He(),$e(re,!0)),Dn("Flight map","");let n=Mt.controls.target.clone();ad={target:n,offset:Mt.camera.position.clone().sub(n)},document.body.classList.add("mapping"),G("#crumb").setAttribute("aria-expanded","true"),Mt.gates(0),Mt.expand(-1),Mt.selectEdge(),Ii=Bp({stages:In,entries:_i,world:Mt,block:Sn,current:De??re,dual:!!ht.encoder,leave:He,library:ih,visit(t){eh(!1),location.hash!==t&&history.pushState(null,"",t),Ja()}})}G("#crumb").onclick=Km;function Dn(n,t,e=!1,i=!1){eh(),Ln=null,Mt.selectChannel(),Mt.outline(),Mt.selectEdge(qe,ts),e||si(),i||ke.end(),G("aside").hidden=!1,G("#heading").textContent=n,G("#content").innerHTML=t,G("aside").scrollTop=0}function He(){eh(),Ln=null,Mt.highlight(null),re===1&&!Le?Ka(Rs,br):Mt.selectChannel(),Mt.outline(),Mt.selectEdge(qe,ts),ke.end(),G("aside").hidden=!0,Le&&(Le=null,Mt.highlight(null),history.replaceState(null,"","#flight/"+re))}function Zm(){ke.reading()?ke.back():He()}G("#close").onclick=Zm;G("#home").onclick=()=>Di(0);G("#sourceNav").onclick=()=>ri(De==="encoder"?"cross":"encoder",!1,De?Sn:1);G("#plus").onclick=()=>Ym(.77);G("#minus").onclick=()=>Ym(1.3);G("#help").onclick=()=>Dn("Flight controls","Fly through follows a token lane for a full pass. R starts a ride. Pause or drag the colored timeline to inspect a stage. The arrows step by operation. Set a playback speed between 0.1\xD7 and 2\xD7. Select a moving token or Values to freeze the current vector. Use brackets to step through the math. Drag the scene to take control and orbit. Right-drag or use two fingers to pan. Click a diamond for its full record, or the machinery to inspect tensors.<p>M opens the flight map. Use arrows to choose a destination or its records. Brackets select the block. Gamepad X opens the map. Select with the D-pad and A.</p><p>WASD flies. Q and E move down and up. Arrow keys orbit. Brackets switch stages. Home resets. Press / to search, T for a tour, I to inspect or Esc to close.</p><p>Gamepad sticks fly and orbit. Triggers change elevation. Bumpers change stages. A inspects, B closes, Y tours and Start resets.</p> Scroll or pinch to zoom. Select a stage to fly there. Run a prompt to sample a token. The loop button enables autoregression.<p>Select Compare weights at Output to switch between initial and trained predictions. Select Sampled to explore the random draw.</p><p>Toy decoder \xB7 16 channels \xB7 16-token context \xB7 word and punctuation tokens.</p>");function jm(){let n=hd.attach(dl(yr,{...Re,checkpoint:Re.checkpoint==="Trained"?"Initial":"Trained"}));Cp(Dn,ht,n,{change(t){Re.checkpoint=t,nn(),G("#phase").textContent=t+" weights"},example(t){$i.value=t,ud.settle(),nn(),G("#phase").textContent=Re.checkpoint+" weights"},inspect(t){To(ht,Dn,2,ht.tokens.length-1,0,"Output",t)},highlight:Mt.outline})}function Jm(){ve!==null&&Li(),Qi(),G("#readout").hidden=!0,G("#phase").textContent=Re.checkpoint+" weights",Di(8),nn(),jm()}G("#contrast").onclick=Jm;G("#settings").onclick=()=>{Dn("Model settings",'<button id="compareLink">Compare initial and trained weights \u2197</button>'+Object.entries(Us).map(([n,t])=>"<label>"+(n==="layout"?"KV LAYOUT":n==="precision"?"KV PRECISION":n.toUpperCase())+'<select id="'+n+'">'+t.map(e=>"<option "+(e===Re[n]?"selected":"")+">"+e+"</option>").join("")+"</select></label>").join("")+'<label>ATTENTION BEAMS<select id="beamScope"><option>Auto</option><option>All queries</option><option>Last query</option></select></label><label>RENDERING<select id="quality"><option>Auto</option><option>Performance</option><option>Cinematic</option></select></label><div id="sourceForm" hidden><label>Source<input id="sourceText" maxlength="180" aria-label="Source sequence"></label><button id="applySource">Encode source</button><button id="bridge">Cross-attention</button></div><p id="bytes"></p><button id="vault">View KV cache \u2197</button><p>Trained uses 76 short sentences. Initial uses the starting weights. Extra projections for encoder, cross-attention, MLA and MoE keep their initial values. Training updates the output matrix separately for each checkpoint in this tab. The last 16 tokens are used. MLA demonstrates low-rank KV projection. MoE uses top-1 routing. Auto shows the last query\u2019s beams above eight tokens. The mask and inspector keep every query.</p>'),G("#compareLink").onclick=Jm,G("#beamScope").value=Ji,G("#beamScope").onchange=Xm,G("#quality").value=Cm,G("#quality").onchange=n=>Mt.quality(Cm=n.target.value),G("#sourceForm").hidden=!ht.encoder,G("#sourceText").value=Re.source,G("#applySource").onclick=()=>{Re.source=G("#sourceText").value,nn(),ri("encoder")},G("#bridge").onclick=()=>ri("cross"),G("#vault").onclick=()=>Di(5),Gm(),document.querySelectorAll("#content select:not(#quality, #beamScope)").forEach(n=>n.onchange=()=>{if(Re[n.id]=n.value,n.id==="architecture"){G("#sourceForm").hidden=Re.architecture==="Decoder",Li(),nn(),$e(0),history.replaceState(null,"",ht.encoder?"#flight/dual":"#flight/0");return}ve!==null?nh():(nn(),G("#readout").hidden=!0,G("#phase").textContent="\u25CF  Ready for input")})};G("#loop").onclick=()=>{G("#loop").setAttribute("aria-pressed",String(wo=!wo))};function nh(n){(Ln||!G("aside").hidden&&(G("#sampleDetail")||G("#compare")))&&He(),Qi(),vi=null,G("#readout").disabled=!1,G("#readout").title="Pause and inspect the active tensor",ke.end(),Cs=8e3,an=null,nn(n||ht),G("#readout").hidden=!1,G("#readout").textContent=ht.tokens.join("  \xB7  "),ve=performance.now(),G("#scrub").hidden=!1,G("#hold").hidden=!1,G("#hold").textContent="\u2161",G("#run").textContent="Stop"}function Li(){(Ln||!G("aside").hidden&&(G("#sampleDetail")||G("#compare")))&&He(),Pn&&(Pn=!1,Ve.elapsed=rr,Ve.started=performance.now()-rr,G("#readout").hidden=!0),vi=null,G("#readout").disabled=!0,G("#readout").title="",si(),an=null,ve=null,G("#scrub").hidden=!0,G("#hold").hidden=!0,G("#run").innerHTML='<i data-icon="play"></i>Run',Fm()}G("form").onsubmit=n=>{n.preventDefault(),ve===null?nh():(Li(),Qi(),G("#readout").hidden=!0,G("#phase").textContent="Stopped")};function Gx(n,t,e){let i=n.label.includes("Weighted values")||n.label.includes("Q \xB7 ")?Math.floor(e/4):0;if(De){let s=De==="encoder"&&!n.source?0:t;_r(s,i,-1)}else if(re===4){let s=ht.layers[n.layer].rows[t].heads[i];Mt.selectEdge(n.layer,i,t,s.weights.indexOf(Math.max(...s.weights)))}else re===8?Mt.outline(n.values.length?-1:ht.ranking.findIndex(s=>s.token===ht.vocab[e])):[1,3,5,6,7].includes(re)&&Mt.selectChannel(t,re===5?i:e)}var ke=Em({model:()=>ht,reset(){He(),Li(),nn(void 0,!0),Qi(),G("#phase").textContent="\u25CF  Ready for input"},openTensor(n,t){let e=Nu((i,s)=>Dn("Tour tensor",s,!0,!0),n,t,void 0,Gx);return G("#resumeSignal").textContent="\u25B6 Resume tour",G("#resumeSignal").focus({preventScroll:!0}),e},closeTensor(){Mt.selectChannel(),Mt.outline(),G("aside").hidden=!0,G("#content").replaceChildren()},fly(n){Jl=n;let{stage:t,block:e,view:i,key:s}=n,r=(e??1)-1;if(i==="encoder"||i==="cross")pn=null,ri(i,!1,r,!0),_r(i==="encoder"?0:-1,0,s);else{if(i==="source"){let o=innerWidth/innerHeight<.76;$e(0,!1,Gt(-1,3,-11),o?Gt(-43,29,4):Gt(-21,23,26)),G("#crumb").textContent="Encoder"}else $e(t,!1,e?Gt(-9.6+7*r,1,0):null);t===4&&(Eo(0),Mt.selectEdge(r,0,ht.tokens.length-1,s)),history.replaceState(null,"","#flight/"+(i==="source"?"dual":t)+(e?"/"+e:""))}G("#meta").textContent=(i==="source"||i==="encoder"?"Encoder / ":"Decoder / ")+(e?"Block "+e+" / ":"")+(i==="cross"?"Cross-attention":i==="encoder"?"Self-attention":i==="source"?"Input":In[t][0]),Jl=null},release(){Xa&&!Mr&&Mt.fly(Xa.position,Xa.offset),Xa=null,ja()},complete(){Vm()}});function Wx(n){if(Ln||ve!==null&&!Pn){dd(n);return}if(Le&&G(".neighbors")){let t=G(".neighbors").querySelectorAll("a");history.pushState(null,"",t[n<0?0:1].hash),Ja();return}ke.active()?ke.step(n):Di((re+n+In.length)%In.length)}function Xx(n,t,e){He();let i=Math.min(2,Math.max(0,Math.floor((n+10)/7)));if(ht.encoder&&e){ri(e,!1,i);return}let s=n<-11?1:n<-10?2:n>11?8:n+9.6-7*i<3.4?t>3?5:4:7;$e(s,!1,Gt(n,s===5?-1.8:.3,t),Gt(-4,5,11)),history.pushState(null,"","#flight/"+s+"/"+(i+1))}var qx=wm(Mt,{home:()=>Di(0),inspect:()=>G("#inspect").click(),close:Zm,tour:()=>G("#tour").click(),step:Wx,map:Km,board:()=>Ii,jump:Xx});G("#phase").textContent="\u25CF  Ready for input";window.onresize=()=>{if(Mt.resize(),G("#tip").hidden=!0,Ii)Ii.view();else if(ke.active())ke.refocus();else{if(Gn.active()||Mr)return;if(Le)Qm(Le);else if(ht.encoder&&De)ri(De,!1,Sn,!0,!1);else if(qe>=0){let n=ts;$e(4,!1,Gt(-8+qe*7,5.43,0)),Eo(n)}else[3,5,6,7,10].includes(re)?$e(re,!1,Gt(-9.6+Sn*7,0,0)):$e(re)}};var Yl=!1,Kl=!1,Im=0,Xl=performance.now(),ql=0,Yx=G("#progress div"),Zl=G("#scrub"),Lm=G("#labels"),vr=null,cd=!1,$m=G("#world");$m.addEventListener("webglcontextlost",n=>{n.preventDefault(),vr===null&&(vr=performance.now(),Mt.release(),G("#boot").firstChild.textContent="Restoring the 3D view\u2026 ",G("#boot").hidden=!1,G("#fps").textContent="")});$m.addEventListener("webglcontextrestored",()=>{if(vr===null)return;let n=performance.now(),t=n-vr;ve!==null&&an===null&&(ve+=Math.min(t,n-ve)),ke.delay(t),Mt.recover(t),cd=!0,vr=null,Yl=Kl=!1});var Kx=wp(Mt.camera,n=>{n==="decoder"?Di(4):ri(n)}),Dm=-1;function ld(n){if(vr!==null){requestAnimationFrame(ld);return}qx(n)&&(Sr(),si());let t=ke.tick(n),e=t?(t.x+14)/28:null,i=t?.step.source;Pn?(Ve.elapsed=sd(n),wo?Ve.elapsed>=rr&&nh(ht):Li()):Ve&&(Ve.elapsed=Math.max(0,n-Ve.started)),ve!==null&&$l();let s=ve===null?0:fn.prefill,r=sd(n);if(Gn.active()?Gn.update(r,Cs,s,ht.encoder?.tokens.length):document.body.classList.contains("riding")&&si(),ve!==null&&!Pn){if(t=fn.trace(r),t.follow=Gn.active(),Bm(fn,t.step),i=t.step.source,e=(t.x+14)/28,(vi?.step!==t.step||G("#phase").textContent!==t.step.label)&&(G("#phase").textContent=t.step.label,G("#readout").toggleAttribute("data-writing",t.step.section==="KV cache"),G("#readout").textContent=t.step.readout),t.step.section==="KV cache"){let h=xd(t,ht);G("#readout").textContent!==h&&(G("#readout").textContent=h)}vi=t,Ln&&Ln(t,fn.steps,ht),t.done&&(t=null,Vm(n,wo),Gn.active()&&(si(),Di(wo?0:8)),wo?(Pn=!0,e=null,ve=n,vi=null,G("#scrub").hidden=!0,G("#readout").disabled=!0,G("#readout").title="",G("#readout").textContent="Returning \u201C"+Ve.token+"\u201D to the input"):Li())}let o=Pn?1-Ve.elapsed/rr:ve!==null?Math.max(0,r/(Cs+s)):e,a=Math.min(1,Math.max(0,o??0));if(a!==Dm&&(Dm=a,Yx.style.transform="scaleX("+a+")",ve!==null)){let h=Math.min(999,Math.round(a*1e3));(an!==null||Zl.matches(":hover,:focus")||Math.abs(h-Zl.valueAsNumber)>=10)&&(Zl.value=h)}Mt.compose(!G("aside").hidden&&!Le&&!ke.reading(),n,!1,ve!==null&&!Gn.active()&&!Mr&&!Ii&&!Le),Mt.frame(n,e,i?-11:0,t,Ve);let l=!Le&&(!Ve||Ve.elapsed>3700)&&!ke.active()&&ve===null&&G("aside").hidden&&re===0&&!De;Kx(l&&!!ht.encoder&&!Mr&&!Ii);let c=l&&!ht.encoder;if(Lm.hidden===c&&(Lm.hidden=!c),c&&ty(),!Le&&ve===null&&G("aside").hidden&&!ke.active()&&n-Im>125){Im=n;let{x:h,y:d,z:f}=Mt.camera.position,u=_i.find(({point:[m,x,g]})=>(h-m)**2+(d-x)**2+(f-g)**2<.055);u&&(location.hash="node/"+u.id)}!Yl&&Kl?(G("#boot").hidden=!0,cd||(G("#fps").title="First frame \xB7 "+Math.round(performance.now())+" ms after navigation"),cd=!1,Yl=!0,Xl=n,ql=0):Kl?ql++:Kl=!0,Yl&&n-Xl>1200&&(G("#fps").textContent=Math.round(ql*1e3/(n-Xl))+" FPS",Xl=n,ql=0),requestAnimationFrame(ld)}var{open:Zx,search:ih}=jp(_i,In,{close:He,panel:Dn,highlight:Mt.highlight});function Qm(n,t=!1){let e=Jp(n,innerWidth,innerHeight);Mt.dock(n,t),Mt.fly(Gt(...e.target),Gt(...e.offset),t),Mt.highlight(n)}var jx={"encoder-decoder":["architecture","Encoder\u2013decoder"],"decoder-only":["architecture","Decoder"],"cross-attention":["architecture","Encoder\u2013decoder"],"scaled-dot-product-mha":["attention","MHA"],gqa:["attention","GQA"],mqa:["attention","MQA"],mla:["attention","MLA"],"sliding-window":["mask","Window 4"],rope:["position","RoPE"],nope:["position","None"],sinusoidal:["position","Sinusoidal"],"sinusoidal-position":["position","Sinusoidal"],rmsnorm:["norm","RMSNorm"],layernorm:["norm","LayerNorm"],swiglu:["mlp","SwiGLU"],fp8:["precision","FP8"],"grad-clipping":["training","Clip 1.0"],"label-smoothing":["training","Smooth 0.1"],"switch-moe":["mlp","MoE"],pagedattention:["layout","Paged"]};function t2(n,t=!1){Mt.compose(!1,performance.now(),t),Le=n,$e(n.stage,t),Qm(n,t);let{raw:e}=n;Zx(n);let i=document.createElement("button");i.type="button",i.className="shareNode",i.textContent="Share view",i.onclick=e2.open,G("#nodeActions").append(i);let s=jx[e.slug||e.id];if(s){let[r,o]=s,a=document.createElement("button");a.className="primary try",a.textContent="Try "+o,a.onclick=()=>{if(r==="training"){Di(9),th({method:o});return}Re[r]=o,nn(),r==="architecture"&&e.id==="cross-attention"?ri("cross"):(history.pushState(null,"",Bu(n)),Ja()),G("#phase").textContent=o+" active"},G("#nodeActions").append(a)}}function Di(n){He(),$e(n);let t="#flight/"+(!n&&ht.encoder?"dual":n);location.hash!==t&&history.pushState(null,"",t)}function _r(n,t,e){let s=xi(ht,De==="cross",Sn,n,t,e);pn=s,Mt.selectSource(s.q,s.h,s.k),G("#sourceLane")&&(G("#sourceLane").selectedIndex=s.q,G("#sourceHead").selectedIndex=s.h,G("#sourceLayer").selectedIndex=Sn,G("#sourceKey").selectedIndex=s.k)}function Jx(n){n.replaceChildren();let t=De==="cross";function e(l,c,h){let d=document.createElement("select");return d.id=l,d.setAttribute("aria-label",c),h.forEach(f=>d.add(new Option(f))),n.append(d),d}let i=e("sourceLayer","Attention block",["Block 1","Block 2","Block 3"]),s=e("sourceHead","Attention head",["H1","H2","H3","H4"]),r=l=>(c,h)=>l+(h+1)+" \xB7 "+c,o=e("sourceLane",t?"Target query":"Source query",(t?ht:ht.encoder).tokens.map(r("Q"))),a=e("sourceKey","Source key",ht.encoder.tokens.map(r("K")));i.onchange=()=>ri(De,!1,i.selectedIndex),s.onchange=o.onchange=()=>_r(o.selectedIndex,s.selectedIndex,-1),a.onchange=()=>_r(o.selectedIndex,s.selectedIndex,a.selectedIndex),_r(pn?.q??-1,pn?.h??0,pn?.k??-1)}function ri(n,t=!1,e=1,i=!1,s=!0){i||He(),De!==n&&(pn=null);let r=n==="encoder",o=innerWidth/innerHeight<.76,a=Math.max(1,1.219*innerHeight/innerWidth,Math.min(1.36,720/innerHeight));$e(r?0:4,t,Gt(-7.94+7*e,o?11.97:innerHeight<410?9.48:10.05,r?-11:-5.77),(o?Gt(-11.7,1.68,1.48):Gt(-12.99,2.5,3.28)).multiplyScalar(a),n),document.body.classList.add("detail-view"),G("#crumb").textContent=r?"Encoder":"Cross-attention",s&&history.replaceState(null,"","#flight/"+n+"/"+(e+1))}var e2=Sd(()=>{let n=Mt.camera.position.clone().sub(Mt.controls.target);return{title:Le?.raw.name??G("#crumb").textContent,cfg:{...Re},scope:Ji,scale:G("#heightScale").value,record:Le?.id,stage:re,layer:Sn,bridge:De,head:pn?.h??ts,query:pn?.q??Rs,key:pn?.k,component:br,text:$i.value,angle:[...Mt.controls.target.toArray(),...n.toArray()]}});function Ja(n=!1){let t=location.hash,e=bd(t),[i,s,r]=t.slice(1).split("?")[0].split("/");if(G("#snapshot").open&&e2.close(),eh(!1),Ln&&He(),ke.end(),Le=null,Mt.highlight(null),G("aside").hidden=!0,e?(ve!==null&&Li(),De=pn=null,Qi(),G("#readout").hidden=!0,G("#phase").textContent="\u25CF  Ready for input",G("#temperature").value=e.cfg.temperature,G("#heightScale").value=e.scale,Object.assign(Re,e.cfg),Ji=e.scope,e.text!==null&&($i.value=e.text,ud.settle()),ht&&ht.heightScale!==e.scale&&(ht=null),nn(void 0,!0)):ht||nn(),$x(i,s,r,!!e||n,!!e),!!e&&(Le||(De?_r(e.query,Math.max(0,e.head),e.key):re===4?Eo(e.head):re===1&&Ka(e.query,e.component)),e.angle)){let[o,a,l,c,h,d]=e.angle;Mt.fly(Gt(o,a,l),Gt(c,h,d),!0),Sr()}}function $x(n,t,e,i,s){if(n==="flight"&&["encoder","cross","dual"].includes(t)){ht.encoder||(Re.architecture="Encoder\u2013decoder",nn()),t==="dual"?$e(0,i):ri(t,i,[1,2,3].includes(+e)?+e-1:1,!1,!s);return}let r=n==="node"&&_i.find(o=>o.id===t);if(r)t2(r,i);else if(n==="flight"&&[3,4,5,6,7,10].includes(+t)&&[1,2,3].includes(+e)){let o={3:-9.6,4:-8,5:-8,6:-7.6,7:-4.7,10:-3.5}[+t]+7*(e-1);$e(+t,i,Gt(o,+t==5?-2:.5,+t==5?3.6:0))}else $e(n==="flight"&&In[+t]?+t:0,i)}window.onhashchange=()=>Ja();G("#search").hidden=!1;G("#search").onclick=()=>ih();G("#browse").onclick=()=>ih(re);var Es,Ya,As,jl=!1,Za=new Set,Ps=G("#world"),Um=vd(G("#tip"),Mt.camera);Ps.addEventListener("pointerdown",n=>{if(Ya=null,Za.add(n.pointerId),jl=Za.size>1,Es=[n.clientX,n.clientY],jl||n.button!==0){jl&&Sr(),Gn.active()&&si(),As=null;return}let t=ve!==null&&Mt.pick(n.clientX,n.clientY);As=t?.packet?t:null});Ps.addEventListener("wheel",()=>{Sr(),Gn.active()&&si()},{passive:!0});Ps.addEventListener("pointercancel",n=>{Za.delete(n.pointerId),As=null});Ps.addEventListener("pointerup",n=>{Za.delete(n.pointerId),!(jl||n.button!==0)&&(!Es||Math.hypot(n.clientX-Es[0],n.clientY-Es[1])>6||(Ya={x:n.clientX,y:n.clientY}))});Ps.addEventListener("click",()=>{if(!Ya)return;let{x:n,y:t}=Ya;Ya=null;let e=As&&fn?.steps.includes(As.packet.step)?As:Mt.pick(n,t),i=_i[e?.entry];if(G("#tip").hidden=!0,As=null,e?.maskSwitch){He();let s=G("#deck-mask");s.value=Re.mask==="Causal"?"Window 4":"Causal",s.dispatchEvent(new Event("change"));return}if(e?.receipt){zm();return}if(e?.packet){Om(e.token,e.packet);return}if(e&&!i){He(),e.section==="Training"&&th({target:e.key}),["Encoder","Cross-attention"].includes(e.section)&&!De&&ri(e.section==="Encoder"?"encoder":"cross",!1,e.l),To(ht,Dn,e.l,Math.min(ht.tokens.length-1,e.token),e.head,e.caption==="KV cache"?"KV cache":e.section,e.section==="Output"?e.rank:e.key);return}i&&(location.hash==="#node/"+i.id?t2(i):location.hash="node/"+i.id)});Ps.addEventListener("pointermove",n=>{Za.has(n.pointerId)&&Es&&Math.hypot(n.clientX-Es[0],n.clientY-Es[1])>6&&(Sr(),Es=null,As=null,Gn.active()&&si());let t=!n.buttons&&Mt.pick(n.clientX,n.clientY),e=_i[t?.entry];if(Mt.highlight(e||Le),G("aside").hidden&&Mt.outline(t?.rank),Ps.style.cursor=t?"pointer":"",t){let i=t.receipt||t.maskSwitch?t.caption:t.section==="Output"?t.caption+" \xB7 logit "+ht.ranking[t.rank].logit.toFixed(3):t.packet?t.caption+" \xB7 Freeze":e?e.raw.name:t.section==="Residual"&&t.caption?t.caption+" \xB7 B"+(t.l+1):(t.caption||t.section)+" \xB7 Inspect "+(t.section==="Input"?"token "+(t.token+1):"block "+(t.l+1));Um(n,i,t.section==="Output"&&re===8,t.box)}else Um(n,null)});Ps.onpointerleave=()=>{G("aside").hidden&&Mt.outline(),G("#tip").hidden=!0,Mt.highlight(Le)};window.addEventListener("keydown",n=>{if(!G("#snapshot").open){if(n.key==="Escape"){if(ke.reading()){ke.back();return}if(Ln){He();return}Gn.active()&&(si(),$e(0)),He();return}n.target.matches("input,select,textarea")||(n.key.toLowerCase()==="r"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.repeat&&km(),n.key===" "&&ke.active()&&!n.target.matches("button,a")&&(n.preventDefault(),ke.pause()),n.key===" "&&ve!==null&&!n.target.matches("button,a")&&(n.preventDefault(),Is()),n.key==="/"&&(n.preventDefault(),ih()))}});G("#inspect").onclick=()=>{if(ke.active())return ke.inspect();if(He(),De&&pn){let{cross:n,q:t,k:e,h:i}=pn;To(ht,Dn,Sn,n?t:ht.tokens.length-1,i,n?"Cross-attention":"Encoder",{query:t,key:e});return}To(ht,Dn,[3,5,6,7,10].includes(re)?Sn:qe>=0?qe:Math.max(0,Math.min(2,Math.floor((Mt.controls.target.x+10)/7))),re===1?qm():ht.tokens.length-1,Math.max(0,ts),re===1?"Input":re===5?"KV cache":re?In[re][0]:"Attention",re===1?br:-1)};var Qx=[[1,"Tokens",-13.21,2.5,-1.5],[4,"Attention",-8,6,-3.4],[7,"Feed-forward",2.25,5.3,-2.3],[8,"Logits",13,5.9,-2.6]].map(([n,t,e,i,s])=>{let r=document.createElement("button");return r.textContent=t,r.style.setProperty("--tone",In[n][2]),r.onclick=()=>Di(n),G("#labels").append(r),{b:r,anchor:Gt(e,i,s)}}),md=_i.filter(n=>n.point[1]>1).map(n=>Gt(...n.point));for(let n=-10.75;n<12;n+=.6)md.push(Gt(n,3.24,-3.6));for(let n=12;n<=16;n+=.5)md.push(Gt(n,4.98,-2.46));var Nm="";function ty(){if(innerWidth<940||innerHeight<660||re||ke.active())return;let n=Mt.camera.position,t=n.toArray().concat(Mt.controls.target.toArray(),innerWidth,innerHeight).join("/");if(Nm===t)return;Nm=t;let e=0,i=["#map","#hud","#camera","#mini"].map(r=>G(r).getBoundingClientRect()),s=md.map(r=>r.clone().project(Mt.camera));for(let{b:r,anchor:o}of Qx){let a=o.clone().project(Mt.camera),l=(1+a.x)*innerWidth*.5,c=(1-a.y)*innerHeight*.5;for(let d of s){let f=Math.abs(l-(1+d.x)*innerWidth*.5),u=Math.max(0,f-72);c=Math.min(c,(1-d.y)*innerHeight*.5+4+.043*u*u)}let h=l;for(let d of i)d.right>h-76&&d.left<h+76&&d.top<c-22&&d.bottom>c-63&&d.right+76-h<64&&(h=d.right+76);r.style.setProperty("--shift",l-h+"px"),r.hidden=i.some(d=>d.right>h-76&&d.left<h+76&&d.top<c-22&&d.bottom>c-63)||h<e+128||h<188||h>innerWidth-115||c<146||c>innerHeight*.62||n.y<6||n.z<16||n.x>1||Mt.controls.target.length()>6,r.hidden||(r.style.transform="translate3d("+Math.round(h-58)+"px,"+Math.round(c-57)+"px,0)",e=h)}}Ja(!0);G("#boot").firstChild.textContent="Rendering "+_i.length+" stations\u2026 ";requestAnimationFrame(ld);function sh(n){ve=an-n/Ql,$l(),vi=fn.trace(n),Bm(fn,vi.step);let{prefill:t}=fn;Zl.value=Math.min(999,Math.round(1e3*n/(Cs+t)))}function Is(){let n=performance.now();an===null?(an=n,Pn?ve=an-Ve.elapsed/Ql:sh(vi?.elapsed??0),G("#hold").textContent="\u25B6"):((Ln||!G("aside").hidden&&(G("#sampleDetail")||G("#compare")))&&He(),ve+=n-an,an=null,G("#hold").textContent="\u2161")}G("#hold").onclick=Is;G("#scrub").oninput=n=>{if(ve===null||Pn)return;let t=n.target.valueAsNumber;an===null&&Is(),$l();let{prefill:e}=fn;sh((Cs+e)*t/1e3)};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
