function Mo(n,t){let{step:e,phase:i}=n,{tokens:s,skip:r,source:o,section:a}=e;return o?0:a==="KV cache"&&t===e.layer?r+(s.length-r)*Math.max(0,Math.min(1,i)):e.x>=-9.6+t*7+.79?s.length:r}function qa(n){let t=n.pageSize*n.pages.length;return{slots:t,depth:{32:.54,8:.31,4:.16}[n.bits],pitch:1.13/Math.max(6,t)}}function sd(n,t){let e=t.layers[n.step.layer].store,i=Math.floor(Mo(n,n.step.layer));return i+"/"+t.tokens.length+" KV \xB7 "+t.reuse+" reused tokens \xB7 "+i*e.stride+"/"+e.bytes+" B"}function rd(n,t,e,i,s,r,o){let c=s-e-6,h=r-i-6;if(c<6||h<6)return null;let f=new Set([6,Math.floor(c)]),d=new Set([6,Math.floor(h)]),u=m=>f.add(Math.min(Math.floor(c),Math.max(6,Math.round(m)))),g=m=>d.add(Math.min(Math.floor(h),Math.max(6,Math.round(m))));for(let m of[0,.5,1])u(n-m*e),g(t-m*i);for(let m of o)u(Math.ceil(m.right+6)),u(Math.floor(m.left-e-6)),g(Math.ceil(m.bottom+6)),g(Math.floor(m.top-i-6));let x=(m,p,v)=>Math.max(0,p-m,m-p-v);for(let m of[40,19,8]){u(n+m),u(n-e-m),g(t+m),g(t-i-m);let p=null,v=1/0;for(let b of d){let M=o.filter(T=>b+i+6>T.top&&T.bottom+6>b),E=x(t,b,i);for(let T of f){if(M.some(R=>T+e+6>R.left&&R.right+6>T))continue;let S=x(n,T,e),w=S*S+E*E;if(w<m*m)continue;let y=T+e*.5-n,_=b+i*.5-t,A=w+.085*y*y+.035*_*_+Math.max(0,_)*1.5;A<v&&(p={left:T,top:b},v=A)}}if(p)return p}return null}function Im(n,t){if(!n)return null;let e=t.projectionMatrix.clone().multiply(t.matrixWorldInverse),{min:i,max:s}=n.clone().applyMatrix4(e);return i.z<-1||s.z>1?null:{left:innerWidth*(1+i.x)*.5,right:innerWidth*(1+s.x)*.5,top:innerHeight*(1-s.y)*.5,bottom:innerHeight*(1-i.y)*.5}}function od(n,t){let e=!1,i,s,r;function o(){if(e=!1,n.hidden)return;let a=[];for(let d of document.querySelectorAll("header,#map,#hud,#camera,#mini,#narrator,#prediction,aside,footer,#gatebar,#headbar,#readout,#labels button,#twins button")){let u=d.getBoundingClientRect();u.width&&u.height&&getComputedStyle(d).visibility!=="hidden"&&a.push(u)}let l=n.getBoundingClientRect(),c=d=>rd(i,s,l.width,l.height,innerWidth,innerHeight,d),h=Im(r,t),f=h&&c([...a,h])||c(a);n.style.visibility=f?"visible":"hidden",f&&(n.style.transform="translate3d("+f.left+"px,"+f.top+"px,0)")}return function(l,c,h,f){if(!c){n.hidden=!0;return}n.textContent!==c&&(n.textContent=c),n.hidden=!1,n.toggleAttribute("data-tower",h),r=f,i=l.clientX,s=l.clientY,e||(e=!0,requestAnimationFrame(o))}}var Is={checkpoint:["Trained","Initial"],architecture:["Decoder","Encoder\u2013decoder"],attention:["MHA","GQA","MQA","MLA"],position:["RoPE","Sinusoidal","None"],norm:["RMSNorm","LayerNorm"],mlp:["SwiGLU","MoE"],mask:["Causal","Window 4"],layout:["Dense","Paged"],precision:["FP32","FP8","INT8","INT4"]},Lm=[3,4,5,6,7,10],ad=["Auto","All queries","Last query"];function Dm({record:n,stage:t,layer:e,bridge:i,cfg:s}){return n?"node/"+n:i?"flight/"+i+"/"+(e+1):t===0&&s.architecture===Is.architecture[1]?"flight/dual":"flight/"+t+(Lm.includes(t)?"/"+(e+1):"")}function cd(n,t=!1,e=!1){let{stage:i,bridge:s,cfg:r,record:o,head:a,query:l,key:c,component:h,scope:f,scale:d}=n,u=new URLSearchParams([["view","1"]]);for(let[g,x]of Object.entries(Is))r[g]!==x[0]&&x.includes(r[g])&&u.set(g,r[g]);return r.temperature!==1&&u.set("temperature",r.temperature),d==="Linear"&&u.set("height","Linear"),f!=="Auto"&&ad.includes(f)&&u.set("beams",f),o||((s||i===4)&&a>=0&&u.set("h",a+1),(s||i===1)&&l>=0&&u.set("q",l+1),s&&c>=0&&u.set("k",c+1),i===1&&h>=0&&u.set("c",h+1)),t&&(u.set("prompt",n.text),r.architecture===Is.architecture[1]&&u.set("source",r.source)),e&&n.angle&&u.set("pose",n.angle.map(g=>Number(g.toFixed(5))).join(",")),"#"+Dm(n)+"?"+u.toString()}function Um(n){if(!n||n.length>115)return null;let t=n.split(",");if(t.length!==6||t.some(s=>!/^[-+]?\d+(\.\d+)?$/.test(s)))return null;let e=t.map(Number),i=Math.hypot(...e.slice(3));return e.some(s=>!Number.isFinite(s)||Math.abs(s)>300)||i<.64998||i>139.001?null:e}function ld(n){let t=n.indexOf("?");if(t<0||n.length>16384)return null;let e=new URLSearchParams(n.slice(t+1));if(e.get("view")!=="1")return null;let i={};for(let[l,c]of Object.entries(Is)){let h=e.get(l);i[l]=c.includes(h)?h:c[0]}let s=Number(e.get("temperature"));i.temperature=Number.isFinite(s)&&s>=.25&&s<=2.5?Math.round(s*20)/20:1;function r(l,c){let h=Number(e.get(l));return Number.isInteger(h)&&h>0&&h<=c?h-1:-1}let o=e.get("prompt"),a=e.get("source");return a!==null&&a.length<=180&&i.architecture===Is.architecture[1]&&(i.source=a),{cfg:i,head:r("h",4),query:r("q",16),key:r("k",16),component:Math.max(0,r("c",16)),scope:ad.includes(e.get("beams"))?e.get("beams"):"Auto",scale:e.get("height")==="Linear"?"Linear":"Root",angle:Um(e.get("pose")),text:o!==null&&o.length<=1024?o:null}}function hd(n){let t=d=>document.getElementById(d),e=t("snapshot"),i=t("snapshotUrl"),s=t("copyView"),r=t("withText"),o=t("withPose"),a=t("linkStatus"),l;function c(){let d=new URL(location.href);d.search="",d.hash=cd(l,r.checked,o.checked),i.value=d.href,s.textContent="Copy link",a.textContent=r.checked?"Anyone with this link can read the included text.":"No prompt or source text in this link."}r.onchange=c,o.onchange=c;function h(){e.close()}function f(){l=n(),o.checked=!1,o.disabled=!l.angle,r.checked=!1,r.disabled=l.text.length>1024,t("sourceNotice").textContent=r.disabled?"Prompt exceeds 1,024 characters":l.cfg.architecture==="Encoder\u2013decoder"?"Include prompt and source":"Include prompt",t("shareWhat").textContent=l.title,t("shareLimit").textContent="Includes the location and model settings. Playback and edits to the weights stay in this tab.",c(),e.showModal()}return t("share").onclick=f,t("exitShare").onclick=h,e.addEventListener("close",()=>{l=null,i.value="",r.checked=o.checked=!1}),e.addEventListener("click",d=>{if(d.target!==e)return;let u=e.getBoundingClientRect();(d.clientX<u.left||d.clientX>u.right||d.clientY<u.top||d.clientY>u.bottom)&&h()}),s.onclick=async()=>{let d=i.value;try{await navigator.clipboard.writeText(d),d===i.value&&(s.textContent="Copied")}catch{i.focus(),i.select(),a.textContent="Link selected. Copy it with the keyboard or the selection menu."}},i.onclick=()=>i.select(),{open:f,close:h}}function ud(n){let t=n.form,e=matchMedia("(max-width: 490px), (max-height: 460px) and (max-width: 720px)"),i=document.getElementById("loop"),s=n.closest("footer"),r=document.getElementById("fps"),o=document.getElementById("run"),a=()=>document.activeElement===n;function l(){if(!a())return;n.style.height="";let u=n.scrollHeight;u>n.clientHeight&&(n.style.height=Math.min(Math.max(66,innerHeight*.21),u)+"px")}function c(){e.matches?r.before(i):o.before(i),l()}function h(){n.style.height="",n.scrollTop=n.scrollHeight,n.scrollLeft=n.scrollWidth,n.classList.toggle("tail",n.scrollLeft>0||n.scrollTop>0)}e.addEventListener("change",c),c(),s.addEventListener("pointerdown",u=>{a()&&u.button===0&&u.target.closest("button")&&u.preventDefault()}),s.addEventListener("click",u=>{a()&&u.target.closest("button")&&n.blur()},!0),n.addEventListener("focus",l),n.addEventListener("input",l),n.addEventListener("blur",h),n.addEventListener("keydown",u=>{u.isComposing||u.keyCode===229||(u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),n.blur()),u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),n.blur(),t.requestSubmit()))});function f(){let u=window.visualViewport,g=u&&a()?Math.max(0,innerHeight-u.height-u.offsetTop):0;g>1?s.style.bottom=g+7+"px":s.style.removeProperty("bottom")}n.addEventListener("focus",f),n.addEventListener("blur",f),window.visualViewport?.addEventListener("resize",f),window.visualViewport?.addEventListener("scroll",f);let d=0;return new ResizeObserver(([u])=>{d!==u.contentRect.width&&(d=u.contentRect.width,a()?l():h())}).observe(t),{settle:h}}var ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gd=0,Dh=1,Wd=2;var Uh=1,Xd=2,Mi=3,Vi=0,xn=1,Tn=2,Wi=0,ks=1,En=2,Nh=3,Fh=4,qd=5,ls=100,Yd=101,Kd=102,Zd=103,jd=104,Jd=200,$d=201,Qd=202,tf=203,M0=204,b0=205,ef=206,nf=207,sf=208,rf=209,of=210,af=211,cf=212,lf=213,hf=214,tc=0,ec=1,nc=2,Os=3,ic=4,sc=5,rc=6,oc=7,ac=0,uf=1,df=2,Xi=0,ff=1,pf=2,mf=3,gf=4,xf=5,yf=6,vf=7;var kh=300,Ks=301,Zs=302,cc=303,lc=304,ra=306,S0=1e3,cs=1001,w0=1002,wn=1003,_f=1004;var oa=1005;var kn=1006,hc=1007;var bi=1008;var pi=1009,Oh=1010,Bh=1011,Xr=1012,uc=1013,Si=1014,mi=1015,qr=1016,dc=1017,fc=1018,Yr=1020,zh=35902,Vh=35899,Hh=1021,Gh=1022,$n=1023,Nr=1026,Kr=1027,Zr=1028,pc=1029,Wh=1030,mc=1031;var gc=1033,aa=33776,ca=33777,la=33778,ha=33779,xc=35840,yc=35841,vc=35842,_c=35843,Mc=36196,bc=37492,Sc=37496,wc=37808,Tc=37809,Ec=37810,Ac=37811,Cc=37812,Rc=37813,Pc=37814,Ic=37815,Lc=37816,Dc=37817,Uc=37818,Nc=37819,Fc=37820,kc=37821,Oc=36492,Bc=36494,zc=36495,Vc=36283,Hc=36284,Gc=36285,Wc=36286;var Lo=2300,T0=2301,_0=2302,wh=2400,Th=2401,Eh=2402;var Mf=3200,bf=3201;var Xc=0,Sf=1,qi="",sn="srgb",Bs="srgb-linear",Do="linear",Te="srgb";var Fs=7680;var Ah=519,wf=512,Tf=513,Ef=514,Xh=515,Af=516,Cf=517,Rf=518,Pf=519,E0=35044,jr=35048,qh=35040;var Yh="300 es",hi=2e3,Uo=2001;var vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dd=1234567,Dr=Math.PI/180,Fr=180/Math.PI;function Bi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function Kh(n,t){return(n%t+t)%t}function Nm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Fm(n,t,e){return n!==t?(e-n)/(t-n):0}function Ro(n,t,e){return(1-e)*n+e*t}function km(n,t,e,i){return Ro(n,t,1-Math.exp(-e*i))}function Om(n,t=1){return t-Math.abs(Kh(n,t*2)-t)}function Bm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function zm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Vm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Hm(n,t){return n+Math.random()*(t-n)}function Gm(n){return n*(.5-Math.random())}function Wm(n){n!==void 0&&(dd=n);let t=dd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xm(n){return n*Dr}function qm(n){return n*Fr}function Ym(n){return(n&n-1)===0&&n!==0}function Km(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Zm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function li(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function we(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var me={DEG2RAD:Dr,RAD2DEG:Fr,generateUUID:Bi,clamp:le,euclideanModulo:Kh,mapLinear:Nm,inverseLerp:Fm,lerp:Ro,damp:km,pingpong:Om,smoothstep:Bm,smootherstep:zm,randInt:Vm,randFloat:Hm,randFloatSpread:Gm,seededRandom:Wm,degToRad:Xm,radToDeg:qm,isPowerOfTwo:Ym,ceilPowerOfTwo:Km,floorPowerOfTwo:Zm,setQuaternionFromProperEuler:jm,normalize:we,denormalize:li},zt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==d||c!==u||h!==g){let m=1-a,p=l*d+c*u+h*g+f*x,v=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let E=Math.sqrt(b),T=Math.atan2(E,p*v);m=Math.sin(m*T)/E,a=Math.sin(a*T)/E}let M=a*v;if(l=l*m+d*M,c=c*m+u*M,h=h*m+g*M,f=f*m+x*M,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*u-c*d,t[e+1]=l*g+h*d+c*f-a*u,t[e+2]=c*g+h*u+a*d-l*f,t[e+3]=h*g-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),d=l(i/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jl.copy(this).projectOnVector(t),this.sub(Jl)}reflect(t){return this.sub(Jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jl=new k,fd=new Ke,ie=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],b=s[4],M=s[7],E=s[2],T=s[5],S=s[8];return r[0]=o*x+a*v+l*E,r[3]=o*m+a*b+l*T,r[6]=o*p+a*M+l*S,r[1]=c*x+h*v+f*E,r[4]=c*m+h*b+f*T,r[7]=c*p+h*M+f*S,r[2]=d*x+u*v+g*E,r[5]=d*m+u*b+g*T,r[8]=d*p+u*M+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,g=e*f+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($l.makeScale(t,e)),this}rotate(t){return this.premultiply($l.makeRotation(-t)),this}translate(t,e){return this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$l=new ie;function Zh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function No(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function If(){let n=No("canvas");return n.style.display="block",n}var pd={};function kr(n){n in pd||(pd[n]=!0,console.warn(n))}function Lf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var md=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gd=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jm(){let n={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Do:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return kr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return kr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bs]:{primaries:t,whitePoint:i,transfer:Do,toXYZ:md,fromXYZ:gd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:md,fromXYZ:gd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}var ye=Jm();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,A0=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_r===void 0&&(_r=No("canvas")),_r.width=t.width,_r.height=t.height;let s=_r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=_r}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=No("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zi(e[i]/255)*255):e[i]=zi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$m=0,Or=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ql(s[o].image)):r.push(Ql(s[o]))}else r=Ql(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ql(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?A0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qm=0,th=new k,gn=class n extends vi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=cs,s=cs,r=kn,o=bi,a=$n,l=pi,c=n.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Bi(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case S0:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case w0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case S0:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case w0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=kh;gn.DEFAULT_ANISOTROPY=1;var Fe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(u+1)/2,E=(p+1)/2,T=(h+d)/4,S=(f+x)/4,w=(g+m)/4;return b>M&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=S/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=w/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=S/r,s=w/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},C0=class extends vi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new gn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Or(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends C0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fo=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var R0=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Le=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ya.copy(i.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bo),Ka.subVectors(this.max,bo),Mr.subVectors(t.a,bo),br.subVectors(t.b,bo),Sr.subVectors(t.c,bo),ns.subVectors(br,Mr),is.subVectors(Sr,br),Ls.subVectors(Mr,Sr);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Ls.z,Ls.y,ns.z,0,-ns.x,is.z,0,-is.x,Ls.z,0,-Ls.x,-ns.y,ns.x,0,-is.y,is.x,0,-Ls.y,Ls.x,0];return!eh(e,Mr,br,Sr,Ka)||(e=[1,0,0,0,1,0,0,0,1],!eh(e,Mr,br,Sr,Ka))?!1:(Za.crossVectors(ns,is),e=[Za.x,Za.y,Za.z],eh(e,Mr,br,Sr,Ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new k,new k,new k,new k,new k,new k,new k,new k],oi=new k,Ya=new Le,Mr=new k,br=new k,Sr=new k,ns=new k,is=new k,Ls=new k,bo=new k,Ka=new k,Za=new k,Ds=new k;function eh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ds.fromArray(n,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=t.dot(Ds),c=e.dot(Ds),h=i.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var t2=new Le,So=new k,nh=new k,_i=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):t2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;So.subVectors(t,this.center);let e=So.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(So,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(So.copy(t.center).add(nh)),this.expandByPoint(So.copy(t.center).sub(nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ui=new k,ih=new k,ja=new k,ss=new k,sh=new k,Ja=new k,rh=new k,Hi=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ih.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),ss.copy(this.origin).sub(ih);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ja),a=ss.dot(this.direction),l=-ss.dot(ja),c=ss.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*l-a,d=o*a-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ih).addScaledVector(ja,d),u}intersectSphere(t,e){Ui.subVectors(t.center,this.origin);let i=Ui.dot(this.direction),s=Ui.dot(Ui)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,i,s,r){sh.subVectors(e,t),Ja.subVectors(i,t),rh.crossVectors(sh,Ja);let o=this.direction.dot(rh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ss.subVectors(this.origin,t);let l=a*this.direction.dot(Ja.crossVectors(ss,Ja));if(l<0)return null;let c=a*this.direction.dot(sh.cross(ss));if(c<0||l+c>o)return null;let h=-a*ss.dot(rh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,d,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,d,u,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,f,d,u,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/wr.setFromMatrixColumn(t,0).length(),r=1/wr.setFromMatrixColumn(t,1).length(),o=1/wr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,g=c*h,x=c*f;e[0]=d+x*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,g=c*h,x=c*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+g,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(e2,t,n2)}lookAt(t,e,i){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),rs.crossVectors(i,Nn),rs.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),rs.crossVectors(i,Nn)),rs.normalize(),$a.crossVectors(Nn,rs),s[0]=rs.x,s[4]=$a.x,s[8]=Nn.x,s[1]=rs.y,s[5]=$a.y,s[9]=Nn.y,s[2]=rs.z,s[6]=$a.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],b=i[7],M=i[11],E=i[15],T=s[0],S=s[4],w=s[8],y=s[12],_=s[1],A=s[5],R=s[9],C=s[13],P=s[2],L=s[6],D=s[10],F=s[14],N=s[3],z=s[7],V=s[11],X=s[15];return r[0]=o*T+a*_+l*P+c*N,r[4]=o*S+a*A+l*L+c*z,r[8]=o*w+a*R+l*D+c*V,r[12]=o*y+a*C+l*F+c*X,r[1]=h*T+f*_+d*P+u*N,r[5]=h*S+f*A+d*L+u*z,r[9]=h*w+f*R+d*D+u*V,r[13]=h*y+f*C+d*F+u*X,r[2]=g*T+x*_+m*P+p*N,r[6]=g*S+x*A+m*L+p*z,r[10]=g*w+x*R+m*D+p*V,r[14]=g*y+x*C+m*F+p*X,r[3]=v*T+b*_+M*P+E*N,r[7]=v*S+b*A+M*L+E*z,r[11]=v*w+b*R+M*D+E*V,r[15]=v*y+b*C+M*F+E*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*d+i*c*d+s*a*u-i*l*u)+x*(+e*l*u-e*c*d+r*o*d-s*o*u+s*c*h-r*l*h)+m*(+e*c*f-e*a*u-r*o*f+i*o*u+r*a*h-i*c*h)+p*(-s*a*h-e*l*f+e*a*d+s*o*f-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=f*m*c-x*d*c+x*l*u-a*m*u-f*l*p+a*d*p,b=g*d*c-h*m*c-g*l*u+o*m*u+h*l*p-o*d*p,M=h*x*c-g*f*c+g*a*u-o*x*u-h*a*p+o*f*p,E=g*f*l-h*x*l-g*a*d+o*x*d+h*a*m-o*f*m,T=e*v+i*b+s*M+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return t[0]=v*S,t[1]=(x*d*r-f*m*r-x*s*u+i*m*u+f*s*p-i*d*p)*S,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*S,t[3]=(f*l*r-a*d*r-f*s*c+i*d*c+a*s*u-i*l*u)*S,t[4]=b*S,t[5]=(h*m*r-g*d*r+g*s*u-e*m*u-h*s*p+e*d*p)*S,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*S,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*u+e*l*u)*S,t[8]=M*S,t[9]=(g*f*r-h*x*r-g*i*u+e*x*u+h*i*p-e*f*p)*S,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*S,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*u-e*a*u)*S,t[12]=E*S,t[13]=(h*x*s-g*f*s+g*i*d-e*x*d-h*i*m+e*f*m)*S,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*S,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*d+e*a*d)*S,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,g=r*f,x=o*h,m=o*f,p=a*f,v=l*c,b=l*h,M=l*f,E=i.x,T=i.y,S=i.z;return s[0]=(1-(x+p))*E,s[1]=(u+M)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(u-M)*T,s[5]=(1-(d+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+b)*S,s[9]=(m-v)*S,s[10]=(1-(d+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),a=wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);let c=1/r,h=1/o,f=1/a;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,e.setFromRotationMatrix(ai),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=hi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===hi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Uo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=hi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===hi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Uo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},wr=new k,ai=new oe,e2=new k(0,0,0),n2=new k(1,1,1),rs=new k,$a=new k,Nn=new k,xd=new oe,yd=new Ke,Kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yd.setFromEuler(this),this.setFromQuaternion(yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},i2=0,vd=new k,Tr=new Ke,Ni=new oe,Qa=new k,wo=new k,s2=new k,r2=new Ke,_d=new k(1,0,0),Md=new k(0,1,0),bd=new k(0,0,1),Sd={type:"added"},o2={type:"removed"},Er={type:"childadded",child:null},oh={type:"childremoved",child:null},Xe=class n extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i2++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Kn,i=new Ke,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new ie}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(_d,t)}rotateY(t){return this.rotateOnAxis(Md,t)}rotateZ(t){return this.rotateOnAxis(bd,t)}translateOnAxis(t,e){return vd.copy(t).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_d,t)}translateY(t){return this.translateOnAxis(Md,t)}translateZ(t){return this.translateOnAxis(bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Qa.copy(t):Qa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(wo,Qa,this.up):Ni.lookAt(Qa,wo,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(Ni),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sd),Er.child=t,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o2),oh.child=t,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sd),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,s2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,r2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Xe.DEFAULT_UP=new k(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new k,Fi=new k,ah=new k,ki=new k,Ar=new k,Cr=new k,wd=new k,ch=new k,lh=new k,hh=new k,uh=new Fe,dh=new Fe,fh=new Fe,Oi=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ci.subVectors(s,e),Fi.subVectors(i,e),ah.subVectors(t,e);let o=ci.dot(ci),a=ci.dot(Fi),l=ci.dot(ah),c=Fi.dot(Fi),h=Fi.dot(ah),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return uh.setScalar(0),dh.setScalar(0),fh.setScalar(0),uh.fromBufferAttribute(t,e),dh.fromBufferAttribute(t,i),fh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uh,r.x),o.addScaledVector(dh,r.y),o.addScaledVector(fh,r.z),o}static isFrontFacing(t,e,i,s){return ci.subVectors(i,e),Fi.subVectors(t,e),ci.cross(Fi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ci.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,i),Cr.subVectors(r,i),ch.subVectors(t,i);let l=Ar.dot(ch),c=Cr.dot(ch);if(l<=0&&c<=0)return e.copy(i);lh.subVectors(t,s);let h=Ar.dot(lh),f=Cr.dot(lh);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ar,o);hh.subVectors(t,r);let u=Ar.dot(hh),g=Cr.dot(hh);if(g>=0&&u<=g)return e.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Cr,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return wd.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(wd,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(Ar,o).addScaledVector(Cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},t0={h:0,s:0,l:0};function ph(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var mt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=Kh(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ph(o,r,t+1/3),this.g=ph(o,r,t),this.b=ph(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let i=Df[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return ye.workingToColorSpace(ln.copy(this),t),Math.round(le(ln.r*255,0,255))*65536+Math.round(le(ln.g*255,0,255))*256+Math.round(le(ln.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(ln.copy(this),e);let i=ln.r,s=ln.g,r=ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=sn){ye.workingToColorSpace(ln.copy(this),t);let e=ln.r,i=ln.g,s=ln.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(t0);let i=Ro(os.h,t0.h,e),s=Ro(os.s,t0.s,e),r=Ro(os.l,t0.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new mt;mt.NAMES=Df;var a2=0,di=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a2++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=ks,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=M0,this.blendDst=b0,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==M0&&(i.blendSrc=this.blendSrc),this.blendDst!==b0&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},On=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new k,e0=new zt,c2=0,rn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=E0,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)e0.fromBufferAttribute(this,e),e0.applyMatrix3(t),this.setXY(e,e0.x,e0.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==E0&&(t.usage=this.usage),t}};var ko=class extends rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Oo=class extends rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends rn{constructor(t,e,i){super(new Float32Array(t),e,i)}},l2=0,qn=new oe,mh=new Xe,Rr=new k,Fn=new Le,To=new Le,Qe=new k,de=class n extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zh(t)?Oo:ko)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,i){return qn.makeTranslation(t,e,i),this.applyMatrix4(qn),this}scale(t,e,i){return qn.makeScale(t,e,i),this.applyMatrix4(qn),this}lookAt(t){return mh.lookAt(t),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Le);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Fn.min,To.min),Fn.expandByPoint(Qe),Qe.addVectors(Fn.max,To.max),Fn.expandByPoint(Qe)):(Fn.expandByPoint(To.min),Fn.expandByPoint(To.max))}Fn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qe.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(t,c),Qe.add(Rr)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<i.count;w++)a[w]=new k,l[w]=new k;let c=new k,h=new k,f=new k,d=new zt,u=new zt,g=new zt,x=new k,m=new k;function p(w,y,_){c.fromBufferAttribute(i,w),h.fromBufferAttribute(i,y),f.fromBufferAttribute(i,_),d.fromBufferAttribute(r,w),u.fromBufferAttribute(r,y),g.fromBufferAttribute(r,_),h.sub(c),f.sub(c),u.sub(d),g.sub(d);let A=1/(u.x*g.y-g.x*u.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(A),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(A),a[w].add(x),a[y].add(x),a[_].add(x),l[w].add(m),l[y].add(m),l[_].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let w=0,y=v.length;w<y;++w){let _=v[w],A=_.start,R=_.count;for(let C=A,P=A+R;C<P;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let b=new k,M=new k,E=new k,T=new k;function S(w){E.fromBufferAttribute(s,w),T.copy(E);let y=a[w];b.copy(y),b.sub(E.multiplyScalar(E.dot(y))).normalize(),M.crossVectors(T,y);let A=M.dot(l[w])<0?-1:1;o.setXYZW(w,b.x,b.y,b.z,A)}for(let w=0,y=v.length;w<y;++w){let _=v[w],A=_.start,R=_.count;for(let C=A,P=A+R;C<P;C+=3)S(t.getX(C+0)),S(t.getX(C+1)),S(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,f=new k;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[u++]}return new rn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Td=new oe,Us=new Hi,n0=new _i,Ed=new k,i0=new k,s0=new k,r0=new k,gh=new k,o0=new k,Ad=new k,a0=new k,fe=class extends Xe{constructor(t=new de,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){o0.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(gh.fromBufferAttribute(f,t),o?o0.addScaledVector(gh,h):o0.addScaledVector(gh.sub(e),h))}e.add(o0)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),n0.copy(i.boundingSphere),n0.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(n0.containsPoint(Us.origin)===!1&&(Us.intersectSphere(n0,Ed)===null||Us.origin.distanceToSquared(Ed)>(t.far-t.near)**2))&&(Td.copy(r).invert(),Us.copy(t.ray).applyMatrix4(Td),!(i.boundingBox!==null&&Us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,u.start),b=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,E=b;M<E;M+=3){let T=a.getX(M),S=a.getX(M+1),w=a.getX(M+2);s=c0(this,p,t,i,c,h,f,T,S,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=c0(this,o,t,i,c,h,f,v,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,u.start),b=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,E=b;M<E;M+=3){let T=M,S=M+1,w=M+2;s=c0(this,p,t,i,c,h,f,T,S,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let v=m,b=m+1,M=m+2;s=c0(this,o,t,i,c,h,f,v,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function h2(n,t,e,i,s,r,o,a){let l;if(t.side===xn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Vi,a),l===null)return null;a0.copy(a),a0.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(a0);return c<e.near||c>e.far?null:{distance:c,point:a0.clone(),object:n}}function c0(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,i0),n.getVertexPosition(l,s0),n.getVertexPosition(c,r0);let h=h2(n,t,e,i,i0,s0,r0,Ad);if(h){let f=new k;Oi.getBarycoord(Ad,i0,s0,r0,f),s&&(h.uv=Oi.getInterpolatedAttribute(s,a,l,c,f,new zt)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,a,l,c,f,new zt)),o&&(h.normal=Oi.getInterpolatedAttribute(o,a,l,c,f,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new k,materialIndex:0};Oi.getNormal(i0,s0,r0,d.normal),h.face=d,h.barycoord=f}return h}var on=class n extends de{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function g(x,m,p,v,b,M,E,T,S,w,y){let _=M/S,A=E/w,R=M/2,C=E/2,P=T/2,L=S+1,D=w+1,F=0,N=0,z=new k;for(let V=0;V<D;V++){let X=V*A-C;for(let Z=0;Z<L;Z++){let at=Z*_-R;z[x]=at*v,z[m]=X*b,z[p]=P,c.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[p]=T>0?1:-1,h.push(z.x,z.y,z.z),f.push(Z/S),f.push(1-V/w),F+=1}}for(let V=0;V<w;V++)for(let X=0;X<S;X++){let Z=d+X+L*V,at=d+X+L*(V+1),gt=d+(X+1)+L*(V+1),ct=d+(X+1)+L*V;l.push(Z,at,ct),l.push(at,gt,ct),N+=6}a.addGroup(u,N,y),u+=N,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function js(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function hn(n){let t={};for(let e=0;e<n.length;e++){let i=js(n[e]);for(let s in i)t[s]=i[s]}return t}function u2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function jh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Uf={clone:js,merge:hn},d2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pe=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d2,this.fragmentShader=f2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=u2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Bo=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new k,Cd=new zt,Rd=new zt,tn=class extends Bo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Cd,Rd),e.subVectors(Rd,Cd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pr=-90,Ir=1,P0=class extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Pr,Ir,t,e);s.layers=this.layers,this.add(s);let r=new tn(Pr,Ir,t,e);r.layers=this.layers,this.add(r);let o=new tn(Pr,Ir,t,e);o.layers=this.layers,this.add(o);let a=new tn(Pr,Ir,t,e);a.layers=this.layers,this.add(a);let l=new tn(Pr,Ir,t,e);l.layers=this.layers,this.add(l);let c=new tn(Pr,Ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},zo=class extends gn{constructor(t=[],e=Ks,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},I0=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),r=new pe({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Wi});r.uniforms.tEquirect.value=e;let o=new fe(s,r),a=e.minFilter;return e.minFilter===bi&&(e.minFilter=kn),new P0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ui=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},p2={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ui;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Vo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new mt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zs=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ho=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=E0,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new k,Go=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=li(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Vr=class extends gn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=wn,h=wn,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class extends rn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Lr=new oe,Pd=new oe,l0=[],Id=new Le,m2=new oe,Eo=new fe,Ao=new _i,hs=class extends fe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,m2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Le),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Lr),Id.copy(t.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Lr),Ao.copy(t.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(i),t.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),Pd.multiplyMatrices(i,Lr),Eo.matrixWorld=Pd,Eo.raycast(t,l0);for(let o=0,a=l0.length;o<a;o++){let l=l0[o];l.instanceId=r,l.object=this,e.push(l)}l0.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,Zr,mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xh=new k,g2=new k,x2=new ie,Yn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=xh.subVectors(i,e).cross(g2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(xh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||x2.getNormalMatrix(t),s=this.coplanarPoint(xh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ns=new _i,y2=new zt(.5,.5),h0=new k,us=class{constructor(t=new Yn,e=new Yn,i=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],b=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,p-g,E-v).normalize(),s[1].setComponents(c+o,u+h,p+g,E+v).normalize(),s[2].setComponents(c+a,u+f,p+x,E+b).normalize(),s[3].setComponents(c-a,u-f,p-x,E-b).normalize(),i)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,u-d,p-m,E-M).normalize();else if(s[4].setComponents(c-l,u-d,p-m,E-M).normalize(),e===hi)s[5].setComponents(c+l,u+d,p+m,E+M).normalize();else if(e===Uo)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=y2.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(h0.x=s.normal.x>0?t.max.x:t.min.x,h0.y=s.normal.y>0?t.max.y:t.min.y,h0.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(h0)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hs=class extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},L0=new k,D0=new k,Ld=new oe,Co=new Hi,u0=new _i,yh=new k,Dd=new k,Hr=class extends Xe{constructor(t=new de,e=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)L0.fromBufferAttribute(e,s-1),D0.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=L0.distanceTo(D0);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),u0.copy(i.boundingSphere),u0.applyMatrix4(s),u0.radius+=r,t.ray.intersectsSphere(u0)===!1)return;Ld.copy(s).invert(),Co.copy(t.ray).applyMatrix4(Ld);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=u,m=g-1;x<m;x+=c){let p=h.getX(x),v=h.getX(x+1),b=d0(this,t,Co,l,p,v,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(u),p=d0(this,t,Co,l,x,m,g-1);p&&e.push(p)}}else{let u=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=u,m=g-1;x<m;x+=c){let p=d0(this,t,Co,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=d0(this,t,Co,l,g-1,u,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function d0(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(L0.fromBufferAttribute(a,s),D0.fromBufferAttribute(a,r),e.distanceSqToSegment(L0,D0,yh,Dd)>i)return;yh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(yh);if(!(c<t.near||c>t.far))return{distance:c,point:Dd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ud=new k,Nd=new k,Wo=class extends Hr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ud.fromBufferAttribute(e,s),Nd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ud.distanceTo(Nd);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var U0=class extends di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fd=new oe,Ch=new Hi,f0=new _i,p0=new k,Zn=class extends Xe{constructor(t=new de,e=new U0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),f0.copy(i.boundingSphere),f0.applyMatrix4(s),f0.radius+=r,t.ray.intersectsSphere(f0)===!1)return;Fd.copy(s).invert(),Ch.copy(t.ray).applyMatrix4(Fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=d,x=u;g<x;g++){let m=c.getX(g);p0.fromBufferAttribute(f,m),kd(p0,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=d,x=u;g<x;g++)p0.fromBufferAttribute(f,g),kd(p0,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kd(n,t,e,i,s,r,o){let a=Ch.distanceSqToPoint(n);if(a<e){let l=new k;Ch.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Gs=class extends gn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ws=class extends gn{constructor(t,e,i=Si,s,r,o,a=wn,l=wn,c,h=Nr,f=1){if(h!==Nr&&h!==Kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xo=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var qo=class n extends de{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,x=[],m=i/2,p=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function v(){let M=new k,E=new k,T=0,S=(e-t)/i;for(let w=0;w<=r;w++){let y=[],_=w/r,A=_*(e-t)+t;for(let R=0;R<=s;R++){let C=R/s,P=C*l+a,L=Math.sin(P),D=Math.cos(P);E.x=A*L,E.y=-_*i+m,E.z=A*D,f.push(E.x,E.y,E.z),M.set(L,S,D).normalize(),d.push(M.x,M.y,M.z),u.push(C,1-_),y.push(g++)}x.push(y)}for(let w=0;w<s;w++)for(let y=0;y<r;y++){let _=x[y][w],A=x[y+1][w],R=x[y+1][w+1],C=x[y][w+1];(t>0||y!==0)&&(h.push(_,A,C),T+=3),(e>0||y!==r-1)&&(h.push(A,R,C),T+=3)}c.addGroup(p,T,0),p+=T}function b(M){let E=g,T=new zt,S=new k,w=0,y=M===!0?t:e,_=M===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,m*_,0),d.push(0,_,0),u.push(.5,.5),g++;let A=g;for(let R=0;R<=s;R++){let P=R/s*l+a,L=Math.cos(P),D=Math.sin(P);S.x=y*D,S.y=m*_,S.z=y*L,f.push(S.x,S.y,S.z),d.push(0,_,0),T.x=L*.5+.5,T.y=D*.5*_+.5,u.push(T.x,T.y),g++}for(let R=0;R<s;R++){let C=E+R,P=A+R;M===!0?h.push(P,P+1,C):h.push(P+1,P,C),w+=3}c.addGroup(p,w,M===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var N0=class n extends de{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new k,M=new k,E=new k;for(let T=0;T<e.length;T+=3)u(e[T+0],b),u(e[T+1],M),u(e[T+2],E),l(b,M,E,v)}function l(v,b,M,E){let T=E+1,S=[];for(let w=0;w<=T;w++){S[w]=[];let y=v.clone().lerp(M,w/T),_=b.clone().lerp(M,w/T),A=T-w;for(let R=0;R<=A;R++)R===0&&w===T?S[w][R]=y:S[w][R]=y.clone().lerp(_,R/A)}for(let w=0;w<T;w++)for(let y=0;y<2*(T-w)-1;y++){let _=Math.floor(y/2);y%2===0?(d(S[w][_+1]),d(S[w+1][_]),d(S[w][_])):(d(S[w][_+1]),d(S[w+1][_+1]),d(S[w+1][_]))}}function c(v){let b=new k;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(v),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let v=new k;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let M=m(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;o.push(M,1-E)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){let b=o[v+0],M=o[v+2],E=o[v+4],T=Math.max(b,M,E),S=Math.min(b,M,E);T>.9&&S<.1&&(b<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,b){let M=v*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function g(){let v=new k,b=new k,M=new k,E=new k,T=new zt,S=new zt,w=new zt;for(let y=0,_=0;y<r.length;y+=9,_+=6){v.set(r[y+0],r[y+1],r[y+2]),b.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),T.set(o[_+0],o[_+1]),S.set(o[_+2],o[_+3]),w.set(o[_+4],o[_+5]),E.copy(v).add(b).add(M).divideScalar(3);let A=m(E);x(T,_+0,v,A),x(S,_+2,b,A),x(w,_+4,M,A)}}function x(v,b,M,E){E<0&&v.x===1&&(o[b]=v.x-1),M.x===0&&M.z===0&&(o[b]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var m0=new k,g0=new k,vh=new k,x0=new Oi,Yo=class extends de{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Dr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),d={},u=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:p}=x0;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),x0.getNormal(vh),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){let b=(v+1)%3,M=f[v],E=f[b],T=x0[h[v]],S=x0[h[b]],w=`${M}_${E}`,y=`${E}_${M}`;y in d&&d[y]?(vh.dot(d[y].normal)<=r&&(u.push(T.x,T.y,T.z),u.push(S.x,S.y,S.z)),d[y]=null):w in d||(d[w]={index0:c[v],index1:c[b],normal:vh.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:m}=d[g];m0.fromBufferAttribute(a,x),g0.fromBufferAttribute(a,m),u.push(m0.x,m0.y,m0.z),u.push(g0.x,g0.y,g0.z)}this.setAttribute("position",new ne(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new zt:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],o=[],a=new k,l=new oe;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(le(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(le(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ko=class extends jn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new zt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},F0=class extends Ko{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var y0=new k,_h=new Jh,Mh=new Jh,bh=new Jh,ds=class extends jn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(y0.subVectors(s[0],s[1]).add(s[0]),c=y0);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(y0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=y0),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),_h.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,x,m),Mh.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,x,m),bh.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(_h.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Mh.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),bh.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(_h.calc(l),Mh.calc(l),bh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Od(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function v2(n,t){let e=1-n;return e*e*t}function _2(n,t){return 2*(1-n)*n*t}function M2(n,t){return n*n*t}function Po(n,t,e,i){return v2(n,t)+_2(n,e)+M2(n,i)}function b2(n,t){let e=1-n;return e*e*e*t}function S2(n,t){let e=1-n;return 3*e*e*n*t}function w2(n,t){return 3*(1-n)*n*n*t}function T2(n,t){return n*n*n*t}function Io(n,t,e,i,s){return b2(n,t)+S2(n,e)+w2(n,i)+T2(n,s)}var k0=class extends jn{constructor(t=new zt,e=new zt,i=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new zt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Io(t,s.x,r.x,o.x,a.x),Io(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gi=class extends jn{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Io(t,s.x,r.x,o.x,a.x),Io(t,s.y,r.y,o.y,a.y),Io(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},O0=class extends jn{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},B0=class extends jn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},z0=class extends jn{constructor(t=new zt,e=new zt,i=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new zt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Po(t,s.x,r.x,o.x),Po(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xs=class extends jn{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Po(t,s.x,r.x,o.x),Po(t,s.y,r.y,o.y),Po(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},V0=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Od(a,l.x,c.x,h.x,f.x),Od(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},E2=Object.freeze({__proto__:null,ArcCurve:F0,CatmullRomCurve3:ds,CubicBezierCurve:k0,CubicBezierCurve3:Gi,EllipseCurve:Ko,LineCurve:O0,LineCurve3:B0,QuadraticBezierCurve:z0,QuadraticBezierCurve3:Xs,SplineCurve:V0});var Gr=class n extends N0{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Jn=class n extends de{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let b=0;b<c;b++){let M=b*f-r;g.push(M,-v,0),x.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let b=v+c*p,M=v+c*(p+1),E=v+1+c*(p+1),T=v+1+c*p;u.push(b,M,T),u.push(M,E,T)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Zo=class n extends de{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,d=(e-t)/s,u=new k,g=new zt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;u.x=f*Math.cos(p),u.y=f*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let v=p+m,b=v,M=v+i+1,E=v+i+2,T=v+1;a.push(b,M,T),a.push(M,E,T)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var jo=class n extends de{constructor(t=new Xs(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new zt,h=new k,f=[],d=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function x(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),v(),p()}function m(b){h=t.getPointAt(b/e,h);let M=o.normals[b],E=o.binormals[b];for(let T=0;T<=s;T++){let S=T/s*Math.PI*2,w=Math.sin(S),y=-Math.cos(S);l.x=y*M.x+w*E.x,l.y=y*M.y+w*E.y,l.z=y*M.z+w*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let E=(s+1)*(b-1)+(M-1),T=(s+1)*b+(M-1),S=(s+1)*b+M,w=(s+1)*(b-1)+M;g.push(E,T,w),g.push(T,S,w)}}function v(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)c.x=b/e,c.y=M/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new E2[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Jo=class extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var qs=class extends di{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new mt(16777215),this.specular=new mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var H0=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},G0=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function v0(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function A2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ys=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},W0=class extends Ys{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Th:r=t,a=2*e-i;break;case Eh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Th:o=t,l=2*i-e;break;case Eh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-u)*m+(1.5+u)*x+.5*g,M=u*m-u*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+v*o[c+E]+b*o[l+E]+M*o[f+E];return r}},X0=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},q0=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=v0(e,this.TimeBufferType),this.values=v0(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:v0(t.times,Array),values:v0(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new q0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new X0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new W0(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lo:e=this.InterpolantFactoryMethodDiscrete;break;case T0:e=this.InterpolantFactoryMethodLinear;break;case _0:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return T0;case this.InterpolantFactoryMethodSmooth:return _0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&A2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_0,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,d=f-i,u=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[d+g]||x!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=T0;var fs=class extends Bn{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Lo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Y0=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};Y0.prototype.ValueTypeName="color";var K0=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};K0.prototype.ValueTypeName="number";var Z0=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},$o=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Z0(this.times,this.values,this.getValueSize(),t)}};$o.prototype.ValueTypeName="quaternion";$o.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Bn{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Lo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var j0=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};j0.prototype.ValueTypeName="vector";var J0=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Nf=new J0,$0=class{constructor(t){this.manager=t!==void 0?t:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};$0.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qo=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ta=class extends Qo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Sh=new oe,Bd=new k,zd=new k,Rh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Bd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bd),zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zd),e.updateMatrixWorld(),Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ea=class extends Bo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ph=class extends Rh{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Ph}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var na=class extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Q0=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $h="\\[\\]\\.:\\/",C2=new RegExp("["+$h+"]","g"),Qh="[^"+$h+"]",R2="[^"+$h.replace("\\.","")+"]",P2=/((?:WC+[\/:])*)/.source.replace("WC",Qh),I2=/(WCOD+)?/.source.replace("WCOD",R2),L2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),D2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),U2=new RegExp("^"+P2+I2+L2+D2+"$"),N2=["material","materials","bones","map"],Ih=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(C2,"")}static parseTrackName(t){let e=U2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);N2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Ih;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fx=new Float32Array(1);var Vd=new oe,ia=class{constructor(t,e,i=0,s=1/0){this.ray=new Hi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(t,e=!0,i=[]){return Lh(t,this,i,e),i.sort(Hd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Lh(t[s],this,i,e);return i.sort(Hd),i}};function Hd(n,t){return n.distance-t.distance}function Lh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Lh(r[o],t,e,!0)}}var fi=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var sa=class extends vi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function tu(n,t,e,i){let s=F2(i);switch(e){case Hh:return n*t;case Zr:return n*t/s.components*s.byteLength;case pc:return n*t/s.components*s.byteLength;case Wh:return n*t*2/s.components*s.byteLength;case mc:return n*t*2/s.components*s.byteLength;case Gh:return n*t*3/s.components*s.byteLength;case $n:return n*t*4/s.components*s.byteLength;case gc:return n*t*4/s.components*s.byteLength;case aa:case ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case la:case ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:case _c:return Math.max(n,16)*Math.max(t,8)/4;case xc:case vc:return Math.max(n,8)*Math.max(t,8)/2;case Mc:case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Oc:case Bc:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vc:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Gc:case Wc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F2(n){switch(n){case pi:case Oh:return{byteLength:1,components:1};case Xr:case Bh:case qr:return{byteLength:2,components:1};case dc:case fc:return{byteLength:2,components:4};case Si:case uc:case mi:return{byteLength:4,components:1};case zh:case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function rp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function O2(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var B2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z2=`#ifdef USE_ALPHAHASH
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
#endif`,V2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X2=`#ifdef USE_AOMAP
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
#endif`,q2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y2=`#ifdef USE_BATCHING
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
#endif`,K2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$2=`#ifdef USE_IRIDESCENCE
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
#endif`,Q2=`#ifdef USE_BUMPMAP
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
#endif`,t3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,o3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,c3=`#define PI 3.141592653589793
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
} // validated`,l3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h3=`vec3 transformedNormal = objectNormal;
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
#endif`,u3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m3="gl_FragColor = linearToOutputTexel( gl_FragColor );",g3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x3=`#ifdef USE_ENVMAP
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
#endif`,y3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v3=`#ifdef USE_ENVMAP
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
#endif`,_3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M3=`#ifdef USE_ENVMAP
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
#endif`,b3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E3=`#ifdef USE_GRADIENTMAP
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
}`,A3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P3=`uniform bool receiveShadow;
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
#endif`,I3=`#ifdef USE_ENVMAP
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
#endif`,L3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F3=`PhysicalMaterial material;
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
#endif`,k3=`struct PhysicalMaterial {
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
}`,O3=`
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
#endif`,B3=`#if defined( RE_IndirectDiffuse )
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
#endif`,z3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K3=`#if defined( USE_POINTS_UV )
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
#endif`,Z3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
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
#endif`,eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ag=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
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
}`,wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`#include <common>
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
}`,Xg=`#if DEPTH_PACKING == 3200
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
}`,qg=`#define DISTANCE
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
}`,Yg=`#define DISTANCE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,t4=`#define LAMBERT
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
}`,e4=`#define LAMBERT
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
}`,n4=`#define MATCAP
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
}`,i4=`#define MATCAP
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
}`,s4=`#define NORMAL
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
}`,r4=`#define NORMAL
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
}`,o4=`#define PHONG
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
}`,a4=`#define PHONG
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
}`,c4=`#define STANDARD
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
}`,l4=`#define STANDARD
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
}`,h4=`#define TOON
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
}`,u4=`#define TOON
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
}`,d4=`uniform float size;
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
}`,f4=`uniform vec3 diffuse;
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
}`,p4=`#include <common>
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
}`,m4=`uniform vec3 color;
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
}`,g4=`uniform float rotation;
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
}`,x4=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:B2,alphahash_pars_fragment:z2,alphamap_fragment:V2,alphamap_pars_fragment:H2,alphatest_fragment:G2,alphatest_pars_fragment:W2,aomap_fragment:X2,aomap_pars_fragment:q2,batching_pars_vertex:Y2,batching_vertex:K2,begin_vertex:Z2,beginnormal_vertex:j2,bsdfs:J2,iridescence_fragment:$2,bumpmap_pars_fragment:Q2,clipping_planes_fragment:t3,clipping_planes_pars_fragment:e3,clipping_planes_pars_vertex:n3,clipping_planes_vertex:i3,color_fragment:s3,color_pars_fragment:r3,color_pars_vertex:o3,color_vertex:a3,common:c3,cube_uv_reflection_fragment:l3,defaultnormal_vertex:h3,displacementmap_pars_vertex:u3,displacementmap_vertex:d3,emissivemap_fragment:f3,emissivemap_pars_fragment:p3,colorspace_fragment:m3,colorspace_pars_fragment:g3,envmap_fragment:x3,envmap_common_pars_fragment:y3,envmap_pars_fragment:v3,envmap_pars_vertex:_3,envmap_physical_pars_fragment:I3,envmap_vertex:M3,fog_vertex:b3,fog_pars_vertex:S3,fog_fragment:w3,fog_pars_fragment:T3,gradientmap_pars_fragment:E3,lightmap_pars_fragment:A3,lights_lambert_fragment:C3,lights_lambert_pars_fragment:R3,lights_pars_begin:P3,lights_toon_fragment:L3,lights_toon_pars_fragment:D3,lights_phong_fragment:U3,lights_phong_pars_fragment:N3,lights_physical_fragment:F3,lights_physical_pars_fragment:k3,lights_fragment_begin:O3,lights_fragment_maps:B3,lights_fragment_end:z3,logdepthbuf_fragment:V3,logdepthbuf_pars_fragment:H3,logdepthbuf_pars_vertex:G3,logdepthbuf_vertex:W3,map_fragment:X3,map_pars_fragment:q3,map_particle_fragment:Y3,map_particle_pars_fragment:K3,metalnessmap_fragment:Z3,metalnessmap_pars_fragment:j3,morphinstance_vertex:J3,morphcolor_vertex:$3,morphnormal_vertex:Q3,morphtarget_pars_vertex:tg,morphtarget_vertex:eg,normal_fragment_begin:ng,normal_fragment_maps:ig,normal_pars_fragment:sg,normal_pars_vertex:rg,normal_vertex:og,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:hg,iridescence_pars_fragment:ug,opaque_fragment:dg,packing:fg,premultiplied_alpha_fragment:pg,project_vertex:mg,dithering_fragment:gg,dithering_pars_fragment:xg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:Mg,shadowmap_vertex:bg,shadowmask_pars_fragment:Sg,skinbase_vertex:wg,skinning_pars_vertex:Tg,skinning_vertex:Eg,skinnormal_vertex:Ag,specularmap_fragment:Cg,specularmap_pars_fragment:Rg,tonemapping_fragment:Pg,tonemapping_pars_fragment:Ig,transmission_fragment:Lg,transmission_pars_fragment:Dg,uv_pars_fragment:Ug,uv_pars_vertex:Ng,uv_vertex:Fg,worldpos_vertex:kg,background_vert:Og,background_frag:Bg,backgroundCube_vert:zg,backgroundCube_frag:Vg,cube_vert:Hg,cube_frag:Gg,depth_vert:Wg,depth_frag:Xg,distanceRGBA_vert:qg,distanceRGBA_frag:Yg,equirect_vert:Kg,equirect_frag:Zg,linedashed_vert:jg,linedashed_frag:Jg,meshbasic_vert:$g,meshbasic_frag:Qg,meshlambert_vert:t4,meshlambert_frag:e4,meshmatcap_vert:n4,meshmatcap_frag:i4,meshnormal_vert:s4,meshnormal_frag:r4,meshphong_vert:o4,meshphong_frag:a4,meshphysical_vert:c4,meshphysical_frag:l4,meshtoon_vert:h4,meshtoon_frag:u4,points_vert:d4,points_frag:f4,shadow_vert:p4,shadow_frag:m4,sprite_vert:g4,sprite_frag:x4},Vt={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},wi={basic:{uniforms:hn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:hn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new mt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:hn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:hn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:hn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new mt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:hn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:hn([Vt.points,Vt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:hn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:hn([Vt.common,Vt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:hn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:hn([Vt.sprite,Vt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:hn([Vt.common,Vt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:hn([Vt.lights,Vt.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};wi.physical={uniforms:hn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var qc={r:0,b:0,g:0},Js=new Kn,y4=new oe;function v4(n,t,e,i,s,r,o){let a=new mt(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function x(b){let M=!1,E=g(b);E===null?p(a,l):E&&E.isColor&&(p(E,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,M){let E=g(M);E&&(E.isCubeTexture||E.mapping===ra)?(h===void 0&&(h=new fe(new on(1,1,1),new pe({name:"BackgroundCubeMaterial",uniforms:js(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Js.copy(M.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(y4.makeRotationFromEuler(Js)),h.material.toneMapped=ye.getTransfer(E.colorSpace)!==Te,(f!==E||d!==E.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=E,d=E.version,u=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new fe(new Jn(2,2),new pe({name:"BackgroundMaterial",uniforms:js(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ye.getTransfer(E.colorSpace)!==Te,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||d!==E.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=E,d=E.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(qc,jh(n)),i.buffers.color.setClear(qc.r,qc.g,qc.b,M,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:m,dispose:v}}function _4(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(_,A,R,C,P){let L=!1,D=f(C,R,A);r!==D&&(r=D,c(r.object)),L=u(_,C,R,P),L&&g(_,C,R,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,M(_,A,R,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function f(_,A,R){let C=R.wireframe===!0,P=i[_.id];P===void 0&&(P={},i[_.id]=P);let L=P[A.id];L===void 0&&(L={},P[A.id]=L);let D=L[C];return D===void 0&&(D=d(l()),L[C]=D),D}function d(_){let A=[],R=[],C=[];for(let P=0;P<e;P++)A[P]=0,R[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:C,object:_,attributes:{},index:null}}function u(_,A,R,C){let P=r.attributes,L=A.attributes,D=0,F=R.getAttributes();for(let N in F)if(F[N].location>=0){let V=P[N],X=L[N];if(X===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(X=_.instanceColor)),V===void 0||V.attribute!==X||X&&V.data!==X.data)return!0;D++}return r.attributesNum!==D||r.index!==C}function g(_,A,R,C){let P={},L=A.attributes,D=0,F=R.getAttributes();for(let N in F)if(F[N].location>=0){let V=L[N];V===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(V=_.instanceColor));let X={};X.attribute=V,V&&V.data&&(X.data=V.data),P[N]=X,D++}r.attributes=P,r.attributesNum=D,r.index=C}function x(){let _=r.newAttributes;for(let A=0,R=_.length;A<R;A++)_[A]=0}function m(_){p(_,0)}function p(_,A){let R=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;R[_]=1,C[_]===0&&(n.enableVertexAttribArray(_),C[_]=1),P[_]!==A&&(n.vertexAttribDivisor(_,A),P[_]=A)}function v(){let _=r.newAttributes,A=r.enabledAttributes;for(let R=0,C=A.length;R<C;R++)A[R]!==_[R]&&(n.disableVertexAttribArray(R),A[R]=0)}function b(_,A,R,C,P,L,D){D===!0?n.vertexAttribIPointer(_,A,R,P,L):n.vertexAttribPointer(_,A,R,C,P,L)}function M(_,A,R,C){x();let P=C.attributes,L=R.getAttributes(),D=A.defaultAttributeValues;for(let F in L){let N=L[F];if(N.location>=0){let z=P[F];if(z===void 0&&(F==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),F==="instanceColor"&&_.instanceColor&&(z=_.instanceColor)),z!==void 0){let V=z.normalized,X=z.itemSize,Z=t.get(z);if(Z===void 0)continue;let at=Z.buffer,gt=Z.type,ct=Z.bytesPerElement,J=gt===n.INT||gt===n.UNSIGNED_INT||z.gpuType===uc;if(z.isInterleavedBufferAttribute){let tt=z.data,St=tt.stride,bt=z.offset;if(tt.isInstancedInterleavedBuffer){for(let wt=0;wt<N.locationSize;wt++)p(N.location+wt,tt.meshPerAttribute);_.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let wt=0;wt<N.locationSize;wt++)m(N.location+wt);n.bindBuffer(n.ARRAY_BUFFER,at);for(let wt=0;wt<N.locationSize;wt++)b(N.location+wt,X/N.locationSize,gt,V,St*ct,(bt+X/N.locationSize*wt)*ct,J)}else{if(z.isInstancedBufferAttribute){for(let tt=0;tt<N.locationSize;tt++)p(N.location+tt,z.meshPerAttribute);_.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let tt=0;tt<N.locationSize;tt++)m(N.location+tt);n.bindBuffer(n.ARRAY_BUFFER,at);for(let tt=0;tt<N.locationSize;tt++)b(N.location+tt,X/N.locationSize,gt,V,X*ct,X/N.locationSize*tt*ct,J)}}else if(D!==void 0){let V=D[F];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(N.location,V);break;case 3:n.vertexAttrib3fv(N.location,V);break;case 4:n.vertexAttrib4fv(N.location,V);break;default:n.vertexAttrib1fv(N.location,V)}}}}v()}function E(){w();for(let _ in i){let A=i[_];for(let R in A){let C=A[R];for(let P in C)h(C[P].object),delete C[P];delete A[R]}delete i[_]}}function T(_){if(i[_.id]===void 0)return;let A=i[_.id];for(let R in A){let C=A[R];for(let P in C)h(C[P].object),delete C[P];delete A[R]}delete i[_.id]}function S(_){for(let A in i){let R=i[A];if(R[_.id]===void 0)continue;let C=R[_.id];for(let P in C)h(C[P].object),delete C[P];delete R[_.id]}}function w(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function M4(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,i,1)}function l(c,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function b4(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==$n&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let w=S===qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==pi&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==mi&&!w)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:E,maxSamples:T}}function S4(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Yn,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,b=v*4,M=p.clippingState||null;l.value=M,M=h(g,d,b,u);for(let E=0;E!==b;++E)M[E]=e[E];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=u+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,M=u;b!==x;++b,M+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function w4(n){let t=new WeakMap;function e(o,a){return a===cc?o.mapping=Ks:a===lc&&(o.mapping=Zs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===cc||a===lc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new I0(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var $r=4,Ff=[.125,.215,.35,.446,.526,.582],tr=20,eu=new ea,kf=new mt,nu=null,iu=0,su=0,ru=!1,Qs=(1+Math.sqrt(5))/2,Jr=1/Qs,Of=[new k(-Qs,Jr,0),new k(Qs,Jr,0),new k(-Jr,0,Qs),new k(Jr,0,Qs),new k(0,Qs,-Jr),new k(0,Qs,Jr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],T4=new k,Zc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=T4}=r;nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nu,iu,su),this._renderer.xr.enabled=ru,t.scissorTest=!1,Yc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:qr,format:$n,colorSpace:Bs,depthBuffer:!1},s=Bf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E4(r)),this._blurMaterial=A4(r,t,e)}return s}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,eu)}_sceneToCubeUV(t,e,i,s,r){let l=new tn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(kf),f.toneMapping=Xi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new On({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),m=new fe(new on,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(kf),p=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let E=this._cubeSize;Yc(s,M*E,b>2?E:0,E,E),f.setRenderTarget(s),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ks||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Yc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,eu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Of[(s-r-1)%Of.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new fe(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*tr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):tr;m>tr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${tr}`);let p=[],v=0;for(let S=0;S<tr;++S){let w=S/x,y=Math.exp(-w*w/2);p.push(y),S===0?v+=y:S<m&&(v+=2*y)}for(let S=0;S<p.length;S++)p[S]=p[S]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;let M=this._sizeLods[s],E=3*M*(s>b-$r?s-b+$r:0),T=4*(this._cubeSize-M);Yc(e,E,T,3*M,2*M),l.setRenderTarget(e),l.render(f,eu)}};function E4(n){let t=[],e=[],i=[],s=n,r=n-$r+1+Ff.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-$r?l=Ff[o-n+$r-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*u),b=new Float32Array(m*g*u),M=new Float32Array(p*g*u);for(let T=0;T<u;T++){let S=T%3*2/3-1,w=T>2?0:-1,y=[S,w,0,S+2/3,w,0,S+2/3,w+1,0,S,w,0,S+2/3,w+1,0,S,w+1,0];v.set(y,x*g*T),b.set(d,m*g*T);let _=[T,T,T,T,T,T];M.set(_,p*g*T)}let E=new de;E.setAttribute("position",new rn(v,x)),E.setAttribute("uv",new rn(b,m)),E.setAttribute("faceIndex",new rn(M,p)),t.push(E),s>$r&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Bf(n,t,e){let i=new en(n,t,e);return i.texture.mapping=ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function A4(n,t,e){let i=new Float32Array(tr),s=new k(0,1,0);return new pe({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mu(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function zf(){return new pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mu(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Vf(){return new pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function mu(){return`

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
	`}function C4(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===cc||l===lc,h=l===Ks||l===Zs;if(c||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Zc(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Zc(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function R4(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&kr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function P4(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let u in d)t.update(d[u],n.ARRAY_BUFFER)}function c(f){let d=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let v=u.array;x=u.version;for(let b=0,M=v.length;b<M;b+=3){let E=v[b+0],T=v[b+1],S=v[b+2];d.push(E,T,T,S,S,E)}}else if(g!==void 0){let v=g.array;x=g.version;for(let b=0,M=v.length/3-1;b<M;b+=3){let E=b+0,T=b+1,S=b+2;d.push(E,T,T,S,S,E)}}else return;let m=new(Zh(d)?Oo:ko)(d,1);m.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function I4(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function c(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,d*o,g),e.update(u,i,g))}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,i,1)}function f(d,u,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=u[v]*x[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function L4(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function D4(n,t,e){let i=new WeakMap,s=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let y=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;u===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*E*4*f),S=new Fo(T,M,E,f);S.type=mi,S.needsUpdate=!0;let w=b*4;for(let _=0;_<f;_++){let A=m[_],R=p[_],C=v[_],P=M*E*4*_;for(let L=0;L<A.count;L++){let D=L*w;u===!0&&(s.fromBufferAttribute(A,L),T[P+D+0]=s.x,T[P+D+1]=s.y,T[P+D+2]=s.z,T[P+D+3]=0),g===!0&&(s.fromBufferAttribute(R,L),T[P+D+4]=s.x,T[P+D+5]=s.y,T[P+D+6]=s.z,T[P+D+7]=0),x===!0&&(s.fromBufferAttribute(C,L),T[P+D+8]=s.x,T[P+D+9]=s.y,T[P+D+10]=s.z,T[P+D+11]=C.itemSize===4?s.w:1)}}d={count:f,texture:S,size:new zt(M,E)},i.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function U4(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var op=new gn,Hf=new Ws(1,1),ap=new Fo,cp=new R0,lp=new zo,Gf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function to(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Jc(n,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function N4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function F4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function k4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function O4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function B4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,i))return;Yf.set(i),n.uniformMatrix2fv(this.addr,!1,Yf),je(e,i)}}function z4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,i))return;qf.set(i),n.uniformMatrix3fv(this.addr,!1,qf),je(e,i)}}function V4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,i))return;Xf.set(i),n.uniformMatrix4fv(this.addr,!1,Xf),je(e,i)}}function H4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function G4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function W4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function X4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function q4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Y4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function K4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function Z4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function j4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Hf.compareFunction=Xh,r=Hf):r=op,e.setTexture2D(t||r,s)}function J4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||cp,s)}function $4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||lp,s)}function Q4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ap,s)}function t5(n){switch(n){case 5126:return N4;case 35664:return F4;case 35665:return k4;case 35666:return O4;case 35674:return B4;case 35675:return z4;case 35676:return V4;case 5124:case 35670:return H4;case 35667:case 35671:return G4;case 35668:case 35672:return W4;case 35669:case 35673:return X4;case 5125:return q4;case 36294:return Y4;case 36295:return K4;case 36296:return Z4;case 35678:case 36198:case 36298:case 36306:case 35682:return j4;case 35679:case 36299:case 36307:return J4;case 35680:case 36300:case 36308:case 36293:return $4;case 36289:case 36303:case 36311:case 36292:return Q4}}function e5(n,t){n.uniform1fv(this.addr,t)}function n5(n,t){let e=to(t,this.size,2);n.uniform2fv(this.addr,e)}function i5(n,t){let e=to(t,this.size,3);n.uniform3fv(this.addr,e)}function s5(n,t){let e=to(t,this.size,4);n.uniform4fv(this.addr,e)}function r5(n,t){let e=to(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function o5(n,t){let e=to(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function a5(n,t){let e=to(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function c5(n,t){n.uniform1iv(this.addr,t)}function l5(n,t){n.uniform2iv(this.addr,t)}function h5(n,t){n.uniform3iv(this.addr,t)}function u5(n,t){n.uniform4iv(this.addr,t)}function d5(n,t){n.uniform1uiv(this.addr,t)}function f5(n,t){n.uniform2uiv(this.addr,t)}function p5(n,t){n.uniform3uiv(this.addr,t)}function m5(n,t){n.uniform4uiv(this.addr,t)}function g5(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||op,r[o])}function x5(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cp,r[o])}function y5(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||lp,r[o])}function v5(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ap,r[o])}function _5(n){switch(n){case 5126:return e5;case 35664:return n5;case 35665:return i5;case 35666:return s5;case 35674:return r5;case 35675:return o5;case 35676:return a5;case 5124:case 35670:return c5;case 35667:case 35671:return l5;case 35668:case 35672:return h5;case 35669:case 35673:return u5;case 5125:return d5;case 36294:return f5;case 36295:return p5;case 36296:return m5;case 35678:case 36198:case 36298:case 36306:case 35682:return g5;case 35679:case 36299:case 36307:return x5;case 35680:case 36300:case 36308:case 36293:return y5;case 36289:case 36303:case 36311:case 36292:return v5}}var au=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=t5(e.type)}},cu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_5(e.type)}},lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Kf(n,t){n.seq.push(t),n.map[t.id]=t}function M5(n,t,e){let i=n.name,s=i.length;for(ou.lastIndex=0;;){let r=ou.exec(i),o=ou.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Kf(e,c===void 0?new au(a,n,t):new cu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new lu(a),Kf(e,f)),e=f}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);M5(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Zf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var b5=37297,S5=0;function w5(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var jf=new ie;function T5(n){ye._getMatrix(jf,ye.workingColorSpace,n);let t=`mat3( ${jf.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(n)){case Do:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Jf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+w5(n.getShaderSource(t),a)}else return r}function E5(n,t){let e=T5(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function A5(n,t){let e;switch(t){case ff:e="Linear";break;case pf:e="Reinhard";break;case mf:e="Cineon";break;case gf:e="ACESFilmic";break;case yf:e="AgX";break;case vf:e="Neutral";break;case xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kc=new k;function C5(){ye.getLuminanceCoefficients(Kc);let n=Kc.x.toFixed(4),t=Kc.y.toFixed(4),e=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R5(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function P5(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function I5(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ua(n){return n!==""}function $f(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L5=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(n){return n.replace(L5,U5)}var D5=new Map;function U5(n,t){let e=he[t];if(e===void 0){let i=D5.get(t);if(i!==void 0)e=he[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return hu(e)}var N5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tp(n){return n.replace(N5,F5)}function F5(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ep(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function k5(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Uh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mi&&(t="SHADOWMAP_TYPE_VSM"),t}function O5(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ks:case Zs:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function B5(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zs&&(t="ENVMAP_MODE_REFRACTION"),t}function z5(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ac:t="ENVMAP_BLENDING_MULTIPLY";break;case uf:t="ENVMAP_BLENDING_MIX";break;case df:t="ENVMAP_BLENDING_ADD";break}return t}function V5(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function H5(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=k5(e),c=O5(e),h=B5(e),f=z5(e),d=V5(e),u=R5(e),g=P5(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ua).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ua).join(`
`),p.length>0&&(p+=`
`)):(m=[ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),p=[ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?he.tonemapping_pars_fragment:"",e.toneMapping!==Xi?A5("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,E5("linearToOutputTexel",e.outputColorSpace),C5(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),o=hu(o),o=$f(o,e),o=Qf(o,e),a=hu(a),a=$f(a,e),a=Qf(a,e),o=tp(o),a=tp(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=v+m+o,M=v+p+a,E=Zf(s,s.VERTEX_SHADER,b),T=Zf(s,s.FRAGMENT_SHADER,M);s.attachShader(x,E),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(A){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(E)||"",P=s.getShaderInfoLog(T)||"",L=R.trim(),D=C.trim(),F=P.trim(),N=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,T);else{let V=Jf(s,E,"vertex"),X=Jf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+V+`
`+X)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||F==="")&&(z=!1);z&&(A.diagnostics={runnable:N,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(E),s.deleteShader(T),w=new Qr(s,x),y=I5(s,x)}let w;this.getUniforms=function(){return w===void 0&&S(this),w};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,b5)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S5++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}var G5=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new du(t),e.set(t,i)),i}},du=class{constructor(t){this.id=G5++,this.code=t,this.usedTimes=0}};function W5(n,t,e,i,s,r,o){let a=new Br,l=new uu,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,_,A,R,C){let P=R.fog,L=C.geometry,D=y.isMeshStandardMaterial?R.environment:null,F=(y.isMeshStandardMaterial?e:t).get(y.envMap||D),N=F&&F.mapping===ra?F.image.height:null,z=g[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,X=V!==void 0?V.length:0,Z=0;L.morphAttributes.position!==void 0&&(Z=1),L.morphAttributes.normal!==void 0&&(Z=2),L.morphAttributes.color!==void 0&&(Z=3);let at,gt,ct,J;if(z){let Yt=wi[z];at=Yt.vertexShader,gt=Yt.fragmentShader}else at=y.vertexShader,gt=y.fragmentShader,l.update(y),ct=l.getVertexShaderID(y),J=l.getFragmentShaderID(y);let tt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),bt=C.isInstancedMesh===!0,wt=C.isBatchedMesh===!0,Q=!!y.map,ft=!!y.matcap,O=!!F,Tt=!!y.aoMap,At=!!y.lightMap,Dt=!!y.bumpMap,Rt=!!y.normalMap,kt=!!y.displacementMap,xt=!!y.emissiveMap,jt=!!y.metalnessMap,ge=!!y.roughnessMap,ue=y.anisotropy>0,B=y.clearcoat>0,I=y.dispersion>0,$=y.iridescence>0,et=y.sheen>0,lt=y.transmission>0,it=ue&&!!y.anisotropyMap,qt=B&&!!y.clearcoatMap,Et=B&&!!y.clearcoatNormalMap,Gt=B&&!!y.clearcoatRoughnessMap,Jt=$&&!!y.iridescenceMap,pt=$&&!!y.iridescenceThicknessMap,Nt=et&&!!y.sheenColorMap,$t=et&&!!y.sheenRoughnessMap,j=!!y.specularMap,rt=!!y.specularColorMap,Pt=!!y.specularIntensityMap,G=lt&&!!y.transmissionMap,ht=lt&&!!y.thicknessMap,dt=!!y.gradientMap,_t=!!y.alphaMap,ot=y.alphaTest>0,nt=!!y.alphaHash,Ft=!!y.extensions,Ct=Xi;y.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ct=n.toneMapping);let Xt={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:at,fragmentShader:gt,defines:y.defines,customVertexShaderID:ct,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:wt,batchingColor:wt&&C._colorsTexture!==null,instancing:bt,instancingColor:bt&&C.instanceColor!==null,instancingMorph:bt&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Bs,alphaToCoverage:!!y.alphaToCoverage,map:Q,matcap:ft,envMap:O,envMapMode:O&&F.mapping,envMapCubeUVHeight:N,aoMap:Tt,lightMap:At,bumpMap:Dt,normalMap:Rt,displacementMap:d&&kt,emissiveMap:xt,normalMapObjectSpace:Rt&&y.normalMapType===Sf,normalMapTangentSpace:Rt&&y.normalMapType===Xc,metalnessMap:jt,roughnessMap:ge,anisotropy:ue,anisotropyMap:it,clearcoat:B,clearcoatMap:qt,clearcoatNormalMap:Et,clearcoatRoughnessMap:Gt,dispersion:I,iridescence:$,iridescenceMap:Jt,iridescenceThicknessMap:pt,sheen:et,sheenColorMap:Nt,sheenRoughnessMap:$t,specularMap:j,specularColorMap:rt,specularIntensityMap:Pt,transmission:lt,transmissionMap:G,thicknessMap:ht,gradientMap:dt,opaque:y.transparent===!1&&y.blending===ks&&y.alphaToCoverage===!1,alphaMap:_t,alphaTest:ot,alphaHash:nt,combine:y.combine,mapUv:Q&&x(y.map.channel),aoMapUv:Tt&&x(y.aoMap.channel),lightMapUv:At&&x(y.lightMap.channel),bumpMapUv:Dt&&x(y.bumpMap.channel),normalMapUv:Rt&&x(y.normalMap.channel),displacementMapUv:kt&&x(y.displacementMap.channel),emissiveMapUv:xt&&x(y.emissiveMap.channel),metalnessMapUv:jt&&x(y.metalnessMap.channel),roughnessMapUv:ge&&x(y.roughnessMap.channel),anisotropyMapUv:it&&x(y.anisotropyMap.channel),clearcoatMapUv:qt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Et&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:$t&&x(y.sheenRoughnessMap.channel),specularMapUv:j&&x(y.specularMap.channel),specularColorMapUv:rt&&x(y.specularColorMap.channel),specularIntensityMapUv:Pt&&x(y.specularIntensityMap.channel),transmissionMapUv:G&&x(y.transmissionMap.channel),thicknessMapUv:ht&&x(y.thicknessMap.channel),alphaMapUv:_t&&x(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Rt||ue),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Q||_t),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:St,skinning:C.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Z,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Q&&y.map.isVideoTexture===!0&&ye.getTransfer(y.map.colorSpace)===Te,decodeVideoTextureEmissive:xt&&y.emissiveMap.isVideoTexture===!0&&ye.getTransfer(y.emissiveMap.colorSpace)===Te,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Tn,flipSided:y.side===xn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ft&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&y.extensions.multiDraw===!0||wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function p(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)_.push(A),_.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(v(_,y),b(_,y),_.push(n.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function v(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function b(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){let _=g[y.type],A;if(_){let R=wi[_];A=Uf.clone(R.uniforms)}else A=y.uniforms;return A}function E(y,_){let A;for(let R=0,C=h.length;R<C;R++){let P=h[R];if(P.cacheKey===_){A=P,++A.usedTimes;break}}return A===void 0&&(A=new H5(n,_,y,r),h.push(A)),A}function T(y){if(--y.usedTimes===0){let _=h.indexOf(y);h[_]=h[h.length-1],h.pop(),y.destroy()}}function S(y){l.remove(y)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:E,releaseProgram:T,releaseShaderCache:S,programs:h,dispose:w}}function X5(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function q5(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function np(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ip(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,d,u,g,x,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||q5),i.length>1&&i.sort(d||np),s.length>1&&s.sort(d||np)}function h(){for(let f=t,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Y5(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new ip,n.set(i,[o])):s>=r.length?(o=new ip,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function K5(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new mt};break;case"SpotLight":e={position:new k,direction:new k,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function Z5(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var j5=0;function J5(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $5(n){let t=new K5,e=Z5(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new oe,o=new oe;function a(c){let h=0,f=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,v=0,b=0,M=0,E=0,T=0,S=0;c.sort(J5);for(let y=0,_=c.length;y<_;y++){let A=c[y],R=A.color,C=A.intensity,P=A.distance,L=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=R.r*C,f+=R.g*C,d+=R.b*C;else if(A.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(A.sh.coefficients[D],C);S++}else if(A.isDirectionalLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let F=A.shadow,N=e.get(A);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,i.directionalShadow[u]=N,i.directionalShadowMap[u]=L,i.directionalShadowMatrix[u]=A.shadow.matrix,v++}i.directional[u]=D,u++}else if(A.isSpotLight){let D=t.get(A);D.position.setFromMatrixPosition(A.matrixWorld),D.color.copy(R).multiplyScalar(C),D.distance=P,D.coneCos=Math.cos(A.angle),D.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),D.decay=A.decay,i.spot[x]=D;let F=A.shadow;if(A.map&&(i.spotLightMap[E]=A.map,E++,F.updateMatrices(A),A.castShadow&&T++),i.spotLightMatrix[x]=F.matrix,A.castShadow){let N=e.get(A);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=L,M++}x++}else if(A.isRectAreaLight){let D=t.get(A);D.color.copy(R).multiplyScalar(C),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=D,m++}else if(A.isPointLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),D.distance=A.distance,D.decay=A.decay,A.castShadow){let F=A.shadow,N=e.get(A);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,N.shadowCameraNear=F.camera.near,N.shadowCameraFar=F.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=A.shadow.matrix,b++}i.point[g]=D,g++}else if(A.isHemisphereLight){let D=t.get(A);D.skyColor.copy(A.color).multiplyScalar(C),D.groundColor.copy(A.groundColor).multiplyScalar(C),i.hemi[p]=D,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let w=i.hash;(w.directionalLength!==u||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==v||w.numPointShadows!==b||w.numSpotShadows!==M||w.numSpotMaps!==E||w.numLightProbes!==S)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=S,w.directionalLength=u,w.pointLength=g,w.spotLength=x,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=v,w.numPointShadows=b,w.numSpotShadows=M,w.numSpotMaps=E,w.numLightProbes=S,i.version=j5++)}function l(c,h){let f=0,d=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let b=c[p];if(b.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(b.isSpotLight){let M=i.spot[u];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(b.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function sp(n){let t=new $5(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Q5(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new sp(n),t.set(s,[a])):r>=o.length?(a=new sp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var t6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e6=`uniform sampler2D shadow_pass;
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
}`;function n6(n,t,e){let i=new us,s=new zt,r=new zt,o=new Fe,a=new H0({depthPacking:bf}),l=new G0,c={},h=e.maxTextureSize,f={[Vi]:xn,[xn]:Vi,[Tn]:Tn},d=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:t6,fragmentShader:e6}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uh;let p=this.type;this.render=function(T,S,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let y=n.getRenderTarget(),_=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Wi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=p!==Mi&&this.type===Mi,P=p===Mi&&this.type!==Mi;for(let L=0,D=T.length;L<D;L++){let F=T[L],N=F.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let z=N.getFrameExtents();if(s.multiply(z),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,N.mapSize.y=r.y)),N.map===null||C===!0||P===!0){let X=this.type!==Mi?{minFilter:wn,magFilter:wn}:{};N.map!==null&&N.map.dispose(),N.map=new en(s.x,s.y,X),N.map.texture.name=F.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let V=N.getViewportCount();for(let X=0;X<V;X++){let Z=N.getViewport(X);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),R.viewport(o),N.updateMatrices(F,X),i=N.getFrustum(),M(S,w,N.camera,F,this.type)}N.isPointLightShadow!==!0&&this.type===Mi&&v(N,w),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,_,A)};function v(T,S){let w=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new en(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(S,null,w,d,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(S,null,w,u,x,null)}function b(T,S,w,y){let _=null,A=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)_=A;else if(_=w.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let R=_.uuid,C=S.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let L=P[C];L===void 0&&(L=_.clone(),P[C]=L,S.addEventListener("dispose",E)),_=L}if(_.visible=S.visible,_.wireframe=S.wireframe,y===Mi?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:f[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,w.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let R=n.properties.get(_);R.light=w}return _}function M(T,S,w,y,_){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Mi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let C=t.update(T),P=T.material;if(Array.isArray(P)){let L=C.groups;for(let D=0,F=L.length;D<F;D++){let N=L[D],z=P[N.materialIndex];if(z&&z.visible){let V=b(T,z,y,_);T.onBeforeShadow(n,T,S,w,C,V,N),n.renderBufferDirect(w,null,C,V,T,N),T.onAfterShadow(n,T,S,w,C,V,N)}}}else if(P.visible){let L=b(T,P,y,_);T.onBeforeShadow(n,T,S,w,C,L,null),n.renderBufferDirect(w,null,C,L,T,null),T.onAfterShadow(n,T,S,w,C,L,null)}}let R=T.children;for(let C=0,P=R.length;C<P;C++)M(R[C],S,w,y,_)}function E(T){T.target.removeEventListener("dispose",E);for(let w in c){let y=c[w],_=T.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}var i6={[tc]:ec,[nc]:rc,[ic]:oc,[Os]:sc,[ec]:tc,[rc]:nc,[oc]:ic,[sc]:Os};function s6(n,t){function e(){let G=!1,ht=new Fe,dt=null,_t=new Fe(0,0,0,0);return{setMask:function(ot){dt!==ot&&!G&&(n.colorMask(ot,ot,ot,ot),dt=ot)},setLocked:function(ot){G=ot},setClear:function(ot,nt,Ft,Ct,Xt){Xt===!0&&(ot*=Ct,nt*=Ct,Ft*=Ct),ht.set(ot,nt,Ft,Ct),_t.equals(ht)===!1&&(n.clearColor(ot,nt,Ft,Ct),_t.copy(ht))},reset:function(){G=!1,dt=null,_t.set(-1,0,0,0)}}}function i(){let G=!1,ht=!1,dt=null,_t=null,ot=null;return{setReversed:function(nt){if(ht!==nt){let Ft=t.get("EXT_clip_control");nt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),ht=nt;let Ct=ot;ot=null,this.setClear(Ct)}},getReversed:function(){return ht},setTest:function(nt){nt?tt(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(nt){dt!==nt&&!G&&(n.depthMask(nt),dt=nt)},setFunc:function(nt){if(ht&&(nt=i6[nt]),_t!==nt){switch(nt){case tc:n.depthFunc(n.NEVER);break;case ec:n.depthFunc(n.ALWAYS);break;case nc:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case ic:n.depthFunc(n.EQUAL);break;case sc:n.depthFunc(n.GEQUAL);break;case rc:n.depthFunc(n.GREATER);break;case oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=nt}},setLocked:function(nt){G=nt},setClear:function(nt){ot!==nt&&(ht&&(nt=1-nt),n.clearDepth(nt),ot=nt)},reset:function(){G=!1,dt=null,_t=null,ot=null,ht=!1}}}function s(){let G=!1,ht=null,dt=null,_t=null,ot=null,nt=null,Ft=null,Ct=null,Xt=null;return{setTest:function(Yt){G||(Yt?tt(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(Yt){ht!==Yt&&!G&&(n.stencilMask(Yt),ht=Yt)},setFunc:function(Yt,Me,Ee){(dt!==Yt||_t!==Me||ot!==Ee)&&(n.stencilFunc(Yt,Me,Ee),dt=Yt,_t=Me,ot=Ee)},setOp:function(Yt,Me,Ee){(nt!==Yt||Ft!==Me||Ct!==Ee)&&(n.stencilOp(Yt,Me,Ee),nt=Yt,Ft=Me,Ct=Ee)},setLocked:function(Yt){G=Yt},setClear:function(Yt){Xt!==Yt&&(n.clearStencil(Yt),Xt=Yt)},reset:function(){G=!1,ht=null,dt=null,_t=null,ot=null,nt=null,Ft=null,Ct=null,Xt=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,v=null,b=null,M=null,E=null,T=null,S=new mt(0,0,0),w=0,y=!1,_=null,A=null,R=null,C=null,P=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,F=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),D=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),D=F>=2);let z=null,V={},X=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),at=new Fe().fromArray(X),gt=new Fe().fromArray(Z);function ct(G,ht,dt,_t){let ot=new Uint8Array(4),nt=n.createTexture();n.bindTexture(G,nt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<dt;Ft++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(ht+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return nt}let J={};J[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(Os),Dt(!1),Rt(Dh),tt(n.CULL_FACE),Tt(Wi);function tt(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function St(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function bt(G,ht){return f[G]!==ht?(n.bindFramebuffer(G,ht),f[G]=ht,G===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ht),G===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function wt(G,ht){let dt=u,_t=!1;if(G){dt=d.get(ht),dt===void 0&&(dt=[],d.set(ht,dt));let ot=G.textures;if(dt.length!==ot.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,Ft=ot.length;nt<Ft;nt++)dt[nt]=n.COLOR_ATTACHMENT0+nt;dt.length=ot.length,_t=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,_t=!0);_t&&n.drawBuffers(dt)}function Q(G){return g!==G?(n.useProgram(G),g=G,!0):!1}let ft={[ls]:n.FUNC_ADD,[Yd]:n.FUNC_SUBTRACT,[Kd]:n.FUNC_REVERSE_SUBTRACT};ft[Zd]=n.MIN,ft[jd]=n.MAX;let O={[Jd]:n.ZERO,[$d]:n.ONE,[Qd]:n.SRC_COLOR,[M0]:n.SRC_ALPHA,[of]:n.SRC_ALPHA_SATURATE,[sf]:n.DST_COLOR,[ef]:n.DST_ALPHA,[tf]:n.ONE_MINUS_SRC_COLOR,[b0]:n.ONE_MINUS_SRC_ALPHA,[rf]:n.ONE_MINUS_DST_COLOR,[nf]:n.ONE_MINUS_DST_ALPHA,[af]:n.CONSTANT_COLOR,[cf]:n.ONE_MINUS_CONSTANT_COLOR,[lf]:n.CONSTANT_ALPHA,[hf]:n.ONE_MINUS_CONSTANT_ALPHA};function Tt(G,ht,dt,_t,ot,nt,Ft,Ct,Xt,Yt){if(G===Wi){x===!0&&(St(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),G!==qd){if(G!==m||Yt!==y){if((p!==ls||M!==ls)&&(n.blendEquation(n.FUNC_ADD),p=ls,M=ls),Yt)switch(G){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case En:n.blendFunc(n.ONE,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case En:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,b=null,E=null,T=null,S.set(0,0,0),w=0,m=G,y=Yt}return}ot=ot||ht,nt=nt||dt,Ft=Ft||_t,(ht!==p||ot!==M)&&(n.blendEquationSeparate(ft[ht],ft[ot]),p=ht,M=ot),(dt!==v||_t!==b||nt!==E||Ft!==T)&&(n.blendFuncSeparate(O[dt],O[_t],O[nt],O[Ft]),v=dt,b=_t,E=nt,T=Ft),(Ct.equals(S)===!1||Xt!==w)&&(n.blendColor(Ct.r,Ct.g,Ct.b,Xt),S.copy(Ct),w=Xt),m=G,y=!1}function At(G,ht){G.side===Tn?St(n.CULL_FACE):tt(n.CULL_FACE);let dt=G.side===xn;ht&&(dt=!dt),Dt(dt),G.blending===ks&&G.transparent===!1?Tt(Wi):Tt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let _t=G.stencilWrite;a.setTest(_t),_t&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),xt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(G){_!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),_=G)}function Rt(G){G!==Gd?(tt(n.CULL_FACE),G!==A&&(G===Dh?n.cullFace(n.BACK):G===Wd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),A=G}function kt(G){G!==R&&(D&&n.lineWidth(G),R=G)}function xt(G,ht,dt){G?(tt(n.POLYGON_OFFSET_FILL),(C!==ht||P!==dt)&&(n.polygonOffset(ht,dt),C=ht,P=dt)):St(n.POLYGON_OFFSET_FILL)}function jt(G){G?tt(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function ge(G){G===void 0&&(G=n.TEXTURE0+L-1),z!==G&&(n.activeTexture(G),z=G)}function ue(G,ht,dt){dt===void 0&&(z===null?dt=n.TEXTURE0+L-1:dt=z);let _t=V[dt];_t===void 0&&(_t={type:void 0,texture:void 0},V[dt]=_t),(_t.type!==G||_t.texture!==ht)&&(z!==dt&&(n.activeTexture(dt),z=dt),n.bindTexture(G,ht||J[G]),_t.type=G,_t.texture=ht)}function B(){let G=V[z];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qt(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Gt(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Jt(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(G){at.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),at.copy(G))}function $t(G){gt.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),gt.copy(G))}function j(G,ht){let dt=c.get(ht);dt===void 0&&(dt=new WeakMap,c.set(ht,dt));let _t=dt.get(G);_t===void 0&&(_t=n.getUniformBlockIndex(ht,G.name),dt.set(G,_t))}function rt(G,ht){let _t=c.get(ht).get(G);l.get(ht)!==_t&&(n.uniformBlockBinding(ht,_t,G.__bindingPointIndex),l.set(ht,_t))}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,V={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,v=null,b=null,M=null,E=null,T=null,S=new mt(0,0,0),w=0,y=!1,_=null,A=null,R=null,C=null,P=null,at.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:St,bindFramebuffer:bt,drawBuffers:wt,useProgram:Q,setBlending:Tt,setMaterial:At,setFlipSided:Dt,setCullFace:Rt,setLineWidth:kt,setPolygonOffset:xt,setScissorTest:jt,activeTexture:ge,bindTexture:ue,unbindTexture:B,compressedTexImage2D:I,compressedTexImage3D:$,texImage2D:Jt,texImage3D:pt,updateUBOMapping:j,uniformBlockBinding:rt,texStorage2D:Et,texStorage3D:Gt,texSubImage2D:et,texSubImage3D:lt,compressedTexSubImage2D:it,compressedTexSubImage3D:qt,scissor:Nt,viewport:$t,reset:Pt}}function r6(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,I){return u?new OffscreenCanvas(B,I):No("canvas")}function x(B,I,$){let et=1,lt=ue(B);if((lt.width>$||lt.height>$)&&(et=$/Math.max(lt.width,lt.height)),et<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let it=Math.floor(et*lt.width),qt=Math.floor(et*lt.height);f===void 0&&(f=g(it,qt));let Et=I?g(it,qt):f;return Et.width=it,Et.height=qt,Et.getContext("2d").drawImage(B,0,0,it,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+it+"x"+qt+")."),Et}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),B;return B}function m(B){return B.generateMipmaps}function p(B){n.generateMipmap(B)}function v(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(B,I,$,et,lt=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let it=I;if(I===n.RED&&($===n.FLOAT&&(it=n.R32F),$===n.HALF_FLOAT&&(it=n.R16F),$===n.UNSIGNED_BYTE&&(it=n.R8)),I===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(it=n.R8UI),$===n.UNSIGNED_SHORT&&(it=n.R16UI),$===n.UNSIGNED_INT&&(it=n.R32UI),$===n.BYTE&&(it=n.R8I),$===n.SHORT&&(it=n.R16I),$===n.INT&&(it=n.R32I)),I===n.RG&&($===n.FLOAT&&(it=n.RG32F),$===n.HALF_FLOAT&&(it=n.RG16F),$===n.UNSIGNED_BYTE&&(it=n.RG8)),I===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(it=n.RG8UI),$===n.UNSIGNED_SHORT&&(it=n.RG16UI),$===n.UNSIGNED_INT&&(it=n.RG32UI),$===n.BYTE&&(it=n.RG8I),$===n.SHORT&&(it=n.RG16I),$===n.INT&&(it=n.RG32I)),I===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(it=n.RGB8UI),$===n.UNSIGNED_SHORT&&(it=n.RGB16UI),$===n.UNSIGNED_INT&&(it=n.RGB32UI),$===n.BYTE&&(it=n.RGB8I),$===n.SHORT&&(it=n.RGB16I),$===n.INT&&(it=n.RGB32I)),I===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),$===n.UNSIGNED_INT&&(it=n.RGBA32UI),$===n.BYTE&&(it=n.RGBA8I),$===n.SHORT&&(it=n.RGBA16I),$===n.INT&&(it=n.RGBA32I)),I===n.RGB&&($===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),I===n.RGBA){let qt=lt?Do:ye.getTransfer(et);$===n.FLOAT&&(it=n.RGBA32F),$===n.HALF_FLOAT&&(it=n.RGBA16F),$===n.UNSIGNED_BYTE&&(it=qt===Te?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function M(B,I){let $;return B?I===null||I===Si||I===Yr?$=n.DEPTH24_STENCIL8:I===mi?$=n.DEPTH32F_STENCIL8:I===Xr&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Si||I===Yr?$=n.DEPTH_COMPONENT24:I===mi?$=n.DEPTH_COMPONENT32F:I===Xr&&($=n.DEPTH_COMPONENT16),$}function E(B,I){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==wn&&B.minFilter!==kn?Math.log2(Math.max(I.width,I.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?I.mipmaps.length:1}function T(B){let I=B.target;I.removeEventListener("dispose",T),w(I),I.isVideoTexture&&h.delete(I)}function S(B){let I=B.target;I.removeEventListener("dispose",S),_(I)}function w(B){let I=i.get(B);if(I.__webglInit===void 0)return;let $=B.source,et=d.get($);if(et){let lt=et[I.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&y(B),Object.keys(et).length===0&&d.delete($)}i.remove(B)}function y(B){let I=i.get(B);n.deleteTexture(I.__webglTexture);let $=B.source,et=d.get($);delete et[I.__cacheKey],o.memory.textures--}function _(B){let I=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(I.__webglFramebuffer[et]))for(let lt=0;lt<I.__webglFramebuffer[et].length;lt++)n.deleteFramebuffer(I.__webglFramebuffer[et][lt]);else n.deleteFramebuffer(I.__webglFramebuffer[et]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[et])}else{if(Array.isArray(I.__webglFramebuffer))for(let et=0;et<I.__webglFramebuffer.length;et++)n.deleteFramebuffer(I.__webglFramebuffer[et]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let et=0;et<I.__webglColorRenderbuffer.length;et++)I.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[et]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let $=B.textures;for(let et=0,lt=$.length;et<lt;et++){let it=i.get($[et]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),o.memory.textures--),i.remove($[et])}i.remove(B)}let A=0;function R(){A=0}function C(){let B=A;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),A+=1,B}function P(B){let I=[];return I.push(B.wrapS),I.push(B.wrapT),I.push(B.wrapR||0),I.push(B.magFilter),I.push(B.minFilter),I.push(B.anisotropy),I.push(B.internalFormat),I.push(B.format),I.push(B.type),I.push(B.generateMipmaps),I.push(B.premultiplyAlpha),I.push(B.flipY),I.push(B.unpackAlignment),I.push(B.colorSpace),I.join()}function L(B,I){let $=i.get(B);if(B.isVideoTexture&&jt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&$.__version!==B.version){let et=B.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J($,B,I);return}}else B.isExternalTexture&&($.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+I)}function D(B,I){let $=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&$.__version!==B.version){J($,B,I);return}e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+I)}function F(B,I){let $=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&$.__version!==B.version){J($,B,I);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+I)}function N(B,I){let $=i.get(B);if(B.version>0&&$.__version!==B.version){tt($,B,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+I)}let z={[S0]:n.REPEAT,[cs]:n.CLAMP_TO_EDGE,[w0]:n.MIRRORED_REPEAT},V={[wn]:n.NEAREST,[_f]:n.NEAREST_MIPMAP_NEAREST,[oa]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[hc]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},X={[wf]:n.NEVER,[Pf]:n.ALWAYS,[Tf]:n.LESS,[Xh]:n.LEQUAL,[Ef]:n.EQUAL,[Rf]:n.GEQUAL,[Af]:n.GREATER,[Cf]:n.NOTEQUAL};function Z(B,I){if(I.type===mi&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===kn||I.magFilter===hc||I.magFilter===oa||I.magFilter===bi||I.minFilter===kn||I.minFilter===hc||I.minFilter===oa||I.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,z[I.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,z[I.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,z[I.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,V[I.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,V[I.minFilter]),I.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,X[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===wn||I.minFilter!==oa&&I.minFilter!==bi||I.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function at(B,I){let $=!1;B.__webglInit===void 0&&(B.__webglInit=!0,I.addEventListener("dispose",T));let et=I.source,lt=d.get(et);lt===void 0&&(lt={},d.set(et,lt));let it=P(I);if(it!==B.__cacheKey){lt[it]===void 0&&(lt[it]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),lt[it].usedTimes++;let qt=lt[B.__cacheKey];qt!==void 0&&(lt[B.__cacheKey].usedTimes--,qt.usedTimes===0&&y(I)),B.__cacheKey=it,B.__webglTexture=lt[it].texture}return $}function gt(B,I,$){return Math.floor(Math.floor(B/$)/I)}function ct(B,I,$,et){let it=B.updateRanges;if(it.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,$,et,I.data);else{it.sort((pt,Nt)=>pt.start-Nt.start);let qt=0;for(let pt=1;pt<it.length;pt++){let Nt=it[qt],$t=it[pt],j=Nt.start+Nt.count,rt=gt($t.start,I.width,4),Pt=gt(Nt.start,I.width,4);$t.start<=j+1&&rt===Pt&&gt($t.start+$t.count-1,I.width,4)===rt?Nt.count=Math.max(Nt.count,$t.start+$t.count-Nt.start):(++qt,it[qt]=$t)}it.length=qt+1;let Et=n.getParameter(n.UNPACK_ROW_LENGTH),Gt=n.getParameter(n.UNPACK_SKIP_PIXELS),Jt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let pt=0,Nt=it.length;pt<Nt;pt++){let $t=it[pt],j=Math.floor($t.start/4),rt=Math.ceil($t.count/4),Pt=j%I.width,G=Math.floor(j/I.width),ht=rt,dt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),e.texSubImage2D(n.TEXTURE_2D,0,Pt,G,ht,dt,$,et,I.data)}B.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Et),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Jt)}}function J(B,I,$){let et=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(et=n.TEXTURE_3D);let lt=at(B,I),it=I.source;e.bindTexture(et,B.__webglTexture,n.TEXTURE0+$);let qt=i.get(it);if(it.version!==qt.__version||lt===!0){e.activeTexture(n.TEXTURE0+$);let Et=ye.getPrimaries(ye.workingColorSpace),Gt=I.colorSpace===qi?null:ye.getPrimaries(I.colorSpace),Jt=I.colorSpace===qi||Et===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let pt=x(I.image,!1,s.maxTextureSize);pt=ge(I,pt);let Nt=r.convert(I.format,I.colorSpace),$t=r.convert(I.type),j=b(I.internalFormat,Nt,$t,I.colorSpace,I.isVideoTexture);Z(et,I);let rt,Pt=I.mipmaps,G=I.isVideoTexture!==!0,ht=qt.__version===void 0||lt===!0,dt=it.dataReady,_t=E(I,pt);if(I.isDepthTexture)j=M(I.format===Kr,I.type),ht&&(G?e.texStorage2D(n.TEXTURE_2D,1,j,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,j,pt.width,pt.height,0,Nt,$t,null));else if(I.isDataTexture)if(Pt.length>0){G&&ht&&e.texStorage2D(n.TEXTURE_2D,_t,j,Pt[0].width,Pt[0].height);for(let ot=0,nt=Pt.length;ot<nt;ot++)rt=Pt[ot],G?dt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,rt.width,rt.height,Nt,$t,rt.data):e.texImage2D(n.TEXTURE_2D,ot,j,rt.width,rt.height,0,Nt,$t,rt.data);I.generateMipmaps=!1}else G?(ht&&e.texStorage2D(n.TEXTURE_2D,_t,j,pt.width,pt.height),dt&&ct(I,pt,Nt,$t)):e.texImage2D(n.TEXTURE_2D,0,j,pt.width,pt.height,0,Nt,$t,pt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){G&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,j,Pt[0].width,Pt[0].height,pt.depth);for(let ot=0,nt=Pt.length;ot<nt;ot++)if(rt=Pt[ot],I.format!==$n)if(Nt!==null)if(G){if(dt)if(I.layerUpdates.size>0){let Ft=tu(rt.width,rt.height,I.format,I.type);for(let Ct of I.layerUpdates){let Xt=rt.data.subarray(Ct*Ft/rt.data.BYTES_PER_ELEMENT,(Ct+1)*Ft/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,Ct,rt.width,rt.height,1,Nt,Xt)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,rt.width,rt.height,pt.depth,Nt,rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,j,rt.width,rt.height,pt.depth,0,rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,rt.width,rt.height,pt.depth,Nt,$t,rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,j,rt.width,rt.height,pt.depth,0,Nt,$t,rt.data)}else{G&&ht&&e.texStorage2D(n.TEXTURE_2D,_t,j,Pt[0].width,Pt[0].height);for(let ot=0,nt=Pt.length;ot<nt;ot++)rt=Pt[ot],I.format!==$n?Nt!==null?G?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,rt.width,rt.height,Nt,rt.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,j,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?dt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,rt.width,rt.height,Nt,$t,rt.data):e.texImage2D(n.TEXTURE_2D,ot,j,rt.width,rt.height,0,Nt,$t,rt.data)}else if(I.isDataArrayTexture)if(G){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,j,pt.width,pt.height,pt.depth),dt)if(I.layerUpdates.size>0){let ot=tu(pt.width,pt.height,I.format,I.type);for(let nt of I.layerUpdates){let Ft=pt.data.subarray(nt*ot/pt.data.BYTES_PER_ELEMENT,(nt+1)*ot/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,pt.width,pt.height,1,Nt,$t,Ft)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Nt,$t,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,j,pt.width,pt.height,pt.depth,0,Nt,$t,pt.data);else if(I.isData3DTexture)G?(ht&&e.texStorage3D(n.TEXTURE_3D,_t,j,pt.width,pt.height,pt.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Nt,$t,pt.data)):e.texImage3D(n.TEXTURE_3D,0,j,pt.width,pt.height,pt.depth,0,Nt,$t,pt.data);else if(I.isFramebufferTexture){if(ht)if(G)e.texStorage2D(n.TEXTURE_2D,_t,j,pt.width,pt.height);else{let ot=pt.width,nt=pt.height;for(let Ft=0;Ft<_t;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,j,ot,nt,0,Nt,$t,null),ot>>=1,nt>>=1}}else if(Pt.length>0){if(G&&ht){let ot=ue(Pt[0]);e.texStorage2D(n.TEXTURE_2D,_t,j,ot.width,ot.height)}for(let ot=0,nt=Pt.length;ot<nt;ot++)rt=Pt[ot],G?dt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,Nt,$t,rt):e.texImage2D(n.TEXTURE_2D,ot,j,Nt,$t,rt);I.generateMipmaps=!1}else if(G){if(ht){let ot=ue(pt);e.texStorage2D(n.TEXTURE_2D,_t,j,ot.width,ot.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,$t,pt)}else e.texImage2D(n.TEXTURE_2D,0,j,Nt,$t,pt);m(I)&&p(et),qt.__version=it.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function tt(B,I,$){if(I.image.length!==6)return;let et=at(B,I),lt=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+$);let it=i.get(lt);if(lt.version!==it.__version||et===!0){e.activeTexture(n.TEXTURE0+$);let qt=ye.getPrimaries(ye.workingColorSpace),Et=I.colorSpace===qi?null:ye.getPrimaries(I.colorSpace),Gt=I.colorSpace===qi||qt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let Jt=I.isCompressedTexture||I.image[0].isCompressedTexture,pt=I.image[0]&&I.image[0].isDataTexture,Nt=[];for(let nt=0;nt<6;nt++)!Jt&&!pt?Nt[nt]=x(I.image[nt],!0,s.maxCubemapSize):Nt[nt]=pt?I.image[nt].image:I.image[nt],Nt[nt]=ge(I,Nt[nt]);let $t=Nt[0],j=r.convert(I.format,I.colorSpace),rt=r.convert(I.type),Pt=b(I.internalFormat,j,rt,I.colorSpace),G=I.isVideoTexture!==!0,ht=it.__version===void 0||et===!0,dt=lt.dataReady,_t=E(I,$t);Z(n.TEXTURE_CUBE_MAP,I);let ot;if(Jt){G&&ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,Pt,$t.width,$t.height);for(let nt=0;nt<6;nt++){ot=Nt[nt].mipmaps;for(let Ft=0;Ft<ot.length;Ft++){let Ct=ot[Ft];I.format!==$n?j!==null?G?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft,0,0,Ct.width,Ct.height,j,Ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft,Pt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft,0,0,Ct.width,Ct.height,j,rt,Ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft,Pt,Ct.width,Ct.height,0,j,rt,Ct.data)}}}else{if(ot=I.mipmaps,G&&ht){ot.length>0&&_t++;let nt=ue(Nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,Pt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(pt){G?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Nt[nt].width,Nt[nt].height,j,rt,Nt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Pt,Nt[nt].width,Nt[nt].height,0,j,rt,Nt[nt].data);for(let Ft=0;Ft<ot.length;Ft++){let Xt=ot[Ft].image[nt].image;G?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft+1,0,0,Xt.width,Xt.height,j,rt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft+1,Pt,Xt.width,Xt.height,0,j,rt,Xt.data)}}else{G?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,j,rt,Nt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Pt,j,rt,Nt[nt]);for(let Ft=0;Ft<ot.length;Ft++){let Ct=ot[Ft];G?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft+1,0,0,j,rt,Ct.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft+1,Pt,j,rt,Ct.image[nt])}}}m(I)&&p(n.TEXTURE_CUBE_MAP),it.__version=lt.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function St(B,I,$,et,lt,it){let qt=r.convert($.format,$.colorSpace),Et=r.convert($.type),Gt=b($.internalFormat,qt,Et,$.colorSpace),Jt=i.get(I),pt=i.get($);if(pt.__renderTarget=I,!Jt.__hasExternalTextures){let Nt=Math.max(1,I.width>>it),$t=Math.max(1,I.height>>it);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,it,Gt,Nt,$t,I.depth,0,qt,Et,null):e.texImage2D(lt,it,Gt,Nt,$t,0,qt,Et,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),xt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,lt,pt.__webglTexture,0,kt(I)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,lt,pt.__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(B,I,$){if(n.bindRenderbuffer(n.RENDERBUFFER,B),I.depthBuffer){let et=I.depthTexture,lt=et&&et.isDepthTexture?et.type:null,it=M(I.stencilBuffer,lt),qt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=kt(I);xt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et,it,I.width,I.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,it,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,it,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,qt,n.RENDERBUFFER,B)}else{let et=I.textures;for(let lt=0;lt<et.length;lt++){let it=et[lt],qt=r.convert(it.format,it.colorSpace),Et=r.convert(it.type),Gt=b(it.internalFormat,qt,Et,it.colorSpace),Jt=kt(I);$&&xt(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,Gt,I.width,I.height):xt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt,Gt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Gt,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(B,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=i.get(I.depthTexture);et.__renderTarget=I,(!et.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),L(I.depthTexture,0);let lt=et.__webglTexture,it=kt(I);if(I.depthTexture.format===Nr)xt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(I.depthTexture.format===Kr)xt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Q(B){let I=i.get(B),$=B.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==B.depthTexture){let et=B.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),et){let lt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,et.removeEventListener("dispose",lt)};et.addEventListener("dispose",lt),I.__depthDisposeCallback=lt}I.__boundDepthTexture=et}if(B.depthTexture&&!I.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let et=B.texture.mipmaps;et&&et.length>0?wt(I.__webglFramebuffer[0],B):wt(I.__webglFramebuffer,B)}else if($){I.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[et]),I.__webglDepthbuffer[et]===void 0)I.__webglDepthbuffer[et]=n.createRenderbuffer(),bt(I.__webglDepthbuffer[et],B,!1);else{let lt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=I.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,it)}}else{let et=B.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),bt(I.__webglDepthbuffer,B,!1);else{let lt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,it)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(B,I,$){let et=i.get(B);I!==void 0&&St(et.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Q(B)}function O(B){let I=B.texture,$=i.get(B),et=i.get(I);B.addEventListener("dispose",S);let lt=B.textures,it=B.isWebGLCubeRenderTarget===!0,qt=lt.length>1;if(qt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=I.version,o.memory.textures++),it){$.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(I.mipmaps&&I.mipmaps.length>0){$.__webglFramebuffer[Et]=[];for(let Gt=0;Gt<I.mipmaps.length;Gt++)$.__webglFramebuffer[Et][Gt]=n.createFramebuffer()}else $.__webglFramebuffer[Et]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){$.__webglFramebuffer=[];for(let Et=0;Et<I.mipmaps.length;Et++)$.__webglFramebuffer[Et]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(qt)for(let Et=0,Gt=lt.length;Et<Gt;Et++){let Jt=i.get(lt[Et]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&xt(B)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Et=0;Et<lt.length;Et++){let Gt=lt[Et];$.__webglColorRenderbuffer[Et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[Et]);let Jt=r.convert(Gt.format,Gt.colorSpace),pt=r.convert(Gt.type),Nt=b(Gt.internalFormat,Jt,pt,Gt.colorSpace,B.isXRRenderTarget===!0),$t=kt(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,Nt,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,$.__webglColorRenderbuffer[Et])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),bt($.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),Z(n.TEXTURE_CUBE_MAP,I);for(let Et=0;Et<6;Et++)if(I.mipmaps&&I.mipmaps.length>0)for(let Gt=0;Gt<I.mipmaps.length;Gt++)St($.__webglFramebuffer[Et][Gt],B,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Gt);else St($.__webglFramebuffer[Et],B,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);m(I)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(qt){for(let Et=0,Gt=lt.length;Et<Gt;Et++){let Jt=lt[Et],pt=i.get(Jt),Nt=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Nt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Nt,pt.__webglTexture),Z(Nt,Jt),St($.__webglFramebuffer,B,Jt,n.COLOR_ATTACHMENT0+Et,Nt,0),m(Jt)&&p(Nt)}e.unbindTexture()}else{let Et=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Et=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,et.__webglTexture),Z(Et,I),I.mipmaps&&I.mipmaps.length>0)for(let Gt=0;Gt<I.mipmaps.length;Gt++)St($.__webglFramebuffer[Gt],B,I,n.COLOR_ATTACHMENT0,Et,Gt);else St($.__webglFramebuffer,B,I,n.COLOR_ATTACHMENT0,Et,0);m(I)&&p(Et),e.unbindTexture()}B.depthBuffer&&Q(B)}function Tt(B){let I=B.textures;for(let $=0,et=I.length;$<et;$++){let lt=I[$];if(m(lt)){let it=v(B),qt=i.get(lt).__webglTexture;e.bindTexture(it,qt),p(it),e.unbindTexture()}}}let At=[],Dt=[];function Rt(B){if(B.samples>0){if(xt(B)===!1){let I=B.textures,$=B.width,et=B.height,lt=n.COLOR_BUFFER_BIT,it=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,qt=i.get(B),Et=I.length>1;if(Et)for(let Jt=0;Jt<I.length;Jt++)e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Jt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Jt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer);let Gt=B.texture.mipmaps;Gt&&Gt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Jt=0;Jt<I.length;Jt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),Et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,qt.__webglColorRenderbuffer[Jt]);let pt=i.get(I[Jt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pt,0)}n.blitFramebuffer(0,0,$,et,0,0,$,et,lt,n.NEAREST),l===!0&&(At.length=0,Dt.length=0,At.push(n.COLOR_ATTACHMENT0+Jt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(At.push(it),Dt.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Dt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Et)for(let Jt=0;Jt<I.length;Jt++){e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Jt,n.RENDERBUFFER,qt.__webglColorRenderbuffer[Jt]);let pt=i.get(I[Jt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Jt,n.TEXTURE_2D,pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let I=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function kt(B){return Math.min(s.maxSamples,B.samples)}function xt(B){let I=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function jt(B){let I=o.render.frame;h.get(B)!==I&&(h.set(B,I),B.update())}function ge(B,I){let $=B.colorSpace,et=B.format,lt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||$!==Bs&&$!==qi&&(ye.getTransfer($)===Te?(et!==$n||lt!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),I}function ue(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=L,this.setTexture2DArray=D,this.setTexture3D=F,this.setTextureCube=N,this.rebindTextures=ft,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=St,this.useMultisampledRTT=xt}function o6(n,t){function e(i,s=qi){let r,o=ye.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===dc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Oh)return n.BYTE;if(i===Bh)return n.SHORT;if(i===Xr)return n.UNSIGNED_SHORT;if(i===uc)return n.INT;if(i===Si)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===qr)return n.HALF_FLOAT;if(i===Hh)return n.ALPHA;if(i===Gh)return n.RGB;if(i===$n)return n.RGBA;if(i===Nr)return n.DEPTH_COMPONENT;if(i===Kr)return n.DEPTH_STENCIL;if(i===Zr)return n.RED;if(i===pc)return n.RED_INTEGER;if(i===Wh)return n.RG;if(i===mc)return n.RG_INTEGER;if(i===gc)return n.RGBA_INTEGER;if(i===aa||i===ca||i===la||i===ha)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xc||i===yc||i===vc||i===_c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mc||i===bc||i===Sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mc||i===bc)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wc||i===Tc||i===Ec||i===Ac||i===Cc||i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ec)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ac)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oc||i===Bc||i===zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Oc)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vc||i===Hc||i===Gc||i===Wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var a6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c6=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Xo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pe({vertexShader:a6,fragmentShader:c6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends vi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new fu,p={},v=e.getContextAttributes(),b=null,M=null,E=[],T=[],S=new zt,w=null,y=new tn;y.viewport=new Fe;let _=new tn;_.viewport=new Fe;let A=[y,_],R=new Q0,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let tt=E[J];return tt===void 0&&(tt=new zr,E[J]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(J){let tt=E[J];return tt===void 0&&(tt=new zr,E[J]=tt),tt.getGripSpace()},this.getHand=function(J){let tt=E[J];return tt===void 0&&(tt=new zr,E[J]=tt),tt.getHandSpace()};function L(J){let tt=T.indexOf(J.inputSource);if(tt===-1)return;let St=E[tt];St!==void 0&&(St.update(J.inputSource,J.frame,c||o),St.dispatchEvent({type:J.type,data:J.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",F);for(let J=0;J<E.length;J++){let tt=T[J];tt!==null&&(T[J]=null,E[J].disconnect(tt))}C=null,P=null,m.reset();for(let J in p)delete p[J];t.setRenderTarget(b),u=null,d=null,f=null,s=null,M=null,ct.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,bt=null,wt=null;v.depth&&(wt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?Kr:Nr,bt=v.stencil?Yr:Si);let Q={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Q),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new en(d.textureWidth,d.textureHeight,{format:$n,type:pi,depthTexture:new Ws(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new en(u.framebufferWidth,u.framebufferHeight,{format:$n,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(J){for(let tt=0;tt<J.removed.length;tt++){let St=J.removed[tt],bt=T.indexOf(St);bt>=0&&(T[bt]=null,E[bt].disconnect(St))}for(let tt=0;tt<J.added.length;tt++){let St=J.added[tt],bt=T.indexOf(St);if(bt===-1){for(let Q=0;Q<E.length;Q++)if(Q>=T.length){T.push(St),bt=Q;break}else if(T[Q]===null){T[Q]=St,bt=Q;break}if(bt===-1)break}let wt=E[bt];wt&&wt.connect(St)}}let N=new k,z=new k;function V(J,tt,St){N.setFromMatrixPosition(tt.matrixWorld),z.setFromMatrixPosition(St.matrixWorld);let bt=N.distanceTo(z),wt=tt.projectionMatrix.elements,Q=St.projectionMatrix.elements,ft=wt[14]/(wt[10]-1),O=wt[14]/(wt[10]+1),Tt=(wt[9]+1)/wt[5],At=(wt[9]-1)/wt[5],Dt=(wt[8]-1)/wt[0],Rt=(Q[8]+1)/Q[0],kt=ft*Dt,xt=ft*Rt,jt=bt/(-Dt+Rt),ge=jt*-Dt;if(tt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ge),J.translateZ(jt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),wt[10]===-1)J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let ue=ft+jt,B=O+jt,I=kt-ge,$=xt+(bt-ge),et=Tt*O/B*ue,lt=At*O/B*ue;J.projectionMatrix.makePerspective(I,$,et,lt,ue,B),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function X(J,tt){tt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(tt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let tt=J.near,St=J.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),R.near=_.near=y.near=tt,R.far=_.far=y.far=St,(C!==R.near||P!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,P=R.far),R.layers.mask=J.layers.mask|6,y.layers.mask=R.layers.mask&3,_.layers.mask=R.layers.mask&5;let bt=J.parent,wt=R.cameras;X(R,bt);for(let Q=0;Q<wt.length;Q++)X(wt[Q],bt);wt.length===2?V(R,y,_):R.projectionMatrix.copy(y.projectionMatrix),Z(J,R,bt)};function Z(J,tt,St){St===null?J.matrix.copy(tt.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(tt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Fr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(J){return p[J]};let at=null;function gt(J,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){let St=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let bt=!1;St.length!==R.cameras.length&&(R.cameras.length=0,bt=!0);for(let O=0;O<St.length;O++){let Tt=St[O],At=null;if(u!==null)At=u.getViewport(Tt);else{let Rt=f.getViewSubImage(d,Tt);At=Rt.viewport,O===0&&(t.setRenderTargetTextures(M,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(M))}let Dt=A[O];Dt===void 0&&(Dt=new tn,Dt.layers.enable(O),Dt.viewport=new Fe,A[O]=Dt),Dt.matrix.fromArray(Tt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Tt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(At.x,At.y,At.width,At.height),O===0&&(R.matrix.copy(Dt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),bt===!0&&R.cameras.push(Dt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let O=f.getDepthInformation(St[0]);O&&O.isValid&&O.texture&&m.init(O,s.renderState)}if(wt&&wt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let O=0;O<St.length;O++){let Tt=St[O].camera;if(Tt){let At=p[Tt];At||(At=new Xo,p[Tt]=At);let Dt=f.getCameraImage(Tt);At.sourceTexture=Dt}}}}for(let St=0;St<E.length;St++){let bt=T[St],wt=E[St];bt!==null&&wt!==void 0&&wt.update(bt,tt,c||o)}at&&at(J,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}let ct=new rp;ct.setAnimationLoop(gt),this.setAnimationLoop=function(J){at=J},this.dispose=function(){}}},$s=new Kn,l6=new oe;function h6(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,jh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===xn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===xn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),b=v.envMap,M=v.envMapRotation;b&&(m.envMap.value=b,$s.copy(M),$s.x*=-1,$s.y*=-1,$s.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),m.envMapRotation.value.setFromMatrix4(l6.makeRotationFromEuler($s)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function u6(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let M=b.program;i.uniformBlockBinding(v,M)}function c(v,b){let M=s[v.id];M===void 0&&(g(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",m));let E=b.program;i.updateUBOMapping(v,E);let T=t.render.frame;r[v.id]!==T&&(d(v),r[v.id]=T)}function h(v){let b=f();v.__bindingPointIndex=b;let M=n.createBuffer(),E=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let b=s[v.id],M=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,S=M.length;T<S;T++){let w=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,_=w.length;y<_;y++){let A=w[y];if(u(A,T,y,E)===!0){let R=A.__offset,C=Array.isArray(A.value)?A.value:[A.value],P=0;for(let L=0;L<C.length;L++){let D=C[L],F=x(D);typeof D=="number"||typeof D=="boolean"?(A.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,R+P,A.__data)):D.isMatrix3?(A.__data[0]=D.elements[0],A.__data[1]=D.elements[1],A.__data[2]=D.elements[2],A.__data[3]=0,A.__data[4]=D.elements[3],A.__data[5]=D.elements[4],A.__data[6]=D.elements[5],A.__data[7]=0,A.__data[8]=D.elements[6],A.__data[9]=D.elements[7],A.__data[10]=D.elements[8],A.__data[11]=0):(D.toArray(A.__data,P),P+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,b,M,E){let T=v.value,S=b+"_"+M;if(E[S]===void 0)return typeof T=="number"||typeof T=="boolean"?E[S]=T:E[S]=T.clone(),!0;{let w=E[S];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return E[S]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function g(v){let b=v.uniforms,M=0,E=16;for(let S=0,w=b.length;S<w;S++){let y=Array.isArray(b[S])?b[S]:[b[S]];for(let _=0,A=y.length;_<A;_++){let R=y[_],C=Array.isArray(R.value)?R.value:[R.value];for(let P=0,L=C.length;P<L;P++){let D=C[P],F=x(D),N=M%E,z=N%F.boundary,V=N+z;M+=z,V!==0&&E-V<F.storage&&(M+=E-V),R.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=M,M+=F.storage}}}let T=M%E;return T>0&&(M+=E-T),v.__size=M,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){let b=v.target;b.removeEventListener("dispose",m);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var jc=class{constructor(t={}){let{canvas:e=If(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,E=!1;this._outputColorSpace=sn;let T=0,S=0,w=null,y=-1,_=null,A=new Fe,R=new Fe,C=null,P=new mt(0),L=0,D=e.width,F=e.height,N=1,z=null,V=null,X=new Fe(0,0,D,F),Z=new Fe(0,0,D,F),at=!1,gt=new us,ct=!1,J=!1,tt=new oe,St=new k,bt=new Fe,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function ft(){return w===null?N:1}let O=i;function Tt(U,K){return e.getContext(U,K)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",ot,!1),O===null){let K="webgl2";if(O=Tt(K,U),O===null)throw Tt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let At,Dt,Rt,kt,xt,jt,ge,ue,B,I,$,et,lt,it,qt,Et,Gt,Jt,pt,Nt,$t,j,rt,Pt;function G(){At=new R4(O),At.init(),j=new o6(O,At),Dt=new b4(O,At,t,j),Rt=new s6(O,At),Dt.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),kt=new L4(O),xt=new X5,jt=new r6(O,At,Rt,xt,Dt,j,kt),ge=new w4(M),ue=new C4(M),B=new O2(O),rt=new _4(O,B),I=new P4(O,B,kt,rt),$=new U4(O,I,B,kt),pt=new D4(O,Dt,jt),Et=new S4(xt),et=new W5(M,ge,ue,At,Dt,rt,Et),lt=new h6(M,xt),it=new Y5,qt=new Q5(At),Jt=new v4(M,ge,ue,Rt,$,u,l),Gt=new n6(M,$,Dt),Pt=new u6(O,kt,Dt,Rt),Nt=new M4(O,At,kt),$t=new I4(O,At,kt),kt.programs=et.programs,M.capabilities=Dt,M.extensions=At,M.properties=xt,M.renderLists=it,M.shadowMap=Gt,M.state=Rt,M.info=kt}G();let ht=new pu(M,O);this.xr=ht,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let U=At.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=At.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(U){U!==void 0&&(N=U,this.setSize(D,F,!1))},this.getSize=function(U){return U.set(D,F)},this.setSize=function(U,K,q=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=U,F=K,e.width=Math.floor(U*N),e.height=Math.floor(K*N),q===!0&&(e.style.width=U+"px",e.style.height=K+"px"),this.setViewport(0,0,U,K)},this.getDrawingBufferSize=function(U){return U.set(D*N,F*N).floor()},this.setDrawingBufferSize=function(U,K,q){D=U,F=K,N=q,e.width=Math.floor(U*q),e.height=Math.floor(K*q),this.setViewport(0,0,U,K)},this.getCurrentViewport=function(U){return U.copy(A)},this.getViewport=function(U){return U.copy(X)},this.setViewport=function(U,K,q,Y){U.isVector4?X.set(U.x,U.y,U.z,U.w):X.set(U,K,q,Y),Rt.viewport(A.copy(X).multiplyScalar(N).round())},this.getScissor=function(U){return U.copy(Z)},this.setScissor=function(U,K,q,Y){U.isVector4?Z.set(U.x,U.y,U.z,U.w):Z.set(U,K,q,Y),Rt.scissor(R.copy(Z).multiplyScalar(N).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(U){Rt.setScissorTest(at=U)},this.setOpaqueSort=function(U){z=U},this.setTransparentSort=function(U){V=U},this.getClearColor=function(U){return U.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(U=!0,K=!0,q=!0){let Y=0;if(U){let W=!1;if(w!==null){let st=w.texture.format;W=st===gc||st===mc||st===pc}if(W){let st=w.texture.type,yt=st===pi||st===Si||st===Xr||st===Yr||st===dc||st===fc,It=Jt.getClearColor(),vt=Jt.getClearAlpha(),Lt=It.r,Zt=It.g,Ut=It.b;yt?(g[0]=Lt,g[1]=Zt,g[2]=Ut,g[3]=vt,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=Lt,x[1]=Zt,x[2]=Ut,x[3]=vt,O.clearBufferiv(O.COLOR,0,x))}else Y|=O.COLOR_BUFFER_BIT}K&&(Y|=O.DEPTH_BUFFER_BIT),q&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Jt.dispose(),it.dispose(),qt.dispose(),xt.dispose(),ge.dispose(),ue.dispose(),$.dispose(),rt.dispose(),Pt.dispose(),et.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Ee),ht.removeEventListener("sessionend",fn),Se.stop()};function dt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let U=kt.autoReset,K=Gt.enabled,q=Gt.autoUpdate,Y=Gt.needsUpdate,W=Gt.type;G(),kt.autoReset=U,Gt.enabled=K,Gt.autoUpdate=q,Gt.needsUpdate=Y,Gt.type=W}function ot(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function nt(U){let K=U.target;K.removeEventListener("dispose",nt),Ft(K)}function Ft(U){Ct(U),xt.remove(U)}function Ct(U){let K=xt.get(U).programs;K!==void 0&&(K.forEach(function(q){et.releaseProgram(q)}),U.isShaderMaterial&&et.releaseShaderCache(U))}this.renderBufferDirect=function(U,K,q,Y,W,st){K===null&&(K=wt);let yt=W.isMesh&&W.matrixWorld.determinant()<0,It=Bt(U,K,q,Y,W);Rt.setMaterial(Y,yt);let vt=q.index,Lt=1;if(Y.wireframe===!0){if(vt=I.getWireframeAttribute(q),vt===void 0)return;Lt=2}let Zt=q.drawRange,Ut=q.attributes.position,te=Zt.start*Lt,se=(Zt.start+Zt.count)*Lt;st!==null&&(te=Math.max(te,st.start*Lt),se=Math.min(se,(st.start+st.count)*Lt)),vt!==null?(te=Math.max(te,0),se=Math.min(se,vt.count)):Ut!=null&&(te=Math.max(te,0),se=Math.min(se,Ut.count));let ce=se-te;if(ce<0||ce===1/0)return;rt.setup(W,Y,It,q,vt);let ve,Pe=Nt;if(vt!==null&&(ve=B.get(vt),Pe=$t,Pe.setIndex(ve)),W.isMesh)Y.wireframe===!0?(Rt.setLineWidth(Y.wireframeLinewidth*ft()),Pe.setMode(O.LINES)):Pe.setMode(O.TRIANGLES);else if(W.isLine){let ee=Y.linewidth;ee===void 0&&(ee=1),Rt.setLineWidth(ee*ft()),W.isLineSegments?Pe.setMode(O.LINES):W.isLineLoop?Pe.setMode(O.LINE_LOOP):Pe.setMode(O.LINE_STRIP)}else W.isPoints?Pe.setMode(O.POINTS):W.isSprite&&Pe.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))Pe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ee=W._multiDrawStarts,Be=W._multiDrawCounts,_e=W._multiDrawCount,Dn=vt?B.get(vt).bytesPerElement:1,vr=xt.get(Y).currentProgram.getUniforms();for(let Un=0;Un<_e;Un++)vr.setValue(O,"_gl_DrawID",Un),Pe.render(ee[Un]/Dn,Be[Un])}else if(W.isInstancedMesh)Pe.renderInstances(te,ce,W.count);else if(q.isInstancedBufferGeometry){let ee=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Be=Math.min(q.instanceCount,ee);Pe.renderInstances(te,ce,Be)}else Pe.render(te,ce)};function Xt(U,K,q){U.transparent===!0&&U.side===Tn&&U.forceSinglePass===!1?(U.side=xn,U.needsUpdate=!0,Li(U,K,q),U.side=Vi,U.needsUpdate=!0,Li(U,K,q),U.side=Tn):Li(U,K,q)}this.compile=function(U,K,q=null){q===null&&(q=U),p=qt.get(q),p.init(K),b.push(p),q.traverseVisible(function(W){W.isLight&&W.layers.test(K.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),U!==q&&U.traverseVisible(function(W){W.isLight&&W.layers.test(K.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let Y=new Set;return U.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let st=W.material;if(st)if(Array.isArray(st))for(let yt=0;yt<st.length;yt++){let It=st[yt];Xt(It,q,W),Y.add(It)}else Xt(st,q,W),Y.add(st)}),p=b.pop(),Y},this.compileAsync=function(U,K,q=null){let Y=this.compile(U,K,q);return new Promise(W=>{function st(){if(Y.forEach(function(yt){xt.get(yt).currentProgram.isReady()&&Y.delete(yt)}),Y.size===0){W(U);return}setTimeout(st,10)}At.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Yt=null;function Me(U){Yt&&Yt(U)}function Ee(){Se.stop()}function fn(){Se.start()}let Se=new rp;Se.setAnimationLoop(Me),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(U){Yt=U,ht.setAnimationLoop(U),U===null?Se.stop():Se.start()},ht.addEventListener("sessionstart",Ee),ht.addEventListener("sessionend",fn),this.render=function(U,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(K),K=ht.getCamera()),U.isScene===!0&&U.onBeforeRender(M,U,K,w),p=qt.get(U,b.length),p.init(K),b.push(p),tt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),gt.setFromProjectionMatrix(tt,hi,K.reversedDepth),J=this.localClippingEnabled,ct=Et.init(this.clippingPlanes,J),m=it.get(U,v.length),m.init(),v.push(m),ht.enabled===!0&&ht.isPresenting===!0){let st=M.xr.getDepthSensingMesh();st!==null&&Ln(st,K,-1/0,M.sortObjects)}Ln(U,K,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(z,V),Q=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Q&&Jt.addToRenderList(m,U),this.info.render.frame++,ct===!0&&Et.beginShadows();let q=p.state.shadowsArray;Gt.render(q,U,K),ct===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,W=m.transmissive;if(p.setupLights(),K.isArrayCamera){let st=K.cameras;if(W.length>0)for(let yt=0,It=st.length;yt<It;yt++){let vt=st[yt];xr(Y,W,U,vt)}Q&&Jt.render(U);for(let yt=0,It=st.length;yt<It;yt++){let vt=st[yt];es(m,U,vt,vt.viewport)}}else W.length>0&&xr(Y,W,U,K),Q&&Jt.render(U),es(m,U,K);w!==null&&S===0&&(jt.updateMultisampleRenderTarget(w),jt.updateRenderTargetMipmap(w)),U.isScene===!0&&U.onAfterRender(M,U,K),rt.resetDefaultState(),y=-1,_=null,b.pop(),b.length>0?(p=b[b.length-1],ct===!0&&Et.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ln(U,K,q,Y){if(U.visible===!1)return;if(U.layers.test(K.layers)){if(U.isGroup)q=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(K);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||gt.intersectsSprite(U)){Y&&bt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(tt);let yt=$.update(U),It=U.material;It.visible&&m.push(U,yt,It,q,bt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||gt.intersectsObject(U))){let yt=$.update(U),It=U.material;if(Y&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),bt.copy(U.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),bt.copy(yt.boundingSphere.center)),bt.applyMatrix4(U.matrixWorld).applyMatrix4(tt)),Array.isArray(It)){let vt=yt.groups;for(let Lt=0,Zt=vt.length;Lt<Zt;Lt++){let Ut=vt[Lt],te=It[Ut.materialIndex];te&&te.visible&&m.push(U,yt,te,q,bt.z,Ut)}}else It.visible&&m.push(U,yt,It,q,bt.z,null)}}let st=U.children;for(let yt=0,It=st.length;yt<It;yt++)Ln(st[yt],K,q,Y)}function es(U,K,q,Y){let W=U.opaque,st=U.transmissive,yt=U.transparent;p.setupLightsView(q),ct===!0&&Et.setGlobalState(M.clippingPlanes,q),Y&&Rt.viewport(A.copy(Y)),W.length>0&&Ye(W,K,q),st.length>0&&Ye(st,K,q),yt.length>0&&Ye(yt,K,q),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function xr(U,K,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new en(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?qr:pi,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));let st=p.state.transmissionRenderTarget[Y.id],yt=Y.viewport||A;st.setSize(yt.z*M.transmissionResolutionScale,yt.w*M.transmissionResolutionScale);let It=M.getRenderTarget(),vt=M.getActiveCubeFace(),Lt=M.getActiveMipmapLevel();M.setRenderTarget(st),M.getClearColor(P),L=M.getClearAlpha(),L<1&&M.setClearColor(16777215,.5),M.clear(),Q&&Jt.render(q);let Zt=M.toneMapping;M.toneMapping=Xi;let Ut=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),ct===!0&&Et.setGlobalState(M.clippingPlanes,Y),Ye(U,q,Y),jt.updateMultisampleRenderTarget(st),jt.updateRenderTargetMipmap(st),At.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let se=0,ce=K.length;se<ce;se++){let ve=K[se],Pe=ve.object,ee=ve.geometry,Be=ve.material,_e=ve.group;if(Be.side===Tn&&Pe.layers.test(Y.layers)){let Dn=Be.side;Be.side=xn,Be.needsUpdate=!0,Ue(Pe,q,Y,ee,Be,_e),Be.side=Dn,Be.needsUpdate=!0,te=!0}}te===!0&&(jt.updateMultisampleRenderTarget(st),jt.updateRenderTargetMipmap(st))}M.setRenderTarget(It,vt,Lt),M.setClearColor(P,L),Ut!==void 0&&(Y.viewport=Ut),M.toneMapping=Zt}function Ye(U,K,q){let Y=K.isScene===!0?K.overrideMaterial:null;for(let W=0,st=U.length;W<st;W++){let yt=U[W],It=yt.object,vt=yt.geometry,Lt=yt.group,Zt=yt.material;Zt.allowOverride===!0&&Y!==null&&(Zt=Y),It.layers.test(q.layers)&&Ue(It,K,q,vt,Zt,Lt)}}function Ue(U,K,q,Y,W,st){U.onBeforeRender(M,K,q,Y,W,st),U.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),W.onBeforeRender(M,K,q,Y,U,st),W.transparent===!0&&W.side===Tn&&W.forceSinglePass===!1?(W.side=xn,W.needsUpdate=!0,M.renderBufferDirect(q,K,Y,W,U,st),W.side=Vi,W.needsUpdate=!0,M.renderBufferDirect(q,K,Y,W,U,st),W.side=Tn):M.renderBufferDirect(q,K,Y,W,U,st),U.onAfterRender(M,K,q,Y,W,st)}function Li(U,K,q){K.isScene!==!0&&(K=wt);let Y=xt.get(U),W=p.state.lights,st=p.state.shadowsArray,yt=W.state.version,It=et.getParameters(U,W.state,st,K,q),vt=et.getProgramCacheKey(It),Lt=Y.programs;Y.environment=U.isMeshStandardMaterial?K.environment:null,Y.fog=K.fog,Y.envMap=(U.isMeshStandardMaterial?ue:ge).get(U.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&U.envMap===null?K.environmentRotation:U.envMapRotation,Lt===void 0&&(U.addEventListener("dispose",nt),Lt=new Map,Y.programs=Lt);let Zt=Lt.get(vt);if(Zt!==void 0){if(Y.currentProgram===Zt&&Y.lightsStateVersion===yt)return Ot(U,It),Zt}else It.uniforms=et.getUniforms(U),U.onBeforeCompile(It,M),Zt=et.acquireProgram(It,vt),Lt.set(vt,Zt),Y.uniforms=It.uniforms;let Ut=Y.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Ut.clippingPlanes=Et.uniform),Ot(U,It),Y.needsLights=Qt(U),Y.lightsStateVersion=yt,Y.needsLights&&(Ut.ambientLightColor.value=W.state.ambient,Ut.lightProbe.value=W.state.probe,Ut.directionalLights.value=W.state.directional,Ut.directionalLightShadows.value=W.state.directionalShadow,Ut.spotLights.value=W.state.spot,Ut.spotLightShadows.value=W.state.spotShadow,Ut.rectAreaLights.value=W.state.rectArea,Ut.ltc_1.value=W.state.rectAreaLTC1,Ut.ltc_2.value=W.state.rectAreaLTC2,Ut.pointLights.value=W.state.point,Ut.pointLightShadows.value=W.state.pointShadow,Ut.hemisphereLights.value=W.state.hemi,Ut.directionalShadowMap.value=W.state.directionalShadowMap,Ut.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ut.spotShadowMap.value=W.state.spotShadowMap,Ut.spotLightMatrix.value=W.state.spotLightMatrix,Ut.spotLightMap.value=W.state.spotLightMap,Ut.pointShadowMap.value=W.state.pointShadowMap,Ut.pointShadowMatrix.value=W.state.pointShadowMatrix),Y.currentProgram=Zt,Y.uniformsList=null,Zt}function yr(U){if(U.uniformsList===null){let K=U.currentProgram.getUniforms();U.uniformsList=Qr.seqWithValue(K.seq,U.uniforms)}return U.uniformsList}function Ot(U,K){let q=xt.get(U);q.outputColorSpace=K.outputColorSpace,q.batching=K.batching,q.batchingColor=K.batchingColor,q.instancing=K.instancing,q.instancingColor=K.instancingColor,q.instancingMorph=K.instancingMorph,q.skinning=K.skinning,q.morphTargets=K.morphTargets,q.morphNormals=K.morphNormals,q.morphColors=K.morphColors,q.morphTargetsCount=K.morphTargetsCount,q.numClippingPlanes=K.numClippingPlanes,q.numIntersection=K.numClipIntersection,q.vertexAlphas=K.vertexAlphas,q.vertexTangents=K.vertexTangents,q.toneMapping=K.toneMapping}function Bt(U,K,q,Y,W){K.isScene!==!0&&(K=wt),jt.resetTextureUnits();let st=K.fog,yt=Y.isMeshStandardMaterial?K.environment:null,It=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Bs,vt=(Y.isMeshStandardMaterial?ue:ge).get(Y.envMap||yt),Lt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Zt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ut=!!q.morphAttributes.position,te=!!q.morphAttributes.normal,se=!!q.morphAttributes.color,ce=Xi;Y.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ce=M.toneMapping);let ve=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Pe=ve!==void 0?ve.length:0,ee=xt.get(Y),Be=p.state.lights;if(ct===!0&&(J===!0||U!==_)){let pn=U===_&&Y.id===y;Et.setState(Y,U,pn)}let _e=!1;Y.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Be.state.version||ee.outputColorSpace!==It||W.isBatchedMesh&&ee.batching===!1||!W.isBatchedMesh&&ee.batching===!0||W.isBatchedMesh&&ee.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ee.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ee.instancing===!1||!W.isInstancedMesh&&ee.instancing===!0||W.isSkinnedMesh&&ee.skinning===!1||!W.isSkinnedMesh&&ee.skinning===!0||W.isInstancedMesh&&ee.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ee.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ee.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ee.instancingMorph===!1&&W.morphTexture!==null||ee.envMap!==vt||Y.fog===!0&&ee.fog!==st||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Et.numPlanes||ee.numIntersection!==Et.numIntersection)||ee.vertexAlphas!==Lt||ee.vertexTangents!==Zt||ee.morphTargets!==Ut||ee.morphNormals!==te||ee.morphColors!==se||ee.toneMapping!==ce||ee.morphTargetsCount!==Pe)&&(_e=!0):(_e=!0,ee.__version=Y.version);let Dn=ee.currentProgram;_e===!0&&(Dn=Li(Y,K,W));let vr=!1,Un=!1,_o=!1,ze=Dn.getUniforms(),Wn=ee.uniforms;if(Rt.useProgram(Dn.program)&&(vr=!0,Un=!0,_o=!0),Y.id!==y&&(y=Y.id,Un=!0),vr||_!==U){Rt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),ze.setValue(O,"projectionMatrix",U.projectionMatrix),ze.setValue(O,"viewMatrix",U.matrixWorldInverse);let Sn=ze.map.cameraPosition;Sn!==void 0&&Sn.setValue(O,St.setFromMatrixPosition(U.matrixWorld)),Dt.logarithmicDepthBuffer&&ze.setValue(O,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ze.setValue(O,"isOrthographic",U.isOrthographicCamera===!0),_!==U&&(_=U,Un=!0,_o=!0)}if(W.isSkinnedMesh){ze.setOptional(O,W,"bindMatrix"),ze.setOptional(O,W,"bindMatrixInverse");let pn=W.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),ze.setValue(O,"boneTexture",pn.boneTexture,jt))}W.isBatchedMesh&&(ze.setOptional(O,W,"batchingTexture"),ze.setValue(O,"batchingTexture",W._matricesTexture,jt),ze.setOptional(O,W,"batchingIdTexture"),ze.setValue(O,"batchingIdTexture",W._indirectTexture,jt),ze.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&ze.setValue(O,"batchingColorTexture",W._colorsTexture,jt));let Xn=q.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&pt.update(W,q,Dn),(Un||ee.receiveShadow!==W.receiveShadow)&&(ee.receiveShadow=W.receiveShadow,ze.setValue(O,"receiveShadow",W.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Wn.envMap.value=vt,Wn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&K.environment!==null&&(Wn.envMapIntensity.value=K.environmentIntensity),Un&&(ze.setValue(O,"toneMappingExposure",M.toneMappingExposure),ee.needsLights&&ae(Wn,_o),st&&Y.fog===!0&&lt.refreshFogUniforms(Wn,st),lt.refreshMaterialUniforms(Wn,Y,N,F,p.state.transmissionRenderTarget[U.id]),Qr.upload(O,yr(ee),Wn,jt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Qr.upload(O,yr(ee),Wn,jt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ze.setValue(O,"center",W.center),ze.setValue(O,"modelViewMatrix",W.modelViewMatrix),ze.setValue(O,"normalMatrix",W.normalMatrix),ze.setValue(O,"modelMatrix",W.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let pn=Y.uniformsGroups;for(let Sn=0,jl=pn.length;Sn<jl;Sn++){let Ps=pn[Sn];Pt.update(Ps,Dn),Pt.bind(Ps,Dn)}}return Dn}function ae(U,K){U.ambientLightColor.needsUpdate=K,U.lightProbe.needsUpdate=K,U.directionalLights.needsUpdate=K,U.directionalLightShadows.needsUpdate=K,U.pointLights.needsUpdate=K,U.pointLightShadows.needsUpdate=K,U.spotLights.needsUpdate=K,U.spotLightShadows.needsUpdate=K,U.rectAreaLights.needsUpdate=K,U.hemisphereLights.needsUpdate=K}function Qt(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(U,K,q){let Y=xt.get(U);Y.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),xt.get(U.texture).__webglTexture=K,xt.get(U.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,K){let q=xt.get(U);q.__webglFramebuffer=K,q.__useDefaultFramebuffer=K===void 0};let Kt=O.createFramebuffer();this.setRenderTarget=function(U,K=0,q=0){w=U,T=K,S=q;let Y=!0,W=null,st=!1,yt=!1;if(U){let vt=xt.get(U);if(vt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(O.FRAMEBUFFER,null),Y=!1;else if(vt.__webglFramebuffer===void 0)jt.setupRenderTarget(U);else if(vt.__hasExternalTextures)jt.rebindTextures(U,xt.get(U.texture).__webglTexture,xt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Ut=U.depthTexture;if(vt.__boundDepthTexture!==Ut){if(Ut!==null&&xt.has(Ut)&&(U.width!==Ut.image.width||U.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(U)}}let Lt=U.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(yt=!0);let Zt=xt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Zt[K])?W=Zt[K][q]:W=Zt[K],st=!0):U.samples>0&&jt.useMultisampledRTT(U)===!1?W=xt.get(U).__webglMultisampledFramebuffer:Array.isArray(Zt)?W=Zt[q]:W=Zt,A.copy(U.viewport),R.copy(U.scissor),C=U.scissorTest}else A.copy(X).multiplyScalar(N).floor(),R.copy(Z).multiplyScalar(N).floor(),C=at;if(q!==0&&(W=Kt),Rt.bindFramebuffer(O.FRAMEBUFFER,W)&&Y&&Rt.drawBuffers(U,W),Rt.viewport(A),Rt.scissor(R),Rt.setScissorTest(C),st){let vt=xt.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt.__webglTexture,q)}else if(yt){let vt=K;for(let Lt=0;Lt<U.textures.length;Lt++){let Zt=xt.get(U.textures[Lt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Lt,Zt.__webglTexture,q,vt)}}else if(U!==null&&q!==0){let vt=xt.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vt.__webglTexture,q)}y=-1},this.readRenderTargetPixels=function(U,K,q,Y,W,st,yt,It=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=xt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&yt!==void 0&&(vt=vt[yt]),vt){Rt.bindFramebuffer(O.FRAMEBUFFER,vt);try{let Lt=U.textures[It],Zt=Lt.format,Ut=Lt.type;if(!Dt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=U.width-Y&&q>=0&&q<=U.height-W&&(U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+It),O.readPixels(K,q,Y,W,j.convert(Zt),j.convert(Ut),st))}finally{let Lt=w!==null?xt.get(w).__webglFramebuffer:null;Rt.bindFramebuffer(O.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(U,K,q,Y,W,st,yt,It=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=xt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&yt!==void 0&&(vt=vt[yt]),vt)if(K>=0&&K<=U.width-Y&&q>=0&&q<=U.height-W){Rt.bindFramebuffer(O.FRAMEBUFFER,vt);let Lt=U.textures[It],Zt=Lt.format,Ut=Lt.type;if(!Dt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,te),O.bufferData(O.PIXEL_PACK_BUFFER,st.byteLength,O.STREAM_READ),U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+It),O.readPixels(K,q,Y,W,j.convert(Zt),j.convert(Ut),0);let se=w!==null?xt.get(w).__webglFramebuffer:null;Rt.bindFramebuffer(O.FRAMEBUFFER,se);let ce=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Lf(O,ce,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,te),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,st),O.deleteBuffer(te),O.deleteSync(ce),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,K=null,q=0){let Y=Math.pow(2,-q),W=Math.floor(U.image.width*Y),st=Math.floor(U.image.height*Y),yt=K!==null?K.x:0,It=K!==null?K.y:0;jt.setTexture2D(U,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,yt,It,W,st),Rt.unbindTexture()};let Re=O.createFramebuffer(),xe=O.createFramebuffer();this.copyTextureToTexture=function(U,K,q=null,Y=null,W=0,st=null){st===null&&(W!==0?(kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=W,W=0):st=0);let yt,It,vt,Lt,Zt,Ut,te,se,ce,ve=U.isCompressedTexture?U.mipmaps[st]:U.image;if(q!==null)yt=q.max.x-q.min.x,It=q.max.y-q.min.y,vt=q.isBox3?q.max.z-q.min.z:1,Lt=q.min.x,Zt=q.min.y,Ut=q.isBox3?q.min.z:0;else{let Xn=Math.pow(2,-W);yt=Math.floor(ve.width*Xn),It=Math.floor(ve.height*Xn),U.isDataArrayTexture?vt=ve.depth:U.isData3DTexture?vt=Math.floor(ve.depth*Xn):vt=1,Lt=0,Zt=0,Ut=0}Y!==null?(te=Y.x,se=Y.y,ce=Y.z):(te=0,se=0,ce=0);let Pe=j.convert(K.format),ee=j.convert(K.type),Be;K.isData3DTexture?(jt.setTexture3D(K,0),Be=O.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(jt.setTexture2DArray(K,0),Be=O.TEXTURE_2D_ARRAY):(jt.setTexture2D(K,0),Be=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,K.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,K.unpackAlignment);let _e=O.getParameter(O.UNPACK_ROW_LENGTH),Dn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),vr=O.getParameter(O.UNPACK_SKIP_PIXELS),Un=O.getParameter(O.UNPACK_SKIP_ROWS),_o=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ve.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ve.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Lt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Zt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ut);let ze=U.isDataArrayTexture||U.isData3DTexture,Wn=K.isDataArrayTexture||K.isData3DTexture;if(U.isDepthTexture){let Xn=xt.get(U),pn=xt.get(K),Sn=xt.get(Xn.__renderTarget),jl=xt.get(pn.__renderTarget);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,jl.__webglFramebuffer);for(let Ps=0;Ps<vt;Ps++)ze&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.get(U).__webglTexture,W,Ut+Ps),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.get(K).__webglTexture,st,ce+Ps)),O.blitFramebuffer(Lt,Zt,yt,It,te,se,yt,It,O.DEPTH_BUFFER_BIT,O.NEAREST);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||U.isRenderTargetTexture||xt.has(U)){let Xn=xt.get(U),pn=xt.get(K);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,Re),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,xe);for(let Sn=0;Sn<vt;Sn++)ze?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xn.__webglTexture,W,Ut+Sn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Xn.__webglTexture,W),Wn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pn.__webglTexture,st,ce+Sn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pn.__webglTexture,st),W!==0?O.blitFramebuffer(Lt,Zt,yt,It,te,se,yt,It,O.COLOR_BUFFER_BIT,O.NEAREST):Wn?O.copyTexSubImage3D(Be,st,te,se,ce+Sn,Lt,Zt,yt,It):O.copyTexSubImage2D(Be,st,te,se,Lt,Zt,yt,It);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Wn?U.isDataTexture||U.isData3DTexture?O.texSubImage3D(Be,st,te,se,ce,yt,It,vt,Pe,ee,ve.data):K.isCompressedArrayTexture?O.compressedTexSubImage3D(Be,st,te,se,ce,yt,It,vt,Pe,ve.data):O.texSubImage3D(Be,st,te,se,ce,yt,It,vt,Pe,ee,ve):U.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,st,te,se,yt,It,Pe,ee,ve.data):U.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,st,te,se,ve.width,ve.height,Pe,ve.data):O.texSubImage2D(O.TEXTURE_2D,st,te,se,yt,It,Pe,ee,ve);O.pixelStorei(O.UNPACK_ROW_LENGTH,_e),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Dn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,vr),O.pixelStorei(O.UNPACK_SKIP_ROWS,Un),O.pixelStorei(O.UNPACK_SKIP_IMAGES,_o),st===0&&K.generateMipmaps&&O.generateMipmap(Be),Rt.unbindTexture()},this.initRenderTarget=function(U){xt.get(U).__webglFramebuffer===void 0&&jt.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?jt.setTextureCube(U,0):U.isData3DTexture?jt.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?jt.setTexture2DArray(U,0):jt.setTexture2D(U,0),Rt.unbindTexture()},this.resetState=function(){T=0,S=0,w=null,Rt.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var xs=(...n)=>new k(...n),da=n=>n?9.43:5.64;function $c(n,t){let e=Math.min(.94,6/n),i=Math.max(n*e,2),s=t?Math.min(2.94,2.22+.095*n):n>9?2.74:2.36,r=da(t),o=t?.816:i*.5+s*.5+.53,a=t?-2.63:-.37,l=t?-s*.5-2.89:1.64,c=Math.max(4.08,Math.min(5.4,i));return{pitch:e,len:i,size:s,rise:r,center:o,panelX:a,mid:l,span:c}}function gu(n,t){let{pitch:e,len:i,size:s,center:r,panelX:o,mid:a,span:l}=$c(n,t),c=[];function h(d,u,g,x,m,p){for(let v of[d,u])for(let b of[g,x])for(let M of[m,p])c.push(xs(v,b,M))}h(-1.62,1.47,-.884,.111,-i*.5-.32,i*.5+.11),h(-1.7,-1.28,-2.33,-.82,-l*.5-.09,l*.5+.09),h(o-.29,o+.29,a-s*.5-.35,a+s*.5+.47,r-s*.5-.15,r+s*.5+.15);let f=e*(n-1);for(let d=0;d<=16;d++){let u=d/16,g=(n===1?.46:1.5+.75*f)*Math.sin(u*Math.PI)+.072;for(let x of[-1.21,1.23])c.push(xs(x,g,f*(u-.5)))}return c}function hp(n,t,e,i){let s=e/i<.76,{rise:r}=$c(n,s),o=xs(-7.97+7*t,.62+r,0),a=(s?xs(-14.22,3.84,4.18):xs(-11.9,3.75,5.9)).normalize(),l=i<=460?60:i<=600?e<=560?135:78:s?.12*i+99:e<1e3?152:93,c=i-(i<=460?124:i<=600?153:e<761?.02*i+168:.04*i+172),h=e>850&&i>680?174:46,f=e-(e>760?77:47);return fa(o,gu(n,s),a,e,i,{left:h,rightEdge:f,top:l,bottom:c},8.9)}function fa(n,t,e,i,s,{left:r,rightEdge:o,top:a,bottom:l},c){let h=xs().crossVectors(xs(0,1,0),e).normalize(),f=xs().crossVectors(e,h),d=.5*s/Math.tan(21*Math.PI/180);function u(p,v,b){let M=v/d,E=b/d,T=-1/0,S=1/0;for(let w of t){let y=w.dot(p),_=w.dot(e);T=Math.max(T,y+E*_),S=Math.min(S,y+M*_)}return{d:(T-S)/(E-M),shift:w=>(T+S-(E+M)*w)*.5}}let g=u(h,r-i*.5,o-i*.5),x=u(f,s*.5-l,s*.5-a),m=Math.max(c,g.d,x.d);return n.addScaledVector(h,g.shift(m)).addScaledVector(f,x.shift(m)),{position:n,offset:e.multiplyScalar(m)}}function Qc(n,t){let e=n/t<.94,i=(e?new k(-44,65,1.2):new k(-16.92,30,36)).normalize(),s=new k(-1,0,-5.2),r=[];function o(g,x,m,p,v,b){for(let M of[g,x])for(let E of[m,p])for(let T of[v,b])r.push(new k(M,E,T).sub(s))}o(-14.72,12.53,.34,7.05,-14.43,-7.51),o(-14.45,12.3,-4.41,.4,-14.03,-7.86),o(-9.41,7.75,1.1,8.35,-6.6,-4.13),o(-14.81,16.32,-4.41,3.25,-4.29,4.53),o(-11.85,10,3,6.4,-4.29,3.72),o(12.18,16.22,1.6,5.09,-3.16,3.16);let a=t<465,l=a?67:t<=600&&n<=560?164:t<=620?132:n<840?Math.max(.12*t+151,193):n<1170?140:103,c=n<761?.02*t+104:.04*t+115,h=t-(a?96:c+(e&&t>620?54:0)),f=n>=1170?171:n>850?156:n<=600?32:58,d=n-(n<=760?43:77);return{envelope:r.map(g=>g.clone().add(s)),...fa(s,r,i,n,t,{left:f,rightEdge:d,top:l,bottom:h},32)}}function up(n,t){let e=document.getElementById("twins"),i=Array.from(e.querySelectorAll("button"));for(let c of i)c.onclick=()=>t(c.dataset.route);let s,r,o,a;function l(){let c=innerWidth,h=innerHeight,f=o,d=S=>{let w=S.project(n);return{x:(.5+w.x*.5)*c,y:(.5-w.y*.5)*h}};function u(S,w,y,_){let A=S.offsetWidth,R=S.offsetHeight;if(w=Math.round(w-A*.5),y=Math.round(y-R*.5),w<3||w+A>c-3||y<3||y+R>h-3||g.some(C=>w+A+4>C.left&&w-4<C.right&&y+R+4>C.top&&y-4<C.bottom)){S.hidden=!0;return}S.style.transform="translate3d("+w+"px,"+y+"px,0)",S.dataset.dir=_,g.push({left:w,right:w+A,top:y,bottom:y+R})}let g=["header","#hud","#map","#camera","#mini","footer"].map(S=>document.querySelector(S).getBoundingClientRect()),x=g.length,[m,p,v]=i;for(let S of i)S.hidden=!1;let b=f.map(S=>d(S.clone())),M=Math.min(...b.map(S=>S.y)),E=Math.max(...b.map(S=>S.y));function T(S){let w=1/0,y=v.offsetWidth*.5+7;for(let _ of b){Math.abs(_.x-S)<=y&&(w=Math.min(w,_.y));for(let A of b)if(!(_.x>=A.x))for(let R of[S-y,S+y])R>_.x&&R<A.x&&(w=Math.min(w,_.y+(A.y-_.y)*(R-_.x)/(A.x-_.x)))}return w}if(h<=600&&c<=560&&h>=510){let S=M-21;u(m,c*.5-99,S,"none"),u(v,c*.5,S,"none"),u(p,c*.5+99,S,"none")}else if(c/h<.94){let S=d(new k(-1,3.2,-11)).x,w=d(new k(-1,0,0)).x;u(m,S,M-25,"down"),u(p,w,M-25,"down"),u(v,(S+w)*.5,E+28,"up")}else{let S=d(new k(-14.3,2.67,-11)),w=d(new k(-14.4,.2,0)),y=Math.min(...b.map(R=>R.x)),_=d(new k(-1,7,-5));u(m,y-62,S.y,"right"),u(p,y-62,w.y,"right");let A=_.x-.072*c;if(u(v,A,T(A)-25,"down"),m.hidden&&p.hidden&&h>=650){m.hidden=p.hidden=!1;let R=Math.max(...b.map(C=>C.x));u(m,R+62,S.y,"left"),u(p,R+62,w.y,"left")}}if(v.hidden&&h<465){v.hidden=!1;let S=Math.max(...b.map(w=>w.x));u(v,S+73,.331*h,"left")}if(i.some(S=>S.hidden)&&h>620){let S=M-24,w=g[1].right+7,y=g[4].bottom>S-17?g[4].left-5:c-12,_=(w+y)/2;if(y-w>320){g.length=x;for(let A of i)A.hidden=!1;u(m,_-115,S,"none"),u(v,_,S,"none"),u(p,_+115,S,"none")}}}return c=>{if(!c){e.hidden||(e.hidden=!0);return}let h=innerWidth+"x"+innerHeight;if(h!==s){s=h,a=!0;let{position:d,offset:u,envelope:g}=Qc(innerWidth,innerHeight);r=d.add(u),o=g}let f=n.position.distanceToSquared(r)<1e-5;e.hidden===f&&(e.hidden=!f),f&&a&&(a=!1,l())}}function ys(n,t,e="Root"){let i=t[n].p/t[0].p;return{x:12.55+1.036*Math.floor(n/5),z:[0,1.36,-1.36,2.72,-2.72][n%5],height:7.1*(e==="Linear"?i:Math.sqrt(i))}}function dp(n,t){let e=n/t<.76,i=e?Math.max(1.47,530/n):Math.max(1,770/t);return{target:[13.74,e?.09:.51,0],offset:[16.42,8.46,8.75].map(s=>s*i)}}var xu=(...n)=>new k(...n);function fp(n,t,e,i,s){let{stage:r,view:o,block:a}=e,l=innerWidth,c=innerHeight,h=l/c<.76,f=[];function d(S,w,y,_,A,R){for(let C of[S,w])for(let P of[y,_])for(let L of[A,R])f.push(xu(C,P,L))}if(r===4&&!o){let S=xu(-7.97+7*(a-1),.62+da(h),0);f=gu(t.tokens.length,h).map(w=>w.add(S))}else o==="source"?d(-14.2,12.1,0,8,-14,-8):r===8?t.ranking.forEach((S,w)=>{let{x:y,z:_,height:A}=ys(w,t.ranking,t.heightScale);d(y-.46,y+.46,-2.88,A-2,_-.57,_+.57)}):f=n.subject();if(!f?.length)return;let u=new Le().setFromPoints(f).getCenter(xu());f.forEach(S=>S.sub(u));let g=document.getElementById("narrator").getBoundingClientRect(),x=g.left>l*.5,m=l>1100&&c>630,p=x?58:m?88:l>760?139:c<=630?69:150,v=x?c-14:g.top-14,b=x?14:m?180:l>760?57:20,M=x?g.left-16:l>760?l-74:l-20,E={left:b,rightEdge:M,top:Math.min(p,v-120),bottom:v};if(s){let S=l>600&&c<=630;l>760||S?(E.left=m?174:22,E.rightEdge=document.querySelector("aside").getBoundingClientRect().left-18,E.top=S?60:m?86:142,E.bottom=c-17):(E.left=15,E.rightEdge=l-15,E.top=60,E.bottom=c*.42-12)}let T=i.clone().normalize();return fa(u,f,T,l,c,E,r===8?13:6.8)}var pp=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space"],pa=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space","intelligence"],ma={parameters:8304,steps:360,batch:24,smoothing:.06,train:{sentences:76,targets:502,initial:{nll:3.4335336471873563,correct:14},trained:{nll:.4134227856651758,correct:412}},heldout:{sentences:8,targets:53,initial:{nll:3.4137823109956105,correct:0},trained:{nll:1.1742842985463529,correct:31}}},yu={embed:[[1.4816387,1.0516322,-.088953,-.1055399,.8751349,-1.0434721,.6389305,-.2696727,1.6018732,-.3338444,1.172513,.3070819,.5121118,-.2544241,-.9141603,-1.2850385],[1.2574951,.4144777,-1.6755176,-1.3632311,-1.1019977,-.1299057,-1.5517114,-.057777,-.4608615,.6662968,.2041702,1.7655039,-.4104195,.5721078,1.7139566,.9034566],[-.2740367,-1.0469138,.6296391,1.0761231,1.4257665,.5851483,.7602259,1.031106,-1.1008029,1.3578238,1.0252071,.4746633,1.5285731,-1.511814,-1.1659319,-.6344916],[1.3665089,1.0930386,1.2218383,-1.2098194,-.5507822,-.7538205,-.2655476,.4001207,1.1598476,-1.3212904,-1.2848571,-.1562932,.8365398,1.2181413,.0387857,-.7220967],[.9321784,-.1220118,-1.624363,-.9357034,.4766717,.7197446,-.7373363,1.6246165,1.4105727,1.5733164,1.3677575,-.2099875,1.2442349,.0698614,.2895611,-1.0791838],[1.3697634,-1.5599383,.9051297,-1.1843497,-1.6341589,-1.2925183,.0054818,1.2131264,-1.5452824,1.514996,.9152549,.6781398,-.5073745,1.4403748,1.740967,1.0399139],[-1.0863051,.1859136,1.4421733,-1.4005218,.2180083,-.7147058,1.2104857,-1.051115,.9269998,-.1512618,-.35074,.7647527,.4126283,-1.3802045,-1.5011886,.5284612],[.9788448,.371297,1.3845298,-.3848499,.9288109,-1.1654912,.7438305,-1.2642905,-1.4400582,.5753879,-.2379372,1.1733892,1.2363594,-.4794426,1.6236408,-1.0089744],[-.7615453,-1.0704078,.2661759,-1.3056906,.1842394,-1.119637,.4196887,.6056001,-1.454944,.0549651,.4257743,1.6586925,-1.0914699,.0977107,-.9948928,.575984],[.7322228,-.7434107,.4215909,-.529413,-.4375668,1.2761967,.8947033,-1.2605204,-.8897985,-1.0924063,1.5807631,.6264744,.1166653,.5364954,-.5630983,-.0774003],[1.3101116,.6504685,.2682183,-1.1117977,-.1793078,.735519,.9077438,-1.0125209,-.7094179,-1.3240229,1.5690925,-1.4169001,.465242,.5681492,-1.0424024,-.3211529],[.9073127,-.7724109,-1.5584749,.664272,.1603172,-1.5813709,1.1536933,.2448727,-.6862199,.8286369,.382579,-1.0553897,1.0139745,.7986514,.8241251,-.029357],[-.478174,-.1655951,.3837212,-1.7003839,1.5926204,-.5683333,1.3535053,-.9512512,-.5392389,1.3421555,-1.5259448,-.3576371,-1.4921702,1.8329004,.8829633,-.9316499],[.0950436,-1.4173418,.999107,-.4262335,.6966917,1.5154774,-.5498408,-.9497058,-1.4885199,1.4299985,-.9679557,.2166563,-.6231105,-.5949037,-.2765631,.106712],[1.5917514,-1.6137175,.600861,-.4297147,.8191659,1.0369067,.7112789,-.5650201,-.2619027,.4871388,-.4745641,-.6997035,.255962,-.0680012,-1.2757034,.2308275],[.2260912,.325811,1.1450808,-1.4778534,1.5289478,.6990147,-1.2856324,-.6831766,-.5238062,-1.3362059,-1.4708751,-.2184634,-1.4531837,-.9227451,-1.4010521,-1.4090124],[.2875926,-.4317671,.6025816,-1.3954754,-1.3636091,1.3289374,1.6335514,.3444242,-1.0107897,1.3525846,-.5891554,1.0994612,.4220666,-1.4151845,.6791939,.8390175],[.5926502,-1.373551,-.7608367,1.5455652,-.192115,1.152617,-.4240801,-1.5203285,1.2559734,-.5717011,.1539162,.1930363,.7122208,.7741081,-1.4721123,-.7279076],[.4127128,-1.6204567,-1.4631646,.7422924,1.3094713,.7680278,.3542781,-1.5629212,-1.430056,.4176622,1.6688104,-.6273064,-1.5973567,1.4658144,1.3671354,.6751945],[-1.1003456,1.5812294,.4311046,1.0025043,-1.1728423,-1.2563693,.3989523,-1.2257531,.7384461,1.052082,.4764629,-.3385083,-.7709598,1.655373,-.5898081,-.006118]],unembed:[[.8350968,-.0847847,.6331995,-.3610059,-.3231993,-.184428,.2234513,-.2033748,-.2555785,-.2749073,-.3844467,.4096866,.3848878,.2406602,-.2683526,.5597575],[.682494,.6942809,-.5125576,-.2205316,.217952,-.3134006,-.167555,-.2106494,.2481926,.0159518,-.1280711,-.3305067,.0411899,-.4175118,.4221673,-.600311],[.5103277,.1366533,-.5428401,.1454886,.3189175,.369039,.4151073,.6250988,-.3175678,.2526223,-.6922238,-.3941785,.3899048,.4922637,.1188233,-.2990945],[-.1005249,.4439308,.0455462,-.0993788,.7125607,.2166247,-.0074082,-.1653154,-.3698766,.1275653,.4458093,-.0960442,.3547916,-.2776827,.596191,.4256987],[-.3641767,.7553516,.6885951,.4907921,.4462284,.4511011,.4659937,-.1245938,.1966098,.0128166,-.5180827,-.4628225,-.3457336,.3378679,-.1426523,-.0535264],[.4465524,.1276193,.4013253,-.3704044,.0054907,.1370293,.1799953,.2636197,.6523801,-.7105284,.6548272,.0569034,-.6435372,-.683357,-.17949,-.6100671],[.5008995,-.5757768,-.5421467,-.0498347,-.3891805,.087463,-.6275354,-.0098468,.2997028,-.2580363,.2613348,.0824198,.3921906,.386812,.2249466,-.1615983],[-.0104451,-.0340685,-.3398156,.5537422,-.6393664,-.012077,.6337961,-.1683618,.0979235,.2014717,-.470372,.725414,-.1655836,-.3351408,-.1334547,.0522519],[.2580199,.1184473,.4518516,.0573402,.2997808,-.4031125,.4497129,-.1156424,-.7466507,.4012905,.6060377,.51385,.189818,.2320521,-.5805376,.2705933],[-.4929385,.345301,-.3409927,-.3985554,.3326731,-.56057,-.2768299,-.0684255,.1345617,.5974541,-.2411376,-.0050864,.1172551,-.5523597,-.6679586,-.1931097],[-.3370857,.1417474,.3601646,-.5907148,-.126563,.5739321,-.1310725,.5277491,.303466,.2977389,.0226173,.6151113,.2015571,.5325346,.1522156,-.5092135],[.2397402,.081113,-.1163959,-.1708984,-.6361269,.3497116,.2709063,-.6169979,.0926773,.2183211,.3825437,-.6270346,-.4078713,-.6306463,-.0101821,.5564394],[-.634557,.470335,-.2469728,.5148011,-.3968858,.1858024,-.3139571,-.1327776,-.265602,-.333956,-.3556977,.2875316,.2252174,-.0297998,-.0917207,-.182051],[.4677147,.4893213,.0092436,.1019331,.0283566,.530783,-.3856156,-.7500077,.3694591,.3871175,-.5985194,-.067409,-.105945,.1109704,-.0171767,.1353727],[-.2604411,.3005458,.2371743,.6020106,-.6452711,-.5766949,-.1053134,-.3425286,.2786857,-.3803073,.0228081,.4280169,-.2422654,-.3882512,.4098942,.4206526],[-.0830259,-.3016787,.2882566,-.2979622,.163809,-.404983,.4797237,-.2530744,-.4655103,-.3761971,-.4915653,.0984351,-.5141784,.6223966,.1758858,-.5413508],[-.6386414,-.4785582,-.5470857,.3495983,.448192,-.4348483,.2646394,-.2172925,.612735,.0140009,.4242769,-.5952765,-.1955498,.3545058,-.1640992,.190142],[.1777389,-.3771177,.2904846,.7824867,-.3728851,-.22798,.5436245,.4870267,-.2835495,.3090652,.2765775,-.4034926,.3861798,-.1748706,-.0883106,-.6155712],[-.4153667,-.4900448,.3435644,-.5118881,.0107971,.2798936,.2888024,-.0594295,-.3493699,-.7015925,.018614,-.3240776,.2665643,-.104544,-.915514,.0020193]],"0/Q":[[.2924556,-.0882871,.2859115,.4797325,.0990261,-.1398823,.3286018,.1074009,-.5744484,.160228,.2420924,-.3865549,.2253023,-.3057154,.1041184,.4181924],[-.1676682,-.3437998,-.0750495,.5820274,-.3345333,.4214519,-.2087758,-.0530754,-.067659,-.1662206,.2846477,-.1116804,.3190777,-.3181411,-.3018957,-.110273],[-.1834033,-.3911299,-.2045771,-.2333348,.4455071,.0470202,.2837511,.0516832,-.3484426,.240427,.3801878,.2240229,.047792,-.3420283,.0710427,.1588376],[-.0022719,-.0875723,-.172757,.2778912,.1039316,.4419091,.2312665,-.0542423,-.3271545,-.0073735,-.1957706,.3128576,-.4105258,.0711588,.002709,.1983819],[-.3847207,-.2279622,-.1471014,-.2726242,.3782435,.2621875,.3029917,-.2364557,-.0939678,-.1783042,.0957118,-.4544546,-.0098503,-.1682244,-.2077794,-.0553879],[-.2871235,-.3244183,-.3317665,-.1646424,.0320248,.3107369,-.3414706,-.3215996,-.2273065,.1491905,.1891909,-.1622837,-.2028933,-.0931132,-.3329976,.1709719],[-.4298692,-.3467346,.0621557,-.3441395,-.5063599,.4467686,-.0984862,.2286055,-.137482,.361287,.4032836,.0552653,-.0818319,.574319,-.0928575,.2564007],[.3117316,-.0741164,-.0035378,-.143948,-.1585743,.0692755,-.2260858,-.2000218,.2008944,-.3298348,-.0430026,-.0021175,-.1855094,-.1083478,.2312889,-.0213711],[-.1140448,-.454862,.2938289,-.2085123,-.4385271,-.1932857,-.2410347,.221341,.1903588,.1810416,.4748807,-.3906806,-.0711766,.3352563,-.1713947,.3516439],[-.0207407,-.2250458,-.0768465,.2153984,-.1403276,-.0373066,-.2297766,.2103027,.2268657,.3005939,.4952524,-.1154244,-.1406729,.1312815,.2358257,-.1198167],[.2086612,-.1897106,-.0841156,.1858634,-.3204669,-.0642821,-.0486673,-.311924,-.2582181,-.3325194,.356751,.0033761,-.2003247,.0761318,-.0445783,-.3412811],[.1715783,.3308288,-.3808034,.2386778,.1865427,-.1990383,.3777868,.3558949,-.2374071,.194788,.1588669,-.0622012,-.1473649,.2831499,.3295494,-.0103878],[.367013,.2590043,-.1060801,-.2025534,-.2573654,-.1245247,-.0366843,-.5098797,-.3295622,-.1839528,.3973656,-.2272883,-.5220507,.0137054,-.1198249,-.0734648],[.1027206,-.3413366,-.3855555,-.3552734,.5019028,-.2397,-.2067182,4302e-7,.036352,-.1355222,.3568365,-.1983082,.4596526,.1061447,.125019,.0913459],[.0539103,-.205341,-.2137503,.0637052,-.2205356,-.3936453,-.0850795,.0170642,-.1195396,-.2174671,.4551589,-.0522967,-.3024821,-.3079077,-.3780734,-.288056],[.261777,-.4081918,-.195037,-.2892633,-.1968427,-.4352774,.1257154,.0445151,.1926043,-.1847732,.4429813,-.2111227,.0130484,.1432305,-.3303973,.0214926]],"0/K":[[.0623909,.1436659,-.4334257,.501762,.0460515,-.2806773,.2641828,.3075803,-.1970754,.0140733,-.3233965,-.211549,-.1896844,.1639811,.1293558,.1005368],[.0798367,-.1110959,.4406185,.0184196,-.2258487,-.3623016,-.1281524,.1961895,-.2364159,-.4429702,-.0278901,-.0939559,-.1754374,.5594955,.1283748,.3777783],[.114959,-.0689208,-.0016356,.3895628,.1632968,.2561799,-.435841,-.1216863,-.3139123,.1796719,-.1760155,.0837029,-.090804,-.0295841,.2983139,-.022335],[-.0266534,.1556484,-.1568876,.4636309,.2361061,-.3823265,-.2515916,.4293242,-.4282903,-.1707378,-.1451651,.0799563,.0024694,.1161382,-.351772,-.2876669],[.2510331,.0662977,.1154699,-.3686435,.3447753,-.0703743,-.2826684,-.1925762,.0416857,-.2867572,-.0979959,-.0835991,-.2409634,-.393923,.0812626,-.4304582],[-.0883463,-.1436703,.0815724,.2115875,-.2664638,-.5688619,2921e-7,-.0583007,-.1130356,.0138303,-.1196415,.0587775,-.3540489,-.3646842,-.0985222,.3225497],[-.1290125,-.0112346,-.2510326,.2618565,.2645945,-.1417679,.1697997,-.1323401,-.0671642,.2658839,-.4938808,-.0181617,-.2712606,-.2248039,.0735967,.062096],[.0462622,.2175003,-.1462072,.1106366,.0627736,.4005702,.1577618,.0493083,.1530656,.2091104,.2361045,.0556488,.0538868,-.1779521,-.2155905,.3263779],[-.2320753,-.0673551,-.1130018,-.1905345,.2237619,.1357327,.0689584,.4367164,.3004372,.2663209,.1105579,-.1492294,-.1320827,-.0159828,-.022148,.0841357],[.0104902,-.1012242,.4350909,-.2194299,.1584671,.3326471,-.2108357,-.0473105,.019509,.1091373,-.0248447,.0236684,.4342446,-.3359136,-.2605895,.3930604],[-.2633627,.1896755,.2619028,-.0241343,.4003438,.3993538,.1332896,.2367866,.006189,.3037024,-.3421067,-.1598035,-.2458224,.1348108,-.039264,.139231],[.098815,-.3454538,.4851793,.3641286,-.3107716,.0386931,-.1899446,-.426068,-.2551778,-.2302378,.113334,-.1938877,.0211838,.4063911,-.0900558,.2761182],[-.1579727,-.4162887,.4566603,-.2767485,.4571658,-.3939295,.2281627,.0339097,-.3377678,.0409217,.0366802,-.0456849,-.4675054,.3253118,.0052171,-.1637051],[-.0109211,-.1691369,-.0457257,.0183199,-.1366945,.1193807,-.1218842,-.439104,-.0362282,.5246211,-.1077446,-.0179766,-.0435752,-.0320074,-.2171416,.4792516],[.2607884,.1371476,-.1259638,-.1941494,-.4451676,-.0878633,.0950724,-.1987506,.1829549,-.3610105,-.2815748,-.1862088,-.4015189,-.1054923,-.2518906,.3494708],[.0512858,-.0723609,-.2402404,.0425725,.0277836,-.3250679,.4274834,.1687598,.3535085,.1608897,-.3311424,-.1991477,.1680859,.1061259,.0251464,.3644959]],"0/V":[[.2773757,.1540836,-.0122001,-.3070711,.3391027,.1721257,.2217989,-.2314887,-.1197075,-.4077513,-.3430616,-.2252474,-.1395506,.2076714,.2639532,.490551],[-.3457317,.0181347,-.3467425,-.3313219,-.3025486,.3783001,.258732,-.2050224,.182483,.1032111,.1118814,-.0450774,.0290834,.0657069,-.1324205,.2158683],[-.2219694,.0485142,.0362781,-.2061042,-.3204305,-.2123543,-.1645163,-.2852857,.0676444,.1375307,-.1626616,.3147651,-.1415811,-.0144238,.0969158,.1593993],[.3383783,.3398006,.2160711,.2958355,-.4600242,.3988448,.1032307,.2968842,.0915755,.1841459,-.3047823,.158687,-.542483,.2725492,.2885705,-.2437426],[-.2650955,.0618526,.404955,-.3431583,-.3208431,-.3033533,.3166692,.291728,.2195686,.1984196,-.2821013,-.1401775,-.2603928,-.3173189,.1865139,-.0728924],[-.2355306,-.0016756,-.0224582,.0045105,.2352735,.1635971,.132293,.5138649,.1781224,-.4105465,.2458584,.0493368,-.3012775,.343173,-.1626352,.2455765],[.4509727,.1291349,-.2258341,.3765147,-.1341549,.1583599,-.2443507,.0521372,.2094054,.3059925,-.1329517,.2238157,-.3119954,-.3061351,-.0912562,.240272],[.1729607,-.2890503,-.3772508,-.0266209,.0938017,.1370362,-.1932107,-.1473053,-.3227503,-.2262765,-.1508974,.0282065,-.3653332,-.1756426,.30253,-.2913256],[-.0436457,-.0386106,.043622,-.1214566,-.3089314,-.2021713,-.1901091,-.143022,-.2958754,-.1150401,-.1994368,-.0960063,-.2294241,-.0474705,.2200284,-.3765954],[-.1829524,-.0631921,-.2484958,.2468212,-.0552067,-.1880609,.2275024,.2493851,.1866462,-.03793,.2373684,.0793587,.3487194,-.3739623,-.2712936,.2931003],[.1218368,.2944873,.4027159,.2006263,.087213,-.2453049,-.4039535,.2316555,.3604677,.2715795,-.2563689,-.0330617,-.2682464,.1319557,-.3871842,.1522951],[.1189696,-.1346244,.0677797,.3696809,-.1511434,-.1362405,.3519994,.3242439,.1972123,.2071887,.0319973,-.0105729,-.2659803,.414974,-.4191754,-.3828297],[.2023675,-.3548555,.4664669,-.138379,-.2855477,.1684721,.0042974,.2287114,.0036356,.2751032,-.1474894,-.1192668,.3426219,-.2995044,.1869771,.1684287],[-.1821505,-.045529,.2255682,-.1859695,-.3427661,-.3008228,.1834199,-.003735,.3349608,.1006088,.3216321,.2094366,.1689873,-.2932276,-.4546815,.3775222],[-.0959716,.3928678,.0044238,.0109494,.0406023,.1596478,.326513,-.2563633,-.3614797,-.3438209,-.1284796,.0581777,-.3849365,-.171141,.3473172,-.3611037],[.2121048,.3347978,.4211123,-.214659,.2942345,-.3889559,.0817243,.1581493,-.1200185,-.2160591,.29781,-.0831061,-.1811775,.0050979,-.1989439,.3581168]],"0/O":[[-.3869755,.1468399,.099025,.358043,.0733519,.3334874,.0786227,.0151127,.2957125,-.1052181,-.0821827,-.1359162,-.2834199,-.1760852,-2064e-7,.348633],[.2529203,.2652115,.2760062,-.269221,-.3624239,-.2874467,-.0823431,.005804,-.3598299,-.3095435,-.1613033,.1243442,-.4103655,.248176,.0590334,.3908159],[.2025942,-.3505713,-.0030547,.1634631,.1669041,-.1193551,-.0269588,.1977815,.0420659,-.3999287,.0689435,.1501454,-.1063735,-.3049943,-.1172532,-.3217343],[-.2079577,-.2527573,-.3989609,-.3955651,-.2625398,-.1253029,-.2476512,-.2950652,.2053563,-.0126806,.4876228,-.1152384,.0307151,-.206923,.1940878,-.2827015],[.3794963,.0532153,-.1853354,.3122333,.3422123,.0636281,.3964872,.1744273,-.096237,.0113225,.0187357,-.4085033,1337e-7,.2472135,.2810119,.3289791],[-.2738121,-.0443245,-.0556869,.004076,.2115516,.1076668,-.0261889,-.0410436,-.0786721,-.1225446,-.2400374,.1346571,.1652292,-.0802284,.0985052,.096787],[.2636385,-.2070082,-.1051413,.0726479,-.0882832,-.2499159,-.0946545,-.029944,.1735934,-.2423023,-.1271357,.216315,.351883,-.1501734,-.3880215,-.113153],[-.1025496,-.1252895,.0039223,.3732399,-.471618,.1521857,.0982496,.2793997,.0168387,-.3102483,-.261329,.0298162,-.0306573,-.2248017,.1909457,.0535813],[-.1855835,.1214039,.040665,-.2282336,-.3330794,.4901942,.3915276,-.0702069,-.3145326,-.1892549,.2633743,.3375414,-.179626,.2035668,.2198411,-.127107],[.2350461,-.331865,.3520837,-.2704463,.1657932,.0809131,.2741969,-.2487075,.1820181,-.2499241,-.190316,.0280338,.0878913,.4369742,.0805663,-.3429083],[-.4768669,.3500507,-.0189996,.0180789,.2960085,.3453464,.2115355,.2069927,.2718536,.2521016,-.0613542,-.3695595,-.3146452,-.0063902,.2613934,-.0636465],[-.0123393,.0119696,.1825708,.1062919,-.1017598,-.3353125,.3805333,-.3437718,.333657,.2990542,-.3091048,.1363957,.0309186,.348197,.2209844,.3872392],[-.1330656,-.4022067,.0241158,.2029037,.225312,-.36505,.0425106,-.3213685,-.0229212,.1915435,-.2173873,-.2982602,-.2441512,-.1017336,.1430731,-.3111991],[.3461295,-.3850314,.1219366,-.0083334,-.1986821,.0500609,.2365486,-.2120101,.2504845,.0435104,-.0437923,-.1904307,-.2767193,.3103549,.0089747,-.2091184],[.30931,.126928,-.2004977,-.209772,-.36331,.1444749,-.2714362,.0627879,.2929805,-.1182237,.2020191,.0686045,-.4917308,.2308559,.2452405,-.0697562],[.2997395,-.1074279,.0510484,-.3801156,.3474939,-.4235259,-.3272818,-.0798214,-.0216516,.4142075,.0310418,.316762,-.12997,.4511997,-.1400975,.0391042]],"0/gate0":[[-.0523433,-.2350021,-.2064933,-.0284857,-.2428851,-.3844186,.0674227,.0027782,.2955552,.2426371,-.1165684,.1226617,-.3292609,-.146975,.3392899,.2662607],[-.3708432,.1516161,-.2894319,.4074011,.2947047,-.0817173,-.1072782,-.0589967,-.0342897,-.1300531,.2068515,.1268665,-.3742829,.2684194,-.2428982,.3913006],[-.0818774,-.3060703,.4406194,.3469791,-.0752423,.1130607,-.4283417,.2435179,-.3407792,-.1756507,.0548137,-.2722372,-.3601798,.2079021,.1551397,.0498238],[-.303594,-.3982211,-.2118455,-.1598316,-.0176879,.0665168,-.0123687,.3962429,-.2354733,-.0628074,.0045829,.1799921,-.2685437,.2445118,.2485582,.2885835],[.2597565,-.3163727,.0182881,-.0424292,-.2842421,.244847,-.0920141,-.3618947,-.2846721,.476996,-.169594,-.1052694,-.4662253,-.1027789,-.088228,-.0269163],[-.2591975,-.0584044,.1636771,-.0230117,-.3092763,.4173901,-.1937386,.0351706,.3083234,-.3221684,.3834868,.1089633,-.1900962,-.0420304,-.3498427,.3606935],[.2606812,.2777946,-.4154539,-.2866479,-.0506411,-.2343811,-.0957836,-.3073943,.0785059,.3572203,-.04886,-.0031589,.3527474,-.0743794,-.0082897,-.4213986],[-.1488902,-.4824534,.3430633,-.2966465,-.2235111,-.390939,-.0327732,.3497477,.2017563,-.2765207,.1123011,-.3746359,-.1032503,.230339,.1476049,-.2819735],[.3418659,.3344087,.2672457,-.153545,.1330062,-.2502688,-.3687302,.0683709,.2054496,.0779691,-.2090472,.3028631,.0080744,.2025286,-.1561406,-.1450207],[-.0655296,-.4470968,-.1071958,-.3412495,-.1497519,-.5341044,.2037051,.1249038,-.0605708,-.3183661,.2314729,-.3191686,-.0663815,-.1141786,-.481999,.1714818],[.4479431,.5178575,.2106008,-.3131679,.3578986,-.0190777,-.3537788,-.2901839,.4992229,-.1928277,.2660632,.4718654,-.4060114,-.3733949,.2298926,.3609046],[.3941899,-.1506202,.4180063,.0263739,.2784824,-.3023744,-.3236616,.0866147,-.4376337,-.1320113,.032265,.4074471,-.160208,-.1438804,-.0040106,.2427789],[.0737896,-.3171896,.1263274,-.1958406,-.0295011,-.4062316,.1745224,-.3621603,-.275592,-.2049677,-.5317159,.2337633,.2501153,.0899736,-.0428408,.1035246],[-.3629831,-.3336521,-.3067164,-.0792351,-.055265,-.0157848,-.1213229,.416321,.2511573,.2647093,.0725671,.2904911,.0042373,-.2853402,-.2030546,-.450233],[.1735615,-.0253299,-.2992404,-.2893038,-9879e-7,-.2021473,-.0120843,-.1237663,-.2650655,.2822094,.2875387,.168103,.1692568,-.2523335,.1516784,.1493285],[.243254,.323657,-.0755754,-.0537259,.0976245,-.3117285,-.3056439,-.0329677,.4301677,-.0461309,-.3661034,-.0295408,-.1337114,.0597863,.1430465,.1707177],[.2416983,.108949,-.1858859,-.0099849,.2831884,.2216837,.0310746,-.4546333,.111096,.1195103,-.1728497,-.4385693,-.2504332,-.0849224,-.093954,.4465747],[.1554287,-.0561384,.268633,-.2095818,.230186,.3552291,.0420026,-.2679808,.0660869,.204215,.263001,.036948,.2538574,-.3699657,-.4262455,-.2984927],[.2567335,.3729796,-.2135323,-.032394,-.3912158,-.2393615,-.2248398,.0399529,.2915051,-.3548208,-.048212,-.1654966,.2106876,.080282,-.2204942,.2095306],[-.1148907,-.3546161,.321717,-.0818895,-.1918572,-.256194,.2089483,-.1574021,.4076686,-.4137022,-.1122177,-.3504333,-.1132836,.1224712,-.0435805,.2614001],[-.0500282,-.0859848,.4323399,-.0127279,-.1236584,-.3810337,-.2319778,.387808,.2329773,-.077627,-.1591781,.0880809,.0540904,.2635775,.5779793,.188664],[-.2394854,.2127287,.09048,-.2984762,-.3783453,-.2091289,-.2506743,.3327295,.3598381,.2220968,.0322249,-.3584798,.0754907,.2831295,-.3324674,.243196],[.1737961,.1890279,.1450981,.3272375,-.1698404,-.1113182,.1892735,.4372511,.4180773,.4194673,.0810111,.0705978,.0375108,.0487708,-.2195373,.0137172],[-.3125814,-.1724015,.4027862,-.4364642,.2177693,-.3164803,-.1908061,-.2009888,-.029481,-.1559711,-.2922705,-.400234,-.3358673,.1842349,-.0864221,-.3086969],[.3529145,.1355706,.2813224,.2535682,-.3269173,-.3529399,.0537608,.3434378,.2500678,.0508227,.4543409,-.0729779,.2904792,.3787822,-.2721078,-.170164],[.224303,-.1443133,.406808,-.2758648,-.2094948,.3243801,-.0122631,.096545,.3264918,.1653011,.2175985,-.1662024,-.1854015,.1078813,.3764041,-.3338482],[.1037646,-.0909865,.0150342,.1123543,.1467904,.368846,-.3411699,.0766344,-.0594715,-.0239336,.0497429,.0827786,.2428107,-.0836149,-.1612527,.2132644],[.4061311,.2980117,.1884546,.1200728,-.2480327,.1035716,-.0415159,-.1756229,.1751905,.3186126,.4083539,-.183632,-.0216586,.3658862,.3555154,-.2003211],[-.3847486,-.4494583,.3816021,.3689579,-.2505206,-.1384148,.3987807,.4603063,.1285118,.2796715,.032724,-.1427253,.0277241,.1708716,-.2400394,-.3513158],[.1878418,.3736698,.0590392,-.2959705,.1260848,-.1019521,.0673161,-.1053288,.4034034,-.3282683,-.3942537,-.2704871,-.1380793,-.0159631,.2656284,-.3167456],[-.030045,-.0686634,-.2357017,.1296718,-.316892,.0442372,.0281014,-.0769582,.1221788,.2746296,-.1806107,.123677,-.0855973,.2774206,.2310299,-.054372],[-.364981,-.1894691,.3070463,-618e-6,.3940486,-.2449076,.1693939,-.2569748,-.1451952,.1829119,.1067443,-.3205869,-.1843501,-.0734091,.3640059,-.4941657]],"0/up0":[[.1479152,.0706501,.314574,.180437,.0016262,.431059,.1229602,-.3649017,-.2366672,-.1594027,-.2621334,-.0846811,-.209628,-.1744965,-.1591472,-.4044942],[.0453183,-.0272922,.2405036,.3162063,-.2321067,-.0837254,.1860326,-.1232847,.3070423,-.0185358,-.1177712,-.3666503,-.1496496,.3204582,-.1002291,-.4724751],[.0511999,.0168062,.438993,.1766916,-.263766,.0424401,-.0553475,.1666651,-.3411681,.2113641,.1667261,.3022228,.0970263,-.4073806,.2620802,-.3555847],[-.0714845,.2999258,-.0481124,.2790105,.0234077,-.0979689,.00916,-.282402,-.0492864,.2961972,.2071678,-.4259503,.3833076,.2136919,.0608857,-.211999],[.3783745,-.2253814,-.2786296,.327234,-.1485369,-.2039107,-.0501123,-.3875007,.31544,-.3990196,-.0334157,-.0707085,.265803,.4181063,.1471501,.3563225],[-.1566338,.4600044,-.2462885,.2213797,.334111,-.311884,.1465338,.2591369,-.0615907,-.3733358,.1565827,.2610659,-.0439877,.1094569,-.3444707,.4386658],[-.0123758,-.3382703,.05972,-.2334557,-.2751918,-.083811,-.4376329,-.0504427,.449024,-.3010789,-.1266056,.0127317,-.2166771,.0952532,-.0919924,.0318571],[.3232393,.3587127,.1991483,.1365788,-.2203925,.3128254,.0303988,.0316679,-.1338505,-.2619644,-.2513374,.3751376,-.3074089,.2072539,.5406294,.3003373],[-.0365269,.2129645,-.2593967,.1520909,.5390895,.4743557,.0812822,.166777,.1383258,.2116726,.1470504,-.317081,-.3819458,.115722,-.3563823,.3672258],[.4452989,.1995488,-.1288805,.3580368,.116071,.4142692,.1372385,.0918441,.3311575,.1938926,-.2625622,-.0095304,.1063811,.1774881,.1297787,-.4569911],[-.0522368,.0340415,.1171138,-.1673721,-.2358005,.1967671,-.3417004,-.4300862,-.0822444,.2009706,-.3799735,.0406409,-.1937028,-.3132949,.0987056,.0274273],[.1940671,-.4120804,-.3945579,-.1926499,.242326,-.088195,.0856485,.1412248,.3074114,-.1356556,.2484732,-.1758363,-.1433826,.0897813,-.2713993,.2216881],[.3803239,.4074095,.0154891,-.1347327,.0950006,-.3698811,-.1949059,-.4327654,-.228533,-.4601851,.4093742,-.1120827,.066817,.2172436,-.1596034,-.1611067],[.3009931,.2666723,.3005355,.0321144,.1378116,-.3044949,-.357097,.1541325,-.3291853,-.335693,-.1395415,-.5684416,-.1377901,-.2541557,.0039723,-.017978],[-.2742011,.1845387,.2376418,-.0475918,-.2287086,.1755015,-.2626616,-.0279239,-.2549822,-.2010249,.0889084,.1848735,.3048685,.0795347,-.0411627,-.2045967],[.1493811,.1081482,.2150772,.23994,.5296744,.2656989,-.1129499,-.4314711,.323974,.1725984,.2894421,-.0235047,.5057668,-.3852617,-.2585203,.1822045],[-.1665139,-.0408662,-.2195863,.3316373,.3015229,.2910719,.2515174,-.3569942,.0829136,-.0059788,-.2031627,.5229901,-.0481398,-.4826201,-.0530315,-.207791],[-.050016,.4708833,.0587255,-.3513863,.2595862,.3207164,.2531612,.2417004,.3645086,-.2904846,.2721233,.3872361,-.0429467,.2042427,.3053978,-.1352696],[.3011462,.2445567,.0575067,-.2390858,-.2461607,.240961,-.2613808,.0145047,-.2063883,-.2254026,-.2821058,-.036595,.1046646,-.1269647,.3765799,-.0300128],[-.197597,-.4558145,.2459701,.4291114,.1384354,.2242163,.0975623,.3264458,.2824967,-.2071351,.4312464,-.0239556,.4003879,-.2966589,.2422144,.4053257],[.2131355,.1216561,.1190898,-.1797216,.1284216,-.4833042,.0268078,-.0775503,-.1915369,.3898106,.0198437,.3816562,-.2181694,-.4196997,-.3225745,-.2752537],[-.1660252,-.0028379,.0571206,.1916722,.4015485,-.1641114,-.0136853,-.2382672,-.2138547,-.1705707,-.431644,.1553366,.2648893,.142705,-.0501052,-.1241974],[-.0671722,.0457062,.5194566,.1355009,.0258754,-.0915293,-.3775746,-.2192438,.2779336,.2101633,-.0982676,-.2090207,.219986,.4188558,.0260396,-.0734661],[-.4725496,-.3322529,.0677018,.1065549,-.1337258,.3201381,.3307169,.1668687,-.4213204,.4631973,-.3582006,-.3927426,-.0456948,.2710115,-.1492924,-.1434935],[.1568814,.0042075,-.0649425,-.0728652,-.1327816,.0700185,-.1147559,.1447774,-.0647465,-.1109004,.189812,-.3736163,.3144928,-.0132998,.2184446,.5323106],[-.0663945,-.0159453,-.0024279,-.0421486,-.2777606,.2973321,-.041088,.0921332,-.0743299,.4040547,.029109,.2938996,.0939288,.2856125,-.4424568,-.3971282],[.3240102,.1055046,-.2195131,.4221815,-.3825191,.0985866,.028374,-.008068,-.0526693,-.3230818,.2146096,.1309311,-.0625961,.3029071,-.0121536,-.0987093],[-.1564032,-.334286,.1687805,.0589546,-.375986,.025594,.3697309,.4378989,.3247118,-.277742,-.0380372,.3572971,.3622919,-.4215004,-.1606907,-.3214808],[.2729919,.405071,-.0359444,-.294916,.5447737,-.0398086,.0243765,.2113738,-.3216585,.1102572,-.0657394,.3025143,.3276794,-.3009361,-.6334779,.0568101],[-.1342547,-.3784678,-.268737,-.0058911,.0337632,.3787968,.2716245,.4147537,-.1384606,.1414719,-.5341732,-.3685335,-.1308686,-.2692252,-.0031426,-.319194],[.2127149,-.3356674,.3318387,-.1727013,.0139183,.0206767,.309627,-.0740003,.0828028,.3338132,-.1524595,.3771494,-.4329162,.1475405,-.2264637,-.4877347],[-.3584111,.2944488,.1009955,-.4275393,.2655542,.2490038,-.281847,-.352392,.0267426,-.1295266,.3383555,-.1256984,.1606715,.3380038,.020628,.3228739]],"0/down0":[[.4005736,.1793748,.1196753,-.0728555,-.0440365,.1498712,-.2948261,-.117099,-.0343604,.3162589,.1327971,.1925897,-.2986838,-.2627028,.1811593,-.0970003,-.1011277,-.1341665,-.203946,.1259384,.1028397,-.1470377,.1291152,.1492919,.166547,.0285739,-.0448445,.1415294,.1279646,-.0285225,.0741241,.1776166],[.2746465,-.0991689,-.1648081,.0971844,-.2485239,-.2642868,-.0316456,.3089702,-.2758318,.1124538,.1476816,.226843,.1527162,-.1129281,-.0050061,-.2577878,-.0762879,.0323787,-.0345041,-.2011071,.0818029,-.0788268,-.2556643,.2597742,.2631639,-.131978,-.0771009,.2832122,.2836851,-.0269357,-.1096033,.2966247],[-.3354016,.2149432,.001121,.1405146,.2947116,.0878677,-.1655355,.0974059,.1496508,.2738316,.1093105,-.0345259,-.0234095,-.2865977,-.1360844,-.1997297,-.2441396,.0513595,-.1036546,.0543605,-.2177082,-.1279729,-.1044956,-.1438191,.1520068,-.098526,-.1210449,-.1613937,.21401,-.0217487,-.0192211,.3066266],[.0535048,-.175036,.365224,.1875885,-.1991476,.2131426,-.044326,.1516944,-.1114612,-.3032439,.3250116,-.0594443,-.2361831,.1922374,-.0979091,.2399729,.208577,-.1474973,.1624703,-.2752082,-.2708072,-.2099065,-.0949089,-.0756702,.0299836,-.0681525,-.0903822,.1843416,-.0119259,-.2759594,.1064438,-.0233354],[-.0153267,-.0287584,-.4073409,-.1450605,.2631878,.1983354,.1234133,-.2323771,-.0966929,-.0571078,-.1683181,.1012793,-.2291831,.034823,.1511904,-.2719414,-.0861963,-.4277639,-.1132576,.2278681,.0983816,-.2140449,.1716596,.317423,-.0178708,-.0773979,.0535492,-.0373191,.0182756,-.2932702,.2749002,.0047335],[-.0988866,.1899571,.2109446,-.1445885,.087096,.1320339,-.0551456,-.1101986,.018218,.1281076,.2711452,-.2056214,.1701423,-.1160317,-.0740098,-.2947106,-.1216187,-.0165103,.3437493,-.2846672,-.0224392,-.3611716,.1076628,.385826,.1979827,.0678859,-.1901297,.1960646,-.0333053,.1129482,.2468368,-.1319939],[.0075584,.3021467,-.0329466,.2633864,-.2239983,-.0883416,.2568866,.1147361,-.1446853,.283233,.153578,.2483153,.2845587,.0153536,.0165844,.133762,.3322127,-.1649865,-.3481379,-.0379156,.2580238,-.1173193,-.0052734,.1622238,.0707182,.1408958,-.0727709,.1989128,.1995548,.0825931,-.1042068,-.0452591],[-.3834176,.0340516,.1175397,.1270363,.1736074,-.2051732,.1626554,-.0109711,-.2315126,.0980188,.2180709,-.0298902,-.1064593,.2456924,-.2394414,-.214677,.0493146,-.1922207,-.1754653,.3156525,.2034459,.1226526,-.1137678,-.3114017,-.0544406,.1622462,.2261758,-.3833468,.184618,-.1962515,.1299068,-.025186],[-.0659577,.0423287,.282109,-.1752855,-.3348852,-.2450369,.0201827,.068632,.0573233,-.1144082,-.057797,-.072933,-.1252426,.1094287,-.2215373,.3278907,.1117435,.0617459,-.2034123,.1902675,.2450202,.042509,-.2570956,.3185871,.1547274,.3334165,.0881513,-.0802667,-.099206,.073556,.0999473,.2782162],[.2069881,.2562329,-.0085062,-.2710663,.1203472,.126183,-.0456056,-.063117,-.1431788,-.3478233,-.2018617,.3459705,.2885404,.3046505,-.0919521,.0353514,-.2080131,-.1035397,.1115034,-.0515561,-.2566252,.1317147,.3055352,.2723402,-.1196959,-.1686271,.0831063,-.2924416,.0161535,.0859519,.2970346,.0299783],[.1272677,.3109942,.2018161,-.0172402,.2004252,-.1115957,.1067335,-.113331,.0598588,.0248195,.3461955,-.1811274,-.2555083,.0048837,-.0403013,-.2285876,-.0272173,.2403077,.0152174,-.2427588,-.1835202,-.0681572,.0672256,-.248524,.2897702,-.1364629,-.1453428,-.0210125,-.2595287,-.0479727,.0245347,-.0625827],[-.0221084,-.133018,-.029287,.0555045,-.1077679,.1239221,.0358918,-.2502932,.1435408,.0747278,.4342918,.02384,-.1713909,.2615253,.0959084,-.2173379,-.0560857,-.2298468,-.1295715,-.1819046,-.1654217,.2289827,-.2051887,.3745837,.1590119,.1807832,.0191435,-.1600519,.1735867,.262601,-.2287956,-.1490067],[.1530989,.1032943,-.2006667,.2125092,.1697516,.1141541,.1398064,-.0972557,.0667393,.0159524,.0315232,-.2090902,-.2520537,.136972,-.0170067,-.0177667,.0258581,-.123965,-.010129,.0055358,.4250723,-.0281667,-.0139283,.0361929,.1022223,-.1543721,.2734799,-.013061,-.0580915,.1985959,.1026933,.1016146],[-.0632126,-.0539735,.0916539,.2436961,.1665521,-.1284119,.2574491,.1922624,-.2811297,.1341391,-.0904152,-.1661751,.1619925,.2720617,.2659344,-.2854586,.36153,-.1614264,-.01213,-.2809645,.0968923,.0289067,.1337298,.0642551,-.3480679,.0521463,-.1405635,.147929,.3198388,.0612055,-.374602,.2117836],[-.174584,.0442711,-.1845874,-.1586573,-.423702,.2748835,.268481,-.0390529,-.2332698,.0941677,-.0327922,.2640809,-.2635703,.1104829,-.0814546,-.2633482,.0419181,-.3100879,.0162223,.1775913,-.0882643,-.1331143,.0998831,-.0053225,.2323547,.1031847,.1428122,-.1733964,.1147743,.2820208,-.1347295,.0024041],[.0707046,-.18952,-.0059615,-.1363797,-.1718903,-.1590804,-.1795933,.2706189,-.3729258,-.2980977,.211481,-.0438714,.1738778,-.1776464,-.0877705,-.148803,-.0864326,.0423877,.1441145,-.0405702,.0050921,.1984322,-.0384032,-.1364248,-.1677762,-.2441096,-.1240996,.1315208,-.0440954,.0696815,-.1674213,.1098364]],"1/Q":[[.2385868,-.346027,-.3155711,-.1419386,.3084947,.1373444,.3898615,-.4228196,.2309028,.2722726,.0071777,.1228823,.1584801,-.2779331,.2233752,.0118696],[.2783968,-.2042167,-.0333741,.0334201,.1320465,-.1937511,.4659956,-.0246255,-.108376,.0496639,-.2668577,-.4003896,.0850664,-.0554828,-.0199941,.1209365],[.3405921,.538503,-.3107788,.2983756,-.0222698,.2814712,.0804983,-.6218222,.246139,.2478667,.3120214,.3876522,.0179435,-.2401243,-.2297723,-.0185861],[.0946913,.2344026,.1505595,.1783788,.3022728,-.0019023,-.0330049,.3084993,-.1102694,.5138183,.117497,-.152859,-.117162,.4085312,.1175092,.0968508],[.2390557,-.2094823,.150278,-.2043535,.475289,.194241,-.1221623,.0545854,-.4694746,-.3398517,.2045097,-.1325342,-.0077518,-.0388839,-.0336349,-.2631013],[.3153351,-.3009371,-.2683076,.4784868,-.1672839,-.4725212,.3393494,-.2572271,-.1534196,.3420284,-.3269182,-.3791116,-.0889639,.0899417,-.175581,.0944265],[.1860545,-.1690027,.1547919,.0242474,.0049553,-.1621927,.1533241,-.2959632,-.387604,.362273,.5502044,.2502253,-.0737957,.4374852,-.4702321,.0866925],[-.1411189,.3339084,-.2550243,-.2702316,-.0024399,-.372108,-.5194219,-.2299213,-.4554735,.021318,.1072191,-.1068037,-.2941312,-.1887751,.1182501,.1422196],[-.3178734,.3475908,-.4380968,.0642345,.419338,-.232299,.0943718,-.5119658,.1120785,.2695865,.2345695,-.0808687,-.1260476,.3649834,.1863993,.0247568],[.1389346,-.2809523,.1875946,-.2542255,.3300332,.2886006,.1193316,.3682311,-.4125422,-.204344,-.1818498,.0671502,.571866,.1430495,.0031153,.4574732],[.2881388,-.4775903,-.0369376,-.1855748,-.171122,.3911513,.0168578,.2610875,-.2947665,-.2319752,.3956702,.2140726,-.1882062,-.0207445,.4965121,.2989745],[.0787857,-.3021044,-.1578901,.1405276,.4168131,.3396811,.0296186,.4073382,.0896259,-.2686975,.4335242,-.3035662,-.0246988,-.3505945,.4238438,.0358468],[-.1961135,.2176742,.1060696,-.0023464,-.5779913,.0173219,.2554764,.0179066,.191902,-.1473182,.4932628,-.0444667,-.4099557,.0469883,.2900171,.0255907],[.5185376,-.2858451,-.6149405,.1649132,.1097826,.0090333,.2355033,.0831744,.0980334,.1604327,-.1968524,-.0753174,.1250884,.4359699,-.1935161,.2291959],[-.2529849,-.1936522,.4003236,-.2371889,.3112031,-.1485816,.0377802,.4562774,-.3879243,-.0524834,.5199011,-.0434106,-.0917892,-.3489396,.2311608,.2269588],[.2126539,.2485825,.4318119,-.4120549,-.0642001,.2041285,-.0708609,.0511025,-.4071263,.0496039,-.1529407,.2905793,-.0067961,.1153422,-.2621391,-.0628921]],"1/K":[[-.2157288,-.0752878,.0675184,-.1852664,-.1526985,.0715873,-.1285953,-.1164851,.1467443,.0660295,-.2646794,.1865703,-.3096171,.3470769,.4206377,-.2353763],[.2450572,-.0211544,.5458275,-.4067762,.4403357,.2323688,.1360764,.4598265,-.304639,-.2252818,.147712,-.3245548,-.2621487,-.1296848,.4476102,-.3710144],[-.2119828,.1208444,-.2220945,.1532993,-.4760034,-.446266,-.2390335,.1068963,-.2677424,-.0163676,-.2955885,-.0148961,-.2531911,.1445949,-.1382156,-.3783393],[-.318526,-.3846327,.2718145,.3570397,.5453339,.1067863,.2446236,.3554679,.200284,.0521364,.014139,-.0314416,.0356218,.1995938,-.4025185,-.4754204],[.0439946,-.1449828,-.2218735,-.2352474,.1612068,.3758209,.2469123,.1520873,-.5194222,-.2749292,-.1965274,.2734914,-.1292851,-.2837929,.0928444,.3797569],[.0552154,.0132078,-.0886978,-.0968809,-.0294169,-.2794679,.1160747,.1364992,-.2024693,.0425756,.5132239,.050606,.3721318,-.1557738,.33038,-.1736568],[.2712139,-.0500928,.4019194,-.1011854,-.0727993,-.0480187,.1063941,.5132564,-.1395711,.4863685,-.212385,.1044256,-.2576066,-.377049,-.1629342,-.1892003],[.0217015,-.183947,-.2381636,-.1729202,-.0036558,-.0664186,.0869548,.1511909,-.3233255,.2999491,.4061667,-.449397,.0238339,.2036558,-.1529329,.1616299],[.3153297,-.3474086,.1019496,.0915131,.3233979,-.4030734,.3496536,-.1130713,-.0499005,.2608569,-.2412303,.25697,-.3004263,.106529,.4174956,-.0285284],[.3194505,.0532173,.5203177,.3163536,-.1030026,-.3603778,.338979,-.283318,-.0863235,.5262723,.2740874,-.1102968,.1154392,.0448726,.1313732,-.4119606],[.1230291,.3167183,.2487552,-.0596342,-.0190182,-.5288133,.183979,-.0461568,-.0412164,-.6245296,-.4173149,.0650441,-.1082396,.1241764,-.3555922,-.3055412],[-.1727506,.095668,-.0999001,.2283558,-.3616107,-.49249,-.2286638,-.3392598,.1760371,-.0266005,-.3045788,-.283108,.1077026,-.2909018,.0015106,.2611543],[-.5114906,.433225,-.2611305,.2027779,.5935734,-.0995071,-.5210562,.3778152,.2865043,.0407839,-.20668,.2869828,-.4804335,.4087038,.4402521,.371792],[-.4091323,.120421,-.1488644,-.0849162,.5160291,.3971537,.2389017,-.4356688,-.0426564,-.1846085,.2911135,.1383746,-.0672679,.0217194,-.0331386,-.2408453],[-.3043444,.3148164,-.1008428,-.4992158,-.0564361,.0921152,.0048614,.2298286,-.0264502,-.2613608,-.1011342,-.1750428,-.482355,-.2201924,.3094486,.1226454],[-.0763381,.4608591,.2541735,-.2513752,.0798021,.2525668,.0332201,.4060016,-.0495048,-.347269,-.2011731,.5647607,.154415,.1572546,.2297186,.1982066]],"1/V":[[-.0705694,.155216,.0699487,-.2141501,.3317525,.4383196,.2972557,.1989157,-.1733176,-.423743,.2704657,.2723354,-.2064363,.2407153,.4478974,.1204038],[.0263453,.0681913,-.3003223,.2097606,-.0495729,-.4146485,-.1191027,-.0993956,.1929785,.3696815,.5275641,-.0607802,-.248162,-.3282723,.2570475,-.4039875],[.1671399,.1568146,-.0282728,.1922205,.2698624,.0487934,-.2026981,.109906,.0321341,.24561,-.2463491,.4611316,-.0212752,-.0874299,-.3133959,-.1879578],[-.0762327,.0231398,-.0591111,.2887867,-.4177309,-.0213274,-.0806927,.2795594,-.319159,.3194224,-.2615213,-.0952132,-.3532142,.3435236,.2557851,-.2514816],[.1287361,.0258401,-.1285909,-.0557975,-.2787309,-.2268303,-.1853672,-.2480919,.0872911,.1216851,-.2952539,.3968391,-.1458917,-.3372282,.3523669,-.2069662],[.0480127,.1310097,.1558798,-.3554969,-.1177828,.4047871,-.1625029,-.4234555,.0271828,-.1626389,-.3452399,.077534,.4946763,-.1779989,.1074924,-.2986299],[.0228127,.0413363,-.2457827,.1196421,.1621496,-.4271316,-.1933972,.4257352,.2427098,.4157455,-.0977765,.2291024,-.3499347,-.2257399,.5230011,.0440966],[.084243,.2281439,.1921469,-.2855327,.2238002,-.2484013,.4141387,-.0615924,.2465058,.0957234,.1687573,-.1660325,-.2308938,.0651611,-.4079908,-.3537755],[-.2569625,-.0807345,.2535792,-.131303,-.3117538,.0637958,.0544414,.2859347,.2488027,-.1035086,-.2814051,.3125878,-.2744378,-.0866951,.4318096,.217145],[.2885911,-.1119417,-.209351,.0957248,.3641231,.1724617,-.179964,.2507673,.1390568,-.0463648,-.380046,.0825426,.1430079,-.0023438,.1138954,-.4054671],[-.3027382,.1527314,.1179356,.0518279,.4271199,-.0889074,-.4310007,-.2514148,.3415609,-.369406,-.1666823,.1913552,-.2155851,.1157657,-.0387324,.0055715],[.1191847,-.2795922,-.328016,.0175572,-.1484783,.4123397,-.0923565,-.2985694,-.1838175,.4693401,.3781067,-.3476857,-.1840075,-.1340545,-.21698,.4650321],[-.089929,-.4170108,-.1108742,.0792172,-.2904042,.3949296,.2670652,-.1899659,-.104082,.2107967,-.3114201,.3171052,.3454565,-.421436,.4502707,-.172052],[.3047263,.0245911,.1277301,.3811151,.0926922,.040179,-.3534026,.1660767,.3766168,.3358234,-.4184401,.0352816,-.1411821,-.043613,-.0758908,-.329152],[-.4348572,.222615,-.1567679,-.1360578,-.3558507,-.3579307,.4769438,.1365763,.3549842,-.159915,-.2598213,-.1480678,-.4048876,-.2650065,.1370888,.1865169],[.2736016,-.0956102,-.1547091,-.2021434,.346883,.2141533,-.2323475,.2376931,.2736492,-.0147811,-.294232,.3696355,-.0376246,.2752786,-.1423707,.1798079]],"1/O":[[.1303873,.2348656,.2999706,-.465547,-.0186864,-.2100973,.2421375,.4018502,.1317787,-.1478935,-.1469662,.1096066,-.2284938,-.1933283,.4340843,.0547729],[-.2842051,.2268376,.3219163,.2381489,.0547848,-.0163179,.3533299,.1468246,-.1445195,-.1990105,-.0110507,-.0133605,.3096395,-.2797406,.4828257,-.2628851],[-.0227138,-.3126575,-.1636573,.0227796,-.2867106,.209386,-.2168906,-.403329,-.1449502,-.2536896,.1164806,.2843336,-.0366309,-.1840225,.373366,.1232131],[-.3101635,.3398537,-.0665922,.5013005,-.3330398,.2115612,.2151998,.0095155,-.1810709,.0910255,-.4172491,.4448507,-.0439752,-.2054643,.4291522,-.3884713],[.3912167,.4174414,-.1127616,-.1963486,-.1314811,-.2787638,-.0828271,-.342332,.4562185,.1429129,-.4107401,-.0795846,.2987933,.434874,-.1795821,-.1031729],[.2380124,.1366169,.2951297,.178589,-.2298003,-.1396873,-.083699,-.330243,.0103184,-.2034686,.0367852,.1526024,.2482918,-.0513539,-.2338109,-.1124365],[.189331,.1025767,-.140493,-.057164,.1076977,.0630727,-.3086492,.114885,-.3908233,-.1173917,.2810219,.1446415,-.432065,.2436968,-.2991567,.0904406],[-.1806984,.4119636,-.2984964,.1043523,.1956828,-.0326748,.2809196,-.3283496,-.0308298,.2316193,-.1860988,-.0620984,.2904125,-.2481723,-.277811,.0769699],[.2282914,-.4858419,.2913252,-.0784651,.0056089,.3336779,-.3492702,.0055901,-.0763492,.5737562,-.0361279,.2471737,.2336802,.0747079,-.2638805,-.1096288],[.2081847,.348841,.3341834,-.1600467,.1426171,-.1907936,.4716021,.2517693,.2188181,.3453664,.1492364,-.2697715,.2413703,-.2943655,-.3859996,-.1207334],[.0182663,-.4445718,.4171815,.4520505,-.1149984,.2427606,-.465582,-.2774858,.1090553,-.3144871,.0349049,-.3019296,.3488821,.6639775,.4100649,.130046],[.1630708,-.1900454,-.3253102,-.1249414,-.0868348,-.4364988,.1636929,.0096702,.0347282,.12533,.2207596,-.3407535,.1375554,.3084524,.3904136,-.3372513],[.1916037,.1917683,.1562833,-.0768426,.3721718,.0064919,.4613014,-.2486467,-.1535198,-.1819732,.2403494,-.2399181,-.0874005,.2379231,-.0965521,-.2811494],[-.3440432,.069984,-.2988715,.2608844,-.2187353,-.0239564,.2389348,.0136089,-.2323958,.0838662,-.3011039,.2063619,.3929688,-.0495302,.0359347,-.1724764],[-.2750672,-.2536877,.2100324,-.2775425,.2655436,.0400457,-.0138165,.2919807,.3549657,-.4761758,.0216876,.40757,.1015794,.3422577,-.0523843,.2208483],[.4807116,-.2240014,.3764912,-.0633973,.187958,.2635151,-.3044264,.3265619,.1570351,-.0349584,-.3173056,-.1471434,.1057688,-.1245319,-.2064785,-.115626]],"1/gate0":[[.0168555,.3050334,-.2632429,-.0612299,-.3292961,-.1052823,-.4558333,.028768,-.4800869,.3759698,.3888068,.4424762,-.1804159,.2152483,.0301912,-.1136924],[.0974197,.093582,-.1812608,.2982922,.0219281,-.2942992,-.3307257,.2877479,-.34441,-.3984425,-.2334317,.3640443,.0872113,.0420428,.3677219,.2725757],[.3561667,-.2452374,-.088044,.479835,-.1825054,.350547,.2900591,-.1479278,-.0176173,-.097935,-.1075439,-.0523637,.1238176,-.4409315,.5820584,.0275689],[.0912057,-.3469402,.1986641,-.4843366,-.1040249,.0132852,.2734606,.4487029,.0600699,-.0426908,-.1864243,.4507963,.07993,-.1972223,-.2059749,-.2996609],[-.0652237,.502009,-.1721666,-.4705832,.3852712,-.1059636,.2437003,.1855327,-.0370356,.6171618,-.0261145,.131749,-.3107983,.1489418,-.1365916,-.2929638],[-.3546884,.0351353,-.0697691,-.110258,.2309804,.204934,-.3759064,-.1549617,.1711577,.5194228,.0983221,.2610682,-.1840312,-.4306513,-.107828,.0815264],[-.4120641,.1336897,.1762063,.0946739,.2913143,.5356245,-.104697,-.0704825,.1370541,.1778757,.3293568,.0960843,-.4619855,-.3366493,.1030134,-.0982824],[-.0468971,-.1218063,-.0337396,.2752228,.4597655,.1823117,.481777,.3599982,-.0982938,.2762979,-.2738665,.3477586,-.0524078,.4416105,.0501549,-.1767869],[-.3389159,.267409,-.0471422,.4301219,.1149258,-.1894583,.2091394,.2299939,-.2705267,-.5088654,.0401495,-.0464142,-.4724037,-.266336,.0234639,-.0516201],[-.0082104,.1580788,.4318464,.0346208,.0591438,.1214491,-.3866955,.3895109,-.2366676,.233055,-.1141741,-.1645109,-.2603877,-.1527153,-.4586472,.3568167],[-.0222914,-.0812445,.0489585,.3634019,-.52638,-.1560516,-.018975,.2770679,.0269979,.351519,.0327412,-.2242421,.3560608,-.2181214,.0929822,.3126016],[-.4823694,-.2540474,.3734089,.2625093,-.0369183,-.1949173,.1596187,.2700536,.483974,.0788592,.1835461,-.2837372,.0782304,-.218458,.2429143,-.4340078],[.1577134,.1059172,.3808267,-.3267971,.551369,-.2227301,-.5393379,.3930474,-.2173961,.0885469,-.1677513,.373268,-.4839088,.2840901,.312542,.3325231],[-.3656206,-.0281851,.0897661,-.3190687,.2958499,.0812205,.3593476,.2440075,-.0147121,.3682087,-.2913754,.3255581,-.0983836,.1667506,-.1694879,.2693845],[.3759939,-.2135157,.2014256,-5371e-7,.1344575,.2258235,.2647511,.3687448,-.1462808,.4321944,-.2580543,.4572139,.0532636,.0538375,.3828446,-.0737462],[-.3303899,.1877307,.0591396,-.2956065,-.2435861,.1957563,.4630015,-.250955,-.2328099,.3318043,-.468758,-.2124574,.3517845,.1412909,.3966206,-.1280249],[-.0245909,-.1816238,.3004414,.2007349,.531588,-.0561004,.3957476,-.0163996,.1890161,.4285606,-.0929624,.0108829,.5390369,-.3051948,-.059787,.2588129],[.1194801,.0740282,.22132,-.287715,-.0598496,.2894751,-.1544796,-.0061801,.1142233,.2321596,.2944586,.0446588,-.0516748,-.4770441,-.4194348,-.2649351],[-.0523372,-.0939074,.0904548,-.4561109,.0130426,.3989707,-.2586348,.2964817,.3993028,-.022751,-.2923166,.30441,-.4906653,.050675,-.0696826,.6522119],[-.4743634,.4308461,.4738362,.1198524,-.3829772,.0579078,.1177953,.3065889,-.4456997,.3563443,.0511259,-.2795901,-.1256787,-.037402,.2949748,.2708429],[.1284011,-.4973199,.4359347,-.0630201,-.3657955,-.0477545,.3672679,-.2520629,.4583227,.3003985,.1376225,-.4024775,-.3619484,-.270558,.3390323,-.3371404],[.4965491,-.322391,-.0638847,.0844801,-.2517458,.2509422,.4551134,-.3172072,-.4483486,.4689863,.0423706,.3724901,-.1242627,.218805,.431982,-.0337234],[-.0081196,.1202085,143e-7,-.1963269,-.2853505,-.3315008,.3097833,-.1647492,.2010554,.1215508,.185177,-.0328957,-.2224083,.5642051,-.3109616,-.2224893],[-.2598936,-.1013419,.2793734,-.1363483,-.1202386,-.04585,.2599307,.1233657,.0937191,-.1070709,.2206757,.4139816,-.0461958,.0910931,-.0302759,.5594646],[.1400174,.4215124,.3059837,-.44517,.2206967,-.070152,-.0363871,-.0842869,.147785,.009085,.0904093,.1416203,.1265312,.1962698,-.0843325,.2275343],[-.028917,-.0962975,.2840394,.4978713,-.3024097,-.3355392,.2066198,.3579769,-.3256048,.3247922,-.3760143,-.0673243,-.0404793,.0867189,-.0194987,-.1897014],[.3828856,-.1543233,-.1303651,.2707495,-.1949798,.0350543,.4220715,.2449137,-.2501179,.2302533,-.0019302,.2768446,-.4918633,.1647823,-.0073897,.5269399],[.4599223,-.0686709,.0963168,-.0159962,-.1455115,-.3975735,-.2492801,-.1267698,-.003935,-.0758087,-.1692104,.2608223,.3159892,-.3409322,-.1678993,-.2418408],[.1187319,.0857076,.1746237,.2872315,.1624123,-.0241188,-.083587,.4740589,.325997,-.1222619,-.0356212,.258848,.4965369,.2766149,-.2352266,.2605109],[-.0921687,-.0502924,.1750803,.4194969,.3171578,-.2635011,.2917921,-.1297511,-.2615289,.1876004,-.1577644,.4532157,.0868743,.2250617,-.22926,-.0513037],[.2663204,.2796575,.1473044,-.3715773,.2227648,.1317534,.1046044,-.2786291,-.0534387,-.0117365,.2117429,.5023324,-.3243163,.1382748,-.1403017,.2864543],[.2839889,.1566755,.4736958,.2417658,-.1685343,-.0074772,.0021009,-.1552128,.1372384,-.354599,-.0698822,.2242632,.2914406,.2508955,-.0315242,.3928899]],"1/up0":[[.1485511,.1006389,-.0940865,.3138517,.3770858,-.4915451,.1832383,-.0923082,.3667203,.2800635,.0704368,-.3366262,.0483121,.3378294,-.0551067,-.1906541],[.0769022,-.4217281,.2952793,.0475153,-.1627701,-.1905055,.4328506,-.536675,-.2404492,.1282973,-.1260682,.1300855,-.0044427,-.2425897,-.3313411,.5153735],[.3440501,-.1214189,.3720972,-.0928995,-.2231413,-.3241325,.1023701,.1699186,-.067959,-.1052866,-.3353177,-.2559243,.4022947,.0818247,-.2779901,-.2913067],[.2755746,-.1213132,-.0830428,.309271,.2730967,.2045106,-.3142488,-.2811155,-.3092811,-.2677648,-.1873413,.0746627,-.415796,-.1915701,.0407349,.4672693],[.275111,.3355917,.1106972,.493896,-.2081181,.0593466,-.4912473,.1294124,-.4507537,-.2408593,.3514151,.1915446,-.2150639,-.04266,-.1122594,-.4709701],[-.4805058,-.4244932,-.1943827,-.1403587,-.1222852,-.3584974,-.0476355,.1939408,-.1114826,.2765367,-.0251606,.287892,.0214084,.0998073,.0213959,.3236608],[-.0494287,.1529508,-.360639,.1114193,-.2726747,-.3818101,.4780012,.3971631,-.3630582,.3588676,-.0188319,-.168212,.2880463,.2420639,-.31707,.3749187],[-.1844019,.173692,.1731094,.1565304,-.1578967,-.128069,-.0580472,.3125774,-.3472032,.2035978,-.3315197,.4638465,.1919009,.1955565,-.3398534,.2760163],[-.2293428,-.0819191,.2065206,.2083683,-.2401359,-.1633203,-.275402,-.4708777,-.2286108,-.0319084,.1553957,-.0775922,-.1172501,-.4132759,.0101382,.4943293],[.1837463,.003725,.1074665,.0040354,.1587669,.2241664,.1874319,.3101053,-.3162317,.2779737,-.2100972,.0997422,-.0512728,-.087263,-.4300083,-.0139295],[-.3119474,.1705252,.2346111,-.2853756,.1558663,.3223425,.0728515,-.3784414,-.1969644,.3549215,-.2539709,-.2021182,.4129127,-.1600098,-.2367657,.2548429],[.1712686,-.3326605,-.0114079,.2369794,.2881885,.1913593,-.0595617,-.0062486,-.1426769,.3260264,-.3033443,.0993367,-.1638927,-.2664516,-.4065633,-.3948942],[.3594393,.0937509,.2019674,-.3473186,.0713683,-.2125208,.0237646,.2160072,.2188717,-.1474612,.0226393,-.33623,.5734778,.0284568,-.2658509,-.4117042],[-.1204988,-.2020187,-.0845902,-.4455232,.3210994,.1947357,.2363045,.0101239,.3027602,-.2732322,-.3437473,.3450619,.2256015,.4176978,.5148498,-.1697197],[.4835625,.4336112,-.3607076,-.257417,-.4183111,-.2058648,-.1424994,.1028379,-.1399602,.1127535,.2898764,.226624,-.224236,.0558458,-.2681993,-.0773953],[-.382695,.0016072,.0272525,-.002775,.1388277,-.00134,.0094588,.4032465,-.2288591,-.2052092,.1351179,-.0390262,-.4285849,-.3876042,-.3563834,-.3508948],[.3554748,.267311,.0609574,-.3084756,-.5024297,-.2275495,-.3045706,.1329319,.020476,.1615757,.1108559,.2637445,.027705,-.0634101,.0102076,-.1371097],[-5933e-7,.2021293,.4010491,.0699251,.1398473,-.1523221,.032603,.3830916,-.0043155,-.1751252,-.0117358,-.1549055,.2986757,.1559364,.0789205,-.3139812],[-.4165448,-.3161077,.2924591,-.3476895,.353565,.0933581,-.2024724,.134888,-.4067047,-.0545922,.3077161,-.1895671,.3895245,-.4220733,-.1069186,-.0697052],[.2681545,.1367937,-.2196006,-.4144461,-.2872162,.3613294,-.3901352,-.1192097,-.0601826,.3357658,.2337474,-.33531,-.1707542,.1968499,-.3579354,.636921],[-.4067129,.2497148,.1594783,.039805,-.1221052,.5171262,.2391324,.4131144,.2413378,-.3284079,-.0529216,-.1528708,.0844145,.3768033,.4856787,-.3516389],[-.0068813,-.0537623,-.4521577,-.2036407,-.3500785,-.3309319,-.0142553,.0567743,-.4111433,.2615376,.3852665,-.1043503,.2021761,.1083837,.0148571,.114951],[.320345,.3989571,.1612724,.0174238,.1898774,.1257921,.204761,-.0778928,.3014085,-.2987951,.2924674,.0747407,.1942231,.4797788,-.3125277,-.4654058],[.059172,-.3684379,.3392527,-.0213894,.3800853,-.2291811,-.4426784,.4060072,-.1074444,.1800963,.3054253,-.488792,-.1735758,-.0323257,-.0170255,.2075552],[-.0327116,-.2968896,.0180818,.1059098,.0347764,.3717639,-.2183065,-.1007351,.2960705,.0620909,.1778669,-.3710095,-.0985894,.4588375,-.1341603,.3455005],[.1097722,.2483433,.2248063,.1830115,.0695246,-.1784521,.2378906,-.2791254,-.2063536,.3470386,.2172406,.38453,.2451338,-.3310173,.1332835,-.145523],[-.1134416,-.376113,.1076013,.3732638,.2605647,.487594,.195381,.1040128,-.1901833,.2140431,-.2920091,-.1146918,.2969824,-.0684574,-.059742,.4226086],[.3792437,.1332688,.0133061,.009985,-.0689209,-.4535752,-.3628166,.2151311,.0272557,.3567544,-.3694586,.4319914,.33841,-.2553224,-.3680371,-.240521],[-.2010576,.0439015,.3486536,.0814682,.074167,.3251581,.4265651,.2531596,-.4707451,.203657,-.1172762,-.2339107,.1722758,-.1097617,.308808,.2904698],[-.1391979,-.2378236,.3601103,-.0668206,-.007219,-.313052,.284036,.3269119,.153742,.2478438,.1674552,-.1306031,-.2646703,-.1706149,-.565818,.2913306],[-.013021,.5250329,.1480409,.1076944,.3608077,-.1718269,-.0431089,-.2813573,.0837328,.3952381,-.3710583,.0066501,-.2898189,-.1570656,.3018498,-.2211071],[-.0065592,.4190471,-.526781,.193478,.5310612,-.2574343,-.5409019,-.2842362,-.2885363,-.1907834,-.0958265,.1955998,-.1428788,-.2138119,-.183692,.4169538]],"1/down0":[[.4213153,-.1694789,.079702,-.151832,-.1508806,.3203231,.2693035,.2946013,-.0404422,-.1646002,.0716661,-.2570981,.2092659,.1602227,.0503478,.2530932,-.2336238,-.0824027,-.0954696,.0026811,-.4488275,-.2099169,.0128273,-.1657571,-.166261,.2631786,.369811,-.0556437,-.1558913,-.1666771,-.2204735,.039961],[-.2238787,-.2949439,.1733197,.2091786,-.1786563,.0949562,.2727645,-.2250326,-.0766508,.1449487,-.1973753,-.2312649,.0652693,-.0864543,.1200819,-.32883,.0777575,-.2675662,.0414667,.2684102,.0558125,-.3589867,-.0039268,.1538833,.0223067,.1456233,-.0097725,-.3152255,-.2564871,.2263426,.0408839,-.3025329],[-.0624824,.0327319,-.0218923,.0095809,.0285751,-.1065583,.375318,-.2358334,-.0903067,-.194056,.3614918,.2881977,.0487037,.0878288,-.2508693,-.2749673,-.4056037,.2552198,-.4246449,.2398896,-.0655919,.0274974,-.0474285,.1802554,-.1216428,-.0690642,-.0767913,-.1053213,.2560709,-.1939187,.0386719,.0627349],[.312346,-.1992078,-.263844,-.2121815,.1525183,.1473857,-.167679,-.1573856,-.2807831,-.0313876,-.0101104,-.0835834,.1258223,-.0035223,-.0374228,-.2222927,.4983516,-.0198844,.0188717,.0819078,.2382537,.0587651,-.195577,-.0155469,-.315604,-.3692623,.1508381,-.0704462,.0018923,-.0465246,.2382536,.3161947],[.1289009,.0404403,.1649201,.2394088,.117339,.0691792,-.0610549,.0508844,.0670434,.2827991,-.0312387,-.232832,-.0011467,.116485,.3430897,-.2174409,-.1333118,.0703503,.216139,.4060986,.3135405,.2207394,.2996514,.4324245,-.1402148,-.2279412,-.1260598,.1032027,.3256612,.0999807,.2001909,-.0720862],[-.1968781,-.0841705,.4539778,-.2265965,-.3797652,-.0120956,-.0804115,-.0099534,-.0964189,-.182713,-.0653563,.0479851,.0164665,.135905,.3247969,-.3581368,.0828945,-.3449395,.3112239,.11668,-.5029282,-.0244118,-.1464711,-.0117548,.1674889,-.2665714,-.4265811,-.3689323,.2207379,-.1516475,-.0028868,.129593],[.2018982,-.1579902,.2562799,.4522753,.3540127,-.0461241,-.2936239,.0645571,-.0552343,-.0439207,.3885391,.1661463,-.1456586,-.264954,-.2043912,.2995281,.2933457,.2055379,.1791427,.4668984,-.0043116,-.233216,-.1842559,.0738384,-.2097095,.2270553,-.1915454,.2526391,-.0461551,-.3161172,-.1579166,-.3065979],[-.1778989,-.396016,.0646721,.0315661,.2476583,.2764739,-.2164246,-.2384403,.027841,-.3250257,.2431461,.0480283,-.2803466,-.0912882,-.0635339,.1340747,.2528287,-.378156,-.1600343,.115368,-.3076587,.1494602,.3691272,.1873613,.1778853,.2086876,.1142576,.2208384,-.2371236,-.4646685,-.2773172,-.044111],[-.3452419,.111149,-.2178475,-.1255057,-.2211139,.1055208,-.1418537,-.1638436,.3078081,-.3362095,.1765789,.3052351,-.341143,-.0327245,-.1555921,.0421819,.1720738,.0971936,-.2678778,.0711592,.1172987,.1527687,-.2204888,.0134114,.0539051,.161679,-.0510989,.3414951,-.3110352,.2544188,.0031659,.1749721],[-.0889834,-.1601865,.2446731,.1692679,-.1717932,.024188,.1734811,.2455925,-.1582457,-.0370584,.2814146,-.0366023,-.2583517,-.3732768,.1535777,.2299988,.3720413,-.2468288,.027564,.3112671,.3011229,.1558827,.2767821,-.0755645,.2013415,-.2518584,-.1026549,.2539479,.0742576,-.0595541,.0078812,-.211278],[-.2309113,.3829112,-.0985361,.0331974,.2220736,-.2274003,-.2381753,.1907484,.0927859,.3572496,.1750471,.1537587,.3074738,-.2290973,.0031402,-.1063006,.2884016,.0187281,-.1606595,-.0108729,-.1359176,.3355268,-.143158,.1316396,-.1872003,.0494976,.0244462,.1458409,-.1742848,.1251164,-.0451163,.0123168],[-.2344793,-.1445075,-.1809769,.2936996,-.1453258,-.0189899,.0819186,.1230204,-.1361849,.3580365,-.1917531,-.1416914,.4377918,-.1155264,-.0440245,.2046867,-.079409,-.0337981,-.3916421,-.0196665,-.3203636,-.0543839,.0493283,-.3500028,.1435073,.0076306,-.2229737,.1607552,.2847312,.1606559,-.2425629,.1747927],[-.0662197,.1630006,-.0159119,-.1075784,.0787972,.0020243,.2181559,-.1804236,.2668765,.0878441,-.0912405,-.0930728,-.2716627,-.108838,.2679206,.3127958,-.3288854,-.1432843,-.0468808,.0249365,-.297043,.0904749,.2101982,.3350085,-.1971269,-.18243,-.1465562,.1076977,-.0404865,-.0808757,-.203063,.2011121],[.1315203,-.1124445,.3681794,-.2343351,.1406132,.1080694,-.0484678,-.25929,.1663306,.1772713,.0367485,-.0178617,.3226368,.3406081,.2238348,-.394185,.1646467,.0402383,-.0074542,-.0797721,.1813183,.3075705,-.0722575,.0322899,-.2181713,.4189218,.1601399,-.1443624,.0115394,.2206007,-.069787,.2286045],[.2897207,-.2668136,.1097858,-.2732626,.0451426,-.352483,.0620416,-.1160685,-.1106057,.0656327,.1023197,.017244,.1903754,.030549,-.1875899,.1871234,-.177819,.042376,.1403751,.1540331,.2794895,.1400949,-.1973289,-.2869919,-.2987213,-.3111146,.3322985,.1455372,.3010924,-.0517082,-.1376738,.2017443],[.3556134,.028763,-.2426756,.0221614,-.0971892,-.3471854,-.1614749,.2548561,.2852663,.1622919,-.0814024,.2417288,.2473783,-.1405349,.0470522,.1663873,.1184939,-.3623737,.0864354,-.3066877,-.0711928,-.362626,-.2229375,.1009724,-.422343,-.0472964,-.3114501,-.2709339,.4777043,.2817637,.3190455,-.1947514]],"2/Q":[[-.3070162,-.2823403,.094422,.1721035,.1763986,.236495,-.0492377,-.0749616,.1640487,-.295181,-.16381,.3111383,.1424191,-.413346,.1570082,-.2195545],[-.1173663,-.2562186,.2345685,-.2233683,-.0923604,.2927302,-.0144924,-.1378274,-.1176354,.2452538,.0145913,-.6504497,-.211466,.273685,-.3465171,.4100596],[.2995729,.3580684,.2025539,.1424811,.2192801,-.4790813,.2322654,-.0467942,.3498776,.1791701,.4262852,.5039717,-.1688691,-.3883965,.3651334,.4288277],[-.2918318,-.1730269,-.1770923,.0139167,.2355253,-.3500989,-.4006954,.4608317,-.6446849,-.2828345,.1123878,.4447125,-.3791396,-.42136,.2720429,.3710343],[-.1875231,.3989827,.5629672,.2352307,.2528124,-.2927267,.1995013,.2598111,.3877242,-.5347828,.0661558,.3951854,-.0805558,-.1935084,.2833886,.6203427],[-.3469964,-.1407274,-.372455,.0736049,.4303356,-.1165123,-.2415655,-.1147909,-.1156406,-.3306076,-.0210052,-.1329728,.4858237,-.5827113,.2725403,.552761],[-.0311382,-.3900093,-.0328234,-.0248064,.6366822,.2981231,.112651,.1652756,.4590311,-.4633022,.3070608,.3653642,-.0925728,-.2772798,.0423086,-.2367048],[-.0704723,-.0120644,.0601455,-.5368878,-.2047349,.3891756,.0691916,.0480039,.0994103,.2455686,.2663271,.3763146,-.3116414,.1969549,.4832841,.1533038],[.1979474,.3819068,.0596601,-.0186362,.4750765,.1256994,.4691344,-.2596027,-.5404162,.3131907,.1345842,.5684628,-.2210466,.2962117,.2129295,-.0247997],[-.161513,-.2216794,.1592539,-.6180622,.0306037,-.2628676,-.2804203,-.2025621,-.1110678,.0294248,.1963177,-.0793024,.297609,-.0791598,.3412195,.3375511],[-.3151356,-.0208283,-.2980275,-.0186387,-.4600551,-.3381357,-.1180398,-.2741095,-.4064157,-.3343687,.245666,.206151,-.0883778,.2173867,-.0307285,-.2492924],[-.097287,.3049434,-.3975957,.003511,.3122909,.0912987,-.3343497,-.4410369,-.430767,-.2249515,-.2500882,.1869725,-.0440466,.0963446,-.3297386,-.0677118],[.1445303,.0048182,-.2965664,.1796028,-.2224347,.2237655,-.41688,.3632024,-.1117806,-.1591268,.3207524,-.270829,-.2182409,-.0375811,.2075941,-.1993707],[-.0029555,-.0138465,-.3680531,-.2874335,-.1657699,.3838978,-.3012966,.4542127,-.1059961,.447708,.2303121,-.1080894,.047639,-.0791705,.0744479,.2624971],[.4157343,-.1319178,.1095655,-.4962112,-.0148729,-.0052745,-.2570303,-.0572811,-.4148036,.0370838,-.6385916,.2190393,-.0312321,-.2284203,-.1623126,-.1223336],[-.0014003,-.3699076,-.1227474,.2152395,-.0131746,-.0847675,.4210886,.283618,.1877524,.3185107,.0259314,.0646279,.0212171,-.319527,-.3150076,-.1566156]],"2/K":[[.3813264,-.2635333,.1791164,.1220118,-.0841369,.3455873,.1618523,.5776031,-.0849022,.0504029,-.4785059,-.1659189,-.1188585,.3025465,-.2527575,.2842757],[-.3383401,.093415,.3241586,.3520398,.0227904,.1648799,-.0723559,-.2372584,-.2192715,.0731168,-.3101654,.0412817,.5072777,.0441388,-.0903611,-.1710887],[.380636,.2323101,-.4485916,-.1755282,.1652011,-.0868169,.4408084,-.3123069,-.5758493,.0585121,-.2155883,.2223066,.01249,-.0541233,-.4378518,.0588921],[-.436722,.4724354,-.568156,.1280983,.3861632,-.2174994,-.1296212,-.3667525,-.3393452,.2838437,.2747417,.4355179,-.1965125,-.3249749,-.2915918,.3970747],[-.2798222,-.4132205,-.3276604,.2462282,-.0582168,-.5643836,.2225975,-.0472604,.2862981,-.3679401,-.3445512,-.0797058,-.2095347,-.5349677,.5732304,.1021662],[-.2016178,.0735639,-.1918949,-.4138697,-.2165876,.2858328,-.223262,.3077087,-.0566416,.5541485,-.424057,-.1774646,.0097949,.2808608,-.2289038,-.2023272],[.0865928,-.0794324,.122948,-.3476392,.0662354,.3038254,.2408899,-.1312109,-.2634197,.431392,-.3382168,.2355919,-.1814979,-.4279716,.4530233,.336606],[-.4152452,.3502343,-.0749787,-.5319661,-.097542,-.2541037,-.4165966,.2104913,.1514616,-.2208739,-.318771,.4246461,-.1396941,.4739907,-.0013175,.3171026],[-.2035523,.5141277,.4433386,.1443566,.3355582,-.1424549,-.2940314,.2059432,-.2876843,.2289202,-.3913349,-.3974059,-.4838172,.0979253,.2729026,-.0803119],[-.2072959,-.30307,-.55362,.1271179,.399412,-.2152899,-.0449114,.1128811,-.4054738,-.2048315,-.4122023,-.1810599,.0369813,.4466748,-.147714,-.119442],[-.127225,-.0373987,.0594635,.2184455,.2964552,-.1027091,.1814847,.0958174,-.0581716,-.3366303,-.3524444,.131893,-.2706796,.1321041,.0368383,.5958031],[-.1420666,-.2879935,.4875236,.0615501,-.2810374,.1321163,.2622629,-.115116,-.2566388,.3210333,-.3628008,.1706687,-.1461737,.1077141,.1897488,.1636697],[.2131801,.1187746,-.0118626,.0846234,.4058598,.2298068,.008789,-.1820232,.1542426,-.1364985,-.0606136,-.2460887,-.3922234,.3750145,.3265674,.0386383],[.1447959,-.1359386,-.0182074,.1989098,.0710862,-.2048905,-.1071852,-.1468823,.043015,.0551163,-.1052653,-.0443462,-.2867556,-.4887495,-.3383332,-.1898073],[-.2774607,.151314,-.4517982,.312836,-.5766934,.3862078,.2235163,-.474627,.0812318,-.3727325,-.3007313,-.1707342,-.5006136,-.251901,-.0746144,-.3194785],[-.2413368,-.01679,-.0805986,-.1258107,.2139385,-.177911,.0082299,.4165915,.2289107,-.1491297,-.0452224,-.2157916,.0370631,-.3443585,.2445275,.2135557]],"2/V":[[-.3721149,-.0442563,-.3448433,-.0419769,.3173263,-.2787216,-.3227792,-.1956614,.3470329,.3222408,.2993423,-.190004,-.0254817,.0102891,-.253232,-.0716778],[-.484861,.1401616,-.2220935,-.0309246,-.0257968,-.0894836,.3474311,.0119284,.1411578,-.2356634,-.1427873,-.0892891,-.397465,-.2577666,-.3415069,-.3011828],[-.0400674,-.1223202,-.1921338,.0419173,-.4241974,.1825031,-.1741436,-.367556,-.002081,.2704889,-.1035307,.3514149,-.2954339,.0521501,.303637,.4171531],[-.0441139,-.4988517,.3466254,-.0344272,-.2999435,-.1726566,-.3761457,.4443897,.1161569,-.1461257,.1299956,.3694311,-.3435369,-.184443,.3876484,-.3266645],[-.160456,-.3189887,.1178044,.1981147,.3777014,-.0146917,-.0302009,.1266138,-.2644727,.0412191,.40236,-.3609225,-.232716,-.1941372,-.3905099,-.4381307],[-.4159648,-.0481029,.1769828,.3137184,.2657882,-.1703322,.2325776,-.1648627,.1882219,.1325804,-.2489265,-.1131196,.127772,.0953352,-.3587491,-.1939494],[-.1293573,.2013345,.3556389,-.1690307,-.1368929,-.2665757,-.3326119,.0727426,.0464424,.5341596,-.2532931,.3039592,-.1641974,-.3900025,.0069805,-.4340353],[-.0235416,-.2818118,-.2248722,-.3470967,.2949238,.390604,.2848125,.0538964,-.1922359,.3338178,.0218175,.245123,-.4770689,.2599742,-.3222058,.4725465],[.0179957,-.3078175,-.4233533,.1035346,-.2743945,.2636175,.2271271,-.184338,-.0151442,-.3473124,-.306741,-.0758597,-.3063475,.0661814,-.1592641,.090813],[-.1398316,.0667421,-.0848109,-.1932747,.023187,-.5810851,.2139139,.2904013,.1979256,.3513645,-.0583111,.0922692,-.0828322,.1077204,-.3893965,-.1839644],[.4685351,.4607182,-.0657955,-.1729145,-.0616998,.1610876,.4974022,.0749767,.322216,-.3648237,-.2212603,.1835222,-.2469387,.2886157,-.1652919,-.4140128],[.0334303,.248253,-.0861748,.160065,-.251521,.0636179,-.1655119,-.0715931,.2270969,-.2268089,-.3581688,.2314631,-.2692485,-.0021752,-.330826,.2982664],[.3204274,.046046,.2623845,.3532584,-.106462,-.1167537,-.2391236,.0865931,.5184354,.1476467,-.231985,-.3494622,-.5246062,-.3725758,-.2283437,-.2262292],[-.1471173,-.0848336,.2980539,-.0940354,-.2194621,.1920384,.0994114,.1068177,.2607315,-.1681843,.0907429,.0584277,-.0081785,.2969554,.3839578,-.066909],[.1527258,.2617003,-.2089071,.3615499,.1508014,-.079267,.4271273,-.3535602,.2795791,-.1852958,-.2355968,-.0860614,-.649247,-.2187052,-.259554,-.0126892],[.0180312,.4197413,.2716289,.5486528,.2020613,-.2613484,.3027426,.3152597,-.1491005,.1683715,-.1900395,.1655203,-.1608014,-.2971442,-.0198683,.1036025]],"2/O":[[-.0894657,.0749108,-.262615,-.2076331,.0030967,-.0274117,-.4324053,-.0649329,-.2496418,-.3928289,-.3713868,-.4339462,-.1876919,-.1858616,.2872917,-.026492],[.0417674,.2580256,.2821645,-.0484953,-.2008133,.2799444,-.1824161,.0594587,-.3735637,.150297,.2489321,-.0157293,.0722175,.0982688,-.1227642,-.1819681],[-.3572151,-.1135219,-.372143,-.5379711,.0595226,-.4005828,-.2278161,.0292862,-.033065,-.2413126,.2691618,.2534034,-.1983838,-.137219,.2076964,.1208805],[-.2735652,-.1692878,.5201105,.0542743,-.3481809,-.0485984,.0140396,.2547418,.1837451,-.419223,-.0488305,.1232128,-.1864779,.113168,-.4961024,.3419144],[.189846,-.1666921,-.370469,.0418973,.1846777,.0748464,.2922282,-.1950693,-.034802,.2146598,.2048393,.3131503,-.2149495,-.2661423,-.137217,.315196],[.1143323,-.0532503,-.1058852,-.2542898,-.1188755,-.3279536,-.3960792,-.5412247,-.0359013,.447979,-.0061591,-.1657176,-.2549657,-.0239445,.1430904,.160511],[-.3122512,.1524619,-.1896789,-.1148217,-.1835571,.1126573,.380118,.2817882,.1147707,-.2129294,-.0371462,-.2048545,-.195667,-.3273154,-.1108773,.3288409],[-.3213599,.0485265,.3215004,-.2531278,-.4818087,-.5511515,-.4357658,-.1232484,-.1066713,.1671869,-.1487771,.1022393,-.2226405,-.4281219,.2279351,.3707087],[.3963387,.2456395,.1937569,.0715541,.2255462,.1419847,-.240363,.1891927,.1873736,.3281707,.1755141,.0450662,.0217293,-.3817658,-.0075989,.5266562],[.0667119,.0567655,.3015115,.1823737,.02655,-.3554123,-.3035673,.0390347,.3268091,.0130525,-.2486622,.3681227,.2986257,-.0019319,-.1148059,.1231871],[.3383117,-.1612426,-.3204027,-.1997584,.2642855,-.1392118,-.1513289,-.0012009,.061352,-.1493943,.208258,-.1057319,.0266177,-.0847601,-.1801877,.3015033],[-.4024518,.3925384,.1195378,.2251191,-.0539652,.3968215,-.0842266,.3357801,-.0924382,-.0360685,-.1743404,.1188408,.2349548,-.3641087,.2769361,.0022869],[.0488408,-.3588564,.4816633,-.1002926,.4979452,-.2449991,-.192685,.1442742,-.1911715,.2889118,-.5502989,-.3620876,.3027007,-.1690756,.2569424,-.0145786],[-.2659453,-.4975727,.2460637,-.0380269,-.3146995,-.2234719,.1895777,.3313209,-.0686065,.1776686,.1094573,-.2835505,.3015253,.299554,.1689291,-.0942913],[-.0519297,.3101563,-.3662413,-.1135553,.2914414,-.2856894,-.4695662,.1892067,.2794036,.4232891,.1313642,-.268345,-.0871581,-.1770422,-.4774136,.1515563],[.1596499,-.5356315,-.3502118,.2555985,.2741042,-.0350368,-.0123745,-.4259094,-.5178023,.1939453,.2909504,-.4131668,-.4573906,.2759134,-.0760291,-.0422917]],"2/gate0":[[-.0926484,-.1923041,-.2480567,-.3662238,-.2198616,.2847726,.1902183,.301996,-.3914617,-.1032972,.1149717,.5079775,.3943066,-.3608381,-.5305197,-.4564551],[-.1920627,.0980489,-.0800342,.1648176,-.4351093,.3830783,.441021,-.3852035,.3210063,.0539752,-.1282418,-.2473008,.4898201,-.045297,.1200628,.004877],[.3127938,-.2775077,-.493645,.4185892,-.5265723,-.4236659,-.4283025,.1968953,.0655864,.3691747,.3472415,.1966773,.3898373,-.1089041,-.1467097,-.0407107],[-.3906981,.0893448,.3746096,.4942404,-.479541,-.0965818,-.2339785,-.2098941,-.3017776,-.3315231,-.3151224,-.2391566,-.4396335,.1874896,.0545732,.1310635],[.4146144,.3901311,.3280656,.0998706,.1331256,-.5387507,.1134121,-.273803,.2931991,.5448428,.0290373,-.3242342,-.1751929,-.1155141,-.5046654,-.6262798],[-.5064402,.350095,.1694852,-.3060626,.4325583,.2100463,-.2093183,.0240072,-.2821145,.3829138,-.0559189,.3133982,-.4366045,-.4146246,-.320721,-.4334673],[.1522728,-.1537129,-.1493805,-.5441485,-.3710177,.3049342,.4110599,-.6786814,-.2414449,.0068247,.0571299,-.0680174,-.2336808,.5318077,.457455,-.1935221],[.3961261,.35841,-.4292811,-.3913601,.0166082,-.2428174,-.1933397,.3612873,-.3045828,.0152544,-.1766059,.0403182,-.2511391,-.1893454,.0730095,.2631133],[.0892351,-.3214447,.5269039,-.2504668,.1091876,-.215913,.2642057,-.1280073,-.1338197,-.0676891,.4037538,.3970499,.1763406,-.0892416,-.2230393,-.1121896],[.1645032,-.3652584,.0924322,.4629716,.0377957,-.4439788,-.0357226,-.320604,.4554711,-.478462,-.0300283,-.1383454,-.0201238,.3418421,-.7027029,-.3932532],[-.138378,-.3617493,-.12738,.0787505,-.295911,-.595365,-.0170611,-.4845093,-.2511891,.1111565,-.2992835,.3436334,.1656936,-.0362595,-.3681436,.3041268],[-.0516425,.5343891,.1192059,-.1763335,-.1473276,.4038067,-.0396874,-.079234,.5432042,-.1194492,.3688153,-.3495174,.3286953,.3908569,-.3966744,.0300303],[-.4257771,-.3236263,-.3951174,-.4564965,-.1297563,.2778959,-.1015645,.1083185,-.0695789,.3111093,.0464214,.4602326,-.070156,-.0198905,-.1133174,-.5364192],[.3683182,-.0180712,-.0921748,.6494717,.2911009,-.2469632,-.6146331,.1971527,.1845548,-.4046011,.0584235,.5108402,-.5242715,-.1061135,-.4149198,.0578494],[.3150825,.3166453,-.0572826,.2989027,.0784294,-.0304313,-.3927905,-.0703457,.3143717,.2308985,.1056243,-.3401961,-.0461345,-.0841603,-.6469652,-.1503804],[.2378519,.392551,-.3407071,.3774319,.2115929,-.1049356,.1318072,.3691665,.4554854,-.2624236,-.4054215,-.4446017,-.0671156,.0251417,-.1550136,.280843],[-.0960924,-.1931897,-.0516848,-.3873724,-.5528855,-.2711009,.4945738,.4307584,-.5398973,.3975345,.1237675,-.1802647,.3107368,.3013117,-.1498817,-.0704046],[.304968,-.0691681,.3664014,-.3493009,.0299477,.4316498,-.0934828,.3753819,.305292,.1302656,.2291369,-.4502568,.6515472,-.3245941,-.3179916,-.3678608],[-.4073397,-.4128463,.3335563,.4016227,-.2737857,.4077874,.1438656,-.1498757,.1827734,-.554321,.0426922,.2203991,-.1342355,-.3357562,.2342495,-.3894517],[.3123331,.2112615,-.5641402,.1723033,.031332,-.2065776,.1272722,-.3480445,-.1854997,.289143,.142293,-.4969889,.068338,.5503257,-.0444467,.01813],[.5850885,-.1880001,.3783391,.5599495,.5018678,-.258358,-.1085158,.269818,-.1311213,-.0193023,-.1718146,.2079365,.0539881,.0734711,.078964,-.0591486],[.131576,-.1367073,-.1620681,.2462839,-.4532371,-.3593113,.0715634,-.1915421,-.2069888,-.4164635,-.0559033,.3300419,-.4417734,-.380382,.3427594,-.4869434],[-.095409,.1381301,.4567353,-.0397219,-.145018,-.3868434,.4999909,-.2663882,-.1469577,-.1540038,-.4007899,.5172833,.5168496,-.1098167,.4319936,-.4371103],[.049445,-.1017435,.4790312,.3580308,.1373087,.5336934,.1176075,.3977215,.035111,-.391455,.2095123,.011897,.3328488,-.0429243,.1181316,-.132618],[.015371,-.4288684,.3045335,.1377632,-.0616208,-.2870604,-.1163923,-.4812952,.3414129,.1358981,.196864,.4065485,.1540367,.2920085,.2256248,-.3714749],[.0376097,-.4747151,.1761735,.1995455,-.1354763,-.09025,-.0742461,-.4692781,.1238446,-.2117292,-.2919966,.0471616,.0176848,-.2035846,.4615014,.1477689],[.0407173,.3526953,-.1160023,.005793,-.5604961,.3179635,-.1126805,-.5897856,-.273839,.6389226,.0300553,-.2019569,-.3486312,.1657297,-.2464762,.0885648],[.2259065,-6567e-7,.227578,-.0554603,-.318674,.0414951,-.4598168,.111105,-.2048719,.5134537,.1994176,.1639558,-.2616416,.277445,.2962287,-.278303],[-.4216047,.2802988,.0250417,.1684773,-.2759965,.1238403,-.1795792,.3684577,.2907944,-.4929589,.0135492,-.0719423,-.2279764,.3296069,.0218306,.3238329],[-.4993156,-.304073,.2592501,.3679221,.4552353,-.3455003,-.2046694,.0213894,-.2377705,-.126445,.0606199,-.32804,.4866804,.194308,.2468355,.2754516],[-.2480841,-.1606407,.0137436,.1346731,-.2692738,.1715542,.5387329,-.1940452,-.5563158,-.1907304,-.2427281,-.1302124,.2163953,.0974742,.5858925,-.0985397],[.2476406,-.2804929,-.2637171,-.0768293,.5219882,.194121,-.0458055,.3906236,.1034698,-.0389768,.4274161,-.2753112,.2382146,.4616052,.4915498,-.0876528]],"2/up0":[[.2083454,-.2282164,.3422563,.1489466,-.3062231,-.197332,.2190256,.0293645,.1918551,-.4645152,-.1819692,-.25793,.2370176,-.1928279,.2648386,.523567],[.1721633,-.0087395,-.3773446,-.2162085,-.2833612,.0527018,-.0619185,.1507634,.0684344,.2309811,.0501221,.3222625,-.4635503,-.4868642,-.4349644,.5588302],[.429838,-.3088289,.4929094,-.2672495,-.2052307,.5344196,.2373842,-.0037176,-.0811286,-.3690178,-.0252992,.2186459,.3793749,-.0385349,.1783026,-.2005515],[-.1063598,.2832984,-.2403023,.2754869,-.3324636,.4670443,.3098031,.0947858,-.4954024,.0334657,.2091763,-.2797806,-.0461967,.3999693,.117967,.4284262],[.1285443,.007059,-.4842705,.3066762,-.2805588,.244245,.0746305,.6020611,-.0013785,.0431477,-.2714738,.4449471,-.0175595,-.4296627,-.2135988,-.0652764],[.4310762,-.227715,-.1376519,.228553,-.3473264,-.32539,-.0897378,.3929363,-.0932053,.4444277,-.1248432,.5502886,.5907779,-.0829511,.3507651,.2713902],[.2028943,.0558958,.2202348,-.3748191,.6408773,.2532525,.1213082,-.0505524,.2017772,.0759805,.5071993,-.4912666,.1339512,-.3685763,.1423615,-.1835507],[.3557148,-.4389783,.2116277,-.2647776,.3409939,.085984,.2846708,-.2866982,-.5511052,-.170418,.2179174,.2564587,.5180803,.6910438,.3379764,-.1922541],[-.5057637,-.4140994,-.1803916,.3626791,.2354589,.3784666,-.2612315,-.239648,.1853817,-.2828169,-.1243967,.1191474,-.294273,-.3372186,.3462363,-.4633998],[.2003251,-.1584776,.3993886,.3581323,-.0896179,.1526729,.4926993,.3869845,-.0942894,.0015341,-.3261655,-.3015442,-.5435547,.6034236,-.0861439,.0300953],[.2239145,-.5165323,.0584016,-.3622855,-.139905,-.3248562,.2445828,.6153478,-.2675635,.1652654,.0971594,.1983513,.0577617,.3934866,.3975446,.165279],[.1138764,-.2783597,.5555281,-.0473025,-.3111724,.1060257,.2330748,.0393814,.0404737,-.3770486,-.0539911,.345269,-.6990181,.2460767,-.3240661,.1956569],[-.0427859,-.2278643,-.023667,.137155,.2968279,-.1797162,.131094,.1302736,-.2858223,.1296486,-.087761,-.5329368,-.2962508,-.4666051,-.5386671,-.3712419],[.3097399,.177901,-.563242,.1946434,-.4302371,-.342199,.1713282,.0043204,-.0252804,.6294338,-.3313255,-.0579899,.4048087,.4062572,-.0267969,-.2494391],[.0532469,-.2662594,-.1385995,-.2736761,.2680438,.0846191,-.1945556,.1442862,-.2730046,-.2075973,.15357,.5881633,-.0344827,.1962773,-.3087847,.1876945],[.1800933,-.0943454,-.0777508,.1263184,-.1061916,-.4070509,.3789635,.4099005,.3047625,.1684146,-.2723974,-.173809,-.3466026,-.2906909,-.4449969,-.4007119],[-.0400703,-.2250956,-.3716345,-.0249385,-.1317085,.0394093,.1582031,-.3480701,.0700823,-.3386887,.3680655,.0670229,.4883227,.4161688,-.3352478,-.3328855],[-.0489032,.1142103,-.4008039,-.5343679,-.1348923,.077321,-.3248108,.0747103,.3808951,-.055959,-.0934552,-.3669278,.0583318,.4452307,-.158537,-.4556858],[-.0512593,.1712196,-.4969862,-.6093284,-.2608683,-.0395972,-.0849619,.2230155,.0545439,-.1214494,.4877384,.254238,.09178,-.1054814,-.4869846,.0452581],[-.1435541,.1778848,-.1330471,-.1539806,-.3190446,.4105016,.246298,.1601529,.2064793,-.052871,.4034169,.1727905,-.0673229,.0356469,-.2776345,-.4713416],[-.1570103,-.2274476,.1434692,-.354652,-.0763391,.1218803,.4268754,-.4179727,-.1396325,.1463143,.0825188,.3928773,.5381228,.0072509,-.0717408,-.1860959],[.0674348,-.1230902,.2078765,.3572557,.007783,.2816751,-.3050915,-.5281321,-.3473143,-.0877413,.111999,-.3520179,-.0495522,.1435386,.1772249,.3153977],[-.5016136,-.2451913,-.1661591,-.0915667,.1872156,-.0307002,-.0126386,-.0914345,.4001814,.04209,-.2435657,-.1789631,-.6512251,-.374293,.1225667,.0693135],[-.1026272,-.3094637,.3406322,-.3582732,.1782477,-.2183793,.2144254,.1611611,.2061702,.5253812,-.4678075,.5123736,.165818,-.335679,-.0775415,-.2087951],[-.1982129,.3835625,.3658635,.1771556,.4134743,-.2884683,-.3738438,.011987,-.5682857,-.16072,.3594225,-.2305684,-.3307122,-.4195373,.4476801,.4334666],[-.0025875,.5703148,-.2101298,.19139,.0261669,.4392651,.4233295,.3818197,-.0420559,-.0542725,-.0434122,.3835808,.3449437,-.1507584,-.313923,.0670997],[.4020331,.3198742,-.0059405,.3020761,-.4765848,-.26041,.2707452,.1240322,-.7121089,-.3909322,-.1183045,-.2285783,-.2353112,.5396632,.3646653,.1176096],[.4326269,.5812755,.0880905,-.5008763,.507575,-.0520521,-.17337,.121765,-.3337127,-.2468876,.1188737,.4823656,-.0151964,.1564057,.1050332,.0971846],[.2166407,.3472884,-.5225362,-.2306978,.3477879,-.0953806,.355261,.1576973,-.1384482,-6548e-7,-.0146804,-.4123458,-.1511807,.2143057,.569292,-.1863516],[-.1883041,-.2747732,.4391852,-.401201,-.1707352,-.2991413,.0433139,.0981788,-.5242727,.3684827,-.1994674,.1541578,.1407484,.5754775,.0788017,-.2770056],[-.2676199,.1652897,.0886097,-.3615036,-.4438245,-.094109,.5282219,.4636076,.3034789,-.2897024,.2738048,-.113045,-.3993581,-.3226433,.4065824,.0054288],[.1395164,.3990564,.0385789,.0168961,-.4542142,.2088327,.2964294,-.4607608,.4017231,.1250064,.0796739,.1949572,.3741626,-.4903731,-.298507,-.0781851]],"2/down0":[[.423616,.254439,.2391138,-.4219473,-.2541576,-.3291362,-.1323271,.3123045,-.1092332,-.0684511,.2564032,-.1279896,-.1782075,-.3831336,-.2247715,.1190923,.1993781,-.2014165,.080563,-.0390356,.2360273,.1300001,-.2028957,.0351194,.3764596,.0148355,-.1231399,-.1584646,-.0728853,.3846603,.138641,.0649911],[-.19967,-.0832584,-.2617869,.1570947,.1373594,.2250966,.0082042,-.0117008,.0847315,-.3044306,-.2751795,-.1358896,1078e-7,-.0653689,-.2021561,.2843454,-.1179175,-.1886107,-.0146008,-.078695,-.0590969,.2651676,-.2397775,-.0771156,.2715309,.1092571,-.3356911,.0135193,.0648873,.0966819,.0772062,-.0067795],[-.4304327,-.1318689,-.3550033,.4155752,-.0628479,.2929352,-.0098509,.1156005,.0730961,-.2860836,.2817981,-.0410977,.0391151,-.4004999,.3078242,.0441569,.4330657,.3515721,-.1379922,.2137926,.3825192,.0877099,-.10478,-.0930608,.2574197,-.1351282,-.0416515,-.1972492,.2234413,.0166878,.1695468,-.0940424],[-.0479877,.187707,.4293239,.111894,-.3068513,-.2339168,.1673766,.1328694,-.109818,-.4612715,-.3654734,-.1703759,.1704845,.0354332,.3200606,-.3200855,-.1777943,-.0924985,.104478,-.0454986,-.1451892,-.0516371,.2392712,-.1768217,.224249,.2532872,-.2287713,-.2892925,.1290405,.0972936,.302565,-.3703554],[-.2104557,-.1174646,-.2962629,.0463163,.2349149,.2102432,-.4106614,.1389716,.4066227,-.1053956,.3388832,.2003074,-.1768992,-.2658797,.3270926,.2362057,-.2346961,-.3929838,-.0399379,-.1345495,.2657371,-.4186357,.0135039,-.1656982,-.2564046,.1032091,.3110936,.2364715,.1295021,-.2010669,.2870763,.1788888],[.1702308,-.0933326,.0771579,.1573528,-.2406113,-.0588594,.2521925,.4407689,.5803175,-.1981526,.1613785,.1919632,-.4215472,.2922037,.0575914,-.330363,.0349484,.3865688,.3912844,-.447876,.0261663,.1940003,-.209429,.384281,.0378337,.2614588,-.1027176,.0307095,-.1280871,-.1658405,.1650906,-.0925376],[.123859,.2308321,-.193703,.0965702,-.3347061,.2136442,.1829899,.0918027,.1521916,.1284942,-.1084937,-.6015493,.0911085,-.2459427,.11822,-.3441453,-.2074373,.2199624,-.1356311,.0240824,-.1274745,-.2483748,-.0504835,.1476649,.1173179,.240561,.4604207,.4175501,-.3006901,.3047128,-.1062262,-.2808622],[-.3693265,.094815,-.1258534,.0178639,.0721662,.1556649,-.0403149,.3817179,.1041715,-.1635435,-.2791016,.4673085,-.4345098,-.2768794,-.1166693,.1142495,-.2159851,-.182267,.2280022,-.3694186,.185742,.0507601,-.0498071,-.0153217,-.1217197,-.0801453,.3324041,.2982485,.0462057,-.1370372,-.1986629,-.3910769],[-.017559,-.238252,.4647485,.2281914,-.1199829,-.0481116,.2203457,.1410332,-.3648557,-.4815275,.3947561,.208131,-.1769796,-.179625,-.1925124,-.1560158,.3443318,-.0534308,.0779353,-.301947,-.1403355,.2198182,-.1792954,-.1076815,.1524927,.1062629,.1486738,.1384655,.1280913,-.1439284,-.0875164,.1140391],[-.4006634,-.2008864,.2259787,.0892332,.2201224,-.3583921,.0496582,-.2904729,.1783379,.3921111,.0197155,-.098798,.1046071,-.0986141,-.1805303,.24145,-.0795859,.1288176,.1213975,-.012132,-.0209392,-.1380035,-.026179,.0387689,.4566482,.3510069,-.072254,.3644638,.0316075,-.2491041,-.117542,-.2225955],[-.2366263,-.5131211,.2765166,-.0404287,.2370604,-.1235482,.1729278,-.3072309,-.2099029,-.0729666,-.2334159,-.1034738,.2704928,-.1228831,.0029258,.1618108,.035157,.1062015,-.1823881,.2742889,-.1010885,-.2274481,-.0875386,-.0111363,-.1462794,-.2881298,-.0993941,-.430651,.0211034,.3396743,-.2090931,.2660052],[-.3563573,.0991736,465e-7,.0016527,-.1368297,.1959577,.0880709,.0116502,-.4136413,.1763439,-.1732798,.4110588,-.0347718,.0339639,-.2530269,.0481565,.2298408,-.1554147,-.37396,.1786409,-.0433659,.4767908,-.0916177,-.2699901,.0412094,.0551486,.1873169,-.1205975,.1394276,.0985925,-.4478041,.1546782],[.0482311,.3531335,-.0860253,.0399183,-.0408823,-.4512693,-.0332562,.0431415,.1084186,.3078013,.0827756,.3635818,-.2791921,-.1408523,.1567512,.1229869,.0506156,-.4078231,-.2007492,-.1210243,-.16267,-.0416121,-.4136446,.4456779,.0449659,-.0370207,-.1171461,.0069155,-.0566369,-.0773162,.0219073,-.3695995],[.159149,-.0092976,.1767112,-.1840759,-.2192177,-.0901185,-.5107042,-.0497605,.0471501,-.1494212,-.0723952,.081772,-.3971245,-.2290736,.1946333,-.299384,.0516136,-.4187715,-.3203966,-.2032231,.3699462,-.0615345,-.1843409,.3607511,-.2764026,-.1636932,-.1839857,.4633114,.1915121,-.4023027,.1840253,.3137088],[-.2396701,.1203329,.1815245,-.2380164,-.3282935,-.2484586,-.4524097,.2775116,-.1589103,-.3269603,-.2183328,-.2491551,-.3839426,.1246278,-.2393307,.2552031,.3878753,-.0670265,.1067501,-.1772396,-.1874556,.163221,.3017542,-.1399076,.0189063,.1395502,-.2475511,-.0745038,-.5166146,-.4364203,-.0044473,.300426],[-.1748154,-.2612889,.0156307,-.4007582,-.234881,-.4859417,.1662256,.2049518,-.0210289,.2844864,.1219433,-.3873399,.1707247,-.1181237,-.1282222,-.1009409,.2796294,.150946,-.3440118,.2464305,.3627048,-.1196574,-.3752056,.3959261,.0035452,-.0957212,-.0404246,.1900701,.1922732,-.0838611,-.2351154,.2887697]]};var vs=n=>document.getElementById(n),d6=n=>(100*n).toFixed(2)+"%",eo=ma.heldout,f6=`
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
<div id="benchmarks"><div><span>Mean loss</span><b>${eo.initial.nll.toFixed(3)} \u2192 ${eo.trained.nll.toFixed(3)}</b></div><div><span>Top choice correct</span><b>${eo.initial.correct} \u2192 ${eo.trained.correct} of ${eo.targets}</b></div></div>
<p>The full decoder learned on ${ma.train.sentences} short sentences about machines, light, time and space. These results use ${eo.sentences} separate sentences. Lower loss means the model assigned more probability to the correct next words, measured by mean negative log probability.</p>
<details><summary>Data and limitations</summary>
<p>This toy language has 20 known inputs and 19 possible outputs. \u201CIntelligence\u201D is input-only. Training ignores that target. Other inputs keep a fixed vector for each spelling.</p>
<p>During ${ma.steps} AdamW steps the decoder updated 8,304 parameters, including all three attention blocks, embeddings and output weights. The training loss used ${Math.round(100*ma.smoothing)}% label smoothing.</p>
<p>The scores above refer to the standard decoder with MHA, RoPE, RMSNorm, SwiGLU and temperature 1. Changing the settings reuses matching projections. Extra experts, routing, latent KV and the encoder and cross-attention blocks use their initial weights. You can train each output matrix further in this tab.</p>
</details></section>`;function mp(n,t,e,{change:i,example:s,inspect:r,highlight:o}){n("Compare weights",f6);let a=t.cfg.checkpoint==="Trained"?[e,t]:[t,e];for(let d of vs("bases").children){let u=d.textContent;d.setAttribute("aria-pressed",String(t.cfg.checkpoint===u)),d.onclick=()=>i(u)}vs("modelPrompt").textContent=t.tokens.join(" ");for(let d of vs("examples").children)d.onclick=()=>s(d.textContent);let l=t.tokens.filter(d=>!pa.includes(d.toLowerCase())).length,c=(t.encoder?"Encoder\u2013decoder \xB7 ":"")+t.cfg.attention+" \xB7 T "+t.cfg.temperature.toFixed(2),h=a.map(d=>d.lesson.steps);vs("basisInfo").textContent=c+(l?" \xB7 "+l+" unseen "+(l===1?"input":"inputs"):" \xB7 all inputs known")+(h.some(Boolean)?" \xB7 "+h.join(" / ")+" local updates":"");let f=t.vocab.map((d,u)=>({token:d,p:a.map(g=>g.probabilities[u]),peak:Math.max(...a.map(g=>g.probabilities[u]))})).sort((d,u)=>u.peak-d.peak);for(let{token:d,p:u}of f){let g=document.createElement("button");g.className="compareRow";let x=t.ranking.findIndex(m=>m.token===d);g.innerHTML="<span></span><span></span><span></span>",g.children[0].textContent=d,u.forEach((m,p)=>{let v=g.children[p+1];v.style.setProperty("--pct",100*m+"%"),v.textContent=d6(m),v.title=String(m)}),g.onmouseenter=()=>o(x),g.onmouseleave=()=>o(),g.onclick=()=>r(x),vs("odds").append(g)}vs("moreWords").onclick=()=>{let d=vs("odds").classList.toggle("expanded");vs("moreWords").textContent=d?"Top five \u2191":"All 19 words \u2193"}}function el(n){let t=n&128?-1:1,e=n>>3&15,i=n&7;if(e===15&&i===7)return NaN;let s=e===0?i*2**-9:(1+i/8)*2**(e-7);return t*s}var tl=Array.from({length:127},(n,t)=>el(t));function p6(n){if(Number.isNaN(n))return 127;let t=n<0||Object.is(n,-0)?128:0,e=Math.abs(n),i=0,s=126;if(e>=tl[s])return t|s;for(;s-i>1;){let o=i+s>>1;e<tl[o]?s=o:i=o}let r=(tl[s]+tl[i])*.5;return t|(e>r||e===r&&i%2?s:i)}function gp(n,t,e,i){let s=e.precision,r={FP32:32,FP8:8,INT8:8,INT4:4}[s],o=r===32?0:4,a=r*t/8+o,l=e.layout==="Paged"?4:n,c=Array.from({length:Math.ceil(n/l)},(h,f)=>{let d=i?.pages[f];if(d&&l===i.pageSize&&(f+1)*l<=i.count)return d;let u=new Uint8Array(l*a);return d&&u.set(d.subarray(0,u.length)),u});return{count:n,width:t,stride:a,bits:r,precision:s,header:o,pageSize:l,pages:c,bytes:c.length*l*a}}function vu(n,t){let e=n.pages[Math.floor(t/n.pageSize)];return new DataView(e.buffer,t%n.pageSize*n.stride,n.stride)}function xp(n,t,e){let i=vu(n,t),{bits:s}=n;if(s===32){e.forEach((l,c)=>i.setFloat32(c*4,l,!0));return}let r=n.precision==="FP8",o=r?448:2**(s-1)-1,a=Math.fround(Math.max(...e.map(Math.abs))/o)||1;i.setFloat32(0,a,!0),e.forEach((l,c)=>{if(r){i.setUint8(4+c,p6(l/a));return}let h=Math.max(-o,Math.min(o,Math.round(l/a)));if(s===8)i.setInt8(4+c,h);else{let f=4+Math.floor(c/2);i.setUint8(f,c%2?i.getUint8(f)&15|(h&15)<<4:h&15)}})}function ga(n,t){let e=vu(n,t),{bits:i,width:s}=n,r=i===32?1:e.getFloat32(0,!0);if(n.precision==="FP8"){let a=Array.from({length:s},(l,c)=>e.getUint8(4+c));return{scale:r,codes:a,values:a.map(l=>el(l)*r)}}let o=Array.from({length:s},(a,l)=>{if(i===32)return e.getFloat32(l*4,!0);if(i===8)return e.getInt8(4+l);let c=e.getUint8(4+Math.floor(l/2))>>4*(l%2)&15;return c>=8?c-16:c});return{scale:r,codes:o,values:o.map(a=>a*r)}}function nl(n,t,e=-1){let{store:i,cache:s}=n,{header:r,bits:o}=i,a=ga(i,t),l=s[t].payload,c=l.map((E,T)=>a.values[T]-E),h=Math.max(...c.map(Math.abs)),f=Math.sqrt(c.reduce((E,T)=>E+T*T,0)/l.length),d=e>=0&&e<l.length?e:c.findIndex(E=>Math.abs(E)===h),u=r+Math.floor(d*o/8),g=vu(i,t),x=o===32?g.getUint32(u,!0):g.getUint8(u),p=(o===4?x>>4*(d%2)&15:x).toString(2).padStart(o,"0"),b=(s[t].latent?"Latent":d<l.length/2?"K":"V")+" "+(1+d%(s[t].latent?l.length:l.length/2)),M=t%i.pageSize*i.stride+u;return{packet:a,reference:l,errors:c,rmse:f,maximum:h,d,binary:p,raw:x,pageByte:M,name:b}}var Mu=new Map;for(let[n,t]of Object.entries(yu))if(n!=="embed"){if(!/^[0-2]\/[QKV]$/.test(n)){Mu.set(n,t);continue}for(let e=0;e<4;e++)Mu.set(n+e,t.slice(4*e,4*e+4))}var m6=n=>pa.indexOf(n.toLowerCase()),yn=(n,t)=>Array.from({length:n},(e,i)=>t(i)),un=(n,t)=>n.reduce((e,i,s)=>e+i*t[s],0),il=(n,t)=>n.map((e,i)=>e+t[i]);function er(n){let t=Math.max(...n),e=n.map(s=>Math.exp(s-t)),i=e.reduce((s,r)=>s+r);return e.map(s=>s/i)}function g6(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}var _u=new Map;function sl(n,t,e,i){if(i?.checkpoint==="Trained"){let r=Mu.get(e);if(r?.length===t&&r[0].length===n.length)return r}let s=[e,n.length,t].join("/");if(!_u.has(s)){let r=g6([...s].reduce((o,a)=>Math.imul(31,o)+a.charCodeAt(0),17));_u.set(s,yn(t,()=>n.map(()=>(r()-.5)*Math.sqrt(12/n.length))))}return _u.get(s)}function yp(n,t,e,i){return sl(n,t,e,i).map(s=>un(s,n))}function xa(n,t){let e=n.reduce((o,a)=>o+a)/n.length,i=un(n,n)/n.length,s=i-e*e,r=t==="LayerNorm";return{mean:e,variance:s,rms:Math.sqrt(i),output:n.map(o=>(o-(r?e:0))/Math.sqrt((r?s:i)+1e-5))}}function Yi(n,t){return yn(n/2,e=>t/1e4**(2*e/n))}function x6(n,t){let e=Yi(n.length,t);return n.map((i,s)=>{let r=e[Math.floor(s/2)];return i*Math.cos(r)+(s%2?1:-1)*n[s^1]*Math.sin(r)})}var rl={checkpoint:"Trained",architecture:"Decoder",source:"A distant signal",attention:"MHA",position:"RoPE",norm:"RMSNorm",mlp:"SwiGLU",mask:"Causal",layout:"Dense",precision:"FP32",temperature:1};function bu(n,t=rl){let e=m6(n);return e>=0&&t.checkpoint==="Trained"?yu.embed[e].slice():yp([1],16,"token/"+(pa[e]??n))}function ol(n,t={},e=null){let i={...rl,...t},s=n.match(/[\p{L}\p{N}]+|[^\s]/gu)||[],r=s.length?s.slice(-16):["\u2205"],o=s.length,a=pp.slice(),l=r.map(S=>bu(S,i)),c=r.map((S,w)=>{let y=Yi(16,w);return yn(16,_=>i.position==="Sinusoidal"?Math.sin(y[Math.floor(_/2)]+_%2*Math.PI/2):0)}),h=l.map((S,w)=>il(S,c[w])),f=h,d=i.attention==="MLA",u={GQA:2,MQA:1}[i.attention]||4,g=i.architecture!=="Encoder"&&e&&JSON.stringify(e.cfg)===JSON.stringify(i)&&e.tokens.length===r.length-1&&e.tokens.every((S,w)=>r[w]===S)?e.tokens.length:0,x=i.architecture==="Encoder",m=i.architecture==="Encoder\u2013decoder"?g?e.encoder:ol(i.source,{...i,architecture:"Encoder",mask:"Full",precision:"FP32",temperature:1,layout:"Dense"}):null,p=yn(3,S=>{let w=(x?"source/":"")+S+"/",y=(D,F,N)=>yp(D,F,w+N,i),_=(D,F)=>i.position==="RoPE"?x6(D,F):D,A=e?.layers[S],R=gp(r.length,d?4:u*8,i,g?A.store:null),C=f.map((D,F)=>{let N=F<g?A.cache[F].pre:xa(D,i.norm),z=F<g?A.cache[F].q0:yn(4,ct=>y(N.output,4,"Q"+ct)),V=F<g&&!d?A.cache[F].k0:d?null:yn(u,ct=>y(N.output,4,"K"+ct)),X=A?.cache[F]?.payload;F>=g&&(X=d?y(N.output,4,"latent"):[...V.flatMap(ct=>_(ct,F)),...yn(u,ct=>y(N.output,4,"V"+ct)).flat()],xp(R,F,X));let{values:Z}=ga(R,F),at=d?Z:null,gt=d?yn(u,ct=>y(at,4,"K"+ct)):V;return{pre:N,payload:X,latent:at,q0:z,k0:gt,Q:z.map(ct=>_(ct,F)),K:yn(u,ct=>d?_(gt[ct],F):Z.slice(ct*4,ct*4+4)),V:yn(u,ct=>d?y(at,4,"V"+ct):Z.slice((u+ct)*4,(u+ct+1)*4))}}),P=m?g?A.memory:m.context.map(D=>({K:yn(4,F=>y(D,4,"crossK"+F)),V:yn(4,F=>y(D,4,"crossV"+F))})):null,L=C.map(({Q:D},F)=>{if(F<g){let Q=A.rows[F];return{...Q,heads:Q.heads.map(ft=>({...ft,scores:[...ft.scores,-1/0],weights:[...ft.weights,0]}))}}let N=D.map((Q,ft)=>{let O=Math.floor(ft*u/4),Tt=C.map(({K:Rt},kt)=>!x&&(kt>F||i.mask==="Window 4"&&F-kt>=4)?-1/0:un(Q,Rt[O])/2),At=er(Tt),Dt=yn(4,Rt=>At.reduce((kt,xt,jt)=>kt+xt*C[jt].V[O][Rt],0));return{group:O,scores:Tt,weights:At,value:Dt}}),z=y(N.flatMap(Q=>Q.value),16,"O"),V=il(f[F],z),X=V,Z=null;if(P){let Q=xa(V,i.norm),ft=yn(4,Tt=>{let At=y(Q.output,4,"crossQ"+Tt),Dt=P.map(xt=>un(At,xt.K[Tt])/2),Rt=er(Dt),kt=yn(4,xt=>Rt.reduce((jt,ge,ue)=>jt+ge*P[ue].V[Tt][xt],0));return{q:At,scores:Dt,weights:Rt,value:kt}}),O=y(ft.flatMap(Tt=>Tt.value),16,"crossO");Z={pre:Q,heads:ft,update:O},X=il(V,O)}let at=xa(X,i.norm),gt=i.mlp==="MoE"?er(y(at.output,4,"router")):[1],ct=gt.indexOf(Math.max(...gt)),J=y(at.output,32,"gate"+ct),tt=y(at.output,32,"up"+ct),St=J.map((Q,ft)=>Q/(1+Math.exp(-Q))*tt[ft]),bt=sl(St,16,w+"down"+ct,i),wt=bt.map(Q=>un(Q,St)*gt[ct]);return{heads:N,attention:z,selfResidual:V,cross:Z,residual:X,post:at,routing:gt,expert:ct,gate:J,up:tt,product:St,downWeights:bt,down:wt,output:il(X,wt)}});return f=L.map(D=>D.output),{cache:C,rows:L,store:R,memory:P}});if(x)return{tokens:r,tokenCount:o,embeddings:l,offsets:c,input:h,cfg:i,layers:p,groups:u,reuse:g,context:f.map(S=>xa(S,i.norm).output)};let v=xa(f.at(-1),i.norm),b=sl(v.output,a.length,"unembed",i),M=b.map(S=>un(S,v.output)),{ranking:E,probabilities:T}=ya({vocab:a,logits:M},i.temperature);return{tokens:r,tokenCount:o,encoder:m,embeddings:l,offsets:c,vocab:a,cfg:i,input:h,layers:p,final:v,unembedding:b,logits:M,probabilities:T,ranking:E,groups:u,reuse:g}}function ya({vocab:n,logits:t},e=1){if(!(e>0&&Number.isFinite(e)))throw RangeError("Invalid temperature");let i=er(t.map(r=>r/e)),s=n.map((r,o)=>({token:r,p:i[o],logit:t[o]})).sort((r,o)=>o.p-r.p);return{probabilities:i,ranking:s}}function al(n,t=Math.random()){if(!Number.isFinite(t)||t<0||t>=1)throw RangeError("A draw must lie in [0, 1)");let e=n.ranking,i=0;for(let[s,r]of e.entries()){let o=s===e.length-1?1:Math.min(1,i+r.p);if(t<o)return{rank:s,...r,low:i,high:o,r:t,ranking:e};i=o}}function cl(n,t=-1){let e=n.product.map((i,s)=>Math.abs(i*(n.downWeights[t]?.[s]??1)));return e.indexOf(Math.max(...e))}function vp(n,t,e,i,s){let r=n.layers[t].cache[e],o=i==="Latent",a=!!r.latent&&(i==="K"||i==="V"),l=a?r.latent:r.pre.output,c=Math.floor(s/4),h=s%4,f=(n.cfg.architecture==="Encoder"?"source/":"")+t+"/",d=sl(l,4,f+(o?"latent":i+c),n.cfg),u=d[h].map((E,T)=>l[T]*E),g=u.reduce((E,T)=>E+T,0),x=(i==="Q"||i==="K")&&n.cfg.position==="RoPE",m=x?Yi(4,e)[Math.floor(h/2)]:null,p=x?un(l,d[h^1]):null,v=x?g*Math.cos(m)+(h%2?1:-1)*p*Math.sin(m):g,b=o||!a&&i!=="Q",M=o?r.latent[h]:r[i][c][h];return{input:l,weights:d[h],terms:u,direct:g,angle:m,mate:p,before:v,value:M,group:c,d:h,reconstructed:a,storage:b?n.cfg.precision:null}}var Ti=(...n)=>new k(...n),{smoothstep:Su}=me,nr=2450,_p=3700;function y6({ranking:n,rank:t,count:e,loop:i,heightScale:s}){let{x:r,z:o,height:a}=ys(t,n,s),l=Ti(r,a-1.916,o),c=Math.min(16,e+1),h=.5*(c-1)*Math.min(.94,6/c);return new ds(i?[l,Ti(r,a-1.02,o),Ti(13.48,5.38,3.61),Ti(6.88,6.77,4.4),Ti(-1.1,6.68,4.15),Ti(-8.2,5.65,4.08),Ti(-12.52,3.68,h+.48),Ti(-13,1.134,h)]:[l,Ti(r,a-1.17,o),Ti(r,a-.54,o)])}function Mp(n,t){let e={depthMap:t.depthMap,resolution:t.resolution,head:{value:0},alpha:{value:0},clock:t.clock},i=(u,g)=>new pe({uniforms:e,depthTest:!1,depthWrite:!1,transparent:!0,blending:En,vertexShader:u,fragmentShader:g}),s=i(`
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
  }`),o,a,l,c,h;function f(){l&&(n.remove(l,c),l.geometry.dispose(),c.geometry.dispose(),l=c=h=a=o=null)}function d(u){f(),o=u,a=y6(u),l=new fe(new jo(a,u.loop?112:8,.037,6),s);let g=new de,x=[],m=[],p=u.loop?608:54;for(let v=0;v<p;v++)x.push(...a.getPointAt(v/p).toArray()),m.push(v/p,v*.61803399%1,v*.821955%1);g.setAttribute("position",new ne(x,3)),g.setAttribute("seed",new ne(m,3)),c=new Zn(g,r),l.frustumCulled=c.frustumCulled=!1,n.add(l,c),h={source:!1,focus:0,skip:0,tokens:[u.token],values:[bu(u.token,u.cfg)]}}return u=>{if(!u||u.elapsed>(u.loop?nr:_p))return f(),null;u!==o&&d(u);let g=u.elapsed/(u.loop?nr:_p),x=Su(g,0,u.loop?1:.28),m=Su(g,0,.075)*(u.loop?1:1-Su(g,.77,1));return e.head.value=x,e.alpha.value=m,{step:h,sample:!0,pose:a.getPointAt(x),phase:g,fade:m}}}var gi=n=>document.getElementById(n),wu=n=>(100*n).toFixed(3)+"%";function bp(n,t,e){let{token:i,ranking:s,rank:r,r:o,low:a,high:l,temperature:c}=n;t("How the token was sampled",`
 <div id="sampleDetail">
 <div id="actualPick"></div>
 <p>Temperature <span id="usedTemperature"></span>. Each word occupies its share of the interval from zero to one. The random draw lands in exactly one band.</p>
 <div id="cdf"></div>
 <input type="range" min="0" step="any" max="0.9999999999999999" id="probe" aria-label="Explore a random draw"/>
 <output id="probeWord"></output>
 <p>Move the slider or select a row to test another draw. This leaves the generated text unchanged.</p>
 <div id="drawActions"><button id="originalDraw">Original draw</button><button id="resumeLoop" class="primary">\u25B6 Resume</button></div>
 <div id="bands"></div></div>`),gi("actualPick").textContent="\u201C"+i+"\u201D \xB7 rank "+(r+1)+" \xB7 "+wu(n.p),gi("actualPick").title="Actual draw "+o+" in ["+a+", "+l+")",gi("usedTemperature").textContent=String(c),gi("resumeLoop").hidden=!e,e&&(gi("resumeLoop").onclick=e);let h=gi("cdf"),f=gi("probe"),d=gi("bands"),u=0;for(let[x,m]of s.entries()){let p=x===s.length-1?1:Math.min(1,u+m.p),v=u+(p-u)/2,b=document.createElement("span");b.style.width=m.p*100+"%",b.title=m.token+" \xB7 "+wu(m.p),h.append(b);let M=document.createElement("button");M.title="["+u+", "+p+")",M.disabled=!(u<p),M.innerHTML="<span></span><span></span><span></span>",M.children[0].textContent=x+1+"  "+m.token,M.children[1].textContent=wu(m.p),M.children[2].textContent="\u03A3 "+p.toFixed(6),M.onclick=()=>g(v),x===r&&M.classList.add("actual"),d.append(M),u=p}function g(x){f.value=x;let m=al(n,x);gi("probeWord").textContent="r = "+x.toFixed(7)+" \u2192 "+m.token+`
[`+m.low.toFixed(7)+", "+m.high.toFixed(7)+")",gi("probeWord").title=x+" in ["+m.low+", "+m.high+")",h.style.setProperty("--at",x*100+"%"),[...h.children].forEach((p,v)=>{p.classList.toggle("chosen",v===m.rank),d.children[v].setAttribute("aria-pressed",String(v===m.rank))})}f.oninput=()=>g(Math.min(1-Number.EPSILON/2,f.valueAsNumber)),gi("originalDraw").onclick=()=>g(o),g(o)}var Tu=[3,4,5,6,7,10,"encoder","cross"],Sp={1:[-12.89,.15,0,3.6,3.23,6.34],2:[-10.81,.38,0,.64,6.41,6.75],3:[-9.6,.48,0,.54,6.84,6.66],4:[-7.96,2.13,0,3.36,7.19,6.46],5:[-7.95,-2.24,2.5,3.43,2.54,2.83],6:[-6.4,.08,0,6.66,1.2,6.82],7:[-4.7,.03,0,2.96,8.34,6.48],8:[13.91,.67,0,4.16,7,6.88],9:[2.65,-3.1,4.08,4.88,1.94,1.46],10:[-3.5,-3.05,3.89,2.17,2.28,1.77],encoder:[-6.91,3.16,-11,6.51,5.72,6.39],cross:[-7.76,2.86,-5.3,3.22,5.83,5.42]};function v6(n,t){if(!Sp[n])return null;let[e,i,s,...r]=Sp[n];return{x:e+(Tu.includes(n)?7*t:0),y:i,z:s,size:r}}function Tp(n,t){let e={tone:{value:new mt},dimensions:{value:new k}},i=new pe({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:En,vertexShader:`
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
    }`}),s=new fe(new on,i);return s.renderOrder=8,s.visible=!1,n.add(s),(r,o)=>{s.visible=!!r,r&&(s.position.set(r.x,r.y,r.z),s.scale.set(...r.size),e.tone.value.set(o),e.dimensions.value.copy(s.scale)),t.locate(r)}}var wp=n=>document.querySelector(n);function Ep({stages:n,world:t,entries:e,current:i,block:s,dual:r,leave:o,visit:a,library:l}){let c=wp("#content"),h=n.map(([E,T,S],w)=>({stage:w,name:E,tone:S,count:e.filter(y=>y.stage===w).length}));h.push({name:"Encoder",stage:"encoder",tone:"#65ffe5"},{name:"Cross-attention",stage:"cross",tone:"#ffcb76"});let f=document.createElement("div");f.id="destinations";let d=Math.max(0,h.findIndex(E=>E.stage===i)),u=0,g=[],x=[];f.innerHTML='<div class="blockSwitch"><span>Block</span><div></div></div>';let m=f.querySelector(".blockSwitch div");for(let E=0;E<3;E++){let T=document.createElement("button");T.textContent=String(E+1),T.setAttribute("aria-label","Block "+(E+1)),T.onclick=()=>p(E),x.push(T),m.append(T)}function p(E){s=(E+3)%3,x.forEach((T,S)=>T.setAttribute("aria-pressed",String(S===s))),g.forEach(([T],S)=>{let{stage:w}=h[S];T.href="#flight/"+(r&&w===0?"dual":w)+(Tu.includes(w)?"/"+(s+1):"")}),v(d,u)}function v(E,T,S=!1){d=E,u=Math.max(0,Math.min(T,g[E].length-1));let w=g[d][u],{stage:y,tone:_}=h[d];wp("#heading").textContent="Flight map \xB7 "+e.length,f.querySelector(".blockSwitch span").textContent=Tu.includes(y)?"Block "+(s+1):"Block";for(let A of g)A[0].parentNode.classList.toggle("highlighted",A.includes(w));if(t.locate(v6(y,s),_),S){w.focus({preventScroll:!0});let A=c.closest("aside"),R=w.getBoundingClientRect(),C=A.getBoundingClientRect(),P=f.firstChild.getBoundingClientRect().bottom;R.top<P?A.scrollTop+=R.top-P-4:R.bottom>C.bottom-4&&(A.scrollTop+=R.bottom-C.bottom+8)}}function b(E,T){let S=(d+T+h.length)%h.length;v(S,Math.max(0,u+E),!0)}for(let[E,{name:T,stage:S,count:w,tone:y}]of h.entries()){if(S==="encoder"){let C=document.createElement("small");C.textContent="Encoder\u2013decoder",f.append(C)}let _=document.createElement("div");_.className="destination",_.style.setProperty("--tone",y);let A=document.createElement("a");A.textContent=T,A.setAttribute("aria-label","Fly to "+T),S===i&&A.setAttribute("aria-current","location"),A.dataset.place=S,A.onclick=C=>{C.ctrlKey||C.shiftKey||C.altKey||C.metaKey||(C.preventDefault(),a(A.hash))};let R=[A];if(w){let C=document.createElement("button");C.textContent=w,C.title="Browse "+w+" entries",C.setAttribute("aria-label","Browse "+w+" "+T+" entries"),C.onclick=()=>l(S),R.push(C)}R.forEach((C,P)=>{C.onfocus=()=>v(E,P),C.onpointerenter=L=>{L.pointerType!=="touch"&&v(E,P)},_.append(C)}),g.push(R),f.append(_)}c.replaceChildren(f),p(s);let M=()=>{let E=innerWidth/innerHeight,T=innerWidth<=760,S=(T?new k(-10,49,17):new k(-11,32,23)).multiplyScalar(T?Math.max(1,.66/E):Math.max(.91,1.67/E));r&&S.multiplyScalar(T?1.05:1.16),t.fly(new k(0,.22,r?-4.9:.61),S)};return M(),v(d,0,!0),{view:M,end(){t.locate(null),f.remove()},key(E){let T={ArrowDown:[0,1],ArrowUp:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]};if(T[E])return b(...T[E]),!0;if(E==="[")p(s-1);else if(E==="]")p(s+1);else return!1;return!0},pad(E){if(E(1)){o();return}(E(4)||E(5))&&p(s+(E(4)?-1:1)),(E(12)||E(13))&&b(0,E(12)?-1:1),(E(14)||E(15))&&b(E(14)?-1:1,0),E(0)&&g[d][u].click()}}}function xi(n,t,e,i,s,r=-1){let o=n.encoder,a=(t?n:o).tokens,l=o.tokens,c=a[i]===void 0?a.length-1:i,h=(t?n:o).layers[e],f=h.rows[c],d=(t?f.cross:f).heads[s],u=t?h.memory:h.cache,g=t?s:d.group,x=t?d.q:h.cache[c].Q[s],{weights:m,scores:p,value:v}=d,b=m.indexOf(Math.max(...m)),M=l[r]===void 0?b:r,E=u[M].K[g],T=u[M].V[g],S=x.map((y,_)=>y*E[_]/Math.sqrt(x.length)),w=T.map(y=>y*m[M]);return{queries:a,keys:l,q:c,h:s,k:M,group:g,Q:x,K:E,V:T,weights:m,scores:p,value:v,scaled:S,contribution:w,layer:e,cross:t,best:b}}var Ki=n=>Number(n.toPrecision(6)).toString(),Ap=n=>document.getElementById(n),Cp=`<details id="dotTerms" hidden>
  <summary>Trace projection</summary>
  <div class="dotMath"></div>
  <table><thead><tr><th>i</th><th>Input</th><th>Weight</th><th>Product</th></tr></thead>
  <tbody></tbody></table>
  <output id="factor" hidden></output>
</details>`;function Rp(n,t,e,i,s){let r=n.source?t.encoder:t,o=vp(r,n.layer,e,i,s),{d:a,group:l,angle:c,mate:h,direct:f,before:d,storage:u,value:g,input:x,weights:m,terms:p,reconstructed:v}=o,b=i==="Q"||v?"Head "+(l+1):i==="Latent"?"Latent":"KV group "+(l+1),M=Ap("dotTerms"),E=i==="Latent"?b:b+" \xB7 "+i;M.querySelector("summary").textContent=E+" \xB7 C"+(s+1)+" \xB7 "+x.length+" products";let T=M.querySelector(".dotMath");T.replaceChildren();let S=A=>{let R=document.createElement("p");R.textContent=A,T.append(R)};S("Dot product of "+(v?"stored latent channels":"normalized inputs")+" and weight row "+(a+1)+" = "+Ki(f)),c!==null&&(S("RoPE \xB7 \u03B8 = "+Ki(c)+" rad at position "+e),S(Ki(f)+" \xD7 cos \u03B8 "+(a%2?"+":"\u2212")+" ("+Ki(h)+") \xD7 sin \u03B8 = "+Ki(d))),u&&S(u+" write and read \xB7 "+Ki(d)+" \u2192 "+Ki(g)+" \xB7 \u0394 "+Ki(g-d));let w=Ap("factor");w.hidden=!0;let y=Math.max(1e-12,...p.map(Math.abs)),_=M.querySelector("tbody");_.replaceChildren();for(let[A,R]of p.entries()){let C=_.insertRow();for(let D of[A+1,x[A],m[A],R]){let F=C.insertCell();F.textContent=Ki(D),F.title=D,F.dataset.exact=D}let P=C.lastElementChild,L=document.createElement("button");L.textContent=P.textContent,L.style.setProperty("--bar",100*Math.abs(R)/y+"%"),L.style.setProperty("--ink",R<0?"#ff529443":"#32ffee32"),L.setAttribute("aria-label","Show full calculation for product "+(A+1)+", "+R),L.setAttribute("aria-pressed","false"),L.setAttribute("aria-controls","factor"),L.onclick=()=>{let D=L.getAttribute("aria-pressed")==="true";for(let N of _.querySelectorAll('[aria-pressed="true"]'))N.setAttribute("aria-pressed","false");if(w.hidden=D,D)return;L.setAttribute("aria-pressed","true"),w.textContent="i = "+(A+1)+" \xB7 "+x[A]+" \xD7 "+m[A]+" = "+R;let F=L.getBoundingClientRect().bottom+8-w.getBoundingClientRect().top;F>0&&(M.closest("aside").scrollTop+=F)},P.replaceChildren(L)}return i!=="Q"&&!v&&i!=="Latent"?l*4/r.groups:l}var zn=n=>document.getElementById(n),_6=`<section id="signal">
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
${Cp}
<p id="stepDescription"></p>
</section>`;function M6(n,t){return n.section==="Position"&&t.position==="None"?"No positional offset or rotation is applied.":n.section==="Position"?t.position==="RoPE"?"The input is unchanged here. RoPE rotates paired channels of Q and K in each attention block.":"Each channel adds its sinusoidal offset to the embedding.":n.label.endsWith("Weighted values")?"Each row is one head\u2019s weighted sum of value vectors. Read the four rows together for the input to the output projection.":n.label.includes("Q \xB7 ")?"Four projected queries, one per row. Select K or V to inspect the vectors read by attention.":n.label.includes("Residual")?n.readout.split(" \xB7 ")[0]+" addition.":n.label.endsWith("Attention")||n.section==="Cross-attention"?"The output projection combines the four heads. This is the update before residual addition.":n.section==="Feed-forward"?"Sixteen channels after the down projection, before residual addition.":n.label==="Logits"?"Dot products with the rows of the output matrix, in vocabulary order.":n.label==="Sampling"?"Softmax of the logits divided by temperature, in vocabulary order. Sampling draws from this distribution.":n.label.endsWith("norm")||n.label.endsWith("Norm")?t.norm+" output.":n.label.endsWith("Embedding")?t.checkpoint==="Initial"?"Each distinct spelling has an initial embedding. Known words ignore case.":"The decoder learned 20 word embeddings. Unseen tokens use the initial vector for that spelling.":"Normalized encoder output for cross-attention."}function Eu(n,t,e,i,s=()=>{}){n("Live tensor",_6,!0);let r=zn("packetLane"),o=0,a;zn("priorStep").onclick=()=>t(-1),zn("nextStep").onclick=()=>t(1),zn("resumeSignal").onclick=e;function l({step:c},h,f){if(c===a)return;let d=h.indexOf(c);a=c,zn("stepName").textContent=d+1+" / "+h.length+" \xB7 "+c.label,zn("priorStep").disabled=d===0,zn("nextStep").disabled=d===h.length-1;let u=Math.max(c.focus,c.skip);i=i>=u&&i<c.tokens.length?i:c.tokens.length-1,r.replaceChildren();for(let T=u;T<c.tokens.length;T++)r.add(new Option(T+1+" \xB7 "+c.tokens[T],T));r.value=i,r.disabled=r.length<2;let g=!!c.values.length,x=zn("flowCells");x.classList.toggle("vocabulary",!g);let m=c.source?f.encoder:f,p=c.label.includes("Q \xB7 "),v="Q",b=zn("roles");b.hidden=zn("dotTerms").hidden=!p,zn("dotTerms").open=!1,b.replaceChildren();let M=(g?" Mint is nonnegative. Pink is negative.":"")+(c.skip&&c.values.length>1?" "+c.skip+" cached tokens skipped.":"");if(p)for(let T of["Q","K","V",...m.cfg.attention==="MLA"?["Latent"]:[]]){let S=document.createElement("button");S.textContent=T,S.title={Q:"Queries",K:"Keys",V:"Values",Latent:"Compressed latent channels"}[T],S.onclick=()=>{v=T,E()},b.append(S)}function E(){for(let _ of b.children)_.setAttribute("aria-pressed",String(v===_.textContent));let T=p&&m.layers[c.layer].cache[i],S=v==="Q"?M6(c,f.cfg):v==="Latent"?"These four stored channels reconstruct all keys and values for this token.":{K:"Keys",V:"Values"}[v]+" as read by attention. "+(T.latent?"Each row is one reconstructed head.":"One row for each stored KV group.");zn("stepDescription").textContent=S+M+(p?" Expand the products and select a bar for full precision.":"");let w=v==="Latent"?T.latent:v!=="Q"?T[v].flat():g?c.values[i-c.focus]:c.label==="Logits"?f.logits:f.probabilities;o>=w.length&&(o=0),x.replaceChildren();let y=_=>{o=_;for(let[C,P]of Array.from(x.children).entries())P.setAttribute("aria-pressed",String(C===_));zn("datum").textContent=(g?"C"+(_+1):f.vocab[_])+" = "+w[_];let A=p?Rp(c,f,i,v,_):null,R=A===null?_:4*A+_%4;l.highlight=()=>s(c,i,R),l.highlight()};for(let[_,A]of w.entries()){let R=document.createElement("button"),C=g?"C"+(_+1):f.vocab[_];R.title=C+" = "+A,R.setAttribute("aria-label",R.title),R.dataset.value=A,R.textContent=g?A.toFixed(3):C+" "+A.toFixed(3),R.style.setProperty("--fill",A<0?"255 64 138":"31 255 209"),R.style.setProperty("--energy",.05+.26*Math.abs(Math.tanh(A))),R.onclick=()=>y(_),x.append(R)}y(o)}r.onchange=()=>{i=+r.value,E()},E()}return l}var va={self:2.69,cross:3.15,mlp:6.22};function Pp(n,t=n.tokens.length-1){let e=n.input[t],i=[];for(let[s,r]of n.layers.entries()){let a=function(l,c,h,f,d){let u=0;for(let x=1;x<f.length;x++)Math.abs(f[x])>Math.abs(f[u])&&(u=x);let g=Math.sqrt(f.reduce((x,m)=>x+m*m,0)/f.length);i.push({kind:l,l:s,token:t,name:c,color:h,channel:u,rms:g,at:-9.6+s*7+va[l],before:e[u],update:f[u],after:d[u]}),e=d},o=r.rows[t];a("self","Self","#ffbb67",o.attention,o.selfResidual),o.cross&&a("cross","Cross","#ff7eaf",o.cross.update,o.residual),a("mlp","MLP","#bc8aff",o.down,o.output)}return i}function Au(n,t,e){let i=-12+24*n,s=(i+10.395)*Math.PI/3.5,r=Math.min(1,Math.max(0,(12-Math.abs(i))/1.42)),o=r*r*(3-2*r);return[i,.038+t*.134+.158*o*Math.sin(2*s),e*(2.5+o*(1.58-.47*Math.cos(2*s)))]}var Ip=`
vec3 bypassPoint(float t,float lane,float side) {
 float x=-12.+24.*t, angle=(x+10.395)*1.795195802;
 float envelope=smoothstep(0.,1.42,12.-abs(x));
 return vec3(x,.038+lane*.134+.158*envelope*sin(angle),side*(2.5+envelope*(1.58-.47*cos(angle))));
}`;var Lp=n=>n.map(t=>(100*t).toFixed(1)+"%").join("  "),ll=(n,t)=>n==="LayerNorm"?"\u03BC "+t.mean.toFixed(4)+" \xB7 \u03C3\xB2 "+t.variance.toFixed(4):"RMS "+t.rms.toFixed(4);function _a(n,t=!1){let e=t?n.encoder:n,{tokens:i,embeddings:s,layers:r,cfg:o}=e,a=[],l=(h,f,d,u,g,x=0,m=0)=>{a.push({x:h,label:(t?"Encoder \xB7 ":"")+f,section:d,values:u,readout:g,layer:x,focus:m,source:t,tokens:i,skip:e.reuse})},c=i.join("  \xB7  ");l(-13,"Embedding","Input",s,c),l(-11.24,"Position","Position",e.input,o.position+" \xB7 "+c);for(let[h,{cache:f,rows:d,store:u}]of r.entries()){let g=-9.6+7*h,x=(b,M,...E)=>l(g+b,"Block "+(h+1)+" \xB7 "+M,...E,h),m=d.at(-1),p=o.norm,v=b=>d.map(M=>M[b]);x(0,p,"Normalization",f.map(b=>b.pre.output),ll(p,f.at(-1).pre)),x(.79,t?"Q \xB7 K \xB7 V":"Q \xB7 KV cache",t?"Encoder":"KV cache",f.map(b=>b.Q.flat()),t?"4 queries \xB7 "+e.groups+" KV groups":o.precision+" \xB7 "+u.bytes+" B \xB7 "+e.reuse+" reused tokens"),x(1.26,"Weighted values","Attention",d.map(b=>b.heads.flatMap(M=>M.value)),"Head 1 \xB7 "+Lp(m.heads[0].weights)),a.at(-1).transfer=t?"encoder":"self",x(1.72,"Attention","Attention",v("attention"),"Output projection \xB7 C1 "+m.attention[0].toFixed(4)),x(va.self,"Residual","Residual",v("selfResidual"),"After attention \xB7 C1 "+m.selfResidual[0].toFixed(4)),m.cross&&(x(2.805,p,"Normalization",d.map(b=>b.cross.pre.output),ll(p,m.cross.pre)),x(2.92,"Cross-attention","Cross-attention",d.map(b=>b.cross.update),"Source \xB7 "+Lp(m.cross.heads[0].weights)),a.at(-1).transfer="cross",x(va.cross,"Residual","Residual",v("residual"),"After cross-attention \xB7 C1 "+m.residual[0].toFixed(4))),x(3.42,p,"Normalization",d.map(b=>b.post.output),ll(p,m.post)),x(4.88,"Feed-forward","Feed-forward",v("down"),o.mlp+" \xB7 16 \u2192 32 \u2192 16"+(m.routing.length>1?" \xB7 Expert "+(m.expert+1):"")),x(va.mlp,"Residual","Residual",v("output"),"After MLP \xB7 C1 "+m.output[0].toFixed(4))}if(t)l(11.3,"Source memory","Encoder",e.context,i.length+" normalized source vectors",2);else{let h=e.ranking.slice(0,3).map(d=>d.token+" "+(100*d.p).toFixed(2)+"%").join(" \xB7 "),f=i.length-1;l(11.93,"Final norm","Output",[e.final.output],o.norm+" \xB7 "+ll(o.norm,e.final),2,f),l(13.46,"Logits","Output",[],h,2,f),l(14.87,"Sampling","Output",[],h,2,f)}return a}function S6(n,t){let e=n.length*Math.max(0,Math.min(1,t)),i=Math.min(n.length-1,Math.floor(e)),s=n[i],r=n[i+1]||s;return{step:s,x:s.x+(e-i)*(r.x-s.x),phase:e-i}}function Dp(n,t){let e=t>8e3,i=n.encoder&&!n.reuse?e?t*30/27:3200:0,s=e?.17:0,r=e?4/30:0,o=e?18/30:1,a=_a(n),l=i?_a(n,!0):[],c=[...l,...a];function h(d){let u=d<i,g=u?(d/i-r)/o:((d-i)/t-s)/(1-s);return{...S6(u?l:a,g),elapsed:d,done:d>=i+t}}function f(d){let u=Math.min(c.length-1,Math.max(0,d))+.33;return u<l.length?(r+u/l.length*o)*i:i+t*(s+(1-s)*(u-l.length)/a.length)}return{steps:c,trace:h,seek:f,prefill:i,duration:t}}function Ma(n,t){let e=n/t,i=e<.9,s=i?Math.max(1,.51/e,.52+364/t):Math.max(.84,1.46/e,.56+295/t);return{target:[-1.6,.02,0],offset:(i?[-39.5,24.14,3.06]:[-16.35,14.1,30.29]).map(r=>s*r)}}var Qn=["Architecture","Embedding","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Training","Quantization"];function Up(n,t){return n==="architectures"?0:n==="cache"?5:t.family==="positional"?2:n==="attention"?4:["fp8","gptq","awq"].includes(t.slug)?10:{"embeddings-tokenization":1,normalization:3,"residual-depth":6,activations:7,"ffn-moe":7,inference:8,training:9}[t.family]}var w6=[[-12.68,-2.5,4.13,6],[-12.68,-1.45,4.13,5],[-11.42,3.43,-4.04,7],[-9.57,3.26,3.95,4,3],[-8,3.74,-4.04,6,3],[-8,-3.68,4.42,8,3],[-6.18,-1.04,3.95,3,3],[-4.6,3.86,-4.04,6,3],[14,-1.49,4.07,5],[2.65,-3.68,4.42,5],[10.5,-3.82,4,3]],T6={attention:"attention",techniques:"techniques",cache:"kv-cache",architectures:"architectures"};function E6(n){let t=Qn.map(()=>0),e=[...t];for(let[i,s]of Object.entries(n))for(let r of s)e[Up(i,r)]++;return Object.entries(n).flatMap(([i,s])=>s.map(r=>{let o=Up(i,r),a=i+"-"+(r.slug||r.id),[l,c,h,f,d=1]=w6[o],u=t[o]++,g=Math.ceil(e[o]/d),x=Math.floor(u/g),m=u%g,p=h<0?-1:1,v=Math.min(g,e[o]-g*x),b=Math.ceil(v/f),M=[l+7*x+p*(m%f-(f-1)/2)*.38,c+.36*(b-1-Math.floor(m/f)),h];return{id:a,stage:o,bank:x,point:M,index:u,total:e[o],banks:d,side:p,rack:{center:[l+7*x,c+.18*(b-1),h],cols:f,rows:b},raw:r,search:(Qn[o]+" "+i+" "+Object.values(r).join(" ")).toLowerCase()}}))}async function Np(){let n=E6(Object.fromEntries(await Promise.all(Object.entries(T6).map(async([t,e])=>{let i=await fetch("./data/"+e+".json");if(!i.ok)throw Error(e);return[t,await i.json()]}))));if(n.length!==256||new Set(n.map(t=>t.id)).size!==256)throw Error("Incomplete atlas");return n}var no=n=>document.querySelector(n),vn=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),ba=n=>String(n).normalize("NFKD").toLowerCase().replace(/\p{M}+/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim(),Ru=n=>n.raw.slug||n.raw.id,Cu=n=>({architectures:"Architecture",attention:"Attention",techniques:"Technique",cache:"KV cache"})[n.id.split("-")[0]],Fp={formula:"Formula",composition:"Component ratio",complexity:"Time and memory",stateNote:"KV state",shrinks:"What shrinks",claim:"Reported result",claimX:"Reported multiplier",phase:"Phase",training:"Training requirements",tradeoff:"Tradeoff",risk:"Risks",adopters:"Adopters",usedIn:"Used in",impl:"Implementations",kernelNote:"Kernel notes",role:"Role",exactness:"Exactness",maturity:"Maturity",pattern:"Attention pattern",status:"Status",aliases:"Also known as",tags:"Explore tags",verification:"Source verification",verified:"Verified in the catalog",prominence:"Prominence",inPost:"Included in the original post"},hl=["#66e6db","#9daeff","#ffbd80","#f599be"];function A6(n){return'<div class="shares" aria-hidden="true">'+n.map((e,i)=>'<i style="flex:'+e.share+";background:"+hl[i%hl.length]+'"></i>').join("")+"</div>"+n.map((e,i)=>'<div class="portion" style="--c:'+hl[i%hl.length]+'"><span>'+vn(e.label)+"</span><b>"+e.share+"</b></div>").join("")}function C6(n,t){return n==="composition"?A6(t):n==="formula"?'<code class="formula" role="math">'+vn(t)+"</code>":n==="tags"||n==="aliases"?t.map(e=>'<button type="button" data-tag="'+vn(e)+'">'+vn(e)+"</button>").join(""):n==="claimX"?vn(t)+"\xD7":typeof t=="boolean"?t?"Yes":"No":vn(t)}function R6(n,t,e){if(!t)return 0;let{name:i,slug:s,terms:r,aliases:o,compact:a}=n;return s===t||i===t?500:o.includes(t)?450:a===t.replaceAll(" ","")?410:e.every(l=>r.includes(l))?(i.startsWith(t)?180:i.includes(t)?110:0)+(s.startsWith(t)?90:s.includes(t)?60:0)+(e.every(l=>i.includes(l))?35:0):-1}function P6(n,t){let e=n.raw,i=t.raw;return Ru(n)===Ru(t)?1e3:e.sourceUrl===i.sourceUrl?900:(e.tags||[]).filter(r=>i.tags?.includes(r)).length*16+(e.family===i.family?12:0)+(n.stage===t.stage?4:0)+(e.pattern&&e.pattern===i.pattern?5:0)}function Pu(n){return"#flight/"+n.stage+(n.banks>1?"/"+(n.bank+1):"")}function kp(n,t,{panel:e,close:i,highlight:s}){let r=Qn.map((f,d)=>n.filter(u=>u.stage===d)),o=n.map(f=>{let d=f.raw,u=ba(d.name);return{entry:f,name:u,compact:u.replaceAll(" ",""),slug:ba(Ru(f)),aliases:(d.aliases||[]).map(ba),terms:ba(f.search+" "+JSON.stringify(d.composition||[]))}}),a=new Map(n.map(f=>[f.id,f]));function l(f){let d=Qn[f.stage]+(Cu(f)===Qn[f.stage]?"":" / "+Cu(f));return'<a class="result" style="--c:'+t[f.stage][2]+'" href="#node/'+f.id+'">'+vn(f.raw.name)+"<small>"+vn(d)+" \xB7 "+vn(f.raw.family)+" \xB7 "+f.raw.year+"</small></a>"}function c(f=-1,d=""){i(),e("Search atlas",'<input type="search" id="query" placeholder="Name, formula, family\u2026" aria-label="Search entries" autocomplete="off" aria-controls="matches"><select id="district" aria-label="District"><option value="-1">All districts</option>'+Qn.map((p,v)=>'<option value="'+v+'">'+p+" \xB7 "+r[v].length+"</option>").join("")+'</select><p id="total" aria-live="polite"></p><div id="matches"></div>');let u=no("#query"),g=no("#district"),x=no("#matches");u.value=d,g.value=f;function m(){s(null);let p=ba(u.value),v=p.split(" "),b=o.filter(({entry:M})=>g.value==="-1"||M.stage===+g.value).map(M=>({e:M.entry,score:R6(M,p,v)})).filter(M=>M.score>=0).sort((M,E)=>E.score-M.score);x.innerHTML=b.map(({e:M})=>l(M)).join("")||'<p>No stations match these terms.</p><button id="resetFilter">Clear filters</button>',b.length||(no("#resetFilter").onclick=()=>c()),no("#total").textContent=b.length+" of "+n.length+" entries"}u.oninput=g.onchange=m,m(),u.focus(),d&&u.select(),u.onkeydown=p=>{p.key==="Enter"&&x.querySelector("a")?.click(),p.key==="ArrowDown"&&(p.preventDefault(),x.querySelector("a")?.focus())},x.onkeydown=p=>{if(!["ArrowDown","ArrowUp"].includes(p.key))return;p.preventDefault(),p.stopPropagation();let v=p.key==="ArrowDown"?p.target.nextElementSibling:p.target.previousElementSibling;v?v.focus():p.key==="ArrowUp"&&u.focus()},x.onfocusin=x.onpointerover=p=>{let v=p.target.closest("a");v&&s(a.get(v.hash.slice(6)))},x.onfocusout=x.onpointerleave=()=>s(null)}function h(f){let{raw:d,stage:u,bank:g,banks:x}=f,m=r[u],p=t[u][2],v=Qn[u]+(x>1?" / Block "+(g+1):""),b=y=>"#node/"+m[(f.index+y+m.length)%m.length].id,M=Cu(f),E=(M===Qn[u]?"":M+" \xB7 ")+d.family+" \xB7 "+d.year,T='<div class="neighbors"><a href="'+b(-1)+'" aria-label="Previous station">\u2190</a><span>'+(f.index+1)+" / "+m.length+'</span><a href="'+b(1)+'" aria-label="Next station">\u2192</a><button id="nearby">Browse '+Qn[u]+"</button></div>",S=Object.keys(Fp).filter(y=>d[y]!=null&&String(d[y])!=="").map(y=>"<dt>"+Fp[y]+'</dt><dd data-field="'+y+'">'+C6(y,d[y])+"</dd>").join(""),w=n.filter(y=>y!==f).map(y=>({other:y,score:P6(f,y)})).filter(y=>y.score>0).sort((y,_)=>_.score-y.score).slice(0,3);e(v,'<article class="entry" style="--tone:'+p+'">'+T+'<div class="stamp">'+vn(E)+"</div><h2>"+vn(d.name)+'</h2><p class="intro">'+vn(d.mechanism||d.tagline)+'</p><div id="nodeActions"><a class="button" href="'+Pu(f)+'">Fly to '+(u?t[u][0]:"stack")+" \u2197</a></div><dl>"+S+'</dl><a class="source" target="_blank" rel="noopener" href="'+vn(d.sourceUrl)+'">'+vn(d.sourceLabel)+' \u2197</a><h3>Related stations</h3><div id="related">'+w.map(({other:y})=>l(y)).join("")+'</div><details id="source-record"><summary>Original record</summary><pre>'+vn(JSON.stringify(d))+"</pre></details></article>"),no("#nearby").onclick=()=>c(u);for(let y of document.querySelectorAll("[data-tag]"))y.onclick=()=>c(-1,y.dataset.tag)}return{open:h,search:c}}function Op(n,t,e){let{point:i,side:s,rack:r}=n,o=t<=760,a=o?10:t>=1210?190:18,l=o?t-10:t*.98-420,c=o?64:96,h=o?e*.42:e-(e<490?110:149),f=e/(2*Math.tan(21*Math.PI/180)),d=i[2]+s*.19,u=o||l-a<468||h-c<290,g=u?i:r.center,x=Math.min((l-a)/(.38*r.cols+.28),(h-c)/(.36*r.rows+.25)),m=u?Math.max(160,Math.min(278,e*.31)):Math.max(177,Math.min(290,x)),p=f/m,v=-.136+s*(i[0]-g[0])*.075,b=.102+(i[1]-g[1])*.06,[M,E,T,S]=[Math.sin(v),Math.cos(v),Math.sin(b),Math.cos(b)],w=(t-a-l)*.5/m,y=(c+h-e)*.5/m;return{target:[g[0]+s*(E*w-T*M*y),g[1]+S*y,d-s*(M*w+T*E*y)],offset:[s*M*S*p,T*p,s*E*S*p]}}function Bp(n,t){let e=Math.max(...n);return e+Math.log(n.reduce((s,r)=>s+Math.exp(r-e),0))-un(n,t)}function I6(n,t,e=.1,i="SGD"){let s=n.final.output,r=i==="Smooth 0.1"?.1:0,o=n.vocab.map((x,m)=>r/n.vocab.length+(m===t?1-r:0)),a=er(n.logits),l=a.map((x,m)=>x-o[m]),c=l.map(x=>s.map(m=>x*m)),h=Math.sqrt(c.reduce((x,m)=>x+un(m,m),0)),f=i==="Clip 1.0"&&h>1?1/h:1,d=n.unembedding.map((x,m)=>x.map((p,v)=>p-e*f*c[m][v])),u=d.map(x=>un(x,s)),g=er(u);return{target:t,rate:e,method:i,labels:o,current:a,delta:l,gradient:c,magnitude:h,clip:f,weights:d,logits:u,next:g,before:Bp(n.logits,o),after:Bp(u,o)}}function zp(){let n=new Map,t=new WeakMap,e={target:5,method:"SGD",rate:.1};function i(r){t.has(r)||t.set(r,r.unembedding);let{weights:o,steps:a}=n.get(r.cfg.checkpoint)??{weights:null,steps:0};return r.unembedding=o??t.get(r),r.logits=r.unembedding.map(l=>un(l,r.final.output)),Object.assign(r,ya(r,r.cfg.temperature)),r.lesson={...I6(r,e.target,e.rate,e.method),steps:a},r}function s(r,o){return o==="step"?n.set(r.cfg.checkpoint,{weights:r.lesson.weights,steps:r.lesson.steps+1}):o==="reset"?n.delete(r.cfg.checkpoint):e={...e,...o},i(r)}return{attach:i,change:s}}function ul(n,t,e,i=!1){let{lesson:s}=t;n.replaceChildren();let r=(a,l,c,h,f=d=>d)=>{let d=document.createElement("select");d.setAttribute("aria-label",a),d.id=(i?"learn-":"train-")+l,c.forEach((u,g)=>d.add(new Option(f(u),g))),d.selectedIndex=h,d.onchange=()=>e({[l]:l==="target"?d.selectedIndex:c[d.selectedIndex]}),n.append(d)};if(r("Target word","target",t.vocab,s.target,a=>"\u2192 "+a),i){let a=["SGD","Smooth 0.1","Clip 1.0"];r("Update rule","method",a,a.indexOf(s.method));let l=[.01,.05,.1,.2];r("Learning rate","rate",l,l.indexOf(s.rate),c=>"\u03B7 "+c)}let o=(a,l)=>{let c=document.createElement("button");c.type="button",c.id=(i?"learn-":"train-")+a,c.textContent=l,a==="step"&&(c.className="teach"),a==="reset"&&(c.disabled=s.steps===0),c.onclick=()=>e(a),n.append(c)};o("step","Train \xD71"),o("reset","Reset")}function Vp(n,t){let{target:e,labels:i,current:s,next:r,gradient:o,delta:a,method:l,steps:c,before:h,after:f,clip:d,magnitude:u,rate:g,weights:x}=n.lesson,m=v=>v.toFixed(5),p=v=>(100*v).toFixed(3)+"%";return"<dt>Step "+c+" \xB7 target \u201C"+n.vocab[e]+'\u201D</dt><dd id="loss">Loss '+m(h)+" \u2192 "+m(f)+"<br>Probability "+p(s[e])+" \u2192 "+p(r[e])+'</dd><dd id="trainingControls"></dd><dd>This previews one update to the output matrix at temperature 1. Train \xD71 applies it to future predictions in this tab. Reset restores this checkpoint. Reload clears your updates to both checkpoints.</dd><dt>Target logit gradient</dt><dd>p \u2212 y = '+m(s[e])+" \u2212 "+m(i[e])+" = "+m(a[e])+"</dd><dt>Cross-entropy \xB7 \u2212\u03A3 y log p</dt><dd>"+(l==="Smooth 0.1"?"Mix the target with 10% uniform probability. ":"")+"\u2016\u2207W\u2016 = "+m(u)+(l==="Clip 1.0"?" \xB7 clip factor "+m(d):"")+"<br>W\u2032 = W \u2212 "+g+" \xD7 "+m(d)+" \xD7 \u2207W</dd>"+t("Label distribution",i,e)+t("Current softmax",s,e)+t("\u2202L / \u2202logits",a,e)+t("Hidden state",n.final.output)+t("\u2202L / \u2202W \xB7 target row",o[e])+t("Current weights",n.unembedding[e])+t("Weights after step",x[e])+t("Next softmax",r,e)}var dl=n=>new ds(n.map(t=>new k(...t)),!1,"catmullrom",.5),Hp=dl([[-22,10,19],[-22,7,13],[-21,6,8],[-19,4.9,5],[-17.3,3.2,3.1],[-15.3,1.7,1.3],[-13.2,1.06,.3],[-11.42,.6,.17],[-10,.41,.16],[-8.3,.397,.14],[-6.6,.395,.08],[-4.85,.396,.06],[-3.1,.399,.1],[-1.5,.4,.18],[-.82,.39,.67],[-.84,.39,2.2],[-.88,.52,4.46],[-.68,1.42,6.8],[.26,3.08,8.36],[1.42,5,9.03],[3.14,7,8.82],[5.05,8,8.1],[7.32,8,7.9],[9.87,7.6,8.33],[12.6,7.2,9.59],[15.2,6.6,10],[17.5,6.27,9.83],[19,6,9]]),Gp=dl([[-13,0,0],[-13,.05,0],[-13,.15,0],[-13,.3,0],[-12.8,.42,0],[-12,.44,0],[-10.4,.4,.1],[-8,.42,.14],[-6.1,.4,.14],[-4.4,.4,.18],[-3,.41,.18],[-1.7,.41,.21],[.13,.4,.15],[1.6,.4,.12],[2.3,.41,.15],[2.55,.43,.35],[2.36,.6,1],[2.15,.88,1.4],[2.17,1,1.6],[2.6,1.3,1.6],[3.9,1.38,1.38],[6,1.5,.73],[7.7,1.47,.36],[9.65,1.3,.15],[12,1.3,0],[13.6,1.32,0],[13.77,1.24,0],[13.8,1.18,0]]),L6=dl([[-29,23,8],[-26,19,3],[-23,14,-1.5],[-20,10,-4.6],[-18,8.7,-6.12],[-16.27,9.12,-6.41],[-14.4,9.65,-6.35],[-12.77,10.1,-6.11],[-11.36,10.67,-6.27],[-9.9,10.96,-6.82],[-8.46,10.86,-7.65],[-6.98,10.28,-8.34],[-5.76,9.62,-8.98],[-4.45,9.37,-9.66],[-2.87,9.14,-10.17],[-1.11,9.22,-10.01],[.67,9.54,-9.42],[2.56,10.27,-8.65],[4.52,11.25,-7.11],[6.78,12.03,-5.91],[9.28,12.18,-4.63],[11.71,11.52,-3.72],[13.46,11.28,-2.02],[14.1,11.67,.8],[12.2,14.3,5.6],[7.34,17,11.65],[.04,18.4,17.26],[-8.43,17.96,21.35],[-15.61,16.12,23.2],[-20.15,13.19,22.14],...Hp.points.map(n=>n.toArray())]),D6=dl([[-9.6,2.7,-10],[-11.05,2.9,-10.5],[-12.2,3.12,-11],[-13.2,3.71,-11],[-12.7,4.07,-11],[-11.07,4.52,-11],[-9.17,4.91,-11],[-7.98,5.22,-11],[-6.8,5.25,-11],[-5.27,5.24,-11],[-3.66,5.25,-11],[-2.33,5.25,-11],[-1.23,5.26,-11],[-.26,5.26,-11],[1.05,5.26,-11],[2.8,5.28,-11],[4.27,5.29,-11],[5.29,5.31,-11],[6.21,5.36,-11],[7.66,5.82,-11],[9.36,6.87,-11],[10.76,7.29,-11],[11.23,7.37,-11],[10.51,6.73,-10.7],[7.7,5.16,-9.34],[4.35,3.97,-7.1],[.15,3.22,-5.4],[-4.56,2.42,-3.7],[-8.97,1.13,-1.77],[-12.12,.33,-.53],...Gp.points.map(n=>n.toArray())]),U6=n=>n*n*(3-2*n);function Wp(n,t,e,i,s,r,o){let a=Math.min(1,Math.max(0,t/(e+i))),l=U6(Math.min(1,t*6/e)),c=(i?D6:Gp).getPoint(a),h=(i?L6:Hp).getPoint(a);if(i){let f=30*t/i,d=me.smoothstep(f,0,3.65)*(1-me.smoothstep(f,22,26)),u=Math.hypot(.83,.5*(.641+(s-1)*Math.min(.86,5/s))),g=me.clamp(1-2*(o<465?119:177)/o,.3,.7),x=Math.tan(21*Math.PI/180),m=Math.max((u+.61)/(x*r)+1.17,(u+.18)/(x*g)+.64),p=h.distanceTo(c),v=m-p,b=.5*(v+Math.hypot(v,.84));h.sub(c).setLength(p+b*d).add(c)}if(l<1){let f=new fi().setFromVector3(n.eye.clone().sub(n.center)),d=new fi().setFromVector3(h.clone().sub(c)),u=-Math.PI/4,g=2*Math.PI;f.theta+=g*Math.round((u-f.theta)/g),c.lerp(n.center,1-l),h.setFromSphericalCoords(me.lerp(f.radius,d.radius,l),me.lerp(f.phi,d.phi,l),me.lerp(f.theta,d.theta,l)).add(c)}return{to:c,eye:h}}function Xp(n){let t,{camera:e,controls:i}=n;function s(){n.interrupt(),i.enableDamping=!1,i.update(),i.enableDamping=!0,t={eye:e.position.clone(),center:i.target.clone()}}function r(a,l,c,h){if(!t)return;let{to:f,eye:d}=Wp(t,a,l,c,h,e.aspect,innerHeight);i.target.copy(f),e.position.copy(d)}function o(){t=null}return{begin:s,update:r,end:o,active:()=>!!t}}function qp(n,t,e){let i=t===e,s=i?.46:1.5+Math.abs(e-t)*.75;return(r,o=new k)=>{let a=Math.sin(Math.PI*r);return o.set(n+(i?.14*Math.sin(2*Math.PI*r):.08*a),.62+s*a,t+(e-t)*r)}}function Yp(n,t,e){let i=.71+.57*Math.abs(e-t);return(s,r=new k)=>r.set(n+.13*Math.sin(2*Math.PI*s),3.226+i*Math.sin(Math.PI*s),t+(e-t)*s)}function Kp(n,t,e){let i=5.04+.61*e;return(s,r=new k)=>r.set(n+t*(1-s),4.09-3.39*s+i*Math.sin(s**1.7*Math.PI),-7.1+4.4*s)}var fl=7,Sa=13,Zp=1088/2;function jp(n,t,e){let i={self:[[],[],[]],encoder:[[],[],[]],cross:[[],[],[]]},s=new k,r=new Map;function o(l,c,h,f,d,u,g,x){r.has(g)||r.set(g,new mt(g)),i[l][c].push({l:c,head:h,token:f,key:d,weight:u,tint:r.get(g),point:x})}function a(l,c){let{step:h,phase:f}=l,d=h.transfer;if(!d)return 0;let u=d==="self",g=u?e.getComponent(h.layer):0,x=Math.max(1,h.tokens.length-1),m=0;for(let p of i[d][h.layer]){let{l:v,head:b,token:M,key:E,weight:T,tint:S,point:w}=p;if(M<h.skip||T<=0||u&&(!n(p)||t.x===v*4+b+1&&t.z>=0&&t.z!==E))continue;let y=1.2*f-.11*M/x-.03*b,_=Math.sqrt(T);for(let A=0;A<fl;A++){let R=A/(fl-1),C=y-R*.105;if(C<0||C>=1.042)continue;w(Math.min(1,C),s);let P=me.smoothstep(C,0,.036)*(1-me.smoothstep(C,1,1.042)),L=(.11+1.56*_)*P*(1-.9*R)**2,D=(.53+.56*_)*(1-.45*R);c[m++]=s.x,c[m++]=s.y+g,c[m++]=s.z,c[m++]=-8,c[m++]=D,c[m++]=C,c[m++]=T,c[m++]=S.r*L,c[m++]=S.g*L,c[m++]=S.b*L,c[m++]=b,c[m++]=M,c[m++]=E}}if(m>c.length)throw new Error("Attention pulse capacity exceeded");return m/Sa}return{register:o,write:a}}function Jp(n,t){let e=[],i=[],s=[],r=[],o=new oe,a=new k,l=new mt,c=n.geometry.attributes,h=[];for(let x=0;x<c.position.count;x+=3)h.push(new k().fromBufferAttribute(c.normal,x));let f=h[0].dot(a.fromBufferAttribute(c.position,0));for(let x=0;x<t;x++){n.getMatrixAt(x,o),n.getColorAt(x,l);let m=new Le;for(let p=0;p<c.position.count;p++)a.fromBufferAttribute(c.position,p).applyMatrix4(o),e.push(a.x,a.y,a.z),m.expandByPoint(a),s.push(...h[Math.floor(p/3)].toArray()),i.push(l.r,l.g,l.b);r.push({bounds:m,center:new k().setFromMatrixPosition(o)})}function d(x,m,p){let v=x.length/3;x.push(...e),m.push(...i);let b=new Float32Array(x.length);b.set(s,3*v);for(let M=0;M<e.length/3;M++)p.push(v+M);return{normalData:b,clip:(M,E,T,S)=>g(M,E,T,S,v)}}let u=new k;function g(x,m,p,v,b){for(let{center:M,bounds:E}of r){if(x.intersectsBox(E)){u.subVectors(m,M);for(let T=0;T<h.length;T++){if(u.dot(h[T])<f-.085)continue;let S=b+3*T;p[v++]=S,p[v++]=S+1,p[v++]=S+2}}b+=c.position.count}return v}return{append:d}}var Iu="#101d36",Lu="#3a5478";function $p(n,{box:t,led:e,path:i,seed:s,zone:r}){let o=["#1da8ed","#3fe7ff","#a8ffef","#20ecc4"],a=Pp(n).map(h=>({...h,section:"Residual",key:h.channel,head:0,caption:h.name+" add \xB7 C"+(h.channel+1)+" \xB7 \u0394 "+h.update.toFixed(4)})),c={segments:Array.from({length:169},(h,f)=>{let d=-12+24*f/168,u=a.find(g=>g.at>=d)??a.at(-1);return{...u,caption:"Skip to "+u.name+" \xB7 C"+(u.channel+1)}})};for(let h of[-1,1]){for(let[f,d]of o.entries()){i(g=>new k(...Au(g,f,h)),168,f===2?.051:.034,new mt(d).multiplyScalar(f===2?.85:.73),null,c);for(let g=0;g<6;g++){let x=(g+.05*f+.3*h)/6;for(let m=0;m<=7;m++)s(x,f,h,4,m/7,.126,d)}}for(let{l:f,token:d,kind:u,at:g,channel:x,caption:m,rms:p,color:v}of a){let M=Au((g+12)/24,1.5,h)[2],E=M+h*.2,T=n.encoder&&u!=="mlp"?.344:.448,S=h*3.32,w=u==="cross"?1:-1,y=.237+w*.554;t(g-.56,y,h*2.98,.25,.174,.865,Iu),t(g-.56,y,S,.287,.226,.217,Lu),e(g-.56,y,S+h*.115,.162,.059,.024,v),i(_=>{let A=_*_*(3-2*_);return new k(g-.56*(1-A),y-w*.18*_*_*_,S+(M-S)*(2*_-_*_))},12,.064,v,null,{section:"Residual",l:f,token:d,caption:m,head:0,key:x}),s(g,h,M,-6,w,.86,v),t(g,.237,M,T,.798,.358,Iu);for(let _ of[-1,1])t(g,.237+_*.351,M,T+.052,.118,.457,Lu),e(g,.237+_*.351,E+h*.033,T*.81,.036,.018,v);t(g,.237,E,T-.01,.47,.052,Lu),t(g,.237,E+h*.036,T-.05,.398,.035,Iu);for(let[_,A]of[[.235,.05],[.05,.264]])e(g,.237,E+h*.062,_,A,.011,v);s(g,.237,E+h*.076,-5,p,0,v),r("Residual",f,g,.237,E,T+.04,.8,.39,0,d,m,-1,x)}}}function Qp(){return new pe({vertexShader:`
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
 }`})}function t1(n,t,e,i,s,r){let o=Math.min(1.65,e)*(i==="Performance"?.8:1),a=Math.max(1,n*t),l=i==="Cinematic"?8294400:i==="Performance"?11e5:s?161e4:27e5,c=Math.floor(r/1.55)/Math.max(1,n,t);return Math.min(o,Math.sqrt(l/a),c)}function e1(){let n=0,t=0,e=0,i=1,s=1;function r(){n=t=0}function o(l){return r(),e=0,s=i=l,s}function a(l,c,h){return!c||l<3||l>100?(e>=105&&(s=Math.min(i,s+(h?.045:.095)),e=0),r(),s):(n++,l>22?(t+=l>40?2:1,e=Math.max(0,e-20)):e++,n>=21&&(t>=4&&(s=Math.max(h?.435:.57,s*(t>=9?.82:.9)),e=0),r()),s)}return{observe:a,reset:o}}function n1(){let n=new pe({vertexShader:`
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
  }`}),t,e,i,s,r;function o(){t=[],e=[],i=[],s=[],r=[]}function a(c,h,f=0,d=0,u=1){let g=new mt(h).toArray(),x=[[-.191,-.134],[-.191,.134],[-.132,.193],[.132,.193],[.191,.134],[.191,-.134],[.132,-.193],[-.132,-.193]];function m(p,v){let b=2.92+p,M=3.45+p,E=.627+p*(2-Math.SQRT2);return[[b,M-E],[b-E,M],[-b+E,M],[-b,M-E],[-b,-M+E],[-b+E,-M],[b-E,-M],[b,-M+E]][v%8]}for(let p=0;p<8;p++){let[v,b]=m(0,p),[M,E]=m(0,p+1),T=Math.hypot(M-v,E-b),S=(E-b)/T,w=-(M-v)/T;for(let y=0;y<x.length;y++){let _=x[y],A=x[(y+1)%x.length],R=A[0]-_[0],C=A[1]-_[1],P=Math.hypot(R,C),L=y%2?3:y===2?1:y===6?2:0,D=t.length/3;for(let[F,[N,z]]of[[0,_],[1,_],[1,A],[0,A]]){let[V,X]=m(z,p+F);t.push(c+N*u,f+V*u,d+X*u),e.push(-C/P,S*R/P,w*R/P),i.push(...g),s.push(T*u*F,(L===0?z:N)*u,T*u,L)}r.push(D,D+1,D+2,D,D+2,D+3)}}}function l(){let c=new de;c.setIndex(r);for(let[h,f]of[["position",t],["normal",e],["paint",i],["engraving",s]])c.setAttribute(h,new ne(f,h==="engraving"?4:3));return new fe(c,n)}return{begin:o,add:a,finish:l}}function i1(n,t,e){for(let{rack:i,stage:s,color:r}of n){let{center:[o,a,l],rows:c,cols:h}=i,f=.38*h,d=.36*c,u=Math.sign(l),g=a-d/2,x=a+d/2,m="#102036",p="#293f61",v=new mt(r).multiplyScalar(.45);for(let M=0;M<=c;M++)t(o,g+M*.36,l,f,.032,.284,m);for(let M of[-1,1]){let E=o+M*(f*.5+.027);t(E,a,l,.058,d+.11,.225,p),e(E,a,l-u*.123,.018,d,.025,v),e(E,a,l+u*.123,.018,d,.025,v)}if(t(o,g-.075,l,f+.16,.115,.29,p),t(o,x+.05,l,f+.12,.062,.26,m),e(o,x+.085,l,f*.67,.016,.083,v),s===4||s===7||s===2)for(let M of[-1,1]){let E=o+M*f*.34;t(E,(g-3.1)*.5,l,.118,g+3.1,.14,m),e(E,(g-3.1)*.5,l+.079,.034,g+3.1,.018,v),t(E,-3.07,l+.22,.205,.263,.69,p)}else if(s===3||s===6){let M=s===3?2.23:-1.74;t(o,(g+M)/2,l,.21,g-M,.22,m),t(o,M,l-.234,.24,.261,.646,p)}else if(s===1)for(let M of[-1,1])t(o+.29*M,g-.137,l,.08,.164,.09,p);else g>-2.92?(t(o,(g-3.02)/2,l,.24,g+3.02,.17,p),t(o,-3.05,l-.26,.46,.19,.67,m)):t(o,x+.09,l-.28,f*.8,.18,.87,p)}}function s1(){return new pe({vertexColors:!0,vertexShader:`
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
    }`})}function r1(){return new pe({vertexShader:`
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
  }`})}function o1(){return new pe({transparent:!0,depthWrite:!1,blending:En,vertexShader:`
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
  `})}function a1(n){let t=new pe({uniforms:{twin:{value:0},horizon:{value:n.background}},vertexShader:"varying vec3 pos; void main(){vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`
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
 }`}),e=new fe(new Jn(154,154),t);e.rotation.x=-Math.PI*.5,e.position.y=-4.43,e.renderOrder=4,n.add(e);function i(s){t.uniforms.twin.value=+!!s.encoder}return i.plane=e,i}var c1=(...n)=>new k(...n),l1=6,pl=168,h1={"scaled-dot-product-mha":"Scaled dot|product",mla:"MLA",yoco:"YOCO",csa:"CSA",dsa:"DSA",hca:"HCA",nca:"NCA","infini-attention":"Infini|Attention","hyper-connections":"Hyper|Connections","looped-recurrent-depth":"Recurrent|Depth","mixture-of-depths":"Mixture of|Depths","early-exit":"Early exit","pre-post-ln":"Pre-LN|Post-LN","yarn-ntk":"NTK / YaRN","shaw-relative":"Shaw|Relative","radix-attention":"Radix|Attention","striped-attention":"Striped|ZigZag","nemotron-hybrid":"Nemotron|Hybrid","qwen3-next-stack":"Qwen3-Next|Qwen3.5","stochastic-depth":"Stochastic|depth","peri-ln":"Peri-LN",ul2:"UL2",griffin:"Griffin|Hawk","mamba2-ssd":"Mamba-2|SSD",hgrn2:"HGRN|HGRN2","sparsemax-entmax":"Sparsemax|\u03B1-Entmax","contention-aware-on-device-llm-inference-with-quality-predicted-kv-cache-compres":"On-device|contention","sliding-window":"Sliding|window","multiplicative-attention":"Luong","additive-attention":"Bahdanau","cross-attention":"Cross|attention","learned-absolute-position":"Learned|positions","decoder-only":"Decoder|only","encoder-decoder":"Encoder|Decoder","encoder-only":"Encoder|only","sinusoidal-position":"Sinusoidal","cross-attention-adapter":"Cross-attn|adapter",residual:"Residual","grad-clipping":"Gradient|clipping",sinusoidal:"Sinusoidal",layernorm:"LayerNorm",rmsnorm:"RMSNorm",rope:"RoPE","switch-moe":"Switch|MoE"};function N6(n){let t=n.slug||n.id;if(n.family==="positional"&&["alibi","rope","fire","nope","longrope","sinusoidal","sinusoidal-position"].includes(t))return[{alibi:"ALiBi",rope:"RoPE",fire:"FIRE",nope:"NoPE",longrope:"LongRoPE"}[t]||"Sinusoidal",n.slug?"Technique":"Attention"];if(h1[t])return h1[t].split("|");let e=n.name.split(/ (?=—|–|\()/)[0].trim();if(e.length<=13)return[e];if(!e.includes(" ")&&e.length<=23){let a=e.search(/[a-z0-9][A-Z]/)+1;if(a>=4&&Math.max(a,e.length-a)<=13)return[e.slice(0,a),e.slice(a)]}let i=e.split(/\s+/),s=1/0,r;for(let a=1;a<i.length;a++){let l=i.slice(0,a).join(" "),c=i.slice(a).join(" ");Math.max(l.length,c.length)<s&&(r=[l,c],s=Math.max(l.length,c.length))}if(s<=13)return r;let o=t.replaceAll("-"," ");return o.length<12?[o]:s<=19?r:[e.slice(0,11)+"\u2026"]}function F6(n,t,e,i,s){let r=t%l1*pl,o=Math.floor(t/l1)*pl;n.save(),n.translate(r,o);let a=n.createLinearGradient(9,0,91,160);a.addColorStop(0,"#223953"),a.addColorStop(.52,"#0c192b"),a.addColorStop(1,"#0b1424"),n.fillStyle=a,n.fillRect(0,0,pl,pl),n.lineWidth=2,n.strokeStyle="#466180",n.beginPath(),n.roundRect(6,6,156,156,10),n.stroke(),n.fillStyle=i,n.beginPath(),n.roundRect(12,14,5,29,2),n.fill(),n.font="600 20px monospace",n.textAlign="left",n.textBaseline="middle",n.fillText(String(s).padStart(2,"0"),24,29),n.fillStyle="#9fb7d3",n.font="500 17px monospace",n.textAlign="right",n.fillText(String(e.raw.year),149,29),n.fillStyle="#0a1525",n.beginPath(),n.roundRect(11,52,146,104,7),n.fill(),n.textAlign="center",n.fillStyle="#bfd1ea";let l=N6(e.raw),c=Math.max(...l.map(f=>f.length)),h=Math.min(30,Math.max(16,241/c));n.font="600 "+h+"px Arial,sans-serif",l.forEach((f,d)=>n.fillText(f,84,104+(d-(l.length-1)/2)*31,134)),n.restore()}function u1(n,t,e,i){let s,r,o,a,l,c=!1,h,f,d,u=1,g=new Map,x=new Map;for(let[y,_]of n.entries()){let A=_.stage+"/"+_.bank;g.has(A)||g.set(A,[]);let R={entry:_,index:y,slot:g.get(A).length,number:_.index+1,key:A};g.get(A).push(R),x.set(_,R)}function m(){let y=document.createElement("canvas");y.width=y.height=1024,a=y.getContext("2d"),l=new Gs(y),l.anisotropy=4,l.colorSpace=sn,s=new hs(new on,new qs({color:16777215,specular:5137015,shininess:31,transparent:!0}),140),s.renderOrder=1,s.frustumCulled=!1,e.add(s),o=new pe({uniforms:{map:{value:l},tone:{value:new mt},chosen:{value:-1},hover:{value:-1},weight:{value:1}},transparent:!0,depthWrite:!0,vertexShader:`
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
   }`})}function p({rack:{center:y,rows:_,cols:A}},R){let C=.38*A,P=.36*_;s.count=0;function L(z,V,X,Z,at,gt,ct){let J=s.count++;s.setMatrixAt(J,new oe().makeScale(Z,at,gt).setPosition(y[0]+z*u,y[1]+V,y[2]+X*u)),s.setColorAt(J,new mt(ct))}let D="#253853",F="#0c1a2e",N="#546d87";L(0,0,.07,C+.086,P+.086,.21,F);for(let z of[-1,1]){L(.5*z*(C+.052),0,.09,.047,P+.091,.19,D),L(.5*z*(C+.066),0,.191,.011,P+.009,.009,R),L(0,.5*z*(P+.056),.07,C+.045,.038,.22,D);for(let V of[-1,1])L(V*(.5*C-.061),z*(.5*P+.027),.11,.146,.063,.162,N),L(V*(.5*C-.061),z*(.5*P+.027),.198,.09,.021,.01,F),L(V*(.5*C-.061),z*(.5*P+.027),.206,.044,.01,.01,R);for(let V=0;V<_;V++){let X=(V-(_-1)*.5)*.36;L(z*(C*.5+.045),X,.16,.062,.224,.098,D);for(let Z=-2;Z<=2;Z++)L(z*(C*.5+.046),X+Z*.038,.21,.049,.017,.006,F)}for(let V=0;V<A;V++)L(.38*(V-(A-1)*.5),z*(P*.5+.031),.19,.088,.012,.014,V%2===0?R:N)}s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0}let v=null,b=0;function M(y){r||m(),h=y;let _=g.get(x.get(y).key);if(_!==d){d=_,r&&(e.remove(r),r.geometry.dispose());let A=t[y.stage][2];o.uniforms.tone.value.set(A),a.fillStyle="#0b1727",a.fillRect(0,0,1024,1024),u=y.point[2]<0?-1:1,p(y,A);let R=[],C=[],P=[],L=[];for(let F of d){let{entry:N,slot:z,number:V}=F;F6(a,z,N,A,V);let[X,Z,at]=N.point;for(let[gt,ct]of[[0,0],[1,0],[1,1],[0,1]])R.push(X+u*(gt-.5)*.366,Z+(ct-.5)*.348,at+u*.19),C.push(z),P.push(gt,ct);for(let gt of[0,1,2,0,2,3])L.push(z*4+gt)}let D=new de;D.setAttribute("position",new ne(R,3)),D.setAttribute("uv",new ne(P,2)),D.setAttribute("slot",new ne(C,1)),D.setIndex(L),l.needsUpdate=!0,r=new fe(D,o),r.renderOrder=2,e.add(r)}o.uniforms.chosen.value=x.get(y).slot,E(f),i.refresh()}function E(y){if(f=y,!d)return;let _=x.get(y),A=_&&d[_.slot]===_?_.slot:-1;o.uniforms.hover.value!==A&&(o.uniforms.hover.value=A,i.refresh())}function T(y,_=!1){let A=_||matchMedia("(prefers-reduced-motion: reduce)").matches;if(!y&&b===0&&!v)return;let R=y&&d===g.get(x.get(y).key);if(y&&(A||R||!c)){if(M(y),v=null,A||R&&b===1){b=1;return}v={from:0,to:1,start:performance.now()}}else r&&(v={from:b,to:0,start:performance.now(),next:y,duration:A?1:230})}function S(y,_){if(!r)return;if(v){let P=me.smoothstep(_-v.start,0,v.duration||310);if(b=me.lerp(v.from,v.to,P),P>=1){let L=v.next;v=null,L&&(M(L),v={from:0,to:1,start:_})}i.refresh()}let A=y.position.distanceTo(c1(...h.point))/Math.max(1,innerHeight/1480),R=(y.position.z-h.point[2])*u,C=b*(1-me.smoothstep(A,8.5,11.6))*me.smoothstep(R,.18,1);return o.uniforms.weight.value=C,c=C>.2,r.visible=s.visible=C>.001,s.material.opacity=C,i.reading(h.point[2],C),c&&f&&x.get(f).key===x.get(h).key}function w(y){if(!c||Math.abs(y.direction.z)<1e-5)return;let _=(h.point[2]+.19*u-y.origin.z)/y.direction.z;if(_<0)return;let A=y.at(_,c1());for(let R of d){let[C,P]=R.entry.point;if(Math.abs(A.x-C)<.191&&Math.abs(A.y-P)<.181)return{entry:R.index}}}return{pick:w,tick:S,show:T,mark:E,delay(y){v&&(v.start+=y)}}}var wa=(...n)=>new k(...n),ti="#233853",ir="#112138",Du="#6283a7",Ta="#ffcb76",sr="#5debe3",k6="#ff84a9",ml=["#54ffe2","#62bdff","#bc8aff","#ff75af"],Uu=(n,t)=>new mt(n).multiplyScalar(t),d1=(n,t=10)=>Array.from(n).length>t?Array.from(n).slice(0,t-1).join("")+"\u2026":n,gl=n=>(100*n).toFixed(1)+"%";function f1(n,t,e,i,s,r,o,a){let{hit:l,box:c,ring:h,dial:f,beam:d,strand:u}=e,g=xi(n,a,t,s,r,o),{h:x,q:m,k:p,queries:v,keys:b,weights:M}=g,E=b.length,T=ml[x],w=innerWidth/innerHeight<.76?2.78:0,y=N=>3.94+w-(1.13+w/3)*N,_=(N,z,V)=>({section:a?"Cross-attention":"Encoder",l:t,token:a?m:n.tokens.length-1,head:z,key:{query:m,key:N},caption:V}),A=-3,R=3.05,C=Math.min(1.12+w/5,(4.55+w)/E),P=N=>2.245+w*.5+C*((E-1)/2-N);for(let N of[-1,1]){let z=N*3.03;c(z,-.26,0,2.39,.42,1.63,ti),c(z,-.48,0,2.06,.12,1.44,ir);for(let V of[-.83,.83])c(z+V,-2.92,.05,.26,4.92+w,.54,ir),c(z+V,-2.92,.33,.083,4.8,.036,N<0?sr:T,!0);c(z,2.36+w*.5,-.726,1.98,4.75+w,.167,ir);for(let V=0;V<7;V++){let X=(V-3)*.222;c(z+X,2.36+w*.5,-.627,.051,4.72+w,.034,ti),V%2===0&&c(z+X,2.36+w*.5,-.603,.018,4.71+w,.021,Uu(N<0?sr:T,.136),!0)}for(let V of[-1,1]){c(z+V,2.38+w*.5,-.4,.16,5.07+w,.52,Du),c(z+V,2.36+w*.5,-.13,.035,5.05+w,.018,N<0?sr:T,!0);for(let X=0;X<9;X++)c(z+V,.03+X*(.597+w/8),-.099,.185,.061,.121,ti)}c(z,4.92+w,-.12,2.2,.44,.98,ir),c(z,5.16+w,-.12,2.26,.038,1.02,N<0?sr:T,!0)}i(a?"MEMORY":"SOURCE",sr,A,4.92+w,.39,1.97,.38),i("Q"+(m+1)+" "+d1(v[m]),T,R,4.92+w,.39,1.97,.38),c(.02,-.228,-.29,4.14,.3,.7,ti);for(let N of[-1,1])d(wa(0,-.27,-.39),wa(1.91*N,.42,-.39),.12,Du,!1);c(0,-.21,.258,3.63,.555,.413,ir),i("Q"+(m+1)+" \xB7 K"+(p+1)+"    "+gl(M[p]),Ta,0,-.21,.47,3.39,.459),c(0,.112,.285,3.44,.041,.153,ti),c(-1.72*(1-M[p]),.119,.291,3.44*M[p],.061,.17,Ta,!0);let L=(N,z=x)=>_(N,z,"H"+(z+1)+" \xB7 Q"+(m+1)+" \u2192 K"+(N+1)+" \xB7 "+b[N]+" \xB7 "+gl(M[N])),D=N=>wa(-1.86,P(N),.41),F=N=>wa(1.913,y(N),.34);for(let N=0;N<E;N++){let z=P(N),V=p===N,X=V?Ta:sr,Z=M[N],at=V?.44:.307;c(A,z,-.035,2.053,C*.882,.63,ti),c(A,z,at-.11,2,C*.82,.225,ir);let gt=E>9?"K"+(N+1)+" "+gl(Z):d1(b[N],12);i(gt,V?Ta:"#dcefff",A,E>9?z:z+C*.14,at+.018,1.908,Math.min(E>9?.353:.389,C*(E>9?.78:.418))),E<=9&&(i(gl(Z),X,A-.5,z-C*.206,at+.018,.86,Math.min(.253,C*.258)),c(A+.445,z-C*.21,at,.868,.054,.034,ti),c(A+.011+Z*.434,z-C*.21,at+.027,Math.max(.012,Z*.868),.059,.037,X,!0)),c(-1.899,z,.26,.29,Math.min(.32,C*.48),.31,ti),c(-1.855,z,.425,.18,Math.min(.16,C*.305),.04,X,!0),l(-3.01,z,2.34,C*.94,L(N),at,.54)}for(let N=0;N<4;N++){let z=xi(n,a,t,m,N),V=N===x,X=y(N),Z=ml[N],at=V?.586:.362;c(R,X,-.06,2.06,1.042,.703,ti),c(R,X,at-.117,2.048,.973,.25,ir),c(4.039,X,at,.039,.958,.045,Z,!0),f(2.475,X,at,.371,.093,ti),h(2.475,X,at+.056,.338,V?.068:.032,Z,!0),h(2.475,X,at+.057,.404,.014,Du,!0),i("H"+(N+1),Z,2.475,X,at+.063,.448,.263),c(1.933,X,.222,.329,.382,.335,ti),c(1.893,X,.402,.19,.237,.09,Z,!0);for(let[gt,ct]of z.value.entries()){let J=3.039+gt*.234,tt=.393*Math.tanh(ct);c(J,X,at+.02,.183,.848,.051,ti),c(J,X+tt/2,at+.051,.149,Math.max(.02,Math.abs(tt)),.039,ct<0?k6:sr,!0),c(J,X,at+.079,.184,.013,.026,"#c4e4ff",!0)}l(3.01,X,2.25,1.083,_(N===x?p:z.best,N,"Head "+(N+1)+" \xB7 "+v[m]),at,.59)}for(let N of[0,1,2,3]){let{weights:z,best:V}=xi(n,a,t,m,N),X=N===x;for(let[Z,at]of z.entries()){if(!X&&Z!==V)continue;let gt=X&&Z===p,ct=D(Z),J=F(N),tt=[],St=X?gt?Ta:Uu(ml[N],.38+.62*Math.sqrt(at)):Uu(ml[N],.157),bt=X?.023+.115*Math.sqrt(at):.026;for(let wt=0;wt<=26;wt++){let Q=wt/26,ft=Q*Q*(3-2*Q),O=Math.sin(Math.PI*Q),Tt=wa(ct.x+(J.x-ct.x)*Q,(1-ft)*ct.y+ft*J.y+O*(.68+.46*at),(1-Q)*ct.z+Q*J.z+O*(X?.59+.96*at:-1.51));if(X&&wt&&wt<26){let At=Math.max(.082,bt*1.07);l(Tt.x,Tt.y,At+.16,At+.2,L(Z),Tt.z,At+.145)}tt.push(Tt)}if(u(tt,bt,St,X?.37+.34*at:.27,Z*.641+N*.273),gt)for(let wt of[6,12,18]){let Q=tt[wt];c(Q.x,Q.y,Q.z,.152,.152,.152,"#fff6d8",!0,.785)}}}}var rr=(...n)=>new k(...n),Nu="#71beff",xl="#56f5d6",p1="#ff87b2",yl="#ffd591",Ea="#0a1931",or="#263d5a",vl="#577399",ar="#ecffff",_l=(n,t)=>new mt(n).multiplyScalar(t);function m1(n,t,{box:e,hit:i,packet:s,strand:r},o,a,l){let{tokens:c,embeddings:h,offsets:f,input:d}=n,u=c.length,g=Math.min(.94,6/u),x=g*.89,m=Math.min(1,g/.9),p=u*g,v=A=>(A-(u-1)/2)*g,b=A=>4.79-A*.218,M=l>=0?l:0,E=h[a][M],T=f[a][M],S=d[a][M],w=A=>Array.from(c[A]).slice(0,13).join(""),y=(A,R)=>({l:0,head:0,section:"Input",token:A,key:R,caption:"E"+(A+1)+" \xB7 C"+(R+1)+" \xB7 "+c[A]+" \xB7 "+h[A][R].toFixed(5)}),_=-p*.5;e(0,.02,.06,Math.max(2.85,p+.64),.214,1.78,Ea);for(let A=0;A<u;A++){let R=v(A),C=a===A,P=C?xl:Nu,L=.08+(C?.36*m:0),D=C?1:.59;e(R,2.61,L-.24,x,5.07,.41,or),e(R,3.1,L-.012,x*.94,3.71,.083,Ea),e(R,1.05,L-.125,x+.02,.325,.66,or),e(R,.35,L-.19,x+.02,.33,.51,or),e(R,1.04,L+.212,x*.77,.047,.043,P,!0),s(rr(R,.05,L+.098),rr(R,1.04,L+.098),P,.58,.22*A,.51);for(let N of[-1,1])e(R+N*x*.464,3.08,L+.024,.026,3.76,.092,vl),e(R+N*x*.464,3.08,L+.084,.015,3.72,.028,_l(P,D*.37),!0);e(R,5.183,L-.02,x+.043,.404,.68,C?vl:or),e(R,5.395,L-.018,x*.87,.02,.55,_l(P,D),!0);let F=g<.61?String(A+1).padStart(2,"0"):w(A);o(F,C?xl:ar,R,5.181,L+.327,x*.99,.267),i(R,5.182,x,.42,y(A,M),L,.674);for(let N=0;N<16;N++){let z=h[A][N],V=Math.abs(z)/Math.sqrt(3),X=M===N&&C,Z=z<0?p1:xl,at=.072+.385*V*m,gt=X?.168:.133,ct=L+.029+at,J=b(N);if(e(R,J,L+.029+at*.5,x*.786,gt,at,X?vl:or),e(R,J,ct+.007,x*.783,gt*.85,.028,_l(Z,D*(.058+.42*V)),!0),e(R+x*.185*Math.sign(z),J,ct+.023,x*.312,gt*.4,.012,X?ar:_l(Z,D*(.38+.58*V)),!0),i(R,J,x*.96,.218,y(A,N),L+.029+at*.5,at+.03),X){for(let bt of[-1,1])e(R,J+bt*.098,ct,x*.89,.021,.054,yl,!0);let tt=rr(R,J,ct+.03),St=rr(R+x*.483,J,1.37);r([tt,St,rr(R+x*.483,1.061,1.37),rr(-2.04,.91,1.37),rr(-2.04,.66,1.39)],.02,yl,.68)}}}for(let A=0;A<16;A++){let R=_-.201;e(R,b(A),.134,.333,.196,.447,Ea),o(String(A+1).padStart(2,"0"),A===M?yl:Nu,R,b(A),.362,.286,.183),i(R,b(A),.324,.216,y(a,A),.134,.448)}e(0,.416,1.41,6.31,.66,.473,Ea),e(0,.07,1.45,6.35,.039,.416,vl);for(let[A,[R,C,P]]of[["E",E,xl],["P",T,Nu],["IN",S,yl]].entries()){let L=(A-1)*2.064;e(L,.434,1.65,1.82,.56,.18,or),o(R+" "+C.toFixed(4),P,L,.458,1.746,1.71,.339),e(L,.219,1.75,1.76,.048,.03,Ea);let D=C*.288;Math.abs(D)>1e-5&&e(L+D*.5,.219,1.782,Math.abs(D),.037,.021,C<0?p1:P,!0),e(L,.219,1.798,.018,.081,.016,ar,!0),i(L,.43,1.85,.53,y(a,M),1.662,.237)}for(let A of[-1,1]){let R=A*1.036;e(R,.435,1.716,.151,.031,.031,ar,!0),A===-1?e(R,.435,1.716,.029,.146,.031,ar,!0):e(R,.357,1.716,.151,.031,.031,ar,!0)}e(0,.91,1.57,2,.26,.169,or),o("C"+(M+1)+" / "+w(a),ar,0,.909,1.667,1.92,.217)}var Ml=(...n)=>new k(...n),Fu="#233b61",g1="#0a162c",O6="#69b7ff",B6="#bf90ff",x1="#ffbb61";function y1(n,t,e,i,s,{box:r,hit:o,strand:a},l,c,h){let{cache:f,rows:d}=n.layers[t],u=f[i],g=!!u.latent,x=g?1:n.groups,m=E=>g?0:d[i].heads[E].group,p=E=>h*((E+.5)/4-.5),v=E=>h*((E+.5)/x-.5),b=-1.553;r(b+.172,-1.548,0,.254,1.516,h+.1,g1);for(let E of[-1,1])r(b+.08,-1.536,E*(h/2+.021),.146,1.51,.052,Fu),r(b,-1.54,E*(h/2+.021),.027,1.16,.013,"#35516f",!0);for(let E=0;E<4;E++){let T=p(E),S=m(E),w=!s||E===e,y=w?c[E]:"#435472",_=v(S);r(b,-1.035,T,.15,.286,.64,Fu),l("H"+(E+1),y,b-.077,-1.035,T,.54,.22,"left"),o(b,-1.032,.21,.29,{section:"Attention",l:t,token:i,head:E,caption:"H"+(E+1)+" \xB7 "+(g?"Latent KV":"KV "+(S+1))},T,.68);let A=_+(T-_)*.225;a([Ml(b-.044,-1.739,A),Ml(b-.044,-1.606,A),Ml(b-.044,-1.321,T),Ml(b-.044,-1.156,T)],.02,y,w?.71:0,E*.14),r(b-.045,-1.184,T,.04,.064,.145,y,!0)}let M=h/x;for(let E=0;E<x;E++){let T=v(E),S=M-.083,w=!s||m(e)===E,y=m(e)===E?e:d[i].heads.findIndex(P=>P.group===E),_=g?"LATENT":x===1?"SHARED KV":"KV "+(E+1),A=g?"Latent KV":_;r(b,-1.997,T,.174,.618,S,Fu),r(b-.088,-2.084,T,.016,.336,S-.061,g1),l(_,w?g?x1:"#ceeffe":"#778ca8",b-.091,-1.843,T,Math.min(S-.038,2.48),.228,"left"),(g?[u.latent]:[u.K[E],u.V[E]]).forEach((P,L)=>P.forEach((D,F)=>{let N=g?x1:L===0?O6:B6,z=new mt(N).multiplyScalar((w?1:.26)*(.102+.84*Math.abs(Math.tanh(D)))),V=T+(F-1.5)*.218*S,X=g?-2.102:-2.018-.133*L;r(b-.101,X,V,.024,g?.21:.094,.187*S,z,!0)})),o(b-.014,-2.01,.218,.636,{section:"KV cache",l:t,head:y,token:i,caption:A+" \xB7 "+n.tokens[i]+" \xB7 "+(g?4:8)+" channels"},T,S)}}var _s=(...n)=>new k(...n),bl="#0c1932",io="#233b61",z6="#4d628b",Aa="#ffd18b",Ca=["#50f6e3","#66bcff","#c894ff","#ff84bd"],v1=n=>-1.08+.72*n;function _1(n,t,e,i,s){let{box:r,hit:o,beam:a,packet:l}=e,{rows:c,cache:h}=n.layers[t],f=c.length,d=innerWidth/innerHeight<.76,{pitch:u,len:g,span:x,size:m,center:p,panelX:v,mid:b}=$c(f,d),M=Math.floor((s.x-1)/4)===t,E=M?(s.x-1)%4:0,T=M&&s.y>=0&&s.y<f?s.y:f-1,S=M&&s.z>=0?s.z:-1,w=Ca[E],y=c[T].heads[E].group;for(let C=0;C<4;C++){let P=v1(C),L=!M||C===E,D=L?Ca[C]:z6;r(P,-.29,0,.645,.31,g,io),r(P,-.135,0,.612,.063,g,bl),r(P-.302,-.118,0,.024,.019,g,D,!0),L&&l(_s(P-.302,-.089,-g/2),_s(P-.302,-.089,g/2),D,.43,.21*C,.42),r(P,-.309,g*.5+.017,.691,.44,.115,bl),r(P,-.31,g*.5+.08,.432,.092,.027,D,!0),o(P,-.31,.66,.51,{section:"Attention",l:t,token:T,head:C,caption:"Inspect H"+(C+1)},g*.5,.28);for(let F=0;F<f;F++){let N=(F-(f-1)/2)*u,z=C===E&&(T===F||S===F),V=Math.min(.355,u*.779);r(P,-.079,N,.426,.079,V,io),r(P,-.027,N,.312,.036,.67*V,z?Aa:D,!0),r(P,0,N,.193,.093,.19,z?"#e4ffff":D,!0),o(P,-.041,.43,.31,{section:"Attention",l:t,token:F,head:C,caption:"H"+(C+1)+" \xB7 "+n.tokens[F]},N,V)}}let _=-1.536;r(_+.049,-.432,0,.168,.862,g+.12,bl);for(let C=0;C<f;C++){let P=(C-(f-1)/2)*u,L=f===1?1.76:u*.969,D=T===C||S===C,F=Array.from(n.tokens[C]),N=f>10?String(C+1):F.length>12?F.slice(0,11).join("")+"\u2026":n.tokens[C];i(N,D?Aa:"#d9eaff",_-.044,-.116,P,L,Math.min(.245,L*.55),"left"),[h[C].Q[E],h[C].K[y],h[C].V[y]].forEach((V,X)=>{V.forEach((Z,at)=>{let gt=-.327-X*.193,ct=P+L*(at-1.5)*.213,J=.24+.74*Math.abs(Math.tanh(Z)),tt=new mt(Ca[X]).multiplyScalar(J);r(_-.052,gt,ct,.043,.117,.164*L,tt,!0)})}),o(_,-.412,.176,.886,{section:"Attention",l:t,token:C,head:E,caption:"Q"+(C+1)+" \xB7 "+n.tokens[C]+(h[C].latent?" \xB7 Latent \u2192 H"+(E+1):" \xB7 KV "+(y+1))},P,L)}for(let C=0;C<3;C++)i(["Q","K","V"][C],Ca[C],_-.066,-.327-C*.193,-g*.5-.188,.261,.191,"left");y1(n,t,E,S>=0?S:T,M,e,i,Ca,x);let A=m/f;for(let C of[-1,1]){let P=p+C*(m*.5+.046);r(v+.09,b,P,.316,m+.176,.075,io),r(v-.071,b,P,.022,m+.112,.019,w,!0)}r(v+.161,b,p,.214,m+.105,m+.095,bl),r(v,b+m*.5+.214,p,.201,.421,m+.246,io),o(v,b+m*.5+.214,.21,.45,{section:"Attention",l:t,token:T,head:E,maskSwitch:!0,caption:"Switch to "+(n.cfg.mask==="Causal"?"Window 4":"Causal")},p,m+.246);let R="H"+(E+1)+"   "+n.cfg.mask.toUpperCase()+"  \u21C4";if(i(R,w,v-.111,b+m*.5+.208,p,m+.112,.283,"left"),i(f<=5?"SOFTMAX  %":"P = SOFTMAX",Aa,v-.085,b-m*.5-.193,p,m,.25,"left"),d)for(let C of[-1,1]){let P=p+C*m*.395;a(_s(v+.018,b+m*.5,P),_s(-1.4,-2.26,P),.091,io,!1)}else a(_s(v,b-.77,p-m*.5),_s(v1(1),-.296,g*.5),.047,io,!1);c.forEach(({heads:C},P)=>C[E].weights.forEach((L,D)=>{let F=b+((f-1)*.5-P)*A,N=p+(D-(f-1)*.5)*A,z=P===T&&D===S,V=.078+.81*L,X=z?Aa:L?new mt(w).multiplyScalar(V):"#71304e",Z=.04+Math.min(.234,A)*L;if(r(v-Z*.5,F,N,Z,.84*A,.84*A,X,!0),L&&f<=5){let gt=L<5e-4?"<.1":(100*L).toFixed(L>.9995?0:1);i(gt,z?Aa:"#ebffff",v-Z-.006,F,N,Math.min(1.56,A*.755),Math.min(.64,A*.367),"left")}if(!L&&f<=9){let gt=A*.21;a(_s(v-Z-.009,F-gt,N-gt),_s(v-Z-.009,F+gt,N+gt),A*.049,"#d57c99")}let at="Q"+(P+1)+" \u2192 K"+(D+1)+" \xB7 "+(L?(L*100).toFixed(2)+"%":"Masked");o(v-Z/2,F,Z+.058,A,{section:"Attention",l:t,token:P,key:D,head:E,caption:at},N,A)}))}var Vn=(...n)=>new k(...n),Ra="#5cf5ce",Sl="#6bd8ff",V6="#ffbb67",H6="#ff7eaf",G6="#bc8aff",Pa="#0f213c",cr="#344c70";function M1(n,t,{box:e,beam:i,packet:s,strand:r,hit:o},a,l,c){let h=n.layers[t].rows[l],f=t?n.layers[t-1].rows[l].output:n.input[l],d=Math.max(0,c),u=[[-3.95,"INPUT",f,Sl],[h.cross?-1.73:-.93,"SELF",h.selfResidual,V6,h.attention],...h.cross?[[.69,"CROSS",h.residual,H6,h.cross.update]]:[],[3.21,"MLP",h.output,G6,h.down]],g=1.33/Math.max(...u.flatMap(p=>p[2].map(Math.abs)),.01),x=2.39,m=p=>x+g*p;e(0,.25,0,9.09,.39,4.51,Pa),e(0,.457,-.032,9.01,.036,4.36,cr);for(let p of[-1,1])e(0,.54,p*2.163,9.12,.181,.115,Pa),e(0,.632,p*2.163,9.12,.019,.044,Sl,!0),i(Vn(p*4,.23,-1.9),Vn(p*2,1.15,-2.97),.157,cr,!1);for(let p=0;p<16;p++){let v=p===d,b=(p-7.5)*.546,M=1.97-p*.262,E=v?Ra:Sl,T="Channel "+(p+1)+" \xB7 "+f[p].toFixed(3)+" \u2192 "+h.output[p].toFixed(3),S={l:t,token:l,head:0,section:"Residual",key:p,caption:T};e(b,.421,2.394,.504,.562,.42,v?Ra:cr,v),a(String(p+1).padStart(2,"0"),E,b,.42,2.612,.475,.32),o(b,.421,.537,.69,S,2.39,.54),e(0,.487,M,8.77,.021,.024,Pa);for(let _ of[-1,1]){let A=_===1?h.output[p]:f[p],R=_*4.48,C=m(A);e(R,(C+.49)/2,M,.134,C-.45,.219,Pa),e(R,C,M,.196,.099,.211,E,!0),e(R-.08,(C+.58)/2,M,.022,C-.58,.035,v?Ra:cr,!0),o(R,C-.062,.239,.351,S,M,.237)}for(let _ of[-1,1]){let A=_*4.472;e(A,x,M,.138,.022,.19,cr,!0)}let w=[Vn(-4.47,m(f[p]),M)];u.forEach(([_,A,R,C,P],L)=>{let D=m(R[p]),F=Vn(_,D,M),N=w.at(-1),z=_-N.x,V=new Gi(N,N.clone().add(Vn(z*.43,0,0)),F.clone().sub(Vn(z*.43,0,0)),F);if(w.push(...V.getPoints(Math.max(2,Math.round(z*3.5))).slice(1)),e(_,D,M,v?.159:.094,v?.159:.094,v?.166:.101,v?"#ffffff":new mt(C).multiplyScalar(.44),!0),o(_,D,.216,.205,S,M,.19),v&&P){let X=Vn(_-1.47,m(u[L-1][2][p]),M-.84);i(X,Vn(X.x,.54,X.z),.057,cr,!1),e(X.x,.62,X.z,.18,.083,.19,C,!0);let Z=new Gi(X,X.clone().add(Vn(.55,0,.11)),F.clone().sub(Vn(.45,0,.14)),F);r(Z.getPoints(15),.062,C,.81,p*.371),e(X.x,X.y,X.z,.167,.219,.148,C,!0)}});for(let _=1;_<=4;_++)w.push(Vn(3.21+_*1.25/4,m(h.output[p]),M));let y=new mt(Ra).lerp(new mt(Sl),p/15);r(w,v?.072:.029,v?Ra:y.multiplyScalar(.39),.19+p%4*.017,p*.439),v&&w.forEach((_,A)=>{A%2===0&&o(_.x,_.y,.24,.188,S,_.z,.19)})}u.forEach(([p,v,b,M,E],T)=>{let S=u.length===4?(T-1.5)*2.24:(T-1)*2.94,w=m(b[d]),y=1.97-d*.262,_=Vn(S,4.12,-1.98);e(S,4.461,-2.034,2.149,1.044,.203,Pa),e(S,4.968,-1.911,2.1,.035,.088,M,!0),e(S,2.22,-2.227,.091,3.99,.125,cr);let A=E?(E[d]>=0?"+":"")+E[d].toFixed(4):"CH "+(d+1);a(v+" "+A,M,S,4.672,-1.922,2.014,.272),a(b[d].toFixed(4),"#effdff",S,4.262,-1.922,1.86,.382);let R=Vn(p,w,y);i(_,R,.013,M),s(_,R,M,.42,T*.21,.387)})}var Ms=(...n)=>new k(...n),wl="#6ec7ff",Tl="#ff86ae",so="#ffbb6a",El="#49ffd0",Al="#152343",lr="#283a5f";function b1(n,t,{box:e,hit:i,beam:s,packet:r},o){let a=n.lesson,{current:l,next:c,target:h,steps:f}=a,d=Math.max(...l,...c),u=4.31,g={section:"Training",l:2,token:n.tokens.length-1,head:0},x=p=>(p*100).toFixed(2)+"%";e(0,-.028,.225,9,.11,4.75,Al);for(let p of[-1,1])e(0,.205,p*2.046,8.98,.019,.024,Tl,!0),e(p*u,.18,-.12,.37,.28,4.29,lr),e(p*u,2.31,-1.908,.224,4.47,.41,Al),e(p*u,2.31,-1.678,.062,4.38,.037,Tl,!0),s(Ms(p*u,4.53,-1.89),Ms(p*u,.29,1.71),.106,lr,!1),s(Ms(p*u,4.58,-1.795),Ms(p*u,.28,1.81),.03,wl);e(0,4.56,-1.89,8.94,1.1,.43,Al),e(0,4.09,-1.642,8.86,.03,.021,lr),e(0,4.97,-1.648,8.86,.024,.028,Tl,!0),o("STEP "+f+" / "+a.method,Tl,-2.74,4.661,-1.654,2.78,.33),o("\u03B7 "+a.rate+"   T 1",so,-2.74,4.282,-1.654,2.32,.243),o("LOSS  "+a.before.toFixed(4)+" \u2192 "+a.after.toFixed(4),"#fdf0fe",1.48,4.68,-1.645,5.65,.37);let m=n.vocab[h];o(m+"   "+x(l[h])+" \u2192 "+x(c[h]),El,1.48,4.315,-1.644,5.14,.294);for(let p=0;p<19;p++){let v=p===h,b=(p-9)*.426;e(b,.421,-.355,.396,.886,2.65,v?"#364973":lr),e(b,.379,1.66,.398,.092,1.78,v?so:lr,v,new Ke().setFromAxisAngle(Ms(1,0,0),Math.PI/6)),o(n.vocab[p],v?so:"#c6dcf1",b,.434,1.69,1.718,.338,"ramp"),i(b,.433,.405,.9,{...g,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},1.682,1.45);let M=[];for(let[y,_]of[l[p],c[p]].entries()){let A=y?-1.24:.628,R=2.788*_/d,C=new mt(y?El:wl).multiplyScalar(v?1.2:.615),P=v?.361:.311;e(b,.904+R/2,A,P,.105+R,.41,Al),e(b,.904+R/2,A+.215,P*.48,R+.021,.018,C,!0),e(b-P*.5-.01,.904+R/2,A,.018,R+.028,.09,C,!0),e(b,.958+R,A,P+.046,.054,.461,v?"#ffffff":C,!0),(v||_>.6*d)&&r(Ms(b,.887,A+.23),Ms(b,.992+R,A+.23),C,.69,p*.75,.337),M.push(Ms(b,1.007+R,A)),i(b,.904+R/2,.389,R+.323,{...g,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},A,.61)}let[E,T]=M,S=v?so:c[p]>=l[p]?El:wl,w=new mt(S).multiplyScalar(v?.86:.16);s(E,T,v?.043:.016,w),(v||p%2===0)&&r(E,T,S,.423,p*.231,v?.638:.259),e(b,.035,2.436,.38,.065,.125,v?so:lr,v),i(b,.44,.407,.622,{...g,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},1.982,.35)}e(0,-.089,2.513,6.72,.323,.187,lr),o("NOW",wl,-2.611,-.087,2.619,1.08,.29),o("TARGET   "+m,so,-.121,-.087,2.619,3.69,.296),o("STEP +1",El,2.453,-.087,2.619,1.648,.282)}var Ei=(...n)=>new k(...n),ku="#0f1d38",bs="#243653",Ia="#435878",Ai="#60d5ff",ro="#70f4ca",Da="#ffbc65",Ou="#ff7395",W6={Sign:Ou,Exponent:Da,Fraction:Ai,Integer:ro},La=Math.PI*2;function oo(n,t){return t===0?"Sign":n.precision.startsWith("INT")?"Integer":t<=(n.bits===32?8:4)?"Exponent":"Fraction"}function S1(n,t,{box:e,beam:i,hit:s,dial:r,ring:o,packet:a},l,c,h,f){let d=n.layers[t],{store:u}=d,{reference:g,packet:x,errors:m,d:p,binary:v,raw:b,name:M}=nl(d,c,h),E={section:"Quantization",l:t,token:c,head:0},T=-1.95,S=2.68;e(-.04,.1,-.12,8.96,.27,1.94,bs),e(-.04,.173,.864,8.87,.032,.018,Ai,!0);for(let D of[-3.78,-.1,1.7,3.86])i(Ei(D,.08,-.54),Ei(D*.4,1,-2.58),.21,bs,!1),i(Ei(D,.08,-.39),Ei(D*.4,1.13,-2.58),.04,Ai);r(T,S,-.54,2.57,.68,bs),r(T,S,-.13,2.47,.31,ku),o(T,S,.039,2.416,.022,Ai,!0),o(T,S,.049,2.33,.067,bs),o(T,S,.05,1.63,.064,Ia),o(T,S,.055,1.108,.015,Ai,!0);let w=u.bits===4?v:"0x"+b.toString(16).toUpperCase().padStart(u.bits/4,"0");l(M+" / "+u.precision,ro,T,S+.543,.084,1.74,.273),l(w,"#f0feff",T,S+.195,.091,1.978,.379),l(g[p].toFixed(5),Ai,T,S-.181,.091,1.82,.242),l(x.values[p].toFixed(5),Da,T,S-.47,.091,1.72,.242),l("\u0394 "+m[p].toExponential(1),Ou,T,S-.751,.091,1.451,.204);for(let D=0;D<64;D++){let F=La*D/64;e(T+2.324*Math.sin(F),S+2.324*Math.cos(F),.065,.017,D%8?.048:.12,.015,D%8?Ia:Ai,!0,-F)}for(let D=0;D<u.bits;D++){let F=La*D/u.bits,N=Math.sin(F),z=Math.cos(F),V=Math.min(.61,10.41/u.bits),X=T+1.93*N,Z=S+1.93*z,at=Number(v[D]),gt=W6[oo(u,D)],ct=f===D,J=(at?.447:.133)+(ct?.29:0);e(X,Z,.051+J*.5,V,.624,J,ct?Ia:bs,!1,-F),e(X,Z,.054+J,V*.81,.486,.034,at?gt:new mt(gt).multiplyScalar(.075),!0,-F),e(T+2.21*N,S+2.21*z,J+.08,V*.94,.051,.028,ct?"#ffffff":gt,!0,-F),(ct||at)&&a(Ei(X,Z,.041),Ei(X,Z,J+.16),gt,.68,D*.646,.34);let tt=La*(.25-(D+.5)/u.bits);o(T,S,.073,1.55,.104,gt,!0,tt+.021,tt+La/u.bits-.021),ct&&(o(T,S,.092,1.413,.05,"#ffffff",!0,tt+.015,tt+La/u.bits-.015),i(Ei(T+N*1.06,S+z*1.06,.11),Ei(X,Z,J+.197),.033,"#ffffff"));let St=Math.min(.66,11.3/u.bits);s(X,Z,St,St,{...E,key:{scalar:p,bit:D},caption:oo(u,D)+" bit "+(u.bits-1-D)+" \xB7 "+at},.05+J/2,J+.176)}let y=Math.max(.001,...g.map(Math.abs),...x.values.map(Math.abs)),_=n.cfg.attention==="MLA",A=_?1:2,R=u.width/A,C=Math.min(.91,4.21/R),P=D=>1.72+D*1.85+(_?.944:0),L=2.43;e(2.66,2.69,-.336,3.89,4.98,.811,ku);for(let D=0;D<A;D++){let F=P(D);e(F,L,.096,1.78,4.52,.17,bs),e(F,L,.209,1.66,4.38,.11,ku),l(_?"LATENT":D?"VALUE":"KEY",D?Da:Ai,F,4.926,.22,1.73,.31);for(let N=0;N<R;N++){let z=D*R+N,V=z===p,X=L+((R-1)/2-N)*C,Z=V?.735:.422;if(e(F,X,(Z+.2)/2,1.65,C*.95,Z-.2,V?Ia:bs),V){e(F,X+C*.432,Z+.034,1.64,.026,.044,ro,!0),e(F,X-C*.432,Z+.034,1.64,.026,.044,ro,!0);let ct=Ei(F-.82,X,Z+.13),J=Ei(.73,X,Z+.13);i(ct,J,.03,ro),a(ct,J,ro,.64,0,.37)}[g[z],x.values[z]].forEach((ct,J)=>{let tt=.036+1.33*Math.abs(ct)/y,St=X+(J?-.185:.185)*C;e(F-.749,St,Z+.057,.077,C*.249,.066,ct<0?Ou:Ia,ct<0),e(F-.642+tt/2,St,Z+.056,tt,C*.28,.091,J?Da:Ai,!0)});let gt=(_?"Latent":D?"Value":"Key")+" "+(N+1);s(F,X,1.66,C,{...E,key:{scalar:z,bit:-1},caption:gt+" \xB7 "+g[z].toFixed(4)+" \u2192 "+x.values[z].toFixed(4)},(Z+.2)/2,Z+.012)}}for(let D of[.72,4.59])e(D,2.72,.204,.106,4.96,.68,bs),e(D,2.72,.55,.03,4.89,.026,Ai,!0);l(u.stride+" B / TOKEN",Da,2.645,.216,.926,2.93,.231)}var Zi=(...n)=>new k(...n),Cl="#0d1c39",hr="#243b61",Bu="#060e22",Rl="#547597",Ua="#5ed9ff",X6="#ce8aff",Na="#6cffd6",w1="#ffbe7a",T1=["#50f6e3","#66bcff","#c894ff","#ff84bd"];function E1(n,t,{box:e,beam:i,packet:s,hit:r},o,a,l){let{cache:c,store:h}=n.layers[t],f=!!c[0].latent,d=f?1:n.groups,u=P=>Math.floor(P*d/4),g=P=>.65+(P-(d-1)*.5)*x,x=d===4?1.56:d===2?2.39:3.07,m=g(0)-x/2,p=g(d-1)+x/2,v=h.pageSize*h.pages.length,b=n.cfg.layout==="Paged",M=.101,E=Math.min(.648,(3.88-M*(h.pages.length-1))/v),T=E*v+(h.pages.length-1)*M,S=.47+(3.88-T)*.5,w=S+T,y=p-m+1.67,_=.65-.72,A=w+.33;e(_,(w+S)/2,-.71,y,T+.44,.35,Cl);for(let P of[-1,1]){let L=_+P*y*.5;e(L,w*.5,-.05,.156,w+.35,1.78,hr),e(L,w*.5,.848,.041,w+.33,.027,Ua,!0),e(L,.05,-.084,.47,.125,2.06,hr),e(L,.08,.95,.36,.04,.028,Ua,!0),i(Zi(L,1,-1),Zi(L*.31,1,-2.42),.105,hr,!1),s(Zi(L,1,-1),Zi(L*.31,1,-2.42),Ua)}for(let P of[S-.106,w+.14])e(_,P,-.02,y,.22,1.65,hr),e(_,P,.812,y-.14,.024,.026,Rl,!0);for(let P=0;P<4;P++){let L=(P-1.5)*1.74+.38,D=T1[P],F=u(P),N=g(F),z=Zi(N,A-.04,.23),V=Zi(L,5.5,-.26);e(V.x,V.y,V.z,1.25,.55,.57,hr),e(V.x,V.y-.223,V.z+.297,1.14,.036,.026,D,!0),o("HEAD "+(P+1),D,V.x,V.y,V.z+.29,1.17,.32);let X=l<0||P===l,Z=new mt(D).multiplyScalar(X?.86:.29);z.x+=((P+.5)%(4/d)-2/d)*.14,i(z,V,.073,Bu,!1);let at=Zi(0,0,.046);z.add(at),V.add(at),i(z,V,.037,Z),X&&s(z,V,D,.52,.13*P),r(V.x,V.y,1.28,.55,{section:"KV cache",token:a,head:P,l:t,caption:"Head "+(P+1)+" \xB7 "+(f?"latent":"group "+(F+1))},V.z,.57)}let R=l<0?-1:u(l);for(let P=0;P<d;P++){let L=g(P),D=f?"LATENT \xB7 4":"K"+(P+1)+" / V"+(P+1);e(L,A,.24,x-.03,.53,.89,Cl),o(D,P===R?Na:Ua,L,A,.699,x-.08,.28),e(L,A+.23,.695,x-.16,.035,.02,P===R?Na:Rl,!0)}for(let P=0;P<h.pages.length;P++){let L=h.pageSize*E,D=w-P*(L+M)-L*.5,F=T1[P];e(_,D,-.458,y-.06,L,.077,Bu),b&&(e(_,D+L*.5+.022,.824,y-.14,.035,.032,F,!0),o("P"+(P+1),F,p+.55,D,.959,.47,.282),e(p+.498,D,.81,.73,.38,.27,hr));for(let N=0;N<h.pageSize;N++){let z=P*h.pageSize+N,V=D+((h.pageSize-1)/2-N)*E,X=z<h.count,Z=(z+1).toString().padStart(2,"0")+"  "+(X?Array.from(n.tokens[z]).slice(0,12).join("")+(Array.from(n.tokens[z]).length>12?"\u2026":""):"FREE");o(Z,X?z===a?Na:"#bccfed":Rl,m-.72,V,.86,1.33,Math.min(.31,E*.93));for(let at=0;at<d;at++){let gt=g(at),ct=z===a&&(R<0||R===at),J=h.bits===32?1:h.bits===8?.72:.54,tt=X?.62+(ct?.26:0)+J*.076:.12;if(e(gt,V,tt-J*.5,x-.052,E*.9,J,X?hr:Cl),e(gt,V,tt+.022,x-.133,E*.767,.041,Bu),!X){e(gt,V,tt+.055,x-.32,.026,.022,Rl);continue}let St=f?c[z].latent:[...c[z].K[at],...c[z].V[at]],bt=(x-.27)/(St.length+(f?0:.53));if(St.forEach((Q,ft)=>{let O=ft-(St.length-1)*.5,Tt=gt+(O+(f?0:Math.sign(O)*.265))*bt,At=Math.abs(Math.tanh(Q)),Dt=new mt(f?w1:ft<4?Ua:X6).multiplyScalar((ct?1:.73)*(.133+At));e(Tt,V,tt+.069,bt*.755,E*.535,.079,Dt,!0)}),ct){for(let Q of[-1,1])e(gt,V+E*Q*.417,tt+.092,x-.108,.023,.031,Na,!0);s(Zi(gt-x/2+.09,V-E*.417,tt+.12),Zi(gt+x/2-.09,V-E*.417,tt+.12),Na,.45,0,.44)}let wt="Token "+(z+1)+" \xB7 "+(f?"latent":"KV "+(at+1))+" \xB7 "+h.stride+" B / token";r(gt,V,x-.026,E,{section:"KV cache",l:t,head:at*(4/d),token:z,caption:wt+" \xB7 "+n.tokens[z]},tt-J*.5,J+.23)}}}let C=n.cfg.attention+"   "+n.cfg.precision+"   "+h.count+"/"+v+"   "+h.bytes+" B";e(_,S-.31,.733,y-.19,.44,.294,Cl),o(C,w1,_,S-.306,.887,Math.min(4.4,y-.36),.334)}function Pl(n=1024){let t=document.createElement("canvas");t.width=1024,t.height=n;let e=t.getContext("2d"),i=new Gs(t);i.colorSpace=sn,i.anisotropy=4;let s=new On({map:i}),r=new Map,o=[],a=[],l=0;function c(){l=0,r.clear(),o=[],a=[],e.fillStyle="#081422",e.fillRect(0,0,t.width,t.height),e.textAlign="center",e.textBaseline="middle"}function h(d,u,g,x,m,p,v,b="front"){let M=JSON.stringify([d,u,p,v]),E=r.get(M)??l,T=E%4*256,S=Math.floor(E/4)*52;if(S+52>t.height)throw Error("Label atlas is full");let w=Math.min(244,44*p/v),y=w*v/p,_=T+128,A=S+26;if(E===l){r.set(M,l++),e.fillStyle=u;let R=Math.floor(y*.76);for(e.font="600 "+R+"px monospace";e.measureText(d).width>w*.95&&R>8;)e.font="600 "+--R+"px monospace";e.fillText(d,_,A,w*.96)}for(let[R,C]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let P=p*R/2,L=v*C/2;if(b==="up")o.push(g+P,x,m-L);else if(b==="summit"){let D=.515*P-.636*L,F=-.857*P-.382*L;o.push(g+D,x+.671*L,m+F)}else b==="ramp"?o.push(g-L,x+P*.5,m-P*Math.sqrt(.75)):b==="left"?o.push(g,x+L,m+P):o.push(g+P,x+L,m);a.push((_+R*w/2)/1024,1-(A-C*y/2)/t.height)}}function f(){let d=new de;return d.setAttribute("position",new ne(o,3)),d.setAttribute("uv",new ne(a,2)),i.needsUpdate=!0,new fe(d,s)}return{begin:c,plaque:h,finish:f}}var ao=(...n)=>new k(...n),Ss="#25345c",zu="#101e36",A1="#a4bfe3",Il="#46f7d4",q6="#ff5b99",C1=["Gate","Up","SiLU \xD7 Up","Down"],ws=["#55c8ff","#be8aff","#58f6d4","#ffad6b"];function R1(n,t,{box:e,hit:i,beam:s,packet:r},o,a,l,c){let h=n.layers[t].rows[a],f=Math.max(0,l),d=c<0?cl(h,l):c,u=[];[h.gate,h.up,h.product,h.down].forEach((p,v)=>{let b=(v-1.5)*1.71,M=ws[v],E=v===3?f:d;e(b,.21,0,1.57,.44,6.25,Ss),e(b,.38,0,1.47,.22,6.15,zu),e(b,.052,0,1.5,.04,6.3,M,!0);for(let S of[-1,1]){let w=b+S*.713;e(w,.45,0,.09,.22,6.08,Ss),e(w,.564,0,.024,.014,6.06,M,!0);for(let y=0;y<16;y++)e(w,.565,(y-7.5)*.35,.084,.02,.024,y%4?M:A1,!0)}e(b,.39,3.109,1.62,.63,.144,Ss),o(C1[v].toUpperCase(),M,b,.41,3.184,1.58,.4);let T=Math.max(1e-5,...p.map(Math.abs));p.forEach((S,w)=>{let y=v===3?b:b+(w<16?-.314:.314),_=(w%16-7.5)*.35,A=Math.abs(S)/T,R=.32+2.44*A,C=.52+R*.5,P=v===3?.88:.44,L=E===w,D=new mt(M).multiplyScalar(L?1.05:.35+.38*A);if(e(y,.53,_,P+.052,.091,.298,S<0?q6:Ss,S<0),e(y,C,_,P,R,.274,zu),e(y,C,_,P-.056,R+.016,.241,Ss),e(y,.52+R,_,P+.012,.067,.294,L?"#ffffff":D,!0),e(y-P/2-.002,C,_,.011,R,.056,D,!0),e(y,C,_+.138,L?P*.74:P*.18,R,.018,D,!0),L){let F=ao(y,.565+R,_);u.push(F),e(y,C,_,P+.025,R,.228,M,!0),e(y,.62+R,_,P*.42,.092,.165,M,!0)}(L||A>.37)&&r(ao(y-P/2-.02,.51,_),ao(y-P/2-.02,.5+R,_),M,.32+.19*A,w*.614,.27),i(y,C,P+.043,R+.13,{section:"Feed-forward",l:t,head:0,token:a,key:v===3?32+w:w,caption:C1[v]+" "+(w+1)+" \xB7 "+S.toFixed(4)},_,.31)})});let g=3.97,x=u.map((p,v)=>{let b=ao(p.x,g,p.z);return s(p,b,.029,ws[v]),v===0||v===1?r(p,b,ws[v],.65,0):r(b,p,ws[v],.65,-.65),e(b.x,b.y,b.z,.155,.155,.155,ws[v],!0),b}),m=(p,v,b,M)=>{r(p,v,b,.6,-.34,.5,M);let E=new Xs(p,p.clone().lerp(v,.5).add(ao(0,M,0)),v),T=p;for(let S=1;S<=20;S++){let w=E.getPoint(S/20);s(T,w,.028,b),T=w}};m(x[0],x[2],ws[0],1.55),m(x[1],x[2],ws[1],.47),m(x[2],x[3],ws[3],1.12),h.routing.length>1&&h.routing.forEach((v,b)=>{let M=(b-1.5)*1.72,E=-3.16,T=h.expert===b,S="E"+(b+1)+" "+(v*100).toFixed(1)+"%",w=T?Il:A1;if(e(M,2.36,E,.056,4.04,.07,Ss),e(M,4.48,E,1.61,1.25,.34,zu),e(M,4.48-.42,E+.18,1.45,.123,.06,Ss),e(M-1.45*(1-v)/2,4.48-.42,E+.22,v*1.45,.12,.04,w,!0),e(M,4.48+.573,E,1.61,.044,.41,T?Il:Ss,T),o(S,w,M,4.48+.11,E+.178,1.52,.41),T){let y=ao(M,4.0200000000000005,E+.17);for(let _ of[x[0],x[1]])s(y,_,.021,Il),r(y,_,Il,.62)}i(M,4.48,1.6,1.24,{section:"Feed-forward",l:t,token:a,head:0,caption:"Expert "+(b+1)+(T?" \xB7 routed":"")+" \xB7 "+(v*100).toFixed(2)+"%"},E,.42)})}var co="#25395b",I1="#101d34",Fa="#456180",lo="#57f5cf",Vu="#ca9efe",P1="#5edaff",Y6="#ff8cba",ka=Math.PI*2,Ci=(...n)=>new k(...n);function K6(){let n=[[],[]],t=[[],[]],e=[[],[]],i=[[],[]],s=[],r=[],o=new oe,a=new Ke,l=Ci(),c=Ci(),h=new ie,f=Ci(0,0,1),d=new on;function u(T,S,w,y,_,A,R,C,P=!1,L=0){let D=Number(P);o.compose(Ci(S,w,y),L?.isQuaternion?L:a.setFromAxisAngle(f,L),Ci(_,A,R)),h.getNormalMatrix(o);let F=new mt(C),N=T.attributes,z=T.index?.array,V=n[D].length/3;for(let X=0;X<(z?.length??N.position.count);X++)t[D].push(V+(z?z[X]:X));for(let X=0;X<N.position.count;X++)l.fromBufferAttribute(N.position,X).applyMatrix4(o),P||c.fromBufferAttribute(N.normal,X).applyNormalMatrix(h),n[D].push(l.x,l.y,l.z),P||i[D].push(c.x,c.y,c.z),e[D].push(F.r,F.g,F.b)}let g=(...T)=>u(d,...T),x=(T,S,w,y,_,A,R=!1,C=0,P=ka)=>{let L=Math.max(4,Math.ceil(84*(P-C)/ka)),D=new Zo(y-_,y,L,1,C,P-C);u(D,T,S,w,1,1,1,A,R),D.dispose()},m=(T,S,w,y,_,A)=>{let R=new qo(y*.96,y,_,64);R.rotateX(Math.PI*.5),u(R,T,S,w,1,1,1,A),R.dispose()},p=Ci(0,1,0);function v(T,S,w,y,_=!0){let A=S.clone().sub(T),R=A.length();R<1e-5||g((T.x+S.x)/2,(T.y+S.y)/2,(T.z+S.z)/2,w,R,w,y,_,a.setFromUnitVectors(p,A.normalize()))}function b(T,S,w,y=.8,_=0,A=.48,R=0){r.push([...T.toArray(),R?8:7,R||A,y,_,...new mt(w).toArray(),...S.toArray()])}function M(T,S,w,y=.31,_=0){let A=T.length-1,R=new mt(w).toArray();for(let C=0;C<A;C++){let P=T[C],L=T[C+1];v(P,L,S,w),y&&r.push([...P.toArray(),9,A,y,_-C/A,...R,...L.toArray()])}}return{box:g,beam:v,strand:M,packet:b,packets:r,dial:m,ring:x,hit:(T,S,w,y,_,A=0,R=.7)=>s.push({box:new Le().setFromCenterAndSize(Ci(T,S,A),Ci(w,y,R)),data:_}),zones:s,finish(T,S){d.dispose(),n.forEach((w,y)=>{let _=new de;_.setAttribute("position",new ne(w,3)),_.setAttribute("color",new ne(e[y],3)),_.setIndex(t[y]),i[y].length&&_.setAttribute("normal",new ne(i[y],3)),T.add(new fe(_,S[y]))})}}}function Z6(n,{box:t,dial:e,ring:i,hit:s},r){let o=n.tokens.length,a=o>6?Math.ceil(o/2):o,l=Math.min(2.01,6.96/a),c=l*.44;n.tokens.forEach((h,f)=>{let d=Math.floor(f/a),u=l*(f%a-(Math.min(a,o-d*a)-1)/2),g=.51+c+d*(l+.28),x=n.cfg.position==="RoPE"?lo:n.cfg.position==="None"?Fa:P1;t(u,g*.5,-.07,.094,g,.13,co),t(u+.03,g*.5,.008,.025,g,.022,x,!0),e(u,g,.01,c,.18,I1),i(u,g,.105,c*.96,c*.095,co),i(u,g,.115,c*.932,.019,x,!0),i(u,g,.119,c*.825,.016,Fa,!0);for(let b=0;b<24;b++){let M=b*ka/24,E=c*.777;t(u+E*Math.cos(M),g+E*Math.sin(M),.123,c*(b%6?.043:.128),.012,.012,b%6?Fa:P1,!0,M)}if(n.cfg.position!=="Sinusoidal"){let b=n.cfg.position==="RoPE";Yi(4,f).forEach((E,T)=>{let S=b?E:0,w=b?T?Vu:lo:Fa,y=c*(T?.39:.71);i(u,g,.133+T*.04,y,.016,Fa),S!==0&&i(u,g,.14+T*.04,y,.025,w,!0,0,S%ka);let _=y*Math.cos(S),A=y*Math.sin(S);t(u+_/2,g+A/2,.157+T*.04,y,.021,.018,w,!0,S),i(u+_,g+A,.173+T*.04,.048,.047,w,!0)})}else n.offsets[f].forEach((b,M)=>{let E=M*ka/16,T=c*(.43+.25*b);t(u+Math.cos(E)*T/2,g+Math.sin(E)*T/2,.16,T,.032,.02,b<0?Y6:lo,!0,E)});e(u,g,.22,.037,.07,co);let p=Array.from(h).slice(0,14).join("");r(f+1+" / "+p,x,u,g-c-.123,.129,l*.94,.21);let v=n.cfg.position==="RoPE"?" \xB7 "+Yi(4,f).join(" / ")+" rad":" \xB7 "+n.cfg.position;s(u,g-.07,c*2,c*2+.25,{section:"Position",l:0,token:f,head:0,caption:h+v})})}function j6(n,t,{box:e,hit:i},s,r,o){let a=t?n.layers[t-1].rows[r].output:n.input[r],{pre:l}=n.layers[t].cache[r],h=1.44/Math.max(1,...a.map(Math.abs),...l.output.map(Math.abs));e(0,1.88,-.095,6.9,3.72,.25,I1);for(let d=0;d<9;d++)e(0,1.87+.36*(d-4),.04,6.57,.01,.012,d===4?"#929aba":"#26314d",!0);for(let d=0;d<16;d++){let u=(d-7.5)*.403;d===o&&(e(u,1.87,.061,.39,3.07,.018,"#283148",!0),e(u,.29,.129,.39,.045,.03,"#ffcc80",!0));for(let[g,x]of[a[d],l.output[d]].entries()){let m=h*x,p=u+(g?.077:-.077),v=g?lo:Vu;e(p,1.87+m/2,.112,.127,Math.max(.016,Math.abs(m)),.127,co),e(p,1.87+m/2,.185,.092,Math.max(.015,Math.abs(m)),.013,new mt(v).multiplyScalar(.61),!0),e(p,1.87+m,.16,.14,.026,.135,v,!0)}i(u,1.87,.395,3.45,{section:"Normalization",l:t,token:r,head:0,key:d,caption:"Channel "+(d+1)+" \xB7 "+a[d].toFixed(3)+" \u2192 "+l.output[d].toFixed(3)})}for(let d of[-1,1])e(d*3.44,1.87,0,.12,3.88,.41,co),e(d*3.44,1.87,.211,.034,3.84,.022,lo,!0),e(0,1.87+d*1.86,0,6.88,.117,.44,co);let f=n.cfg.norm==="LayerNorm";f&&e(0,1.87+l.mean*h,.27,6.4,.023,.03,"#ffbd60",!0),s("IN",Vu,-2.18,3.52,.17,.89,.23),s(n.cfg.norm,lo,-.75,3.52,.17,1.76,.23),s(f?"MEAN "+l.mean.toFixed(3):"RMS "+l.rms.toFixed(3),"#ffcc79",1.85,3.52,.17,2.34,.23)}function L1(n,t,e,i,s){let r=[new Jo({metalness:.56,roughness:.415,vertexColors:!0}),new On({vertexColors:!0})],o={query:-1,h:0,key:-1},a,l,c=[],h,f=0,d=0,u=0,g,x=-1,m=-1,p=-1,v=2.99;function b(){l&&(n.remove(l),t.packets(),l.traverse(y=>y.geometry?.dispose()),l=null,c=[])}function M(y){u=y,l.userData.instrument===4?(l.position.y=.62+s.getComponent(d),l.scale.set(1,Math.max(1e-4,y),1),l.visible=y>.012):l.scale.setScalar(Math.max(1e-4,y)),e.set(l.position.x,y,l.userData.instrument),t.refresh()}function E(){if(b(),![1,2,3,4,5,6,7,9,10,11,12].includes(f))return;if(f>=11&&!h.encoder){f=0,g=null,e.set(0,0,0);return}l=new ui,l.userData.instrument=f,l.userData.narrow=innerWidth/innerHeight<.76,l.rotation.y=f>=4?0:-Math.PI/2,f>=11?(l.position.set(-7.94+7*d,8.35,f===11?-11:-5.77),l.rotation.y=-Math.PI/2):f===1?l.position.set(-13,.862,0):f===4?l.position.set(-7.97+d*7,3.74,0):f===6?l.position.set(-7.9+7*d,-3.45,7.63):f===9?l.position.set(2.65,-3.75,7.45):f===10?l.position.set(-3.5+7*d,-3.75,7.45):f===5?l.position.set(-8+7*d,-3.75,7.45):l.position.set(f===2?-10.75:(f===7?-4.7:-9.6)+d*7,v,0);let y=K6();if(a??=Pl(512),a.begin(),f>=11)f1(h,d,y,a.plaque,o.query,o.h,o.key,f===12);else if(f===4)_1(h,d,y,a.plaque,i);else if(f===2)Z6(h,y,a.plaque);else{let _={1:m1,3:j6,5:E1,6:M1,7:R1,9:b1,10:S1}[f];_(h,d,y,a.plaque,h.tokens[x]?x:h.tokens.length-1,m,p)}y.finish(l,r),y.packets.length&&t.packets(y.packets,l),l.add(a.finish()),n.add(l),c=y.zones,M(u)}function T(y,_=0,A=!1){[1,2,3,4,5,6,7,9,10,11,12].includes(y)||(y=0);let R=innerWidth/innerHeight<.76,C=f!==y||d!==_||(y===4||y>=11)&&l?.userData.narrow!==R;if(!y&&!l)return;f=y,y&&(d=_),y&&C&&(u=0,E());let P=y?1:0;A||matchMedia("(prefers-reduced-motion: reduce)").matches?(g=null,M(P),y||b()):g={from:u,to:P,start:performance.now()}}function S(y){if(!g)return;let _=me.smoothstep(y-g.start,0,l.userData.instrument===4?1100:860);M(me.lerp(g.from,g.to,_)),_>=1&&(g=null,f||b())}function w(y){if(!f||!l||u<.25)return;l.updateMatrixWorld();let _=y.clone().applyMatrix4(l.matrixWorld.clone().invert()),A=Ci(),R=null,C=1/0;for(let P of c)if(_.intersectBox(P.box,A)){let L=A.distanceTo(_.origin);L<C&&(R=P.data,C=L)}return R}return{set:T,animate:S,pick:w,subject(){if(!f||!l)return;let y=[];for(let{geometry:_}of l.children){if(!_?.attributes.position.count)continue;_.boundingBox||_.computeBoundingBox();let{min:A,max:R}=_.boundingBox;for(let C of[A.x,R.x])for(let P of[A.y,R.y])for(let L of[A.z,R.z])y.push(Ci(C,P,L).applyQuaternion(l.quaternion).add(l.position))}return y},delay(y){g&&(g.start+=y)},source(y,_,A){y===o.query&&_===o.h&&A===o.key||(o={query:y,h:_,key:A},f>=11&&E())},edge(){f===4&&E()},channel(y=-1,_=-1,A=-1){x===y&&m===_&&p===A||(p=A,x=y,m=_,(f===1||f>=3&&f!==4&&f<11)&&E())},load(y){h=y,f&&E()}}}function D1(n,t,e){let i=n.index.setUsage(jr),s=i.array.slice(),r=i.array;return(o,a)=>{let l=0;for(let c of t){let{bounds:h,offset:f,plane:d}=c;if(!o.intersectsBox(h))continue;let{min:u,max:g}=h;for(let x=0;x<3;x++){if(d>=0&&x!==d)continue;let m=x===0?"x":x===1?"y":"z",p=f+(d<0?x*12:0),v=a[m]>g[m]?p:a[m]<u[m]?p+6:-1;if(Math.min(Math.abs(a[m]-u[m]),Math.abs(a[m]-g[m]))<.085){for(let b=0;b<12;b++)r[l++]=s[p+b];continue}if(!(v<0))for(let b=0;b<6;b++)r[l++]=s[v+b]}}e&&(l=e(o,a,r,l)),n.setDrawRange(0,l),l&&(i.clearUpdateRanges(),i.addUpdateRange(0,l),i.needsUpdate=!0)}}function U1(n,t,e,i,s){let r=n.index.setUsage(jr),o=r.array.slice();r.array=o;let a=new Le;return(l,c,h)=>{s.value=h;let f=l.planes[5],d=f.normal,u=0;for(let g of t){if(!i(g.data))continue;if(a.copy(g.bounds),g.bank>=0){let m=e.getComponent(g.bank);a.max.y+=m,g.data?.stem||(a.min.y+=m)}if(!l.intersectsBox(a))continue;let x=g.range;if(g.options.length){let{min:m,max:p}=a,v=f.constant+d.x*(d.x>0?m.x:p.x)+d.y*(d.y>0?m.y:p.y)+d.z*(d.z>0?m.z:p.z);for(let b of g.options){if(b.limit>v*h)break;x=b.indices}}o.set(x,u),u+=x.length}n.setDrawRange(0,u),u&&(r.clearUpdateRanges(),r.addUpdateRange(0,u),r.needsUpdate=!0)}}function N1(n,{V:t,box:e,led:i,base:s,arch:r,glow:o,path:a,plaque:l,seed:c,zone:h,facadeGlass:f}){let d="#ffb44a",u="#ffdb83",g="#191e34",{ranking:x}=n;s(14.04,4.45,d),r(11.98,d);let m=-2.37,p=6.14/x.length;x.forEach(({token:v,p:b},M)=>{let E=n.vocab.indexOf(v),T=(M-(x.length-1)/2)*p;n.unembedding[E].forEach((P,L)=>{let D=P*n.final.output[L],F=new mt(D>=0?"#ffbc63":"#b188e5").multiplyScalar(.028+.5*Math.tanh(Math.abs(D)*2));i(12.02,.29*(L-7.5),T,.022,.178,p*.66,F)});let{height:S,x:w,z:y}=ys(M,x,n.heightScale),_=m+S,A=b/x[0].p,R=new mt(u).multiplyScalar(.55+.45*Math.sqrt(A));h("Output",2,w,(_-2.5)/2,y,.85,_+3.24,1.06,0,n.tokens.length-1,v+" \xB7 "+(b>0&&b<5e-5?"<0.01":(b*100).toFixed(2))+"%",M);let C=new mt(d).multiplyScalar(.58);e(w,-2.645,y,.83,.43,1.075,g),i(w,-2.46,y,.89,.026,1.085,C),e(w,-2.405,y,.806,.07,.982,"#45516e"),S>1e-4&&e(w,m+S/2,y,.702,S,.89,new mt(A,M/19,0),f);for(let P of[-1,1])i(w+.425,-2.63,y+P*.36,.01,.125,.035,R),i(w+P*.35,_+.068,y,.023,.035,.884,R);e(w,_+.038,y,.79,.079,1.01,"#574857"),e(w,_+.092,y,.724,.067,.909,"#141c30"),i(w,_+.087,y,.748,.016,.967,R),l(v,"#fff0d1",w+.037,_+.249,y+.011,.98,.34,"summit"),o(w,_+.16,y,M<3?1.82:.58,d),c(w+.375,m,y,2,S,.28+.11*A,u),a(P=>t(12.025+(w-12.025)*P,-2.47+.33*Math.sin(Math.PI*P),T+(y-T)*P),8,.013+.033*A,R)})}function F1(n){let t=new pe({side:Tn,uniforms:{selection:{value:n}},vertexShader:`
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
      }`,fragmentShader:"varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}"}),e;function i(r){let o=[],a=[],l=[],c=[];e=r.layers.map(f=>f.rows),e.forEach((f,d)=>{let u=1.47/f.length;f.forEach(({heads:g},x)=>g[0].weights.forEach((m,p)=>{let v=-9.6+7*d+1.84+u*(p-(f.length-1)/2),b=2.01-u*(x-(f.length-1)/2),M=o.length/3;for(let[E,T]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(v+E*.405*u,b+T*.405*u,3.55),a.push(x,p,d),l.push(...g.map(S=>S.weights[p]));c.push(M,M+1,M+2,M,M+2,M+3)}))});let h=new de;for(let[f,d,u]of[["position",o,3],["cell",a,3],["weights",l,4]])h.setAttribute(f,new ne(d,u));return h.setIndex(c),new fe(h,t)}function s(r,o){let a=e[r],l=Math.floor((n.x-1)/4)===r?(n.x-1)%4:0,c=u=>Math.max(0,Math.min(a.length-1,Math.floor((.5+u/1.47)*a.length))),h=c(o.x-(-9.6+7*r+1.84)),f=c(2.01-o.y),d=a[f].heads[l].weights[h];return{section:"Attention",l:r,head:l,token:f,key:h,caption:"Q"+(f+1)+" \u2192 K"+(h+1)+" \xB7 "+(d?(d*100).toFixed(2)+"%":"Masked")}}return{build:i,cellAt:s}}var Ll=[.0025,.005,.0075,.01,.015,.02,.03,.04,.06,.08],J6=Ll.map(n=>n*n);function k1(n,t,e,i,s){if(e-t<2)return[];let r=new Uint8Array(e-t),o=n[t].clone(),a=o.clone(),l=0;function c(d,u,g){a.subVectors(n[d],u);let x=g>0?Math.max(0,Math.min(1,a.dot(o)/g)):0;return a.addScaledVector(o,-x)}function h(d,u,g){if(u-d<=1)return;let x=n[d],m=o.subVectors(n[u],x).lengthSq(),p=-1,v;for(let M=d+1;M<u;M++){let E=c(M,x,m).lengthSq();E>p&&(p=E,v=M)}let b=0;for(;b<g&&p>J6[b];)b++;r[v-t]=b,l|=1<<b,h(d,v,b),h(v,u,b)}h(t,e,Ll.length);let f=[];for(let d=0;d<Ll.length;d++){if(!(l&1<<d))continue;let u=Ll[d],g=[],x=t;for(let m=t+1;m<=e;m++){if(m<e&&r[m-t]<=d)continue;let p=i+2*x,v=i+2*m;if(g.push(p,p+1,v,v,p+1,v+1),m>x+1){let b=n[x],M=o.subVectors(n[m],b).lengthSq();for(let E=x+1;E<m;E++)r[E-t]===d&&s(E,c(E,b,M),u)}x=m}f.push({limit:u,indices:new Uint32Array(g)})}return f}function O1(n,t,e,i){let s={value:0},r=new pe({defines:i?{CURVE_DETAIL:1}:{},side:Tn,uniforms:{rowScope:e,tolerance:s,selection:{value:n},rise:{value:t}},vertexShader:`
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
      }`}),o=[],a=[],l=[],c=[],h=[],f=[],d=[];function u(S){if(!S)return!0;let{l:w,head:y,token:_,stem:A}=S,R=Math.floor((n.x-1)/4)===w;if(R&&n.x!==w*4+y+1)return!1;if(A)return!0;let C=R&&n.y>=0?n.y:e.value;return C<0||_===C}let g=[],x=[],m=new k;function p(S,w,y,_,A=null,R=null){let C=Array.from({length:w+1},(V,X)=>S(X/w));if(R){let V=new Le().setFromPoints(C).expandByScalar(1.4);a.push({points:C,width:y,bounds:V,bridge:R})}let P=new mt(_),L=l.length/3,D=(V,X,Z)=>{let at=(L+2*V)*4;for(let gt of[at,at+4])x[gt]=X.x,x[gt+1]=X.y,x[gt+2]=X.z,x[gt+3]=Z};if(i)for(let V=0;V<C.length;V++)x.push(0,0,0,0,0,0,0,0);let F=w>=64?12:w>=20?10:w,N=d.length;for(let V=0;V<w;V+=F){let X=Math.min(w,V+F);g.push({options:i?k1(C,V,X,L,D):[],bounds:new Le().setFromPoints(C.slice(V,X+1)).expandByScalar(.18),bank:A?.l??-1,data:A,offset:N+V*6,count:(X-V)*6})}let z=A?A.l*4+A.head+1:0;A&&!A.stem&&o.push({data:A,points:C,width:y,id:z});for(let V=0;V<=w;V++){let X=l.length/3,Z=C[V];m.subVectors(C[Math.min(V+1,w)],C[Math.max(0,V-1)]).normalize();for(let at of[-1,1])l.push(Z.x,Z.y,Z.z),c.push(m.x,m.y,m.z),f.push(y*at,A?.stem?-z:z,A?.token??-1,A?.stem?V/w:A?.key??-1),h.push(P.r,P.g,P.b);V&&d.push(X-2,X-1,X,X,X-1,X+1)}}function v(S){let w=new de;for(let[y,_,A]of[["position",l,3],["axis",c,3],["hue",h,3],["edge",f,4]])w.setAttribute(y,new ne(_,A));if(w.setIndex(d),S){for(let y of g)y.range=w.index.array.subarray(y.offset,y.offset+y.count);w.setAttribute("chord",new ne(x,4)),S.push(U1(w,g,t,u,s))}return g=[],x=[],w.computeBoundingSphere(),w.boundingSphere.radius+=4,l=[],c=[],h=[],f=[],d=[],new fe(w,r)}let b=new k,M=new k;function E(S,w,y,_,A){let R=null;for(let{points:C,width:P,id:L,data:D}of o)if(!(D.l!==A||!u(D)))for(let F=1;F<C.length;F++){let N=S.distanceSqToSegment(C[F-1],C[F],b),z=M.subVectors(b,S.origin).dot(S.direction);z>w&&z<y&&z<_&&N<(P*.55+z*3.2/innerHeight)**2&&(R={...D,d:z},_=z)}return R}function T(S,w,y,_){let A=null,R=1/0,C=null;for(let{points:P,bounds:L,width:D,bridge:F}of a)if(S.intersectsBox(L)){if(F.peak){let N=.025281-S.distanceSqToPoint(F.peak);if(N>=0){let z=M.subVectors(F.peak,S.origin).dot(S.direction)-Math.sqrt(N);z>=w&&z<y&&z<_&&(C=F,_=z)}}if(!C)for(let N=1;N<P.length;N++){let z=S.distanceSqToSegment(P[N-1],P[N],b),V=M.subVectors(b,S.origin).dot(S.direction);if(V<w||V>y||V>_+.05)continue;let X=D*.5+V*2.1/innerHeight;if(z>X*X)continue;let Z=z/(V*V);Z>=R||(A=F.segments?F.segments[N]:F,R=Z)}}return C??A}return{crossHit:T,visible:u,begin(){o=[],a=[]},path:p,finish:v,intersect:E,line(S,w,y,_){p(A=>A===0?S:w,1,y,_)}}}var ho="#223958",uo="#294966",ur="#0a172c",_n="#46f7dd",B1="#8ccaff",Mn="#ffc066",An=(n,t)=>new mt(n).multiplyScalar(t),Hu=(n,t)=>An(t,.12+.78*Math.abs(Math.tanh(n))),Dl=n=>n.indexOf(Math.max(...n));function z1(n,{V:t,frames:e,orb:i,glass:s,box:r,led:o,glow:a,line:l,path:c,plaque:h,zone:f,seed:d,register:u,colors:g}){let{encoder:x}=n,m=x.tokens.length,p=S=>-11+(S-(m-1)/2)*Math.min(.86,5/m),v=Math.min(.713,4.05/m),b=n.tokens.length-1,M=(S,w,y,_)=>l(t(...S),t(...w),y,_);function E(S,w,y){r(S,.58,-11,w,.51,6.85,ur),r(S,.91,-11,w-.24,.175,6.656,ho),r(S,.254,-11,w-.48,.168,6.285,uo);for(let _ of[-1,1]){let A=-11+3.44*_;o(S,.423,A,w-.054,.044,.048,An(y,.54)),o(S,.844,A-.107*_,w-.26,.028,.048,y);for(let R of[-1,1]){let C=S+w*.351*R,P=-11+2.663*_;r(C,-2.04,P,w*.19,4.5,.963,ur),r(C,-.352,P,w*.233,.854,1.3,ho),r(C,-4.089,P,w*.25,.634,1.4,uo),o(C,-.716,P,w*.241,.052,1.32,An(y,.4)),o(C,-3.899,P,w*.253,.062,1.41,An(y,.4));for(let L of[-1,1])o(C+L*w*.062,-2.372,P+_*.49,.033,2.28,.025,An(y,.26))}for(let R=0;R<4;R++)o(S+(R-1.5)*w*.2,1.009,A-_*.35,w*.165,.019,.063,An(y,.42))}}function T(S,w){e.add(S,w,3.602,-11,.891),r(S,3.602,-11,.032,4.96,5.9,w,s);for(let y of[-1,1])a(S,5.93,-11+y*2.78,1.63,w)}E(-12.847,3.64,_n),E(11.31,2.405,Mn),T(-10.696,_n),T(10.18,Mn);for(let S=0;S<m;S++){let w=p(S),y=x.tokens[S],_=x.input[S],A=Array.from(y).slice(0,14).join("");r(-12.845,2.383,w,2.89,1.294,v,ur),o(-12.845,3.046,w,2.84,.042,.88*v,_n),r(-12.845,3.093,w,2.653,.038,.948*v,uo),h(A,_n,-12.845,3.124,w,2.55,.876*v,"up");let R=x.context[S];for(let C=0;C<16;C++){let P=C%4,L=Math.floor(C/4),D=(P-1.5)*v*.22;o(-14.299,2.746-L*.241,w+D,.051,.186,.166*v,Hu(_[C],_[C]<0?g[3]:_n)),o(10.75+L*.365,6.982,w+D,.297,.059,.176*v,Hu(R[C],R[C]<0?g[3]:Mn))}r(-12.842,1.467,w,2.904,.27,v,ho),o(-12.84,1.63,w,2.822,.035,.65*v,An(_n,.62)),r(11.3,3.976,w,1.746,5.898,v,ho),r(11.3,6.907,w,1.74,.087,v,ur);for(let C of[-1,1])o(11.3+C*.886,5.388,w,.061,2.651,.193*v,Mn),o(11.3+C*.908,6.894,w,.089,.11,v,Mn);for(let C=0;C<5;C++)o(11.3,4.183+.559*C,w,1.776,.061,v,An(Mn,.52));a(11.3,7.022,w,1.091,Mn),o(10.411,2.864,w,.052,3.143,.193*v,Mn),o(11.3,1.734,w,1.78,.058,v*1.018,Mn),o(-1.079,3.068,w,23,.036,.043,_n);for(let C=0;C<9;C++)d(0,3.098,w,-4,0,.119+.006*C,C%2?_n:B1);f("Encoder",0,-12.845,2.437,w,2.92,1.437,v,0,b,"Source "+(S+1)+" \xB7 "+y,-1,{query:S,key:Dl(x.layers[0].rows[S].heads[0].weights)}),f("Cross-attention",0,11.3,4.024,w,1.778,6.042,v,0,b,"Memory "+(S+1)+" \xB7 "+y,-1,{query:b,key:S})}h("SOURCE",_n,-12.844,.631,-7.56,2.92,.348),h("MEMORY",Mn,11.31,.631,-7.56,2.116,.339);for(let S of[-1,1])for(let w=0;w<3;w++){let y=3.266+w*.126,_=w===1?"#d1fff4":_n;c(A=>t(-10.2+21*A,y+.11*Math.sin(12*Math.PI*A),-11+S*(2.67+.81*Math.sin(6*Math.PI*A)**2)),144,w===1?.052:.031,_);for(let A=0;A<11;A++)d(0,y,S,-3,0,.123+w*.011,_)}x.layers.forEach(({rows:S},w)=>{let y=-9.6+7*w;E(y+2.91,6.7,_n),T(y,_n),T(y+3.25,B1),h("ENCODER 0"+(w+1),_n,y+2.91,.63,-7.56,3.8,.358);let _=S.at(-1);f("Encoder",w,y+4.92,3.25,-11,3.14,4.81,6.32,0,b,"Encoder "+(w+1)+" \xB7 MLP",-1,{query:m-1,key:Dl(_.heads[0].weights)}),r(y+1.58,2.495,-11,2.666,.639,5.92,ur),r(y+1.58,2.164,-11,2.79,.136,6.026,ho),o(y+1.58,2.064,-11,2.74,.052,5.92,_n);for(let R=0;R<4;R++){let C=y+.626+R*.645,P=g[R];r(C,2.935,-11,.61,.267,6,uo),o(C,3.074,-11,.526,.044,5.94,An(P,.48));for(let D=0;D<m;D++){let F=p(D);o(C,3.156,F,.286,.118,v*.485,P),o(C,3.201,F,.126,.103,v*.314,"#ceffff")}for(let D=0;D<4;D++)o(C,2.739-D*.136,-8.015,.542,.087,.053,Hu(_.heads[R].value[D],P));for(let D of m===1?[0]:[0,m-1])S[D].heads[R].weights.forEach((N,z)=>{let V=p(z),X=p(D),Z=.38+Math.sqrt(N)*.7,at=An(P,Z),gt=Yp(C,V,X);u("encoder",w,R,D,z,N,P,gt),c(gt,20,.019+.115*N,at),d(C,3.226,V,-1,X,.42+.35*N,at)});a(C,3.55,-11,3.42,P);let L=R%2?m-1:0;f("Encoder",w,C,4.411,-11,.639,4.41,6.14,R,b,"Encoder "+(w+1)+" \xB7 H"+(R+1),-1,{query:L,key:Dl(S[L].heads[R].weights)})}for(let R=0;R<32;R++){let C=y+3.765+R%4*.65,P=-13.463+Math.floor(R/4)*.701,L=_.product[R],D=.86+2.38*Math.abs(Math.tanh(L*1.62)),F=L<0?g[3]:_n;r(C,1.225,P,.589,.433,.61,uo),r(C,1.43+D*.5,P,.516,D,.535,ho),r(C,1.43+D,P,.557,.156,.595,ur),o(C,1.544+D,P,.48,.078,.519,F),o(C-.262,1.398+D*.5,P,.026,D,.153,An(F,.59)),o(C,1.503,P,.549,.076,.564,An(F,.58)),d(C-.285,1.514,P,2,D,.437+.067*(R%6),F)}n.layers[w].rows.at(-1).cross.heads.forEach(({weights:R},C)=>{let P=y+.52+C*.77,L=g[C];r(P,2.731,-7.1,.668,2.51,.62,ur),r(P,2.92,-7.1,.611,1.684,.67,uo),o(P,3,-6.749,.316,1.58,.05,L),o(P,4.011,-7.1,.639,.064,.599,Mn),d(11.29,4.069,-7.1,-2,P,.229+.018*C,Mn);let D=Dl(R),F=N=>"Cross "+(w+1)+" \xB7 H"+(C+1)+" \u2192 K"+(N+1);f("Cross-attention",w,P,2.77,-7.1,.69,2.63,.67,C,b,F(D),-1,{query:b,key:D}),R.forEach((N,z)=>{let V=(z-(m-1)/2)*.61/m;d(P,4.09,-7.1,5,N,.28+.47*N,L,0,V);let X=Kp(P,V,N);u("cross",w,C,b,z,N,L,X);let Z=z===D?X(15/24):null;Z&&(i(Z.x,Z.y,Z.z,.159,An(L,1.64)),a(Z.x,Z.y,Z.z,1.64,L)),c(X,24,.021+.094*N,An(L,.48+.69*Math.sqrt(N)),null,{section:"Cross-attention",peak:Z,l:w,head:C,token:b,caption:F(z)+" \xB7 "+(N*100).toFixed(2)+"%",key:{query:b,key:z}})})}),h("CROSS",Mn,y+1.638,1.78,-6.706,2.582,.337)}),M([11.3,4.069,-7.93],[11.3,4.069,-7.1],.086,Mn),M([11.3,4.069,-7.1],[-9.15,4.069,-7.1],.067,Mn)}function V1(n,t){let e=new Float32Array(Sa*Zp*fl),i=new Ho(e,Sa).setUsage(qh),s=new de;for(let[o,a,l]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])s.setAttribute(o,new Go(i,a,l));let r=new Zn(s,t);return r.frustumCulled=!1,r.visible=!1,n.add(r),(o,a)=>{let l=o?.step.transfer?a.write(o,e):0;r.visible=l>0,l&&(s.setDrawRange(0,l),i.clearUpdateRanges(),i.addUpdateRange(0,l*Sa),i.needsUpdate=!0)}}function H1(n,t){let e=new Set,i=new Set,s=new Set;for(let r of t){for(let o of r.textures)s.add(o);s.add(r.depthTexture)}for(let r of n)r.traverse(o=>{if(o.isInstancedMesh&&e.add(o),o.geometry&&e.add(o.geometry),!o.material)return;let a=Array.isArray(o.material)?o.material:[o.material];for(let l of a)if(!e.has(l)){e.add(l);for(let c of Object.values(l))c?.isTexture&&i.add(c);for(let c of Object.values(l.uniforms??{}))c.value?.isTexture&&i.add(c.value)}});for(let r of e)r.dispose();for(let r of i)s.has(r)||r.dispose();for(let r of t)r.dispose()}function $6(n,t,e){return e.position.copy(n.position),e.position.y=t*2-n.position.y,e.quaternion.copy(n.quaternion),e.quaternion.x*=-1,e.quaternion.z*=-1,e.projectionMatrix.copy(n.projectionMatrix),e.projectionMatrix.elements[9]*=-1,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld(),e}function G1(n,t){let e=new en(1,1),i=new tn,s={horizon:{value:n.background},groundY:{value:t.position.y}},r=new oe,o=new k,a=new zt;Object.assign(s,{reflected:{value:null},mirrorView:{value:r},mirrorEye:{value:o},mirrorPixel:{value:a},strength:{value:0}});let l=!1;function c(){l=!1,s.reflected.value=null}function h(f,d,u,g,x,m,p,v){let b=t.position.y;s.strength.value=0;let M=m*me.smoothstep(d.position.y-b,.12,1.5);if(!(M<=1e-4)){if(!p){$6(d,b,i),e.setSize(Math.ceil(g/5),Math.ceil(x/8)),u(e.height,!0,i),t.visible=!1;try{f.setRenderTarget(e),f.render(n,i)}finally{t.visible=!0}v&&f.getContext().flush(),l=!0,r.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o.copy(d.position),a.set(1/g,1/x),s.reflected.value=e.texture}l&&(s.strength.value=M)}}return{uniforms:s,reset:c,render:h,target:e}}var W1=`
void main(){
 vec3 amount=vec3(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec3 c=texture2D(source,v+vec2(float(i),float(j))*pixel*2.).rgb;
  amount+=c*smoothstep(.155,.86,max(max(c.r,c.g),c.b));
 }
 gl_FragColor=vec4(amount/9.,1.);
}`,X1=`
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
}`,q1=`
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
}`;function Gu(n,t){return t?4.027+1.249*me.smoothstep(n,-12.5,-8)+2.33*me.smoothstep(n,7.5,9.15):.076+1.058*(1-me.smoothstep(n,-10.93,-9.57))}var Oa=new k;function ei(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Oa.copy(t),Oa[i]=0,Oa.normalize();let c=.5*o/(o+a),h=1-Oa.angleTo(n)/l;return Math.sign(Oa[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ul=class n extends on{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,h=new k(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,x=new k,m=.5/o;for(let p=0,v=0;p<f.length;p+=3,v+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),u[v+0]=ei(x,c,"z","y",r,i),u[v+1]=1-ei(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),u[v+0]=1-ei(x,c,"z","y",r,i),u[v+1]=1-ei(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),u[v+0]=1-ei(x,c,"x","z",r,t),u[v+1]=ei(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),u[v+0]=1-ei(x,c,"x","z",r,t),u[v+1]=1-ei(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),u[v+0]=1-ei(x,c,"x","y",r,t),u[v+1]=1-ei(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),u[v+0]=ei(x,c,"x","y",r,t),u[v+1]=1-ei(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Y1(n,t){let e=new Ul(1.66,.46,.58,1,.045),i=new na;i.index=e.index;for(let T of["position","normal","uv"])i.setAttribute(T,e.getAttribute(T));let s=["lane","first","second","third","fourth"].map(T=>{let S=new Vs(new Float32Array(64),4);return S.setUsage(jr),i.setAttribute(T,S),S}),r=document.createElement("canvas");r.width=512,r.height=2048;let o=r.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(r.width*r.height),l=new Vr(a,512,2048,Zr);l.minFilter=bi,l.magFilter=kn,l.generateMipmaps=!0,l.anisotropy=4;let c=new pe({uniforms:{...t,words:{value:l},height:{value:0},launch:{value:new Fe},fade:{value:1},burst:{value:1},follow:{value:0},ghost:{value:1}},depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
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
   }`}),h=new fe(i,c);h.frustumCulled=!1,h.visible=!1,h.renderOrder=2,n.add(h);let f,d,u,g=new Le,x=new k,m=new k,p=new k;function v(T){let S=T.source?Math.min(.86,5/T.tokens.length):Math.min(.94,6/T.tokens.length),w=Math.min(.641,.825*S);return{pitch:S,width:w}}function b(T){if(!h.visible||c.uniforms.fade.value<.2||u.guided)return;if(u.sample)return g.setFromCenterAndSize(u.pose,p.set(1.66,.46,.641)),T.intersectBox(g,x)?{receipt:!0,caption:u.step.tokens[0]+" \xB7 Inspect sample"}:void 0;let{step:S,x:w}=u,{pitch:y,width:_}=v(S),A=Gu(w,S.source),R=(S.source?-11:0)-y*.5*(S.tokens.length-1),C=1/0,P;p.set(1.66,.46,_);for(let L=S.focus;L<S.focus+S.values.length;L++){if(L<S.skip||(m.set(w,A,R+y*L),g.setFromCenterAndSize(m,p),!T.intersectBox(g,x)))continue;let D=T.origin.distanceTo(x);D>=C||T.origin.distanceTo(m)<.45||(C=D,P={packet:u,token:L,caption:S.tokens[L]+" \xB7 "+S.label})}return P}function M(T){o.fillStyle="black",o.fillRect(0,0,512,2048),o.textAlign="center",o.textBaseline="middle",o.fillStyle="white";for(let[w,y]of T.entries()){let _=Array.from(y).slice(0,14).join(""),A=v(f).width,R=Math.min(448/1.66,124/A),C=Math.floor(.61*A*R);do o.font="600 "+C--+"px monospace";while(o.measureText(_).width>1.442*R&&C>10);o.fillText(_,256,128*w+64)}let S=o.getImageData(0,0,r.width,r.height).data;for(let w=0;w<a.length;w++)a[w]=S[w*4];l.needsUpdate=!0,d=T}function E(T){u=T;let S=T?.step;if(h.visible=!!S?.values.length,!h.visible)return;if(S!==f){f=S,S.tokens!==d&&M(S.tokens);let y=d.length,{pitch:_,width:A}=v(S),R=0;S.values.forEach((C,P)=>{let L=S.focus+P;if(!(L<S.skip)){s[0].setXYZW(R,_*(L-.5*(y-1)),A,L,+(L===y-1));for(let D=0;D<4;D++)s[D+1].setXYZW(R,...C.slice(4*D,4*D+4));R++}}),i.instanceCount=R;for(let C of s)C.needsUpdate=!0}let w=c.uniforms;T.sample||(w.height.value=Gu(T.x,T.step.source)),T.sample?w.launch.value.set(T.pose.x,T.pose.y,T.pose.z,1):w.launch.value.setScalar(0),w.fade.value=T.sample?T.fade:1-me.smoothstep(T.x,12.38,13.42),w.burst.value=1-T.phase,w.ghost.value=T.guided?0:1,w.follow.value=T.follow?1:0}return{carry:E,pick:b}}function K1(n,t,e,i,s,r,o,a,l){let c=new en(1,1,{depthTexture:new Ws(1,1,Si)}),h=new en(1,1,{depthBuffer:!1}),f=new en(1,1,{depthBuffer:!1}),d=new en(1,1,{depthBuffer:!1}),u=new en(1,1,{depthBuffer:!1}),g=G1(t,l.plane),x={...g.uniforms,twin:{value:0},district:{value:new k},districtSize:{value:new k},reading:{value:new zt},held:{value:d.texture},blend:{value:1},source:{value:c.texture},rowScope:o,focal:{value:a},rise:{value:r},selection:{value:s},depthMap:{value:c.depthTexture},bloom:{value:h.texture},atmosphere:{value:f.texture},focus:{value:35},pixel:{value:new zt},clock:{value:0},sweep:{value:-60},inPass:{value:0},fillKV:{value:new k},addressing:{value:new k},projecting:{value:-1},addAt:{value:-100},plane:{value:0},eye:{value:e.matrixWorld},projectInv:{value:e.projectionMatrixInverse},still:{value:d.texture},resolution:{value:new zt}},m=new Jn(2,2);function p(kt){return new fe(m,new pe({uniforms:x,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 v;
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
 ${kt}`}))}let v=p(W1),b=p(X1),M=p(q1);M.frustumCulled=!1;let E=` if(sweep>-40.){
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
`,T=p(`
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
 }`);T.frustumCulled=v.frustumCulled=b.frustumCulled=!1;let S=p(`
 uniform sampler2D held;
 uniform float blend;
 void main(){
 vec3 c=texture2D(still,v).rgb;
 if(blend<1.)c=mix(texture2D(held,v).rgb,c,blend);
 ${E}
 gl_FragColor=vec4(c,1.);
 }`);S.frustumCulled=!1;let w=new zs,{carry:y,pick:_}=Y1(w,x),A=Mp(w,x),R=new de,C=new pe({uniforms:x,transparent:!0,depthWrite:!1,depthTest:!1,blending:En,vertexShader:`${Ip}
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
 if(inPass>0. && (path.x==1. || path.x==-1. || path.x==5.)){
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
 else if(path.x==2.){p.y+=phase*path.y;}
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
 }`}),P,L=V1(w,C),D=new Zn(R,C);D.frustumCulled=!1,w.add(D);let F=!0,N=!1,z=0,V=!1,X=1/0,Z=1,at=!0,gt=0,ct=e1(),J=new oe,tt=new oe;function St(kt,xt){kt.dispose();for(let[jt,ge,ue]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])kt.setAttribute(jt,new ne(xt.flatMap(B=>B.slice(ue,ue+ge)),ge))}let bt;function wt(kt,xt){if(bt&&(w.remove(bt),bt.geometry.dispose(),bt=null),!kt?.length)return;let jt=new de;St(jt,kt),bt=new Zn(jt,C),bt.matrixAutoUpdate=!1,bt.frustumCulled=!1,bt.matrix=xt.matrix,w.add(bt)}function Q(kt,xt,jt,ge,ue){P=ue,x.addressing.value.set(qa(ge).pitch,xt,Math.max(1,ge.width/8)),g.reset(),x.twin.value=jt?1:0,X=42e4-Math.max(0,xt-8)*14500,St(R,kt),F=!0}let ft=new zt,O=!0,Tt=0,At=0;function Dt(kt,xt,jt){if(jt){let ge=x.sweep.value;x.sweep.value=-50,u.setSize(c.width,c.height),n.setRenderTarget(u),n.render(T,e),n.setRenderTarget(null),x.sweep.value=ge,x.held.value=u.texture,Tt=210,At=kt}Tt>0&&(Tt=xt?0:Math.max(0,Tt-Math.min(34,kt-At)),At=kt,x.blend.value=1-me.smoothstep(Tt,0,210),Tt||(x.held.value=d.texture,u.setSize(1,1)))}function Rt(kt,xt,jt,ge,ue,B,I,$){y(A($)??I),x.inPass.value=I?1:0,L(I,P);let et=!tt.equals(e.projectionMatrix);for(let $t=0;$t<16&&!et;$t++)et=Math.abs(J.elements[$t]-e.matrixWorld.elements[$t])>1e-10;et&&(tt.copy(e.projectionMatrix),J.copy(e.matrixWorld)),at&&(Z=ct.observe(kt-gt,et&&V,B)),gt=kt,N?(z=0,N=!1):et&&(z=kt+160);let lt=kt<z;n.getSize(ft);let it=ft.x*ft.y*ue*ue,qt=lt&&Z<.8,Et=at&&Z<.62?Math.min(Z,Math.max(.38,Math.sqrt(X/it))):Z,Gt=qt&&at&&B&&it>56e4;Dt(kt,et||F,V&&!lt&&Z<.8&&!et&&!F);let Jt=Gt?ue*Et:ue;n.getPixelRatio()!==Jt&&(n.setPixelRatio(Jt),F=!0);let pt=n.getDrawingBufferSize(x.resolution.value),Nt=xt==null?-50:-14+xt*28;if(x.sweep.value=Nt,x.plane.value=jt,I&&x.fillKV.value.set(Mo(I,0),Mo(I,1),Mo(I,2)),x.projecting.value=I?.step.section==="KV cache"?I.step.layer:-1,x.addAt.value=I&&!I.step.source&&I.step.section==="Residual"?I.step.x:-100,et||F||lt!==V||qt&&xt!=null){let $t=lt?Gt?1:Et:Math.max(1,Math.min(1.55,Math.sqrt(26e5/(pt.x*pt.y)))),j=Math.ceil(pt.x*$t),rt=Math.ceil(pt.y*$t);c.setSize(j,rt),d.setSize(Gt?1:Math.min(j,pt.x),Gt?1:Math.min(rt,pt.y)),h.setSize(Math.ceil(j/6),Math.ceil(rt/6)),x.pixel.value.set(1/j,1/rt),x.focus.value=e.position.distanceTo(i.target);let Pt=Math.max(a.y,Math.min(1,r.x+r.y+r.z),x.reading.value.y);g.render(n,e,ge,j,rt,1-Pt,qt,B),ge(rt,qt),n.setRenderTarget(c),n.render(t,e),n.setRenderTarget(h),n.render(v,e),f.setSize(h.width,h.height),n.setRenderTarget(f),n.render(M,e),Gt||(n.setRenderTarget(d),n.render(qt?T:b,e)),n.setRenderTarget(null),F=!1,V=lt}qt&&!Gt&&(x.sweep.value=-50),x.clock.value=kt*.001,n.render(Gt?T:S,e),x.sweep.value=Nt,n.autoClear=!1,n.render(w,e),n.autoClear=!0,qt&&B&&O&&(O=!1,n.getContext().flush())}return{pick:_,load:Q,packets:wt,render:Rt,release(){H1([t,w,v,M,b,T,S],[c,h,f,d,u,g.target])},restore(){O=!0,g.reset(),x.held.value=d.texture,x.blend.value=1,Tt=z=gt=0,V=!1,F=!0,u.setSize(1,1)},refresh(kt=!1){kt&&(N=!0),F=!0},locate(kt){kt?(x.district.value.set(kt.x,kt.y,kt.z),x.districtSize.value.set(...kt.size)):x.districtSize.value.setScalar(0),F=!0},reading(kt,xt){x.reading.value.set(kt,xt)},quality(kt,xt=!0){at=xt,Z=ct.reset(kt),F=!0}}}var Z1={type:"change"},Xu={type:"start"},J1={type:"end"},Nl=new Hi,j1=new Yn,Q6=Math.cos(70*me.DEG2RAD),Je=new k,Cn=2*Math.PI,Ae={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wu=1e-6,Fl=class extends sa{constructor(t,e=null){super(t,e),this.state=Ae.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ms.ROTATE,MIDDLE:ms.DOLLY,RIGHT:ms.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Ke,this._lastTargetPosition=new k,this._quat=new Ke().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fi,this._sphericalDelta=new fi,this._scale=1,this._panOffset=new k,this._rotateStart=new zt,this._rotateEnd=new zt,this._rotateDelta=new zt,this._panStart=new zt,this._panEnd=new zt,this._panDelta=new zt,this._dollyStart=new zt,this._dollyEnd=new zt,this._dollyDelta=new zt,this._dollyDirection=new k,this._mouse=new zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ex.bind(this),this._onPointerDown=tx.bind(this),this._onPointerUp=nx.bind(this),this._onContextMenu=lx.bind(this),this._onMouseWheel=rx.bind(this),this._onKeyDown=ox.bind(this),this._onTouchStart=ax.bind(this),this._onTouchMove=cx.bind(this),this._onMouseDown=ix.bind(this),this._onMouseMove=sx.bind(this),this._interceptControlDown=hx.bind(this),this._interceptControlUp=ux.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Z1),this.update(),this.state=Ae.NONE}update(t=null){let e=this.object.position;Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===Ae.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Cn:i>Math.PI&&(i-=Cn),s<-Math.PI?s+=Cn:s>Math.PI&&(s-=Cn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Je.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Nl.origin.copy(this.object.position),Nl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Nl.direction))<Q6?this.object.lookAt(this.target):(j1.setFromNormalAndCoplanarPoint(this.object.up,this.target),Nl.intersectPlane(j1,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Wu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wu||this._lastTargetPosition.distanceToSquared(this.target)>Wu?(this.dispatchEvent(Z1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Cn/60*this.autoRotateSpeed*t:Cn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){this.screenSpacePanning===!0?Je.setFromMatrixColumn(e,1):(Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je)),Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Je.copy(s).sub(this.target);let r=Je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function tx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function ex(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function nx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(J1),this.state=Ae.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ix(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ae.DOLLY;break;case ms.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ae.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ae.ROTATE}break;case ms.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ae.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ae.PAN}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(Xu)}function sx(n){switch(this.state){case Ae.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ae.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ae.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function rx(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ae.NONE||(n.preventDefault(),this.dispatchEvent(Xu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(J1))}function ox(n){this.enabled!==!1&&this._handleKeyDown(n)}function ax(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ae.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ae.TOUCH_PAN;break;default:this.state=Ae.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ae.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ae.TOUCH_DOLLY_ROTATE;break;default:this.state=Ae.NONE}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(Xu)}function cx(n){switch(this._trackPointer(n),this.state){case Ae.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ae.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ae.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ae.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ae.NONE}}function lx(n){this.enabled!==!1&&n.preventDefault()}function hx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ux(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Wt=(...n)=>new k(...n),Hn=["#50f6e3","#66bcff","#c894ff","#ff84bd"],{sin:kl,cos:g9,PI:qu}=Math;function $1(n){let t=new jc({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"}),e=t.getContext(),i=e.getExtension("WEBGL_debug_renderer_info"),s=i&&/SwiftShader|llvmpipe/i.test(e.getParameter(i.UNMASKED_RENDERER_WEBGL)),r=new zs,o=new tn(42,1,.09,180);r.background=new mt("#040813"),r.fog=new Vo("#061024",.013);let a=new Fl(o,n);a.enableDamping=!0,a.dampingFactor=.13,a.minDistance=.65,a.maxDistance=139,a.zoomToCursor=!0;let l=new Wr(13036287,2.15);l.position.set(-6,14,5);let c=new Wr(9796351,2.6);c.position.set(4,2,-7),r.add(l,c,new ta(10141695,4531830,1.65));let h=new de,f=[];for(let j=0;j<5400;j++)f.push(...Wt(Math.random()-.5,Math.random()-.5,Math.random()-.5).setLength(24+Math.random()*56).toArray());h.setAttribute("position",new ne(f,3)),r.add(new Zn(h,o1()));let d=a1(r),u,g="Auto",x=0,m=0,p;function v(){let j=innerWidth,rt=innerHeight;if(x===0){o.clearViewOffset();return}let Pt=j<=760,G=j>=1210?172:0,ht=400+j*.02,dt=j-ht-G,_t=Pt?.82:Math.max(.4,Math.min(.92,dt/(j*.63))),ot=me.lerp(1,_t,x),nt=Pt?0:(ht-G)*.5,Ft=Pt?.25*rt:0;o.setViewOffset(j*ot,rt*ot,(ot-1)*j/2+nt*x,(ot-1)*rt/2+Ft*x,j,rt)}function b(j,rt,Pt=!1){if(+j!==m&&(m=+j,p={from:x,start:rt}),!p)return;let G=Pt||matchMedia("(prefers-reduced-motion: reduce)").matches?1:me.smoothstep(rt-p.start,0,550);x=me.lerp(p.from,m,G),v(),G>=1&&(p=null)}function M(){return t1(innerWidth,innerHeight,devicePixelRatio,g,s,t.capabilities.maxTextureSize)}function E(){let j=innerWidth,rt=innerHeight;o.aspect=j/rt,v(),t.setPixelRatio(M()),t.setSize(j,rt,!1)}E();function T(j=Wt(),rt,Pt=!1){rt??=Wt(...Ma(innerWidth,innerHeight).offset),a.enableDamping=!1,a.update(),a.enableDamping=!0,u={start:performance.now(),from:a.target.clone(),a:o.position.clone().sub(a.target),target:j,offset:rt},(Pt||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(o.position.copy(j).add(rt),a.target.copy(j),u=null,a.update())}a.addEventListener("start",()=>u=null),T(Wt(...Ma(innerWidth,innerHeight).target),null,!0);let S=new on,w=new Jn(2,2),y=s1(),_=Qp(),A=n1(),R=r1(),C=new On,P=new pe({uniforms:{haze:{value:r.fog.color},density:{value:r.fog.density}},vertexColors:!0,vertexShader:`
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
     void main(){gl_FragColor=vec4(mix(haze,radiance,exp(-distanceFog*distanceFog)),1.);}`}),L=new On({transparent:!0,opacity:.12,depthWrite:!1,blending:En}),D=new Jn,F=new pe({transparent:!0,depthWrite:!1,blending:En,vertexShader:"varying vec2 v;varying vec3 tint;void main(){v=uv-.5;tint=instanceColor;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*instanceMatrix[0][0]*smoothstep(1.,7.,-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 v;varying vec3 tint;void main(){float a=max(0.,1.-2.*length(v));gl_FragColor=vec4(tint,a*a*a*.36);}"}),N=new k,z=new k(0,-1,-1),V={value:-1},X=new k,Z=K1(t,r,o,a,z,N,V,X,d),at=L1(r,Z,X,z,N);Z.quality(s?.58:1);let gt,ct=O1(z,N,V,s),J=F1(z),{path:tt,line:St}=ct,bt=Pl(),wt=bt.plaque,Q=[],ft=[],O,Tt=-1,At=new us,Dt=new oe,Rt=[];function kt(j,rt,Pt=o){if(Rt.length){At.setFromProjectionMatrix(Dt.multiplyMatrices(Pt.projectionMatrix,Pt.matrixWorldInverse));for(let G of Rt)G(At,Pt.position,rt?.32*2/(j*Pt.projectionMatrix.elements[5]):0)}}let xt=new Wo(new Yo(new on(1,1,1)),new Hs({color:"#fffdee"}));xt.visible=!1;let jt=new Hr(new de().setAttribute("position",new rn(new Float32Array(102),3)),new Hs({color:"#fff1ae"}));jt.frustumCulled=!1,jt.visible=!1,r.add(xt,jt);function ge(j=-1){let rt=!!ft[j];if(j=rt?j:-1,j!==Tt){if(Tt=j,rt){let{x:Pt,z:G,height:ht}=ys(j,ft,O),dt=(j-(ft.length-1)/2)*6.14/ft.length,_t=jt.geometry.getAttribute("position"),ot=12.057;_t.setXYZ(0,ot,2.35,dt),_t.setXYZ(1,ot,2.35,dt-.145),_t.setXYZ(2,ot,-2.35,dt-.145),_t.setXYZ(3,ot,-2.35,dt+.145),_t.setXYZ(4,ot,2.35,dt+.145);let nt=Wt(ot,2.35,dt),Ft=Wt(Pt,ht-2.37+.45,G),Ct=Math.max(nt.y,Ft.y)+1,Xt=new Gi(nt,Wt(ot+.2,Ct,dt),Wt(Pt,Ct,G),Ft);for(let Yt=0;Yt<=28;Yt++){let Me=Xt.getPoint(Yt/28);_t.setXYZ(Yt+5,Me.x,Me.y,Me.z)}_t.needsUpdate=!0,xt.position.set(Pt,-2.16+ht*.5,G),xt.scale.set(.93,ht+.6,1.13)}(rt||xt.visible)&&Z.refresh(),xt.visible=jt.visible=rt}}function ue(j){d(j),Q=[],Rt=[],ft=j.ranking,O=j.heightScale,ge(),bt.begin(),A.begin(),ct.begin();let rt=[],Pt=jp(ct.visible,z,N),G=3299394;function ht(){return G=Math.imul(G,1664525)+1013904223>>>0,G/4294967296}function dt(Ot,Bt,ae,Qt,Kt,Re,xe,U=0,K=-1,q=-1){rt.push([Ot,Bt,ae,Qt,Kt,Re,ht(),...new mt(xe).toArray(),U,K,q])}for(let Ot=0;Ot<580;Ot++)dt(ht()*38-19,ht()*10-5,ht()*12-6,3,0,.08,Hn[Ot%4]);let _t=(Ot,Bt,ae,Qt,Kt,Re,xe,U,K=0,q=j.tokens.length-1,Y="",W=-1,st=-1)=>{Q.push({box:new Le().setFromCenterAndSize(Wt(ae,Qt,Kt),Wt(Re,xe,U)),section:Ot,l:Bt,head:K,token:q,caption:Y,rank:W,key:st})};gt&&(r.remove(gt),gt.traverse(Ot=>{Ot.isInstancedMesh?Ot.dispose():Ot.isMesh&&Ot.geometry.dispose()})),gt=new ui,r.add(gt);let ot=new Map,nt=new Xe;function Ft(Ot,Bt,ae,Qt,Kt,Re,xe,U,K,q){nt.position.set(ae,Qt,Kt),nt.scale.set(Re,xe,U),nt.rotation.set(0,0,0),q&&nt.quaternion.copy(q),nt.updateMatrix();let Y=Ot.uuid+Bt.uuid;ot.has(Y)||ot.set(Y,{geo:Ot,mat:Bt,items:[]}),ot.get(Y).items.push([nt.matrix.clone(),new mt(K)])}let Ct=(Ot,Bt,ae,Qt,Kt,Re,xe,U=y)=>Ft(S,U,Ot,Bt,ae,Qt,Kt,Re,xe),Xt=(...Ot)=>Ct(...Ot,C),Yt=(Ot,Bt,ae,Qt,Kt)=>Ft(D,F,Ot,Bt,ae,Qt,Qt,Qt,Kt),Me=(Ot,Bt,ae,Qt,Kt)=>Ft(w,R,Ot,Bt,ae,Qt,Qt,Qt,Kt),Ee="#233653",fn="#0d192f",Se=Hn[0],Ln=Hn[1],es=Hn[2],xr="#ffbd62",Ye=j.tokens.length,Ue=Ot=>(Ot-(Ye-1)/2)*Math.min(.94,6/Ye);for(let Ot=0;Ot<200;Ot++)dt(0,.29*kl(Ot),Ue(Ot%Ye),0,0,.11+.006*(Ot%9),Ot%3?Se:"#ffffff");i1(it,Ct,Xt);function Li(Ot,Bt){A.add(Ot,Bt);for(let ae of[-1,1])Yt(Ot,2.51,ae*3.26,1.94,Bt);Ct(Ot,0,0,.03,5.6,6.8,Bt,L)}function yr(Ot,Bt,ae){Ct(Ot,-3.12,0,Bt,.42,7.65,fn),Ct(Ot,-3.39,0,Bt*.93,.19,7.35,Ee);for(let Kt of[-1,1])Xt(Ot,-3.09,3.84*Kt,Bt,.042,.04,ae),Xt(Ot+Kt*Bt/2,-3.1,0,.046,.056,7.6,ae);let Qt=new mt(ae).multiplyScalar(.47);for(let Kt=0;Kt<7;Kt++){let Re=(Kt-3)*1.035;Ct(Ot,-2.89,Re,Bt*.95,.072,.997,Ee);for(let xe of[-1,1])Ct(Ot+Bt*.435*xe,-2.851,Re,.065,.026,.794,fn),Xt(Ot+Bt*.435*xe,-2.832,Re,.034,.013,.44,Qt)}for(let Kt of[-1,1]){Ct(Ot+Bt*.5*Kt,-3.11,0,.11,.34,7.3,Ee),Xt(Ot+Bt*.5*Kt+.061*Kt,-3.12,0,.014,.04,7.24,ae);for(let Re of[-1,1]){let xe=Ot+Kt*Bt*.343,U=Re*2.92;Ct(xe,-3.88,U,Bt*.22,1,1.1,fn),Ct(xe,-4.28,U,Bt*.26,.29,1.41,Ee),Ct(xe,-3.72,U,Bt*.247,.145,1.26,Ee),Xt(xe,-4.12,U,Bt*.249,.05,1.33,Qt);for(let K=0;K<4;K++)Xt(xe+(K-1.5)*Bt*.034,-3.949,U+Re*.56,.064,.179,.021,Qt)}}}$p(j,{box:Ct,led:Xt,path:tt,seed:dt,zone:_t}),yr(-12.6,4.4,Se),Li(-10.75,Se),Ct(-12.99,-2.62,0,3.08,.43,6.65,fn),Ct(-12.99,-2.41,0,2.96,.16,6.4,Ee),Ct(-12.99,-.934,0,2.93,.16,6.48,Ee),Xt(-12.99,-1.03,0,2.92,.037,6.44,Se);for(let Ot of[-1,1]){Ct(-12.99,-1.68,Ot*3.04,2.8,1.46,.31,fn);for(let Bt=0;Bt<7;Bt++)Xt(-14.4,-2.11+Bt*.132,Ot*3.04,.02,.046,.265,Se)}if(j.input.forEach((Ot,Bt)=>{Ct(-12.98,-1.72,Ue(Bt),2.57,1.17,Math.min(.68,4.81/Ye),fn),Xt(-14.28,-1.72,Ue(Bt),.05,.89,Math.min(.072,1/Ye),Se),Xt(-12.99,-.77,Ue(Bt),2.54,.08,Math.min(.49,4.21/Ye),Se);let ae=Math.min(.65,4.8/Ye);_t("Input",0,-13,0,Ue(Bt),2.8,1.6,ae,0,Bt,j.tokens[Bt]),wt(Array.from(j.tokens[Bt]).slice(0,14).join(""),Se,-13,.79,Ue(Bt),2.33,ae*.9,"up"),Ct(-13,0,Ue(Bt),2.72,1.42,ae,fn),Xt(-13,.735,Ue(Bt),2.73,.05,ae*.36,Se);for(let Qt=0;Qt<7;Qt++)Xt(-14.2+Qt*.39,.73,Ue(Bt),.051,.04,ae*.98,Se);for(let Qt=0;Qt<4;Qt++)Xt(-13,Qt*.3-.4,Ue(Bt)+ae*.51,2.56,.032,.022,Se);Ot.forEach((Qt,Kt)=>Xt(-14.38,Kt%8*.15-.5,Ue(Bt)+(Kt<8?-1:1)*ae*.22,.04,.095,ae*.3,new mt(Se).multiplyScalar(.38+Qt*.19))),Yt(-13,.85,Ue(Bt),2.5,Se);for(let Qt=0;Qt<5;Qt++){let Kt=(Qt-2)*.12;Xt(-.7,Kt,Ue(Bt)+.06*kl(Qt),25,.018,.018,[Se,Ln,"#ffffff",es,Ln][Qt])}}),j.cfg.position!=="None")for(let Ot=0;Ot<(j.cfg.position==="RoPE"?2:1);Ot++)tt(ae=>Wt(-12+ae*1.8,.95+.52*kl(ae*qu*5+Ot*qu),6*ae-3),96,.045,Ot?Se:Ln);j.layers.forEach(({rows:Ot,cache:Bt,store:ae},Qt)=>{let Kt=-9.6+Qt*7;yr(Kt+2.9,6.62,Ln),wt("0"+(Qt+1)+" / "+j.cfg.attention,Ln,Kt+1.4,-3.11,3.88,2.43,.34),wt(j.cfg.norm,Se,Kt-.24,2.92,0,2.2,.24,"left"),wt("KV \xB7 "+j.cfg.precision,Ln,Kt+1.74,-1.685,4.49,1.92,.25),wt("MASK",Se,Kt+1.84,2.99,3.57,1.5,.3),wt(j.cfg.mlp,es,Kt+4.88,-3.11,3.88,2.4,.34);for(let q=0;q<3;q++)wt(["GATE","UP","DOWN"][q],es,Kt+4.1+q*.87,-2.56,3.36,.82,.24);Li(Kt,j.cfg.norm==="RMSNorm"?Ln:Se),_t("Normalization",Qt,Kt,0,0,.4,6.2,7.1),_t("Normalization",Qt,Kt+3.42,0,0,.4,6.2,7.1),_t("Feed-forward",Qt,Kt+5,0,0,2.68,6.45,6.6,0,Ye-1,j.cfg.mlp==="MoE"?"Expert "+(Ot.at(-1).expert+1):"SwiGLU"),_t("Residual",Qt,Kt+1.7,0,0,2.94,.82,6.3),_t("Attention",Qt,Kt+1.7,-2.38,0,2.94,.88,6.3,0,Ye-1,"KV cache"),_t("Attention",Qt,Kt+1.87,1.98,3.55,1.55,1.55,.14,0,Ye-1,"Mask");for(let q=0;q<4;q++){let Y=Kt+.55+q*.72;_t("Attention",Qt,Y,3.43,0,.7,5.92,6.3,q,Ye-1,"Head "+(q+1))}Li(Kt+3.42,es);for(let q=0;q<3;q++){let Y=[Bt.at(-1).Q,Bt.at(-1).K,Bt.at(-1).V][q],W=-.57-q*.36;Y.forEach((st,yt)=>{let It=Kt+.8+yt*.64;Ct(It,W,0,.55,.28,6.4,Ee),st.forEach((vt,Lt)=>Xt(It-.18+Lt*.12,W,3.22,.095,.2,.04,new mt(Hn[yt]).multiplyScalar(.5+.4*Math.tanh(vt))))})}let Re=Bt[0].latent?1:j.groups,{depth:xe,pitch:U}=qa(ae);for(let q=0;q<Re;q++){let Y=Kt+1.7+.64*(q-(Re-1)/2),W=3.67+xe+(ae.pages.length>1?.15:0);for(let st of[-1,1])Ct(Y+st*.283,-2.47,3.67+xe*.5,.038,1.31,xe+.06,Ee),dt(Y+st*.237,-2.97,W+.062,-7,U,Qt,Se)}Ct(Kt+1.7,-2.3,3.57,2.88,1.58,.11,fn);for(let q of[-1,1])Xt(Kt+1.7+q*1.42,-2.32,4.12,.04,1.6,.05,Ln);for(let q=0;q<3;q++)wt(["Q","K","V"][q],Hn[q],Kt+.29,-.57-q*.36,3.36,.32,.28);Ot.forEach((q,Y)=>{q.heads.forEach(({weights:W},st)=>{let yt=Kt+.55+st*.72,It=Hn[st];Me(yt,.62,Ue(Y),.087,It),tt(vt=>Wt(yt,.62+.005*vt,Ue(Y)),1,.032,new mt(It).multiplyScalar(.43),{l:Qt,head:st,stem:!0}),dt(yt,.62,Ue(Y),6,0,.33,It,1+Qt*4+st,Y),W.forEach((vt,Lt)=>{if(!vt)return;let Zt=qp(yt,Ue(Lt),Ue(Y));Pt.register("self",Qt,st,Y,Lt,vt,It,Zt);let Ut=new mt(It).multiplyScalar(.13+1.37*vt);Y!==Lt&&dt(yt,.62,Ue(Lt),1,Ue(Y),.4+vt*.52,It,1+Qt*4+st,Y,Lt);let te=Y===Lt?16:Ye>9?14:28;tt(Y===Lt?Zt:ce=>Zt(ce+.075*kl(2*qu*ce)),te,.019+.074*vt,Ut,{section:"Attention",l:Qt,head:st,token:Y,key:Lt,caption:"Head "+(st+1)+" \xB7 "+j.tokens[Y]+" \u2192 "+j.tokens[Lt]+" \xB7 "+(vt*100).toFixed(2)+"%"})})});for(let W=0;W<(j.cfg.attention==="MLA"?1:j.groups);W++){let st=Bt[Y].latent||Bt[Y].K[W],yt=Kt+1.7+.64*(W-(Re-1)/2),It=Math.floor(Y/ae.pageSize),vt=3.67+xe/2+It%2*.15,Lt=-2.97+Y*U,Zt=vt+xe/2+.012;Ct(yt,Lt,vt,.51,U*.82,xe,Ee);let Ut=(te,se,ce,ve)=>Xt(yt+te,Lt,Zt,se,U*.593,.023,new mt(ve).multiplyScalar(.178+.87*Math.tanh(Math.hypot(...ce)/2)));Bt[Y].latent?Ut(0,.411,st,xr):(Ut(-.109,.19,st,"#50d3ff"),Ut(.109,.19,Bt[Y].V[W],"#c787ff")),Y<j.reuse&&Xt(yt,Lt,Zt+.017,.023,U*.706,.018,Se),_t("KV cache",Qt,yt,Lt,Zt,.507,U*.994,.053,Bt[Y].latent?0:W*4/j.groups,Y,(Bt[Y].latent?"Latent":"KV "+(W+1))+" \xB7 T"+(Y+1)+" \xB7 P"+(It+1)+(Y<j.reuse?" \xB7 Reused":"")),j.cfg.layout==="Paged"&&Y%4===0&&Xt(yt,Lt-U*.51,vt,.56,.028,xe+.04,Hn[It]),Ct(yt,-2.38,Ue(Y),.53,xe,Math.min(.78,4.9/Ye),fn),st.forEach((te,se)=>Xt(yt-.27,-2.38+(se-1.5)*xe*.22,Ue(Y),.03,.055,Math.min(.65,4.2/Ye),new mt(Ln).multiplyScalar(.6+.35*Math.tanh(te))))}});for(let q=0;q<4;q++)Yt(Kt+.55+q*.72,1,0,5,Hn[q]);let K=Ot.at(-1);j.cfg.mlp==="MoE"&&K.routing.forEach((q,Y)=>{let W=Kt+4+Y*.6,st=3.4+q*.9;Ct(W,st,2.5,.47,.34+q*1.8,.52,Ee),Xt(W,st,2.78,.39,.34+q*1.8,.035,Y===K.expert?xr:"#413963"),Y===K.expert&&St(Wt(Kt+3.6,.35,3),Wt(W,st,2.8),.065,xr)});for(let q=0;q<32;q++){let Y=(q%16-7.5)*.4,W=q<16?1:-1;for(let st=0;st<3;st++){if(st===2&&q>=16)continue;let yt=Kt+4.1+st*.87,It=[K.gate[q],K.up[q],K.down[q%16]][st],vt=.44+Math.abs(Math.tanh(It))*(st===2?1.6:2.9),Lt=W*(.48+vt/2),Zt=[es,"#985cff",Hn[3]][st];Ct(yt,Lt,Y,.46,vt,.29,Ee),Xt(yt-.24,Lt,Y,.035,vt,.095,Zt),Xt(yt,W*(.48+vt),Y,.46,.07,.29,Zt),st===0&&dt(yt-.25,W*.48,Y,2,vt*W,.42,Zt),q%4===0&&Yt(yt,W*1.5,Y,3,Zt)}}}),N1(j,{V:Wt,box:Ct,led:Xt,base:yr,arch:Li,glow:Yt,path:tt,plaque:wt,seed:dt,zone:_t,facadeGlass:_}),j.encoder&&z1(j,{register:Pt.register,V:Wt,frames:A,orb:Me,glass:L,box:Ct,led:Xt,glow:Yt,line:St,path:tt,plaque:wt,zone:_t,seed:dt,colors:Hn});for(let{geo:Ot,mat:Bt,items:ae}of ot.values()){if(s&&(Bt===y||Bt===C)){let Kt=new de,Re=[],xe=[],U=[],K=[],q=[],Y=[],W=Wt(),st=Wt(),yt=new ie;for(let[vt,Lt]of ae){let Zt=xe.length/3;if(yt.getNormalMatrix(vt),Ot===S){let Ut=vt.elements,te=new Le().setFromCenterAndSize(Wt(Ut[12],Ut[13],Ut[14]),Wt(Ut[0],Ut[5],Ut[10]));Re.push({bounds:te,offset:Y.length,plane:-1})}if(Bt===C&&Ot===S){let Ut=[vt.elements[0],vt.elements[5],vt.elements[10]],te=Math.min(...Ut);if(te<=.06){let se=Ut.indexOf(te)*8;Re.at(-1).plane=se/8;for(let ce=se;ce<se+8;ce++)xe.push(...W.fromBufferAttribute(Ot.attributes.position,ce).applyMatrix4(vt).toArray()),q.push(Lt.r,Lt.g,Lt.b);for(let ce=0;ce<12;ce++)Y.push(Ot.index.array[se*1.5+ce]-se+Zt);continue}}for(let Ut=0;Ut<Ot.attributes.position.count;Ut++){if(W.fromBufferAttribute(Ot.attributes.position,Ut),Bt===y){let te=vt.elements,se=te[0],ce=te[5],ve=te[10];Ut<8?K.push(W.z*ve,W.y*ce,ve*.5,ce*.5):Ut<16?K.push(W.x*se,W.z*ve,se*.5,ve*.5):K.push(W.x*se,W.y*ce,se*.5,ce*.5)}xe.push(...W.applyMatrix4(vt).toArray()),q.push(Lt.r,Lt.g,Lt.b),Bt===y&&U.push(...st.fromBufferAttribute(Ot.attributes.normal,Ut).applyNormalMatrix(yt).toArray())}if(Ot.index)for(let Ut of Ot.index.array)Y.push(Ut+Zt)}let It=Bt===C?lt.append(xe,q,Y):null;Y.length&&Kt.setIndex(Y);for(let[vt,Lt,Zt]of[["position",xe,3],["normal",It?.normalData??U,3],["section",K,4],["color",q,3]])Lt.length&&Kt.setAttribute(vt,new ne(Lt,Zt));Re.length&&Rt.push(D1(Kt,Re,It?.clip)),gt.add(new fe(Kt,Bt===C?P:y));continue}let Qt=new hs(Ot,Bt,ae.length);ae.forEach(([Kt,Re],xe)=>{Qt.setMatrixAt(xe,Kt),Qt.setColorAt(xe,Re)}),gt.add(Qt)}gt.add(bt.finish(),A.finish(),ct.finish(s?Rt:null),J.build(j)),Z.load(rt,j.tokens.length,j.encoder,j.layers[0].store,Pt),at.load(j)}let B=new ia,I=new hs(new Gr(.122),new qs({emissive:528937,shininess:16,specular:1316642}),256),$=new fe(new Gr(.235),new On({color:16777215,wireframe:!0}));$.visible=!1;let et,lt,it=[];function qt(j,rt){et=u1(j,rt,r,Z);let Pt=new Set;j.forEach(({point:G,stage:ht,bank:dt,rack:_t},ot)=>{let[nt,Ft,Ct]=G,Xt=rt[ht][2];I.setMatrixAt(ot,new oe().makeTranslation(nt,Ft,Ct)),I.setColorAt(ot,new mt(Xt).multiplyScalar(.58));let Yt=ht+"/"+dt;Pt.has(Yt)||(it.push({rack:_t,stage:ht,color:Xt}),Pt.add(Yt))}),s?lt=Jp(I,j.length):r.add(I),r.add($)}function Et(j,rt){o.updateMatrixWorld(),B.setFromCamera({x:j/innerWidth*2-1,y:1-rt/innerHeight*2},o);let Pt=Z.pick(B.ray);if(Pt)return Pt;let G=at.pick(B.ray);if(G)return G;let ht=et.pick(B.ray);if(ht)return ht;let dt=B.intersectObject(I,!1)[0];if(dt)return{entry:dt.instanceId};let _t=1/0,ot=null,nt=Wt(),Ft=[0,1,2].map(Yt=>{let Me=B.ray.clone();return Me.origin.y-=N.getComponent(Yt),Me}),Ct=new Set;for(let Yt of Q){let Me=Yt.caption.startsWith("Head "),Ee=Me?Ft[Yt.l]:B.ray;if(!Ee.intersectBox(Yt.box,nt))continue;let fn=nt.distanceTo(Ee.origin);if(Me){if(Math.floor((z.x-1)/4)===Yt.l&&z.x!==Yt.l*4+Yt.head+1)continue;Ct.add(Yt.l)}fn<_t&&(_t=fn,ot=Yt.caption==="Mask"?J.cellAt(Yt.l,nt):Yt)}let Xt=ot?.caption.startsWith("Head ")?1/0:_t;for(let Yt of Ct){let Me=ct.intersect(Ft[Yt],o.near,o.far,Xt,Yt);Me&&(ot=Me,Xt=Me.d)}return ct.crossHit(B.ray,o.near,o.far,Xt)??ot}let Gt;function Jt(j){j!==Gt&&Z.refresh(),Gt=j,et.mark(j),j&&$.position.set(...j.point)}let pt;function Nt(j=-1,rt=!1){let Pt=Wt();j>=0&&Pt.setComponent(j,da(innerWidth/innerHeight<.76)),rt||matchMedia("(prefers-reduced-motion: reduce)").matches?(pt=null,N.copy(Pt),Z.refresh()):Pt.equals(pt?.destination||N)||(pt={start:performance.now(),from:N.clone(),destination:Pt})}function $t(j,rt,Pt,G,ht){if(pt){let ot=me.smoothstep(j-pt.start,0,1100);N.lerpVectors(pt.from,pt.destination,ot),Z.refresh(),ot>=1&&(pt=null)}if(u){let{start:ot,a:nt,from:Ft,target:Ct,offset:Xt}=u,Yt=Math.min(1,Math.max(0,(j-ot)/1200)),Me=Yt*Yt*(3-2*Yt);a.target.lerpVectors(Ft,Ct,Me);let Ee=new Ke().setFromUnitVectors(nt.clone().normalize(),Xt.clone().normalize());o.position.copy(nt).applyQuaternion(new Ke().slerp(Ee,Me)).setLength(nt.length()*(1-Me)+Xt.length()*Me).add(a.target),Yt===1&&(u=null)}a.update(),o.updateMatrixWorld();let dt=Math.hypot(o.position.y,o.position.z);L.opacity=.019+.054*me.smoothstep(dt,1,9),at.animate(j);let _t=et.tick(o,j);$.visible=!!Gt&&!_t,Z.render(j,rt,Pt,kt,M(),s,G,ht)}return{interrupt(){u=null},scope(j){V.value!==j&&(V.value=j,Z.refresh())},locate:Tp(r,Z),gates:at.set,subject:at.subject,selectSource:at.source,selectChannel:at.channel,expand:Nt,selectEdge(j=-1,rt=-1,Pt=-1,G=-1){let ht=j<0||rt<0?0:j*4+rt+1;z.x===ht&&z.y===Pt&&z.z===G||(z.set(ht,Pt,G),at.edge(),Z.refresh())},compose:b,outline:ge,install:qt,dock(j,rt){et.show(j,rt)},pick:Et,highlight:Jt,frame:$t,build:ue,fly:T,resize(){E(),Z.refresh(matchMedia("(prefers-reduced-motion: reduce)").matches)},camera:o,controls:a,renderer:t,release:Z.release,recover(j){for(let rt of[u,pt,p])rt&&(rt.start+=j);at.delay(j),et.delay(j),Z.restore(),E()},quality(j){g=j,Z.quality(j==="Cinematic"?1:j==="Performance"?.54:s?.58:1,j==="Auto"),E()}}}function Q1(n,t){let e=new Set,i=0,s=[],r=0,o=(p,v,b)=>Math.min(b,Math.max(v,p)),a=p=>p.target.matches("input,select,textarea");function l(p,v){let b=h.querySelector("#packetLane");if(!b||h.hidden)return!1;v&&b.options.length>1&&(b.selectedIndex=o(b.selectedIndex+v,0,b.options.length-1),b.dispatchEvent(new Event("change")));let M=[...h.querySelectorAll("#flowCells button")],E=M.findIndex(S=>S.getAttribute("aria-pressed")==="true"),T=M[o(E+p,0,M.length-1)];if(T){p&&T.click(),T.focus({preventScroll:!0});let S=T.getBoundingClientRect();(S.top<h.querySelector(".row").getBoundingClientRect().bottom||S.bottom>h.getBoundingClientRect().bottom)&&T.scrollIntoView({block:"center",behavior:"instant"})}return!0}addEventListener("keydown",p=>{if(p.target.closest("dialog")||a(p)||p.metaKey||p.altKey||p.ctrlKey||p.defaultPrevented)return;let v=p.key.toLowerCase();if(v==="m"&&!p.repeat){p.preventDefault(),t.map();return}if(t.board()?.key(p.key)){p.preventDefault();return}if(v.startsWith("arrow")&&p.target.closest("#signal")&&l(+(v==="arrowright")-+(v==="arrowleft"),+(v==="arrowdown")-+(v==="arrowup"))){p.preventDefault();return}(v.startsWith("arrow")||"wasdqe".split("").includes(v))&&(p.preventDefault(),e.add(v)),!p.repeat&&(v==="home"&&t.home(),v==="i"&&t.inspect(),v==="t"&&t.tour(),(v==="["||v==="]")&&t.step(v==="["?-1:1))}),addEventListener("keyup",p=>e.delete(p.key.toLowerCase())),addEventListener("blur",()=>e.clear());let c=document.querySelector("#mini"),h=document.querySelector("aside"),f=document.querySelector("#cursor");c.onclick=p=>{if(!p.detail)return t.map();let v=c.querySelector("svg").getBoundingClientRect(),b=o((p.clientX-v.left)/v.width,0,1),M=o((p.clientY-v.top)/v.height,0,1),E=c.classList.contains("pair"),T=E?M<.37?"encoder":M<.6?"cross":null:null;t.jump(b*32-16,(E?M*2-1:M)*10-5,T)};let{camera:d,controls:u}=n,g=new fi,x=document.getElementById("snapshot");function m(p){if(x.open){e.clear();let P=navigator.getGamepads?.()?.find(Boolean)?.buttons.map(D=>D.pressed)??[];P[1]&&!s[1]&&x.close(),P[0]&&!s[0]&&document.activeElement?.click();let L=Number(P[13]&&!s[13])-Number(P[12]&&!s[12]);if(L){let D=[...x.querySelectorAll("button,input:not(:disabled)")];D[(D.indexOf(document.activeElement)+D.length+L)%D.length]?.focus()}s=P,i=p;return}let v=Math.min(.05,(p-i)/1e3);i=p;let b=navigator.getGamepads?.()?.find(Boolean),M=P=>Math.abs(b?.axes[P])>.18?b.axes[P]:0,E=P=>Number(e.has(P)),T=E("d")-E("a")+M(0),S=E("w")-E("s")-M(1),w=E("e")-E("q")+(b?.buttons[7]?.value||0)-(b?.buttons[6]?.value||0),y=E("arrowright")-E("arrowleft")+M(2),_=E("arrowdown")-E("arrowup")+M(3);if(b){let P=b.buttons.map(D=>D.pressed),L=D=>P[D]&&!s[D];if(L(2))t.map();else if(L(9))t.home();else if(t.board())t.board().pad(L);else if(!h.hidden&&h.querySelector("#matches")){if(L(1)&&t.close(),L(12)||L(13)||L(0)){let D=Array.from(h.querySelectorAll(".result")),F=D.indexOf(document.activeElement),N=L(0)?Math.max(F,0):F<0?0:o(F+(L(12)?-1:1),0,D.length-1);L(0)?D[N]?.click():D[N]?.focus()}}else{if(!h.hidden){if(h.querySelector("#packetLane")){let D=Number(L(15))-Number(L(14)),F=Number(L(13))-Number(L(12));(D||F)&&l(D,F)}else h.scrollTop+=((P[13]?1:0)-(P[12]?1:0))*v*415;h.querySelector(".neighbors")&&(L(14)||L(15))&&t.step(L(14)?-1:1)}if(L(0)){let D=h.hidden?null:h.querySelector("#source-record");D?(D.open=!D.open,D.open&&D.scrollIntoView({block:"center"})):!h.hidden&&h.querySelector("#resumeSignal")?h.querySelector("#resumeSignal").click():t.inspect()}L(1)&&t.close(),L(3)&&t.tour(),(L(4)||L(5))&&t.step(L(4)?-1:1)}s=P}else s=[];if(T||S||w||y||_){n.interrupt();let P=Wt(T,w,-S).applyQuaternion(d.quaternion).multiplyScalar(v*7);u.target.add(P),d.position.add(P),(y||_)&&(g.setFromVector3(d.position.clone().sub(u.target)),g.theta-=y*v*1.55,g.phi=o(g.phi+_*v*1.55,.025,Math.PI-.025),d.position.setFromSpherical(g).add(u.target)),u.update()}let A=!!(T||S||w||y||_);if(document.body.classList.contains("riding")||!h.hidden)return A;let R=u.target;r=Math.atan2(d.position.x-R.x,d.position.z-R.z)*180/Math.PI;let C="translate("+o(80+R.x*5,3,157)+" "+o(c.classList.contains("pair")?37.5+R.z*(25/11):25+R.z*5,3,47)+") rotate("+-r+")";return f.getAttribute("transform")!==C&&f.setAttribute("transform",C),A}return m}function tm(n,t="Forward pass"){let{cfg:e,tokens:i,ranking:s,layers:r,encoder:o}=n,a=o?_a(n,!0):[],l=_a(n),c=[...a,...l],h=[],f=0;function d(g,x,m,p,v,b,M){let E=c.slice(f,f+p);f+=p;let T=c[f];h.push({stage:g,title:x,caption:m,block:v,view:b,key:M,operations:E,next:T?.source===E.at(-1).source?T:null})}let u=g=>(100*g).toFixed(2)+"%";if(o){d(0,"Encode the source",o.tokens.length+" source tokens enter a bidirectional stack. Each token gets a 16-channel embedding. The decoder will read the encoded sequence after its own self-attention.",2,void 0,"source");for(let g=0;g<3;g++){let x=o.tokens.length-1,m=xi(n,!1,g,0,0,x),p=x===0?"There is only one source token, so it gets all the weight.":"The first query can read later tokens. In H1, source key "+(x+1)+" receives "+u(m.weights[x])+" of its attention.";d(0,"Encoder block "+(g+1),p+(g===2?" The final norm prepares the source memory.":" The weighted values feed the residual path and the gated MLP."),g===2?9:8,g+1,"encoder",x)}}d(1,"From words to vectors",(i.length===1?"One token enters.":i.length+" tokens enter in parallel.")+" Each lane carries a 16-channel embedding. "+(e.checkpoint==="Trained"?"This decoder learned from 76 short sentences.":"The decoder starts from seeded weights."),1),d(2,e.position,e.position==="RoPE"?"The input stays unchanged. Each attention block rotates query and key pairs so their dot products can depend on relative position.":e.position==="None"?"No position signal is added. The causal mask still limits each query to its prefix.":"Each channel adds a sinusoid to its embedding. Pairs of channels share a frequency, with a quarter turn between them.",1);for(let g=0;g<3;g++){let x=g+1,m=r[g].rows.at(-1),p=r[g].cache.at(-1).pre,v=m.heads[0],b=v.weights.indexOf(Math.max(...v.weights));if(d(3,e.norm+" gate",e.norm==="LayerNorm"?"The last token has mean "+p.mean.toFixed(3)+" and variance "+p.variance.toFixed(3)+". Center its channels and divide by \u221A(variance + \u03B5).":"The last token has RMS "+p.rms.toFixed(3)+". Scale each token by 1 / \u221A(mean square + \u03B5). The skip path keeps the original vector.",1,x),d(5,"Inside the KV vault",(e.attention==="MLA"?"A four-channel latent reconstructs each head\u2019s key and value.":e.attention+" stores "+n.groups+" key\u2013value "+(n.groups===1?"pair":"pairs")+" per token.")+" This block allocates "+r[g].store.bytes+" bytes in "+e.precision+". The next token can reuse these records.",1,x),d(4,"Four attention heads","Divide the dot products by \u221A4, mask "+(e.mask==="Causal"?"future positions":"future positions and keys outside the last four positions")+", then apply softmax. H1\u2019s strongest weight for the last query is "+u(v.weights[b])+" at K"+(b+1)+".",2,x,void 0,b),d(6,"Add the attention update","Project the four concatenated head outputs and add the result to the incoming stream. For the final token, channel 1 becomes "+m.selfResidual[0].toFixed(3)+".",1,x),o){let M=xi(n,!0,g,-1,0);d(4,"Cross-attention","The decoder reads the source memory. In H1 the final query gives source key "+(M.k+1)+" a weight of "+u(M.weights[M.k])+". Add the projected value mixture to the stream.",3,x,"cross",M.k)}d(7,e.mlp==="MoE"?"Route to expert "+(m.expert+1):"Expand and gate","Normalize again. Expand 16 channels to 32. Multiply SiLU(gate) by up, project down to 16"+(e.mlp==="MoE"?", scale by the selected router probability":"")+" and add the residual.",3,x)}if(d(8,"Predict the next token","Normalize the last state and project to logits. Softmax at temperature "+e.temperature.toFixed(2)+" gives \u201C"+s[0].token+"\u201D "+u(s[0].p)+". Finish to sample from all 19 words.",3),f!==c.length)throw new Error("Forward pass and tour disagree");return t==="Attention"?h.filter(g=>[2,3,4,5,6].includes(g.stage)&&(!g.block||g.block===1)):t==="Generation"?h.filter(g=>[1,5,7,8].includes(g.stage)&&(!g.block||g.block===3)):h}function fo(n,t){let e=n.operations,i=Math.min(.999999,Math.max(0,t))*e.length,s=Math.floor(i),r=e[s],o=e[s+1]||n.next||r,a=i-s;return{step:r,phase:a,guided:!0,x:r.x+a*(o.x-r.x)}}function em({model:n,fly:t,reset:e,release:i,complete:s,openTensor:r,closeTensor:o}){let a=P=>document.getElementById(P),l=typeof SpeechSynthesisUtterance=="function"&&window.speechSynthesis,c=[],h=0,f=0,d=0,u=!1,g=!1,x,m,p,v=0;function b(){!g||!l||(l.cancel(),l.paused&&l.resume())}function M(){if(!g||!l)return;l.cancel();let P=new SpeechSynthesisUtterance(c[h].title+". "+c[h].caption);P.lang="en-US",l.speak(P)}function E(){if(!c.length)return;let P=performance.now();if(m)return C(!0);u?(f=P-v,u=!1,g&&l.paused?l.resume():M()):(u=!0,g&&l.speaking&&l.pause()),a("pause").textContent=u?"Play":"Pause"}function T(P){if(P>=c.length){let D=c.at(-1).stage===8;S(),D&&s();return}b(),h=Math.max(0,P);let L=c[h];a("story").textContent=L.caption,a("storytitle").textContent=L.title,a("counter").textContent=h+1+" / "+c.length+(L.block?" \xB7 Block "+L.block:""),a("back").disabled=!h,a("next").textContent=h===c.length-1?"Finish":"Next \u2192",d=Math.max(6800,L.caption.split(" ").length*375),f=performance.now(),v=0,y(fo(L,0).step),t(L),u||M()}function S(){c.length&&(b(),m&&R(),c=[],p=null,x=null,a("narrator").hidden=!0,a("tour").textContent="Start tour",i())}function w(){e(),c=tm(n(),a("route").value),p=c.flatMap(P=>P.operations),u=matchMedia("(prefers-reduced-motion: reduce)").matches,a("pause").textContent=u?"Play":"Pause",a("narrator").hidden=!1,a("tour").textContent="End tour",T(0)}function y(P){if(x===P)return;x=P;let D=P.values.at(-1)||(P.label==="Logits"?n().logits:n().probabilities);a("operation").textContent=P.label.split(" \xB7 ").slice(P.source?1:0).join(" \xB7 ").replace(/^Block \d · /,""),a("operation").title=P.label;let F=a("traceValues");F.replaceChildren();for(let N of D){let z=document.createElement("i");z.style.backgroundColor=N<0?"#ff558e":"#50f9d7",z.style.opacity=.26+.74*Math.abs(Math.tanh(N)),z.style.height=(.38+.62*Math.abs(Math.tanh(N)))*100+"%",F.append(z)}}function _(){if(c.length){if(m)return C(!0);u||E(),a("narrator").inert=!0,m=r(A,()=>C(!0)),t(c[h]),m(fo(c[h],v/d),p,n())}}function A(P){let L=fo(c[h],v/d).step,D=p[p.indexOf(L)+P];if(!D)return;let F=c.findIndex(V=>V.operations.includes(D));F!==h&&T(F);let N=c[h].operations;v=(N.indexOf(D)+.35)*d/N.length;let z=fo(c[h],v/d);y(z.step),m(z,p,n())}function R(){m=null,o(),a("narrator").inert=!1}function C(P=!1){m&&(R(),t(c[h]),P&&E(),a("pause").focus({preventScroll:!0}))}return a("tourActivity").onclick=_,a("route").onchange=w,a("tour").hidden=!1,a("tour").onclick=()=>c.length?S():w(),a("back").onclick=()=>T(h-1),a("next").onclick=()=>T(h+1),a("pause").onclick=E,a("voice").hidden=!l,a("voice").onclick=()=>{g&&b(),g=!g,a("voice").setAttribute("aria-pressed",g),g&&M()},{end:S,pause:E,active:()=>c.length>0,reading:()=>!!m,inspect:_,back:C,step:P=>m?A(P):T(h+P),refocus(){t(c[h]),m?.highlight?.()},delay(P){c.length&&!u&&(f+=P)},tick(P){if(!c.length||(P-f>=d&&!u&&(!g||!l?.speaking)&&T(h+1),!c.length))return null;u||(v=Math.max(0,Math.min(d,P-f)));let L=v/d,D=fo(c[h],L);y(D.step);let F="scaleX("+L+")";return a("stopProgress").style.transform!==F&&(a("stopProgress").style.transform=F),D}}}var Ie=n=>n===-1/0?"\u2212\u221E":n.toFixed(4);function Ht(n,t,e=-1){return"<dt>"+n+'</dt><dd class="tensor">'+t.map((i,s)=>"<span "+(e===s?'class="term" ':"")+'title="['+s+"] "+i+'" style="background:rgba('+(i>=0?"52,220,194":"229,112,168")+","+(.08+.36*Math.abs(Math.tanh(i)))+')">'+Ie(i)+"</span>").join("")+"</dd>"}function po(n,t){return"<dt>"+n+"</dt><dd>\u03BC "+Ie(t.mean)+" \xB7 \u03C3\xB2 "+Ie(t.variance)+" \xB7 RMS "+Ie(t.rms)+"</dd>"+Ht("Normalized",t.output)}function nm(n,t,e=0,i=n.tokens.length-1,s=0,r="Attention",o=-1,a=()=>{},l=()=>{},c=()=>{},h=()=>{},f=()=>{}){let d=["Input","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Quantization","Training",...n.encoder?["Encoder","Cross-attention"]:[]];t("Tensor inspector",'<div class="pickers"><select id="layer" aria-label="Block"></select><select id="token" aria-label="Token"></select><select id="head" aria-label="Head"></select></div><select id="section" aria-label="Operation"></select><select id="sourceToken" aria-label="Source token" hidden></select><select id="originKey" aria-label="Source key" hidden></select><select id="candidate" aria-label="Predicted token" hidden></select><select id="scalar" hidden aria-label="Stored scalar"></select><select id="neuron" hidden aria-label="Hidden neuron"></select><select id="channel" hidden aria-label="Residual channel"></select><dl id="data"></dl><small>'+n.cfg.checkpoint+" decoder \xB7 \u03B5 = 0.00001 \xB7 hover a value for full precision.</small>");let u=(F,N,z)=>{let V=document.getElementById(F);return N.forEach(X=>V.add(new Option(X))),V.selectedIndex=z,V.onchange=()=>{o=-1,D()},V},g=u("layer",["Block 1","Block 2","Block 3"],e),x=u("token",n.tokens.map((F,N)=>N+1+" \xB7 "+F),i),m=u("head",["Head 1","Head 2","Head 3","Head 4"],s),p=u("section",d,Math.max(0,d.indexOf(r))),v=n.encoder?.tokens||[],b=v.length-1,M=F=>v[F]!==void 0?F:b,E=u("originKey",v.map((F,N)=>"Key "+(N+1)+" \xB7 "+F),M(o?.key)),T=u("sourceToken",(n.encoder?.tokens||[]).map((F,N)=>"Source "+(N+1)+" \xB7 "+F),M(r==="Encoder"?o?.query:o?.key));["Encoder","Cross-attention"].includes(r)&&(o=-1);let S=u("candidate",n.ranking.map(F=>F.token+" \xB7 "+(100*F.p).toFixed(3)+"%"),r==="Output"?Math.max(0,o):0),w=n.layers[0].store.width,y=r==="Quantization"?o:null,_=u("scalar",["Largest absolute error",...Array.from({length:w},(F,N)=>n.cfg.attention==="MLA"?"Latent "+(N+1):(N<w/2?"Key ":"Value ")+(N%(w/2)+1))],Math.min(w,(y?.scalar??-1)+1)),A=y?.bit??-1;r==="Quantization"&&(o=-1);let R=r==="Feed-forward",C=R?o?.index??(o>=32?o-32:0):0,P=u("neuron",Array.from({length:32},(F,N)=>"Neuron "+(N+1)),R?o?.neuron??(o>=0&&o<32?o:cl(n.layers[e].rows[i],o>=32?C:-1)):0),L=u("channel",Array.from({length:16},(F,N)=>"Channel "+(N+1)),["Input","Normalization","Residual"].includes(r)?Math.max(0,o):C);(["Output","Input","Normalization","Residual"].includes(r)||R)&&(o=-1);function D(){S.hidden=p.value!=="Output",l(p.value==="Output"?S.selectedIndex:-1),g.disabled=["Output","Training"].includes(p.value),g.disabled&&(g.selectedIndex=2,x.selectedIndex=n.tokens.length-1),E.hidden=p.value!=="Encoder",T.setAttribute("aria-label",p.value==="Encoder"?"Encoder query":"Source key"),T.hidden=!["Encoder","Cross-attention"].includes(p.value),x.disabled=p.value==="Encoder"||g.disabled,m.disabled=!["Attention","Position","KV cache","Cross-attention","Encoder"].includes(p.value);let F=x.selectedIndex,N=m.selectedIndex,z=g.selectedIndex;_.hidden=p.value!=="Quantization",P.hidden=p.value!=="Feed-forward",L.hidden=P.hidden&&!["Input","Normalization","Residual"].includes(p.value),p.value==="Quantization"?(A>=n.layers[z].store.bits&&(A=-1),c(z,F,_.selectedIndex-1,A,p.value)):p.value==="KV cache"?c(z,F,N,-1,p.value):L.hidden?c():c(z,F,L.selectedIndex,P.hidden?-1:P.selectedIndex,p.value);let{cache:V,rows:X}=n.layers[z],Z=X[F],{pre:at,Q:gt}=V[F],ct=Z.heads[N],J=z?n.layers[z-1].rows[F].output:n.input[F],tt=n.cfg.norm,St=()=>{if(V[F].latent)return"One latent vector is shared by H1, H2, H3 and H4. Each head reconstructs its own key and value.";let Q=Z.heads.flatMap((ft,O)=>ft.group===ct.group?["H"+(O+1)]:[]);return"Head "+(N+1)+" reads KV group "+(ct.group+1)+(Q.length===1?" exclusively":", shared by "+Q.join(" + "))+"."},bt="";switch(p.value){case"Encoder":case"Cross-attention":{let Q=p.value==="Cross-attention",ft=Q?F:T.selectedIndex,O=Q?T.selectedIndex:E.selectedIndex,Tt=xi(n,Q,z,ft,N,O),At=Tt.weights[O],Dt=Tt.scores[O],Rt=Tt.weights.reduce((kt,xt)=>kt+xt,0);if(f(Q,z,ft,N,O),bt='<dt id="sourceRead">H'+(N+1)+" \xB7 Q"+(ft+1)+" \u2192 K"+(O+1)+" \xB7 "+(100*At).toFixed(3)+"%</dt><dd>"+(Q?"A target query reads every source position. This projection uses four KV heads.":n.cfg.attention==="MLA"?"Each source query can read earlier and later positions. All four heads reconstruct keys and values from the shared latent.":"Each source query can read earlier and later positions. KV group "+(Tt.group+1)+" of "+n.encoder.groups+".")+" The highlighted beam carries the chosen key\u2019s weight. Faint lines mark the strongest key at each other head. The four bars show the signed value mixture, with mint above zero and pink below.</dd>"+Ht(Q?"Decoder Q":"Source query",Tt.Q)+Ht("Encoder K",Tt.K)+Ht("Encoder V",Tt.V)+Ht("Products / \u221A4",Tt.scaled)+Ht("QK\u1D40 / \u221A4",Tt.scores,O)+"<dt>Score = "+Ie(Dt)+" \xB7 softmax sum = "+Ie(Rt)+"</dt>"+Ht(Q?"Weights over source":"Bidirectional weights",Tt.weights,O)+Ht("Weighted V from K"+(O+1),Tt.contribution)+Ht("Value mixture",Tt.value),Q)bt+=Ht("Source memory at K"+(O+1),n.encoder.context[O])+po(tt+" before cross-attention",Z.cross.pre)+Ht("Cross update",Z.cross.update)+Ht("Residual",Z.residual);else{let kt=n.encoder.layers[z],xt=kt.rows[ft];bt+=Ht("Source embedding",n.encoder.embeddings[ft])+Ht("Position offset",n.encoder.offsets[ft])+Ht("Encoder input",n.encoder.input[ft])+po(tt+" before source attention",kt.cache[ft].pre)+Ht("After attention",xt.residual)+po(tt+" before source MLP",xt.post)+Ht("SiLU(gate) \u2299 up",xt.product)+Ht("MLP update",xt.down)+Ht("Block output",xt.output)+Ht("Final source memory",n.encoder.context[ft])}break}case"Position":{bt="<dt>"+n.cfg.position+" \xB7 position "+F+"</dt>",n.cfg.position==="RoPE"?bt+="<dd>Each hand shows the angle of one query and key pair. Mint is the first pair, violet the second. Values use zero-based positions and radians.</dd>"+Ht("Pair angles \xB7 radians",Yi(4,F))+Ht("Q before rotation",V[F].q0[N])+Ht("Q after rotation",gt[N])+Ht("K before rotation",V[F].k0[ct.group])+Ht("K after storage",V[F].K[ct.group]):bt+="<dd>"+(n.cfg.position==="None"?"No sinusoidal offsets or rotations are applied.":"Each spoke shows one of sixteen sine and cosine offsets. Mint is positive and rose is negative.")+"</dd>"+Ht("Token embedding",n.embeddings[F])+Ht("Position offset",n.offsets[F])+Ht("Embedding + offset",n.input[F]);break}case"Input":{let Q=L.selectedIndex,ft=Math.max(0,n.tokenCount-n.tokens.length),O=n.embeddings[F][Q],Tt=n.offsets[F][Q];bt="<dt>"+(n.tokenCount?"Token "+(ft+F+1)+" of "+n.tokenCount+(ft?" \xB7 "+ft+" earlier tokens omitted":""):"Empty prompt \xB7 \u2205 placeholder")+"</dt><dd>Position "+F+" \xB7 Channel "+(Q+1)+'</dd><dd id="lookup">E '+O.toFixed(6)+" + P ("+Tt.toFixed(6)+") = "+n.input[F][Q].toFixed(6)+"</dd><dd>"+(n.cfg.position==="Sinusoidal"?"The sinusoidal position vector is added before the first block.":n.cfg.position==="RoPE"?"RoPE rotates queries and keys inside attention. The input offset is zero.":"Position is disabled. The input offset is zero.")+"</dd>"+Ht("Token embedding E",n.embeddings[F],Q)+Ht("Position offset P",n.offsets[F],Q)+Ht("Embedding input \xB7 "+n.cfg.position,n.input[F],Q)+Ht("Block input",J,Q)+"<dt>Reading the columns</dt><dd>One column per token. Longer bars show larger embedding magnitudes. Mint is positive and rose is negative. The first channel is at the top.</dd><dd>This demo groups consecutive letters and digits, splits punctuation into separate tokens and ignores spaces. It keeps the last 16 tokens. Known inputs ignore case. "+(n.cfg.checkpoint==="Trained"?"The decoder learned 20 word vectors. Unseen tokens keep a fixed initial vector for each spelling.":"The demo uses a fixed initial vector for each spelling.")+"</dd>";break}case"Normalization":{let Q=L.selectedIndex,ft=tt==="LayerNorm"?at.mean:0,O=Math.sqrt((tt==="LayerNorm"?at.variance:at.rms*at.rms)+1e-5);bt="<dt>"+tt+" \xB7 channel "+(Q+1)+"</dt><dd id='normEquation'>("+Ie(J[Q])+" \u2212 "+Ie(ft)+") / "+Ie(O)+" = "+Ie(at.output[Q])+"</dd><dd>Violet shows the input and mint shows the result. The orange line marks the mean for LayerNorm. Values are rounded for display.</dd>"+Ht("Pre-attention input",J)+po("Pre-attention \xB7 "+tt,at)+po("Pre-MLP \xB7 "+tt,Z.post);break}case"Training":bt=Vp(n,Ht);break;case"Quantization":{let Q=n.layers[z],{store:ft}=Q,{d:O,binary:Tt,raw:At,packet:Dt,pageByte:Rt,name:kt,maximum:xt,rmse:jt,errors:ge,reference:ue}=nl(Q,F,_.selectedIndex-1),B=et=>et.toPrecision(7),I=A<0?"Choose a bit to trace it.":oo(ft,A)+" \xB7 bit "+(ft.bits-1-A)+" = "+Tt[A],$=O%2?"upper":"lower";bt="<dt>"+(ft.precision==="FP8"?"FP8 \xB7 E4M3FN":ft.precision)+" \xB7 "+kt+'</dt><dd id="quantEquation">Before storage '+B(ue[O])+"<br>"+(ft.header?(ft.precision==="FP8"?el(Dt.codes[O]):Dt.codes[O])+" \xD7 "+B(Dt.scale)+" = ":"Stored ")+B(Dt.values[O])+"<br>Signed error "+B(ge[O])+'</dd><dd id="bits" data-bit="'+A+'">'+[...Tt].map((et,lt)=>'<button data-kind="'+oo(ft,lt)+'" aria-pressed="'+(A===lt)+'" aria-label="'+oo(ft,lt)+" bit "+(ft.bits-1-lt)+" equals "+et+'">'+et+"</button>").join("")+'</dd><dd id="bitDetail">'+I+"<br>Page "+(1+Math.floor(F/ft.pageSize))+" \xB7 byte offset "+Rt+(ft.bits===4?" \xB7 "+$+" half of 0x"+At.toString(16).padStart(2,"0"):ft.bits===32?" \xB7 little-endian storage":"")+"</dd><dd>Largest error "+B(xt)+" \xB7 RMS error "+B(jt)+" over "+ue.length+" stored values.</dd><dd>Blue shows the original magnitude and amber the stored magnitude. Rose lamps mark negative values. Read the dial clockwise from the top. Rose is the sign, gold the exponent, blue the fraction and mint the remaining integer bits. A raised light is a one.</dd>"+Ht("Before storage",ue,O)+Ht("After storage",Dt.values,O)+Ht("Signed errors",ge,O);break}case"KV cache":{let Q=n.layers[z].store,ft=ga(Q,F);bt="<dt>"+n.cfg.layout+" \xB7 "+n.cfg.precision+"</dt><dd>Page "+(1+Math.floor(F/Q.pageSize))+" of "+Q.pages.length+" \xB7 slot "+(F%Q.pageSize+1)+" of "+Q.pageSize+"<br>"+Q.bytes+" bytes in this block \xB7 "+n.reuse+" prefix tokens reused</dd><dd id='occupancy'>"+Q.count+" / "+Q.pageSize*Q.pages.length+" slots \xB7 "+Q.count*Q.stride+" B used \xB7 "+(Q.bytes-Q.count*Q.stride)+" B padding</dd><dd>"+St()+(V[F].latent?" Amber lamps show the latent channels.":" Blue lamps show keys and violet lamps show values.")+" Each lamp gets brighter with magnitude.</dd>",Q.header&&(bt+="<dt>Per-token scale</dt><dd>"+ft.scale+"</dd>"+Ht(Q.precision==="FP8"?"E4M3FN \xB7 unsigned bytes":"Signed codes",ft.codes)),bt+=Ht(V[F].latent?"Latent KV":"All keys, then values",ft.values)+Ht("Head key",V[F].K[ct.group])+Ht("Head value",V[F].V[ct.group]);break}case"Attention":{let Q=ct.group;bt="<dt>"+n.cfg.attention+" \xB7 "+n.cfg.mask+(V[F].latent?" \xB7 H"+(N+1)+" reconstruction":" \xB7 KV group "+(Q+1))+"</dt><dd>"+St()+"</dd><dd>"+n.reuse+" cached prefix tokens reused</dd>"+(n.cfg.position==="RoPE"?Ht("Q before RoPE",V[F].q0[N])+Ht("K before RoPE",V[F].k0[Q])+Ht("Rotation angles \xB7 radians",Yi(4,F)):"")+Ht("Q \xB7 query",gt[N])+Ht("K \xB7 this token",V[F].K[Q])+Ht("V \xB7 this token",V[F].V[Q])+(V[F].latent?Ht("Latent KV",V[F].latent):"")+Ht("QK\u1D40 / \u221A4",V.map(ft=>un(gt[N],ft.K[Q])/2))+Ht("After mask",ct.scores)+Ht("Softmax weights",ct.weights)+Ht("\u03A3 weight \xD7 V",ct.value)+Ht("Concatenate heads \xB7 project",Z.attention);break}case"Residual":{let Q=L.selectedIndex,ft=(O,Tt,At)=>Ie(O[Q])+" + ("+Ie(Tt[Q])+") = "+Ie(At[Q]);bt="<dt>Channel "+(Q+1)+' \xB7 residual additions</dt><dd id="residualEquation">Self \xB7 '+ft(J,Z.attention,Z.selfResidual)+(Z.cross?"<br>Cross \xB7 "+ft(Z.selfResidual,Z.cross.update,Z.residual):"")+"<br>MLP \xB7 "+ft(Z.residual,Z.down,Z.output)+"</dd><dd>Each strand carries one channel. Height at a junction gives its value on a shared scale. Amber, rose and violet show the attention, cross-attention and feed-forward updates.</dd>"+Ht("x",J,Q)+Ht("Attention",Z.attention,Q)+Ht("x + self-attention",Z.selfResidual,Q)+(Z.cross?Ht("Cross update",Z.cross.update,Q)+Ht("r after cross-attention",Z.residual,Q):"")+Ht("MLP",Z.down,Q)+Ht("y = r + MLP",Z.output,Q);break}case"Feed-forward":{let Q=P.selectedIndex,ft=L.selectedIndex,O=Z.downWeights[ft],Tt=O.map((Rt,kt)=>Rt*Z.product[kt]),At=Z.gate[Q],Dt=At/(1+Math.exp(-At));bt="<dt>"+n.cfg.mlp+" \xB7 neuron "+(Q+1)+" \u2192 channel "+(ft+1)+'</dt><dd id="mlpEquation">SiLU('+Ie(At)+") = "+Ie(Dt)+"<br>"+Ie(Dt)+" \xD7 "+Ie(Z.up[Q])+" = "+Ie(Z.product[Q])+"<br>\xD7 W\u2193 = "+Ie(Z.product[Q])+" \xD7 "+Ie(O[Q])+" = "+Ie(Tt[Q])+"<br>\u03A3\u2083\u2082 \xD7 route = "+Ie(un(O,Z.product))+" \xD7 "+Ie(Z.routing[Z.expert])+" = "+Ie(Z.down[ft])+"</dd><dd>Each bank scales height by its own peak magnitude. A rose base marks a negative value. Follow the bright path from one neuron into the selected channel.</dd>"+(Z.routing.length>1?Ht("Router \xB7 expert "+(Z.expert+1),Z.routing,Z.expert):"")+Ht("Gate",Z.gate,Q)+Ht("Up",Z.up,Q)+Ht("SiLU(gate) \u2299 up",Z.product,Q)+Ht("Down row \xB7 weights",O,Q)+Ht("Terms before routing",Tt,Q)+Ht("Down \xB7 weighted output",Z.down,ft);break}case"Output":{let Q=n.ranking[S.selectedIndex],ft=n.vocab.indexOf(Q.token),O=n.unembedding[ft].map((Tt,At)=>Tt*n.final.output[At]);bt="<dt>Unembedding \xB7 "+Q.token+"</dt><dd id='logit'>Logit "+Ie(Q.logit)+" \xB7 T "+n.cfg.temperature.toFixed(2)+" \xB7 softmax(logits / T) \u2192 "+(100*Q.p).toFixed(3)+"%</dd>"+Ht("W \xD7 final state \xB7 16 terms",O)+"<dd>Sum the 16 terms to get this logit. Each column of the projection wall represents one token, ranked left to right from the input side.</dd><dt>Probability tower \xB7 rank "+(S.selectedIndex+1)+"</dt><dd>The line connects this word to its projection column. Above the plinth, height is proportional to "+(n.heightScale==="Linear"?"p, the sampling probability.":"\u221Ap, the square root of the sampling probability. This makes small values easier to see.")+" The tallest word sets the scale. The sampler always uses p.</dd>"+po("Final token \xB7 "+tt,n.final)+Ht("Unembedding row",n.unembedding[ft])+"<dt>Vocabulary \xB7 logit \xB7 probability</dt>"+n.ranking.map((Tt,At)=>'<button class="prob" aria-pressed="'+(At===S.selectedIndex)+'" style="--p:'+Tt.p*100/n.ranking[0].p+'%"><b>'+Tt.token+"</b><span>"+Ie(Tt.logit)+"</span><span>"+(100*Tt.p).toFixed(3)+"%</span></button>").join("");break}}p.value==="Attention"?a(z,N,F,o):a();let wt=document.getElementById("data");if(wt.innerHTML=bt,p.value==="Training"&&ul(document.getElementById("trainingControls"),n,Q=>{let ft=document.activeElement?.id;h(Q),D(),ft&&document.getElementById(ft)?.focus({preventScroll:!0})},!0),p.value==="Quantization"&&wt.querySelectorAll("#bits button").forEach((Q,ft)=>Q.onclick=()=>{A=ft,D(),wt.querySelectorAll("#bits button")[ft].focus({preventScroll:!0})}),p.value==="Output"&&wt.querySelectorAll(".prob").forEach((Q,ft)=>Q.onclick=()=>{S.selectedIndex=ft,D(),S.closest("aside").scrollTop=0}),p.value==="Attention"){let Q=document.createElement("div");if(Q.className="heat",Q.style.setProperty("--n",X.length),X.forEach((ft,O)=>ft.heads[N].weights.forEach((Tt,At)=>{let Dt=document.createElement("button");Dt.style.background=Tt?"rgba(83,242,216,"+(.12+Tt*.88)+")":"#472838",Dt.title="Query "+(O+1)+" \u2192 key "+(At+1)+" \xB7 "+Tt,Dt.setAttribute("aria-label",Dt.title),Dt.onclick=()=>{x.selectedIndex=O,o=At,D()},O===F&&(Dt.style.outline="1px solid white"),O===F&&At===o&&Dt.classList.add("chosen"),Q.append(Dt)})),wt.insertAdjacentHTML("afterbegin",'<dt>Queries \u2193 \xB7 keys \u2192</dt><dd id="edge">Select a square. Rose means masked.</dd>'),wt.firstChild.after(Q),o>=0){let ft=document.getElementById("edge"),O=V[o],Tt=un(gt[N],O.K[ct.group])/2;ft.textContent="Q"+(F+1)+" \u201C"+n.tokens[F]+"\u201D \u2192 K"+(o+1)+" \u201C"+n.tokens[o]+"\u201D \xB7 "+Ie(Tt)+(ct.weights[o]===0?" \xB7 masked to \u2212\u221E":"")+" \xB7 "+(100*ct.weights[o]).toFixed(3)+"%",ft.insertAdjacentHTML("afterend",Ht("Selected key",O.K[ct.group])+Ht("V \xD7 attention weight",O.V[ct.group].map(At=>At*ct.weights[o])))}}}D()}var H=n=>document.querySelector(n),dx={search:"M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",settings:"M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M7 4h4v4H7zM13 10h4v4h-4zM9 16h4v4H9z",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",home:"M3 10 12 2l9 8v11h-6v-7H9v7H3Z",terminal:"M4 6l6 6-6 6m9 0h7",loop:"M4 11V6h16l-4-4m4 11v5H4l4 4",play:"M6 3v18l14-9Z"};function um(){document.querySelectorAll("i[data-icon]").forEach(n=>n.outerHTML='<svg viewBox="0 0 24 24"><path d="'+dx[n.dataset.icon]+'"/></svg>')}um();var Pn=[["Overview",-1.6,"#64f7dc"],["Embedding",-13,"#62efd6"],["Position",-10.8,"#54d6f7"],["Normalization",-9.6,"#66bcff"],["Attention",-8,"#82a0ff"],["KV cache",-8,"#6699ee"],["Residual",-.9,"#a89bff"],["Feed-forward",2.2,"#ce91ff"],["Output",13.5,"#ffc778"],["Training",2.65,"#ff94ab"],["Quantization",10.5,"#ffb986"]],yi=await Np().catch(n=>{throw H("#boot").firstChild.textContent="Could not load the four data files. Reload or ",n});function fx(){try{return $1(H("#world"))}catch(n){throw H("#boot").firstChild.textContent="WebGL 2 is unavailable. Enable acceleration or ",n}}var ke,$u=zp(),Ce={...rl},Mt=fx(),$i=H("#prompt"),Qu=ud($i),ni=Xp(Mt),As=8e3,an=null,im="Auto",ji="Auto";function si(){ni.end(),document.body.classList.remove("riding"),H("#ride").setAttribute("aria-pressed","false")}function dm(){if(H("#tip").hidden=!0,ni.active()){si(),$e(0);return}Ge(),Mt.dock(null),Yl(),As=16500,qe=-1,H("#headbar").hidden=!0,Mt.gates(0),H("#gatebar").hidden=!0,Mt.expand(),Mt.selectEdge(),ni.begin(),document.body.classList.add("riding"),H("#ride").setAttribute("aria-pressed","true")}H("#ride").onclick=dm;H("#rowScope").onchange=_m;for(let n of["mask","attention"]){let t=H("#deck-"+n);t.onchange=()=>{Ce[n]=t.value,nn(),H("#phase").textContent=t.value+" active"}}var ut,be=null,re=0,mo=!1,dr="",Rn,sm,rm,Ri,Gn;function td(){ut===sm&&rm===ut.ranking&&Rn.duration===As||(sm=ut,rm=ut.ranking,Rn=Dp(ut,As))}function fm(n,t=Ri){be===null||!t||!Rn.steps.includes(t.step)||(an===null&&mr(),Zl(t.elapsed),ke&&Ge(),Gn=Eu(In,pm,mr,n),Gn(t,Rn.steps,ut))}function pm(n){let t=Rn.steps.indexOf(Ri.step);Zl(Rn.seek(t+n)),Ri=Rn.trace(an-be),Gn(Ri,Rn.steps,ut)}H("#readout").onclick=()=>fm();var He=null,ii=!1;function Qi(){He=null,ii=!1,H("#phase").disabled=!0,H("#phase").title=""}function mm(){He&&(ii&&an===null&&mr(),bp(He,In,ii?()=>{Ge(),an!==null&&mr()}:null))}H("#phase").onclick=mm;function gm(n=performance.now(),t=!1){let e=al(ut),i=e.token;He={...e,started:n,elapsed:0,count:ut.tokenCount,loop:t,heightScale:ut.heightScale,temperature:ut.cfg.temperature,cfg:{...ut.cfg}},H("#phase").disabled=!1,H("#phase").title="Inspect the random draw",$i.value=(dr?dr+" ":"")+i,Qu.settle();let s=e.p;H("#phase").textContent="Sampled \u201C"+i+"\u201D \xB7 "+(100*s).toFixed(2)+"%",H("#readout").textContent=ut.ranking.slice(0,3).map(r=>r.token+" "+(100*r.p).toFixed(1)+"%").join("   \xB7   "),H("#readout").hidden=!1}var Yu;$i.addEventListener("input",xm);$i.addEventListener("compositionend",xm);function xm(n){Qi(),be!==null&&Pi(),Oe.active()&&Oe.end(),clearTimeout(Yu),n.isComposing||(Yu=setTimeout(()=>nn(ut),220)),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input"}Mt.install(yi,Pn);function ym(){if(!H("#bytes"))return;let n=ut.layers[0].store;H("#bytes").textContent=n.bytes*3+" bytes allocated across 3 decoder self-attention KV stores \xB7 "+n.pages.length+" "+(n.pages.length===1?"page":"pages")+" per block \xB7 "+n.stride+" bytes per token per block. Includes padding and scales. Inspector copies excluded."}function ed(){let n=H("#leaders");n.replaceChildren(),ut.ranking.slice(0,3).forEach(({token:t,p:e},i)=>{let s=document.createElement("button");s.textContent=t+" "+(100*e).toFixed(1)+"%",s.onmouseenter=()=>Mt.outline(i),s.onmouseleave=()=>{H("aside").hidden&&Mt.outline()},s.onclick=()=>yo(ut,In,2,ut.tokens.length-1,0,"Output",i),n.append(s)}),H("#degree").textContent=Ce.temperature.toFixed(2)}H("#heightScale").onchange=n=>{ut.heightScale=n.target.value,He&&(He={...He,heightScale:ut.heightScale}),Mt.build(ut)};var za=0;H("#temperature").oninput=n=>{He&&(ii&&Pi(),Qi(),H("#phase").textContent="Temperature changed",H("#readout").hidden=!0),Ce.temperature=Number(n.target.value),ut.cfg.temperature=Ce.temperature,Object.assign(ut,ya(ut,Ce.temperature)),ed(),cancelAnimationFrame(za),za=requestAnimationFrame(()=>{za=0,Mt.build(ut)})};function nn(n,t=!1){clearTimeout(Yu);let e=$i.value.trim();if(!ut||t&&ut.reuse||e!==dr||JSON.stringify(Ce)!==JSON.stringify(ut.cfg)){Qi(),dr=e,cancelAnimationFrame(za),za=0;let s=ut?.tokens.length;if(ut=$u.attach(ol(dr,Ce,n)),ut.heightScale=H("#heightScale").value,Mt.build(ut),qe>=0&&s!==ut.tokens.length&&!xo){let r=ts;$e(4,!1,Wt(-8+qe*7,0,0)),vo(r)}}vm(),ed(),H("#sourceNav").hidden=!ut.encoder;let i=H("#mini");i.classList.toggle("pair",!!ut.encoder),i.setAttribute("aria-label",ut.encoder?"Minimap. Encoder above, cross-attention between stacks and decoder below. Enter opens the flight map.":"Minimap. Choose a location in the decoder. Enter opens the flight map."),ym(),nd(),!H("aside").hidden&&H("#compare")&&Tm(),!H("aside").hidden&&H("#layer")&&yo(ut,In,H("#layer").selectedIndex,Math.min(ut.tokens.length-1,H("#token").selectedIndex),H("#head").selectedIndex,H("#section").value,["Encoder","Cross-attention"].includes(H("#section").value)&&dn?{query:dn.q,key:dn.k}:H("#section").value==="Output"?H("#candidate").selectedIndex:H("#section").value==="Feed-forward"?{index:H("#channel").selectedIndex,neuron:H("#neuron").selectedIndex}:H("#section").value==="Quantization"?{scalar:H("#scalar").selectedIndex-1,bit:Number(H("#bits")?.dataset.bit??-1)}:["Input","Normalization","Residual"].includes(H("#section").value)?H("#channel").selectedIndex:-1),Wa()}function Ku(){return ji==="Last query"||ji==="Auto"&&ut.tokens.length>8}function vm(){for(let n of["mask","attention"])H("#deck-"+n).value=ut.cfg[n];Mt.scope(Ku()?ut.tokens.length-1:-1),H("#rowScope").value=Ku()?"Last query":"All queries",H("#rowScope").title=ji==="Auto"?"Auto shows the last query above eight tokens":ji,H("#beamScope")&&(H("#beamScope").value=ji),Wa()}function _m(n){ji=n.target.value,vm()}function Wa(){if(De&&ut.encoder){H("#meta").textContent="Block "+(bn+1)+" / "+ut.encoder.tokens.length+" source \xB7 "+ut.tokens.length+" target";return}let n=ut.tokens.length,t=Pn[re][0],e=n===1?" token":" tokens";H("#meta").textContent=qe>=0?"Block "+(qe+1)+" / "+ut.cfg.attention+" \xB7 "+n+e:re?([3,5,6,7,10].includes(re)?"Block "+(bn+1):"Decoder")+" / "+t+" \xB7 "+n+e:ut.encoder?"3 + 3 blocks \xB7 "+ut.encoder.tokens.length+" source \xB7 "+n+" target":"3 layers \xB7 4 heads \xB7 "+n+" tokens \xB7 "+yi.length+" entries",Ku()&&(qe>=0||!re)&&(H("#meta").textContent+=" \xB7 Q"+n),ut.lesson.steps>0&&(H("#meta").textContent+=" \xB7 "+ut.lesson.steps+" SGD")}var xo=!1;function gr(n=!0){H("#tip").hidden=!0,n!==xo&&(xo=n,document.body.classList.toggle("free-camera",n))}var qe=-1,ts=-1;function vo(n){ts=n,Mt.selectEdge(qe,n),H("#headbar").querySelectorAll("button").forEach((t,e)=>t.setAttribute("aria-pressed",String(e-1===n)))}for(let n=-1;n<4;n++){let t=document.createElement("button");t.textContent=n<0?"All":"H"+(n+1),t.style.setProperty("--tone",Hn[n]||"#d4e3fa"),t.setAttribute("aria-label",n<0?"All heads":"Isolate head "+(n+1)),t.onclick=()=>vo(n===ts?-1:n),H("#headbar").append(t)}function yo(n,t,e,i,s,r,o=-1){nm(n,t,e,i,s,r,o,(a,l,c,h)=>{a==null?Mt.selectEdge(qe,ts):(qe>=0&&qe!==a&&($e(4,!1,Wt(-8+a*7,5.43,0)),history.replaceState(null,"","#flight/4/"+(a+1))),Mt.selectEdge(a,l,c,h))},Mt.outline,(a,l,c,h,f)=>{if(f&&f!==(re===1?"Input":Pn[re][0])){Mt.selectChannel();return}a!=null&&[3,5,6,7,10].includes(re)&&bn!==a&&($e(re,!1,Wt(-9.6+a*7,0,0)),history.replaceState(null,"","#flight/"+re+"/"+(a+1))),re===1&&f==="Input"?Ha(l,c):Mt.selectChannel(l,c,h)},Xl,(a,l,c,h,f)=>{if(!n.encoder||!De)return;let d=a?"cross":"encoder";(De!==d||l!==bn)&&ri(d,!1,l,!0),fr(c,h,f)})}var bn=0,De=null,dn=null,Cs=-1,pr=0;function Mm(){return ut.tokens[Cs]?Cs:ut.tokens.length-1}function Ha(n,t){Cs=n<ut.tokens.length?n:-1,pr=t;let e=Mm();if(Mt.selectChannel(e,t),H("#lane")){H("#lane").selectedIndex=e,H("#component").selectedIndex=t;let i=s=>s.toFixed(4);H("#sum").textContent="E "+i(ut.embeddings[e][t])+" + P ("+i(ut.offsets[e][t])+") = "+i(ut.input[e][t])}}function px(n){function t(o,a,l){let c=document.createElement("select");return c.id=o,c.setAttribute("aria-label",a),l.forEach(h=>c.add(new Option(h))),n.append(c),c}let e=t("lane","Input token",ut.tokens.map((o,a)=>a+1+" \xB7 "+o)),i=t("component","Embedding channel",Array.from({length:16},(o,a)=>"Ch "+(a+1))),s=document.createElement("output");s.id="sum",n.append(s),e.onchange=i.onchange=()=>Ha(e.selectedIndex,i.selectedIndex),Ha(Cs,pr);let r=t("embeddingMode","Position encoding",["RoPE","Sinusoidal","None"]);r.value=ut.cfg.position,r.onchange=()=>{Ce.position=r.value,nn(),H("#phase").textContent="Embedding \xB7 "+Ce.position}}function Xl(n){be!==null&&Pi(),$i.value.trim()!==dr&&nn();let t=ut.lesson;Qi(),$u.change(ut,n),Mt.build(ut),ed(),Wa(),nd(),H("#readout").hidden=!0,H("#phase").textContent=n==="step"?"Loss "+t.before.toFixed(3)+" \u2192 "+ut.lesson.before.toFixed(3):n==="reset"?Ce.checkpoint+" weights restored":"Target \u201C"+ut.vocab[ut.lesson.target]+"\u201D \xB7 "+ut.lesson.method}function nd(){let n={1:["position","RoPE","Sinusoidal","None"],2:["position","RoPE","Sinusoidal","None"],3:["norm","RMSNorm","LayerNorm"],5:["layout","Dense","Paged"],7:["mlp","SwiGLU","MoE"],10:["precision","FP32","FP8","INT8","INT4"]},t=H("#gatebar");if(De&&ut.encoder&&!ke){t.hidden=!1,wx(t);return}let e=n[re];if(re===9&&!ke){t.hidden=!1,ul(t,ut,Xl);return}if(t.hidden=!e||!!ke,t.hidden)return;t.replaceChildren(),re===1&&px(t);let[i,...s]=e;if(re===5)for(let[r,o,a]of[["attention","KV grouping",["MHA","GQA","MQA","MLA"]],["precision","KV precision",["FP32","FP8","INT8","INT4"]]]){let l=document.createElement("select");l.id="vault-"+r,l.setAttribute("aria-label",o),a.forEach(c=>l.add(new Option(c))),l.value=ut.cfg[r],l.onchange=()=>{Ce[r]=l.value,nn(),H("#phase").textContent=Ce[r]+" active"},t.append(l)}for(let r of s){let o=document.createElement("button");o.type="button",o.textContent=r,o.setAttribute("aria-pressed",String(ut.cfg[i]===r)),o.onclick=()=>{Ce[i]=r,nn(),H("#readout").hidden=!0,H("#phase").textContent=r==="None"?"Position disabled":r+" active",t.querySelectorAll("button").forEach(a=>a.setAttribute("aria-pressed",String(a.textContent===r)))},t.append(o)}}var mx=[null,[-7,8,6],[-7,3,8],[-7,4,10],[-10,3.05,5.65],[-2,1,7],[-3,4,9],[-5,7,9],[13.75,6.2,10.5],[-2,1,8],[-2,1,6]],Wl=null,Ba;function $e(n,t=!1,e=null,i=null,s=null){De=s,s||(dn=null),si(),re=n,ke||Mt.dock(null,t),n!==1&&(Cs>=0||pr!==0)&&(Cs=-1,pr=0,Mt.selectChannel()),gr(!1),Mt.outline(),H("#prediction").hidden=n!==8||!!ke;let r=n===4&&!ke&&(e?.z??0)>-4,o=Math.max(0,Math.min(2,Math.floor(((e?.x??Pn[n][1])+10)/7)));qe=r?o:-1,H("#headbar").hidden=qe<0,vo(-1),Mt.expand(qe,t),bn=o;let a=!ke&&[1,2,3,5,6,7,9,10].includes(n);if(Mt.gates(De?De==="cross"?12:11:a||r?n:0,o,t),a&&n===1){let h=innerWidth/innerHeight;e=Wt(-13.48,2.82,0),i=(h<.76?Wt(-11.8,1.64,.92):Wt(-12.56,2.46,3.76)).multiplyScalar(Math.max(1,1.03/h,Math.min(1.41,720/innerHeight)))}else if(a&&n===6)e=Wt(-7.9+7*o,-1.35,7.63),i=Wt(-4.5,6.9,14.3).multiplyScalar(Math.max(1,1.02*innerHeight/innerWidth,Math.min(1.3,720/innerHeight)));else if(a&&n===9)e=Wt(2.65,-2.15,7.45),i=Wt(-2.62,8.17,15.12).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,732/innerHeight)));else if(a&&n===10)e=Wt(-3.5+o*7,-1.34,7.94),i=Wt(-3.55,4.52,12.44).multiplyScalar(Math.max(1,1.1*innerHeight/innerWidth,Math.min(1.36,720/innerHeight)));else if(a&&n===5)e=Wt(-8+o*7,-1.33,7.54),i=Wt(-3.28,1.68,13.64).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,714/innerHeight)));else if(a&&n===7)e=Wt(-4.7+o*7,4.36,0),i=Wt(-3.25,9.25,14.05).multiplyScalar(Math.max(1,.94*innerHeight/innerWidth));else if(a){let h=n===2?-10.75:-9.6+o*7,f=innerWidth/innerHeight;e=Wt(h,n===3?4.78:ut.tokens.length>6?4.74:4.02,0),i=f<.8?Wt(-10,1.5,.9).multiplyScalar(1.15/f):Wt(-9.65,2.27,3.48).multiplyScalar(Math.max(1,.99/f))}if(nd(),r&&({position:e,offset:i}=hp(ut.tokens.length,o,innerWidth,innerHeight),be===null&&(H("#readout").hidden=!0)),n===8&&!e){let h=dp(innerWidth,innerHeight);e=Wt(...h.target),i=Wt(...h.offset)}!n&&ut.encoder&&!e&&({position:e,offset:i}=Qc(innerWidth,innerHeight)),!n&&!e&&(e=Wt(...Ma(innerWidth,innerHeight).target)),H("#browse").textContent=Qn[n]+" \xB7 "+yi.filter(h=>h.stage===n).length+" \u2197";let[l,c]=Pn[n];if(document.body.classList.toggle("detail-view",!!n),H("#crumb").textContent=n?l:ut.encoder?"Encoder\u2013decoder":"Decoder stack",Wa(),H("#map").querySelectorAll("button").forEach((h,f)=>h.classList.toggle("active",n===f)),e??=Wt(c,n===5?-2:n>=9?-3.6:n===4?5.43:n===8?1:-.25,n>=9?4:n===5||n===6?3.55:0),i??=n?Wt(...mx[n]).multiplyScalar(innerWidth<700?1.5:1):null,Wl){Ba={position:e,offset:i};let h=fp(Mt,ut,Wl,i,Oe.reading());h&&({position:e,offset:i}=h)}Mt.fly(e,i,t)}Pn.forEach(([n,t,e],i)=>{let s=document.createElement("button");s.style.setProperty("--c",e),s.innerHTML="<span>"+n+"</span>",s.title=n,s.setAttribute("aria-label",n),s.onclick=()=>Ii(i),H("#map").append(s)});function bm(n){gr(),si(),Mt.interrupt();let t=Mt.controls.target;Mt.camera.position.sub(t).multiplyScalar(n).add(t),Mt.controls.update()}var Ji=null,Zu;function ql(n=!0){if(Ji&&(Ji.end(),Ji=null,document.body.classList.remove("mapping"),H("#crumb").setAttribute("aria-expanded","false"),n)){let t=De?De==="cross"?12:11:[1,2,3,4,5,6,7,9,10].includes(re)?re:0;Mt.gates(t,bn),Mt.expand(qe),Mt.fly(Zu.target,Zu.offset),H("#crumb").focus({preventScroll:!0})}}function Sm(){if(Ji){Ge();return}ke&&(Ge(),$e(re,!0)),In("Flight map","");let n=Mt.controls.target.clone();Zu={target:n,offset:Mt.camera.position.clone().sub(n)},document.body.classList.add("mapping"),H("#crumb").setAttribute("aria-expanded","true"),Mt.gates(0),Mt.expand(-1),Mt.selectEdge(),Ji=Ep({stages:Pn,entries:yi,world:Mt,block:bn,current:De??re,dual:!!ut.encoder,leave:Ge,library:Kl,visit(t){ql(!1),location.hash!==t&&history.pushState(null,"",t),Xa()}})}H("#crumb").onclick=Sm;function In(n,t,e=!1,i=!1){ql(),Gn=null,Mt.selectChannel(),Mt.outline(),Mt.selectEdge(qe,ts),e||si(),i||Oe.end(),H("aside").hidden=!1,H("#heading").textContent=n,H("#content").innerHTML=t,H("aside").scrollTop=0}function Ge(){ql(),Gn=null,Mt.highlight(null),re===1&&!ke?Ha(Cs,pr):Mt.selectChannel(),Mt.outline(),Mt.selectEdge(qe,ts),Oe.end(),H("aside").hidden=!0,ke&&(ke=null,Mt.highlight(null),history.replaceState(null,"","#flight/"+re))}function wm(){Oe.reading()?Oe.back():Ge()}H("#close").onclick=wm;H("#home").onclick=()=>Ii(0);H("#sourceNav").onclick=()=>ri(De==="encoder"?"cross":"encoder",!1,De?bn:1);H("#plus").onclick=()=>bm(.77);H("#minus").onclick=()=>bm(1.3);H("#help").onclick=()=>In("Flight controls","Fly through follows a token lane for a full pass. R starts a ride. Pause or drag the timeline to inspect a stage. Select a moving token or Values to freeze the current vector. Use brackets to step through the math. Drag the scene to take control and orbit. Right-drag or use two fingers to pan. Click a diamond for its full record, or the machinery to inspect tensors.<p>M opens the flight map. Use arrows to choose a destination or its records. Brackets select the block. Gamepad X opens the map. Select with the D-pad and A.</p><p>WASD flies. Q and E move down and up. Arrow keys orbit. Brackets switch stages. Home resets. Press / to search, T for a tour, I to inspect or Esc to close.</p><p>Gamepad sticks fly and orbit. Triggers change elevation. Bumpers change stages. A inspects, B closes, Y tours and Start resets.</p> Scroll or pinch to zoom. Select a stage to fly there. Run a prompt to sample a token. The loop button enables autoregression.<p>Select Compare weights at Output to switch between initial and trained predictions. Select Sampled to explore the random draw.</p><p>Toy decoder \xB7 16 channels \xB7 16-token context \xB7 word and punctuation tokens.</p>");function Tm(){let n=$u.attach(ol(dr,{...Ce,checkpoint:Ce.checkpoint==="Trained"?"Initial":"Trained"}));mp(In,ut,n,{change(t){Ce.checkpoint=t,nn(),H("#phase").textContent=t+" weights"},example(t){$i.value=t,Qu.settle(),nn(),H("#phase").textContent=Ce.checkpoint+" weights"},inspect(t){yo(ut,In,2,ut.tokens.length-1,0,"Output",t)},highlight:Mt.outline})}function Em(){be!==null&&Pi(),Qi(),H("#readout").hidden=!0,H("#phase").textContent=Ce.checkpoint+" weights",Ii(8),nn(),Tm()}H("#contrast").onclick=Em;H("#settings").onclick=()=>{In("Model settings",'<button id="compareLink">Compare initial and trained weights \u2197</button>'+Object.entries(Is).map(([n,t])=>"<label>"+(n==="layout"?"KV LAYOUT":n==="precision"?"KV PRECISION":n.toUpperCase())+'<select id="'+n+'">'+t.map(e=>"<option "+(e===Ce[n]?"selected":"")+">"+e+"</option>").join("")+"</select></label>").join("")+'<label>ATTENTION BEAMS<select id="beamScope"><option>Auto</option><option>All queries</option><option>Last query</option></select></label><label>RENDERING<select id="quality"><option>Auto</option><option>Performance</option><option>Cinematic</option></select></label><div id="sourceForm" hidden><label>Source<input id="sourceText" maxlength="180" aria-label="Source sequence"></label><button id="applySource">Encode source</button><button id="bridge">Cross-attention</button></div><p id="bytes"></p><button id="vault">View KV cache \u2197</button><p>Trained uses 76 short sentences. Initial uses the starting weights. Extra projections for encoder, cross-attention, MLA and MoE keep their initial values. Training updates the output matrix separately for each checkpoint in this tab. The last 16 tokens are used. MLA demonstrates low-rank KV projection. MoE uses top-1 routing. Auto shows the last query\u2019s beams above eight tokens. The mask and inspector keep every query.</p>'),H("#compareLink").onclick=Em,H("#beamScope").value=ji,H("#beamScope").onchange=_m,H("#quality").value=im,H("#quality").onchange=n=>Mt.quality(im=n.target.value),H("#sourceForm").hidden=!ut.encoder,H("#sourceText").value=Ce.source,H("#applySource").onclick=()=>{Ce.source=H("#sourceText").value,nn(),ri("encoder")},H("#bridge").onclick=()=>ri("cross"),H("#vault").onclick=()=>Ii(5),ym(),document.querySelectorAll("#content select:not(#quality, #beamScope)").forEach(n=>n.onchange=()=>{if(Ce[n.id]=n.value,n.id==="architecture"){H("#sourceForm").hidden=Ce.architecture==="Decoder",Pi(),nn(),$e(0),history.replaceState(null,"",ut.encoder?"#flight/dual":"#flight/0");return}be!==null?Yl():(nn(),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input")})};H("#loop").onclick=()=>{H("#loop").setAttribute("aria-pressed",String(mo=!mo))};function Yl(n){(Gn||!H("aside").hidden&&(H("#sampleDetail")||H("#compare")))&&Ge(),Qi(),Ri=null,H("#readout").disabled=!1,H("#readout").title="Pause and inspect the active tensor",Oe.end(),As=8e3,an=null,nn(n||ut),H("#readout").hidden=!1,H("#readout").textContent=ut.tokens.join("  \xB7  "),be=performance.now(),H("#scrub").hidden=!1,H("#hold").hidden=!1,H("#hold").textContent="\u2161",H("#run").textContent="Stop"}function Pi(){(Gn||!H("aside").hidden&&(H("#sampleDetail")||H("#compare")))&&Ge(),ii&&(ii=!1,He.elapsed=nr,He.started=performance.now()-nr,H("#readout").hidden=!0),Ri=null,H("#readout").disabled=!0,H("#readout").title="",si(),an=null,be=null,H("#scrub").hidden=!0,H("#hold").hidden=!0,H("#run").innerHTML='<i data-icon="play"></i>Run',um()}H("form").onsubmit=n=>{n.preventDefault(),be===null?Yl():(Pi(),Qi(),H("#readout").hidden=!0,H("#phase").textContent="Stopped")};function gx(n,t,e){let i=n.label.includes("Weighted values")||n.label.includes("Q \xB7 ")?Math.floor(e/4):0;if(De){let s=De==="encoder"&&!n.source?0:t;fr(s,i,-1)}else if(re===4){let s=ut.layers[n.layer].rows[t].heads[i];Mt.selectEdge(n.layer,i,t,s.weights.indexOf(Math.max(...s.weights)))}else re===8?Mt.outline(n.values.length?-1:ut.ranking.findIndex(s=>s.token===ut.vocab[e])):[1,3,5,6,7].includes(re)&&Mt.selectChannel(t,re===5?i:e)}var Oe=em({model:()=>ut,reset(){Ge(),Pi(),nn(void 0,!0),Qi(),H("#phase").textContent="\u25CF  Ready for input"},openTensor(n,t){let e=Eu((i,s)=>In("Tour tensor",s,!0,!0),n,t,void 0,gx);return H("#resumeSignal").textContent="\u25B6 Resume tour",H("#resumeSignal").focus({preventScroll:!0}),e},closeTensor(){Mt.selectChannel(),Mt.outline(),H("aside").hidden=!0,H("#content").replaceChildren()},fly(n){Wl=n;let{stage:t,block:e,view:i,key:s}=n,r=(e??1)-1;if(i==="encoder"||i==="cross")dn=null,ri(i,!1,r,!0),fr(i==="encoder"?0:-1,0,s);else{if(i==="source"){let o=innerWidth/innerHeight<.76;$e(0,!1,Wt(-1,3,-11),o?Wt(-43,29,4):Wt(-21,23,26)),H("#crumb").textContent="Encoder"}else $e(t,!1,e?Wt(-9.6+7*r,1,0):null);t===4&&(vo(0),Mt.selectEdge(r,0,ut.tokens.length-1,s)),history.replaceState(null,"","#flight/"+(i==="source"?"dual":t)+(e?"/"+e:""))}H("#meta").textContent=(i==="source"||i==="encoder"?"Encoder / ":"Decoder / ")+(e?"Block "+e+" / ":"")+(i==="cross"?"Cross-attention":i==="encoder"?"Self-attention":i==="source"?"Input":Pn[t][0]),Wl=null},release(){Ba&&!xo&&Mt.fly(Ba.position,Ba.offset),Ba=null,Wa()},complete(){gm()}});function xx(n){if(Gn){pm(n);return}if(ke&&H(".neighbors")){let t=H(".neighbors").querySelectorAll("a");history.pushState(null,"",t[n<0?0:1].hash),Xa();return}Oe.active()?Oe.step(n):Ii((re+n+Pn.length)%Pn.length)}function yx(n,t,e){Ge();let i=Math.min(2,Math.max(0,Math.floor((n+10)/7)));if(ut.encoder&&e){ri(e,!1,i);return}let s=n<-11?1:n<-10?2:n>11?8:n+9.6-7*i<3.4?t>3?5:4:7;$e(s,!1,Wt(n,s===5?-1.8:.3,t),Wt(-4,5,11)),history.pushState(null,"","#flight/"+s+"/"+(i+1))}var vx=Q1(Mt,{home:()=>Ii(0),inspect:()=>H("#inspect").click(),close:wm,tour:()=>H("#tour").click(),step:xx,map:Sm,board:()=>Ji,jump:yx});H("#phase").textContent="\u25CF  Ready for input";window.onresize=()=>{if(Mt.resize(),H("#tip").hidden=!0,Ji)Ji.view();else if(Oe.active())Oe.refocus();else{if(ni.active()||xo)return;if(ke)Cm(ke);else if(ut.encoder&&De)ri(De,!1,bn,!0,!1);else if(qe>=0){let n=ts;$e(4,!1,Wt(-8+qe*7,5.43,0)),vo(n)}else[3,5,6,7,10].includes(re)?$e(re,!1,Wt(-9.6+bn*7,0,0)):$e(re)}};var zl=!1,Vl=!1,om=0,Ol=performance.now(),Bl=0,_x=H("#progress div"),Hl=H("#scrub"),am=H("#labels"),go=null,ju=!1,Am=H("#world");Am.addEventListener("webglcontextlost",n=>{n.preventDefault(),go===null&&(go=performance.now(),Mt.release(),H("#boot").firstChild.textContent="Restoring the 3D view\u2026 ",H("#boot").hidden=!1,H("#fps").textContent="")});Am.addEventListener("webglcontextrestored",()=>{if(go===null)return;let n=performance.now(),t=n-go;be!==null&&an===null&&(be+=Math.min(t,n-be)),Oe.delay(t),Mt.recover(t),ju=!0,go=null,zl=Vl=!1});var Mx=up(Mt.camera,n=>{n==="decoder"?Ii(4):ri(n)}),cm=-1;function Ju(n){if(go!==null){requestAnimationFrame(Ju);return}vx(n)&&(gr(),si());let t=Oe.tick(n),e=t?(t.x+14)/28:null,i=t?.step.source;ii?(He.elapsed=Math.max(0,(an??n)-be),mo?He.elapsed>=nr&&Yl(ut):Pi()):He&&(He.elapsed=Math.max(0,n-He.started)),be!==null&&td();let s=be===null?0:Rn.prefill,r=Math.max(0,(an??n)-be);if(ni.active()?ni.update(r,As,s,ut.encoder?.tokens.length):document.body.classList.contains("riding")&&si(),be!==null&&!ii){if(t=Rn.trace(r),t.follow=ni.active(),i=t.step.source,e=(t.x+14)/28,(Ri?.step!==t.step||H("#phase").textContent!==t.step.label)&&(H("#phase").textContent=t.step.label,H("#readout").toggleAttribute("data-writing",t.step.section==="KV cache"),H("#readout").textContent=t.step.readout),t.step.section==="KV cache"){let h=sd(t,ut);H("#readout").textContent!==h&&(H("#readout").textContent=h)}Ri=t,Gn&&Gn(t,Rn.steps,ut),t.done&&(t=null,gm(n,mo),ni.active()&&(si(),Ii(mo?0:8)),mo?(ii=!0,e=null,be=n,Ri=null,H("#scrub").hidden=!0,H("#readout").disabled=!0,H("#readout").title="",H("#readout").textContent="Returning \u201C"+He.token+"\u201D to the input"):Pi())}let o=ii?1-He.elapsed/nr:be!==null?Math.max(0,r/(As+s)):e,a=Math.min(1,Math.max(0,o??0));if(a!==cm&&(cm=a,_x.style.transform="scaleX("+a+")",be!==null)){let h=Math.min(999,Math.round(a*1e3));(an!==null||Hl.matches(":hover,:focus")||Math.abs(h-Hl.valueAsNumber)>=10)&&(Hl.value=h)}Mt.compose(!H("aside").hidden&&!ke&&!Oe.reading(),n),Mt.frame(n,e,i?-11:0,t,He);let l=!ke&&(!He||He.elapsed>3700)&&!Oe.active()&&be===null&&H("aside").hidden&&re===0&&!De;Mx(l&&!!ut.encoder&&!xo&&!Ji);let c=l&&!ut.encoder;if(am.hidden===c&&(am.hidden=!c),c&&Ax(),!ke&&be===null&&H("aside").hidden&&!Oe.active()&&n-om>125){om=n;let{x:h,y:f,z:d}=Mt.camera.position,u=yi.find(({point:[g,x,m]})=>(h-g)**2+(f-x)**2+(d-m)**2<.055);u&&(location.hash="node/"+u.id)}!zl&&Vl?(H("#boot").hidden=!0,ju||(H("#fps").title="First frame \xB7 "+Math.round(performance.now())+" ms after navigation"),ju=!1,zl=!0,Ol=n,Bl=0):Vl?Bl++:Vl=!0,zl&&n-Ol>1200&&(H("#fps").textContent=Math.round(Bl*1e3/(n-Ol))+" FPS",Ol=n,Bl=0),requestAnimationFrame(Ju)}var{open:bx,search:Kl}=kp(yi,Pn,{close:Ge,panel:In,highlight:Mt.highlight});function Cm(n,t=!1){let e=Op(n,innerWidth,innerHeight);Mt.dock(n,t),Mt.fly(Wt(...e.target),Wt(...e.offset),t),Mt.highlight(n)}var Sx={"encoder-decoder":["architecture","Encoder\u2013decoder"],"decoder-only":["architecture","Decoder"],"cross-attention":["architecture","Encoder\u2013decoder"],"scaled-dot-product-mha":["attention","MHA"],gqa:["attention","GQA"],mqa:["attention","MQA"],mla:["attention","MLA"],"sliding-window":["mask","Window 4"],rope:["position","RoPE"],nope:["position","None"],sinusoidal:["position","Sinusoidal"],"sinusoidal-position":["position","Sinusoidal"],rmsnorm:["norm","RMSNorm"],layernorm:["norm","LayerNorm"],swiglu:["mlp","SwiGLU"],fp8:["precision","FP8"],"grad-clipping":["training","Clip 1.0"],"label-smoothing":["training","Smooth 0.1"],"switch-moe":["mlp","MoE"],pagedattention:["layout","Paged"]};function Rm(n,t=!1){Mt.compose(!1,performance.now(),t),ke=n,$e(n.stage,t),Cm(n,t);let{raw:e}=n;bx(n);let i=document.createElement("button");i.type="button",i.className="shareNode",i.textContent="Share view",i.onclick=Pm.open,H("#nodeActions").append(i);let s=Sx[e.slug||e.id];if(s){let[r,o]=s,a=document.createElement("button");a.className="primary try",a.textContent="Try "+o,a.onclick=()=>{if(r==="training"){Ii(9),Xl({method:o});return}Ce[r]=o,nn(),r==="architecture"&&e.id==="cross-attention"?ri("cross"):(history.pushState(null,"",Pu(n)),Xa()),H("#phase").textContent=o+" active"},H("#nodeActions").append(a)}}function Ii(n){Ge(),$e(n);let t="#flight/"+(!n&&ut.encoder?"dual":n);location.hash!==t&&history.pushState(null,"",t)}function fr(n,t,e){let s=xi(ut,De==="cross",bn,n,t,e);dn=s,Mt.selectSource(s.q,s.h,s.k),H("#sourceLane")&&(H("#sourceLane").selectedIndex=s.q,H("#sourceHead").selectedIndex=s.h,H("#sourceLayer").selectedIndex=bn,H("#sourceKey").selectedIndex=s.k)}function wx(n){n.replaceChildren();let t=De==="cross";function e(l,c,h){let f=document.createElement("select");return f.id=l,f.setAttribute("aria-label",c),h.forEach(d=>f.add(new Option(d))),n.append(f),f}let i=e("sourceLayer","Attention block",["Block 1","Block 2","Block 3"]),s=e("sourceHead","Attention head",["H1","H2","H3","H4"]),r=l=>(c,h)=>l+(h+1)+" \xB7 "+c,o=e("sourceLane",t?"Target query":"Source query",(t?ut:ut.encoder).tokens.map(r("Q"))),a=e("sourceKey","Source key",ut.encoder.tokens.map(r("K")));i.onchange=()=>ri(De,!1,i.selectedIndex),s.onchange=o.onchange=()=>fr(o.selectedIndex,s.selectedIndex,-1),a.onchange=()=>fr(o.selectedIndex,s.selectedIndex,a.selectedIndex),fr(dn?.q??-1,dn?.h??0,dn?.k??-1)}function ri(n,t=!1,e=1,i=!1,s=!0){i||Ge(),De!==n&&(dn=null);let r=n==="encoder",o=innerWidth/innerHeight<.76,a=Math.max(1,1.219*innerHeight/innerWidth,Math.min(1.36,720/innerHeight));$e(r?0:4,t,Wt(-7.94+7*e,o?11.97:innerHeight<410?9.48:10.05,r?-11:-5.77),(o?Wt(-11.7,1.68,1.48):Wt(-12.99,2.5,3.28)).multiplyScalar(a),n),document.body.classList.add("detail-view"),H("#crumb").textContent=r?"Encoder":"Cross-attention",s&&history.replaceState(null,"","#flight/"+n+"/"+(e+1))}var Pm=hd(()=>{let n=Mt.camera.position.clone().sub(Mt.controls.target);return{title:ke?.raw.name??H("#crumb").textContent,cfg:{...Ce},scope:ji,scale:H("#heightScale").value,record:ke?.id,stage:re,layer:bn,bridge:De,head:dn?.h??ts,query:dn?.q??Cs,key:dn?.k,component:pr,text:$i.value,angle:[...Mt.controls.target.toArray(),...n.toArray()]}});function Xa(n=!1){let t=location.hash,e=ld(t),[i,s,r]=t.slice(1).split("?")[0].split("/");if(H("#snapshot").open&&Pm.close(),ql(!1),Gn&&Ge(),Oe.end(),ke=null,Mt.highlight(null),H("aside").hidden=!0,e?(be!==null&&Pi(),De=dn=null,Qi(),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input",H("#temperature").value=e.cfg.temperature,H("#heightScale").value=e.scale,Object.assign(Ce,e.cfg),ji=e.scope,e.text!==null&&($i.value=e.text,Qu.settle()),ut&&ut.heightScale!==e.scale&&(ut=null),nn(void 0,!0)):ut||nn(),Tx(i,s,r,!!e||n,!!e),!!e&&(ke||(De?fr(e.query,Math.max(0,e.head),e.key):re===4?vo(e.head):re===1&&Ha(e.query,e.component)),e.angle)){let[o,a,l,c,h,f]=e.angle;Mt.fly(Wt(o,a,l),Wt(c,h,f),!0),gr()}}function Tx(n,t,e,i,s){if(n==="flight"&&["encoder","cross","dual"].includes(t)){ut.encoder||(Ce.architecture="Encoder\u2013decoder",nn()),t==="dual"?$e(0,i):ri(t,i,[1,2,3].includes(+e)?+e-1:1,!1,!s);return}let r=n==="node"&&yi.find(o=>o.id===t);if(r)Rm(r,i);else if(n==="flight"&&[3,4,5,6,7,10].includes(+t)&&[1,2,3].includes(+e)){let o={3:-9.6,4:-8,5:-8,6:-7.6,7:-4.7,10:-3.5}[+t]+7*(e-1);$e(+t,i,Wt(o,+t==5?-2:.5,+t==5?3.6:0))}else $e(n==="flight"&&Pn[+t]?+t:0,i)}window.onhashchange=()=>Xa();H("#search").hidden=!1;H("#search").onclick=()=>Kl();H("#browse").onclick=()=>Kl(re);var Ts,Va,Es,Gl=!1,Ga=new Set,Rs=H("#world"),lm=od(H("#tip"),Mt.camera);Rs.addEventListener("pointerdown",n=>{if(Va=null,Ga.add(n.pointerId),Gl=Ga.size>1,Ts=[n.clientX,n.clientY],Gl||n.button!==0){Gl&&gr(),ni.active()&&si(),Es=null;return}let t=be!==null&&Mt.pick(n.clientX,n.clientY);Es=t?.packet?t:null});Rs.addEventListener("wheel",()=>{gr(),ni.active()&&si()},{passive:!0});Rs.addEventListener("pointercancel",n=>{Ga.delete(n.pointerId),Es=null});Rs.addEventListener("pointerup",n=>{Ga.delete(n.pointerId),!(Gl||n.button!==0)&&(!Ts||Math.hypot(n.clientX-Ts[0],n.clientY-Ts[1])>6||(Va={x:n.clientX,y:n.clientY}))});Rs.addEventListener("click",()=>{if(!Va)return;let{x:n,y:t}=Va;Va=null;let e=Es&&Rn?.steps.includes(Es.packet.step)?Es:Mt.pick(n,t),i=yi[e?.entry];if(H("#tip").hidden=!0,Es=null,e?.maskSwitch){Ge();let s=H("#deck-mask");s.value=Ce.mask==="Causal"?"Window 4":"Causal",s.dispatchEvent(new Event("change"));return}if(e?.receipt){mm();return}if(e?.packet){fm(e.token,e.packet);return}if(e&&!i){Ge(),e.section==="Training"&&Xl({target:e.key}),["Encoder","Cross-attention"].includes(e.section)&&!De&&ri(e.section==="Encoder"?"encoder":"cross",!1,e.l),yo(ut,In,e.l,Math.min(ut.tokens.length-1,e.token),e.head,e.caption==="KV cache"?"KV cache":e.section,e.section==="Output"?e.rank:e.key);return}i&&(location.hash==="#node/"+i.id?Rm(i):location.hash="node/"+i.id)});Rs.addEventListener("pointermove",n=>{Ga.has(n.pointerId)&&Ts&&Math.hypot(n.clientX-Ts[0],n.clientY-Ts[1])>6&&(gr(),Ts=null,Es=null,ni.active()&&si());let t=!n.buttons&&Mt.pick(n.clientX,n.clientY),e=yi[t?.entry];if(Mt.highlight(e||ke),H("aside").hidden&&Mt.outline(t?.rank),Rs.style.cursor=t?"pointer":"",t){let i=t.receipt||t.maskSwitch?t.caption:t.section==="Output"?t.caption+" \xB7 logit "+ut.ranking[t.rank].logit.toFixed(3):t.packet?t.caption+" \xB7 Freeze":e?e.raw.name:t.section==="Residual"&&t.caption?t.caption+" \xB7 B"+(t.l+1):(t.caption||t.section)+" \xB7 Inspect "+(t.section==="Input"?"token "+(t.token+1):"block "+(t.l+1));lm(n,i,t.section==="Output"&&re===8,t.box)}else lm(n,null)});Rs.onpointerleave=()=>{H("aside").hidden&&Mt.outline(),H("#tip").hidden=!0,Mt.highlight(ke)};window.addEventListener("keydown",n=>{if(!H("#snapshot").open){if(n.key==="Escape"){if(Oe.reading()){Oe.back();return}if(Gn){Ge();return}ni.active()&&(si(),$e(0)),Ge();return}n.target.matches("input,select,textarea")||(n.key.toLowerCase()==="r"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.repeat&&dm(),n.key===" "&&Oe.active()&&!n.target.matches("button,a")&&(n.preventDefault(),Oe.pause()),n.key===" "&&be!==null&&!n.target.matches("button,a")&&(n.preventDefault(),mr()),n.key==="/"&&(n.preventDefault(),Kl()))}});H("#inspect").onclick=()=>{if(Oe.active())return Oe.inspect();if(Ge(),De&&dn){let{cross:n,q:t,k:e,h:i}=dn;yo(ut,In,bn,n?t:ut.tokens.length-1,i,n?"Cross-attention":"Encoder",{query:t,key:e});return}yo(ut,In,[3,5,6,7,10].includes(re)?bn:qe>=0?qe:Math.max(0,Math.min(2,Math.floor((Mt.controls.target.x+10)/7))),re===1?Mm():ut.tokens.length-1,Math.max(0,ts),re===1?"Input":re===5?"KV cache":re?Pn[re][0]:"Attention",re===1?pr:-1)};var Ex=[[1,"Tokens",-13.21,2.5,-1.5],[4,"Attention",-8,6,-3.4],[7,"Feed-forward",2.25,5.3,-2.3],[8,"Logits",13,5.9,-2.6]].map(([n,t,e,i,s])=>{let r=document.createElement("button");return r.textContent=t,r.style.setProperty("--tone",Pn[n][2]),r.onclick=()=>Ii(n),H("#labels").append(r),{b:r,anchor:Wt(e,i,s)}}),id=yi.filter(n=>n.point[1]>1).map(n=>Wt(...n.point));for(let n=-10.75;n<12;n+=.6)id.push(Wt(n,3.24,-3.6));for(let n=12;n<=16;n+=.5)id.push(Wt(n,4.98,-2.46));var hm="";function Ax(){if(innerWidth<940||innerHeight<660||re||Oe.active())return;let n=Mt.camera.position,t=n.toArray().concat(Mt.controls.target.toArray(),innerWidth,innerHeight).join("/");if(hm===t)return;hm=t;let e=0,i=["#map","#hud","#camera","#mini"].map(r=>H(r).getBoundingClientRect()),s=id.map(r=>r.clone().project(Mt.camera));for(let{b:r,anchor:o}of Ex){let a=o.clone().project(Mt.camera),l=(1+a.x)*innerWidth*.5,c=(1-a.y)*innerHeight*.5;for(let f of s){let d=Math.abs(l-(1+f.x)*innerWidth*.5),u=Math.max(0,d-72);c=Math.min(c,(1-f.y)*innerHeight*.5+4+.043*u*u)}let h=l;for(let f of i)f.right>h-76&&f.left<h+76&&f.top<c-22&&f.bottom>c-63&&f.right+76-h<64&&(h=f.right+76);r.style.setProperty("--shift",l-h+"px"),r.hidden=i.some(f=>f.right>h-76&&f.left<h+76&&f.top<c-22&&f.bottom>c-63)||h<e+128||h<188||h>innerWidth-115||c<146||c>innerHeight*.62||n.y<6||n.z<16||n.x>1||Mt.controls.target.length()>6,r.hidden||(r.style.transform="translate3d("+Math.round(h-58)+"px,"+Math.round(c-57)+"px,0)",e=h)}}Xa(!0);H("#boot").firstChild.textContent="Rendering "+yi.length+" stations\u2026 ";requestAnimationFrame(Ju);function Zl(n){be=an-n,td();let{prefill:t}=Rn;Hl.value=Math.min(999,Math.round(1e3*n/(As+t)))}function mr(){let n=performance.now();an===null?(an=n,ii?be=an-He.elapsed:Zl(Ri?.elapsed??0),H("#hold").textContent="\u25B6"):((Gn||!H("aside").hidden&&(H("#sampleDetail")||H("#compare")))&&Ge(),be+=n-an,an=null,H("#hold").textContent="\u2161")}H("#hold").onclick=mr;H("#scrub").oninput=n=>{if(be===null||ii)return;let t=n.target.valueAsNumber;an===null&&mr(),td();let{prefill:e}=Rn;Zl((As+e)*t/1e3)};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
