var vg=["M2 7 12 2 22 7 12 12ZM2 12 12 17 22 12M2 17 12 22 22 17","M3 5h5v14H3zM11 5h4v14h-4zM18 5h3v14h-3zM5.5 9v4","M2 12C5 12 5 4 8 4S12 20 16 20S19 12 22 12M5 12h1m2 0h1m6 0h1m2 0h1","M3 8h18M3 16h18M6 4v16M12 6v12M18 3v18","M3 19C3 0 12 0 12 19C12 2 21 2 21 19M3 19C4 6 20 6 21 19M2 20h2m7 0h2m7 0h2","M4 6a8 3.4 0 1 0 16 0a8 3.4 0 1 0-16 0v12c0 4.4 16 4.4 16 0V6M4 12c0 4.4 16 4.4 16 0","M2 15h4c4 0 3-9 7-9h7m-4-4 4 4-4 4M6 15h6m5-4v8m-4-4h8","M3 10 9 5M3 14l6 5m6 0 6-5M15 5l6 5M3 10v4M21 10v4M10 3v18m4-18v18","M3 20h18M5 16V9m5 7V4m5 12v-6m5 6v-3","M3 4v16h18M6 6l5 7 4-3 5 6","M2 20h6v-6h6V8h6V3M3 11V5h6"];function Xf(n,t,e,i,s){let r=matchMedia("(max-width: 900px), (max-height: 680px)");n.setAttribute("aria-label","Districts");let o=document.createElement("div");o.id="districtCue",o.setAttribute("role","status"),o.hidden=!0,t.append(o);let a=e.map((p,_)=>i.filter(y=>y.stage===_).length),l=e.map(([p,,_],y)=>{let v=document.createElement("button");return v.style.setProperty("--c",_),v.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+vg[y]+'"/></svg><span>'+p+"</span>",v.title=p,v.setAttribute("aria-label",p),v.onclick=()=>s(y),n.append(v),v}),c=-1,h=null,f=!1;function d(p){if(p===c||(l[c]?.classList.remove("proposed"),c=p,o.hidden=p<0,p<0))return;let[_,,y]=e[p];l[p].classList.add("proposed"),o.style.setProperty("--c",y);let v=document.createElement("small");v.textContent=a[p],v.setAttribute("aria-label",a[p]+" entries"),o.replaceChildren(_,v)}function u(p){return l.indexOf(p.target.closest("button"))}function g(){h&&(f=!0),h=null,d(-1)}function x(p){g(),l.forEach((_,y)=>{_.classList.toggle("active",y===p),y===p?_.setAttribute("aria-current","location"):_.removeAttribute("aria-current")})}function m(p){if(!h||p.pointerId!==h.id)return;let{centres:_,across:y,rect:v}=h,b=p.clientX,S=p.clientY;if(b<v.left-14||b>v.right+14||S<v.top-14||S>v.bottom+14)return d(-1);let E=y?b:S,T=0;for(let M=1;M<_.length;M++)Math.abs(_[M]-E)<Math.abs(_[T]-E)&&(T=M);d(T)}n.addEventListener("pointerdown",p=>{if(f=!1,!r.matches||!p.isPrimary||p.button!==0)return;let _=u(p);if(_<0)return;let y=n.getBoundingClientRect(),v=y.width>y.height,b=l.map(S=>{let{x:E,y:T,width:M,height:w}=S.getBoundingClientRect();return v?E+.5*M:T+.5*w});h={id:p.pointerId,rect:y,across:v,centres:b},l[_].setPointerCapture(p.pointerId),d(_)}),n.addEventListener("pointermove",m),n.addEventListener("pointerup",p=>{if(!h||p.pointerId!==h.id)return;m(p);let _=c;h=null,d(-1),f=!0,_>=0&&s(_)}),n.addEventListener("click",p=>{f&&p.detail>0&&(p.preventDefault(),p.stopImmediatePropagation()),f=!1},!0);for(let p of["pointercancel","lostpointercapture"])n.addEventListener(p,_=>{_.pointerId===h?.id&&g()});n.addEventListener("pointerover",p=>{r.matches&&!h&&p.pointerType==="mouse"&&d(u(p))}),n.addEventListener("pointerleave",()=>{h||d(-1)}),n.addEventListener("focusin",p=>{r.matches&&!h&&p.target.matches(":focus-visible")&&d(u(p))}),n.addEventListener("focusout",()=>{h||d(-1)}),window.addEventListener("pointerdown",p=>{h&&p.pointerId!==h.id&&g()},!0),window.addEventListener("keydown",p=>{p.key==="Escape"&&g()});for(let p of["resize","blur"])window.addEventListener(p,g);return{select:x}}var Ks={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sp=0,qu=1,wp=2;var Yu=1,Tp=2,qi=3,ms=0,kn=1,Wn=2,vs=0,_r=1,Qn=2,Ku=3,Zu=4,Ep=5,Hs=100,Ap=101,Cp=102,Rp=103,Pp=104,Ip=200,Lp=201,Dp=202,Fp=203,pc=204,mc=205,kp=206,Up=207,Np=208,Op=209,zp=210,Bp=211,Vp=212,Hp=213,Gp=214,Yc=0,Kc=1,Zc=2,br=3,jc=4,Jc=5,$c=6,Qc=7,tl=0,Wp=1,Xp=2,_s=0,qp=1,Yp=2,Kp=3,Zp=4,jp=5,Jp=6,$p=7;var ju=300,Ir=301,Lr=302,el=303,nl=304,Va=306,gc=1e3,Vs=1001,xc=1002,Gn=1003,Qp=1004;var Ha=1005;var Jn=1006,il=1007;var Yi=1008;var Ii=1009,Ju=1010,$u=1011,Io=1012,sl=1013,Ki=1014,Li=1015,Lo=1016,rl=1017,ol=1018,Do=1020,Qu=35902,td=35899,ed=1021,nd=1022,fi=1023,bo=1026,Fo=1027,ko=1028,al=1029,id=1030,cl=1031;var ll=1033,Ga=33776,Wa=33777,Xa=33778,qa=33779,hl=35840,ul=35841,dl=35842,fl=35843,pl=36196,ml=37492,gl=37496,xl=37808,yl=37809,vl=37810,_l=37811,bl=37812,Ml=37813,Sl=37814,wl=37815,Tl=37816,El=37817,Al=37818,Cl=37819,Rl=37820,Pl=37821,Il=36492,Ll=36494,Dl=36495,Fl=36283,kl=36284,Ul=36285,Nl=36286;var ma=2300,yc=2301,fc=2302,Nu=2400,Ou=2401,zu=2402;var t1=3200,e1=3201;var Ol=0,n1=1,bs="",Dn="srgb",Mr="srgb-linear",ga="linear",Oe="srgb";var vr=7680;var Bu=519,i1=512,s1=513,r1=514,sd=515,o1=516,a1=517,c1=518,l1=519,vc=35044,Zi=35048,rd=35040;var od="300 es",Ai=2e3,xa=2001;var Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qf=1234567,vo=Math.PI/180,Mo=180/Math.PI;function fs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function ad(n,t){return(n%t+t)%t}function _g(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function bg(n,t,e){return n!==t?(e-n)/(t-n):0}function da(n,t,e){return(1-e)*n+e*t}function Mg(n,t,e,i){return da(n,t,1-Math.exp(-e*i))}function Sg(n,t=1){return t-Math.abs(ad(n,t*2)-t)}function wg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Tg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Eg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ag(n,t){return n+Math.random()*(t-n)}function Cg(n){return n*(.5-Math.random())}function Rg(n){n!==void 0&&(qf=n);let t=qf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pg(n){return n*vo}function Ig(n){return n*Mo}function Lg(n){return(n&n-1)===0&&n!==0}function Dg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Fg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function kg(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ei(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ne(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _e={DEG2RAD:vo,RAD2DEG:Mo,generateUUID:fs,clamp:ve,euclideanModulo:ad,mapLinear:_g,inverseLerp:bg,lerp:da,damp:Mg,pingpong:Sg,smoothstep:wg,smootherstep:Tg,randInt:Eg,randFloat:Ag,randFloatSpread:Cg,seededRandom:Rg,degToRad:Pg,radToDeg:Ig,isPowerOfTwo:Lg,ceilPowerOfTwo:Dg,floorPowerOfTwo:Fg,setQuaternionFromProperEuler:kg,normalize:Ne,denormalize:Ei},Ut=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==d||c!==u||h!==g){let m=1-a,p=l*d+c*u+h*g+f*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),S=Math.atan2(b,p*_);m=Math.sin(m*S)/b,a=Math.sin(a*S)/b}let v=a*_;if(l=l*m+d*v,c=c*m+u*v,h=h*m+g*v,f=f*m+x*v,m===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*u-c*d,t[e+1]=l*g+h*d+c*f-a*u,t[e+2]=c*g+h*u+a*d-l*f,t[e+3]=h*g-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),d=l(i/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return hu.copy(this).projectOnVector(t),this.sub(hu)}reflect(t){return this.sub(hu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hu=new F,Yf=new wn,le=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],x=s[0],m=s[3],p=s[6],_=s[1],y=s[4],v=s[7],b=s[2],S=s[5],E=s[8];return r[0]=o*x+a*_+l*b,r[3]=o*m+a*y+l*S,r[6]=o*p+a*v+l*E,r[1]=c*x+h*_+f*b,r[4]=c*m+h*y+f*S,r[7]=c*p+h*v+f*E,r[2]=d*x+u*_+g*b,r[5]=d*m+u*y+g*S,r[8]=d*p+u*v+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,g=e*f+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(uu.makeScale(t,e)),this}rotate(t){return this.premultiply(uu.makeRotation(-t)),this}translate(t,e){return this.premultiply(uu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uu=new le;function cd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h1(){let n=ya("canvas");return n.style.display="block",n}var Kf={};function So(n){n in Kf||(Kf[n]=!0,console.warn(n))}function u1(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Zf=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jf=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ug(){let n={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(s.r=_o(s.r),s.g=_o(s.g),s.b=_o(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return So("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return So("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Mr]:{primaries:t,whitePoint:i,transfer:ga,toXYZ:Zf,fromXYZ:jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:i,transfer:Oe,toXYZ:Zf,fromXYZ:jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),n}var Pe=Ug();function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _o(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ro,_c=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ro===void 0&&(ro=ya("canvas")),ro.width=t.width,ro.height=t.height;let s=ro.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ro}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ya("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ps(e[i]/255)*255):e[i]=ps(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ng=0,wo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(du(s[o].image)):r.push(du(s[o]))}else r=du(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function du(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Og=0,fu=new F,Fn=class n extends Wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Vs,s=Vs,r=Jn,o=Yi,a=fi,l=Ii,c=n.DEFAULT_ANISOTROPY,h=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=fs(),this.name="",this.source=new wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fu).x}get height(){return this.source.getSize(fu).y}get depth(){return this.source.getSize(fu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gc:t.x=t.x-Math.floor(t.x);break;case Vs:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gc:t.y=t.y-Math.floor(t.y);break;case Vs:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=ju;Fn.DEFAULT_ANISOTROPY=1;var We=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(u+1)/2,b=(p+1)/2,S=(h+d)/4,E=(f+x)/4,T=(g+m)/4;return y>v&&y>b?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=E/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=T/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=E/r,s=T/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bc=class extends Wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Fn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends bc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},va=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mc=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Se=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),B0.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),B0.copy(i.boundingBox)),B0.applyMatrix4(t.matrixWorld),this.union(B0)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ra),V0.subVectors(this.max,ra),oo.subVectors(t.a,ra),ao.subVectors(t.b,ra),co.subVectors(t.c,ra),ks.subVectors(ao,oo),Us.subVectors(co,ao),mr.subVectors(oo,co);let e=[0,-ks.z,ks.y,0,-Us.z,Us.y,0,-mr.z,mr.y,ks.z,0,-ks.x,Us.z,0,-Us.x,mr.z,0,-mr.x,-ks.y,ks.x,0,-Us.y,Us.x,0,-mr.y,mr.x,0];return!pu(e,oo,ao,co,V0)||(e=[1,0,0,0,1,0,0,0,1],!pu(e,oo,ao,co,V0))?!1:(H0.crossVectors(ks,Us),e=[H0.x,H0.y,H0.z],pu(e,oo,ao,co,V0))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new F,new F,new F,new F,new F,new F,new F,new F],Si=new F,B0=new Se,oo=new F,ao=new F,co=new F,ks=new F,Us=new F,mr=new F,ra=new F,V0=new F,H0=new F,gr=new F;function pu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){gr.fromArray(n,r);let a=s.x*Math.abs(gr.x)+s.y*Math.abs(gr.y)+s.z*Math.abs(gr.z),l=t.dot(gr),c=e.dot(gr),h=i.dot(gr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var zg=new Se,oa=new F,mu=new F,ci=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):zg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oa.subVectors(t,this.center);let e=oa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(oa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oa.copy(t.center).add(mu)),this.expandByPoint(oa.copy(t.center).sub(mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cs=new F,gu=new F,G0=new F,Ns=new F,xu=new F,W0=new F,yu=new F,gs=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,e),cs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){gu.copy(t).add(e).multiplyScalar(.5),G0.copy(e).sub(t).normalize(),Ns.copy(this.origin).sub(gu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(G0),a=Ns.dot(this.direction),l=-Ns.dot(G0),c=Ns.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*l-a,d=o*a-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(gu).addScaledVector(G0,d),u}intersectSphere(t,e){cs.subVectors(t.center,this.origin);let i=cs.dot(this.direction),s=cs.dot(cs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,e,i,s,r){xu.subVectors(e,t),W0.subVectors(i,t),yu.crossVectors(xu,W0);let o=this.direction.dot(yu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ns.subVectors(this.origin,t);let l=a*this.direction.dot(W0.crossVectors(Ns,W0));if(l<0)return null;let c=a*this.direction.dot(xu.cross(Ns));if(c<0||l+c>o)return null;let h=-a*Ns.dot(yu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,d,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,d,u,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,f,d,u,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/lo.setFromMatrixColumn(t,0).length(),r=1/lo.setFromMatrixColumn(t,1).length(),o=1/lo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,g=c*h,x=c*f;e[0]=d+x*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,g=c*h,x=c*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+g,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bg,t,Vg)}lookAt(t,e,i){let s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Os.crossVectors(i,Zn),Os.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Os.crossVectors(i,Zn)),Os.normalize(),X0.crossVectors(Zn,Os),s[0]=Os.x,s[4]=X0.x,s[8]=Zn.x,s[1]=Os.y,s[5]=X0.y,s[9]=Zn.y,s[2]=Os.z,s[6]=X0.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],y=i[7],v=i[11],b=i[15],S=s[0],E=s[4],T=s[8],M=s[12],w=s[1],A=s[5],R=s[9],C=s[13],P=s[2],I=s[6],L=s[10],N=s[14],U=s[3],B=s[7],V=s[11],Y=s[15];return r[0]=o*S+a*w+l*P+c*U,r[4]=o*E+a*A+l*I+c*B,r[8]=o*T+a*R+l*L+c*V,r[12]=o*M+a*C+l*N+c*Y,r[1]=h*S+f*w+d*P+u*U,r[5]=h*E+f*A+d*I+u*B,r[9]=h*T+f*R+d*L+u*V,r[13]=h*M+f*C+d*N+u*Y,r[2]=g*S+x*w+m*P+p*U,r[6]=g*E+x*A+m*I+p*B,r[10]=g*T+x*R+m*L+p*V,r[14]=g*M+x*C+m*N+p*Y,r[3]=_*S+y*w+v*P+b*U,r[7]=_*E+y*A+v*I+b*B,r[11]=_*T+y*R+v*L+b*V,r[15]=_*M+y*C+v*N+b*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*d+i*c*d+s*a*u-i*l*u)+x*(+e*l*u-e*c*d+r*o*d-s*o*u+s*c*h-r*l*h)+m*(+e*c*f-e*a*u-r*o*f+i*o*u+r*a*h-i*c*h)+p*(-s*a*h-e*l*f+e*a*d+s*o*f-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=f*m*c-x*d*c+x*l*u-a*m*u-f*l*p+a*d*p,y=g*d*c-h*m*c-g*l*u+o*m*u+h*l*p-o*d*p,v=h*x*c-g*f*c+g*a*u-o*x*u-h*a*p+o*f*p,b=g*f*l-h*x*l-g*a*d+o*x*d+h*a*m-o*f*m,S=e*_+i*y+s*v+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=_*E,t[1]=(x*d*r-f*m*r-x*s*u+i*m*u+f*s*p-i*d*p)*E,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*E,t[3]=(f*l*r-a*d*r-f*s*c+i*d*c+a*s*u-i*l*u)*E,t[4]=y*E,t[5]=(h*m*r-g*d*r+g*s*u-e*m*u-h*s*p+e*d*p)*E,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*E,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*u+e*l*u)*E,t[8]=v*E,t[9]=(g*f*r-h*x*r-g*i*u+e*x*u+h*i*p-e*f*p)*E,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*E,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*u-e*a*u)*E,t[12]=b*E,t[13]=(h*x*s-g*f*s+g*i*d-e*x*d-h*i*m+e*f*m)*E,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*E,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*d+e*a*d)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,g=r*f,x=o*h,m=o*f,p=a*f,_=l*c,y=l*h,v=l*f,b=i.x,S=i.y,E=i.z;return s[0]=(1-(x+p))*b,s[1]=(u+v)*b,s[2]=(g-y)*b,s[3]=0,s[4]=(u-v)*S,s[5]=(1-(d+p))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+y)*E,s[9]=(m-_)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=lo.set(s[0],s[1],s[2]).length(),o=lo.set(s[4],s[5],s[6]).length(),a=lo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wi.copy(this);let c=1/r,h=1/o,f=1/a;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=f,wi.elements[9]*=f,wi.elements[10]*=f,e.setFromRotationMatrix(wi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ai,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Ai)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===xa)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ai,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Ai)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===xa)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},lo=new F,wi=new de,Bg=new F(0,0,0),Vg=new F(1,1,1),Os=new F,X0=new F,Zn=new F,Jf=new de,$f=new wn,li=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $f.setFromEuler(this),this.setFromQuaternion($f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var To=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hg=0,Qf=new F,ho=new wn,ls=new de,q0=new F,aa=new F,Gg=new F,Wg=new wn,tp=new F(1,0,0),ep=new F(0,1,0),np=new F(0,0,1),ip={type:"added"},Xg={type:"removed"},uo={type:"childadded",child:null},vu={type:"childremoved",child:null},cn=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new li,i=new wn,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new le}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ho.setFromAxisAngle(t,e),this.quaternion.multiply(ho),this}rotateOnWorldAxis(t,e){return ho.setFromAxisAngle(t,e),this.quaternion.premultiply(ho),this}rotateX(t){return this.rotateOnAxis(tp,t)}rotateY(t){return this.rotateOnAxis(ep,t)}rotateZ(t){return this.rotateOnAxis(np,t)}translateOnAxis(t,e){return Qf.copy(t).applyQuaternion(this.quaternion),this.position.add(Qf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tp,t)}translateY(t){return this.translateOnAxis(ep,t)}translateZ(t){return this.translateOnAxis(np,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?q0.copy(t):q0.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(aa,q0,this.up):ls.lookAt(q0,aa,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),ho.setFromRotationMatrix(ls),this.quaternion.premultiply(ho.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ip),uo.child=t,this.dispatchEvent(uo),uo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xg),vu.child=t,this.dispatchEvent(vu),vu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ls.multiply(t.parent.matrixWorld)),t.applyMatrix4(ls),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ip),uo.child=t,this.dispatchEvent(uo),uo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,t,Gg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,Wg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};cn.DEFAULT_UP=new F(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new F,hs=new F,_u=new F,us=new F,fo=new F,po=new F,sp=new F,bu=new F,Mu=new F,Su=new F,wu=new We,Tu=new We,Eu=new We,ds=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ti.subVectors(t,e),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ti.subVectors(s,e),hs.subVectors(i,e),_u.subVectors(t,e);let o=Ti.dot(Ti),a=Ti.dot(hs),l=Ti.dot(_u),c=hs.dot(hs),h=hs.dot(_u),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,us.x),l.addScaledVector(o,us.y),l.addScaledVector(a,us.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return wu.setScalar(0),Tu.setScalar(0),Eu.setScalar(0),wu.fromBufferAttribute(t,e),Tu.fromBufferAttribute(t,i),Eu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wu,r.x),o.addScaledVector(Tu,r.y),o.addScaledVector(Eu,r.z),o}static isFrontFacing(t,e,i,s){return Ti.subVectors(i,e),hs.subVectors(t,e),Ti.cross(hs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Ti.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;fo.subVectors(s,i),po.subVectors(r,i),bu.subVectors(t,i);let l=fo.dot(bu),c=po.dot(bu);if(l<=0&&c<=0)return e.copy(i);Mu.subVectors(t,s);let h=fo.dot(Mu),f=po.dot(Mu);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(fo,o);Su.subVectors(t,r);let u=fo.dot(Su),g=po.dot(Su);if(g>=0&&u<=g)return e.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(po,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return sp.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(sp,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(fo,o).addScaledVector(po,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},d1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},Y0={h:0,s:0,l:0};function Au(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Pe.workingColorSpace){if(t=ad(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Au(o,r,t+1/3),this.g=Au(o,r,t),this.b=Au(o,r,t-1/3)}return Pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Dn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){let i=d1[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=_o(t.r),this.g=_o(t.g),this.b=_o(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return Pe.workingToColorSpace(Sn.copy(this),t),Math.round(ve(Sn.r*255,0,255))*65536+Math.round(ve(Sn.g*255,0,255))*256+Math.round(ve(Sn.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(Sn.copy(this),e);let i=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Dn){Pe.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,i=Sn.g,s=Sn.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+e,zs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zs),t.getHSL(Y0);let i=da(zs.h,Y0.h,e),s=da(zs.s,Y0.s,e),r=da(zs.l,Y0.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new ot;ot.NAMES=d1;var qg=0,Ri=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=_r,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(i.blending=this.blending),this.side!==ms&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pc&&(i.blendSrc=this.blendSrc),this.blendDst!==mc&&(i.blendDst=this.blendDst),this.blendEquation!==Hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Xi=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var an=new F,K0=new Ut,Yg=0,vn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vc,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)K0.fromBufferAttribute(this,e),K0.applyMatrix3(t),this.setXY(e,K0.x,K0.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vc&&(t.usage=this.usage),t}};var _a=class extends vn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ba=class extends vn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends vn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Kg=0,oi=new de,Cu=new cn,mo=new F,jn=new Se,ca=new Se,pn=new F,me=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cd(t)?ba:_a)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new le().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return Cu.lookAt(t),Cu.updateMatrix(),this.applyMatrix4(Cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Se);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ca.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(jn.min,ca.min),jn.expandByPoint(pn),pn.addVectors(jn.max,ca.max),jn.expandByPoint(pn)):(jn.expandByPoint(ca.min),jn.expandByPoint(ca.max))}jn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pn.fromBufferAttribute(a,c),l&&(mo.fromBufferAttribute(t,c),pn.add(mo)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new F,l[T]=new F;let c=new F,h=new F,f=new F,d=new Ut,u=new Ut,g=new Ut,x=new F,m=new F;function p(T,M,w){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,w),d.fromBufferAttribute(r,T),u.fromBufferAttribute(r,M),g.fromBufferAttribute(r,w),h.sub(c),f.sub(c),u.sub(d),g.sub(d);let A=1/(u.x*g.y-g.x*u.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(A),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(A),a[T].add(x),a[M].add(x),a[w].add(x),l[T].add(m),l[M].add(m),l[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,M=_.length;T<M;++T){let w=_[T],A=w.start,R=w.count;for(let C=A,P=A+R;C<P;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new F,v=new F,b=new F,S=new F;function E(T){b.fromBufferAttribute(s,T),S.copy(b);let M=a[T];y.copy(M),y.sub(b.multiplyScalar(b.dot(M))).normalize(),v.crossVectors(S,M);let A=v.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,A)}for(let T=0,M=_.length;T<M;++T){let w=_[T],A=w.start,R=w.count;for(let C=A,P=A+R;C<P;C+=3)E(t.getX(C+0)),E(t.getX(C+1)),E(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[u++]}return new vn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rp=new de,xr=new gs,Z0=new ci,op=new F,j0=new F,J0=new F,$0=new F,Ru=new F,Q0=new F,ap=new F,tc=new F,ge=class extends cn{constructor(t=new me,e=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Q0.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ru.fromBufferAttribute(f,t),o?Q0.addScaledVector(Ru,h):Q0.addScaledVector(Ru.sub(e),h))}e.add(Q0)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Z0.copy(i.boundingSphere),Z0.applyMatrix4(r),xr.copy(t.ray).recast(t.near),!(Z0.containsPoint(xr.origin)===!1&&(xr.intersectSphere(Z0,op)===null||xr.origin.distanceToSquared(op)>(t.far-t.near)**2))&&(rp.copy(r).invert(),xr.copy(t.ray).applyMatrix4(rp),!(i.boundingBox!==null&&xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,u.start),y=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let v=_,b=y;v<b;v+=3){let S=a.getX(v),E=a.getX(v+1),T=a.getX(v+2);s=ec(this,p,t,i,c,h,f,S,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=ec(this,o,t,i,c,h,f,_,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,u.start),y=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let v=_,b=y;v<b;v+=3){let S=v,E=v+1,T=v+2;s=ec(this,p,t,i,c,h,f,S,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let _=m,y=m+1,v=m+2;s=ec(this,o,t,i,c,h,f,_,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Zg(n,t,e,i,s,r,o,a){let l;if(t.side===kn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ms,a),l===null)return null;tc.copy(a),tc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(tc);return c<e.near||c>e.far?null:{distance:c,point:tc.clone(),object:n}}function ec(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,j0),n.getVertexPosition(l,J0),n.getVertexPosition(c,$0);let h=Zg(n,t,e,i,j0,J0,$0,ap);if(h){let f=new F;ds.getBarycoord(ap,j0,J0,$0,f),s&&(h.uv=ds.getInterpolatedAttribute(s,a,l,c,f,new Ut)),r&&(h.uv1=ds.getInterpolatedAttribute(r,a,l,c,f,new Ut)),o&&(h.normal=ds.getInterpolatedAttribute(o,a,l,c,f,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};ds.getNormal(j0,J0,$0,d.normal),h.face=d,h.barycoord=f}return h}var _n=class n extends me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2));function g(x,m,p,_,y,v,b,S,E,T,M){let w=v/E,A=b/T,R=v/2,C=b/2,P=S/2,I=E+1,L=T+1,N=0,U=0,B=new F;for(let V=0;V<L;V++){let Y=V*A-C;for(let st=0;st<I;st++){let G=st*w-R;B[x]=G*_,B[m]=Y*y,B[p]=P,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=S>0?1:-1,h.push(B.x,B.y,B.z),f.push(st/E),f.push(1-V/T),N+=1}}for(let V=0;V<T;V++)for(let Y=0;Y<E;Y++){let st=d+Y+I*V,G=d+Y+I*(V+1),tt=d+(Y+1)+I*(V+1),it=d+(Y+1)+I*V;l.push(st,G,it),l.push(G,tt,it),U+=6}a.addGroup(u,U,M),u+=U,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Dr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Tn(n){let t={};for(let e=0;e<n.length;e++){let i=Dr(n[e]);for(let s in i)t[s]=i[s]}return t}function jg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ld(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var f1={clone:Dr,merge:Tn},Jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=jg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ma=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bs=new F,cp=new Ut,lp=new Ut,mn=class extends Ma{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z)}getViewSize(t,e){return this.getViewBounds(t,cp,lp),e.subVectors(lp,cp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},go=-90,xo=1,Sc=class extends cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(go,xo,t,e);s.layers=this.layers,this.add(s);let r=new mn(go,xo,t,e);r.layers=this.layers,this.add(r);let o=new mn(go,xo,t,e);o.layers=this.layers,this.add(o);let a=new mn(go,xo,t,e);a.layers=this.layers,this.add(a);let l=new mn(go,xo,t,e);l.layers=this.layers,this.add(l);let c=new mn(go,xo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Sa=class extends Fn{constructor(t=[],e=Ir,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wc=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:vs});r.uniforms.tEquirect.value=e;let o=new ge(s,r),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Jn),new Sc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ci=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qg={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ci;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},wa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Sr=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ta=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vc,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ln=new F,Ea=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ei(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new vn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ao=class extends Fn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Gn,h=Gn,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wr=class extends vn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yo=new de,hp=new de,nc=[],up=new Se,t4=new de,la=new ge,ha=new ci,Gs=class extends ge{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,t4)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Se),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yo),up.copy(t.boundingBox).applyMatrix4(yo),this.boundingBox.union(up)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yo),ha.copy(t.boundingSphere).applyMatrix4(yo),this.boundingSphere.union(ha)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(i),t.ray.intersectsSphere(ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yo),hp.multiplyMatrices(i,yo),la.matrixWorld=hp,la.raycast(t,nc);for(let o=0,a=nc.length;o<a;o++){let l=nc[o];l.instanceId=r,l.object=this,e.push(l)}nc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ao(new Float32Array(s*this.count),s,this.count,ko,Li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pu=new F,e4=new F,n4=new le,ai=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Pu.subVectors(i,e).cross(e4.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Pu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||n4.getNormalMatrix(t),s=this.coplanarPoint(Pu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},yr=new ci,i4=new Ut(.5,.5),ic=new F,Ws=class{constructor(t=new ai,e=new ai,i=new ai,s=new ai,r=new ai,o=new ai){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],y=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,u-h,p-g,b-_).normalize(),s[1].setComponents(c+o,u+h,p+g,b+_).normalize(),s[2].setComponents(c+a,u+f,p+x,b+y).normalize(),s[3].setComponents(c-a,u-f,p-x,b-y).normalize(),i)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,u-d,p-m,b-v).normalize();else if(s[4].setComponents(c-l,u-d,p-m,b-v).normalize(),e===Ai)s[5].setComponents(c+l,u+d,p+m,b+v).normalize();else if(e===xa)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(t){yr.center.set(0,0,0);let e=i4.distanceTo(t.center);return yr.radius=.7071067811865476+e,yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ic.x=s.normal.x>0?t.max.x:t.min.x,ic.y=s.normal.y>0?t.max.y:t.min.y,ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ic)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xs=class extends Ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Tc=new F,Ec=new F,dp=new de,ua=new gs,sc=new ci,Iu=new F,fp=new F,Co=class extends cn{constructor(t=new me,e=new xs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Tc.fromBufferAttribute(e,s-1),Ec.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Tc.distanceTo(Ec);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sc.copy(i.boundingSphere),sc.applyMatrix4(s),sc.radius+=r,t.ray.intersectsSphere(sc)===!1)return;dp.copy(s).invert(),ua.copy(t.ray).applyMatrix4(dp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=u,m=g-1;x<m;x+=c){let p=h.getX(x),_=h.getX(x+1),y=rc(this,t,ua,l,p,_,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(u),p=rc(this,t,ua,l,x,m,g-1);p&&e.push(p)}}else{let u=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=u,m=g-1;x<m;x+=c){let p=rc(this,t,ua,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=rc(this,t,ua,l,g-1,u,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Tc.fromBufferAttribute(a,s),Ec.fromBufferAttribute(a,r),e.distanceSqToSegment(Tc,Ec,Iu,fp)>i)return;Iu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Iu);if(!(c<t.near||c>t.far))return{distance:c,point:fp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var pp=new F,mp=new F,Tr=class extends Co{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)pp.fromBufferAttribute(e,s),mp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+pp.distanceTo(mp);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ac=class extends Ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gp=new de,Vu=new gs,oc=new ci,ac=new F,hi=class extends cn{constructor(t=new me,e=new Ac){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oc.copy(i.boundingSphere),oc.applyMatrix4(s),oc.radius+=r,t.ray.intersectsSphere(oc)===!1)return;gp.copy(s).invert(),Vu.copy(t.ray).applyMatrix4(gp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=d,x=u;g<x;g++){let m=c.getX(g);ac.fromBufferAttribute(f,m),xp(ac,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=d,x=u;g<x;g++)ac.fromBufferAttribute(f,g),xp(ac,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xp(n,t,e,i,s,r,o){let a=Vu.distanceSqToPoint(n);if(a<e){let l=new F;Vu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Er=class extends Fn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ar=class extends Fn{constructor(t,e,i=Ki,s,r,o,a=Gn,l=Gn,c,h=bo,f=1){if(h!==bo&&h!==Fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Aa=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ca=class n extends me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(u,2));function _(){let v=new F,b=new F,S=0,E=(e-t)/i;for(let T=0;T<=r;T++){let M=[],w=T/r,A=w*(e-t)+t;for(let R=0;R<=s;R++){let C=R/s,P=C*l+a,I=Math.sin(P),L=Math.cos(P);b.x=A*I,b.y=-w*i+m,b.z=A*L,f.push(b.x,b.y,b.z),v.set(I,E,L).normalize(),d.push(v.x,v.y,v.z),u.push(C,1-w),M.push(g++)}x.push(M)}for(let T=0;T<s;T++)for(let M=0;M<r;M++){let w=x[M][T],A=x[M+1][T],R=x[M+1][T+1],C=x[M][T+1];(t>0||M!==0)&&(h.push(w,A,C),S+=3),(e>0||M!==r-1)&&(h.push(A,R,C),S+=3)}c.addGroup(p,S,0),p+=S}function y(v){let b=g,S=new Ut,E=new F,T=0,M=v===!0?t:e,w=v===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,m*w,0),d.push(0,w,0),u.push(.5,.5),g++;let A=g;for(let R=0;R<=s;R++){let P=R/s*l+a,I=Math.cos(P),L=Math.sin(P);E.x=M*L,E.y=m*w,E.z=M*I,f.push(E.x,E.y,E.z),d.push(0,w,0),S.x=I*.5+.5,S.y=L*.5*w+.5,u.push(S.x,S.y),g++}for(let R=0;R<s;R++){let C=b+R,P=A+R;v===!0?h.push(P,P+1,C):h.push(P+1,P,C),T+=3}c.addGroup(p,T,v===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cc=class n extends me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new F,v=new F,b=new F;for(let S=0;S<e.length;S+=3)u(e[S+0],y),u(e[S+1],v),u(e[S+2],b),l(y,v,b,_)}function l(_,y,v,b){let S=b+1,E=[];for(let T=0;T<=S;T++){E[T]=[];let M=_.clone().lerp(v,T/S),w=y.clone().lerp(v,T/S),A=S-T;for(let R=0;R<=A;R++)R===0&&T===S?E[T][R]=M:E[T][R]=M.clone().lerp(w,R/A)}for(let T=0;T<S;T++)for(let M=0;M<2*(S-T)-1;M++){let w=Math.floor(M/2);M%2===0?(d(E[T][w+1]),d(E[T+1][w]),d(E[T][w])):(d(E[T][w+1]),d(E[T+1][w+1]),d(E[T+1][w]))}}function c(_){let y=new F;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new F;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=m(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(v,1-b)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],b=o[_+4],S=Math.max(y,v,b),E=Math.min(y,v,b);S>.9&&E<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function u(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let _=new F,y=new F,v=new F,b=new F,S=new Ut,E=new Ut,T=new Ut;for(let M=0,w=0;M<r.length;M+=9,w+=6){_.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),S.set(o[w+0],o[w+1]),E.set(o[w+2],o[w+3]),T.set(o[w+4],o[w+5]),b.copy(_).add(y).add(v).divideScalar(3);let A=m(b);x(S,w+0,_,A),x(E,w+2,y,A),x(T,w+4,v,A)}}function x(_,y,v,b){b<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var cc=new F,lc=new F,Lu=new F,hc=new ds,Ra=class extends me{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(vo*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),d={},u=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:p}=hc;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),hc.getNormal(Lu),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=f[_],b=f[y],S=hc[h[_]],E=hc[h[y]],T=`${v}_${b}`,M=`${b}_${v}`;M in d&&d[M]?(Lu.dot(d[M].normal)<=r&&(u.push(S.x,S.y,S.z),u.push(E.x,E.y,E.z)),d[M]=null):T in d||(d[T]={index0:c[_],index1:c[y],normal:Lu.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:m}=d[g];cc.fromBufferAttribute(a,x),lc.fromBufferAttribute(a,m),u.push(cc.x,cc.y,cc.z),u.push(lc.x,lc.y,lc.z)}this.setAttribute("position",new ee(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ut:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,s=[],r=[],o=[],a=new F,l=new de;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ve(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ve(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Pa=class extends ui{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ut){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rc=class extends Pa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var uc=new F,Du=new hd,Fu=new hd,ku=new hd,Xs=class extends ui{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(uc.subVectors(s[0],s[1]).add(s[0]),c=uc);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(uc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=uc),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Du.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,x,m),Fu.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,x,m),ku.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Du.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Fu.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),ku.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(Du.calc(l),Fu.calc(l),ku.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function s4(n,t){let e=1-n;return e*e*t}function r4(n,t){return 2*(1-n)*n*t}function o4(n,t){return n*n*t}function fa(n,t,e,i){return s4(n,t)+r4(n,e)+o4(n,i)}function a4(n,t){let e=1-n;return e*e*e*t}function c4(n,t){let e=1-n;return 3*e*e*n*t}function l4(n,t){return 3*(1-n)*n*n*t}function h4(n,t){return n*n*n*t}function pa(n,t,e,i,s){return a4(n,t)+c4(n,e)+l4(n,i)+h4(n,s)}var Pc=class extends ui{constructor(t=new Ut,e=new Ut,i=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ut){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(pa(t,s.x,r.x,o.x,a.x),pa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ys=class extends ui{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(pa(t,s.x,r.x,o.x,a.x),pa(t,s.y,r.y,o.y,a.y),pa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ic=class extends ui{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends ui{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dc=class extends ui{constructor(t=new Ut,e=new Ut,i=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ut){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fa(t,s.x,r.x,o.x),fa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends ui{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fa(t,s.x,r.x,o.x),fa(t,s.y,r.y,o.y),fa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fc=class extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(yp(a,l.x,c.x,h.x,f.x),yp(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},u4=Object.freeze({__proto__:null,ArcCurve:Rc,CatmullRomCurve3:Xs,CubicBezierCurve:Pc,CubicBezierCurve3:ys,EllipseCurve:Pa,LineCurve:Ic,LineCurve3:Lc,QuadraticBezierCurve:Dc,QuadraticBezierCurve3:Cr,SplineCurve:Fc});var Ro=class n extends Cc{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},di=class n extends me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let y=0;y<c;y++){let v=y*f-r;g.push(v,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+c*p,v=_+c*(p+1),b=_+1+c*(p+1),S=_+1+c*p;u.push(y,v,S),u.push(v,b,S)}this.setIndex(u),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ia=class n extends me{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,d=(e-t)/s,u=new F,g=new Ut;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;u.x=f*Math.cos(p),u.y=f*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,y=_,v=_+i+1,b=_+i+2,S=_+1;a.push(y,v,S),a.push(v,b,S)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var La=class n extends me{constructor(t=new Cr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new Ut,h=new F,f=[],d=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(u,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),_(),p()}function m(y){h=t.getPointAt(y/e,h);let v=o.normals[y],b=o.binormals[y];for(let S=0;S<=s;S++){let E=S/s*Math.PI*2,T=Math.sin(E),M=-Math.cos(E);l.x=M*v.x+T*b.x,l.y=M*v.y+T*b.y,l.z=M*v.z+T*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let b=(s+1)*(y-1)+(v-1),S=(s+1)*y+(v-1),E=(s+1)*y+v,T=(s+1)*(y-1)+v;g.push(b,S,T),g.push(S,E,T)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new u4[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Da=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rr=class extends Ri{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ot(16777215),this.specular=new ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var kc=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uc=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function dc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function d4(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Pr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nc=class extends Pr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ou:r=t,a=2*e-i;break;case zu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ou:o=t,l=2*i-e;break;case zu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-u)*m+(1.5+u)*x+.5*g,v=u*m-u*x;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+_*o[c+b]+y*o[l+b]+v*o[f+b];return r}},Oc=class extends Pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},zc=class extends Pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$n=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dc(e,this.TimeBufferType),this.values=dc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:dc(t.times,Array),values:dc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ma:e=this.InterpolantFactoryMethodDiscrete;break;case yc:e=this.InterpolantFactoryMethodLinear;break;case fc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return yc;case this.InterpolantFactoryMethodSmooth:return fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&d4(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,d=f-i,u=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[d+g]||x!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=yc;var qs=class extends $n{constructor(t,e,i){super(t,e,i)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=ma;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};Bc.prototype.ValueTypeName="color";var Vc=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};Vc.prototype.ValueTypeName="number";var Hc=class extends Pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fa=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}};Fa.prototype.ValueTypeName="quaternion";Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends $n{constructor(t,e,i){super(t,e,i)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=ma;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};Gc.prototype.ValueTypeName="vector";var Wc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},p1=new Wc,Xc=class{constructor(t){this.manager=t!==void 0?t:p1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ka=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ua=class extends ka{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uu=new de,vp=new F,_p=new F,Hu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Ii,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;vp.setFromMatrixPosition(t.matrixWorld),e.position.copy(vp),_p.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_p),e.updateMatrixWorld(),Uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Uu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Na=class extends Ma{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gu=class extends Hu{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Po=class extends ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Gu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Oa=class extends me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var qc=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ud="\\[\\]\\.:\\/",f4=new RegExp("["+ud+"]","g"),dd="[^"+ud+"]",p4="[^"+ud.replace("\\.","")+"]",m4=/((?:WC+[\/:])*)/.source.replace("WC",dd),g4=/(WCOD+)?/.source.replace("WCOD",p4),x4=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd),y4=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd),v4=new RegExp("^"+m4+g4+x4+y4+"$"),_4=["material","materials","bones","map"],Wu=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(f4,"")}static parseTrackName(t){let e=v4.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_4.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Wu;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G8=new Float32Array(1);var bp=new de,za=class{constructor(t,e,i=0,s=1/0){this.ray=new gs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new To,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bp),this}intersectObject(t,e=!0,i=[]){return Xu(t,this,i,e),i.sort(Mp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Xu(t[s],this,i,e);return i.sort(Mp),i}};function Mp(n,t){return n.distance-t.distance}function Xu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Xu(r[o],t,e,!0)}}var Pi=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ba=class extends Wi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function fd(n,t,e,i){let s=b4(i);switch(e){case ed:return n*t;case ko:return n*t/s.components*s.byteLength;case al:return n*t/s.components*s.byteLength;case id:return n*t*2/s.components*s.byteLength;case cl:return n*t*2/s.components*s.byteLength;case nd:return n*t*3/s.components*s.byteLength;case fi:return n*t*4/s.components*s.byteLength;case ll:return n*t*4/s.components*s.byteLength;case Ga:case Wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xa:case qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ul:case fl:return Math.max(n,16)*Math.max(t,8)/4;case hl:case dl:return Math.max(n,8)*Math.max(t,8)/2;case pl:case ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Il:case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Fl:case kl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ul:case Nl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function b4(n){switch(n){case Ii:case Ju:return{byteLength:1,components:1};case Io:case $u:case Lo:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case Ki:case sl:case Li:return{byteLength:4,components:1};case Qu:case td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function O1(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function S4(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var w4=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T4=`#ifdef USE_ALPHAHASH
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
#endif`,E4=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A4=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C4=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R4=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P4=`#ifdef USE_AOMAP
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
#endif`,I4=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L4=`#ifdef USE_BATCHING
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
#endif`,D4=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F4=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k4=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U4=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N4=`#ifdef USE_IRIDESCENCE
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
#endif`,O4=`#ifdef USE_BUMPMAP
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
#endif`,z4=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H4=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G4=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,W4=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,X4=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,q4=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Y4=`#define PI 3.141592653589793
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
} // validated`,K4=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z4=`vec3 transformedNormal = objectNormal;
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
#endif`,j4=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J4=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$4=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q4=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t5="gl_FragColor = linearToOutputTexel( gl_FragColor );",e5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n5=`#ifdef USE_ENVMAP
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
#endif`,i5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s5=`#ifdef USE_ENVMAP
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
#endif`,r5=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o5=`#ifdef USE_ENVMAP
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
#endif`,a5=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u5=`#ifdef USE_GRADIENTMAP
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
}`,d5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m5=`uniform bool receiveShadow;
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
#endif`,g5=`#ifdef USE_ENVMAP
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
#endif`,x5=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v5=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b5=`PhysicalMaterial material;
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
#endif`,M5=`struct PhysicalMaterial {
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
}`,S5=`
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
#endif`,w5=`#if defined( RE_IndirectDiffuse )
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
#endif`,T5=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P5=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I5=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L5=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D5=`#if defined( USE_POINTS_UV )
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
#endif`,F5=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k5=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U5=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N5=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O5=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z5=`#ifdef USE_MORPHTARGETS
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
#endif`,B5=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V5=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H5=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X5=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q5=`#ifdef USE_NORMALMAP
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
#endif`,Y5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$5=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q5=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cx=`float getShadowMask() {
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
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wx=`uniform sampler2D t2D;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Px=`#if DEPTH_PACKING == 3200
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
}`,Ix=`#define DISTANCE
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`uniform float scale;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ox=`uniform vec3 diffuse;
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
}`,zx=`#define LAMBERT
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
}`,Bx=`#define LAMBERT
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
}`,Vx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Gx=`#define NORMAL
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
}`,Wx=`#define NORMAL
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
}`,Xx=`#define PHONG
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
}`,qx=`#define PHONG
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
}`,Yx=`#define STANDARD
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
}`,Kx=`#define STANDARD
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
}`,Zx=`#define TOON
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
}`,jx=`#define TOON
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
}`,Jx=`uniform float size;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,t6=`uniform vec3 color;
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
}`,e6=`uniform float rotation;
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
}`,n6=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:w4,alphahash_pars_fragment:T4,alphamap_fragment:E4,alphamap_pars_fragment:A4,alphatest_fragment:C4,alphatest_pars_fragment:R4,aomap_fragment:P4,aomap_pars_fragment:I4,batching_pars_vertex:L4,batching_vertex:D4,begin_vertex:F4,beginnormal_vertex:k4,bsdfs:U4,iridescence_fragment:N4,bumpmap_pars_fragment:O4,clipping_planes_fragment:z4,clipping_planes_pars_fragment:B4,clipping_planes_pars_vertex:V4,clipping_planes_vertex:H4,color_fragment:G4,color_pars_fragment:W4,color_pars_vertex:X4,color_vertex:q4,common:Y4,cube_uv_reflection_fragment:K4,defaultnormal_vertex:Z4,displacementmap_pars_vertex:j4,displacementmap_vertex:J4,emissivemap_fragment:$4,emissivemap_pars_fragment:Q4,colorspace_fragment:t5,colorspace_pars_fragment:e5,envmap_fragment:n5,envmap_common_pars_fragment:i5,envmap_pars_fragment:s5,envmap_pars_vertex:r5,envmap_physical_pars_fragment:g5,envmap_vertex:o5,fog_vertex:a5,fog_pars_vertex:c5,fog_fragment:l5,fog_pars_fragment:h5,gradientmap_pars_fragment:u5,lightmap_pars_fragment:d5,lights_lambert_fragment:f5,lights_lambert_pars_fragment:p5,lights_pars_begin:m5,lights_toon_fragment:x5,lights_toon_pars_fragment:y5,lights_phong_fragment:v5,lights_phong_pars_fragment:_5,lights_physical_fragment:b5,lights_physical_pars_fragment:M5,lights_fragment_begin:S5,lights_fragment_maps:w5,lights_fragment_end:T5,logdepthbuf_fragment:E5,logdepthbuf_pars_fragment:A5,logdepthbuf_pars_vertex:C5,logdepthbuf_vertex:R5,map_fragment:P5,map_pars_fragment:I5,map_particle_fragment:L5,map_particle_pars_fragment:D5,metalnessmap_fragment:F5,metalnessmap_pars_fragment:k5,morphinstance_vertex:U5,morphcolor_vertex:N5,morphnormal_vertex:O5,morphtarget_pars_vertex:z5,morphtarget_vertex:B5,normal_fragment_begin:V5,normal_fragment_maps:H5,normal_pars_fragment:G5,normal_pars_vertex:W5,normal_vertex:X5,normalmap_pars_fragment:q5,clearcoat_normal_fragment_begin:Y5,clearcoat_normal_fragment_maps:K5,clearcoat_pars_fragment:Z5,iridescence_pars_fragment:j5,opaque_fragment:J5,packing:$5,premultiplied_alpha_fragment:Q5,project_vertex:tx,dithering_fragment:ex,dithering_pars_fragment:nx,roughnessmap_fragment:ix,roughnessmap_pars_fragment:sx,shadowmap_pars_fragment:rx,shadowmap_pars_vertex:ox,shadowmap_vertex:ax,shadowmask_pars_fragment:cx,skinbase_vertex:lx,skinning_pars_vertex:hx,skinning_vertex:ux,skinnormal_vertex:dx,specularmap_fragment:fx,specularmap_pars_fragment:px,tonemapping_fragment:mx,tonemapping_pars_fragment:gx,transmission_fragment:xx,transmission_pars_fragment:yx,uv_pars_fragment:vx,uv_pars_vertex:_x,uv_vertex:bx,worldpos_vertex:Mx,background_vert:Sx,background_frag:wx,backgroundCube_vert:Tx,backgroundCube_frag:Ex,cube_vert:Ax,cube_frag:Cx,depth_vert:Rx,depth_frag:Px,distanceRGBA_vert:Ix,distanceRGBA_frag:Lx,equirect_vert:Dx,equirect_frag:Fx,linedashed_vert:kx,linedashed_frag:Ux,meshbasic_vert:Nx,meshbasic_frag:Ox,meshlambert_vert:zx,meshlambert_frag:Bx,meshmatcap_vert:Vx,meshmatcap_frag:Hx,meshnormal_vert:Gx,meshnormal_frag:Wx,meshphong_vert:Xx,meshphong_frag:qx,meshphysical_vert:Yx,meshphysical_frag:Kx,meshtoon_vert:Zx,meshtoon_frag:jx,points_vert:Jx,points_frag:$x,shadow_vert:Qx,shadow_frag:t6,sprite_vert:e6,sprite_frag:n6},zt={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},ji={basic:{uniforms:Tn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Tn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ot(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Tn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Tn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Tn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new ot(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Tn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Tn([zt.points,zt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Tn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Tn([zt.common,zt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Tn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Tn([zt.sprite,zt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:Tn([zt.common,zt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:Tn([zt.lights,zt.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};ji.physical={uniforms:Tn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var zl={r:0,b:0,g:0},Fr=new li,i6=new de;function s6(n,t,e,i,s,r,o){let a=new ot(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,b=g(y);b===null?p(a,l):b&&b.isColor&&(p(b,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===Va)?(h===void 0&&(h=new ge(new _n(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:Dr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fr.copy(v.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i6.makeRotationFromEuler(Fr)),h.material.toneMapped=Pe.getTransfer(b.colorSpace)!==Oe,(f!==b||d!==b.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=b,d=b.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ge(new di(2,2),new he({name:"BackgroundMaterial",uniforms:Dr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Pe.getTransfer(b.colorSpace)!==Oe,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=b,d=b.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(zl,ld(n)),i.buffers.color.setClear(zl.r,zl.g,zl.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:_}}function r6(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(w,A,R,C,P){let I=!1,L=f(C,R,A);r!==L&&(r=L,c(r.object)),I=u(w,C,R,P),I&&g(w,C,R,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,v(w,A,R,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function f(w,A,R){let C=R.wireframe===!0,P=i[w.id];P===void 0&&(P={},i[w.id]=P);let I=P[A.id];I===void 0&&(I={},P[A.id]=I);let L=I[C];return L===void 0&&(L=d(l()),I[C]=L),L}function d(w){let A=[],R=[],C=[];for(let P=0;P<e;P++)A[P]=0,R[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:C,object:w,attributes:{},index:null}}function u(w,A,R,C){let P=r.attributes,I=A.attributes,L=0,N=R.getAttributes();for(let U in N)if(N[U].location>=0){let V=P[U],Y=I[U];if(Y===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor)),V===void 0||V.attribute!==Y||Y&&V.data!==Y.data)return!0;L++}return r.attributesNum!==L||r.index!==C}function g(w,A,R,C){let P={},I=A.attributes,L=0,N=R.getAttributes();for(let U in N)if(N[U].location>=0){let V=I[U];V===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(V=w.instanceColor));let Y={};Y.attribute=V,V&&V.data&&(Y.data=V.data),P[U]=Y,L++}r.attributes=P,r.attributesNum=L,r.index=C}function x(){let w=r.newAttributes;for(let A=0,R=w.length;A<R;A++)w[A]=0}function m(w){p(w,0)}function p(w,A){let R=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;R[w]=1,C[w]===0&&(n.enableVertexAttribArray(w),C[w]=1),P[w]!==A&&(n.vertexAttribDivisor(w,A),P[w]=A)}function _(){let w=r.newAttributes,A=r.enabledAttributes;for(let R=0,C=A.length;R<C;R++)A[R]!==w[R]&&(n.disableVertexAttribArray(R),A[R]=0)}function y(w,A,R,C,P,I,L){L===!0?n.vertexAttribIPointer(w,A,R,P,I):n.vertexAttribPointer(w,A,R,C,P,I)}function v(w,A,R,C){x();let P=C.attributes,I=R.getAttributes(),L=A.defaultAttributeValues;for(let N in I){let U=I[N];if(U.location>=0){let B=P[N];if(B===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(B=w.instanceColor)),B!==void 0){let V=B.normalized,Y=B.itemSize,st=t.get(B);if(st===void 0)continue;let G=st.buffer,tt=st.type,it=st.bytesPerElement,W=tt===n.INT||tt===n.UNSIGNED_INT||B.gpuType===sl;if(B.isInterleavedBufferAttribute){let $=B.data,ft=$.stride,mt=B.offset;if($.isInstancedInterleavedBuffer){for(let Tt=0;Tt<U.locationSize;Tt++)p(U.location+Tt,$.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Tt=0;Tt<U.locationSize;Tt++)m(U.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,G);for(let Tt=0;Tt<U.locationSize;Tt++)y(U.location+Tt,Y/U.locationSize,tt,V,ft*it,(mt+Y/U.locationSize*Tt)*it,W)}else{if(B.isInstancedBufferAttribute){for(let $=0;$<U.locationSize;$++)p(U.location+$,B.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let $=0;$<U.locationSize;$++)m(U.location+$);n.bindBuffer(n.ARRAY_BUFFER,G);for(let $=0;$<U.locationSize;$++)y(U.location+$,Y/U.locationSize,tt,V,Y*it,Y/U.locationSize*$*it,W)}}else if(L!==void 0){let V=L[N];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(U.location,V);break;case 3:n.vertexAttrib3fv(U.location,V);break;case 4:n.vertexAttrib4fv(U.location,V);break;default:n.vertexAttrib1fv(U.location,V)}}}}_()}function b(){T();for(let w in i){let A=i[w];for(let R in A){let C=A[R];for(let P in C)h(C[P].object),delete C[P];delete A[R]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let A=i[w.id];for(let R in A){let C=A[R];for(let P in C)h(C[P].object),delete C[P];delete A[R]}delete i[w.id]}function E(w){for(let A in i){let R=i[A];if(R[w.id]===void 0)continue;let C=R[w.id];for(let P in C)h(C[P].object),delete C[P];delete R[w.id]}}function T(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function o6(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,i,1)}function l(c,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function a6(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==fi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let T=E===Lo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Ii&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Li&&!T)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:S}}function c6(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ai,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,y=_*4,v=p.clippingState||null;l.value=v,v=h(g,d,y,u);for(let b=0;b!==y;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=u+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=u;y!==x;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function l6(n){let t=new WeakMap;function e(o,a){return a===el?o.mapping=Ir:a===nl&&(o.mapping=Lr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===el||a===nl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new wc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var No=4,m1=[.125,.215,.35,.446,.526,.582],Nr=20,pd=new Na,g1=new ot,md=null,gd=0,xd=0,yd=!1,Ur=(1+Math.sqrt(5))/2,Uo=1/Ur,x1=[new F(-Ur,Uo,0),new F(Ur,Uo,0),new F(-Uo,0,Ur),new F(Uo,0,Ur),new F(0,Ur,-Uo),new F(0,Ur,Uo),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],h6=new F,Hl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=h6}=r;md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel(),yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(md,gd,xd),this._renderer.xr.enabled=yd,t.scissorTest=!1,Bl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ir||t.mapping===Lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel(),yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:Lo,format:fi,colorSpace:Mr,depthBuffer:!1},s=y1(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=y1(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u6(r)),this._blurMaterial=d6(r,t,e)}return s}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,pd)}_sceneToCubeUV(t,e,i,s,r){let l=new mn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(g1),f.toneMapping=_s,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new Xi({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),m=new ge(new _n,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(g1),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let b=this._cubeSize;Bl(s,v*b,y>2?b:0,b,b),f.setRenderTarget(s),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ir||t.mapping===Lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=v1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Bl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,pd)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=x1[(s-r-1)%x1.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ge(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Nr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Nr;m>Nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Nr}`);let p=[],_=0;for(let E=0;E<Nr;++E){let T=E/x,M=Math.exp(-T*T/2);p.push(M),E===0?_+=M:E<m&&(_+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let v=this._sizeLods[s],b=3*v*(s>y-No?s-y+No:0),S=4*(this._cubeSize-v);Bl(e,b,S,3*v,2*v),l.setRenderTarget(e),l.render(f,pd)}};function u6(n){let t=[],e=[],i=[],s=n,r=n-No+1+m1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-No?l=m1[o-n+No-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*u),y=new Float32Array(m*g*u),v=new Float32Array(p*g*u);for(let S=0;S<u;S++){let E=S%3*2/3-1,T=S>2?0:-1,M=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];_.set(M,x*g*S),y.set(d,m*g*S);let w=[S,S,S,S,S,S];v.set(w,p*g*S)}let b=new me;b.setAttribute("position",new vn(_,x)),b.setAttribute("uv",new vn(y,m)),b.setAttribute("faceIndex",new vn(v,p)),t.push(b),s>No&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function y1(n,t,e){let i=new gn(n,t,e);return i.texture.mapping=Va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function d6(n,t,e){let i=new Float32Array(Nr),s=new F(0,1,0);return new he({name:"SphericalGaussianBlur",defines:{n:Nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cd(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function v1(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cd(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function _1(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Cd(){return`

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
	`}function f6(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===el||l===nl,h=l===Ir||l===Lr;if(c||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Hl(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Hl(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function p6(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&So("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function m6(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let u in d)t.update(d[u],n.ARRAY_BUFFER)}function c(f){let d=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let _=u.array;x=u.version;for(let y=0,v=_.length;y<v;y+=3){let b=_[y+0],S=_[y+1],E=_[y+2];d.push(b,S,S,E,E,b)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let b=y+0,S=y+1,E=y+2;d.push(b,S,S,E,E,b)}}else return;let m=new(cd(d)?ba:_a)(d,1);m.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function g6(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function c(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,d*o,g),e.update(u,i,g))}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,i,1)}function f(d,u,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=u[_]*x[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function x6(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function y6(n,t,e){let i=new WeakMap,s=new We;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let M=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;u===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*b*4*f),E=new va(S,v,b,f);E.type=Li,E.needsUpdate=!0;let T=y*4;for(let w=0;w<f;w++){let A=m[w],R=p[w],C=_[w],P=v*b*4*w;for(let I=0;I<A.count;I++){let L=I*T;u===!0&&(s.fromBufferAttribute(A,I),S[P+L+0]=s.x,S[P+L+1]=s.y,S[P+L+2]=s.z,S[P+L+3]=0),g===!0&&(s.fromBufferAttribute(R,I),S[P+L+4]=s.x,S[P+L+5]=s.y,S[P+L+6]=s.z,S[P+L+7]=0),x===!0&&(s.fromBufferAttribute(C,I),S[P+L+8]=s.x,S[P+L+9]=s.y,S[P+L+10]=s.z,S[P+L+11]=C.itemSize===4?s.w:1)}}d={count:f,texture:E,size:new Ut(v,b)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function v6(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var z1=new Fn,b1=new Ar(1,1),B1=new va,V1=new Mc,H1=new Sa,M1=[],S1=[],w1=new Float32Array(16),T1=new Float32Array(9),E1=new Float32Array(4);function zo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=M1[s];if(r===void 0&&(r=new Float32Array(s),M1[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function hn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function un(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Wl(n,t){let e=S1[t];e===void 0&&(e=new Int32Array(t),S1[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function _6(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function b6(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2fv(this.addr,t),un(e,t)}}function M6(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;n.uniform3fv(this.addr,t),un(e,t)}}function S6(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4fv(this.addr,t),un(e,t)}}function w6(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;E1.set(i),n.uniformMatrix2fv(this.addr,!1,E1),un(e,i)}}function T6(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;T1.set(i),n.uniformMatrix3fv(this.addr,!1,T1),un(e,i)}}function E6(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;w1.set(i),n.uniformMatrix4fv(this.addr,!1,w1),un(e,i)}}function A6(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function C6(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2iv(this.addr,t),un(e,t)}}function R6(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3iv(this.addr,t),un(e,t)}}function P6(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4iv(this.addr,t),un(e,t)}}function I6(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function L6(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2uiv(this.addr,t),un(e,t)}}function D6(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3uiv(this.addr,t),un(e,t)}}function F6(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4uiv(this.addr,t),un(e,t)}}function k6(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(b1.compareFunction=sd,r=b1):r=z1,e.setTexture2D(t||r,s)}function U6(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||V1,s)}function N6(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||H1,s)}function O6(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||B1,s)}function z6(n){switch(n){case 5126:return _6;case 35664:return b6;case 35665:return M6;case 35666:return S6;case 35674:return w6;case 35675:return T6;case 35676:return E6;case 5124:case 35670:return A6;case 35667:case 35671:return C6;case 35668:case 35672:return R6;case 35669:case 35673:return P6;case 5125:return I6;case 36294:return L6;case 36295:return D6;case 36296:return F6;case 35678:case 36198:case 36298:case 36306:case 35682:return k6;case 35679:case 36299:case 36307:return U6;case 35680:case 36300:case 36308:case 36293:return N6;case 36289:case 36303:case 36311:case 36292:return O6}}function B6(n,t){n.uniform1fv(this.addr,t)}function V6(n,t){let e=zo(t,this.size,2);n.uniform2fv(this.addr,e)}function H6(n,t){let e=zo(t,this.size,3);n.uniform3fv(this.addr,e)}function G6(n,t){let e=zo(t,this.size,4);n.uniform4fv(this.addr,e)}function W6(n,t){let e=zo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function X6(n,t){let e=zo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function q6(n,t){let e=zo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Y6(n,t){n.uniform1iv(this.addr,t)}function K6(n,t){n.uniform2iv(this.addr,t)}function Z6(n,t){n.uniform3iv(this.addr,t)}function j6(n,t){n.uniform4iv(this.addr,t)}function J6(n,t){n.uniform1uiv(this.addr,t)}function $6(n,t){n.uniform2uiv(this.addr,t)}function Q6(n,t){n.uniform3uiv(this.addr,t)}function ty(n,t){n.uniform4uiv(this.addr,t)}function ey(n,t,e){let i=this.cache,s=t.length,r=Wl(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||z1,r[o])}function ny(n,t,e){let i=this.cache,s=t.length,r=Wl(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||V1,r[o])}function iy(n,t,e){let i=this.cache,s=t.length,r=Wl(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||H1,r[o])}function sy(n,t,e){let i=this.cache,s=t.length,r=Wl(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||B1,r[o])}function ry(n){switch(n){case 5126:return B6;case 35664:return V6;case 35665:return H6;case 35666:return G6;case 35674:return W6;case 35675:return X6;case 35676:return q6;case 5124:case 35670:return Y6;case 35667:case 35671:return K6;case 35668:case 35672:return Z6;case 35669:case 35673:return j6;case 5125:return J6;case 36294:return $6;case 36295:return Q6;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}var _d=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=z6(e.type)}},bd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ry(e.type)}},Md=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},vd=/(\w+)(\])?(\[|\.)?/g;function A1(n,t){n.seq.push(t),n.map[t.id]=t}function oy(n,t,e){let i=n.name,s=i.length;for(vd.lastIndex=0;;){let r=vd.exec(i),o=vd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){A1(e,c===void 0?new _d(a,n,t):new bd(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Md(a),A1(e,f)),e=f}}}var Oo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);oy(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function C1(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ay=37297,cy=0;function ly(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var R1=new le;function hy(n){Pe._getMatrix(R1,Pe.workingColorSpace,n);let t=`mat3( ${R1.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(n)){case ga:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function P1(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ly(n.getShaderSource(t),a)}else return r}function uy(n,t){let e=hy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dy(n,t){let e;switch(t){case qp:e="Linear";break;case Yp:e="Reinhard";break;case Kp:e="Cineon";break;case Zp:e="ACESFilmic";break;case Jp:e="AgX";break;case $p:e="Neutral";break;case jp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vl=new F;function fy(){Pe.getLuminanceCoefficients(Vl);let n=Vl.x.toFixed(4),t=Vl.y.toFixed(4),e=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function py(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function my(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function gy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ya(n){return n!==""}function I1(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function L1(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sd(n){return n.replace(xy,vy)}var yy=new Map;function vy(n,t){let e=be[t];if(e===void 0){let i=yy.get(t);if(i!==void 0)e=be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Sd(e)}var _y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function D1(n){return n.replace(_y,by)}function by(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function F1(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function My(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Tp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function Sy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ir:case Lr:t="ENVMAP_TYPE_CUBE";break;case Va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Lr&&(t="ENVMAP_MODE_REFRACTION"),t}function Ty(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case tl:t="ENVMAP_BLENDING_MULTIPLY";break;case Wp:t="ENVMAP_BLENDING_MIX";break;case Xp:t="ENVMAP_BLENDING_ADD";break}return t}function Ey(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ay(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=My(e),c=Sy(e),h=wy(e),f=Ty(e),d=Ey(e),u=py(e),g=my(r),x=s.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ya).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ya).join(`
`),p.length>0&&(p+=`
`)):(m=[F1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),p=[F1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_s?"#define TONE_MAPPING":"",e.toneMapping!==_s?be.tonemapping_pars_fragment:"",e.toneMapping!==_s?dy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,uy("linearToOutputTexel",e.outputColorSpace),fy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ya).join(`
`)),o=Sd(o),o=I1(o,e),o=L1(o,e),a=Sd(a),a=I1(a,e),a=L1(a,e),o=D1(o),a=D1(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,v=_+p+a,b=C1(s,s.VERTEX_SHADER,y),S=C1(s,s.FRAGMENT_SHADER,v);s.attachShader(x,b),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(A){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(S)||"",I=R.trim(),L=C.trim(),N=P.trim(),U=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,S);else{let V=P1(s,b,"vertex"),Y=P1(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+V+`
`+Y)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||N==="")&&(B=!1);B&&(A.diagnostics={runnable:U,programLog:I,vertexShader:{log:L,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(b),s.deleteShader(S),T=new Oo(s,x),M=gy(s,x)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,ay)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}var Cy=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Td(t),e.set(t,i)),i}},Td=class{constructor(t){this.id=Cy++,this.code=t,this.usedTimes=0}};function Ry(n,t,e,i,s,r,o){let a=new To,l=new wd,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,w,A,R,C){let P=R.fog,I=C.geometry,L=M.isMeshStandardMaterial?R.environment:null,N=(M.isMeshStandardMaterial?e:t).get(M.envMap||L),U=N&&N.mapping===Va?N.image.height:null,B=g[M.type];M.precision!==null&&(u=s.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Y=V!==void 0?V.length:0,st=0;I.morphAttributes.position!==void 0&&(st=1),I.morphAttributes.normal!==void 0&&(st=2),I.morphAttributes.color!==void 0&&(st=3);let G,tt,it,W;if(B){let Le=ji[B];G=Le.vertexShader,tt=Le.fragmentShader}else G=M.vertexShader,tt=M.fragmentShader,l.update(M),it=l.getVertexShaderID(M),W=l.getFragmentShaderID(M);let $=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),mt=C.isInstancedMesh===!0,Tt=C.isBatchedMesh===!0,yt=!!M.map,$t=!!M.matcap,z=!!N,Zt=!!M.aoMap,At=!!M.lightMap,Dt=!!M.bumpMap,Rt=!!M.normalMap,K=!!M.displacementMap,q=!!M.emissiveMap,ct=!!M.metalnessMap,Lt=!!M.roughnessMap,Bt=M.anisotropy>0,O=M.clearcoat>0,D=M.dispersion>0,Z=M.iridescence>0,nt=M.sheen>0,dt=M.transmission>0,rt=Bt&&!!M.anisotropyMap,Yt=O&&!!M.clearcoatMap,_t=O&&!!M.clearcoatNormalMap,Wt=O&&!!M.clearcoatRoughnessMap,Vt=Z&&!!M.iridescenceMap,xt=Z&&!!M.iridescenceThicknessMap,Ct=nt&&!!M.sheenColorMap,ne=nt&&!!M.sheenRoughnessMap,Pt=!!M.specularMap,It=!!M.specularColorMap,te=!!M.specularIntensityMap,X=dt&&!!M.transmissionMap,vt=dt&&!!M.thicknessMap,Et=!!M.gradientMap,Ht=!!M.alphaMap,Mt=M.alphaTest>0,pt=!!M.alphaHash,Qt=!!M.extensions,ie=_s;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ie=n.toneMapping);let Be={shaderID:B,shaderType:M.type,shaderName:M.name,vertexShader:G,fragmentShader:tt,defines:M.defines,customVertexShaderID:it,customFragmentShaderID:W,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:Tt,batchingColor:Tt&&C._colorsTexture!==null,instancing:mt,instancingColor:mt&&C.instanceColor!==null,instancingMorph:mt&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Mr,alphaToCoverage:!!M.alphaToCoverage,map:yt,matcap:$t,envMap:z,envMapMode:z&&N.mapping,envMapCubeUVHeight:U,aoMap:Zt,lightMap:At,bumpMap:Dt,normalMap:Rt,displacementMap:d&&K,emissiveMap:q,normalMapObjectSpace:Rt&&M.normalMapType===n1,normalMapTangentSpace:Rt&&M.normalMapType===Ol,metalnessMap:ct,roughnessMap:Lt,anisotropy:Bt,anisotropyMap:rt,clearcoat:O,clearcoatMap:Yt,clearcoatNormalMap:_t,clearcoatRoughnessMap:Wt,dispersion:D,iridescence:Z,iridescenceMap:Vt,iridescenceThicknessMap:xt,sheen:nt,sheenColorMap:Ct,sheenRoughnessMap:ne,specularMap:Pt,specularColorMap:It,specularIntensityMap:te,transmission:dt,transmissionMap:X,thicknessMap:vt,gradientMap:Et,opaque:M.transparent===!1&&M.blending===_r&&M.alphaToCoverage===!1,alphaMap:Ht,alphaTest:Mt,alphaHash:pt,combine:M.combine,mapUv:yt&&x(M.map.channel),aoMapUv:Zt&&x(M.aoMap.channel),lightMapUv:At&&x(M.lightMap.channel),bumpMapUv:Dt&&x(M.bumpMap.channel),normalMapUv:Rt&&x(M.normalMap.channel),displacementMapUv:K&&x(M.displacementMap.channel),emissiveMapUv:q&&x(M.emissiveMap.channel),metalnessMapUv:ct&&x(M.metalnessMap.channel),roughnessMapUv:Lt&&x(M.roughnessMap.channel),anisotropyMapUv:rt&&x(M.anisotropyMap.channel),clearcoatMapUv:Yt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:_t&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ne&&x(M.sheenRoughnessMap.channel),specularMapUv:Pt&&x(M.specularMap.channel),specularColorMapUv:It&&x(M.specularColorMap.channel),specularIntensityMapUv:te&&x(M.specularIntensityMap.channel),transmissionMapUv:X&&x(M.transmissionMap.channel),thicknessMapUv:vt&&x(M.thicknessMap.channel),alphaMapUv:Ht&&x(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Rt||Bt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(yt||Ht),fog:!!P,useFog:M.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ft,skinning:C.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:st,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:yt&&M.map.isVideoTexture===!0&&Pe.getTransfer(M.map.colorSpace)===Oe,decodeVideoTextureEmissive:q&&M.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(M.emissiveMap.colorSpace)===Oe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Wn,flipSided:M.side===kn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Qt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&M.extensions.multiDraw===!0||Tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)w.push(A),w.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(_(w,M),y(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function y(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let w=g[M.type],A;if(w){let R=ji[w];A=f1.clone(R.uniforms)}else A=M.uniforms;return A}function b(M,w){let A;for(let R=0,C=h.length;R<C;R++){let P=h[R];if(P.cacheKey===w){A=P,++A.usedTimes;break}}return A===void 0&&(A=new Ay(n,w,M,r),h.push(A)),A}function S(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:T}}function Py(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Iy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function k1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function U1(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,d,u,g,x,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||Iy),i.length>1&&i.sort(d||k1),s.length>1&&s.sort(d||k1)}function h(){for(let f=t,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ly(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new U1,n.set(i,[o])):s>=r.length?(o=new U1,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Dy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ot};break;case"SpotLight":e={position:new F,direction:new F,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":e={color:new ot,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function Fy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ky=0;function Uy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ny(n){let t=new Dy,e=Fy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new de,o=new de;function a(c){let h=0,f=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,_=0,y=0,v=0,b=0,S=0,E=0;c.sort(Uy);for(let M=0,w=c.length;M<w;M++){let A=c[M],R=A.color,C=A.intensity,P=A.distance,I=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=R.r*C,f+=R.g*C,d+=R.b*C;else if(A.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(A.sh.coefficients[L],C);E++}else if(A.isDirectionalLight){let L=t.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let N=A.shadow,U=e.get(A);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,i.directionalShadow[u]=U,i.directionalShadowMap[u]=I,i.directionalShadowMatrix[u]=A.shadow.matrix,_++}i.directional[u]=L,u++}else if(A.isSpotLight){let L=t.get(A);L.position.setFromMatrixPosition(A.matrixWorld),L.color.copy(R).multiplyScalar(C),L.distance=P,L.coneCos=Math.cos(A.angle),L.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),L.decay=A.decay,i.spot[x]=L;let N=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,N.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[x]=N.matrix,A.castShadow){let U=e.get(A);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,i.spotShadow[x]=U,i.spotShadowMap[x]=I,v++}x++}else if(A.isRectAreaLight){let L=t.get(A);L.color.copy(R).multiplyScalar(C),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=L,m++}else if(A.isPointLight){let L=t.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),L.distance=A.distance,L.decay=A.decay,A.castShadow){let N=A.shadow,U=e.get(A);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,U.shadowCameraNear=N.camera.near,U.shadowCameraFar=N.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=A.shadow.matrix,y++}i.point[g]=L,g++}else if(A.isHemisphereLight){let L=t.get(A);L.skyColor.copy(A.color).multiplyScalar(C),L.groundColor.copy(A.groundColor).multiplyScalar(C),i.hemi[p]=L,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==u||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==_||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==b||T.numLightProbes!==E)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+b-S,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,T.directionalLength=u,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=_,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=b,T.numLightProbes=E,i.version=ky++)}function l(c,h){let f=0,d=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function N1(n){let t=new Ny(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Oy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new N1(n),t.set(s,[a])):r>=o.length?(a=new N1(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,By=`uniform sampler2D shadow_pass;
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
}`;function Vy(n,t,e){let i=new Ws,s=new Ut,r=new Ut,o=new We,a=new kc({depthPacking:e1}),l=new Uc,c={},h=e.maxTextureSize,f={[ms]:kn,[kn]:ms,[Wn]:Wn},d=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:zy,fragmentShader:By}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new me;g.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yu;let p=this.type;this.render=function(S,E,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let M=n.getRenderTarget(),w=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending(vs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=p!==qi&&this.type===qi,P=p===qi&&this.type!==qi;for(let I=0,L=S.length;I<L;I++){let N=S[I],U=N.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let B=U.getFrameExtents();if(s.multiply(B),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,U.mapSize.y=r.y)),U.map===null||C===!0||P===!0){let Y=this.type!==qi?{minFilter:Gn,magFilter:Gn}:{};U.map!==null&&U.map.dispose(),U.map=new gn(s.x,s.y,Y),U.map.texture.name=N.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let V=U.getViewportCount();for(let Y=0;Y<V;Y++){let st=U.getViewport(Y);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),R.viewport(o),U.updateMatrices(N,Y),i=U.getFrustum(),v(E,T,U.camera,N,this.type)}U.isPointLightShadow!==!0&&this.type===qi&&_(U,T),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,w,A)};function _(S,E){let T=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new gn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,T,d,x,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,T,u,x,null)}function y(S,E,T,M){let w=null,A=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)w=A;else if(w=T.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let R=w.uuid,C=E.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let I=P[C];I===void 0&&(I=w.clone(),P[C]=I,E.addEventListener("dispose",b)),w=I}if(w.visible=E.visible,w.wireframe=E.wireframe,M===qi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:f[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=n.properties.get(w);R.light=T}return w}function v(S,E,T,M,w){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===qi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let C=t.update(S),P=S.material;if(Array.isArray(P)){let I=C.groups;for(let L=0,N=I.length;L<N;L++){let U=I[L],B=P[U.materialIndex];if(B&&B.visible){let V=y(S,B,M,w);S.onBeforeShadow(n,S,E,T,C,V,U),n.renderBufferDirect(T,null,C,V,S,U),S.onAfterShadow(n,S,E,T,C,V,U)}}}else if(P.visible){let I=y(S,P,M,w);S.onBeforeShadow(n,S,E,T,C,I,null),n.renderBufferDirect(T,null,C,I,S,null),S.onAfterShadow(n,S,E,T,C,I,null)}}let R=S.children;for(let C=0,P=R.length;C<P;C++)v(R[C],E,T,M,w)}function b(S){S.target.removeEventListener("dispose",b);for(let T in c){let M=c[T],w=S.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var Hy={[Yc]:Kc,[Zc]:$c,[jc]:Qc,[br]:Jc,[Kc]:Yc,[$c]:Zc,[Qc]:jc,[Jc]:br};function Gy(n,t){function e(){let X=!1,vt=new We,Et=null,Ht=new We(0,0,0,0);return{setMask:function(Mt){Et!==Mt&&!X&&(n.colorMask(Mt,Mt,Mt,Mt),Et=Mt)},setLocked:function(Mt){X=Mt},setClear:function(Mt,pt,Qt,ie,Be){Be===!0&&(Mt*=ie,pt*=ie,Qt*=ie),vt.set(Mt,pt,Qt,ie),Ht.equals(vt)===!1&&(n.clearColor(Mt,pt,Qt,ie),Ht.copy(vt))},reset:function(){X=!1,Et=null,Ht.set(-1,0,0,0)}}}function i(){let X=!1,vt=!1,Et=null,Ht=null,Mt=null;return{setReversed:function(pt){if(vt!==pt){let Qt=t.get("EXT_clip_control");pt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),vt=pt;let ie=Mt;Mt=null,this.setClear(ie)}},getReversed:function(){return vt},setTest:function(pt){pt?$(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(pt){Et!==pt&&!X&&(n.depthMask(pt),Et=pt)},setFunc:function(pt){if(vt&&(pt=Hy[pt]),Ht!==pt){switch(pt){case Yc:n.depthFunc(n.NEVER);break;case Kc:n.depthFunc(n.ALWAYS);break;case Zc:n.depthFunc(n.LESS);break;case br:n.depthFunc(n.LEQUAL);break;case jc:n.depthFunc(n.EQUAL);break;case Jc:n.depthFunc(n.GEQUAL);break;case $c:n.depthFunc(n.GREATER);break;case Qc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ht=pt}},setLocked:function(pt){X=pt},setClear:function(pt){Mt!==pt&&(vt&&(pt=1-pt),n.clearDepth(pt),Mt=pt)},reset:function(){X=!1,Et=null,Ht=null,Mt=null,vt=!1}}}function s(){let X=!1,vt=null,Et=null,Ht=null,Mt=null,pt=null,Qt=null,ie=null,Be=null;return{setTest:function(Le){X||(Le?$(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(Le){vt!==Le&&!X&&(n.stencilMask(Le),vt=Le)},setFunc:function(Le,lt,Jt){(Et!==Le||Ht!==lt||Mt!==Jt)&&(n.stencilFunc(Le,lt,Jt),Et=Le,Ht=lt,Mt=Jt)},setOp:function(Le,lt,Jt){(pt!==Le||Qt!==lt||ie!==Jt)&&(n.stencilOp(Le,lt,Jt),pt=Le,Qt=lt,ie=Jt)},setLocked:function(Le){X=Le},setClear:function(Le){Be!==Le&&(n.clearStencil(Le),Be=Le)},reset:function(){X=!1,vt=null,Et=null,Ht=null,Mt=null,pt=null,Qt=null,ie=null,Be=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,b=null,S=null,E=new ot(0,0,0),T=0,M=!1,w=null,A=null,R=null,C=null,P=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,N=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=N>=1):U.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=N>=2);let B=null,V={},Y=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),G=new We().fromArray(Y),tt=new We().fromArray(st);function it(X,vt,Et,Ht){let Mt=new Uint8Array(4),pt=n.createTexture();n.bindTexture(X,pt),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<Et;Qt++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Ht,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(vt+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return pt}let W={};W[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(br),Dt(!1),Rt(qu),$(n.CULL_FACE),Zt(vs);function $(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function ft(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function mt(X,vt){return f[X]!==vt?(n.bindFramebuffer(X,vt),f[X]=vt,X===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=vt),X===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function Tt(X,vt){let Et=u,Ht=!1;if(X){Et=d.get(vt),Et===void 0&&(Et=[],d.set(vt,Et));let Mt=X.textures;if(Et.length!==Mt.length||Et[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Qt=Mt.length;pt<Qt;pt++)Et[pt]=n.COLOR_ATTACHMENT0+pt;Et.length=Mt.length,Ht=!0}}else Et[0]!==n.BACK&&(Et[0]=n.BACK,Ht=!0);Ht&&n.drawBuffers(Et)}function yt(X){return g!==X?(n.useProgram(X),g=X,!0):!1}let $t={[Hs]:n.FUNC_ADD,[Ap]:n.FUNC_SUBTRACT,[Cp]:n.FUNC_REVERSE_SUBTRACT};$t[Rp]=n.MIN,$t[Pp]=n.MAX;let z={[Ip]:n.ZERO,[Lp]:n.ONE,[Dp]:n.SRC_COLOR,[pc]:n.SRC_ALPHA,[zp]:n.SRC_ALPHA_SATURATE,[Np]:n.DST_COLOR,[kp]:n.DST_ALPHA,[Fp]:n.ONE_MINUS_SRC_COLOR,[mc]:n.ONE_MINUS_SRC_ALPHA,[Op]:n.ONE_MINUS_DST_COLOR,[Up]:n.ONE_MINUS_DST_ALPHA,[Bp]:n.CONSTANT_COLOR,[Vp]:n.ONE_MINUS_CONSTANT_COLOR,[Hp]:n.CONSTANT_ALPHA,[Gp]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(X,vt,Et,Ht,Mt,pt,Qt,ie,Be,Le){if(X===vs){x===!0&&(ft(n.BLEND),x=!1);return}if(x===!1&&($(n.BLEND),x=!0),X!==Ep){if(X!==m||Le!==M){if((p!==Hs||v!==Hs)&&(n.blendEquation(n.FUNC_ADD),p=Hs,v=Hs),Le)switch(X){case _r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qn:n.blendFunc(n.ONE,n.ONE);break;case Ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ku:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}_=null,y=null,b=null,S=null,E.set(0,0,0),T=0,m=X,M=Le}return}Mt=Mt||vt,pt=pt||Et,Qt=Qt||Ht,(vt!==p||Mt!==v)&&(n.blendEquationSeparate($t[vt],$t[Mt]),p=vt,v=Mt),(Et!==_||Ht!==y||pt!==b||Qt!==S)&&(n.blendFuncSeparate(z[Et],z[Ht],z[pt],z[Qt]),_=Et,y=Ht,b=pt,S=Qt),(ie.equals(E)===!1||Be!==T)&&(n.blendColor(ie.r,ie.g,ie.b,Be),E.copy(ie),T=Be),m=X,M=!1}function At(X,vt){X.side===Wn?ft(n.CULL_FACE):$(n.CULL_FACE);let Et=X.side===kn;vt&&(Et=!Et),Dt(Et),X.blending===_r&&X.transparent===!1?Zt(vs):Zt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Ht=X.stencilWrite;a.setTest(Ht),Ht&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),q(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(X){w!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),w=X)}function Rt(X){X!==Sp?($(n.CULL_FACE),X!==A&&(X===qu?n.cullFace(n.BACK):X===wp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),A=X}function K(X){X!==R&&(L&&n.lineWidth(X),R=X)}function q(X,vt,Et){X?($(n.POLYGON_OFFSET_FILL),(C!==vt||P!==Et)&&(n.polygonOffset(vt,Et),C=vt,P=Et)):ft(n.POLYGON_OFFSET_FILL)}function ct(X){X?$(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function Lt(X){X===void 0&&(X=n.TEXTURE0+I-1),B!==X&&(n.activeTexture(X),B=X)}function Bt(X,vt,Et){Et===void 0&&(B===null?Et=n.TEXTURE0+I-1:Et=B);let Ht=V[Et];Ht===void 0&&(Ht={type:void 0,texture:void 0},V[Et]=Ht),(Ht.type!==X||Ht.texture!==vt)&&(B!==Et&&(n.activeTexture(Et),B=Et),n.bindTexture(X,vt||W[X]),Ht.type=X,Ht.texture=vt)}function O(){let X=V[B];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function D(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function nt(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function dt(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Yt(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _t(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Wt(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Vt(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ct(X){G.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),G.copy(X))}function ne(X){tt.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),tt.copy(X))}function Pt(X,vt){let Et=c.get(vt);Et===void 0&&(Et=new WeakMap,c.set(vt,Et));let Ht=Et.get(X);Ht===void 0&&(Ht=n.getUniformBlockIndex(vt,X.name),Et.set(X,Ht))}function It(X,vt){let Ht=c.get(vt).get(X);l.get(vt)!==Ht&&(n.uniformBlockBinding(vt,Ht,X.__bindingPointIndex),l.set(vt,Ht))}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},B=null,V={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,b=null,S=null,E=new ot(0,0,0),T=0,M=!1,w=null,A=null,R=null,C=null,P=null,G.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:ft,bindFramebuffer:mt,drawBuffers:Tt,useProgram:yt,setBlending:Zt,setMaterial:At,setFlipSided:Dt,setCullFace:Rt,setLineWidth:K,setPolygonOffset:q,setScissorTest:ct,activeTexture:Lt,bindTexture:Bt,unbindTexture:O,compressedTexImage2D:D,compressedTexImage3D:Z,texImage2D:Vt,texImage3D:xt,updateUBOMapping:Pt,uniformBlockBinding:It,texStorage2D:_t,texStorage3D:Wt,texSubImage2D:nt,texSubImage3D:dt,compressedTexSubImage2D:rt,compressedTexSubImage3D:Yt,scissor:Ct,viewport:ne,reset:te}}function Wy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,D){return u?new OffscreenCanvas(O,D):ya("canvas")}function x(O,D,Z){let nt=1,dt=Bt(O);if((dt.width>Z||dt.height>Z)&&(nt=Z/Math.max(dt.width,dt.height)),nt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let rt=Math.floor(nt*dt.width),Yt=Math.floor(nt*dt.height);f===void 0&&(f=g(rt,Yt));let _t=D?g(rt,Yt):f;return _t.width=rt,_t.height=Yt,_t.getContext("2d").drawImage(O,0,0,rt,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+rt+"x"+Yt+")."),_t}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),O;return O}function m(O){return O.generateMipmaps}function p(O){n.generateMipmap(O)}function _(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(O,D,Z,nt,dt=!1){if(O!==null){if(n[O]!==void 0)return n[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let rt=D;if(D===n.RED&&(Z===n.FLOAT&&(rt=n.R32F),Z===n.HALF_FLOAT&&(rt=n.R16F),Z===n.UNSIGNED_BYTE&&(rt=n.R8)),D===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.R8UI),Z===n.UNSIGNED_SHORT&&(rt=n.R16UI),Z===n.UNSIGNED_INT&&(rt=n.R32UI),Z===n.BYTE&&(rt=n.R8I),Z===n.SHORT&&(rt=n.R16I),Z===n.INT&&(rt=n.R32I)),D===n.RG&&(Z===n.FLOAT&&(rt=n.RG32F),Z===n.HALF_FLOAT&&(rt=n.RG16F),Z===n.UNSIGNED_BYTE&&(rt=n.RG8)),D===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.RG8UI),Z===n.UNSIGNED_SHORT&&(rt=n.RG16UI),Z===n.UNSIGNED_INT&&(rt=n.RG32UI),Z===n.BYTE&&(rt=n.RG8I),Z===n.SHORT&&(rt=n.RG16I),Z===n.INT&&(rt=n.RG32I)),D===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),Z===n.UNSIGNED_INT&&(rt=n.RGB32UI),Z===n.BYTE&&(rt=n.RGB8I),Z===n.SHORT&&(rt=n.RGB16I),Z===n.INT&&(rt=n.RGB32I)),D===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),Z===n.UNSIGNED_INT&&(rt=n.RGBA32UI),Z===n.BYTE&&(rt=n.RGBA8I),Z===n.SHORT&&(rt=n.RGBA16I),Z===n.INT&&(rt=n.RGBA32I)),D===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),D===n.RGBA){let Yt=dt?ga:Pe.getTransfer(nt);Z===n.FLOAT&&(rt=n.RGBA32F),Z===n.HALF_FLOAT&&(rt=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(rt=Yt===Oe?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function v(O,D){let Z;return O?D===null||D===Ki||D===Do?Z=n.DEPTH24_STENCIL8:D===Li?Z=n.DEPTH32F_STENCIL8:D===Io&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Ki||D===Do?Z=n.DEPTH_COMPONENT24:D===Li?Z=n.DEPTH_COMPONENT32F:D===Io&&(Z=n.DEPTH_COMPONENT16),Z}function b(O,D){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==Gn&&O.minFilter!==Jn?Math.log2(Math.max(D.width,D.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?D.mipmaps.length:1}function S(O){let D=O.target;D.removeEventListener("dispose",S),T(D),D.isVideoTexture&&h.delete(D)}function E(O){let D=O.target;D.removeEventListener("dispose",E),w(D)}function T(O){let D=i.get(O);if(D.__webglInit===void 0)return;let Z=O.source,nt=d.get(Z);if(nt){let dt=nt[D.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&M(O),Object.keys(nt).length===0&&d.delete(Z)}i.remove(O)}function M(O){let D=i.get(O);n.deleteTexture(D.__webglTexture);let Z=O.source,nt=d.get(Z);delete nt[D.__cacheKey],o.memory.textures--}function w(O){let D=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(D.__webglFramebuffer[nt]))for(let dt=0;dt<D.__webglFramebuffer[nt].length;dt++)n.deleteFramebuffer(D.__webglFramebuffer[nt][dt]);else n.deleteFramebuffer(D.__webglFramebuffer[nt]);D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer[nt])}else{if(Array.isArray(D.__webglFramebuffer))for(let nt=0;nt<D.__webglFramebuffer.length;nt++)n.deleteFramebuffer(D.__webglFramebuffer[nt]);else n.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&n.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let nt=0;nt<D.__webglColorRenderbuffer.length;nt++)D.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(D.__webglColorRenderbuffer[nt]);D.__webglDepthRenderbuffer&&n.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let Z=O.textures;for(let nt=0,dt=Z.length;nt<dt;nt++){let rt=i.get(Z[nt]);rt.__webglTexture&&(n.deleteTexture(rt.__webglTexture),o.memory.textures--),i.remove(Z[nt])}i.remove(O)}let A=0;function R(){A=0}function C(){let O=A;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),A+=1,O}function P(O){let D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()}function I(O,D){let Z=i.get(O);if(O.isVideoTexture&&ct(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&Z.__version!==O.version){let nt=O.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Z,O,D);return}}else O.isExternalTexture&&(Z.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+D)}function L(O,D){let Z=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Z.__version!==O.version){W(Z,O,D);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+D)}function N(O,D){let Z=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Z.__version!==O.version){W(Z,O,D);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+D)}function U(O,D){let Z=i.get(O);if(O.version>0&&Z.__version!==O.version){$(Z,O,D);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+D)}let B={[gc]:n.REPEAT,[Vs]:n.CLAMP_TO_EDGE,[xc]:n.MIRRORED_REPEAT},V={[Gn]:n.NEAREST,[Qp]:n.NEAREST_MIPMAP_NEAREST,[Ha]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[il]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},Y={[i1]:n.NEVER,[l1]:n.ALWAYS,[s1]:n.LESS,[sd]:n.LEQUAL,[r1]:n.EQUAL,[c1]:n.GEQUAL,[o1]:n.GREATER,[a1]:n.NOTEQUAL};function st(O,D){if(D.type===Li&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===Jn||D.magFilter===il||D.magFilter===Ha||D.magFilter===Yi||D.minFilter===Jn||D.minFilter===il||D.minFilter===Ha||D.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,B[D.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,B[D.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,B[D.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,V[D.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,V[D.minFilter]),D.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,Y[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Gn||D.minFilter!==Ha&&D.minFilter!==Yi||D.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(O,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function G(O,D){let Z=!1;O.__webglInit===void 0&&(O.__webglInit=!0,D.addEventListener("dispose",S));let nt=D.source,dt=d.get(nt);dt===void 0&&(dt={},d.set(nt,dt));let rt=P(D);if(rt!==O.__cacheKey){dt[rt]===void 0&&(dt[rt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),dt[rt].usedTimes++;let Yt=dt[O.__cacheKey];Yt!==void 0&&(dt[O.__cacheKey].usedTimes--,Yt.usedTimes===0&&M(D)),O.__cacheKey=rt,O.__webglTexture=dt[rt].texture}return Z}function tt(O,D,Z){return Math.floor(Math.floor(O/Z)/D)}function it(O,D,Z,nt){let rt=O.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,D.width,D.height,Z,nt,D.data);else{rt.sort((xt,Ct)=>xt.start-Ct.start);let Yt=0;for(let xt=1;xt<rt.length;xt++){let Ct=rt[Yt],ne=rt[xt],Pt=Ct.start+Ct.count,It=tt(ne.start,D.width,4),te=tt(Ct.start,D.width,4);ne.start<=Pt+1&&It===te&&tt(ne.start+ne.count-1,D.width,4)===It?Ct.count=Math.max(Ct.count,ne.start+ne.count-Ct.start):(++Yt,rt[Yt]=ne)}rt.length=Yt+1;let _t=n.getParameter(n.UNPACK_ROW_LENGTH),Wt=n.getParameter(n.UNPACK_SKIP_PIXELS),Vt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,D.width);for(let xt=0,Ct=rt.length;xt<Ct;xt++){let ne=rt[xt],Pt=Math.floor(ne.start/4),It=Math.ceil(ne.count/4),te=Pt%D.width,X=Math.floor(Pt/D.width),vt=It,Et=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,te),n.pixelStorei(n.UNPACK_SKIP_ROWS,X),e.texSubImage2D(n.TEXTURE_2D,0,te,X,vt,Et,Z,nt,D.data)}O.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_t),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Vt)}}function W(O,D,Z){let nt=n.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),D.isData3DTexture&&(nt=n.TEXTURE_3D);let dt=G(O,D),rt=D.source;e.bindTexture(nt,O.__webglTexture,n.TEXTURE0+Z);let Yt=i.get(rt);if(rt.version!==Yt.__version||dt===!0){e.activeTexture(n.TEXTURE0+Z);let _t=Pe.getPrimaries(Pe.workingColorSpace),Wt=D.colorSpace===bs?null:Pe.getPrimaries(D.colorSpace),Vt=D.colorSpace===bs||_t===Wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let xt=x(D.image,!1,s.maxTextureSize);xt=Lt(D,xt);let Ct=r.convert(D.format,D.colorSpace),ne=r.convert(D.type),Pt=y(D.internalFormat,Ct,ne,D.colorSpace,D.isVideoTexture);st(nt,D);let It,te=D.mipmaps,X=D.isVideoTexture!==!0,vt=Yt.__version===void 0||dt===!0,Et=rt.dataReady,Ht=b(D,xt);if(D.isDepthTexture)Pt=v(D.format===Fo,D.type),vt&&(X?e.texStorage2D(n.TEXTURE_2D,1,Pt,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,Pt,xt.width,xt.height,0,Ct,ne,null));else if(D.isDataTexture)if(te.length>0){X&&vt&&e.texStorage2D(n.TEXTURE_2D,Ht,Pt,te[0].width,te[0].height);for(let Mt=0,pt=te.length;Mt<pt;Mt++)It=te[Mt],X?Et&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,It.width,It.height,Ct,ne,It.data):e.texImage2D(n.TEXTURE_2D,Mt,Pt,It.width,It.height,0,Ct,ne,It.data);D.generateMipmaps=!1}else X?(vt&&e.texStorage2D(n.TEXTURE_2D,Ht,Pt,xt.width,xt.height),Et&&it(D,xt,Ct,ne)):e.texImage2D(n.TEXTURE_2D,0,Pt,xt.width,xt.height,0,Ct,ne,xt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){X&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ht,Pt,te[0].width,te[0].height,xt.depth);for(let Mt=0,pt=te.length;Mt<pt;Mt++)if(It=te[Mt],D.format!==fi)if(Ct!==null)if(X){if(Et)if(D.layerUpdates.size>0){let Qt=fd(It.width,It.height,D.format,D.type);for(let ie of D.layerUpdates){let Be=It.data.subarray(ie*Qt/It.data.BYTES_PER_ELEMENT,(ie+1)*Qt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,ie,It.width,It.height,1,Ct,Be)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,It.width,It.height,xt.depth,Ct,It.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,It.width,It.height,xt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,It.width,It.height,xt.depth,Ct,ne,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,It.width,It.height,xt.depth,0,Ct,ne,It.data)}else{X&&vt&&e.texStorage2D(n.TEXTURE_2D,Ht,Pt,te[0].width,te[0].height);for(let Mt=0,pt=te.length;Mt<pt;Mt++)It=te[Mt],D.format!==fi?Ct!==null?X?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,It.width,It.height,Ct,It.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,Pt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Et&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,It.width,It.height,Ct,ne,It.data):e.texImage2D(n.TEXTURE_2D,Mt,Pt,It.width,It.height,0,Ct,ne,It.data)}else if(D.isDataArrayTexture)if(X){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ht,Pt,xt.width,xt.height,xt.depth),Et)if(D.layerUpdates.size>0){let Mt=fd(xt.width,xt.height,D.format,D.type);for(let pt of D.layerUpdates){let Qt=xt.data.subarray(pt*Mt/xt.data.BYTES_PER_ELEMENT,(pt+1)*Mt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pt,xt.width,xt.height,1,Ct,ne,Qt)}D.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ct,ne,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,xt.width,xt.height,xt.depth,0,Ct,ne,xt.data);else if(D.isData3DTexture)X?(vt&&e.texStorage3D(n.TEXTURE_3D,Ht,Pt,xt.width,xt.height,xt.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ct,ne,xt.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,xt.width,xt.height,xt.depth,0,Ct,ne,xt.data);else if(D.isFramebufferTexture){if(vt)if(X)e.texStorage2D(n.TEXTURE_2D,Ht,Pt,xt.width,xt.height);else{let Mt=xt.width,pt=xt.height;for(let Qt=0;Qt<Ht;Qt++)e.texImage2D(n.TEXTURE_2D,Qt,Pt,Mt,pt,0,Ct,ne,null),Mt>>=1,pt>>=1}}else if(te.length>0){if(X&&vt){let Mt=Bt(te[0]);e.texStorage2D(n.TEXTURE_2D,Ht,Pt,Mt.width,Mt.height)}for(let Mt=0,pt=te.length;Mt<pt;Mt++)It=te[Mt],X?Et&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Ct,ne,It):e.texImage2D(n.TEXTURE_2D,Mt,Pt,Ct,ne,It);D.generateMipmaps=!1}else if(X){if(vt){let Mt=Bt(xt);e.texStorage2D(n.TEXTURE_2D,Ht,Pt,Mt.width,Mt.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,ne,xt)}else e.texImage2D(n.TEXTURE_2D,0,Pt,Ct,ne,xt);m(D)&&p(nt),Yt.__version=rt.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function $(O,D,Z){if(D.image.length!==6)return;let nt=G(O,D),dt=D.source;e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+Z);let rt=i.get(dt);if(dt.version!==rt.__version||nt===!0){e.activeTexture(n.TEXTURE0+Z);let Yt=Pe.getPrimaries(Pe.workingColorSpace),_t=D.colorSpace===bs?null:Pe.getPrimaries(D.colorSpace),Wt=D.colorSpace===bs||Yt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let Vt=D.isCompressedTexture||D.image[0].isCompressedTexture,xt=D.image[0]&&D.image[0].isDataTexture,Ct=[];for(let pt=0;pt<6;pt++)!Vt&&!xt?Ct[pt]=x(D.image[pt],!0,s.maxCubemapSize):Ct[pt]=xt?D.image[pt].image:D.image[pt],Ct[pt]=Lt(D,Ct[pt]);let ne=Ct[0],Pt=r.convert(D.format,D.colorSpace),It=r.convert(D.type),te=y(D.internalFormat,Pt,It,D.colorSpace),X=D.isVideoTexture!==!0,vt=rt.__version===void 0||nt===!0,Et=dt.dataReady,Ht=b(D,ne);st(n.TEXTURE_CUBE_MAP,D);let Mt;if(Vt){X&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,te,ne.width,ne.height);for(let pt=0;pt<6;pt++){Mt=Ct[pt].mipmaps;for(let Qt=0;Qt<Mt.length;Qt++){let ie=Mt[Qt];D.format!==fi?Pt!==null?X?Et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt,0,0,ie.width,ie.height,Pt,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt,te,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt,0,0,ie.width,ie.height,Pt,It,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt,te,ie.width,ie.height,0,Pt,It,ie.data)}}}else{if(Mt=D.mipmaps,X&&vt){Mt.length>0&&Ht++;let pt=Bt(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,te,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(xt){X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Ct[pt].width,Ct[pt].height,Pt,It,Ct[pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,te,Ct[pt].width,Ct[pt].height,0,Pt,It,Ct[pt].data);for(let Qt=0;Qt<Mt.length;Qt++){let Be=Mt[Qt].image[pt].image;X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt+1,0,0,Be.width,Be.height,Pt,It,Be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt+1,te,Be.width,Be.height,0,Pt,It,Be.data)}}else{X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Pt,It,Ct[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,te,Pt,It,Ct[pt]);for(let Qt=0;Qt<Mt.length;Qt++){let ie=Mt[Qt];X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt+1,0,0,Pt,It,ie.image[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt+1,te,Pt,It,ie.image[pt])}}}m(D)&&p(n.TEXTURE_CUBE_MAP),rt.__version=dt.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function ft(O,D,Z,nt,dt,rt){let Yt=r.convert(Z.format,Z.colorSpace),_t=r.convert(Z.type),Wt=y(Z.internalFormat,Yt,_t,Z.colorSpace),Vt=i.get(D),xt=i.get(Z);if(xt.__renderTarget=D,!Vt.__hasExternalTextures){let Ct=Math.max(1,D.width>>rt),ne=Math.max(1,D.height>>rt);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,rt,Wt,Ct,ne,D.depth,0,Yt,_t,null):e.texImage2D(dt,rt,Wt,Ct,ne,0,Yt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,O),q(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,dt,xt.__webglTexture,0,K(D)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,dt,xt.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(O,D,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,O),D.depthBuffer){let nt=D.depthTexture,dt=nt&&nt.isDepthTexture?nt.type:null,rt=v(D.stencilBuffer,dt),Yt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=K(D);q(D)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,rt,D.width,D.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,rt,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,rt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Yt,n.RENDERBUFFER,O)}else{let nt=D.textures;for(let dt=0;dt<nt.length;dt++){let rt=nt[dt],Yt=r.convert(rt.format,rt.colorSpace),_t=r.convert(rt.type),Wt=y(rt.internalFormat,Yt,_t,rt.colorSpace),Vt=K(D);Z&&q(D)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,Wt,D.width,D.height):q(D)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt,Wt,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,Wt,D.width,D.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Tt(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,O),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(D.depthTexture);nt.__renderTarget=D,(!nt.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),I(D.depthTexture,0);let dt=nt.__webglTexture,rt=K(D);if(D.depthTexture.format===bo)q(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0);else if(D.depthTexture.format===Fo)q(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function yt(O){let D=i.get(O),Z=O.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==O.depthTexture){let nt=O.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),nt){let dt=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,nt.removeEventListener("dispose",dt)};nt.addEventListener("dispose",dt),D.__depthDisposeCallback=dt}D.__boundDepthTexture=nt}if(O.depthTexture&&!D.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let nt=O.texture.mipmaps;nt&&nt.length>0?Tt(D.__webglFramebuffer[0],O):Tt(D.__webglFramebuffer,O)}else if(Z){D.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[nt]),D.__webglDepthbuffer[nt]===void 0)D.__webglDepthbuffer[nt]=n.createRenderbuffer(),mt(D.__webglDepthbuffer[nt],O,!1);else{let dt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=D.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,rt)}}else{let nt=O.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=n.createRenderbuffer(),mt(D.__webglDepthbuffer,O,!1);else{let dt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=D.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,rt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(O,D,Z){let nt=i.get(O);D!==void 0&&ft(nt.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&yt(O)}function z(O){let D=O.texture,Z=i.get(O),nt=i.get(D);O.addEventListener("dispose",E);let dt=O.textures,rt=O.isWebGLCubeRenderTarget===!0,Yt=dt.length>1;if(Yt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=D.version,o.memory.textures++),rt){Z.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer[_t]=[];for(let Wt=0;Wt<D.mipmaps.length;Wt++)Z.__webglFramebuffer[_t][Wt]=n.createFramebuffer()}else Z.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer=[];for(let _t=0;_t<D.mipmaps.length;_t++)Z.__webglFramebuffer[_t]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Yt)for(let _t=0,Wt=dt.length;_t<Wt;_t++){let Vt=i.get(dt[_t]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&q(O)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let _t=0;_t<dt.length;_t++){let Wt=dt[_t];Z.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[_t]);let Vt=r.convert(Wt.format,Wt.colorSpace),xt=r.convert(Wt.type),Ct=y(Wt.internalFormat,Vt,xt,Wt.colorSpace,O.isXRRenderTarget===!0),ne=K(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,Ct,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,Z.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(Z.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),st(n.TEXTURE_CUBE_MAP,D);for(let _t=0;_t<6;_t++)if(D.mipmaps&&D.mipmaps.length>0)for(let Wt=0;Wt<D.mipmaps.length;Wt++)ft(Z.__webglFramebuffer[_t][Wt],O,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt);else ft(Z.__webglFramebuffer[_t],O,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(D)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Yt){for(let _t=0,Wt=dt.length;_t<Wt;_t++){let Vt=dt[_t],xt=i.get(Vt),Ct=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ct=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,xt.__webglTexture),st(Ct,Vt),ft(Z.__webglFramebuffer,O,Vt,n.COLOR_ATTACHMENT0+_t,Ct,0),m(Vt)&&p(Ct)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(_t=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,nt.__webglTexture),st(_t,D),D.mipmaps&&D.mipmaps.length>0)for(let Wt=0;Wt<D.mipmaps.length;Wt++)ft(Z.__webglFramebuffer[Wt],O,D,n.COLOR_ATTACHMENT0,_t,Wt);else ft(Z.__webglFramebuffer,O,D,n.COLOR_ATTACHMENT0,_t,0);m(D)&&p(_t),e.unbindTexture()}O.depthBuffer&&yt(O)}function Zt(O){let D=O.textures;for(let Z=0,nt=D.length;Z<nt;Z++){let dt=D[Z];if(m(dt)){let rt=_(O),Yt=i.get(dt).__webglTexture;e.bindTexture(rt,Yt),p(rt),e.unbindTexture()}}}let At=[],Dt=[];function Rt(O){if(O.samples>0){if(q(O)===!1){let D=O.textures,Z=O.width,nt=O.height,dt=n.COLOR_BUFFER_BIT,rt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=i.get(O),_t=D.length>1;if(_t)for(let Vt=0;Vt<D.length;Vt++)e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer);let Wt=O.texture.mipmaps;Wt&&Wt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Vt=0;Vt<D.length;Vt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[Vt]);let xt=i.get(D[Vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xt,0)}n.blitFramebuffer(0,0,Z,nt,0,0,Z,nt,dt,n.NEAREST),l===!0&&(At.length=0,Dt.length=0,At.push(n.COLOR_ATTACHMENT0+Vt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(At.push(rt),Dt.push(rt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Dt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let Vt=0;Vt<D.length;Vt++){e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[Vt]);let xt=i.get(D[Vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,xt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let D=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[D])}}}function K(O){return Math.min(s.maxSamples,O.samples)}function q(O){let D=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function ct(O){let D=o.render.frame;h.get(O)!==D&&(h.set(O,D),O.update())}function Lt(O,D){let Z=O.colorSpace,nt=O.format,dt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||Z!==Mr&&Z!==bs&&(Pe.getTransfer(Z)===Oe?(nt!==fi||dt!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),D}function Bt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=I,this.setTexture2DArray=L,this.setTexture3D=N,this.setTextureCube=U,this.rebindTextures=$t,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=q}function Xy(n,t){function e(i,s=bs){let r,o=Pe.getTransfer(s);if(i===Ii)return n.UNSIGNED_BYTE;if(i===rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ol)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===td)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ju)return n.BYTE;if(i===$u)return n.SHORT;if(i===Io)return n.UNSIGNED_SHORT;if(i===sl)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===Li)return n.FLOAT;if(i===Lo)return n.HALF_FLOAT;if(i===ed)return n.ALPHA;if(i===nd)return n.RGB;if(i===fi)return n.RGBA;if(i===bo)return n.DEPTH_COMPONENT;if(i===Fo)return n.DEPTH_STENCIL;if(i===ko)return n.RED;if(i===al)return n.RED_INTEGER;if(i===id)return n.RG;if(i===cl)return n.RG_INTEGER;if(i===ll)return n.RGBA_INTEGER;if(i===Ga||i===Wa||i===Xa||i===qa)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hl||i===ul||i===dl||i===fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pl||i===ml||i===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pl||i===ml)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xl||i===yl||i===vl||i===_l||i===bl||i===Ml||i===Sl||i===wl||i===Tl||i===El||i===Al||i===Cl||i===Rl||i===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_l)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ml)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===El)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Al)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Il||i===Ll||i===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Il)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fl||i===kl||i===Ul||i===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Do?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yy=`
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

}`,Ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new he({vertexShader:qy,fragmentShader:Yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ad=class extends Wi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ed,p={},_=e.getContextAttributes(),y=null,v=null,b=[],S=[],E=new Ut,T=null,M=new mn;M.viewport=new We;let w=new mn;w.viewport=new We;let A=[M,w],R=new qc,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let $=b[W];return $===void 0&&($=new Eo,b[W]=$),$.getTargetRaySpace()},this.getControllerGrip=function(W){let $=b[W];return $===void 0&&($=new Eo,b[W]=$),$.getGripSpace()},this.getHand=function(W){let $=b[W];return $===void 0&&($=new Eo,b[W]=$),$.getHandSpace()};function I(W){let $=S.indexOf(W.inputSource);if($===-1)return;let ft=b[$];ft!==void 0&&(ft.update(W.inputSource,W.frame,c||o),ft.dispatchEvent({type:W.type,data:W.inputSource}))}function L(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",N);for(let W=0;W<b.length;W++){let $=S[W];$!==null&&(S[W]=null,b[W].disconnect($))}C=null,P=null,m.reset();for(let W in p)delete p[W];t.setRenderTarget(y),u=null,d=null,f=null,s=null,v=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",L),s.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,mt=null,Tt=null;_.depth&&(Tt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=_.stencil?Fo:bo,mt=_.stencil?Do:Ki);let yt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new gn(d.textureWidth,d.textureHeight,{format:fi,type:Ii,depthTexture:new Ar(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ft={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new gn(u.framebufferWidth,u.framebufferHeight,{format:fi,type:Ii,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(W){for(let $=0;$<W.removed.length;$++){let ft=W.removed[$],mt=S.indexOf(ft);mt>=0&&(S[mt]=null,b[mt].disconnect(ft))}for(let $=0;$<W.added.length;$++){let ft=W.added[$],mt=S.indexOf(ft);if(mt===-1){for(let yt=0;yt<b.length;yt++)if(yt>=S.length){S.push(ft),mt=yt;break}else if(S[yt]===null){S[yt]=ft,mt=yt;break}if(mt===-1)break}let Tt=b[mt];Tt&&Tt.connect(ft)}}let U=new F,B=new F;function V(W,$,ft){U.setFromMatrixPosition($.matrixWorld),B.setFromMatrixPosition(ft.matrixWorld);let mt=U.distanceTo(B),Tt=$.projectionMatrix.elements,yt=ft.projectionMatrix.elements,$t=Tt[14]/(Tt[10]-1),z=Tt[14]/(Tt[10]+1),Zt=(Tt[9]+1)/Tt[5],At=(Tt[9]-1)/Tt[5],Dt=(Tt[8]-1)/Tt[0],Rt=(yt[8]+1)/yt[0],K=$t*Dt,q=$t*Rt,ct=mt/(-Dt+Rt),Lt=ct*-Dt;if($.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Lt),W.translateZ(ct),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Tt[10]===-1)W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Bt=$t+ct,O=z+ct,D=K-Lt,Z=q+(mt-Lt),nt=Zt*z/O*Bt,dt=At*z/O*Bt;W.projectionMatrix.makePerspective(D,Z,nt,dt,Bt,O),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Y(W,$){$===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices($.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let $=W.near,ft=W.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),R.near=w.near=M.near=$,R.far=w.far=M.far=ft,(C!==R.near||P!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,P=R.far),R.layers.mask=W.layers.mask|6,M.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;let mt=W.parent,Tt=R.cameras;Y(R,mt);for(let yt=0;yt<Tt.length;yt++)Y(Tt[yt],mt);Tt.length===2?V(R,M,w):R.projectionMatrix.copy(M.projectionMatrix),st(W,R,mt)};function st(W,$,ft){ft===null?W.matrix.copy($.matrixWorld):(W.matrix.copy(ft.matrixWorld),W.matrix.invert(),W.matrix.multiply($.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Mo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(W){return p[W]};let G=null;function tt(W,$){if(h=$.getViewerPose(c||o),g=$,h!==null){let ft=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let mt=!1;ft.length!==R.cameras.length&&(R.cameras.length=0,mt=!0);for(let z=0;z<ft.length;z++){let Zt=ft[z],At=null;if(u!==null)At=u.getViewport(Zt);else{let Rt=f.getViewSubImage(d,Zt);At=Rt.viewport,z===0&&(t.setRenderTargetTextures(v,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(v))}let Dt=A[z];Dt===void 0&&(Dt=new mn,Dt.layers.enable(z),Dt.viewport=new We,A[z]=Dt),Dt.matrix.fromArray(Zt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Zt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(At.x,At.y,At.width,At.height),z===0&&(R.matrix.copy(Dt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),mt===!0&&R.cameras.push(Dt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let z=f.getDepthInformation(ft[0]);z&&z.isValid&&z.texture&&m.init(z,s.renderState)}if(Tt&&Tt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let z=0;z<ft.length;z++){let Zt=ft[z].camera;if(Zt){let At=p[Zt];At||(At=new Aa,p[Zt]=At);let Dt=f.getCameraImage(Zt);At.sourceTexture=Dt}}}}for(let ft=0;ft<b.length;ft++){let mt=S[ft],Tt=b[ft];mt!==null&&Tt!==void 0&&Tt.update(mt,$,c||o)}G&&G(W,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}let it=new O1;it.setAnimationLoop(tt),this.setAnimationLoop=function(W){G=W},this.dispose=function(){}}},kr=new li,Ky=new de;function Zy(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ld(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===kn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===kn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,kr.copy(v),kr.x*=-1,kr.y*=-1,kr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),m.envMapRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(kr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));let b=y.program;i.updateUBOMapping(_,b);let S=t.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function h(_){let y=f();_.__bindingPointIndex=y;let v=n.createBuffer(),b=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=s[_.id],v=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,E=v.length;S<E;S++){let T=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,w=T.length;M<w;M++){let A=T[M];if(u(A,S,M,b)===!0){let R=A.__offset,C=Array.isArray(A.value)?A.value:[A.value],P=0;for(let I=0;I<C.length;I++){let L=C[I],N=x(L);typeof L=="number"||typeof L=="boolean"?(A.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,R+P,A.__data)):L.isMatrix3?(A.__data[0]=L.elements[0],A.__data[1]=L.elements[1],A.__data[2]=L.elements[2],A.__data[3]=0,A.__data[4]=L.elements[3],A.__data[5]=L.elements[4],A.__data[6]=L.elements[5],A.__data[7]=0,A.__data[8]=L.elements[6],A.__data[9]=L.elements[7],A.__data[10]=L.elements[8],A.__data[11]=0):(L.toArray(A.__data,P),P+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,y,v,b){let S=_.value,E=y+"_"+v;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{let T=b[E];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return b[E]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function g(_){let y=_.uniforms,v=0,b=16;for(let E=0,T=y.length;E<T;E++){let M=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,A=M.length;w<A;w++){let R=M[w],C=Array.isArray(R.value)?R.value:[R.value];for(let P=0,I=C.length;P<I;P++){let L=C[P],N=x(L),U=v%b,B=U%N.boundary,V=U+B;v+=B,V!==0&&b-V<N.storage&&(v+=b-V),R.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=N.storage}}}let S=v%b;return S>0&&(v+=b-S),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Gl=class{constructor(t={}){let{canvas:e=h1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=Dn;let S=0,E=0,T=null,M=-1,w=null,A=new We,R=new We,C=null,P=new ot(0),I=0,L=e.width,N=e.height,U=1,B=null,V=null,Y=new We(0,0,L,N),st=new We(0,0,L,N),G=!1,tt=new Ws,it=!1,W=!1,$=new de,ft=new F,mt=new We,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function $t(){return T===null?U:1}let z=i;function Zt(k,j){return e.getContext(k,j)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),z===null){let j="webgl2";if(z=Zt(j,k),z===null)throw Zt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let At,Dt,Rt,K,q,ct,Lt,Bt,O,D,Z,nt,dt,rt,Yt,_t,Wt,Vt,xt,Ct,ne,Pt,It,te;function X(){At=new p6(z),At.init(),Pt=new Xy(z,At),Dt=new a6(z,At,t,Pt),Rt=new Gy(z,At),Dt.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),K=new x6(z),q=new Py,ct=new Wy(z,At,Rt,q,Dt,Pt,K),Lt=new l6(v),Bt=new f6(v),O=new S4(z),It=new r6(z,O),D=new m6(z,O,K,It),Z=new v6(z,D,O,K),xt=new y6(z,Dt,ct),_t=new c6(q),nt=new Ry(v,Lt,Bt,At,Dt,It,_t),dt=new Zy(v,q),rt=new Ly,Yt=new Oy(At),Vt=new s6(v,Lt,Bt,Rt,Z,u,l),Wt=new Vy(v,Z,Dt),te=new jy(z,K,Dt,Rt),Ct=new o6(z,At,K),ne=new g6(z,At,K),K.programs=nt.programs,v.capabilities=Dt,v.extensions=At,v.properties=q,v.renderLists=rt,v.shadowMap=Wt,v.state=Rt,v.info=K}X();let vt=new Ad(v,z);this.xr=vt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let k=At.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=At.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(k){k!==void 0&&(U=k,this.setSize(L,N,!1))},this.getSize=function(k){return k.set(L,N)},this.setSize=function(k,j,et=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=k,N=j,e.width=Math.floor(k*U),e.height=Math.floor(j*U),et===!0&&(e.style.width=k+"px",e.style.height=j+"px"),this.setViewport(0,0,k,j)},this.getDrawingBufferSize=function(k){return k.set(L*U,N*U).floor()},this.setDrawingBufferSize=function(k,j,et){L=k,N=j,U=et,e.width=Math.floor(k*et),e.height=Math.floor(j*et),this.setViewport(0,0,k,j)},this.getCurrentViewport=function(k){return k.copy(A)},this.getViewport=function(k){return k.copy(Y)},this.setViewport=function(k,j,et,Q){k.isVector4?Y.set(k.x,k.y,k.z,k.w):Y.set(k,j,et,Q),Rt.viewport(A.copy(Y).multiplyScalar(U).round())},this.getScissor=function(k){return k.copy(st)},this.setScissor=function(k,j,et,Q){k.isVector4?st.set(k.x,k.y,k.z,k.w):st.set(k,j,et,Q),Rt.scissor(R.copy(st).multiplyScalar(U).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(k){Rt.setScissorTest(G=k)},this.setOpaqueSort=function(k){B=k},this.setTransparentSort=function(k){V=k},this.getClearColor=function(k){return k.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(k=!0,j=!0,et=!0){let Q=0;if(k){let J=!1;if(T!==null){let St=T.texture.format;J=St===ll||St===cl||St===al}if(J){let St=T.texture.type,Nt=St===Ii||St===Ki||St===Io||St===Do||St===rl||St===ol,ht=Vt.getClearColor(),at=Vt.getClearAlpha(),Ft=ht.r,wt=ht.g,gt=ht.b;Nt?(g[0]=Ft,g[1]=wt,g[2]=gt,g[3]=at,z.clearBufferuiv(z.COLOR,0,g)):(x[0]=Ft,x[1]=wt,x[2]=gt,x[3]=at,z.clearBufferiv(z.COLOR,0,x))}else Q|=z.COLOR_BUFFER_BIT}j&&(Q|=z.DEPTH_BUFFER_BIT),et&&(Q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Vt.dispose(),rt.dispose(),Yt.dispose(),q.dispose(),Lt.dispose(),Bt.dispose(),Z.dispose(),It.dispose(),te.dispose(),nt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Jt),vt.removeEventListener("sessionend",oe),ye.stop()};function Et(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let k=K.autoReset,j=Wt.enabled,et=Wt.autoUpdate,Q=Wt.needsUpdate,J=Wt.type;X(),K.autoReset=k,Wt.enabled=j,Wt.autoUpdate=et,Wt.needsUpdate=Q,Wt.type=J}function Mt(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function pt(k){let j=k.target;j.removeEventListener("dispose",pt),Qt(j)}function Qt(k){ie(k),q.remove(k)}function ie(k){let j=q.get(k).programs;j!==void 0&&(j.forEach(function(et){nt.releaseProgram(et)}),k.isShaderMaterial&&nt.releaseShaderCache(k))}this.renderBufferDirect=function(k,j,et,Q,J,St){j===null&&(j=Tt);let Nt=J.isMesh&&J.matrixWorld.determinant()<0,ht=on(k,j,et,Q,J);Rt.setMaterial(Q,Nt);let at=et.index,Ft=1;if(Q.wireframe===!0){if(at=D.getWireframeAttribute(et),at===void 0)return;Ft=2}let wt=et.drawRange,gt=et.attributes.position,jt=wt.start*Ft,Kt=(wt.start+wt.count)*Ft;St!==null&&(jt=Math.max(jt,St.start*Ft),Kt=Math.min(Kt,(St.start+St.count)*Ft)),at!==null?(jt=Math.max(jt,0),Kt=Math.min(Kt,at.count)):gt!=null&&(jt=Math.max(jt,0),Kt=Math.min(Kt,gt.count));let ce=Kt-jt;if(ce<0||ce===1/0)return;It.setup(J,Q,ht,et,at);let Xt,Ot=Ct;if(at!==null&&(Xt=O.get(at),Ot=ne,Ot.setIndex(Xt)),J.isMesh)Q.wireframe===!0?(Rt.setLineWidth(Q.wireframeLinewidth*$t()),Ot.setMode(z.LINES)):Ot.setMode(z.TRIANGLES);else if(J.isLine){let kt=Q.linewidth;kt===void 0&&(kt=1),Rt.setLineWidth(kt*$t()),J.isLineSegments?Ot.setMode(z.LINES):J.isLineLoop?Ot.setMode(z.LINE_LOOP):Ot.setMode(z.LINE_STRIP)}else J.isPoints?Ot.setMode(z.POINTS):J.isSprite&&Ot.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)So("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ot.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))Ot.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let kt=J._multiDrawStarts,se=J._multiDrawCounts,re=J._multiDrawCount,De=at?O.get(at).bytesPerElement:1,Je=q.get(Q).currentProgram.getUniforms();for(let pe=0;pe<re;pe++)Je.setValue(z,"_gl_DrawID",pe),Ot.render(kt[pe]/De,se[pe])}else if(J.isInstancedMesh)Ot.renderInstances(jt,ce,J.count);else if(et.isInstancedBufferGeometry){let kt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,se=Math.min(et.instanceCount,kt);Ot.renderInstances(jt,ce,se)}else Ot.render(jt,ce)};function Be(k,j,et){k.transparent===!0&&k.side===Wn&&k.forceSinglePass===!1?(k.side=kn,k.needsUpdate=!0,rn(k,j,et),k.side=ms,k.needsUpdate=!0,rn(k,j,et),k.side=Wn):rn(k,j,et)}this.compile=function(k,j,et=null){et===null&&(et=k),p=Yt.get(et),p.init(j),y.push(p),et.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),k!==et&&k.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let Q=new Set;return k.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let St=J.material;if(St)if(Array.isArray(St))for(let Nt=0;Nt<St.length;Nt++){let ht=St[Nt];Be(ht,et,J),Q.add(ht)}else Be(St,et,J),Q.add(St)}),p=y.pop(),Q},this.compileAsync=function(k,j,et=null){let Q=this.compile(k,j,et);return new Promise(J=>{function St(){if(Q.forEach(function(Nt){q.get(Nt).currentProgram.isReady()&&Q.delete(Nt)}),Q.size===0){J(k);return}setTimeout(St,10)}At.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Le=null;function lt(k){Le&&Le(k)}function Jt(){ye.stop()}function oe(){ye.start()}let ye=new O1;ye.setAnimationLoop(lt),typeof self<"u"&&ye.setContext(self),this.setAnimationLoop=function(k){Le=k,vt.setAnimationLoop(k),k===null?ye.stop():ye.start()},vt.addEventListener("sessionstart",Jt),vt.addEventListener("sessionend",oe),this.render=function(k,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(j),j=vt.getCamera()),k.isScene===!0&&k.onBeforeRender(v,k,j,T),p=Yt.get(k,y.length),p.init(j),y.push(p),$.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),tt.setFromProjectionMatrix($,Ai,j.reversedDepth),W=this.localClippingEnabled,it=_t.init(this.clippingPlanes,W),m=rt.get(k,_.length),m.init(),_.push(m),vt.enabled===!0&&vt.isPresenting===!0){let St=v.xr.getDepthSensingMesh();St!==null&&Ee(St,j,-1/0,v.sortObjects)}Ee(k,j,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(B,V),yt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,yt&&Vt.addToRenderList(m,k),this.info.render.frame++,it===!0&&_t.beginShadows();let et=p.state.shadowsArray;Wt.render(et,k,j),it===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,J=m.transmissive;if(p.setupLights(),j.isArrayCamera){let St=j.cameras;if(J.length>0)for(let Nt=0,ht=St.length;Nt<ht;Nt++){let at=St[Nt];Me(Q,J,k,at)}yt&&Vt.render(k);for(let Nt=0,ht=St.length;Nt<ht;Nt++){let at=St[Nt];Ve(m,k,at,at.viewport)}}else J.length>0&&Me(Q,J,k,j),yt&&Vt.render(k),Ve(m,k,j);T!==null&&E===0&&(ct.updateMultisampleRenderTarget(T),ct.updateRenderTargetMipmap(T)),k.isScene===!0&&k.onAfterRender(v,k,j),It.resetDefaultState(),M=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],it===!0&&_t.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Ee(k,j,et,Q){if(k.visible===!1)return;if(k.layers.test(j.layers)){if(k.isGroup)et=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(j);else if(k.isLight)p.pushLight(k),k.castShadow&&p.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||tt.intersectsSprite(k)){Q&&mt.setFromMatrixPosition(k.matrixWorld).applyMatrix4($);let Nt=Z.update(k),ht=k.material;ht.visible&&m.push(k,Nt,ht,et,mt.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||tt.intersectsObject(k))){let Nt=Z.update(k),ht=k.material;if(Q&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),mt.copy(k.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),mt.copy(Nt.boundingSphere.center)),mt.applyMatrix4(k.matrixWorld).applyMatrix4($)),Array.isArray(ht)){let at=Nt.groups;for(let Ft=0,wt=at.length;Ft<wt;Ft++){let gt=at[Ft],jt=ht[gt.materialIndex];jt&&jt.visible&&m.push(k,Nt,jt,et,mt.z,gt)}}else ht.visible&&m.push(k,Nt,ht,et,mt.z,null)}}let St=k.children;for(let Nt=0,ht=St.length;Nt<ht;Nt++)Ee(St[Nt],j,et,Q)}function Ve(k,j,et,Q){let J=k.opaque,St=k.transmissive,Nt=k.transparent;p.setupLightsView(et),it===!0&&_t.setGlobalState(v.clippingPlanes,et),Q&&Rt.viewport(A.copy(Q)),J.length>0&&Ae(J,j,et),St.length>0&&Ae(St,j,et),Nt.length>0&&Ae(Nt,j,et),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Me(k,j,et,Q){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new gn(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?Lo:Ii,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));let St=p.state.transmissionRenderTarget[Q.id],Nt=Q.viewport||A;St.setSize(Nt.z*v.transmissionResolutionScale,Nt.w*v.transmissionResolutionScale);let ht=v.getRenderTarget(),at=v.getActiveCubeFace(),Ft=v.getActiveMipmapLevel();v.setRenderTarget(St),v.getClearColor(P),I=v.getClearAlpha(),I<1&&v.setClearColor(16777215,.5),v.clear(),yt&&Vt.render(et);let wt=v.toneMapping;v.toneMapping=_s;let gt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),it===!0&&_t.setGlobalState(v.clippingPlanes,Q),Ae(k,et,Q),ct.updateMultisampleRenderTarget(St),ct.updateRenderTargetMipmap(St),At.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Kt=0,ce=j.length;Kt<ce;Kt++){let Xt=j[Kt],Ot=Xt.object,kt=Xt.geometry,se=Xt.material,re=Xt.group;if(se.side===Wn&&Ot.layers.test(Q.layers)){let De=se.side;se.side=kn,se.needsUpdate=!0,qe(Ot,et,Q,kt,se,re),se.side=De,se.needsUpdate=!0,jt=!0}}jt===!0&&(ct.updateMultisampleRenderTarget(St),ct.updateRenderTargetMipmap(St))}v.setRenderTarget(ht,at,Ft),v.setClearColor(P,I),gt!==void 0&&(Q.viewport=gt),v.toneMapping=wt}function Ae(k,j,et){let Q=j.isScene===!0?j.overrideMaterial:null;for(let J=0,St=k.length;J<St;J++){let Nt=k[J],ht=Nt.object,at=Nt.geometry,Ft=Nt.group,wt=Nt.material;wt.allowOverride===!0&&Q!==null&&(wt=Q),ht.layers.test(et.layers)&&qe(ht,j,et,at,wt,Ft)}}function qe(k,j,et,Q,J,St){k.onBeforeRender(v,j,et,Q,J,St),k.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),J.onBeforeRender(v,j,et,Q,k,St),J.transparent===!0&&J.side===Wn&&J.forceSinglePass===!1?(J.side=kn,J.needsUpdate=!0,v.renderBufferDirect(et,j,Q,J,k,St),J.side=ms,J.needsUpdate=!0,v.renderBufferDirect(et,j,Q,J,k,St),J.side=Wn):v.renderBufferDirect(et,j,Q,J,k,St),k.onAfterRender(v,j,et,Q,J,St)}function rn(k,j,et){j.isScene!==!0&&(j=Tt);let Q=q.get(k),J=p.state.lights,St=p.state.shadowsArray,Nt=J.state.version,ht=nt.getParameters(k,J.state,St,j,et),at=nt.getProgramCacheKey(ht),Ft=Q.programs;Q.environment=k.isMeshStandardMaterial?j.environment:null,Q.fog=j.fog,Q.envMap=(k.isMeshStandardMaterial?Bt:Lt).get(k.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&k.envMap===null?j.environmentRotation:k.envMapRotation,Ft===void 0&&(k.addEventListener("dispose",pt),Ft=new Map,Q.programs=Ft);let wt=Ft.get(at);if(wt!==void 0){if(Q.currentProgram===wt&&Q.lightsStateVersion===Nt)return we(k,ht),wt}else ht.uniforms=nt.getUniforms(k),k.onBeforeCompile(ht,v),wt=nt.acquireProgram(ht,at),Ft.set(at,wt),Q.uniforms=ht.uniforms;let gt=Q.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(gt.clippingPlanes=_t.uniform),we(k,ht),Q.needsLights=Ye(k),Q.lightsStateVersion=Nt,Q.needsLights&&(gt.ambientLightColor.value=J.state.ambient,gt.lightProbe.value=J.state.probe,gt.directionalLights.value=J.state.directional,gt.directionalLightShadows.value=J.state.directionalShadow,gt.spotLights.value=J.state.spot,gt.spotLightShadows.value=J.state.spotShadow,gt.rectAreaLights.value=J.state.rectArea,gt.ltc_1.value=J.state.rectAreaLTC1,gt.ltc_2.value=J.state.rectAreaLTC2,gt.pointLights.value=J.state.point,gt.pointLightShadows.value=J.state.pointShadow,gt.hemisphereLights.value=J.state.hemi,gt.directionalShadowMap.value=J.state.directionalShadowMap,gt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,gt.spotShadowMap.value=J.state.spotShadowMap,gt.spotLightMatrix.value=J.state.spotLightMatrix,gt.spotLightMap.value=J.state.spotLightMap,gt.pointShadowMap.value=J.state.pointShadowMap,gt.pointShadowMatrix.value=J.state.pointShadowMatrix),Q.currentProgram=wt,Q.uniformsList=null,wt}function ue(k){if(k.uniformsList===null){let j=k.currentProgram.getUniforms();k.uniformsList=Oo.seqWithValue(j.seq,k.uniforms)}return k.uniformsList}function we(k,j){let et=q.get(k);et.outputColorSpace=j.outputColorSpace,et.batching=j.batching,et.batchingColor=j.batchingColor,et.instancing=j.instancing,et.instancingColor=j.instancingColor,et.instancingMorph=j.instancingMorph,et.skinning=j.skinning,et.morphTargets=j.morphTargets,et.morphNormals=j.morphNormals,et.morphColors=j.morphColors,et.morphTargetsCount=j.morphTargetsCount,et.numClippingPlanes=j.numClippingPlanes,et.numIntersection=j.numClipIntersection,et.vertexAlphas=j.vertexAlphas,et.vertexTangents=j.vertexTangents,et.toneMapping=j.toneMapping}function on(k,j,et,Q,J){j.isScene!==!0&&(j=Tt),ct.resetTextureUnits();let St=j.fog,Nt=Q.isMeshStandardMaterial?j.environment:null,ht=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Mr,at=(Q.isMeshStandardMaterial?Bt:Lt).get(Q.envMap||Nt),Ft=Q.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,wt=!!et.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),gt=!!et.morphAttributes.position,jt=!!et.morphAttributes.normal,Kt=!!et.morphAttributes.color,ce=_s;Q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ce=v.toneMapping);let Xt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ot=Xt!==void 0?Xt.length:0,kt=q.get(Q),se=p.state.lights;if(it===!0&&(W===!0||k!==w)){let Fe=k===w&&Q.id===M;_t.setState(Q,k,Fe)}let re=!1;Q.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==se.state.version||kt.outputColorSpace!==ht||J.isBatchedMesh&&kt.batching===!1||!J.isBatchedMesh&&kt.batching===!0||J.isBatchedMesh&&kt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&kt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&kt.instancing===!1||!J.isInstancedMesh&&kt.instancing===!0||J.isSkinnedMesh&&kt.skinning===!1||!J.isSkinnedMesh&&kt.skinning===!0||J.isInstancedMesh&&kt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&kt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&kt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&kt.instancingMorph===!1&&J.morphTexture!==null||kt.envMap!==at||Q.fog===!0&&kt.fog!==St||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==_t.numPlanes||kt.numIntersection!==_t.numIntersection)||kt.vertexAlphas!==Ft||kt.vertexTangents!==wt||kt.morphTargets!==gt||kt.morphNormals!==jt||kt.morphColors!==Kt||kt.toneMapping!==ce||kt.morphTargetsCount!==Ot)&&(re=!0):(re=!0,kt.__version=Q.version);let De=kt.currentProgram;re===!0&&(De=rn(Q,j,J));let Je=!1,pe=!1,Qe=!1,Re=De.getUniforms(),Te=kt.uniforms;if(Rt.useProgram(De.program)&&(Je=!0,pe=!0,Qe=!0),Q.id!==M&&(M=Q.id,pe=!0),Je||w!==k){Rt.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Re.setValue(z,"projectionMatrix",k.projectionMatrix),Re.setValue(z,"viewMatrix",k.matrixWorldInverse);let Ue=Re.map.cameraPosition;Ue!==void 0&&Ue.setValue(z,ft.setFromMatrixPosition(k.matrixWorld)),Dt.logarithmicDepthBuffer&&Re.setValue(z,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Re.setValue(z,"isOrthographic",k.isOrthographicCamera===!0),w!==k&&(w=k,pe=!0,Qe=!0)}if(J.isSkinnedMesh){Re.setOptional(z,J,"bindMatrix"),Re.setOptional(z,J,"bindMatrixInverse");let Fe=J.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Re.setValue(z,"boneTexture",Fe.boneTexture,ct))}J.isBatchedMesh&&(Re.setOptional(z,J,"batchingTexture"),Re.setValue(z,"batchingTexture",J._matricesTexture,ct),Re.setOptional(z,J,"batchingIdTexture"),Re.setValue(z,"batchingIdTexture",J._indirectTexture,ct),Re.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&Re.setValue(z,"batchingColorTexture",J._colorsTexture,ct));let Ke=et.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&xt.update(J,et,De),(pe||kt.receiveShadow!==J.receiveShadow)&&(kt.receiveShadow=J.receiveShadow,Re.setValue(z,"receiveShadow",J.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Te.envMap.value=at,Te.flipEnvMap.value=at.isCubeTexture&&at.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&j.environment!==null&&(Te.envMapIntensity.value=j.environmentIntensity),pe&&(Re.setValue(z,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&ke(Te,Qe),St&&Q.fog===!0&&dt.refreshFogUniforms(Te,St),dt.refreshMaterialUniforms(Te,Q,U,N,p.state.transmissionRenderTarget[k.id]),Oo.upload(z,ue(kt),Te,ct)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Oo.upload(z,ue(kt),Te,ct),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Re.setValue(z,"center",J.center),Re.setValue(z,"modelViewMatrix",J.modelViewMatrix),Re.setValue(z,"normalMatrix",J.normalMatrix),Re.setValue(z,"modelMatrix",J.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Fe=Q.uniformsGroups;for(let Ue=0,Fs=Fe.length;Ue<Fs;Ue++){let pr=Fe[Ue];te.update(pr,De),te.bind(pr,De)}}return De}function ke(k,j){k.ambientLightColor.needsUpdate=j,k.lightProbe.needsUpdate=j,k.directionalLights.needsUpdate=j,k.directionalLightShadows.needsUpdate=j,k.pointLights.needsUpdate=j,k.pointLightShadows.needsUpdate=j,k.spotLights.needsUpdate=j,k.spotLightShadows.needsUpdate=j,k.rectAreaLights.needsUpdate=j,k.hemisphereLights.needsUpdate=j}function Ye(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(k,j,et){let Q=q.get(k);Q.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),q.get(k.texture).__webglTexture=j,q.get(k.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:et,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,j){let et=q.get(k);et.__webglFramebuffer=j,et.__useDefaultFramebuffer=j===void 0};let Vn=z.createFramebuffer();this.setRenderTarget=function(k,j=0,et=0){T=k,S=j,E=et;let Q=!0,J=null,St=!1,Nt=!1;if(k){let at=q.get(k);if(at.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(z.FRAMEBUFFER,null),Q=!1;else if(at.__webglFramebuffer===void 0)ct.setupRenderTarget(k);else if(at.__hasExternalTextures)ct.rebindTextures(k,q.get(k.texture).__webglTexture,q.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let gt=k.depthTexture;if(at.__boundDepthTexture!==gt){if(gt!==null&&q.has(gt)&&(k.width!==gt.image.width||k.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(k)}}let Ft=k.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Nt=!0);let wt=q.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(wt[j])?J=wt[j][et]:J=wt[j],St=!0):k.samples>0&&ct.useMultisampledRTT(k)===!1?J=q.get(k).__webglMultisampledFramebuffer:Array.isArray(wt)?J=wt[et]:J=wt,A.copy(k.viewport),R.copy(k.scissor),C=k.scissorTest}else A.copy(Y).multiplyScalar(U).floor(),R.copy(st).multiplyScalar(U).floor(),C=G;if(et!==0&&(J=Vn),Rt.bindFramebuffer(z.FRAMEBUFFER,J)&&Q&&Rt.drawBuffers(k,J),Rt.viewport(A),Rt.scissor(R),Rt.setScissorTest(C),St){let at=q.get(k.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+j,at.__webglTexture,et)}else if(Nt){let at=j;for(let Ft=0;Ft<k.textures.length;Ft++){let wt=q.get(k.textures[Ft]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ft,wt.__webglTexture,et,at)}}else if(k!==null&&et!==0){let at=q.get(k.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,at.__webglTexture,et)}M=-1},this.readRenderTargetPixels=function(k,j,et,Q,J,St,Nt,ht=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=q.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Nt!==void 0&&(at=at[Nt]),at){Rt.bindFramebuffer(z.FRAMEBUFFER,at);try{let Ft=k.textures[ht],wt=Ft.format,gt=Ft.type;if(!Dt.textureFormatReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=k.width-Q&&et>=0&&et<=k.height-J&&(k.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ht),z.readPixels(j,et,Q,J,Pt.convert(wt),Pt.convert(gt),St))}finally{let Ft=T!==null?q.get(T).__webglFramebuffer:null;Rt.bindFramebuffer(z.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(k,j,et,Q,J,St,Nt,ht=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=q.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Nt!==void 0&&(at=at[Nt]),at)if(j>=0&&j<=k.width-Q&&et>=0&&et<=k.height-J){Rt.bindFramebuffer(z.FRAMEBUFFER,at);let Ft=k.textures[ht],wt=Ft.format,gt=Ft.type;if(!Dt.textureFormatReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,jt),z.bufferData(z.PIXEL_PACK_BUFFER,St.byteLength,z.STREAM_READ),k.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ht),z.readPixels(j,et,Q,J,Pt.convert(wt),Pt.convert(gt),0);let Kt=T!==null?q.get(T).__webglFramebuffer:null;Rt.bindFramebuffer(z.FRAMEBUFFER,Kt);let ce=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await u1(z,ce,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,jt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,St),z.deleteBuffer(jt),z.deleteSync(ce),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,j=null,et=0){let Q=Math.pow(2,-et),J=Math.floor(k.image.width*Q),St=Math.floor(k.image.height*Q),Nt=j!==null?j.x:0,ht=j!==null?j.y:0;ct.setTexture2D(k,0),z.copyTexSubImage2D(z.TEXTURE_2D,et,0,0,Nt,ht,J,St),Rt.unbindTexture()};let en=z.createFramebuffer(),Hn=z.createFramebuffer();this.copyTextureToTexture=function(k,j,et=null,Q=null,J=0,St=null){St===null&&(J!==0?(So("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=J,J=0):St=0);let Nt,ht,at,Ft,wt,gt,jt,Kt,ce,Xt=k.isCompressedTexture?k.mipmaps[St]:k.image;if(et!==null)Nt=et.max.x-et.min.x,ht=et.max.y-et.min.y,at=et.isBox3?et.max.z-et.min.z:1,Ft=et.min.x,wt=et.min.y,gt=et.isBox3?et.min.z:0;else{let Ke=Math.pow(2,-J);Nt=Math.floor(Xt.width*Ke),ht=Math.floor(Xt.height*Ke),k.isDataArrayTexture?at=Xt.depth:k.isData3DTexture?at=Math.floor(Xt.depth*Ke):at=1,Ft=0,wt=0,gt=0}Q!==null?(jt=Q.x,Kt=Q.y,ce=Q.z):(jt=0,Kt=0,ce=0);let Ot=Pt.convert(j.format),kt=Pt.convert(j.type),se;j.isData3DTexture?(ct.setTexture3D(j,0),se=z.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(ct.setTexture2DArray(j,0),se=z.TEXTURE_2D_ARRAY):(ct.setTexture2D(j,0),se=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,j.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,j.unpackAlignment);let re=z.getParameter(z.UNPACK_ROW_LENGTH),De=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Je=z.getParameter(z.UNPACK_SKIP_PIXELS),pe=z.getParameter(z.UNPACK_SKIP_ROWS),Qe=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Xt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Xt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ft),z.pixelStorei(z.UNPACK_SKIP_ROWS,wt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,gt);let Re=k.isDataArrayTexture||k.isData3DTexture,Te=j.isDataArrayTexture||j.isData3DTexture;if(k.isDepthTexture){let Ke=q.get(k),Fe=q.get(j),Ue=q.get(Ke.__renderTarget),Fs=q.get(Fe.__renderTarget);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,Ue.__webglFramebuffer),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Fs.__webglFramebuffer);for(let pr=0;pr<at;pr++)Re&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,q.get(k).__webglTexture,J,gt+pr),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,q.get(j).__webglTexture,St,ce+pr)),z.blitFramebuffer(Ft,wt,Nt,ht,jt,Kt,Nt,ht,z.DEPTH_BUFFER_BIT,z.NEAREST);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||k.isRenderTargetTexture||q.has(k)){let Ke=q.get(k),Fe=q.get(j);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,en),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Hn);for(let Ue=0;Ue<at;Ue++)Re?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ke.__webglTexture,J,gt+Ue):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ke.__webglTexture,J),Te?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.__webglTexture,St,ce+Ue):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Fe.__webglTexture,St),J!==0?z.blitFramebuffer(Ft,wt,Nt,ht,jt,Kt,Nt,ht,z.COLOR_BUFFER_BIT,z.NEAREST):Te?z.copyTexSubImage3D(se,St,jt,Kt,ce+Ue,Ft,wt,Nt,ht):z.copyTexSubImage2D(se,St,jt,Kt,Ft,wt,Nt,ht);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Te?k.isDataTexture||k.isData3DTexture?z.texSubImage3D(se,St,jt,Kt,ce,Nt,ht,at,Ot,kt,Xt.data):j.isCompressedArrayTexture?z.compressedTexSubImage3D(se,St,jt,Kt,ce,Nt,ht,at,Ot,Xt.data):z.texSubImage3D(se,St,jt,Kt,ce,Nt,ht,at,Ot,kt,Xt):k.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,St,jt,Kt,Nt,ht,Ot,kt,Xt.data):k.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,St,jt,Kt,Xt.width,Xt.height,Ot,Xt.data):z.texSubImage2D(z.TEXTURE_2D,St,jt,Kt,Nt,ht,Ot,kt,Xt);z.pixelStorei(z.UNPACK_ROW_LENGTH,re),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,De),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Je),z.pixelStorei(z.UNPACK_SKIP_ROWS,pe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Qe),St===0&&j.generateMipmaps&&z.generateMipmap(se),Rt.unbindTexture()},this.initRenderTarget=function(k){q.get(k).__webglFramebuffer===void 0&&ct.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?ct.setTextureCube(k,0):k.isData3DTexture?ct.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?ct.setTexture2DArray(k,0):ct.setTexture2D(k,0),Rt.unbindTexture()},this.resetState=function(){S=0,E=0,T=null,Rt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};function ql(n){let t=n&128?-1:1,e=n>>3&15,i=n&7;if(e===15&&i===7)return NaN;let s=e===0?i*2**-9:(1+i/8)*2**(e-7);return t*s}var Xl=Array.from({length:127},(n,t)=>ql(t));function Jy(n){if(Number.isNaN(n))return 127;let t=n<0||Object.is(n,-0)?128:0,e=Math.abs(n),i=0,s=126;if(e>=Xl[s])return t|s;for(;s-i>1;){let o=i+s>>1;e<Xl[o]?s=o:i=o}let r=(Xl[s]+Xl[i])*.5;return t|(e>r||e===r&&i%2?s:i)}function G1(n,t,e,i){let s=e.precision,r={FP32:32,FP8:8,INT8:8,INT4:4}[s],o=r===32?0:4,a=r*t/8+o,l=e.layout==="Paged"?4:n,c=Array.from({length:Math.ceil(n/l)},(h,f)=>{let d=i?.pages[f];if(d&&l===i.pageSize&&(f+1)*l<=i.count)return d;let u=new Uint8Array(l*a);return d&&u.set(d.subarray(0,u.length)),u});return{count:n,width:t,stride:a,bits:r,precision:s,header:o,pageSize:l,pages:c,bytes:c.length*l*a}}function Rd(n,t){let e=n.pages[Math.floor(t/n.pageSize)];return new DataView(e.buffer,t%n.pageSize*n.stride,n.stride)}function W1(n,t,e){let i=Rd(n,t),{bits:s}=n;if(s===32){e.forEach((l,c)=>i.setFloat32(c*4,l,!0));return}let r=n.precision==="FP8",o=r?448:2**(s-1)-1,a=Math.fround(Math.max(...e.map(Math.abs))/o)||1;i.setFloat32(0,a,!0),e.forEach((l,c)=>{if(r){i.setUint8(4+c,Jy(l/a));return}let h=Math.max(-o,Math.min(o,Math.round(l/a)));if(s===8)i.setInt8(4+c,h);else{let f=4+Math.floor(c/2);i.setUint8(f,c%2?i.getUint8(f)&15|(h&15)<<4:h&15)}})}function Ka(n,t){let e=Rd(n,t),{bits:i,width:s}=n,r=i===32?1:e.getFloat32(0,!0);if(n.precision==="FP8"){let a=Array.from({length:s},(l,c)=>e.getUint8(4+c));return{scale:r,codes:a,values:a.map(l=>ql(l)*r)}}let o=Array.from({length:s},(a,l)=>{if(i===32)return e.getFloat32(l*4,!0);if(i===8)return e.getInt8(4+l);let c=e.getUint8(4+Math.floor(l/2))>>4*(l%2)&15;return c>=8?c-16:c});return{scale:r,codes:o,values:o.map(a=>a*r)}}function Yl(n,t,e=-1){let{store:i,cache:s}=n,{header:r,bits:o}=i,a=Ka(i,t),l=s[t].payload,c=l.map((b,S)=>a.values[S]-b),h=Math.max(...c.map(Math.abs)),f=Math.sqrt(c.reduce((b,S)=>b+S*S,0)/l.length),d=e>=0&&e<l.length?e:c.findIndex(b=>Math.abs(b)===h),u=r+Math.floor(d*o/8),g=Rd(i,t),x=o===32?g.getUint32(u,!0):g.getUint8(u),p=(o===4?x>>4*(d%2)&15:x).toString(2).padStart(o,"0"),y=(s[t].latent?"Latent":d<l.length/2?"K":"V")+" "+(1+d%(s[t].latent?l.length:l.length/2)),v=t%i.pageSize*i.stride+u;return{packet:a,reference:l,errors:c,rmse:f,maximum:h,d,binary:p,raw:x,pageByte:v,name:y}}var X1=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space"],Za=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space","intelligence"],ja={parameters:8304,steps:360,batch:24,smoothing:.06,train:{sentences:76,targets:502,initial:{nll:3.4335336471873563,correct:14},trained:{nll:.4134227856651758,correct:412}},heldout:{sentences:8,targets:53,initial:{nll:3.4137823109956105,correct:0},trained:{nll:1.1742842985463529,correct:31}}},Pd={embed:[[1.4816387,1.0516322,-.088953,-.1055399,.8751349,-1.0434721,.6389305,-.2696727,1.6018732,-.3338444,1.172513,.3070819,.5121118,-.2544241,-.9141603,-1.2850385],[1.2574951,.4144777,-1.6755176,-1.3632311,-1.1019977,-.1299057,-1.5517114,-.057777,-.4608615,.6662968,.2041702,1.7655039,-.4104195,.5721078,1.7139566,.9034566],[-.2740367,-1.0469138,.6296391,1.0761231,1.4257665,.5851483,.7602259,1.031106,-1.1008029,1.3578238,1.0252071,.4746633,1.5285731,-1.511814,-1.1659319,-.6344916],[1.3665089,1.0930386,1.2218383,-1.2098194,-.5507822,-.7538205,-.2655476,.4001207,1.1598476,-1.3212904,-1.2848571,-.1562932,.8365398,1.2181413,.0387857,-.7220967],[.9321784,-.1220118,-1.624363,-.9357034,.4766717,.7197446,-.7373363,1.6246165,1.4105727,1.5733164,1.3677575,-.2099875,1.2442349,.0698614,.2895611,-1.0791838],[1.3697634,-1.5599383,.9051297,-1.1843497,-1.6341589,-1.2925183,.0054818,1.2131264,-1.5452824,1.514996,.9152549,.6781398,-.5073745,1.4403748,1.740967,1.0399139],[-1.0863051,.1859136,1.4421733,-1.4005218,.2180083,-.7147058,1.2104857,-1.051115,.9269998,-.1512618,-.35074,.7647527,.4126283,-1.3802045,-1.5011886,.5284612],[.9788448,.371297,1.3845298,-.3848499,.9288109,-1.1654912,.7438305,-1.2642905,-1.4400582,.5753879,-.2379372,1.1733892,1.2363594,-.4794426,1.6236408,-1.0089744],[-.7615453,-1.0704078,.2661759,-1.3056906,.1842394,-1.119637,.4196887,.6056001,-1.454944,.0549651,.4257743,1.6586925,-1.0914699,.0977107,-.9948928,.575984],[.7322228,-.7434107,.4215909,-.529413,-.4375668,1.2761967,.8947033,-1.2605204,-.8897985,-1.0924063,1.5807631,.6264744,.1166653,.5364954,-.5630983,-.0774003],[1.3101116,.6504685,.2682183,-1.1117977,-.1793078,.735519,.9077438,-1.0125209,-.7094179,-1.3240229,1.5690925,-1.4169001,.465242,.5681492,-1.0424024,-.3211529],[.9073127,-.7724109,-1.5584749,.664272,.1603172,-1.5813709,1.1536933,.2448727,-.6862199,.8286369,.382579,-1.0553897,1.0139745,.7986514,.8241251,-.029357],[-.478174,-.1655951,.3837212,-1.7003839,1.5926204,-.5683333,1.3535053,-.9512512,-.5392389,1.3421555,-1.5259448,-.3576371,-1.4921702,1.8329004,.8829633,-.9316499],[.0950436,-1.4173418,.999107,-.4262335,.6966917,1.5154774,-.5498408,-.9497058,-1.4885199,1.4299985,-.9679557,.2166563,-.6231105,-.5949037,-.2765631,.106712],[1.5917514,-1.6137175,.600861,-.4297147,.8191659,1.0369067,.7112789,-.5650201,-.2619027,.4871388,-.4745641,-.6997035,.255962,-.0680012,-1.2757034,.2308275],[.2260912,.325811,1.1450808,-1.4778534,1.5289478,.6990147,-1.2856324,-.6831766,-.5238062,-1.3362059,-1.4708751,-.2184634,-1.4531837,-.9227451,-1.4010521,-1.4090124],[.2875926,-.4317671,.6025816,-1.3954754,-1.3636091,1.3289374,1.6335514,.3444242,-1.0107897,1.3525846,-.5891554,1.0994612,.4220666,-1.4151845,.6791939,.8390175],[.5926502,-1.373551,-.7608367,1.5455652,-.192115,1.152617,-.4240801,-1.5203285,1.2559734,-.5717011,.1539162,.1930363,.7122208,.7741081,-1.4721123,-.7279076],[.4127128,-1.6204567,-1.4631646,.7422924,1.3094713,.7680278,.3542781,-1.5629212,-1.430056,.4176622,1.6688104,-.6273064,-1.5973567,1.4658144,1.3671354,.6751945],[-1.1003456,1.5812294,.4311046,1.0025043,-1.1728423,-1.2563693,.3989523,-1.2257531,.7384461,1.052082,.4764629,-.3385083,-.7709598,1.655373,-.5898081,-.006118]],unembed:[[.8350968,-.0847847,.6331995,-.3610059,-.3231993,-.184428,.2234513,-.2033748,-.2555785,-.2749073,-.3844467,.4096866,.3848878,.2406602,-.2683526,.5597575],[.682494,.6942809,-.5125576,-.2205316,.217952,-.3134006,-.167555,-.2106494,.2481926,.0159518,-.1280711,-.3305067,.0411899,-.4175118,.4221673,-.600311],[.5103277,.1366533,-.5428401,.1454886,.3189175,.369039,.4151073,.6250988,-.3175678,.2526223,-.6922238,-.3941785,.3899048,.4922637,.1188233,-.2990945],[-.1005249,.4439308,.0455462,-.0993788,.7125607,.2166247,-.0074082,-.1653154,-.3698766,.1275653,.4458093,-.0960442,.3547916,-.2776827,.596191,.4256987],[-.3641767,.7553516,.6885951,.4907921,.4462284,.4511011,.4659937,-.1245938,.1966098,.0128166,-.5180827,-.4628225,-.3457336,.3378679,-.1426523,-.0535264],[.4465524,.1276193,.4013253,-.3704044,.0054907,.1370293,.1799953,.2636197,.6523801,-.7105284,.6548272,.0569034,-.6435372,-.683357,-.17949,-.6100671],[.5008995,-.5757768,-.5421467,-.0498347,-.3891805,.087463,-.6275354,-.0098468,.2997028,-.2580363,.2613348,.0824198,.3921906,.386812,.2249466,-.1615983],[-.0104451,-.0340685,-.3398156,.5537422,-.6393664,-.012077,.6337961,-.1683618,.0979235,.2014717,-.470372,.725414,-.1655836,-.3351408,-.1334547,.0522519],[.2580199,.1184473,.4518516,.0573402,.2997808,-.4031125,.4497129,-.1156424,-.7466507,.4012905,.6060377,.51385,.189818,.2320521,-.5805376,.2705933],[-.4929385,.345301,-.3409927,-.3985554,.3326731,-.56057,-.2768299,-.0684255,.1345617,.5974541,-.2411376,-.0050864,.1172551,-.5523597,-.6679586,-.1931097],[-.3370857,.1417474,.3601646,-.5907148,-.126563,.5739321,-.1310725,.5277491,.303466,.2977389,.0226173,.6151113,.2015571,.5325346,.1522156,-.5092135],[.2397402,.081113,-.1163959,-.1708984,-.6361269,.3497116,.2709063,-.6169979,.0926773,.2183211,.3825437,-.6270346,-.4078713,-.6306463,-.0101821,.5564394],[-.634557,.470335,-.2469728,.5148011,-.3968858,.1858024,-.3139571,-.1327776,-.265602,-.333956,-.3556977,.2875316,.2252174,-.0297998,-.0917207,-.182051],[.4677147,.4893213,.0092436,.1019331,.0283566,.530783,-.3856156,-.7500077,.3694591,.3871175,-.5985194,-.067409,-.105945,.1109704,-.0171767,.1353727],[-.2604411,.3005458,.2371743,.6020106,-.6452711,-.5766949,-.1053134,-.3425286,.2786857,-.3803073,.0228081,.4280169,-.2422654,-.3882512,.4098942,.4206526],[-.0830259,-.3016787,.2882566,-.2979622,.163809,-.404983,.4797237,-.2530744,-.4655103,-.3761971,-.4915653,.0984351,-.5141784,.6223966,.1758858,-.5413508],[-.6386414,-.4785582,-.5470857,.3495983,.448192,-.4348483,.2646394,-.2172925,.612735,.0140009,.4242769,-.5952765,-.1955498,.3545058,-.1640992,.190142],[.1777389,-.3771177,.2904846,.7824867,-.3728851,-.22798,.5436245,.4870267,-.2835495,.3090652,.2765775,-.4034926,.3861798,-.1748706,-.0883106,-.6155712],[-.4153667,-.4900448,.3435644,-.5118881,.0107971,.2798936,.2888024,-.0594295,-.3493699,-.7015925,.018614,-.3240776,.2665643,-.104544,-.915514,.0020193]],"0/Q":[[.2924556,-.0882871,.2859115,.4797325,.0990261,-.1398823,.3286018,.1074009,-.5744484,.160228,.2420924,-.3865549,.2253023,-.3057154,.1041184,.4181924],[-.1676682,-.3437998,-.0750495,.5820274,-.3345333,.4214519,-.2087758,-.0530754,-.067659,-.1662206,.2846477,-.1116804,.3190777,-.3181411,-.3018957,-.110273],[-.1834033,-.3911299,-.2045771,-.2333348,.4455071,.0470202,.2837511,.0516832,-.3484426,.240427,.3801878,.2240229,.047792,-.3420283,.0710427,.1588376],[-.0022719,-.0875723,-.172757,.2778912,.1039316,.4419091,.2312665,-.0542423,-.3271545,-.0073735,-.1957706,.3128576,-.4105258,.0711588,.002709,.1983819],[-.3847207,-.2279622,-.1471014,-.2726242,.3782435,.2621875,.3029917,-.2364557,-.0939678,-.1783042,.0957118,-.4544546,-.0098503,-.1682244,-.2077794,-.0553879],[-.2871235,-.3244183,-.3317665,-.1646424,.0320248,.3107369,-.3414706,-.3215996,-.2273065,.1491905,.1891909,-.1622837,-.2028933,-.0931132,-.3329976,.1709719],[-.4298692,-.3467346,.0621557,-.3441395,-.5063599,.4467686,-.0984862,.2286055,-.137482,.361287,.4032836,.0552653,-.0818319,.574319,-.0928575,.2564007],[.3117316,-.0741164,-.0035378,-.143948,-.1585743,.0692755,-.2260858,-.2000218,.2008944,-.3298348,-.0430026,-.0021175,-.1855094,-.1083478,.2312889,-.0213711],[-.1140448,-.454862,.2938289,-.2085123,-.4385271,-.1932857,-.2410347,.221341,.1903588,.1810416,.4748807,-.3906806,-.0711766,.3352563,-.1713947,.3516439],[-.0207407,-.2250458,-.0768465,.2153984,-.1403276,-.0373066,-.2297766,.2103027,.2268657,.3005939,.4952524,-.1154244,-.1406729,.1312815,.2358257,-.1198167],[.2086612,-.1897106,-.0841156,.1858634,-.3204669,-.0642821,-.0486673,-.311924,-.2582181,-.3325194,.356751,.0033761,-.2003247,.0761318,-.0445783,-.3412811],[.1715783,.3308288,-.3808034,.2386778,.1865427,-.1990383,.3777868,.3558949,-.2374071,.194788,.1588669,-.0622012,-.1473649,.2831499,.3295494,-.0103878],[.367013,.2590043,-.1060801,-.2025534,-.2573654,-.1245247,-.0366843,-.5098797,-.3295622,-.1839528,.3973656,-.2272883,-.5220507,.0137054,-.1198249,-.0734648],[.1027206,-.3413366,-.3855555,-.3552734,.5019028,-.2397,-.2067182,4302e-7,.036352,-.1355222,.3568365,-.1983082,.4596526,.1061447,.125019,.0913459],[.0539103,-.205341,-.2137503,.0637052,-.2205356,-.3936453,-.0850795,.0170642,-.1195396,-.2174671,.4551589,-.0522967,-.3024821,-.3079077,-.3780734,-.288056],[.261777,-.4081918,-.195037,-.2892633,-.1968427,-.4352774,.1257154,.0445151,.1926043,-.1847732,.4429813,-.2111227,.0130484,.1432305,-.3303973,.0214926]],"0/K":[[.0623909,.1436659,-.4334257,.501762,.0460515,-.2806773,.2641828,.3075803,-.1970754,.0140733,-.3233965,-.211549,-.1896844,.1639811,.1293558,.1005368],[.0798367,-.1110959,.4406185,.0184196,-.2258487,-.3623016,-.1281524,.1961895,-.2364159,-.4429702,-.0278901,-.0939559,-.1754374,.5594955,.1283748,.3777783],[.114959,-.0689208,-.0016356,.3895628,.1632968,.2561799,-.435841,-.1216863,-.3139123,.1796719,-.1760155,.0837029,-.090804,-.0295841,.2983139,-.022335],[-.0266534,.1556484,-.1568876,.4636309,.2361061,-.3823265,-.2515916,.4293242,-.4282903,-.1707378,-.1451651,.0799563,.0024694,.1161382,-.351772,-.2876669],[.2510331,.0662977,.1154699,-.3686435,.3447753,-.0703743,-.2826684,-.1925762,.0416857,-.2867572,-.0979959,-.0835991,-.2409634,-.393923,.0812626,-.4304582],[-.0883463,-.1436703,.0815724,.2115875,-.2664638,-.5688619,2921e-7,-.0583007,-.1130356,.0138303,-.1196415,.0587775,-.3540489,-.3646842,-.0985222,.3225497],[-.1290125,-.0112346,-.2510326,.2618565,.2645945,-.1417679,.1697997,-.1323401,-.0671642,.2658839,-.4938808,-.0181617,-.2712606,-.2248039,.0735967,.062096],[.0462622,.2175003,-.1462072,.1106366,.0627736,.4005702,.1577618,.0493083,.1530656,.2091104,.2361045,.0556488,.0538868,-.1779521,-.2155905,.3263779],[-.2320753,-.0673551,-.1130018,-.1905345,.2237619,.1357327,.0689584,.4367164,.3004372,.2663209,.1105579,-.1492294,-.1320827,-.0159828,-.022148,.0841357],[.0104902,-.1012242,.4350909,-.2194299,.1584671,.3326471,-.2108357,-.0473105,.019509,.1091373,-.0248447,.0236684,.4342446,-.3359136,-.2605895,.3930604],[-.2633627,.1896755,.2619028,-.0241343,.4003438,.3993538,.1332896,.2367866,.006189,.3037024,-.3421067,-.1598035,-.2458224,.1348108,-.039264,.139231],[.098815,-.3454538,.4851793,.3641286,-.3107716,.0386931,-.1899446,-.426068,-.2551778,-.2302378,.113334,-.1938877,.0211838,.4063911,-.0900558,.2761182],[-.1579727,-.4162887,.4566603,-.2767485,.4571658,-.3939295,.2281627,.0339097,-.3377678,.0409217,.0366802,-.0456849,-.4675054,.3253118,.0052171,-.1637051],[-.0109211,-.1691369,-.0457257,.0183199,-.1366945,.1193807,-.1218842,-.439104,-.0362282,.5246211,-.1077446,-.0179766,-.0435752,-.0320074,-.2171416,.4792516],[.2607884,.1371476,-.1259638,-.1941494,-.4451676,-.0878633,.0950724,-.1987506,.1829549,-.3610105,-.2815748,-.1862088,-.4015189,-.1054923,-.2518906,.3494708],[.0512858,-.0723609,-.2402404,.0425725,.0277836,-.3250679,.4274834,.1687598,.3535085,.1608897,-.3311424,-.1991477,.1680859,.1061259,.0251464,.3644959]],"0/V":[[.2773757,.1540836,-.0122001,-.3070711,.3391027,.1721257,.2217989,-.2314887,-.1197075,-.4077513,-.3430616,-.2252474,-.1395506,.2076714,.2639532,.490551],[-.3457317,.0181347,-.3467425,-.3313219,-.3025486,.3783001,.258732,-.2050224,.182483,.1032111,.1118814,-.0450774,.0290834,.0657069,-.1324205,.2158683],[-.2219694,.0485142,.0362781,-.2061042,-.3204305,-.2123543,-.1645163,-.2852857,.0676444,.1375307,-.1626616,.3147651,-.1415811,-.0144238,.0969158,.1593993],[.3383783,.3398006,.2160711,.2958355,-.4600242,.3988448,.1032307,.2968842,.0915755,.1841459,-.3047823,.158687,-.542483,.2725492,.2885705,-.2437426],[-.2650955,.0618526,.404955,-.3431583,-.3208431,-.3033533,.3166692,.291728,.2195686,.1984196,-.2821013,-.1401775,-.2603928,-.3173189,.1865139,-.0728924],[-.2355306,-.0016756,-.0224582,.0045105,.2352735,.1635971,.132293,.5138649,.1781224,-.4105465,.2458584,.0493368,-.3012775,.343173,-.1626352,.2455765],[.4509727,.1291349,-.2258341,.3765147,-.1341549,.1583599,-.2443507,.0521372,.2094054,.3059925,-.1329517,.2238157,-.3119954,-.3061351,-.0912562,.240272],[.1729607,-.2890503,-.3772508,-.0266209,.0938017,.1370362,-.1932107,-.1473053,-.3227503,-.2262765,-.1508974,.0282065,-.3653332,-.1756426,.30253,-.2913256],[-.0436457,-.0386106,.043622,-.1214566,-.3089314,-.2021713,-.1901091,-.143022,-.2958754,-.1150401,-.1994368,-.0960063,-.2294241,-.0474705,.2200284,-.3765954],[-.1829524,-.0631921,-.2484958,.2468212,-.0552067,-.1880609,.2275024,.2493851,.1866462,-.03793,.2373684,.0793587,.3487194,-.3739623,-.2712936,.2931003],[.1218368,.2944873,.4027159,.2006263,.087213,-.2453049,-.4039535,.2316555,.3604677,.2715795,-.2563689,-.0330617,-.2682464,.1319557,-.3871842,.1522951],[.1189696,-.1346244,.0677797,.3696809,-.1511434,-.1362405,.3519994,.3242439,.1972123,.2071887,.0319973,-.0105729,-.2659803,.414974,-.4191754,-.3828297],[.2023675,-.3548555,.4664669,-.138379,-.2855477,.1684721,.0042974,.2287114,.0036356,.2751032,-.1474894,-.1192668,.3426219,-.2995044,.1869771,.1684287],[-.1821505,-.045529,.2255682,-.1859695,-.3427661,-.3008228,.1834199,-.003735,.3349608,.1006088,.3216321,.2094366,.1689873,-.2932276,-.4546815,.3775222],[-.0959716,.3928678,.0044238,.0109494,.0406023,.1596478,.326513,-.2563633,-.3614797,-.3438209,-.1284796,.0581777,-.3849365,-.171141,.3473172,-.3611037],[.2121048,.3347978,.4211123,-.214659,.2942345,-.3889559,.0817243,.1581493,-.1200185,-.2160591,.29781,-.0831061,-.1811775,.0050979,-.1989439,.3581168]],"0/O":[[-.3869755,.1468399,.099025,.358043,.0733519,.3334874,.0786227,.0151127,.2957125,-.1052181,-.0821827,-.1359162,-.2834199,-.1760852,-2064e-7,.348633],[.2529203,.2652115,.2760062,-.269221,-.3624239,-.2874467,-.0823431,.005804,-.3598299,-.3095435,-.1613033,.1243442,-.4103655,.248176,.0590334,.3908159],[.2025942,-.3505713,-.0030547,.1634631,.1669041,-.1193551,-.0269588,.1977815,.0420659,-.3999287,.0689435,.1501454,-.1063735,-.3049943,-.1172532,-.3217343],[-.2079577,-.2527573,-.3989609,-.3955651,-.2625398,-.1253029,-.2476512,-.2950652,.2053563,-.0126806,.4876228,-.1152384,.0307151,-.206923,.1940878,-.2827015],[.3794963,.0532153,-.1853354,.3122333,.3422123,.0636281,.3964872,.1744273,-.096237,.0113225,.0187357,-.4085033,1337e-7,.2472135,.2810119,.3289791],[-.2738121,-.0443245,-.0556869,.004076,.2115516,.1076668,-.0261889,-.0410436,-.0786721,-.1225446,-.2400374,.1346571,.1652292,-.0802284,.0985052,.096787],[.2636385,-.2070082,-.1051413,.0726479,-.0882832,-.2499159,-.0946545,-.029944,.1735934,-.2423023,-.1271357,.216315,.351883,-.1501734,-.3880215,-.113153],[-.1025496,-.1252895,.0039223,.3732399,-.471618,.1521857,.0982496,.2793997,.0168387,-.3102483,-.261329,.0298162,-.0306573,-.2248017,.1909457,.0535813],[-.1855835,.1214039,.040665,-.2282336,-.3330794,.4901942,.3915276,-.0702069,-.3145326,-.1892549,.2633743,.3375414,-.179626,.2035668,.2198411,-.127107],[.2350461,-.331865,.3520837,-.2704463,.1657932,.0809131,.2741969,-.2487075,.1820181,-.2499241,-.190316,.0280338,.0878913,.4369742,.0805663,-.3429083],[-.4768669,.3500507,-.0189996,.0180789,.2960085,.3453464,.2115355,.2069927,.2718536,.2521016,-.0613542,-.3695595,-.3146452,-.0063902,.2613934,-.0636465],[-.0123393,.0119696,.1825708,.1062919,-.1017598,-.3353125,.3805333,-.3437718,.333657,.2990542,-.3091048,.1363957,.0309186,.348197,.2209844,.3872392],[-.1330656,-.4022067,.0241158,.2029037,.225312,-.36505,.0425106,-.3213685,-.0229212,.1915435,-.2173873,-.2982602,-.2441512,-.1017336,.1430731,-.3111991],[.3461295,-.3850314,.1219366,-.0083334,-.1986821,.0500609,.2365486,-.2120101,.2504845,.0435104,-.0437923,-.1904307,-.2767193,.3103549,.0089747,-.2091184],[.30931,.126928,-.2004977,-.209772,-.36331,.1444749,-.2714362,.0627879,.2929805,-.1182237,.2020191,.0686045,-.4917308,.2308559,.2452405,-.0697562],[.2997395,-.1074279,.0510484,-.3801156,.3474939,-.4235259,-.3272818,-.0798214,-.0216516,.4142075,.0310418,.316762,-.12997,.4511997,-.1400975,.0391042]],"0/gate0":[[-.0523433,-.2350021,-.2064933,-.0284857,-.2428851,-.3844186,.0674227,.0027782,.2955552,.2426371,-.1165684,.1226617,-.3292609,-.146975,.3392899,.2662607],[-.3708432,.1516161,-.2894319,.4074011,.2947047,-.0817173,-.1072782,-.0589967,-.0342897,-.1300531,.2068515,.1268665,-.3742829,.2684194,-.2428982,.3913006],[-.0818774,-.3060703,.4406194,.3469791,-.0752423,.1130607,-.4283417,.2435179,-.3407792,-.1756507,.0548137,-.2722372,-.3601798,.2079021,.1551397,.0498238],[-.303594,-.3982211,-.2118455,-.1598316,-.0176879,.0665168,-.0123687,.3962429,-.2354733,-.0628074,.0045829,.1799921,-.2685437,.2445118,.2485582,.2885835],[.2597565,-.3163727,.0182881,-.0424292,-.2842421,.244847,-.0920141,-.3618947,-.2846721,.476996,-.169594,-.1052694,-.4662253,-.1027789,-.088228,-.0269163],[-.2591975,-.0584044,.1636771,-.0230117,-.3092763,.4173901,-.1937386,.0351706,.3083234,-.3221684,.3834868,.1089633,-.1900962,-.0420304,-.3498427,.3606935],[.2606812,.2777946,-.4154539,-.2866479,-.0506411,-.2343811,-.0957836,-.3073943,.0785059,.3572203,-.04886,-.0031589,.3527474,-.0743794,-.0082897,-.4213986],[-.1488902,-.4824534,.3430633,-.2966465,-.2235111,-.390939,-.0327732,.3497477,.2017563,-.2765207,.1123011,-.3746359,-.1032503,.230339,.1476049,-.2819735],[.3418659,.3344087,.2672457,-.153545,.1330062,-.2502688,-.3687302,.0683709,.2054496,.0779691,-.2090472,.3028631,.0080744,.2025286,-.1561406,-.1450207],[-.0655296,-.4470968,-.1071958,-.3412495,-.1497519,-.5341044,.2037051,.1249038,-.0605708,-.3183661,.2314729,-.3191686,-.0663815,-.1141786,-.481999,.1714818],[.4479431,.5178575,.2106008,-.3131679,.3578986,-.0190777,-.3537788,-.2901839,.4992229,-.1928277,.2660632,.4718654,-.4060114,-.3733949,.2298926,.3609046],[.3941899,-.1506202,.4180063,.0263739,.2784824,-.3023744,-.3236616,.0866147,-.4376337,-.1320113,.032265,.4074471,-.160208,-.1438804,-.0040106,.2427789],[.0737896,-.3171896,.1263274,-.1958406,-.0295011,-.4062316,.1745224,-.3621603,-.275592,-.2049677,-.5317159,.2337633,.2501153,.0899736,-.0428408,.1035246],[-.3629831,-.3336521,-.3067164,-.0792351,-.055265,-.0157848,-.1213229,.416321,.2511573,.2647093,.0725671,.2904911,.0042373,-.2853402,-.2030546,-.450233],[.1735615,-.0253299,-.2992404,-.2893038,-9879e-7,-.2021473,-.0120843,-.1237663,-.2650655,.2822094,.2875387,.168103,.1692568,-.2523335,.1516784,.1493285],[.243254,.323657,-.0755754,-.0537259,.0976245,-.3117285,-.3056439,-.0329677,.4301677,-.0461309,-.3661034,-.0295408,-.1337114,.0597863,.1430465,.1707177],[.2416983,.108949,-.1858859,-.0099849,.2831884,.2216837,.0310746,-.4546333,.111096,.1195103,-.1728497,-.4385693,-.2504332,-.0849224,-.093954,.4465747],[.1554287,-.0561384,.268633,-.2095818,.230186,.3552291,.0420026,-.2679808,.0660869,.204215,.263001,.036948,.2538574,-.3699657,-.4262455,-.2984927],[.2567335,.3729796,-.2135323,-.032394,-.3912158,-.2393615,-.2248398,.0399529,.2915051,-.3548208,-.048212,-.1654966,.2106876,.080282,-.2204942,.2095306],[-.1148907,-.3546161,.321717,-.0818895,-.1918572,-.256194,.2089483,-.1574021,.4076686,-.4137022,-.1122177,-.3504333,-.1132836,.1224712,-.0435805,.2614001],[-.0500282,-.0859848,.4323399,-.0127279,-.1236584,-.3810337,-.2319778,.387808,.2329773,-.077627,-.1591781,.0880809,.0540904,.2635775,.5779793,.188664],[-.2394854,.2127287,.09048,-.2984762,-.3783453,-.2091289,-.2506743,.3327295,.3598381,.2220968,.0322249,-.3584798,.0754907,.2831295,-.3324674,.243196],[.1737961,.1890279,.1450981,.3272375,-.1698404,-.1113182,.1892735,.4372511,.4180773,.4194673,.0810111,.0705978,.0375108,.0487708,-.2195373,.0137172],[-.3125814,-.1724015,.4027862,-.4364642,.2177693,-.3164803,-.1908061,-.2009888,-.029481,-.1559711,-.2922705,-.400234,-.3358673,.1842349,-.0864221,-.3086969],[.3529145,.1355706,.2813224,.2535682,-.3269173,-.3529399,.0537608,.3434378,.2500678,.0508227,.4543409,-.0729779,.2904792,.3787822,-.2721078,-.170164],[.224303,-.1443133,.406808,-.2758648,-.2094948,.3243801,-.0122631,.096545,.3264918,.1653011,.2175985,-.1662024,-.1854015,.1078813,.3764041,-.3338482],[.1037646,-.0909865,.0150342,.1123543,.1467904,.368846,-.3411699,.0766344,-.0594715,-.0239336,.0497429,.0827786,.2428107,-.0836149,-.1612527,.2132644],[.4061311,.2980117,.1884546,.1200728,-.2480327,.1035716,-.0415159,-.1756229,.1751905,.3186126,.4083539,-.183632,-.0216586,.3658862,.3555154,-.2003211],[-.3847486,-.4494583,.3816021,.3689579,-.2505206,-.1384148,.3987807,.4603063,.1285118,.2796715,.032724,-.1427253,.0277241,.1708716,-.2400394,-.3513158],[.1878418,.3736698,.0590392,-.2959705,.1260848,-.1019521,.0673161,-.1053288,.4034034,-.3282683,-.3942537,-.2704871,-.1380793,-.0159631,.2656284,-.3167456],[-.030045,-.0686634,-.2357017,.1296718,-.316892,.0442372,.0281014,-.0769582,.1221788,.2746296,-.1806107,.123677,-.0855973,.2774206,.2310299,-.054372],[-.364981,-.1894691,.3070463,-618e-6,.3940486,-.2449076,.1693939,-.2569748,-.1451952,.1829119,.1067443,-.3205869,-.1843501,-.0734091,.3640059,-.4941657]],"0/up0":[[.1479152,.0706501,.314574,.180437,.0016262,.431059,.1229602,-.3649017,-.2366672,-.1594027,-.2621334,-.0846811,-.209628,-.1744965,-.1591472,-.4044942],[.0453183,-.0272922,.2405036,.3162063,-.2321067,-.0837254,.1860326,-.1232847,.3070423,-.0185358,-.1177712,-.3666503,-.1496496,.3204582,-.1002291,-.4724751],[.0511999,.0168062,.438993,.1766916,-.263766,.0424401,-.0553475,.1666651,-.3411681,.2113641,.1667261,.3022228,.0970263,-.4073806,.2620802,-.3555847],[-.0714845,.2999258,-.0481124,.2790105,.0234077,-.0979689,.00916,-.282402,-.0492864,.2961972,.2071678,-.4259503,.3833076,.2136919,.0608857,-.211999],[.3783745,-.2253814,-.2786296,.327234,-.1485369,-.2039107,-.0501123,-.3875007,.31544,-.3990196,-.0334157,-.0707085,.265803,.4181063,.1471501,.3563225],[-.1566338,.4600044,-.2462885,.2213797,.334111,-.311884,.1465338,.2591369,-.0615907,-.3733358,.1565827,.2610659,-.0439877,.1094569,-.3444707,.4386658],[-.0123758,-.3382703,.05972,-.2334557,-.2751918,-.083811,-.4376329,-.0504427,.449024,-.3010789,-.1266056,.0127317,-.2166771,.0952532,-.0919924,.0318571],[.3232393,.3587127,.1991483,.1365788,-.2203925,.3128254,.0303988,.0316679,-.1338505,-.2619644,-.2513374,.3751376,-.3074089,.2072539,.5406294,.3003373],[-.0365269,.2129645,-.2593967,.1520909,.5390895,.4743557,.0812822,.166777,.1383258,.2116726,.1470504,-.317081,-.3819458,.115722,-.3563823,.3672258],[.4452989,.1995488,-.1288805,.3580368,.116071,.4142692,.1372385,.0918441,.3311575,.1938926,-.2625622,-.0095304,.1063811,.1774881,.1297787,-.4569911],[-.0522368,.0340415,.1171138,-.1673721,-.2358005,.1967671,-.3417004,-.4300862,-.0822444,.2009706,-.3799735,.0406409,-.1937028,-.3132949,.0987056,.0274273],[.1940671,-.4120804,-.3945579,-.1926499,.242326,-.088195,.0856485,.1412248,.3074114,-.1356556,.2484732,-.1758363,-.1433826,.0897813,-.2713993,.2216881],[.3803239,.4074095,.0154891,-.1347327,.0950006,-.3698811,-.1949059,-.4327654,-.228533,-.4601851,.4093742,-.1120827,.066817,.2172436,-.1596034,-.1611067],[.3009931,.2666723,.3005355,.0321144,.1378116,-.3044949,-.357097,.1541325,-.3291853,-.335693,-.1395415,-.5684416,-.1377901,-.2541557,.0039723,-.017978],[-.2742011,.1845387,.2376418,-.0475918,-.2287086,.1755015,-.2626616,-.0279239,-.2549822,-.2010249,.0889084,.1848735,.3048685,.0795347,-.0411627,-.2045967],[.1493811,.1081482,.2150772,.23994,.5296744,.2656989,-.1129499,-.4314711,.323974,.1725984,.2894421,-.0235047,.5057668,-.3852617,-.2585203,.1822045],[-.1665139,-.0408662,-.2195863,.3316373,.3015229,.2910719,.2515174,-.3569942,.0829136,-.0059788,-.2031627,.5229901,-.0481398,-.4826201,-.0530315,-.207791],[-.050016,.4708833,.0587255,-.3513863,.2595862,.3207164,.2531612,.2417004,.3645086,-.2904846,.2721233,.3872361,-.0429467,.2042427,.3053978,-.1352696],[.3011462,.2445567,.0575067,-.2390858,-.2461607,.240961,-.2613808,.0145047,-.2063883,-.2254026,-.2821058,-.036595,.1046646,-.1269647,.3765799,-.0300128],[-.197597,-.4558145,.2459701,.4291114,.1384354,.2242163,.0975623,.3264458,.2824967,-.2071351,.4312464,-.0239556,.4003879,-.2966589,.2422144,.4053257],[.2131355,.1216561,.1190898,-.1797216,.1284216,-.4833042,.0268078,-.0775503,-.1915369,.3898106,.0198437,.3816562,-.2181694,-.4196997,-.3225745,-.2752537],[-.1660252,-.0028379,.0571206,.1916722,.4015485,-.1641114,-.0136853,-.2382672,-.2138547,-.1705707,-.431644,.1553366,.2648893,.142705,-.0501052,-.1241974],[-.0671722,.0457062,.5194566,.1355009,.0258754,-.0915293,-.3775746,-.2192438,.2779336,.2101633,-.0982676,-.2090207,.219986,.4188558,.0260396,-.0734661],[-.4725496,-.3322529,.0677018,.1065549,-.1337258,.3201381,.3307169,.1668687,-.4213204,.4631973,-.3582006,-.3927426,-.0456948,.2710115,-.1492924,-.1434935],[.1568814,.0042075,-.0649425,-.0728652,-.1327816,.0700185,-.1147559,.1447774,-.0647465,-.1109004,.189812,-.3736163,.3144928,-.0132998,.2184446,.5323106],[-.0663945,-.0159453,-.0024279,-.0421486,-.2777606,.2973321,-.041088,.0921332,-.0743299,.4040547,.029109,.2938996,.0939288,.2856125,-.4424568,-.3971282],[.3240102,.1055046,-.2195131,.4221815,-.3825191,.0985866,.028374,-.008068,-.0526693,-.3230818,.2146096,.1309311,-.0625961,.3029071,-.0121536,-.0987093],[-.1564032,-.334286,.1687805,.0589546,-.375986,.025594,.3697309,.4378989,.3247118,-.277742,-.0380372,.3572971,.3622919,-.4215004,-.1606907,-.3214808],[.2729919,.405071,-.0359444,-.294916,.5447737,-.0398086,.0243765,.2113738,-.3216585,.1102572,-.0657394,.3025143,.3276794,-.3009361,-.6334779,.0568101],[-.1342547,-.3784678,-.268737,-.0058911,.0337632,.3787968,.2716245,.4147537,-.1384606,.1414719,-.5341732,-.3685335,-.1308686,-.2692252,-.0031426,-.319194],[.2127149,-.3356674,.3318387,-.1727013,.0139183,.0206767,.309627,-.0740003,.0828028,.3338132,-.1524595,.3771494,-.4329162,.1475405,-.2264637,-.4877347],[-.3584111,.2944488,.1009955,-.4275393,.2655542,.2490038,-.281847,-.352392,.0267426,-.1295266,.3383555,-.1256984,.1606715,.3380038,.020628,.3228739]],"0/down0":[[.4005736,.1793748,.1196753,-.0728555,-.0440365,.1498712,-.2948261,-.117099,-.0343604,.3162589,.1327971,.1925897,-.2986838,-.2627028,.1811593,-.0970003,-.1011277,-.1341665,-.203946,.1259384,.1028397,-.1470377,.1291152,.1492919,.166547,.0285739,-.0448445,.1415294,.1279646,-.0285225,.0741241,.1776166],[.2746465,-.0991689,-.1648081,.0971844,-.2485239,-.2642868,-.0316456,.3089702,-.2758318,.1124538,.1476816,.226843,.1527162,-.1129281,-.0050061,-.2577878,-.0762879,.0323787,-.0345041,-.2011071,.0818029,-.0788268,-.2556643,.2597742,.2631639,-.131978,-.0771009,.2832122,.2836851,-.0269357,-.1096033,.2966247],[-.3354016,.2149432,.001121,.1405146,.2947116,.0878677,-.1655355,.0974059,.1496508,.2738316,.1093105,-.0345259,-.0234095,-.2865977,-.1360844,-.1997297,-.2441396,.0513595,-.1036546,.0543605,-.2177082,-.1279729,-.1044956,-.1438191,.1520068,-.098526,-.1210449,-.1613937,.21401,-.0217487,-.0192211,.3066266],[.0535048,-.175036,.365224,.1875885,-.1991476,.2131426,-.044326,.1516944,-.1114612,-.3032439,.3250116,-.0594443,-.2361831,.1922374,-.0979091,.2399729,.208577,-.1474973,.1624703,-.2752082,-.2708072,-.2099065,-.0949089,-.0756702,.0299836,-.0681525,-.0903822,.1843416,-.0119259,-.2759594,.1064438,-.0233354],[-.0153267,-.0287584,-.4073409,-.1450605,.2631878,.1983354,.1234133,-.2323771,-.0966929,-.0571078,-.1683181,.1012793,-.2291831,.034823,.1511904,-.2719414,-.0861963,-.4277639,-.1132576,.2278681,.0983816,-.2140449,.1716596,.317423,-.0178708,-.0773979,.0535492,-.0373191,.0182756,-.2932702,.2749002,.0047335],[-.0988866,.1899571,.2109446,-.1445885,.087096,.1320339,-.0551456,-.1101986,.018218,.1281076,.2711452,-.2056214,.1701423,-.1160317,-.0740098,-.2947106,-.1216187,-.0165103,.3437493,-.2846672,-.0224392,-.3611716,.1076628,.385826,.1979827,.0678859,-.1901297,.1960646,-.0333053,.1129482,.2468368,-.1319939],[.0075584,.3021467,-.0329466,.2633864,-.2239983,-.0883416,.2568866,.1147361,-.1446853,.283233,.153578,.2483153,.2845587,.0153536,.0165844,.133762,.3322127,-.1649865,-.3481379,-.0379156,.2580238,-.1173193,-.0052734,.1622238,.0707182,.1408958,-.0727709,.1989128,.1995548,.0825931,-.1042068,-.0452591],[-.3834176,.0340516,.1175397,.1270363,.1736074,-.2051732,.1626554,-.0109711,-.2315126,.0980188,.2180709,-.0298902,-.1064593,.2456924,-.2394414,-.214677,.0493146,-.1922207,-.1754653,.3156525,.2034459,.1226526,-.1137678,-.3114017,-.0544406,.1622462,.2261758,-.3833468,.184618,-.1962515,.1299068,-.025186],[-.0659577,.0423287,.282109,-.1752855,-.3348852,-.2450369,.0201827,.068632,.0573233,-.1144082,-.057797,-.072933,-.1252426,.1094287,-.2215373,.3278907,.1117435,.0617459,-.2034123,.1902675,.2450202,.042509,-.2570956,.3185871,.1547274,.3334165,.0881513,-.0802667,-.099206,.073556,.0999473,.2782162],[.2069881,.2562329,-.0085062,-.2710663,.1203472,.126183,-.0456056,-.063117,-.1431788,-.3478233,-.2018617,.3459705,.2885404,.3046505,-.0919521,.0353514,-.2080131,-.1035397,.1115034,-.0515561,-.2566252,.1317147,.3055352,.2723402,-.1196959,-.1686271,.0831063,-.2924416,.0161535,.0859519,.2970346,.0299783],[.1272677,.3109942,.2018161,-.0172402,.2004252,-.1115957,.1067335,-.113331,.0598588,.0248195,.3461955,-.1811274,-.2555083,.0048837,-.0403013,-.2285876,-.0272173,.2403077,.0152174,-.2427588,-.1835202,-.0681572,.0672256,-.248524,.2897702,-.1364629,-.1453428,-.0210125,-.2595287,-.0479727,.0245347,-.0625827],[-.0221084,-.133018,-.029287,.0555045,-.1077679,.1239221,.0358918,-.2502932,.1435408,.0747278,.4342918,.02384,-.1713909,.2615253,.0959084,-.2173379,-.0560857,-.2298468,-.1295715,-.1819046,-.1654217,.2289827,-.2051887,.3745837,.1590119,.1807832,.0191435,-.1600519,.1735867,.262601,-.2287956,-.1490067],[.1530989,.1032943,-.2006667,.2125092,.1697516,.1141541,.1398064,-.0972557,.0667393,.0159524,.0315232,-.2090902,-.2520537,.136972,-.0170067,-.0177667,.0258581,-.123965,-.010129,.0055358,.4250723,-.0281667,-.0139283,.0361929,.1022223,-.1543721,.2734799,-.013061,-.0580915,.1985959,.1026933,.1016146],[-.0632126,-.0539735,.0916539,.2436961,.1665521,-.1284119,.2574491,.1922624,-.2811297,.1341391,-.0904152,-.1661751,.1619925,.2720617,.2659344,-.2854586,.36153,-.1614264,-.01213,-.2809645,.0968923,.0289067,.1337298,.0642551,-.3480679,.0521463,-.1405635,.147929,.3198388,.0612055,-.374602,.2117836],[-.174584,.0442711,-.1845874,-.1586573,-.423702,.2748835,.268481,-.0390529,-.2332698,.0941677,-.0327922,.2640809,-.2635703,.1104829,-.0814546,-.2633482,.0419181,-.3100879,.0162223,.1775913,-.0882643,-.1331143,.0998831,-.0053225,.2323547,.1031847,.1428122,-.1733964,.1147743,.2820208,-.1347295,.0024041],[.0707046,-.18952,-.0059615,-.1363797,-.1718903,-.1590804,-.1795933,.2706189,-.3729258,-.2980977,.211481,-.0438714,.1738778,-.1776464,-.0877705,-.148803,-.0864326,.0423877,.1441145,-.0405702,.0050921,.1984322,-.0384032,-.1364248,-.1677762,-.2441096,-.1240996,.1315208,-.0440954,.0696815,-.1674213,.1098364]],"1/Q":[[.2385868,-.346027,-.3155711,-.1419386,.3084947,.1373444,.3898615,-.4228196,.2309028,.2722726,.0071777,.1228823,.1584801,-.2779331,.2233752,.0118696],[.2783968,-.2042167,-.0333741,.0334201,.1320465,-.1937511,.4659956,-.0246255,-.108376,.0496639,-.2668577,-.4003896,.0850664,-.0554828,-.0199941,.1209365],[.3405921,.538503,-.3107788,.2983756,-.0222698,.2814712,.0804983,-.6218222,.246139,.2478667,.3120214,.3876522,.0179435,-.2401243,-.2297723,-.0185861],[.0946913,.2344026,.1505595,.1783788,.3022728,-.0019023,-.0330049,.3084993,-.1102694,.5138183,.117497,-.152859,-.117162,.4085312,.1175092,.0968508],[.2390557,-.2094823,.150278,-.2043535,.475289,.194241,-.1221623,.0545854,-.4694746,-.3398517,.2045097,-.1325342,-.0077518,-.0388839,-.0336349,-.2631013],[.3153351,-.3009371,-.2683076,.4784868,-.1672839,-.4725212,.3393494,-.2572271,-.1534196,.3420284,-.3269182,-.3791116,-.0889639,.0899417,-.175581,.0944265],[.1860545,-.1690027,.1547919,.0242474,.0049553,-.1621927,.1533241,-.2959632,-.387604,.362273,.5502044,.2502253,-.0737957,.4374852,-.4702321,.0866925],[-.1411189,.3339084,-.2550243,-.2702316,-.0024399,-.372108,-.5194219,-.2299213,-.4554735,.021318,.1072191,-.1068037,-.2941312,-.1887751,.1182501,.1422196],[-.3178734,.3475908,-.4380968,.0642345,.419338,-.232299,.0943718,-.5119658,.1120785,.2695865,.2345695,-.0808687,-.1260476,.3649834,.1863993,.0247568],[.1389346,-.2809523,.1875946,-.2542255,.3300332,.2886006,.1193316,.3682311,-.4125422,-.204344,-.1818498,.0671502,.571866,.1430495,.0031153,.4574732],[.2881388,-.4775903,-.0369376,-.1855748,-.171122,.3911513,.0168578,.2610875,-.2947665,-.2319752,.3956702,.2140726,-.1882062,-.0207445,.4965121,.2989745],[.0787857,-.3021044,-.1578901,.1405276,.4168131,.3396811,.0296186,.4073382,.0896259,-.2686975,.4335242,-.3035662,-.0246988,-.3505945,.4238438,.0358468],[-.1961135,.2176742,.1060696,-.0023464,-.5779913,.0173219,.2554764,.0179066,.191902,-.1473182,.4932628,-.0444667,-.4099557,.0469883,.2900171,.0255907],[.5185376,-.2858451,-.6149405,.1649132,.1097826,.0090333,.2355033,.0831744,.0980334,.1604327,-.1968524,-.0753174,.1250884,.4359699,-.1935161,.2291959],[-.2529849,-.1936522,.4003236,-.2371889,.3112031,-.1485816,.0377802,.4562774,-.3879243,-.0524834,.5199011,-.0434106,-.0917892,-.3489396,.2311608,.2269588],[.2126539,.2485825,.4318119,-.4120549,-.0642001,.2041285,-.0708609,.0511025,-.4071263,.0496039,-.1529407,.2905793,-.0067961,.1153422,-.2621391,-.0628921]],"1/K":[[-.2157288,-.0752878,.0675184,-.1852664,-.1526985,.0715873,-.1285953,-.1164851,.1467443,.0660295,-.2646794,.1865703,-.3096171,.3470769,.4206377,-.2353763],[.2450572,-.0211544,.5458275,-.4067762,.4403357,.2323688,.1360764,.4598265,-.304639,-.2252818,.147712,-.3245548,-.2621487,-.1296848,.4476102,-.3710144],[-.2119828,.1208444,-.2220945,.1532993,-.4760034,-.446266,-.2390335,.1068963,-.2677424,-.0163676,-.2955885,-.0148961,-.2531911,.1445949,-.1382156,-.3783393],[-.318526,-.3846327,.2718145,.3570397,.5453339,.1067863,.2446236,.3554679,.200284,.0521364,.014139,-.0314416,.0356218,.1995938,-.4025185,-.4754204],[.0439946,-.1449828,-.2218735,-.2352474,.1612068,.3758209,.2469123,.1520873,-.5194222,-.2749292,-.1965274,.2734914,-.1292851,-.2837929,.0928444,.3797569],[.0552154,.0132078,-.0886978,-.0968809,-.0294169,-.2794679,.1160747,.1364992,-.2024693,.0425756,.5132239,.050606,.3721318,-.1557738,.33038,-.1736568],[.2712139,-.0500928,.4019194,-.1011854,-.0727993,-.0480187,.1063941,.5132564,-.1395711,.4863685,-.212385,.1044256,-.2576066,-.377049,-.1629342,-.1892003],[.0217015,-.183947,-.2381636,-.1729202,-.0036558,-.0664186,.0869548,.1511909,-.3233255,.2999491,.4061667,-.449397,.0238339,.2036558,-.1529329,.1616299],[.3153297,-.3474086,.1019496,.0915131,.3233979,-.4030734,.3496536,-.1130713,-.0499005,.2608569,-.2412303,.25697,-.3004263,.106529,.4174956,-.0285284],[.3194505,.0532173,.5203177,.3163536,-.1030026,-.3603778,.338979,-.283318,-.0863235,.5262723,.2740874,-.1102968,.1154392,.0448726,.1313732,-.4119606],[.1230291,.3167183,.2487552,-.0596342,-.0190182,-.5288133,.183979,-.0461568,-.0412164,-.6245296,-.4173149,.0650441,-.1082396,.1241764,-.3555922,-.3055412],[-.1727506,.095668,-.0999001,.2283558,-.3616107,-.49249,-.2286638,-.3392598,.1760371,-.0266005,-.3045788,-.283108,.1077026,-.2909018,.0015106,.2611543],[-.5114906,.433225,-.2611305,.2027779,.5935734,-.0995071,-.5210562,.3778152,.2865043,.0407839,-.20668,.2869828,-.4804335,.4087038,.4402521,.371792],[-.4091323,.120421,-.1488644,-.0849162,.5160291,.3971537,.2389017,-.4356688,-.0426564,-.1846085,.2911135,.1383746,-.0672679,.0217194,-.0331386,-.2408453],[-.3043444,.3148164,-.1008428,-.4992158,-.0564361,.0921152,.0048614,.2298286,-.0264502,-.2613608,-.1011342,-.1750428,-.482355,-.2201924,.3094486,.1226454],[-.0763381,.4608591,.2541735,-.2513752,.0798021,.2525668,.0332201,.4060016,-.0495048,-.347269,-.2011731,.5647607,.154415,.1572546,.2297186,.1982066]],"1/V":[[-.0705694,.155216,.0699487,-.2141501,.3317525,.4383196,.2972557,.1989157,-.1733176,-.423743,.2704657,.2723354,-.2064363,.2407153,.4478974,.1204038],[.0263453,.0681913,-.3003223,.2097606,-.0495729,-.4146485,-.1191027,-.0993956,.1929785,.3696815,.5275641,-.0607802,-.248162,-.3282723,.2570475,-.4039875],[.1671399,.1568146,-.0282728,.1922205,.2698624,.0487934,-.2026981,.109906,.0321341,.24561,-.2463491,.4611316,-.0212752,-.0874299,-.3133959,-.1879578],[-.0762327,.0231398,-.0591111,.2887867,-.4177309,-.0213274,-.0806927,.2795594,-.319159,.3194224,-.2615213,-.0952132,-.3532142,.3435236,.2557851,-.2514816],[.1287361,.0258401,-.1285909,-.0557975,-.2787309,-.2268303,-.1853672,-.2480919,.0872911,.1216851,-.2952539,.3968391,-.1458917,-.3372282,.3523669,-.2069662],[.0480127,.1310097,.1558798,-.3554969,-.1177828,.4047871,-.1625029,-.4234555,.0271828,-.1626389,-.3452399,.077534,.4946763,-.1779989,.1074924,-.2986299],[.0228127,.0413363,-.2457827,.1196421,.1621496,-.4271316,-.1933972,.4257352,.2427098,.4157455,-.0977765,.2291024,-.3499347,-.2257399,.5230011,.0440966],[.084243,.2281439,.1921469,-.2855327,.2238002,-.2484013,.4141387,-.0615924,.2465058,.0957234,.1687573,-.1660325,-.2308938,.0651611,-.4079908,-.3537755],[-.2569625,-.0807345,.2535792,-.131303,-.3117538,.0637958,.0544414,.2859347,.2488027,-.1035086,-.2814051,.3125878,-.2744378,-.0866951,.4318096,.217145],[.2885911,-.1119417,-.209351,.0957248,.3641231,.1724617,-.179964,.2507673,.1390568,-.0463648,-.380046,.0825426,.1430079,-.0023438,.1138954,-.4054671],[-.3027382,.1527314,.1179356,.0518279,.4271199,-.0889074,-.4310007,-.2514148,.3415609,-.369406,-.1666823,.1913552,-.2155851,.1157657,-.0387324,.0055715],[.1191847,-.2795922,-.328016,.0175572,-.1484783,.4123397,-.0923565,-.2985694,-.1838175,.4693401,.3781067,-.3476857,-.1840075,-.1340545,-.21698,.4650321],[-.089929,-.4170108,-.1108742,.0792172,-.2904042,.3949296,.2670652,-.1899659,-.104082,.2107967,-.3114201,.3171052,.3454565,-.421436,.4502707,-.172052],[.3047263,.0245911,.1277301,.3811151,.0926922,.040179,-.3534026,.1660767,.3766168,.3358234,-.4184401,.0352816,-.1411821,-.043613,-.0758908,-.329152],[-.4348572,.222615,-.1567679,-.1360578,-.3558507,-.3579307,.4769438,.1365763,.3549842,-.159915,-.2598213,-.1480678,-.4048876,-.2650065,.1370888,.1865169],[.2736016,-.0956102,-.1547091,-.2021434,.346883,.2141533,-.2323475,.2376931,.2736492,-.0147811,-.294232,.3696355,-.0376246,.2752786,-.1423707,.1798079]],"1/O":[[.1303873,.2348656,.2999706,-.465547,-.0186864,-.2100973,.2421375,.4018502,.1317787,-.1478935,-.1469662,.1096066,-.2284938,-.1933283,.4340843,.0547729],[-.2842051,.2268376,.3219163,.2381489,.0547848,-.0163179,.3533299,.1468246,-.1445195,-.1990105,-.0110507,-.0133605,.3096395,-.2797406,.4828257,-.2628851],[-.0227138,-.3126575,-.1636573,.0227796,-.2867106,.209386,-.2168906,-.403329,-.1449502,-.2536896,.1164806,.2843336,-.0366309,-.1840225,.373366,.1232131],[-.3101635,.3398537,-.0665922,.5013005,-.3330398,.2115612,.2151998,.0095155,-.1810709,.0910255,-.4172491,.4448507,-.0439752,-.2054643,.4291522,-.3884713],[.3912167,.4174414,-.1127616,-.1963486,-.1314811,-.2787638,-.0828271,-.342332,.4562185,.1429129,-.4107401,-.0795846,.2987933,.434874,-.1795821,-.1031729],[.2380124,.1366169,.2951297,.178589,-.2298003,-.1396873,-.083699,-.330243,.0103184,-.2034686,.0367852,.1526024,.2482918,-.0513539,-.2338109,-.1124365],[.189331,.1025767,-.140493,-.057164,.1076977,.0630727,-.3086492,.114885,-.3908233,-.1173917,.2810219,.1446415,-.432065,.2436968,-.2991567,.0904406],[-.1806984,.4119636,-.2984964,.1043523,.1956828,-.0326748,.2809196,-.3283496,-.0308298,.2316193,-.1860988,-.0620984,.2904125,-.2481723,-.277811,.0769699],[.2282914,-.4858419,.2913252,-.0784651,.0056089,.3336779,-.3492702,.0055901,-.0763492,.5737562,-.0361279,.2471737,.2336802,.0747079,-.2638805,-.1096288],[.2081847,.348841,.3341834,-.1600467,.1426171,-.1907936,.4716021,.2517693,.2188181,.3453664,.1492364,-.2697715,.2413703,-.2943655,-.3859996,-.1207334],[.0182663,-.4445718,.4171815,.4520505,-.1149984,.2427606,-.465582,-.2774858,.1090553,-.3144871,.0349049,-.3019296,.3488821,.6639775,.4100649,.130046],[.1630708,-.1900454,-.3253102,-.1249414,-.0868348,-.4364988,.1636929,.0096702,.0347282,.12533,.2207596,-.3407535,.1375554,.3084524,.3904136,-.3372513],[.1916037,.1917683,.1562833,-.0768426,.3721718,.0064919,.4613014,-.2486467,-.1535198,-.1819732,.2403494,-.2399181,-.0874005,.2379231,-.0965521,-.2811494],[-.3440432,.069984,-.2988715,.2608844,-.2187353,-.0239564,.2389348,.0136089,-.2323958,.0838662,-.3011039,.2063619,.3929688,-.0495302,.0359347,-.1724764],[-.2750672,-.2536877,.2100324,-.2775425,.2655436,.0400457,-.0138165,.2919807,.3549657,-.4761758,.0216876,.40757,.1015794,.3422577,-.0523843,.2208483],[.4807116,-.2240014,.3764912,-.0633973,.187958,.2635151,-.3044264,.3265619,.1570351,-.0349584,-.3173056,-.1471434,.1057688,-.1245319,-.2064785,-.115626]],"1/gate0":[[.0168555,.3050334,-.2632429,-.0612299,-.3292961,-.1052823,-.4558333,.028768,-.4800869,.3759698,.3888068,.4424762,-.1804159,.2152483,.0301912,-.1136924],[.0974197,.093582,-.1812608,.2982922,.0219281,-.2942992,-.3307257,.2877479,-.34441,-.3984425,-.2334317,.3640443,.0872113,.0420428,.3677219,.2725757],[.3561667,-.2452374,-.088044,.479835,-.1825054,.350547,.2900591,-.1479278,-.0176173,-.097935,-.1075439,-.0523637,.1238176,-.4409315,.5820584,.0275689],[.0912057,-.3469402,.1986641,-.4843366,-.1040249,.0132852,.2734606,.4487029,.0600699,-.0426908,-.1864243,.4507963,.07993,-.1972223,-.2059749,-.2996609],[-.0652237,.502009,-.1721666,-.4705832,.3852712,-.1059636,.2437003,.1855327,-.0370356,.6171618,-.0261145,.131749,-.3107983,.1489418,-.1365916,-.2929638],[-.3546884,.0351353,-.0697691,-.110258,.2309804,.204934,-.3759064,-.1549617,.1711577,.5194228,.0983221,.2610682,-.1840312,-.4306513,-.107828,.0815264],[-.4120641,.1336897,.1762063,.0946739,.2913143,.5356245,-.104697,-.0704825,.1370541,.1778757,.3293568,.0960843,-.4619855,-.3366493,.1030134,-.0982824],[-.0468971,-.1218063,-.0337396,.2752228,.4597655,.1823117,.481777,.3599982,-.0982938,.2762979,-.2738665,.3477586,-.0524078,.4416105,.0501549,-.1767869],[-.3389159,.267409,-.0471422,.4301219,.1149258,-.1894583,.2091394,.2299939,-.2705267,-.5088654,.0401495,-.0464142,-.4724037,-.266336,.0234639,-.0516201],[-.0082104,.1580788,.4318464,.0346208,.0591438,.1214491,-.3866955,.3895109,-.2366676,.233055,-.1141741,-.1645109,-.2603877,-.1527153,-.4586472,.3568167],[-.0222914,-.0812445,.0489585,.3634019,-.52638,-.1560516,-.018975,.2770679,.0269979,.351519,.0327412,-.2242421,.3560608,-.2181214,.0929822,.3126016],[-.4823694,-.2540474,.3734089,.2625093,-.0369183,-.1949173,.1596187,.2700536,.483974,.0788592,.1835461,-.2837372,.0782304,-.218458,.2429143,-.4340078],[.1577134,.1059172,.3808267,-.3267971,.551369,-.2227301,-.5393379,.3930474,-.2173961,.0885469,-.1677513,.373268,-.4839088,.2840901,.312542,.3325231],[-.3656206,-.0281851,.0897661,-.3190687,.2958499,.0812205,.3593476,.2440075,-.0147121,.3682087,-.2913754,.3255581,-.0983836,.1667506,-.1694879,.2693845],[.3759939,-.2135157,.2014256,-5371e-7,.1344575,.2258235,.2647511,.3687448,-.1462808,.4321944,-.2580543,.4572139,.0532636,.0538375,.3828446,-.0737462],[-.3303899,.1877307,.0591396,-.2956065,-.2435861,.1957563,.4630015,-.250955,-.2328099,.3318043,-.468758,-.2124574,.3517845,.1412909,.3966206,-.1280249],[-.0245909,-.1816238,.3004414,.2007349,.531588,-.0561004,.3957476,-.0163996,.1890161,.4285606,-.0929624,.0108829,.5390369,-.3051948,-.059787,.2588129],[.1194801,.0740282,.22132,-.287715,-.0598496,.2894751,-.1544796,-.0061801,.1142233,.2321596,.2944586,.0446588,-.0516748,-.4770441,-.4194348,-.2649351],[-.0523372,-.0939074,.0904548,-.4561109,.0130426,.3989707,-.2586348,.2964817,.3993028,-.022751,-.2923166,.30441,-.4906653,.050675,-.0696826,.6522119],[-.4743634,.4308461,.4738362,.1198524,-.3829772,.0579078,.1177953,.3065889,-.4456997,.3563443,.0511259,-.2795901,-.1256787,-.037402,.2949748,.2708429],[.1284011,-.4973199,.4359347,-.0630201,-.3657955,-.0477545,.3672679,-.2520629,.4583227,.3003985,.1376225,-.4024775,-.3619484,-.270558,.3390323,-.3371404],[.4965491,-.322391,-.0638847,.0844801,-.2517458,.2509422,.4551134,-.3172072,-.4483486,.4689863,.0423706,.3724901,-.1242627,.218805,.431982,-.0337234],[-.0081196,.1202085,143e-7,-.1963269,-.2853505,-.3315008,.3097833,-.1647492,.2010554,.1215508,.185177,-.0328957,-.2224083,.5642051,-.3109616,-.2224893],[-.2598936,-.1013419,.2793734,-.1363483,-.1202386,-.04585,.2599307,.1233657,.0937191,-.1070709,.2206757,.4139816,-.0461958,.0910931,-.0302759,.5594646],[.1400174,.4215124,.3059837,-.44517,.2206967,-.070152,-.0363871,-.0842869,.147785,.009085,.0904093,.1416203,.1265312,.1962698,-.0843325,.2275343],[-.028917,-.0962975,.2840394,.4978713,-.3024097,-.3355392,.2066198,.3579769,-.3256048,.3247922,-.3760143,-.0673243,-.0404793,.0867189,-.0194987,-.1897014],[.3828856,-.1543233,-.1303651,.2707495,-.1949798,.0350543,.4220715,.2449137,-.2501179,.2302533,-.0019302,.2768446,-.4918633,.1647823,-.0073897,.5269399],[.4599223,-.0686709,.0963168,-.0159962,-.1455115,-.3975735,-.2492801,-.1267698,-.003935,-.0758087,-.1692104,.2608223,.3159892,-.3409322,-.1678993,-.2418408],[.1187319,.0857076,.1746237,.2872315,.1624123,-.0241188,-.083587,.4740589,.325997,-.1222619,-.0356212,.258848,.4965369,.2766149,-.2352266,.2605109],[-.0921687,-.0502924,.1750803,.4194969,.3171578,-.2635011,.2917921,-.1297511,-.2615289,.1876004,-.1577644,.4532157,.0868743,.2250617,-.22926,-.0513037],[.2663204,.2796575,.1473044,-.3715773,.2227648,.1317534,.1046044,-.2786291,-.0534387,-.0117365,.2117429,.5023324,-.3243163,.1382748,-.1403017,.2864543],[.2839889,.1566755,.4736958,.2417658,-.1685343,-.0074772,.0021009,-.1552128,.1372384,-.354599,-.0698822,.2242632,.2914406,.2508955,-.0315242,.3928899]],"1/up0":[[.1485511,.1006389,-.0940865,.3138517,.3770858,-.4915451,.1832383,-.0923082,.3667203,.2800635,.0704368,-.3366262,.0483121,.3378294,-.0551067,-.1906541],[.0769022,-.4217281,.2952793,.0475153,-.1627701,-.1905055,.4328506,-.536675,-.2404492,.1282973,-.1260682,.1300855,-.0044427,-.2425897,-.3313411,.5153735],[.3440501,-.1214189,.3720972,-.0928995,-.2231413,-.3241325,.1023701,.1699186,-.067959,-.1052866,-.3353177,-.2559243,.4022947,.0818247,-.2779901,-.2913067],[.2755746,-.1213132,-.0830428,.309271,.2730967,.2045106,-.3142488,-.2811155,-.3092811,-.2677648,-.1873413,.0746627,-.415796,-.1915701,.0407349,.4672693],[.275111,.3355917,.1106972,.493896,-.2081181,.0593466,-.4912473,.1294124,-.4507537,-.2408593,.3514151,.1915446,-.2150639,-.04266,-.1122594,-.4709701],[-.4805058,-.4244932,-.1943827,-.1403587,-.1222852,-.3584974,-.0476355,.1939408,-.1114826,.2765367,-.0251606,.287892,.0214084,.0998073,.0213959,.3236608],[-.0494287,.1529508,-.360639,.1114193,-.2726747,-.3818101,.4780012,.3971631,-.3630582,.3588676,-.0188319,-.168212,.2880463,.2420639,-.31707,.3749187],[-.1844019,.173692,.1731094,.1565304,-.1578967,-.128069,-.0580472,.3125774,-.3472032,.2035978,-.3315197,.4638465,.1919009,.1955565,-.3398534,.2760163],[-.2293428,-.0819191,.2065206,.2083683,-.2401359,-.1633203,-.275402,-.4708777,-.2286108,-.0319084,.1553957,-.0775922,-.1172501,-.4132759,.0101382,.4943293],[.1837463,.003725,.1074665,.0040354,.1587669,.2241664,.1874319,.3101053,-.3162317,.2779737,-.2100972,.0997422,-.0512728,-.087263,-.4300083,-.0139295],[-.3119474,.1705252,.2346111,-.2853756,.1558663,.3223425,.0728515,-.3784414,-.1969644,.3549215,-.2539709,-.2021182,.4129127,-.1600098,-.2367657,.2548429],[.1712686,-.3326605,-.0114079,.2369794,.2881885,.1913593,-.0595617,-.0062486,-.1426769,.3260264,-.3033443,.0993367,-.1638927,-.2664516,-.4065633,-.3948942],[.3594393,.0937509,.2019674,-.3473186,.0713683,-.2125208,.0237646,.2160072,.2188717,-.1474612,.0226393,-.33623,.5734778,.0284568,-.2658509,-.4117042],[-.1204988,-.2020187,-.0845902,-.4455232,.3210994,.1947357,.2363045,.0101239,.3027602,-.2732322,-.3437473,.3450619,.2256015,.4176978,.5148498,-.1697197],[.4835625,.4336112,-.3607076,-.257417,-.4183111,-.2058648,-.1424994,.1028379,-.1399602,.1127535,.2898764,.226624,-.224236,.0558458,-.2681993,-.0773953],[-.382695,.0016072,.0272525,-.002775,.1388277,-.00134,.0094588,.4032465,-.2288591,-.2052092,.1351179,-.0390262,-.4285849,-.3876042,-.3563834,-.3508948],[.3554748,.267311,.0609574,-.3084756,-.5024297,-.2275495,-.3045706,.1329319,.020476,.1615757,.1108559,.2637445,.027705,-.0634101,.0102076,-.1371097],[-5933e-7,.2021293,.4010491,.0699251,.1398473,-.1523221,.032603,.3830916,-.0043155,-.1751252,-.0117358,-.1549055,.2986757,.1559364,.0789205,-.3139812],[-.4165448,-.3161077,.2924591,-.3476895,.353565,.0933581,-.2024724,.134888,-.4067047,-.0545922,.3077161,-.1895671,.3895245,-.4220733,-.1069186,-.0697052],[.2681545,.1367937,-.2196006,-.4144461,-.2872162,.3613294,-.3901352,-.1192097,-.0601826,.3357658,.2337474,-.33531,-.1707542,.1968499,-.3579354,.636921],[-.4067129,.2497148,.1594783,.039805,-.1221052,.5171262,.2391324,.4131144,.2413378,-.3284079,-.0529216,-.1528708,.0844145,.3768033,.4856787,-.3516389],[-.0068813,-.0537623,-.4521577,-.2036407,-.3500785,-.3309319,-.0142553,.0567743,-.4111433,.2615376,.3852665,-.1043503,.2021761,.1083837,.0148571,.114951],[.320345,.3989571,.1612724,.0174238,.1898774,.1257921,.204761,-.0778928,.3014085,-.2987951,.2924674,.0747407,.1942231,.4797788,-.3125277,-.4654058],[.059172,-.3684379,.3392527,-.0213894,.3800853,-.2291811,-.4426784,.4060072,-.1074444,.1800963,.3054253,-.488792,-.1735758,-.0323257,-.0170255,.2075552],[-.0327116,-.2968896,.0180818,.1059098,.0347764,.3717639,-.2183065,-.1007351,.2960705,.0620909,.1778669,-.3710095,-.0985894,.4588375,-.1341603,.3455005],[.1097722,.2483433,.2248063,.1830115,.0695246,-.1784521,.2378906,-.2791254,-.2063536,.3470386,.2172406,.38453,.2451338,-.3310173,.1332835,-.145523],[-.1134416,-.376113,.1076013,.3732638,.2605647,.487594,.195381,.1040128,-.1901833,.2140431,-.2920091,-.1146918,.2969824,-.0684574,-.059742,.4226086],[.3792437,.1332688,.0133061,.009985,-.0689209,-.4535752,-.3628166,.2151311,.0272557,.3567544,-.3694586,.4319914,.33841,-.2553224,-.3680371,-.240521],[-.2010576,.0439015,.3486536,.0814682,.074167,.3251581,.4265651,.2531596,-.4707451,.203657,-.1172762,-.2339107,.1722758,-.1097617,.308808,.2904698],[-.1391979,-.2378236,.3601103,-.0668206,-.007219,-.313052,.284036,.3269119,.153742,.2478438,.1674552,-.1306031,-.2646703,-.1706149,-.565818,.2913306],[-.013021,.5250329,.1480409,.1076944,.3608077,-.1718269,-.0431089,-.2813573,.0837328,.3952381,-.3710583,.0066501,-.2898189,-.1570656,.3018498,-.2211071],[-.0065592,.4190471,-.526781,.193478,.5310612,-.2574343,-.5409019,-.2842362,-.2885363,-.1907834,-.0958265,.1955998,-.1428788,-.2138119,-.183692,.4169538]],"1/down0":[[.4213153,-.1694789,.079702,-.151832,-.1508806,.3203231,.2693035,.2946013,-.0404422,-.1646002,.0716661,-.2570981,.2092659,.1602227,.0503478,.2530932,-.2336238,-.0824027,-.0954696,.0026811,-.4488275,-.2099169,.0128273,-.1657571,-.166261,.2631786,.369811,-.0556437,-.1558913,-.1666771,-.2204735,.039961],[-.2238787,-.2949439,.1733197,.2091786,-.1786563,.0949562,.2727645,-.2250326,-.0766508,.1449487,-.1973753,-.2312649,.0652693,-.0864543,.1200819,-.32883,.0777575,-.2675662,.0414667,.2684102,.0558125,-.3589867,-.0039268,.1538833,.0223067,.1456233,-.0097725,-.3152255,-.2564871,.2263426,.0408839,-.3025329],[-.0624824,.0327319,-.0218923,.0095809,.0285751,-.1065583,.375318,-.2358334,-.0903067,-.194056,.3614918,.2881977,.0487037,.0878288,-.2508693,-.2749673,-.4056037,.2552198,-.4246449,.2398896,-.0655919,.0274974,-.0474285,.1802554,-.1216428,-.0690642,-.0767913,-.1053213,.2560709,-.1939187,.0386719,.0627349],[.312346,-.1992078,-.263844,-.2121815,.1525183,.1473857,-.167679,-.1573856,-.2807831,-.0313876,-.0101104,-.0835834,.1258223,-.0035223,-.0374228,-.2222927,.4983516,-.0198844,.0188717,.0819078,.2382537,.0587651,-.195577,-.0155469,-.315604,-.3692623,.1508381,-.0704462,.0018923,-.0465246,.2382536,.3161947],[.1289009,.0404403,.1649201,.2394088,.117339,.0691792,-.0610549,.0508844,.0670434,.2827991,-.0312387,-.232832,-.0011467,.116485,.3430897,-.2174409,-.1333118,.0703503,.216139,.4060986,.3135405,.2207394,.2996514,.4324245,-.1402148,-.2279412,-.1260598,.1032027,.3256612,.0999807,.2001909,-.0720862],[-.1968781,-.0841705,.4539778,-.2265965,-.3797652,-.0120956,-.0804115,-.0099534,-.0964189,-.182713,-.0653563,.0479851,.0164665,.135905,.3247969,-.3581368,.0828945,-.3449395,.3112239,.11668,-.5029282,-.0244118,-.1464711,-.0117548,.1674889,-.2665714,-.4265811,-.3689323,.2207379,-.1516475,-.0028868,.129593],[.2018982,-.1579902,.2562799,.4522753,.3540127,-.0461241,-.2936239,.0645571,-.0552343,-.0439207,.3885391,.1661463,-.1456586,-.264954,-.2043912,.2995281,.2933457,.2055379,.1791427,.4668984,-.0043116,-.233216,-.1842559,.0738384,-.2097095,.2270553,-.1915454,.2526391,-.0461551,-.3161172,-.1579166,-.3065979],[-.1778989,-.396016,.0646721,.0315661,.2476583,.2764739,-.2164246,-.2384403,.027841,-.3250257,.2431461,.0480283,-.2803466,-.0912882,-.0635339,.1340747,.2528287,-.378156,-.1600343,.115368,-.3076587,.1494602,.3691272,.1873613,.1778853,.2086876,.1142576,.2208384,-.2371236,-.4646685,-.2773172,-.044111],[-.3452419,.111149,-.2178475,-.1255057,-.2211139,.1055208,-.1418537,-.1638436,.3078081,-.3362095,.1765789,.3052351,-.341143,-.0327245,-.1555921,.0421819,.1720738,.0971936,-.2678778,.0711592,.1172987,.1527687,-.2204888,.0134114,.0539051,.161679,-.0510989,.3414951,-.3110352,.2544188,.0031659,.1749721],[-.0889834,-.1601865,.2446731,.1692679,-.1717932,.024188,.1734811,.2455925,-.1582457,-.0370584,.2814146,-.0366023,-.2583517,-.3732768,.1535777,.2299988,.3720413,-.2468288,.027564,.3112671,.3011229,.1558827,.2767821,-.0755645,.2013415,-.2518584,-.1026549,.2539479,.0742576,-.0595541,.0078812,-.211278],[-.2309113,.3829112,-.0985361,.0331974,.2220736,-.2274003,-.2381753,.1907484,.0927859,.3572496,.1750471,.1537587,.3074738,-.2290973,.0031402,-.1063006,.2884016,.0187281,-.1606595,-.0108729,-.1359176,.3355268,-.143158,.1316396,-.1872003,.0494976,.0244462,.1458409,-.1742848,.1251164,-.0451163,.0123168],[-.2344793,-.1445075,-.1809769,.2936996,-.1453258,-.0189899,.0819186,.1230204,-.1361849,.3580365,-.1917531,-.1416914,.4377918,-.1155264,-.0440245,.2046867,-.079409,-.0337981,-.3916421,-.0196665,-.3203636,-.0543839,.0493283,-.3500028,.1435073,.0076306,-.2229737,.1607552,.2847312,.1606559,-.2425629,.1747927],[-.0662197,.1630006,-.0159119,-.1075784,.0787972,.0020243,.2181559,-.1804236,.2668765,.0878441,-.0912405,-.0930728,-.2716627,-.108838,.2679206,.3127958,-.3288854,-.1432843,-.0468808,.0249365,-.297043,.0904749,.2101982,.3350085,-.1971269,-.18243,-.1465562,.1076977,-.0404865,-.0808757,-.203063,.2011121],[.1315203,-.1124445,.3681794,-.2343351,.1406132,.1080694,-.0484678,-.25929,.1663306,.1772713,.0367485,-.0178617,.3226368,.3406081,.2238348,-.394185,.1646467,.0402383,-.0074542,-.0797721,.1813183,.3075705,-.0722575,.0322899,-.2181713,.4189218,.1601399,-.1443624,.0115394,.2206007,-.069787,.2286045],[.2897207,-.2668136,.1097858,-.2732626,.0451426,-.352483,.0620416,-.1160685,-.1106057,.0656327,.1023197,.017244,.1903754,.030549,-.1875899,.1871234,-.177819,.042376,.1403751,.1540331,.2794895,.1400949,-.1973289,-.2869919,-.2987213,-.3111146,.3322985,.1455372,.3010924,-.0517082,-.1376738,.2017443],[.3556134,.028763,-.2426756,.0221614,-.0971892,-.3471854,-.1614749,.2548561,.2852663,.1622919,-.0814024,.2417288,.2473783,-.1405349,.0470522,.1663873,.1184939,-.3623737,.0864354,-.3066877,-.0711928,-.362626,-.2229375,.1009724,-.422343,-.0472964,-.3114501,-.2709339,.4777043,.2817637,.3190455,-.1947514]],"2/Q":[[-.3070162,-.2823403,.094422,.1721035,.1763986,.236495,-.0492377,-.0749616,.1640487,-.295181,-.16381,.3111383,.1424191,-.413346,.1570082,-.2195545],[-.1173663,-.2562186,.2345685,-.2233683,-.0923604,.2927302,-.0144924,-.1378274,-.1176354,.2452538,.0145913,-.6504497,-.211466,.273685,-.3465171,.4100596],[.2995729,.3580684,.2025539,.1424811,.2192801,-.4790813,.2322654,-.0467942,.3498776,.1791701,.4262852,.5039717,-.1688691,-.3883965,.3651334,.4288277],[-.2918318,-.1730269,-.1770923,.0139167,.2355253,-.3500989,-.4006954,.4608317,-.6446849,-.2828345,.1123878,.4447125,-.3791396,-.42136,.2720429,.3710343],[-.1875231,.3989827,.5629672,.2352307,.2528124,-.2927267,.1995013,.2598111,.3877242,-.5347828,.0661558,.3951854,-.0805558,-.1935084,.2833886,.6203427],[-.3469964,-.1407274,-.372455,.0736049,.4303356,-.1165123,-.2415655,-.1147909,-.1156406,-.3306076,-.0210052,-.1329728,.4858237,-.5827113,.2725403,.552761],[-.0311382,-.3900093,-.0328234,-.0248064,.6366822,.2981231,.112651,.1652756,.4590311,-.4633022,.3070608,.3653642,-.0925728,-.2772798,.0423086,-.2367048],[-.0704723,-.0120644,.0601455,-.5368878,-.2047349,.3891756,.0691916,.0480039,.0994103,.2455686,.2663271,.3763146,-.3116414,.1969549,.4832841,.1533038],[.1979474,.3819068,.0596601,-.0186362,.4750765,.1256994,.4691344,-.2596027,-.5404162,.3131907,.1345842,.5684628,-.2210466,.2962117,.2129295,-.0247997],[-.161513,-.2216794,.1592539,-.6180622,.0306037,-.2628676,-.2804203,-.2025621,-.1110678,.0294248,.1963177,-.0793024,.297609,-.0791598,.3412195,.3375511],[-.3151356,-.0208283,-.2980275,-.0186387,-.4600551,-.3381357,-.1180398,-.2741095,-.4064157,-.3343687,.245666,.206151,-.0883778,.2173867,-.0307285,-.2492924],[-.097287,.3049434,-.3975957,.003511,.3122909,.0912987,-.3343497,-.4410369,-.430767,-.2249515,-.2500882,.1869725,-.0440466,.0963446,-.3297386,-.0677118],[.1445303,.0048182,-.2965664,.1796028,-.2224347,.2237655,-.41688,.3632024,-.1117806,-.1591268,.3207524,-.270829,-.2182409,-.0375811,.2075941,-.1993707],[-.0029555,-.0138465,-.3680531,-.2874335,-.1657699,.3838978,-.3012966,.4542127,-.1059961,.447708,.2303121,-.1080894,.047639,-.0791705,.0744479,.2624971],[.4157343,-.1319178,.1095655,-.4962112,-.0148729,-.0052745,-.2570303,-.0572811,-.4148036,.0370838,-.6385916,.2190393,-.0312321,-.2284203,-.1623126,-.1223336],[-.0014003,-.3699076,-.1227474,.2152395,-.0131746,-.0847675,.4210886,.283618,.1877524,.3185107,.0259314,.0646279,.0212171,-.319527,-.3150076,-.1566156]],"2/K":[[.3813264,-.2635333,.1791164,.1220118,-.0841369,.3455873,.1618523,.5776031,-.0849022,.0504029,-.4785059,-.1659189,-.1188585,.3025465,-.2527575,.2842757],[-.3383401,.093415,.3241586,.3520398,.0227904,.1648799,-.0723559,-.2372584,-.2192715,.0731168,-.3101654,.0412817,.5072777,.0441388,-.0903611,-.1710887],[.380636,.2323101,-.4485916,-.1755282,.1652011,-.0868169,.4408084,-.3123069,-.5758493,.0585121,-.2155883,.2223066,.01249,-.0541233,-.4378518,.0588921],[-.436722,.4724354,-.568156,.1280983,.3861632,-.2174994,-.1296212,-.3667525,-.3393452,.2838437,.2747417,.4355179,-.1965125,-.3249749,-.2915918,.3970747],[-.2798222,-.4132205,-.3276604,.2462282,-.0582168,-.5643836,.2225975,-.0472604,.2862981,-.3679401,-.3445512,-.0797058,-.2095347,-.5349677,.5732304,.1021662],[-.2016178,.0735639,-.1918949,-.4138697,-.2165876,.2858328,-.223262,.3077087,-.0566416,.5541485,-.424057,-.1774646,.0097949,.2808608,-.2289038,-.2023272],[.0865928,-.0794324,.122948,-.3476392,.0662354,.3038254,.2408899,-.1312109,-.2634197,.431392,-.3382168,.2355919,-.1814979,-.4279716,.4530233,.336606],[-.4152452,.3502343,-.0749787,-.5319661,-.097542,-.2541037,-.4165966,.2104913,.1514616,-.2208739,-.318771,.4246461,-.1396941,.4739907,-.0013175,.3171026],[-.2035523,.5141277,.4433386,.1443566,.3355582,-.1424549,-.2940314,.2059432,-.2876843,.2289202,-.3913349,-.3974059,-.4838172,.0979253,.2729026,-.0803119],[-.2072959,-.30307,-.55362,.1271179,.399412,-.2152899,-.0449114,.1128811,-.4054738,-.2048315,-.4122023,-.1810599,.0369813,.4466748,-.147714,-.119442],[-.127225,-.0373987,.0594635,.2184455,.2964552,-.1027091,.1814847,.0958174,-.0581716,-.3366303,-.3524444,.131893,-.2706796,.1321041,.0368383,.5958031],[-.1420666,-.2879935,.4875236,.0615501,-.2810374,.1321163,.2622629,-.115116,-.2566388,.3210333,-.3628008,.1706687,-.1461737,.1077141,.1897488,.1636697],[.2131801,.1187746,-.0118626,.0846234,.4058598,.2298068,.008789,-.1820232,.1542426,-.1364985,-.0606136,-.2460887,-.3922234,.3750145,.3265674,.0386383],[.1447959,-.1359386,-.0182074,.1989098,.0710862,-.2048905,-.1071852,-.1468823,.043015,.0551163,-.1052653,-.0443462,-.2867556,-.4887495,-.3383332,-.1898073],[-.2774607,.151314,-.4517982,.312836,-.5766934,.3862078,.2235163,-.474627,.0812318,-.3727325,-.3007313,-.1707342,-.5006136,-.251901,-.0746144,-.3194785],[-.2413368,-.01679,-.0805986,-.1258107,.2139385,-.177911,.0082299,.4165915,.2289107,-.1491297,-.0452224,-.2157916,.0370631,-.3443585,.2445275,.2135557]],"2/V":[[-.3721149,-.0442563,-.3448433,-.0419769,.3173263,-.2787216,-.3227792,-.1956614,.3470329,.3222408,.2993423,-.190004,-.0254817,.0102891,-.253232,-.0716778],[-.484861,.1401616,-.2220935,-.0309246,-.0257968,-.0894836,.3474311,.0119284,.1411578,-.2356634,-.1427873,-.0892891,-.397465,-.2577666,-.3415069,-.3011828],[-.0400674,-.1223202,-.1921338,.0419173,-.4241974,.1825031,-.1741436,-.367556,-.002081,.2704889,-.1035307,.3514149,-.2954339,.0521501,.303637,.4171531],[-.0441139,-.4988517,.3466254,-.0344272,-.2999435,-.1726566,-.3761457,.4443897,.1161569,-.1461257,.1299956,.3694311,-.3435369,-.184443,.3876484,-.3266645],[-.160456,-.3189887,.1178044,.1981147,.3777014,-.0146917,-.0302009,.1266138,-.2644727,.0412191,.40236,-.3609225,-.232716,-.1941372,-.3905099,-.4381307],[-.4159648,-.0481029,.1769828,.3137184,.2657882,-.1703322,.2325776,-.1648627,.1882219,.1325804,-.2489265,-.1131196,.127772,.0953352,-.3587491,-.1939494],[-.1293573,.2013345,.3556389,-.1690307,-.1368929,-.2665757,-.3326119,.0727426,.0464424,.5341596,-.2532931,.3039592,-.1641974,-.3900025,.0069805,-.4340353],[-.0235416,-.2818118,-.2248722,-.3470967,.2949238,.390604,.2848125,.0538964,-.1922359,.3338178,.0218175,.245123,-.4770689,.2599742,-.3222058,.4725465],[.0179957,-.3078175,-.4233533,.1035346,-.2743945,.2636175,.2271271,-.184338,-.0151442,-.3473124,-.306741,-.0758597,-.3063475,.0661814,-.1592641,.090813],[-.1398316,.0667421,-.0848109,-.1932747,.023187,-.5810851,.2139139,.2904013,.1979256,.3513645,-.0583111,.0922692,-.0828322,.1077204,-.3893965,-.1839644],[.4685351,.4607182,-.0657955,-.1729145,-.0616998,.1610876,.4974022,.0749767,.322216,-.3648237,-.2212603,.1835222,-.2469387,.2886157,-.1652919,-.4140128],[.0334303,.248253,-.0861748,.160065,-.251521,.0636179,-.1655119,-.0715931,.2270969,-.2268089,-.3581688,.2314631,-.2692485,-.0021752,-.330826,.2982664],[.3204274,.046046,.2623845,.3532584,-.106462,-.1167537,-.2391236,.0865931,.5184354,.1476467,-.231985,-.3494622,-.5246062,-.3725758,-.2283437,-.2262292],[-.1471173,-.0848336,.2980539,-.0940354,-.2194621,.1920384,.0994114,.1068177,.2607315,-.1681843,.0907429,.0584277,-.0081785,.2969554,.3839578,-.066909],[.1527258,.2617003,-.2089071,.3615499,.1508014,-.079267,.4271273,-.3535602,.2795791,-.1852958,-.2355968,-.0860614,-.649247,-.2187052,-.259554,-.0126892],[.0180312,.4197413,.2716289,.5486528,.2020613,-.2613484,.3027426,.3152597,-.1491005,.1683715,-.1900395,.1655203,-.1608014,-.2971442,-.0198683,.1036025]],"2/O":[[-.0894657,.0749108,-.262615,-.2076331,.0030967,-.0274117,-.4324053,-.0649329,-.2496418,-.3928289,-.3713868,-.4339462,-.1876919,-.1858616,.2872917,-.026492],[.0417674,.2580256,.2821645,-.0484953,-.2008133,.2799444,-.1824161,.0594587,-.3735637,.150297,.2489321,-.0157293,.0722175,.0982688,-.1227642,-.1819681],[-.3572151,-.1135219,-.372143,-.5379711,.0595226,-.4005828,-.2278161,.0292862,-.033065,-.2413126,.2691618,.2534034,-.1983838,-.137219,.2076964,.1208805],[-.2735652,-.1692878,.5201105,.0542743,-.3481809,-.0485984,.0140396,.2547418,.1837451,-.419223,-.0488305,.1232128,-.1864779,.113168,-.4961024,.3419144],[.189846,-.1666921,-.370469,.0418973,.1846777,.0748464,.2922282,-.1950693,-.034802,.2146598,.2048393,.3131503,-.2149495,-.2661423,-.137217,.315196],[.1143323,-.0532503,-.1058852,-.2542898,-.1188755,-.3279536,-.3960792,-.5412247,-.0359013,.447979,-.0061591,-.1657176,-.2549657,-.0239445,.1430904,.160511],[-.3122512,.1524619,-.1896789,-.1148217,-.1835571,.1126573,.380118,.2817882,.1147707,-.2129294,-.0371462,-.2048545,-.195667,-.3273154,-.1108773,.3288409],[-.3213599,.0485265,.3215004,-.2531278,-.4818087,-.5511515,-.4357658,-.1232484,-.1066713,.1671869,-.1487771,.1022393,-.2226405,-.4281219,.2279351,.3707087],[.3963387,.2456395,.1937569,.0715541,.2255462,.1419847,-.240363,.1891927,.1873736,.3281707,.1755141,.0450662,.0217293,-.3817658,-.0075989,.5266562],[.0667119,.0567655,.3015115,.1823737,.02655,-.3554123,-.3035673,.0390347,.3268091,.0130525,-.2486622,.3681227,.2986257,-.0019319,-.1148059,.1231871],[.3383117,-.1612426,-.3204027,-.1997584,.2642855,-.1392118,-.1513289,-.0012009,.061352,-.1493943,.208258,-.1057319,.0266177,-.0847601,-.1801877,.3015033],[-.4024518,.3925384,.1195378,.2251191,-.0539652,.3968215,-.0842266,.3357801,-.0924382,-.0360685,-.1743404,.1188408,.2349548,-.3641087,.2769361,.0022869],[.0488408,-.3588564,.4816633,-.1002926,.4979452,-.2449991,-.192685,.1442742,-.1911715,.2889118,-.5502989,-.3620876,.3027007,-.1690756,.2569424,-.0145786],[-.2659453,-.4975727,.2460637,-.0380269,-.3146995,-.2234719,.1895777,.3313209,-.0686065,.1776686,.1094573,-.2835505,.3015253,.299554,.1689291,-.0942913],[-.0519297,.3101563,-.3662413,-.1135553,.2914414,-.2856894,-.4695662,.1892067,.2794036,.4232891,.1313642,-.268345,-.0871581,-.1770422,-.4774136,.1515563],[.1596499,-.5356315,-.3502118,.2555985,.2741042,-.0350368,-.0123745,-.4259094,-.5178023,.1939453,.2909504,-.4131668,-.4573906,.2759134,-.0760291,-.0422917]],"2/gate0":[[-.0926484,-.1923041,-.2480567,-.3662238,-.2198616,.2847726,.1902183,.301996,-.3914617,-.1032972,.1149717,.5079775,.3943066,-.3608381,-.5305197,-.4564551],[-.1920627,.0980489,-.0800342,.1648176,-.4351093,.3830783,.441021,-.3852035,.3210063,.0539752,-.1282418,-.2473008,.4898201,-.045297,.1200628,.004877],[.3127938,-.2775077,-.493645,.4185892,-.5265723,-.4236659,-.4283025,.1968953,.0655864,.3691747,.3472415,.1966773,.3898373,-.1089041,-.1467097,-.0407107],[-.3906981,.0893448,.3746096,.4942404,-.479541,-.0965818,-.2339785,-.2098941,-.3017776,-.3315231,-.3151224,-.2391566,-.4396335,.1874896,.0545732,.1310635],[.4146144,.3901311,.3280656,.0998706,.1331256,-.5387507,.1134121,-.273803,.2931991,.5448428,.0290373,-.3242342,-.1751929,-.1155141,-.5046654,-.6262798],[-.5064402,.350095,.1694852,-.3060626,.4325583,.2100463,-.2093183,.0240072,-.2821145,.3829138,-.0559189,.3133982,-.4366045,-.4146246,-.320721,-.4334673],[.1522728,-.1537129,-.1493805,-.5441485,-.3710177,.3049342,.4110599,-.6786814,-.2414449,.0068247,.0571299,-.0680174,-.2336808,.5318077,.457455,-.1935221],[.3961261,.35841,-.4292811,-.3913601,.0166082,-.2428174,-.1933397,.3612873,-.3045828,.0152544,-.1766059,.0403182,-.2511391,-.1893454,.0730095,.2631133],[.0892351,-.3214447,.5269039,-.2504668,.1091876,-.215913,.2642057,-.1280073,-.1338197,-.0676891,.4037538,.3970499,.1763406,-.0892416,-.2230393,-.1121896],[.1645032,-.3652584,.0924322,.4629716,.0377957,-.4439788,-.0357226,-.320604,.4554711,-.478462,-.0300283,-.1383454,-.0201238,.3418421,-.7027029,-.3932532],[-.138378,-.3617493,-.12738,.0787505,-.295911,-.595365,-.0170611,-.4845093,-.2511891,.1111565,-.2992835,.3436334,.1656936,-.0362595,-.3681436,.3041268],[-.0516425,.5343891,.1192059,-.1763335,-.1473276,.4038067,-.0396874,-.079234,.5432042,-.1194492,.3688153,-.3495174,.3286953,.3908569,-.3966744,.0300303],[-.4257771,-.3236263,-.3951174,-.4564965,-.1297563,.2778959,-.1015645,.1083185,-.0695789,.3111093,.0464214,.4602326,-.070156,-.0198905,-.1133174,-.5364192],[.3683182,-.0180712,-.0921748,.6494717,.2911009,-.2469632,-.6146331,.1971527,.1845548,-.4046011,.0584235,.5108402,-.5242715,-.1061135,-.4149198,.0578494],[.3150825,.3166453,-.0572826,.2989027,.0784294,-.0304313,-.3927905,-.0703457,.3143717,.2308985,.1056243,-.3401961,-.0461345,-.0841603,-.6469652,-.1503804],[.2378519,.392551,-.3407071,.3774319,.2115929,-.1049356,.1318072,.3691665,.4554854,-.2624236,-.4054215,-.4446017,-.0671156,.0251417,-.1550136,.280843],[-.0960924,-.1931897,-.0516848,-.3873724,-.5528855,-.2711009,.4945738,.4307584,-.5398973,.3975345,.1237675,-.1802647,.3107368,.3013117,-.1498817,-.0704046],[.304968,-.0691681,.3664014,-.3493009,.0299477,.4316498,-.0934828,.3753819,.305292,.1302656,.2291369,-.4502568,.6515472,-.3245941,-.3179916,-.3678608],[-.4073397,-.4128463,.3335563,.4016227,-.2737857,.4077874,.1438656,-.1498757,.1827734,-.554321,.0426922,.2203991,-.1342355,-.3357562,.2342495,-.3894517],[.3123331,.2112615,-.5641402,.1723033,.031332,-.2065776,.1272722,-.3480445,-.1854997,.289143,.142293,-.4969889,.068338,.5503257,-.0444467,.01813],[.5850885,-.1880001,.3783391,.5599495,.5018678,-.258358,-.1085158,.269818,-.1311213,-.0193023,-.1718146,.2079365,.0539881,.0734711,.078964,-.0591486],[.131576,-.1367073,-.1620681,.2462839,-.4532371,-.3593113,.0715634,-.1915421,-.2069888,-.4164635,-.0559033,.3300419,-.4417734,-.380382,.3427594,-.4869434],[-.095409,.1381301,.4567353,-.0397219,-.145018,-.3868434,.4999909,-.2663882,-.1469577,-.1540038,-.4007899,.5172833,.5168496,-.1098167,.4319936,-.4371103],[.049445,-.1017435,.4790312,.3580308,.1373087,.5336934,.1176075,.3977215,.035111,-.391455,.2095123,.011897,.3328488,-.0429243,.1181316,-.132618],[.015371,-.4288684,.3045335,.1377632,-.0616208,-.2870604,-.1163923,-.4812952,.3414129,.1358981,.196864,.4065485,.1540367,.2920085,.2256248,-.3714749],[.0376097,-.4747151,.1761735,.1995455,-.1354763,-.09025,-.0742461,-.4692781,.1238446,-.2117292,-.2919966,.0471616,.0176848,-.2035846,.4615014,.1477689],[.0407173,.3526953,-.1160023,.005793,-.5604961,.3179635,-.1126805,-.5897856,-.273839,.6389226,.0300553,-.2019569,-.3486312,.1657297,-.2464762,.0885648],[.2259065,-6567e-7,.227578,-.0554603,-.318674,.0414951,-.4598168,.111105,-.2048719,.5134537,.1994176,.1639558,-.2616416,.277445,.2962287,-.278303],[-.4216047,.2802988,.0250417,.1684773,-.2759965,.1238403,-.1795792,.3684577,.2907944,-.4929589,.0135492,-.0719423,-.2279764,.3296069,.0218306,.3238329],[-.4993156,-.304073,.2592501,.3679221,.4552353,-.3455003,-.2046694,.0213894,-.2377705,-.126445,.0606199,-.32804,.4866804,.194308,.2468355,.2754516],[-.2480841,-.1606407,.0137436,.1346731,-.2692738,.1715542,.5387329,-.1940452,-.5563158,-.1907304,-.2427281,-.1302124,.2163953,.0974742,.5858925,-.0985397],[.2476406,-.2804929,-.2637171,-.0768293,.5219882,.194121,-.0458055,.3906236,.1034698,-.0389768,.4274161,-.2753112,.2382146,.4616052,.4915498,-.0876528]],"2/up0":[[.2083454,-.2282164,.3422563,.1489466,-.3062231,-.197332,.2190256,.0293645,.1918551,-.4645152,-.1819692,-.25793,.2370176,-.1928279,.2648386,.523567],[.1721633,-.0087395,-.3773446,-.2162085,-.2833612,.0527018,-.0619185,.1507634,.0684344,.2309811,.0501221,.3222625,-.4635503,-.4868642,-.4349644,.5588302],[.429838,-.3088289,.4929094,-.2672495,-.2052307,.5344196,.2373842,-.0037176,-.0811286,-.3690178,-.0252992,.2186459,.3793749,-.0385349,.1783026,-.2005515],[-.1063598,.2832984,-.2403023,.2754869,-.3324636,.4670443,.3098031,.0947858,-.4954024,.0334657,.2091763,-.2797806,-.0461967,.3999693,.117967,.4284262],[.1285443,.007059,-.4842705,.3066762,-.2805588,.244245,.0746305,.6020611,-.0013785,.0431477,-.2714738,.4449471,-.0175595,-.4296627,-.2135988,-.0652764],[.4310762,-.227715,-.1376519,.228553,-.3473264,-.32539,-.0897378,.3929363,-.0932053,.4444277,-.1248432,.5502886,.5907779,-.0829511,.3507651,.2713902],[.2028943,.0558958,.2202348,-.3748191,.6408773,.2532525,.1213082,-.0505524,.2017772,.0759805,.5071993,-.4912666,.1339512,-.3685763,.1423615,-.1835507],[.3557148,-.4389783,.2116277,-.2647776,.3409939,.085984,.2846708,-.2866982,-.5511052,-.170418,.2179174,.2564587,.5180803,.6910438,.3379764,-.1922541],[-.5057637,-.4140994,-.1803916,.3626791,.2354589,.3784666,-.2612315,-.239648,.1853817,-.2828169,-.1243967,.1191474,-.294273,-.3372186,.3462363,-.4633998],[.2003251,-.1584776,.3993886,.3581323,-.0896179,.1526729,.4926993,.3869845,-.0942894,.0015341,-.3261655,-.3015442,-.5435547,.6034236,-.0861439,.0300953],[.2239145,-.5165323,.0584016,-.3622855,-.139905,-.3248562,.2445828,.6153478,-.2675635,.1652654,.0971594,.1983513,.0577617,.3934866,.3975446,.165279],[.1138764,-.2783597,.5555281,-.0473025,-.3111724,.1060257,.2330748,.0393814,.0404737,-.3770486,-.0539911,.345269,-.6990181,.2460767,-.3240661,.1956569],[-.0427859,-.2278643,-.023667,.137155,.2968279,-.1797162,.131094,.1302736,-.2858223,.1296486,-.087761,-.5329368,-.2962508,-.4666051,-.5386671,-.3712419],[.3097399,.177901,-.563242,.1946434,-.4302371,-.342199,.1713282,.0043204,-.0252804,.6294338,-.3313255,-.0579899,.4048087,.4062572,-.0267969,-.2494391],[.0532469,-.2662594,-.1385995,-.2736761,.2680438,.0846191,-.1945556,.1442862,-.2730046,-.2075973,.15357,.5881633,-.0344827,.1962773,-.3087847,.1876945],[.1800933,-.0943454,-.0777508,.1263184,-.1061916,-.4070509,.3789635,.4099005,.3047625,.1684146,-.2723974,-.173809,-.3466026,-.2906909,-.4449969,-.4007119],[-.0400703,-.2250956,-.3716345,-.0249385,-.1317085,.0394093,.1582031,-.3480701,.0700823,-.3386887,.3680655,.0670229,.4883227,.4161688,-.3352478,-.3328855],[-.0489032,.1142103,-.4008039,-.5343679,-.1348923,.077321,-.3248108,.0747103,.3808951,-.055959,-.0934552,-.3669278,.0583318,.4452307,-.158537,-.4556858],[-.0512593,.1712196,-.4969862,-.6093284,-.2608683,-.0395972,-.0849619,.2230155,.0545439,-.1214494,.4877384,.254238,.09178,-.1054814,-.4869846,.0452581],[-.1435541,.1778848,-.1330471,-.1539806,-.3190446,.4105016,.246298,.1601529,.2064793,-.052871,.4034169,.1727905,-.0673229,.0356469,-.2776345,-.4713416],[-.1570103,-.2274476,.1434692,-.354652,-.0763391,.1218803,.4268754,-.4179727,-.1396325,.1463143,.0825188,.3928773,.5381228,.0072509,-.0717408,-.1860959],[.0674348,-.1230902,.2078765,.3572557,.007783,.2816751,-.3050915,-.5281321,-.3473143,-.0877413,.111999,-.3520179,-.0495522,.1435386,.1772249,.3153977],[-.5016136,-.2451913,-.1661591,-.0915667,.1872156,-.0307002,-.0126386,-.0914345,.4001814,.04209,-.2435657,-.1789631,-.6512251,-.374293,.1225667,.0693135],[-.1026272,-.3094637,.3406322,-.3582732,.1782477,-.2183793,.2144254,.1611611,.2061702,.5253812,-.4678075,.5123736,.165818,-.335679,-.0775415,-.2087951],[-.1982129,.3835625,.3658635,.1771556,.4134743,-.2884683,-.3738438,.011987,-.5682857,-.16072,.3594225,-.2305684,-.3307122,-.4195373,.4476801,.4334666],[-.0025875,.5703148,-.2101298,.19139,.0261669,.4392651,.4233295,.3818197,-.0420559,-.0542725,-.0434122,.3835808,.3449437,-.1507584,-.313923,.0670997],[.4020331,.3198742,-.0059405,.3020761,-.4765848,-.26041,.2707452,.1240322,-.7121089,-.3909322,-.1183045,-.2285783,-.2353112,.5396632,.3646653,.1176096],[.4326269,.5812755,.0880905,-.5008763,.507575,-.0520521,-.17337,.121765,-.3337127,-.2468876,.1188737,.4823656,-.0151964,.1564057,.1050332,.0971846],[.2166407,.3472884,-.5225362,-.2306978,.3477879,-.0953806,.355261,.1576973,-.1384482,-6548e-7,-.0146804,-.4123458,-.1511807,.2143057,.569292,-.1863516],[-.1883041,-.2747732,.4391852,-.401201,-.1707352,-.2991413,.0433139,.0981788,-.5242727,.3684827,-.1994674,.1541578,.1407484,.5754775,.0788017,-.2770056],[-.2676199,.1652897,.0886097,-.3615036,-.4438245,-.094109,.5282219,.4636076,.3034789,-.2897024,.2738048,-.113045,-.3993581,-.3226433,.4065824,.0054288],[.1395164,.3990564,.0385789,.0168961,-.4542142,.2088327,.2964294,-.4607608,.4017231,.1250064,.0796739,.1949572,.3741626,-.4903731,-.298507,-.0781851]],"2/down0":[[.423616,.254439,.2391138,-.4219473,-.2541576,-.3291362,-.1323271,.3123045,-.1092332,-.0684511,.2564032,-.1279896,-.1782075,-.3831336,-.2247715,.1190923,.1993781,-.2014165,.080563,-.0390356,.2360273,.1300001,-.2028957,.0351194,.3764596,.0148355,-.1231399,-.1584646,-.0728853,.3846603,.138641,.0649911],[-.19967,-.0832584,-.2617869,.1570947,.1373594,.2250966,.0082042,-.0117008,.0847315,-.3044306,-.2751795,-.1358896,1078e-7,-.0653689,-.2021561,.2843454,-.1179175,-.1886107,-.0146008,-.078695,-.0590969,.2651676,-.2397775,-.0771156,.2715309,.1092571,-.3356911,.0135193,.0648873,.0966819,.0772062,-.0067795],[-.4304327,-.1318689,-.3550033,.4155752,-.0628479,.2929352,-.0098509,.1156005,.0730961,-.2860836,.2817981,-.0410977,.0391151,-.4004999,.3078242,.0441569,.4330657,.3515721,-.1379922,.2137926,.3825192,.0877099,-.10478,-.0930608,.2574197,-.1351282,-.0416515,-.1972492,.2234413,.0166878,.1695468,-.0940424],[-.0479877,.187707,.4293239,.111894,-.3068513,-.2339168,.1673766,.1328694,-.109818,-.4612715,-.3654734,-.1703759,.1704845,.0354332,.3200606,-.3200855,-.1777943,-.0924985,.104478,-.0454986,-.1451892,-.0516371,.2392712,-.1768217,.224249,.2532872,-.2287713,-.2892925,.1290405,.0972936,.302565,-.3703554],[-.2104557,-.1174646,-.2962629,.0463163,.2349149,.2102432,-.4106614,.1389716,.4066227,-.1053956,.3388832,.2003074,-.1768992,-.2658797,.3270926,.2362057,-.2346961,-.3929838,-.0399379,-.1345495,.2657371,-.4186357,.0135039,-.1656982,-.2564046,.1032091,.3110936,.2364715,.1295021,-.2010669,.2870763,.1788888],[.1702308,-.0933326,.0771579,.1573528,-.2406113,-.0588594,.2521925,.4407689,.5803175,-.1981526,.1613785,.1919632,-.4215472,.2922037,.0575914,-.330363,.0349484,.3865688,.3912844,-.447876,.0261663,.1940003,-.209429,.384281,.0378337,.2614588,-.1027176,.0307095,-.1280871,-.1658405,.1650906,-.0925376],[.123859,.2308321,-.193703,.0965702,-.3347061,.2136442,.1829899,.0918027,.1521916,.1284942,-.1084937,-.6015493,.0911085,-.2459427,.11822,-.3441453,-.2074373,.2199624,-.1356311,.0240824,-.1274745,-.2483748,-.0504835,.1476649,.1173179,.240561,.4604207,.4175501,-.3006901,.3047128,-.1062262,-.2808622],[-.3693265,.094815,-.1258534,.0178639,.0721662,.1556649,-.0403149,.3817179,.1041715,-.1635435,-.2791016,.4673085,-.4345098,-.2768794,-.1166693,.1142495,-.2159851,-.182267,.2280022,-.3694186,.185742,.0507601,-.0498071,-.0153217,-.1217197,-.0801453,.3324041,.2982485,.0462057,-.1370372,-.1986629,-.3910769],[-.017559,-.238252,.4647485,.2281914,-.1199829,-.0481116,.2203457,.1410332,-.3648557,-.4815275,.3947561,.208131,-.1769796,-.179625,-.1925124,-.1560158,.3443318,-.0534308,.0779353,-.301947,-.1403355,.2198182,-.1792954,-.1076815,.1524927,.1062629,.1486738,.1384655,.1280913,-.1439284,-.0875164,.1140391],[-.4006634,-.2008864,.2259787,.0892332,.2201224,-.3583921,.0496582,-.2904729,.1783379,.3921111,.0197155,-.098798,.1046071,-.0986141,-.1805303,.24145,-.0795859,.1288176,.1213975,-.012132,-.0209392,-.1380035,-.026179,.0387689,.4566482,.3510069,-.072254,.3644638,.0316075,-.2491041,-.117542,-.2225955],[-.2366263,-.5131211,.2765166,-.0404287,.2370604,-.1235482,.1729278,-.3072309,-.2099029,-.0729666,-.2334159,-.1034738,.2704928,-.1228831,.0029258,.1618108,.035157,.1062015,-.1823881,.2742889,-.1010885,-.2274481,-.0875386,-.0111363,-.1462794,-.2881298,-.0993941,-.430651,.0211034,.3396743,-.2090931,.2660052],[-.3563573,.0991736,465e-7,.0016527,-.1368297,.1959577,.0880709,.0116502,-.4136413,.1763439,-.1732798,.4110588,-.0347718,.0339639,-.2530269,.0481565,.2298408,-.1554147,-.37396,.1786409,-.0433659,.4767908,-.0916177,-.2699901,.0412094,.0551486,.1873169,-.1205975,.1394276,.0985925,-.4478041,.1546782],[.0482311,.3531335,-.0860253,.0399183,-.0408823,-.4512693,-.0332562,.0431415,.1084186,.3078013,.0827756,.3635818,-.2791921,-.1408523,.1567512,.1229869,.0506156,-.4078231,-.2007492,-.1210243,-.16267,-.0416121,-.4136446,.4456779,.0449659,-.0370207,-.1171461,.0069155,-.0566369,-.0773162,.0219073,-.3695995],[.159149,-.0092976,.1767112,-.1840759,-.2192177,-.0901185,-.5107042,-.0497605,.0471501,-.1494212,-.0723952,.081772,-.3971245,-.2290736,.1946333,-.299384,.0516136,-.4187715,-.3203966,-.2032231,.3699462,-.0615345,-.1843409,.3607511,-.2764026,-.1636932,-.1839857,.4633114,.1915121,-.4023027,.1840253,.3137088],[-.2396701,.1203329,.1815245,-.2380164,-.3282935,-.2484586,-.4524097,.2775116,-.1589103,-.3269603,-.2183328,-.2491551,-.3839426,.1246278,-.2393307,.2552031,.3878753,-.0670265,.1067501,-.1772396,-.1874556,.163221,.3017542,-.1399076,.0189063,.1395502,-.2475511,-.0745038,-.5166146,-.4364203,-.0044473,.300426],[-.1748154,-.2612889,.0156307,-.4007582,-.234881,-.4859417,.1662256,.2049518,-.0210289,.2844864,.1219433,-.3873399,.1707247,-.1181237,-.1282222,-.1009409,.2796294,.150946,-.3440118,.2464305,.3627048,-.1196574,-.3752056,.3959261,.0035452,-.0957212,-.0404246,.1900701,.1922732,-.0838611,-.2351154,.2887697]]};var Ld=new Map;for(let[n,t]of Object.entries(Pd))if(n!=="embed"){if(!/^[0-2]\/[QKV]$/.test(n)){Ld.set(n,t);continue}for(let e=0;e<4;e++)Ld.set(n+e,t.slice(4*e,4*e+4))}var $y=n=>Za.indexOf(n.toLowerCase()),Un=(n,t)=>Array.from({length:n},(e,i)=>t(i)),En=(n,t)=>n.reduce((e,i,s)=>e+i*t[s],0),Kl=(n,t)=>n.map((e,i)=>e+t[i]);function zr(n){let t=Math.max(...n),e=n.map(s=>Math.exp(s-t)),i=e.reduce((s,r)=>s+r);return e.map(s=>s/i)}function Qy(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}var Id=new Map;function Zl(n,t,e,i){if(i?.checkpoint==="Trained"){let r=Ld.get(e);if(r?.length===t&&r[0].length===n.length)return r}let s=[e,n.length,t].join("/");if(!Id.has(s)){let r=Qy([...s].reduce((o,a)=>Math.imul(31,o)+a.charCodeAt(0),17));Id.set(s,Un(t,()=>n.map(()=>(r()-.5)*Math.sqrt(12/n.length))))}return Id.get(s)}function q1(n,t,e,i){return Zl(n,t,e,i).map(s=>En(s,n))}function Or(n,t){let e=n.reduce((o,a)=>o+a)/n.length,i=En(n,n)/n.length,s=i-e*e,r=t==="LayerNorm";return{mean:e,variance:s,rms:Math.sqrt(i),output:n.map(o=>(o-(r?e:0))/Math.sqrt((r?s:i)+1e-5))}}function ti(n,t){return Un(n/2,e=>t/1e4**(2*e/n))}function tv(n,t){let e=ti(n.length,t);return n.map((i,s)=>{let r=e[Math.floor(s/2)];return i*Math.cos(r)+(s%2?1:-1)*n[s^1]*Math.sin(r)})}var jl={checkpoint:"Trained",architecture:"Decoder",source:"A distant signal",attention:"MHA",position:"RoPE",norm:"RMSNorm",mlp:"SwiGLU",mask:"Causal",layout:"Dense",precision:"FP32",temperature:1};function Dd(n,t=jl){let e=$y(n);return e>=0&&t.checkpoint==="Trained"?Pd.embed[e].slice():q1([1],16,"token/"+(Za[e]??n))}function Jl(n,t={},e=null){let i={...jl,...t},s=n.match(/[\p{L}\p{N}]+|[^\s]/gu)||[],r=s.length?s.slice(-16):["\u2205"],o=s.length,a=X1.slice(),l=r.map(E=>Dd(E,i)),c=r.map((E,T)=>{let M=ti(16,T);return Un(16,w=>i.position==="Sinusoidal"?Math.sin(M[Math.floor(w/2)]+w%2*Math.PI/2):0)}),h=l.map((E,T)=>Kl(E,c[T])),f=h,d=i.attention==="MLA",u={GQA:2,MQA:1}[i.attention]||4,g=i.architecture!=="Encoder"&&e&&JSON.stringify(e.cfg)===JSON.stringify(i)&&e.tokens.length===r.length-1&&e.tokens.every((E,T)=>r[T]===E)?e.tokens.length:0,x=i.architecture==="Encoder",m=i.architecture==="Encoder\u2013decoder"?g?e.encoder:Jl(i.source,{...i,architecture:"Encoder",mask:"Full",precision:"FP32",temperature:1,layout:"Dense"}):null,p=Un(3,E=>{let T=(x?"source/":"")+E+"/",M=(L,N,U)=>q1(L,N,T+U,i),w=(L,N)=>i.position==="RoPE"?tv(L,N):L,A=e?.layers[E],R=G1(r.length,d?4:u*8,i,g?A.store:null),C=f.map((L,N)=>{let U=N<g?A.cache[N].pre:Or(L,i.norm),B=N<g?A.cache[N].q0:Un(4,it=>M(U.output,4,"Q"+it)),V=N<g&&!d?A.cache[N].k0:d?null:Un(u,it=>M(U.output,4,"K"+it)),Y=A?.cache[N]?.payload;N>=g&&(Y=d?M(U.output,4,"latent"):[...V.flatMap(it=>w(it,N)),...Un(u,it=>M(U.output,4,"V"+it)).flat()],W1(R,N,Y));let{values:st}=Ka(R,N),G=d?st:null,tt=d?Un(u,it=>M(G,4,"K"+it)):V;return{pre:U,payload:Y,latent:G,q0:B,k0:tt,Q:B.map(it=>w(it,N)),K:Un(u,it=>d?w(tt[it],N):st.slice(it*4,it*4+4)),V:Un(u,it=>d?M(G,4,"V"+it):st.slice((u+it)*4,(u+it+1)*4))}}),P=m?g?A.memory:m.context.map(L=>({K:Un(4,N=>M(L,4,"crossK"+N)),V:Un(4,N=>M(L,4,"crossV"+N))})):null,I=C.map(({Q:L},N)=>{if(N<g){let yt=A.rows[N];return{...yt,heads:yt.heads.map($t=>({...$t,scores:[...$t.scores,-1/0],weights:[...$t.weights,0]}))}}let U=L.map((yt,$t)=>{let z=Math.floor($t*u/4),Zt=C.map(({K:Rt},K)=>!x&&(K>N||i.mask==="Window 4"&&N-K>=4)?-1/0:En(yt,Rt[z])/2),At=zr(Zt),Dt=Un(4,Rt=>At.reduce((K,q,ct)=>K+q*C[ct].V[z][Rt],0));return{group:z,scores:Zt,weights:At,value:Dt}}),B=M(U.flatMap(yt=>yt.value),16,"O"),V=Kl(f[N],B),Y=V,st=null;if(P){let yt=Or(V,i.norm),$t=Un(4,Zt=>{let At=M(yt.output,4,"crossQ"+Zt),Dt=P.map(q=>En(At,q.K[Zt])/2),Rt=zr(Dt),K=Un(4,q=>Rt.reduce((ct,Lt,Bt)=>ct+Lt*P[Bt].V[Zt][q],0));return{q:At,scores:Dt,weights:Rt,value:K}}),z=M($t.flatMap(Zt=>Zt.value),16,"crossO");st={pre:yt,heads:$t,update:z},Y=Kl(V,z)}let G=Or(Y,i.norm),tt=i.mlp==="MoE"?zr(M(G.output,4,"router")):[1],it=tt.indexOf(Math.max(...tt)),W=M(G.output,32,"gate"+it),$=M(G.output,32,"up"+it),ft=W.map((yt,$t)=>yt/(1+Math.exp(-yt))*$[$t]),mt=Zl(ft,16,T+"down"+it,i),Tt=mt.map(yt=>En(yt,ft)*tt[it]);return{heads:U,attention:B,selfResidual:V,cross:st,residual:Y,post:G,routing:tt,expert:it,gate:W,up:$,product:ft,downWeights:mt,down:Tt,output:Kl(Y,Tt)}});return f=I.map(L=>L.output),{cache:C,rows:I,store:R,memory:P}});if(x)return{tokens:r,tokenCount:o,embeddings:l,offsets:c,input:h,cfg:i,layers:p,groups:u,reuse:g,context:f.map(E=>Or(E,i.norm).output)};let _=Or(f.at(-1),i.norm),y=Zl(_.output,a.length,"unembed",i),v=y.map(E=>En(E,_.output)),{ranking:b,probabilities:S}=Ja({vocab:a,logits:v},i.temperature);return{tokens:r,tokenCount:o,encoder:m,embeddings:l,offsets:c,vocab:a,cfg:i,input:h,layers:p,final:_,unembedding:y,logits:v,probabilities:S,ranking:b,groups:u,reuse:g}}function Ja({vocab:n,logits:t},e=1){if(!(e>0&&Number.isFinite(e)))throw RangeError("Invalid temperature");let i=zr(t.map(r=>r/e)),s=n.map((r,o)=>({token:r,p:i[o],logit:t[o]})).sort((r,o)=>o.p-r.p);return{probabilities:i,ranking:s}}function $l(n,t=Math.random()){if(!Number.isFinite(t)||t<0||t>=1)throw RangeError("A draw must lie in [0, 1)");let e=n.ranking,i=0;for(let[s,r]of e.entries()){let o=s===e.length-1?1:Math.min(1,i+r.p);if(t<o)return{rank:s,...r,low:i,high:o,r:t,ranking:e};i=o}}function Ql(n,t=-1){let e=n.product.map((i,s)=>Math.abs(i*(n.downWeights[t]?.[s]??1)));return e.indexOf(Math.max(...e))}function Y1(n,t,e,i,s){let r=n.layers[t].cache[e],o=i==="Latent",a=!!r.latent&&(i==="K"||i==="V"),l=a?r.latent:r.pre.output,c=Math.floor(s/4),h=s%4,f=(n.cfg.architecture==="Encoder"?"source/":"")+t+"/",d=Zl(l,4,f+(o?"latent":i+c),n.cfg),u=d[h].map((b,S)=>l[S]*b),g=u.reduce((b,S)=>b+S,0),x=(i==="Q"||i==="K")&&n.cfg.position==="RoPE",m=x?ti(4,e)[Math.floor(h/2)]:null,p=x?En(l,d[h^1]):null,_=x?g*Math.cos(m)+(h%2?1:-1)*p*Math.sin(m):g,y=o||!a&&i!=="Q",v=o?r.latent[h]:r[i][c][h];return{input:l,weights:d[h],terms:u,direct:g,angle:m,mate:p,before:_,value:v,group:c,d:h,reconstructed:a,storage:y?n.cfg.precision:null}}var ev=new ot("#3effdd"),nv=new ot("#ff547f"),Di=-14.37,th=.136,eh=n=>Math.min(.65,4.8/n);function nh(n,t,e=0,i=eh(n.tokens.length)){let s=i*.384,r=Math.max(1e-10,...n.embeddings.flat().map(Math.abs));return n.embeddings.map((o,a)=>{let l=t(a),c=(u,g)=>new F(Di-.003,u+e,l+g),h=o.map((u,g)=>{let x=(3.5-g%8)*th,m=g<8?-1:1,p=c(x,m*.5*s);return{value:u,d:g,token:a,p,energy:Math.abs(u)/r,paint:u<0?nv:ev,box:new Se().setFromCenterAndSize(p,new F(.006,.13,s*.96)),caption:n.tokens[a]+" \xB7 E"+(g+1)+" \xB7 "+u.toFixed(5),section:"Input",l:0,head:0,key:g}}),f=new Se().setFromCenterAndSize(c(0,0),new F(.006,8*th,2*s));function d(u){let g=Math.floor((4*th-(u.y-e))/th),x=u.z<l?0:8;return g<0||g>=8?null:h[g+x]}return{center:l,span:i,pitch:s,cells:h,box:f,caption:"",resolve:d,y0:e}})}function ih(n,t){let{center:e,span:i,pitch:s,cells:r,y0:o=0}=n,a=i*.5,l=Math.min(a*.38,.094),c=new ot("#56e8d7"),h=(m,p,_)=>new F(m,p+o,_+e);function f(m,p){let _=.722-p,y=a-p,v=l-p*(2-Math.SQRT2);return[[_,y-v],[_-v,y],[-_+v,y],[-_,y-v],[-_,-y+v],[-_+v,-y],[_-v,-y],[_,-y+v]].map(([b,S])=>h(m,b,S))}let d=Math.min(.045,a*.16),g=[Di,Di+.073,-11.704,-11.63].map((m,p)=>f(m,p===0||p===3?d:0)),x=m=>[m.z-e,m.y-o];for(let m=0;m<3;m++){let p=g[m],_=g[m+1];for(let y=0;y<8;y++){let v=(y+1)%8,b=y%2===0||m!==1?8:y===1||y===5?5:4,S=[p[y],p[v],_[v],_[y]],E=S.map(T=>[T.x+13,b===4?T.z-e:T.y-o,a,b]);t(S,E,c)}}for(let m of[0,3]){let p=m===0?g[m].slice().reverse():g[m];t(p,p.map(_=>[...x(_),a,6]),c)}for(let{p:m,energy:p,paint:_}of r){let y=[[-1,-1],[-1,1],[1,1],[1,-1]];t(y.map(([v,b])=>new F(m.x,m.y+v*.061,m.z+b*s*.49)),y.map(([v,b])=>[b,v,p,7]),_)}}var $a=(...n)=>new F(...n);function Bo(n,t){return(n-(t-1)/2)*Math.min(.94,6/t)}function Fd(n,t){let e=t<625;return{left:n>850&&t>540?168:46,right:n-48,top:e?t<472?67:112:n<=760?192:118,bottom:t-(t<472?142:e?186:207)}}function K1(n,t,e,i,s=!1){let{left:r,right:o,top:a,bottom:l}=Fd(n,t),c=s?Bo(i,e):0,h=s?eh(e)*.62:Bo(e-1,e)+eh(e)*.5,f=s?$a(-1,.079,.081):$a(-1,.728,.277);f.normalize();let d=$a(0,1,0).cross(f).normalize(),u=f.clone().cross(d),g=$a(s?Di:-13,0,c),x=-1/0,m=[];for(let S of[Di-.009,s?Di+.09:-11.63])for(let E of[-.725,.725])for(let T of[-h,h]){let M=$a(S,E,T+c).sub(g),w=M.dot(f);x=Math.max(x,w),m.push([M.dot(d),M.dot(u),w])}let p=.5*t/Math.tan(21*Math.PI/180);function _(S,E,T){let M=Math.max(...m.map(A=>A[S]+A[2]*(T/p))),w=Math.min(...m.map(A=>A[S]+A[2]*(E/p)));return{min:(M-w)*p/Math.max(T-E,32),center:A=>(M+w-(E+T)*A/p)*.5}}let y=_(0,r-n/2,o-n/2),v=_(1,t/2-l,t/2-a),b=Math.max(x+.7,y.min,v.min)*(s?1.026:1.041);return{position:g.addScaledVector(d,y.center(b)).addScaledVector(u,v.center(b)),offset:f.multiplyScalar(b)}}var js={x:-10.904,y:1.812},kd="#54ffd8",Z1="#d09bff",j1=["#41e9fe","#69d4ff","#84b3ff","#bc9bff","#f392ec","#ff9eb2","#ffbe79","#faeb83"],Qa=n=>n==="RoPE"?2:n==="Sinusoidal"?8:0,Nd=(n,t)=>t===2?n===0?.663:.351:.69-n*.079;function Od(n,t,e){let i=ti(n,t)[e];return{theta:i,sin:Math.sin(i),cos:Math.cos(i)}}function Ud(n,t,e,i,s=1,r=new F){let o=Nd(e,n),{cos:a,sin:l}=Od(2*n,t*s,e);return r.set(js.x+o*a,js.y+o*l,i)}function J1(n,{path:t,box:e,led:i,orb:s,zone:r,glow:o}){let a=n.cfg.position,l=n.tokens.length,c=Qa(a),{x:h,y:f}=js,d=y=>Bo(y,l),u=y=>new F(h,f,y),g="#19283f",x="#3b5b7e",m="#6f9abf",p=(y,v,b,S)=>{t(E=>new F(h+v*Math.cos(2*Math.PI*E),f+v*Math.sin(2*Math.PI*E),y),48,b,S)};e(h,f,0,.076,.076,6.78,g);for(let y of[-1,1])e(h,f,3.34*y,.56,.574,.354,g),e(h,f,3.163*y,.435,.436,.095,x),i(h,f,3.103*y,.312,.316,.045,c?kd:m),p(y*3.134,.332,.029,m),p(y*3.191,.383,.016,x);let _=c===2?.08:.032;for(let y=0;y<l;y++){let v=u(d(y));if(s(h,f,d(y),c?.061:.087,c?m:x),c===2&&(p(d(y),.685,.013,x),p(d(y),.33,.01,g)),!c){r("Position",0,h,f,d(y),.242,.242,.23,0,y,n.tokens[y]+" \xB7 Position disabled");continue}for(let b=0;b<c;b++){let S=Ud(c,y,b,d(y)),E=c===2?b===0?kd:Z1:j1[b],T=new ot(E);if(s(S.x,S.y,S.z,_,E),c===2)t(P=>v.clone().lerp(S,P),1,.024,T.clone().multiplyScalar(.64)),o(S.x,S.y,S.z,.54,T);else{let P=Ud(c,y,b,d(y)).lerp(v,.105);t(I=>P.clone().lerp(S,I),1,.015,T.clone().multiplyScalar(.39))}let M=ti(2*c,y)[b],w=n.tokens[y]+" \xB7 Pair "+(b+1)+" \xB7 "+M.toFixed(5)+" rad",A=c===2?.103:.039,R=new ci(S,A),C=new F;r("Position",0,S.x,S.y,S.z,2*A,2*A,2*A,0,y,w,-1,{rotor:b},P=>P.intersectSphere(R,C)?C.distanceTo(P.origin):1/0)}}if(!(l<2))for(let y=0;y<c;y++){let v=c===2?y===0?kd:Z1:j1[y],b=c===2?.95:y<2?.74:.48,S=Math.max(3,Math.ceil(ti(2*c,l-1)[y]*11/(l-1)))*(l-1);t(E=>Ud(c,(l-1)*E,y,d((l-1)*E)),S,c===2?.04:.019,new ot(v).multiplyScalar(b))}}function $1(n,t,e){let i=t===e,s=i?.46:1.5+Math.abs(e-t)*.75;return(r,o=new F)=>{let a=Math.sin(Math.PI*r);return o.set(n+(i?.14*Math.sin(2*Math.PI*r):.08*a),.62+s*a,t+(e-t)*r)}}function Q1(n,t,e){let i=.71+.57*Math.abs(e-t);return(s,r=new F)=>r.set(n+.13*Math.sin(2*Math.PI*s),3.226+i*Math.sin(Math.PI*s),t+(e-t)*s)}function tm(n,t,e){let i=5.04+.61*e;return(s,r=new F)=>r.set(n+t*(1-s),4.09-3.39*s+i*Math.sin(s**1.7*Math.PI),-7.1+4.4*s)}var sn=7,An=13,em=1088/2;function nm(n,t,e){let i={self:[[],[],[]],encoder:[[],[],[]],cross:[[],[],[]]},s=new F,r=new Map;function o(l,c,h,f,d,u,g,x){r.has(g)||r.set(g,new ot(g)),i[l][c].push({l:c,head:h,token:f,key:d,weight:u,tint:r.get(g),point:x})}function a(l,c){let{step:h,phase:f}=l,d=h.transfer;if(!d)return 0;let u=d==="self",g=u?e.getComponent(h.layer):0,x=Math.max(1,h.tokens.length-1),m=0;for(let p of i[d][h.layer]){let{l:_,head:y,token:v,key:b,weight:S,tint:E,point:T}=p;if(v<h.skip||S<=0||u&&(!n(p)||t.x===_*4+y+1&&t.z>=0&&t.z!==b))continue;let M=1.2*f-.11*v/x-.03*y,w=Math.sqrt(S);for(let A=0;A<sn;A++){let R=A/(sn-1),C=M-R*.105;if(C<0||C>=1.042)continue;T(Math.min(1,C),s);let P=_e.smoothstep(C,0,.036)*(1-_e.smoothstep(C,1,1.042)),I=(.11+1.56*w)*P*(1-.9*R)**2,L=(.53+.56*w)*(1-.45*R);c[m++]=s.x,c[m++]=s.y+g,c[m++]=s.z,c[m++]=-8,c[m++]=L,c[m++]=C,c[m++]=S,c[m++]=E.r*I,c[m++]=E.g*I,c[m++]=E.b*I,c[m++]=y,c[m++]=v,c[m++]=b}}if(m>c.length)throw new Error("Attention pulse capacity exceeded");return m/An}return{register:o,write:a,pipes:[]}}var t0=-10.75,e0=2.99,im=new ot("#54ffd8"),iv=new ot("#d09bff"),sv=new ot("#ff699a"),rv=new ot("#8cdfff");function n0(n,t){let e=n>6?Math.ceil(n/2):n,i=Math.min(2.01,6.96/e),s=i*.44,r=Math.floor(t/e),o=i*(t%e-(Math.min(e,n-r*e)-1)/2),a=.51+s+r*(i+.28);return{x:o,y:a,r:s,pitch:i}}var zd=(n,t)=>n*(t?.39:.71),Bd=(n,t)=>n*(.43+.25*t);function sm({step:n,phase:t},e,i,s=0,r=0){let{slots:o,offsets:a,position:l}=e,c=Qa(l),h=l==="RoPE";if(n.source||!c||t<=0||t>=1||n.section!==(h?"KV cache":"Position"))return s;let f=o.length,d=s*An,u=r>0;for(let g=n.skip;g<f;g++){let x=h?(g+1-n.skip)/(f-n.skip):1,m=Math.min(1,t/x),p=Math.max(0,Math.min(1,m*10,(1-t)*10,1-(t-x)*10));if(!p)continue;let _=u?n0(f,g):null,y=!h&&u;for(let v=0;v<(y?16:c);v++){let b=y?a[g][v]:g/1e4**(v/c),S=y?v*Math.PI/8:b,E=y?b<0?sv:im:h?v?iv:im:rv,T=y?.38:Math.min(.31,1.32/(.2+S));for(let M=0;M<sn;M++){let w=M/(sn-1),A=m-w*T;if(A<0)break;let R=y?S:A*S,C=u?h?zd(_.r,v):Bd(_.r,b)*A:Nd(v,c),P=C*Math.cos(R),I=C*Math.sin(R);u?(i[d++]=t0-(h?.193+v*.04:.182)*r,i[d++]=e0+(_.y+I)*r,i[d++]=(_.x+P)*r):(i[d++]=js.x+P,i[d++]=js.y+I,i[d++]=o[g].center);let L=h?.56:y?.29:.25,N=p*(1-.91*w)**2*(h?1.24:.57)*(u?r:1);i[d++]=-8,i[d++]=L*(1-.42*w),i[d++]=A,i[d++]=b,i[d++]=E.r*N,i[d++]=E.g*N,i[d++]=E.b*N,i[d++]=g,i[d++]=v,i[d++]=h?13:y?15:14}}}if(d>i.length)throw new Error("Position pulse capacity exceeded");return d/An}function rm(n,t,e,i){let{x:s,y:r,r:o,pitch:a}=n0(e,i),{top:l,bottom:c,left:h,right:f}=Fd(n,t),d=t*.5/Math.tan(21*Math.PI/180),u=Math.max(.53,d*Math.max(a*.99/Math.max(32,f-h),(2*o+.29)/Math.max(32,c-l))*1.055),g=(f+h-n)*u/(2*d),x=(c+l-t)*u/(2*d);return{position:new F(t0,e0+r-.112+x,s-g),offset:new F(-u-.26,0,0)}}var Vd=.29,ei=12.02,sh=6.14,Ji=n=>Vd*(n-7.5),Fi=(n,t)=>(n-(t-1)/2)*sh/t;function Ms(n,t){let e=n.ranking[t],i=n.unembedding[n.vocab.indexOf(e.token)],s=n.final.output,r=i.map((h,f)=>h*s[f]),o=n.logits.map(h=>h/n.cfg.temperature),a=Math.max(...o),l=o.reduce((h,f)=>h+Math.exp(f-a),0),c=e.logit/n.cfg.temperature-a;return{item:e,weights:i,state:s,products:r,max:a,total:l,shifted:c,numerator:Math.exp(c)}}function om(n){let t=n.ranking.length,e=sh/t,i=16*Vd,s=new Se().setFromCenterAndSize(new F(ei,0,0),new F(.028,i,sh)),r=n.ranking.map((o,a)=>{let{item:l,products:c}=Ms(n,a);return c.map((h,f)=>({section:"Output",l:2,head:0,token:n.tokens.length-1,rank:a,key:{rank:a,channel:f},box:new Se().setFromCenterAndSize(new F(ei,Ji(f),Fi(a,t)),new F(.026,.226,e*.82)),caption:l.token+" \xB7 C"+(f+1)+" \xB7 "+h.toFixed(5)}))});return{box:s,caption:"",resolve(o){let a=(o.z+sh*.5)/e,l=(o.y+i*.5)/Vd,c=Math.floor(a),h=Math.floor(l);return Math.abs(a-c-.5)>.459||Math.abs(l-h-.5)>.459?null:r[c]?.[h]??null}}}function rh(n){let t=n.ranking.length,e=n.ranking.map((s,r)=>Ms(n,r).products),i=Math.max(1e-12,...e.flat().map(Math.abs));return e.flatMap((s,r)=>s.map((o,a)=>{let l=Math.abs(o)/i;return{value:o,rank:r,d:a,y:Ji(a),z:Fi(r,t),fraction:l,threshold:Math.cos(Math.PI*l)}}))}var Vo=8.56,Js=2.765,Hd=n=>.322/Math.max(1e-10,...n.logits.map(Math.abs));function am(n,t,e=null){let i=n>900||t<=680&&n>600||t<=460,s=t<=680,r=n>850&&!s?162:52,o=n-(i?n*.08+(s?n<=600?157:188:212):52),a=s?n<601&&t>460?130:78:n<761?188:116,l=t-(i?s?119:154:s?205:242),c=Math.min(Math.max(132,o-r)/7.82,Math.max(91,l-a)/6.82);if(e){let f=Math.min(202,Math.max(96,Math.min((o-r)/1.78,(l-a)/1.48))),d=t/(2*Math.tan(21*Math.PI/180)*f);return{target:[ei-.061,Vo+Ji(e.channel)+(a+l-t)/2/f,Fi(e.rank,19)+(n-o-r)*.5/f],offset:[-d,.001,.001]}}let h=t/(2*Math.tan(21*Math.PI/180)*c);return{target:[ei,Vo+.21+((a+l)/2-t/2)/c,(n/2-(o+r)/2)/c],offset:[-h,h*.064,h*.108]}}function cm(n,t,e){let{box:i,hit:s}=t,r="#132039",o="#344264",a="#bfddff",l="#ffd38c",c="#bc91ff",h="#60ffdc",f="#fdab4e",d="#b281ff";i(0,.13,-.119,7.24,6.14,.228,r),i(0,0,.003,6.22,4.692,.041,"#0b1427");for(let m of[-1,1]){i(m*3.63,.13,-.078,.137,6.18,.298,o),i(m*3.648,.13,.077,.029,5.83,.021,l,!0),i(0,.13+m*3.07,-.053,7.43,.086,.288,o),i(0,.13+m*3.077,.098,7.03,.014,.013,l,!0);for(let p of[-2.71,2.97])i(m*3.55,p,.067,.16,.42,.125,o),i(m*3.55,p,.138,.086,.177,.016,f,!0)}let u=(m,p,_)=>({section:"Output",rank:m,key:{rank:m,channel:p},head:0,l:2,token:n.tokens.length-1,caption:_}),g=Hd(n);n.ranking.forEach((m,p)=>{let{products:_}=Ms(n,p),y=Fi(p,n.ranking.length);for(let[M,w]of _.entries())s(y,Ji(M),.305,.277,u(p,M,m.token+" \xB7 C"+(M+1)+" \xB7 "+w.toFixed(5)),.061,.048);let v=g*Math.abs(m.logit),b=m.logit>=0?f:d,S=Js+Math.sign(m.logit)*v*.5;i(y,Js,0,.296,.018,.09,a,!0),v>1e-4&&(i(y,S,.05,.177,v,.094,new ot(b).multiplyScalar(.67),!0),i(y,2*S-Js,.061,.215,.034,.138,b,!0)),e(String(p+1),l,y,-2.522,.024,.258,.213);let E=_.map(Math.abs),T=u(p,E.indexOf(Math.max(...E)),m.token+" \xB7 Rank "+(p+1));s(y,2.767,.301,.676,T,.033,.23),s(y,-2.526,.305,.278,T,.016,.1)});let x=Math.max(...n.final.output.map(Math.abs),1e-10);n.final.output.forEach((m,p)=>{let _=Ji(p);e(String(p+1),l,-3.334,_,.023,.258,.213);let y=Math.abs(m)*.282/x;y>1e-4&&i(3.17+y*.5,_,.044,y,.12,.051,m<0?c:h,!0),s(-3.335,_,.306,.278,u(0,p,n.ranking[0].token+" \xB7 C"+(p+1)),.017,.1),s(3.306,_,.361,.278,u(0,p,"C"+(p+1)+" \xB7 state "+m.toFixed(5)),.04,.13)}),e("C",a,-3.335,2.752,.024,.269,.237),e("h",h,3.335,2.752,.024,.269,.237),e("RANK",l,-3.33,-2.526,.023,.38,.201),e("LOGITS",l,-2.09,-2.782,.024,1.04,.231),e("+ ADD",l,0,-2.782,.024,.956,.231),e("\u2212 SUBTRACT",c,2.08,-2.782,.024,1.62,.231)}function lm({fly:n,outline:t,inspect:e}){let i=p=>document.getElementById(p),s=i("wallToken"),r=i("wallChannel"),o=i("focusTerm"),a=i("inspectTerm"),l=null,c=!1,h=()=>({rank:Math.max(0,s.selectedIndex),channel:Math.max(0,r.selectedIndex)});function f(){return am(innerWidth,innerHeight,c?h():null)}function d(p=!1,_=!1){if(!l)return;let{rank:y,channel:v}=h(),{item:b,weights:S,state:E,products:T}=Ms(l,y),M=S[v].toPrecision(4)+" \xD7 "+E[v].toPrecision(4)+" = "+T[v].toPrecision(4);a.textContent=T[v].toFixed(4)+" \u2197",a.title=M,a.setAttribute("aria-label","Inspect "+b.token+", channel "+(v+1)+", "+M),o.textContent=c?"Fit wall":"Zoom",o.setAttribute("aria-pressed",String(c)),o.setAttribute("aria-label",c?"Fit the projection wall":"Zoom on the selected term"),o.title=o.getAttribute("aria-label")+" \xB7 Z",t(y,v),p&&n(f(),_)}function u(p,_,y=c,v=!1){l&&(s.selectedIndex=Math.min(l.ranking.length-1,Math.max(0,p)),r.selectedIndex=Math.min(15,Math.max(0,_)),d(y,v))}function g(p){if(!p){c=!1,l=null;return}let _=!l,y=h();if((p!==l||s.options[0]?.label!==x(0,p.ranking[0]))&&s.replaceChildren(...p.ranking.map((v,b)=>new Option(x(b,v),v.token))),l=p,_){let v=Ms(p,y.rank).products.map(Math.abs);y.channel=v.indexOf(Math.max(...v))}u(y.rank,y.channel,!1)}function x(p,_){return p+1+" \xB7 "+_.token}r.replaceChildren(...Array.from({length:16},(p,_)=>new Option("C"+(_+1),String(_))));let m=()=>d(c);return s.onchange=r.onchange=m,a.onclick=()=>e(h()),o.onclick=()=>{c=!c,d(!0)},{load:g,pose:f,highlight(){if(l){let p=h();t(p.rank,p.channel)}},selected:h,refresh:d,link(){return{wall:h(),zoom:c}},remember(p){!l||p.rank<0||(c=p.zoom,u(p.rank,p.component,!0,!0))},match(p,_){let y=h();p>=0&&_>=0&&(p!==y.rank||_!==y.channel)?u(p,_):d()},step(p,_){let y=h();u(y.rank+p,y.channel+_)}}}var Ui=[["gate","Gate","#5eb4ff"],["up","Up","#ca80ff"],["product","SiLU \xD7 Up","#46efc1"],["down","Down","#ffae66"]],$s=(n,t)=>-9.6+7*n+3.87+.676*t;function hm(n,t){let e=t*8,i=t*16,s=-1;for(let r=i;r<16+t*16;r++){let o=Math.abs(n.downWeights[e][r]*n.product[r]);o>s&&(i=r,s=o)}return{index:i,out:e}}function um(n,t,e){let i=[],s=[hm(n,0),hm(n,1)];return Ui.forEach(([r,o,a],l)=>{let c=n[r],h=c.length/2,f=Math.max(...c.map(Math.abs),1e-10);c.forEach((d,u)=>{let g=u<h?0:1,x=1-2*g,m=Math.abs(d)/f,p=.37+m*1.79,_=$s(t,l),y=(u%h-(h-1)/2)*(6.4/h),v=x>0?.935:-.56,b=v+x*p,S=l===3?.251:.233,{index:E,out:T}=s[g],M=l===3?u===T:u===E;i.push({l:t,b:l,d:u,x:_,y:(v+b)*.5,z:y,h:p,base:v,tip:b,side:x,w:S,depth:l===3?.304:.17,strength:m,value:d,token:e,tint:a,active:M,caption:o+" "+(u+1)+" \xB7 "+d.toFixed(4),key:M?{neuron:E,index:T}:l===3?32+u:u})})}),i}var ki=8,oh=Array.from({length:ki},(n,t)=>{let e=t*2*Math.PI/ki;return[Math.cos(e),Math.sin(e)]}),Gd=Math.cos(Math.PI/ki);function Ho(n,{origin:t,direction:e}){let i=(t.x-n.x)/n.w,s=t.y-n.y,r=(t.z-n.z)/n.depth,o=e.x/n.w,a=e.z/n.depth,l=0,c=1/0;if(Math.abs(e.y)<1e-12){if(Math.abs(s)>.5*n.h)return 1/0}else{let h=-s/e.y,f=.5*n.h/Math.abs(e.y);l=Math.max(0,h-f),c=h+f}for(let[h,f]of oh){let d=Gd-h*i-f*r,u=h*o+f*a;if(Math.abs(u)<1e-12){if(d<0)return 1/0}else u>0?c=Math.min(c,d/u):l=Math.max(l,d/u);if(l>c)return 1/0}return l>0?l:1/0}function dm(n,t,e){let[i,s,r]=Ui[t],o=n[i],a=Math.max(1e-10,...o.map(Math.abs)),l=(t-1.5)*1.71;return o.map((c,h)=>{let f=Math.abs(c)/a,d=.34+2.42*f,u=.52;return{b:t,d:h,value:c,tint:r,strength:f,h:d,base:u,x:t===3?l:l+(h<16?-.314:.314),z:(h%16-7.5)*.35,y:u+d*.5,tip:u+d,side:1,w:t===3?.394:.246,depth:.165,active:h===e,caption:s+" "+(h+1)+" \xB7 "+c.toFixed(4)}})}function fm({flight:n,pause:t}){let e=x=>document.getElementById(x),i=e("clearView"),s=e("focusTray"),r=e("showControls"),o=e("fillScreen"),a=e("playView"),l=document.fullscreenEnabled&&document.documentElement.requestFullscreen,c=!1;o.hidden=!l;let h=()=>!s.hidden;function f(x,m){x.title=m,x.setAttribute("aria-label",m)}function d(x=!h(),m=!1){x!==h()&&(x&&(!document.querySelector("aside").hidden||e("snapshot").open)||(document.body.classList.toggle("clear",x),s.hidden=!x,e("tip").hidden=!0,m?e("world").focus({preventScroll:!0}):document.activeElement?.blur(),x||(c&&document.fullscreenElement===document.documentElement&&document.exitFullscreen().catch(()=>{}),c=!1)))}function u(){!l||!h()||(document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().then(()=>c=!0).catch(()=>{o.hidden=!0}))}document.addEventListener("fullscreenchange",()=>{let x=!!document.fullscreenElement;x||(c=!1),o.setAttribute("aria-pressed",String(x)),f(o,x?"Leave fullscreen":"Fullscreen")}),o.onclick=u,i.onclick=x=>d(!0,!x.detail),r.onclick=x=>d(!1,!x.detail),a.onclick=()=>{t(),a.blur()},e("flyView").onclick=()=>{n(),e("flyView").blur()};function g(x,m,p){if(!h())return;a.hidden!==!x&&(a.hidden=!x),x&&a.classList.contains("resume")!==m&&(a.classList.toggle("resume",m),f(a,m?"Resume playback":"Pause playback"));let _=e("flyView");_.classList.contains("on")!==p&&(_.classList.toggle("on",p),f(_,p?"Leave flight":"Fly through"))}return{active:h,toggle:d,status:g,key(x){if(x.target.matches("input,select,textarea")||x.metaKey||x.altKey||x.ctrlKey)return!1;let m=x.key.toLowerCase();return m==="h"||h()&&m==="escape"?(x.repeat||d(!h(),!0),x.preventDefault(),!0):m==="f"&&h()&&l?(x.repeat||u(),x.preventDefault(),!0):!1}}}var ov={Input:"#27ecd3",Position:"#66caff",Normalization:"#689eff",Attention:"#24ecdb",Encoder:"#589dff","KV cache":"#589dff","Cross-attention":"#fb83ad",Residual:"#f3af5f","Feed-forward":"#c895ff",Output:"#ffd775"};function pm(n,t){let e=d=>document.getElementById(d),i=e("stepBack"),s=e("stepAhead"),r=e("speed"),o=e("scrub");for(let d of[r,o])d.addEventListener("keydown",u=>{u.altKey||u.metaKey||u.ctrlKey||!["[","]"].includes(u.key)||(u.preventDefault(),t(u.key==="["?-1:1))});let a=e("steps"),l="http://www.w3.org/2000/svg";i.onclick=()=>t(-1),s.onclick=()=>t(1),r.onchange=()=>n(Number(r.value));let c,h;function f(d){c=d,h=null;let{steps:u,startAt:g,duration:x,prefill:m}=c,p=1e3/(x+m);a.replaceChildren();for(let[_,y]of u.entries()){let v=g(_)*p,b=g(_+1)*p-v,S=document.createElementNS(l,"rect");S.setAttribute("x",v),S.setAttribute("width",Math.max(1,b-Math.min(3,.14*b))),S.setAttribute("height",7),S.setAttribute("rx",1.8),S.setAttribute("fill",ov[y.section]||"#9bfafa"),a.append(S)}}return function(d,u){if(d!==c&&f(d),h===u)return;let g=c.steps.indexOf(u);if(g<0)return;h&&a.children[c.steps.indexOf(h)].classList.remove("selected"),a.children[g].classList.add("selected"),h=u;let x=g+1+" of "+c.steps.length+" \xB7 "+u.label;o.title=x,o.setAttribute("aria-valuetext",x),i.disabled=g===0,i.title=i.disabled?"Start of pass":c.steps[g-1].label+" \xB7 [",s.disabled=g===c.steps.length-1,s.title=s.disabled?"End of pass":c.steps[g+1].label+" \xB7 ]"}}function i0(n,t){let{step:e,phase:i}=n,{tokens:s,skip:r,source:o,section:a}=e;return o?0:a==="KV cache"&&t===e.layer?r+(s.length-r)*Math.max(0,Math.min(1,i)):e.x>=-9.6+t*7+.79?s.length:r}function ah(n){let t=n.pageSize*n.pages.length;return{slots:t,depth:{32:.54,8:.31,4:.16}[n.bits],pitch:1.13/Math.max(6,t)}}function mm(n,t){let e=t.layers[n.step.layer].store,i=Math.floor(i0(n,n.step.layer));return i+"/"+t.tokens.length+" KV \xB7 "+t.reuse+" reused tokens \xB7 "+i*e.stride+"/"+e.bytes+" B"}function gm(n,t,e,i,s,r,o){let c=s-e-6,h=r-i-6;if(c<6||h<6)return null;let f=new Set([6,Math.floor(c)]),d=new Set([6,Math.floor(h)]),u=m=>f.add(Math.min(Math.floor(c),Math.max(6,Math.round(m)))),g=m=>d.add(Math.min(Math.floor(h),Math.max(6,Math.round(m))));for(let m of[0,.5,1])u(n-m*e),g(t-m*i);for(let m of o)u(Math.ceil(m.right+6)),u(Math.floor(m.left-e-6)),g(Math.ceil(m.bottom+6)),g(Math.floor(m.top-i-6));let x=(m,p,_)=>Math.max(0,p-m,m-p-_);for(let m of[40,19,8]){u(n+m),u(n-e-m),g(t+m),g(t-i-m);let p=null,_=1/0;for(let y of d){let v=o.filter(S=>y+i+6>S.top&&S.bottom+6>y),b=x(t,y,i);for(let S of f){if(v.some(R=>S+e+6>R.left&&R.right+6>S))continue;let E=x(n,S,e),T=E*E+b*b;if(T<m*m)continue;let M=S+e*.5-n,w=y+i*.5-t,A=T+.085*M*M+.035*w*w+Math.max(0,w)*1.5;A<_&&(p={left:S,top:y},_=A)}}if(p)return p}return null}function av(n,t){if(!n)return null;let e=t.projectionMatrix.clone().multiply(t.matrixWorldInverse),{min:i,max:s}=n.clone().applyMatrix4(e);return i.z<-1||s.z>1?null:{left:innerWidth*(1+i.x)*.5,right:innerWidth*(1+s.x)*.5,top:innerHeight*(1-s.y)*.5,bottom:innerHeight*(1-i.y)*.5}}function xm(n,t){let e=!1,i,s,r,o;function a(){if(e=!1,n.hidden)return;let l=[];for(let u of document.querySelectorAll("header,#map,#hud,#camera,#mini,#narrator,#prediction,aside,footer,#gatebar,#headbar,#readout,#labels button,#twins button")){let g=u.getBoundingClientRect();g.width&&g.height&&getComputedStyle(u).visibility!=="hidden"&&l.push(g)}let c=n.getBoundingClientRect(),h=u=>gm(i,s,c.width,c.height,innerWidth,innerHeight,u),f=av(r,t),d=f?h([...l,f])||!o&&h(l):h(l);n.style.visibility=d?"visible":"hidden",d&&(n.style.transform="translate3d("+d.left+"px,"+d.top+"px,0)")}return function(c,h,f,d,u=!1){if(!h){n.hidden=!0;return}n.textContent!==h&&(n.textContent=h),n.hidden=!1,n.toggleAttribute("data-tower",f),r=d,o=u,n.toggleAttribute("data-dial",o),i=c.clientX,s=c.clientY,e||(e=!0,requestAnimationFrame(a))}}var Br={checkpoint:["Trained","Initial"],architecture:["Decoder","Encoder\u2013decoder"],attention:["MHA","GQA","MQA","MLA"],position:["RoPE","Sinusoidal","None"],norm:["RMSNorm","LayerNorm"],mlp:["SwiGLU","MoE"],mask:["Causal","Window 4"],layout:["Dense","Paged"],precision:["FP32","FP8","INT8","INT4"]},cv=[3,4,5,6,7,10],ym=["Auto","All queries","Last query"];function lv({record:n,stage:t,layer:e,bridge:i,cfg:s,projected:r,entrance:o,query:a}){return n?"node/"+n:t===1&&["tokens","zoom"].includes(o)?"flight/1/"+o:t===2&&a>=0?"flight/2/dial":r&&t===8?"flight/8/logits":i?"flight/"+i+"/"+(e+1):t===0&&s.architecture===Br.architecture[1]?"flight/dual":"flight/"+t+(cv.includes(t)?"/"+(e+1):"")}function vm(n,t=!1,e=!1){let{stage:i,bridge:s,cfg:r,record:o,head:a,query:l,key:c,component:h,scope:f,scale:d}=n,u=new URLSearchParams([["view","1"]]);for(let[g,x]of Object.entries(Br))r[g]!==x[0]&&x.includes(r[g])&&u.set(g,r[g]);return r.temperature!==1&&u.set("temperature",r.temperature),d==="Linear"&&u.set("height","Linear"),f!=="Auto"&&ym.includes(f)&&u.set("beams",f),o||(n.projected&&n.wall&&(u.set("rank",n.wall.rank+1),u.set("c",n.wall.channel+1),n.zoom&&u.set("zoom","1")),(s||i===4)&&a>=0&&u.set("h",a+1),(s||i===1||i===2)&&l>=0&&u.set("q",l+1),s&&c>=0&&u.set("k",c+1),i===1&&h>=0&&u.set("c",h+1)),t&&(u.set("prompt",n.text),r.architecture===Br.architecture[1]&&u.set("source",r.source)),e&&n.angle&&u.set("pose",n.angle.map(g=>Number(g.toFixed(5))).join(",")),"#"+lv(n)+"?"+u.toString()}function hv(n){if(!n||n.length>115)return null;let t=n.split(",");if(t.length!==6||t.some(s=>!/^[-+]?\d+(\.\d+)?$/.test(s)))return null;let e=t.map(Number),i=Math.hypot(...e.slice(3));return e.some(s=>!Number.isFinite(s)||Math.abs(s)>300)||i<.64998||i>139.001?null:e}function _m(n){let t=n.indexOf("?");if(t<0||n.length>16384)return null;let e=new URLSearchParams(n.slice(t+1));if(e.get("view")!=="1")return null;let i={};for(let[l,c]of Object.entries(Br)){let h=e.get(l);i[l]=c.includes(h)?h:c[0]}let s=Number(e.get("temperature"));i.temperature=Number.isFinite(s)&&s>=.25&&s<=2.5?Math.round(s*20)/20:1;function r(l,c){let h=Number(e.get(l));return Number.isInteger(h)&&h>0&&h<=c?h-1:-1}let o=e.get("prompt"),a=e.get("source");return a!==null&&a.length<=180&&i.architecture===Br.architecture[1]&&(i.source=a),{cfg:i,head:r("h",4),query:r("q",16),key:r("k",16),component:Math.max(0,r("c",16)),rank:r("rank",19),zoom:e.get("zoom")==="1",scope:ym.includes(e.get("beams"))?e.get("beams"):"Auto",scale:e.get("height")==="Linear"?"Linear":"Root",angle:hv(e.get("pose")),text:o!==null&&o.length<=1024?o:null}}function bm(n){let t=d=>document.getElementById(d),e=t("snapshot"),i=t("snapshotUrl"),s=t("copyView"),r=t("withText"),o=t("withPose"),a=t("linkStatus"),l;function c(){let d=new URL(location.href);d.search="",d.hash=vm(l,r.checked,o.checked),i.value=d.href,s.textContent="Copy link",a.textContent=r.checked?"Anyone with this link can read the included text.":"No prompt or source text in this link."}r.onchange=c,o.onchange=c;function h(){e.close()}function f(){l=n(),o.checked=!1,o.disabled=!l.angle,r.checked=!1,r.disabled=l.text.length>1024,t("sourceNotice").textContent=r.disabled?"Prompt exceeds 1,024 characters":l.cfg.architecture==="Encoder\u2013decoder"?"Include prompt and source":"Include prompt",t("shareWhat").textContent=l.title,t("shareLimit").textContent="Includes the location and model settings. Playback and edits to the weights stay in this tab.",c(),e.showModal()}return t("share").onclick=f,t("exitShare").onclick=h,e.addEventListener("close",()=>{l=null,i.value="",r.checked=o.checked=!1}),e.addEventListener("click",d=>{if(d.target!==e)return;let u=e.getBoundingClientRect();(d.clientX<u.left||d.clientX>u.right||d.clientY<u.top||d.clientY>u.bottom)&&h()}),s.onclick=async()=>{let d=i.value;try{await navigator.clipboard.writeText(d),d===i.value&&(s.textContent="Copied")}catch{i.focus(),i.select(),a.textContent="Link selected. Copy it with the keyboard or the selection menu."}},i.onclick=()=>i.select(),{open:f,close:h}}function Mm(n){let t=n.form,e=matchMedia("(max-width: 490px), (max-height: 460px) and (max-width: 720px)"),i=document.getElementById("loop"),s=n.closest("footer"),r=document.getElementById("fps"),o=document.getElementById("run"),a=()=>document.activeElement===n;function l(){if(!a())return;n.style.height="";let u=n.scrollHeight;u>n.clientHeight&&(n.style.height=Math.min(Math.max(66,innerHeight*.21),u)+"px")}function c(){e.matches?r.before(i):o.before(i),l()}function h(){n.style.height="",n.scrollTop=n.scrollHeight,n.scrollLeft=n.scrollWidth,n.classList.toggle("tail",n.scrollLeft>0||n.scrollTop>0)}e.addEventListener("change",c),c(),s.addEventListener("pointerdown",u=>{a()&&u.button===0&&u.target.closest("button")&&u.preventDefault()}),s.addEventListener("click",u=>{a()&&u.target.closest("button")&&n.blur()},!0),n.addEventListener("focus",l),n.addEventListener("input",l),n.addEventListener("blur",h),n.addEventListener("keydown",u=>{u.isComposing||u.keyCode===229||(u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),n.blur()),u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),n.blur(),t.requestSubmit()))});function f(){let u=window.visualViewport,g=u&&a()?Math.max(0,innerHeight-u.height-u.offsetTop):0;g>1?s.style.bottom=g+7+"px":s.style.removeProperty("bottom")}n.addEventListener("focus",f),n.addEventListener("blur",f),window.visualViewport?.addEventListener("resize",f),window.visualViewport?.addEventListener("scroll",f);let d=0;return new ResizeObserver(([u])=>{d!==u.contentRect.width&&(d=u.contentRect.width,a()?l():h())}).observe(t),{settle:h}}var Qs=(...n)=>new F(...n),s0=n=>n?9.43:5.64;function ch(n,t){let e=Math.min(.94,6/n),i=Math.max(n*e,2),s=t?Math.min(2.94,2.22+.095*n):n>9?2.74:2.36,r=s0(t),o=t?.816:i*.5+s*.5+.53,a=t?-2.63:-.37,l=t?-s*.5-2.89:1.64,c=Math.max(4.08,Math.min(5.4,i));return{pitch:e,len:i,size:s,rise:r,center:o,panelX:a,mid:l,span:c}}function Wd(n,t){let{pitch:e,len:i,size:s,center:r,panelX:o,mid:a,span:l}=ch(n,t),c=[];function h(d,u,g,x,m,p){for(let _ of[d,u])for(let y of[g,x])for(let v of[m,p])c.push(Qs(_,y,v))}h(-1.62,1.47,-.884,.111,-i*.5-.32,i*.5+.11),h(-1.7,-1.28,-2.33,-.82,-l*.5-.09,l*.5+.09),h(o-.29,o+.29,a-s*.5-.35,a+s*.5+.47,r-s*.5-.15,r+s*.5+.15);let f=e*(n-1);for(let d=0;d<=16;d++){let u=d/16,g=(n===1?.46:1.5+.75*f)*Math.sin(u*Math.PI)+.072;for(let x of[-1.21,1.23])c.push(Qs(x,g,f*(u-.5)))}return c}function Sm(n,t,e,i){let s=e/i<.76,{rise:r}=ch(n,s),o=Qs(-7.97+7*t,.62+r,0),a=(s?Qs(-14.22,3.84,4.18):Qs(-11.9,3.75,5.9)).normalize(),l=i<=460?60:i<=600?e<=560?135:78:s?.12*i+99:e<1e3?152:93,c=i-(i<=460?124:i<=600?153:e<761?.02*i+168:.04*i+172),h=e>850&&i>680?174:46,f=e-(e>760?77:47);return r0(o,Wd(n,s),a,e,i,{left:h,rightEdge:f,top:l,bottom:c},8.9)}function r0(n,t,e,i,s,{left:r,rightEdge:o,top:a,bottom:l},c){let h=Qs().crossVectors(Qs(0,1,0),e).normalize(),f=Qs().crossVectors(e,h),d=.5*s/Math.tan(21*Math.PI/180);function u(p,_,y){let v=_/d,b=y/d,S=-1/0,E=1/0;for(let T of t){let M=T.dot(p),w=T.dot(e);S=Math.max(S,M+b*w),E=Math.min(E,M+v*w)}return{d:(S-E)/(b-v),shift:T=>(S+E-(b+v)*T)*.5}}let g=u(h,r-i*.5,o-i*.5),x=u(f,s*.5-l,s*.5-a),m=Math.max(c,g.d,x.d);return n.addScaledVector(h,g.shift(m)).addScaledVector(f,x.shift(m)),{position:n,offset:e.multiplyScalar(m)}}function lh(n,t){let e=n/t<.94,i=Math.max(0,Math.min(1,(440-t)/120)),s=i*i*(3-2*i),r=(e?new F(-44,65,1.2):new F(-16.92+9.42*s,30+27.5*s,36)).normalize(),o=new F(-1,0,-5.2),a=[];function l(p,_,y,v,b,S){for(let E of[p,_])for(let T of[y,v])for(let M of[b,S])a.push(new F(E,T,M).sub(o))}l(-14.72,12.53,.34,7.05,-14.43,-7.51),l(-14.45,12.3,-4.41,.4,-14.03,-7.86),l(-9.41,7.75,1.1,8.35,-6.6,-4.13),l(-14.81,16.32,-4.41,3.25,-4.29,4.53),l(-11.85,10,3,6.4,-4.29,3.72),l(12.18,16.22,1.6,5.09,-3.16,3.16);let c=t>=461&&t<=740&&n<=760?t<=600?143:202:0,h=t<=460,f=c?c+22:e&&n>=840?.128*t+158:h?67:t<=620?132:n<840?Math.max(.12*t+151,193):n<1170?140:137,d=n<761?.02*t+104:.04*t+115,u=t-(h?96:d+(e&&t>620&&!c?54:0)),g=n>=1170?171:n>850?156:n<=600?32:58,x=n-(n<=760?43:Math.max(77,.03*n+45));return{envelope:a.map(p=>p.clone().add(o)),stripY:c,...r0(o,a,r,n,t,{left:g,rightEdge:x,top:f,bottom:u},32)}}function wm(n,t){let e=document.getElementById("twins"),i=Array.from(e.querySelectorAll("button"));for(let h of i)h.onclick=()=>t(h.dataset.route);let s,r,o,a,l;function c(){let h=innerWidth,f=innerHeight,d=o,u=T=>{let M=T.project(n);return{x:(.5+M.x*.5)*h,y:(.5-M.y*.5)*f}};function g(T,M,w,A){let R=T.offsetWidth,C=T.offsetHeight;if(M=Math.round(M-R*.5),w=Math.round(w-C*.5),M<3||M+R>h-3||w<3||w+C>f-3||x.some(P=>M+R+4>P.left&&M-4<P.right&&w+C+4>P.top&&w-4<P.bottom)){T.hidden=!0;return}T.style.transform="translate3d("+M+"px,"+w+"px,0)",T.dataset.dir=A,x.push({left:M,right:M+R,top:w,bottom:w+C})}let x=["header","#hud","#map","#camera","#mini","footer"].map(T=>document.querySelector(T).getBoundingClientRect()),m=x.length,[p,_,y]=i;for(let T of i)T.hidden=!1;let v=d.map(T=>u(T.clone())),b=Math.min(...v.map(T=>T.y)),S=Math.max(...v.map(T=>T.y));function E(T){let M=1/0,w=y.offsetWidth*.5+7;for(let A of v){Math.abs(A.x-T)<=w&&(M=Math.min(M,A.y));for(let R of v)if(!(A.x>=R.x))for(let C of[T-w,T+w])C>A.x&&C<R.x&&(M=Math.min(M,A.y+(R.y-A.y)*(C-A.x)/(R.x-A.x)))}return M}if(a){let T=a,M=Math.min(126,h/2-45);g(p,h*.5-M,T,"none"),g(y,h*.5,T,"none"),g(_,h*.5+M,T,"none")}else if(h/f<.94){let T=u(new F(-1,3.2,-11)).x,M=u(new F(-1,0,0)).x;g(p,T,b-25,"down"),g(_,M,b-25,"down"),g(y,(T+M)*.5,S+28,"up")}else{let T=u(new F(-14.3,2.67,-11)),M=u(new F(-14.4,.2,0)),w=Math.min(...v.map(C=>C.x)),A=u(new F(-1,7,-5));g(p,w-62,T.y,"right"),g(_,w-62,M.y,"right");let R=A.x-.072*h;if(g(y,R,E(R)-25,"down"),p.hidden&&_.hidden&&f>=650){p.hidden=_.hidden=!1;let C=Math.max(...v.map(P=>P.x));g(p,C+62,T.y,"left"),g(_,C+62,M.y,"left")}}if(y.hidden&&f<465){y.hidden=!1;let T=Math.max(...v.map(M=>M.x));g(y,T+73,.331*f,"left")}if(i.some(T=>T.hidden)&&f>620){let T=b-24,[,M,w,A,R]=x,C=N=>N.bottom>T-22&&N.top<T+22,P=Math.max(12,C(M)?M.right+8:0,C(w)?w.right+8:0),I=Math.min(h-12,C(A)?A.left-8:h,C(R)?R.left-8:h),L=(P+I)/2;if(I-P>=320){x.length=m;for(let N of i)N.hidden=!1;g(p,L-115,T,"none"),g(y,L,T,"none"),g(_,L+115,T,"none")}}}return h=>{if(!h){e.hidden||(e.hidden=!0);return}let f=innerWidth+"x"+innerHeight;if(f!==s){s=f,l=!0;let{position:u,offset:g,envelope:x,stripY:m}=lh(innerWidth,innerHeight);r=u.add(g),o=x,a=m}let d=n.position.distanceToSquared(r)<1e-5;e.hidden===d&&(e.hidden=!d),d&&l&&(l=!1,c())}}function $i(n,t,e="Root"){let i=t[n].p/t[0].p;return{x:12.55+1.036*Math.floor(n/5),z:[0,1.36,-1.36,2.72,-2.72][n%5],height:7.1*(e==="Linear"?i:Math.sqrt(i))}}function Tm(n,t){let e=n/t<.76,i=e?Math.max(1.47,530/n):Math.max(1,770/t);return{target:[13.74,e?.09:.51,0],offset:[16.42,8.46,8.75].map(s=>s*i)}}var hh=-2.37;function uh({x:n,z:t},e,i,s){return s.set(12.025+(n-12.025)*i,-2.47+.33*Math.sin(Math.PI*i),e+(t-e)*i)}var Xd=(...n)=>new F(...n);function Em(n,t,e,i,s){let{stage:r,view:o,block:a}=e,l=innerWidth,c=innerHeight,h=l/c<.76,f=[];function d(E,T,M,w,A,R){for(let C of[E,T])for(let P of[M,w])for(let I of[A,R])f.push(Xd(C,P,I))}if(r===4&&!o){let E=Xd(-7.97+7*(a-1),.62+s0(h),0);f=Wd(t.tokens.length,h).map(T=>T.add(E))}else o==="source"?d(-14.2,12.1,0,8,-14,-8):r===8?t.ranking.forEach((E,T)=>{let{x:M,z:w,height:A}=$i(T,t.ranking,t.heightScale);d(M-.46,M+.46,-2.88,A-2,w-.57,w+.57)}):f=n.subject();if(!f?.length)return;let u=new Se().setFromPoints(f).getCenter(Xd());f.forEach(E=>E.sub(u));let g=document.getElementById("narrator").getBoundingClientRect(),x=g.left>l*.5,m=l>1100&&c>630,p=x?58:m?88:l>760?139:c<=630?69:150,_=x?c-14:g.top-14,y=x?14:m?180:l>760?57:20,v=x?g.left-16:l>760?l-74:l-20,b={left:y,rightEdge:v,top:Math.min(p,_-120),bottom:_};if(s){let E=l>600&&c<=630;l>760||E?(b.left=m?174:22,b.rightEdge=document.querySelector("aside").getBoundingClientRect().left-18,b.top=E?60:m?86:142,b.bottom=c-17):(b.left=15,b.rightEdge=l-15,b.top=60,b.bottom=c*.42-12)}let S=i.clone().normalize();return r0(u,f,S,l,c,b,r===8?13:6.8)}var tr=n=>document.getElementById(n),uv=n=>(100*n).toFixed(2)+"%",Go=ja.heldout,dv=`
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
<div id="benchmarks"><div><span>Mean loss</span><b>${Go.initial.nll.toFixed(3)} \u2192 ${Go.trained.nll.toFixed(3)}</b></div><div><span>Top choice correct</span><b>${Go.initial.correct} \u2192 ${Go.trained.correct} of ${Go.targets}</b></div></div>
<p>The full decoder learned on ${ja.train.sentences} short sentences about machines, light, time and space. These results use ${Go.sentences} separate sentences. Lower loss means the model assigned more probability to the correct next words, measured by mean negative log probability.</p>
<details><summary>Data and limitations</summary>
<p>This toy language has 20 known inputs and 19 possible outputs. \u201CIntelligence\u201D is input-only. Training ignores that target. Other inputs keep a fixed vector for each spelling.</p>
<p>During ${ja.steps} AdamW steps the decoder updated 8,304 parameters, including all three attention blocks, embeddings and output weights. The training loss used ${Math.round(100*ja.smoothing)}% label smoothing.</p>
<p>The scores above refer to the standard decoder with MHA, RoPE, RMSNorm, SwiGLU and temperature 1. Changing the settings reuses matching projections. Extra experts, routing, latent KV and the encoder and cross-attention blocks use their initial weights. You can train each output matrix further in this tab.</p>
</details></section>`;function Am(n,t,e,{change:i,example:s,inspect:r,highlight:o}){n("Compare weights",dv);let a=t.cfg.checkpoint==="Trained"?[e,t]:[t,e];for(let d of tr("bases").children){let u=d.textContent;d.setAttribute("aria-pressed",String(t.cfg.checkpoint===u)),d.onclick=()=>i(u)}tr("modelPrompt").textContent=t.tokens.join(" ");for(let d of tr("examples").children)d.onclick=()=>s(d.textContent);let l=t.tokens.filter(d=>!Za.includes(d.toLowerCase())).length,c=(t.encoder?"Encoder\u2013decoder \xB7 ":"")+t.cfg.attention+" \xB7 T "+t.cfg.temperature.toFixed(2),h=a.map(d=>d.lesson.steps);tr("basisInfo").textContent=c+(l?" \xB7 "+l+" unseen "+(l===1?"input":"inputs"):" \xB7 all inputs known")+(h.some(Boolean)?" \xB7 "+h.join(" / ")+" local updates":"");let f=t.vocab.map((d,u)=>({token:d,p:a.map(g=>g.probabilities[u]),peak:Math.max(...a.map(g=>g.probabilities[u]))})).sort((d,u)=>u.peak-d.peak);for(let{token:d,p:u}of f){let g=document.createElement("button");g.className="compareRow";let x=t.ranking.findIndex(m=>m.token===d);g.innerHTML="<span></span><span></span><span></span>",g.children[0].textContent=d,u.forEach((m,p)=>{let _=g.children[p+1];_.style.setProperty("--pct",100*m+"%"),_.textContent=uv(m),_.title=String(m)}),g.onmouseenter=()=>o(x),g.onmouseleave=()=>o(),g.onclick=()=>r(x),tr("odds").append(g)}tr("moreWords").onclick=()=>{let d=tr("odds").classList.toggle("expanded");tr("moreWords").textContent=d?"Top five \u2191":"All 19 words \u2193"}}var Qi=(...n)=>new F(...n),{smoothstep:qd}=_e,Vr=2450,Cm=3700;function fv({ranking:n,rank:t,count:e,loop:i,heightScale:s}){let{x:r,z:o,height:a}=$i(t,n,s),l=Qi(r,a-1.916,o),c=Math.min(16,e+1),h=.5*(c-1)*Math.min(.94,6/c);return new Xs(i?[l,Qi(r,a-1.02,o),Qi(13.48,5.38,3.61),Qi(6.88,6.77,4.4),Qi(-1.1,6.68,4.15),Qi(-8.2,5.65,4.08),Qi(-12.52,3.68,h+.48),Qi(-13,1.134,h)]:[l,Qi(r,a-1.17,o),Qi(r,a-.54,o)])}function Rm(n,t){let e={depthMap:t.depthMap,resolution:t.resolution,head:{value:0},alpha:{value:0},clock:t.clock},i=(u,g)=>new he({uniforms:e,depthTest:!1,depthWrite:!1,transparent:!0,blending:Qn,vertexShader:u,fragmentShader:g}),s=i(`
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
  }`),o,a,l,c,h;function f(){l&&(n.remove(l,c),l.geometry.dispose(),c.geometry.dispose(),l=c=h=a=o=null)}function d(u){f(),o=u,a=fv(u),l=new ge(new La(a,u.loop?112:8,.037,6),s);let g=new me,x=[],m=[],p=u.loop?608:54;for(let _=0;_<p;_++)x.push(...a.getPointAt(_/p).toArray()),m.push(_/p,_*.61803399%1,_*.821955%1);g.setAttribute("position",new ee(x,3)),g.setAttribute("seed",new ee(m,3)),c=new hi(g,r),l.frustumCulled=c.frustumCulled=!1,n.add(l,c),h={source:!1,focus:0,skip:0,tokens:[u.token],values:[Dd(u.token,u.cfg)]}}return u=>{if(!u||u.elapsed>(u.loop?Vr:Cm))return f(),null;u!==o&&d(u);let g=u.elapsed/(u.loop?Vr:Cm),x=qd(g,0,u.loop?1:.28),m=qd(g,0,.075)*(u.loop?1:1-qd(g,.77,1));return e.head.value=x,e.alpha.value=m,{step:h,sample:!0,pose:a.getPointAt(x),phase:g,fade:m}}}var Ni=n=>document.getElementById(n),Yd=n=>(100*n).toFixed(3)+"%";function Pm(n,t,e){let{token:i,ranking:s,rank:r,r:o,low:a,high:l,temperature:c}=n;t("How the token was sampled",`
 <div id="sampleDetail">
 <div id="actualPick"></div>
 <p>Temperature <span id="usedTemperature"></span>. Each word occupies its share of the interval from zero to one. The random draw lands in exactly one band.</p>
 <div id="cdf"></div>
 <input type="range" min="0" step="any" max="0.9999999999999999" id="probe" aria-label="Explore a random draw"/>
 <output id="probeWord"></output>
 <p>Move the slider or select a row to test another draw. This leaves the generated text unchanged.</p>
 <div id="drawActions"><button id="originalDraw">Original draw</button><button id="resumeLoop" class="primary">\u25B6 Resume</button></div>
 <div id="bands"></div></div>`),Ni("actualPick").textContent="\u201C"+i+"\u201D \xB7 rank "+(r+1)+" \xB7 "+Yd(n.p),Ni("actualPick").title="Actual draw "+o+" in ["+a+", "+l+")",Ni("usedTemperature").textContent=String(c),Ni("resumeLoop").hidden=!e,e&&(Ni("resumeLoop").onclick=e);let h=Ni("cdf"),f=Ni("probe"),d=Ni("bands"),u=0;for(let[x,m]of s.entries()){let p=x===s.length-1?1:Math.min(1,u+m.p),_=u+(p-u)/2,y=document.createElement("span");y.style.width=m.p*100+"%",y.title=m.token+" \xB7 "+Yd(m.p),h.append(y);let v=document.createElement("button");v.title="["+u+", "+p+")",v.disabled=!(u<p),v.innerHTML="<span></span><span></span><span></span>",v.children[0].textContent=x+1+"  "+m.token,v.children[1].textContent=Yd(m.p),v.children[2].textContent="\u03A3 "+p.toFixed(6),v.onclick=()=>g(_),x===r&&v.classList.add("actual"),d.append(v),u=p}function g(x){f.value=x;let m=$l(n,x);Ni("probeWord").textContent="r = "+x.toFixed(7)+" \u2192 "+m.token+`
[`+m.low.toFixed(7)+", "+m.high.toFixed(7)+")",Ni("probeWord").title=x+" in ["+m.low+", "+m.high+")",h.style.setProperty("--at",x*100+"%"),[...h.children].forEach((p,_)=>{p.classList.toggle("chosen",_===m.rank),d.children[_].setAttribute("aria-pressed",String(_===m.rank))})}f.oninput=()=>g(Math.min(1-Number.EPSILON/2,f.valueAsNumber)),Ni("originalDraw").onclick=()=>g(o),g(o)}var Kd=[3,4,5,6,7,10,"encoder","cross"],Im={1:[-12.89,.15,0,3.6,3.23,6.34],2:[-10.81,.38,0,.64,6.41,6.75],3:[-9.6,.48,0,.54,6.84,6.66],4:[-7.96,2.13,0,3.36,7.19,6.46],5:[-7.95,-2.24,2.5,3.43,2.54,2.83],6:[-6.4,.08,0,6.66,1.2,6.82],7:[-4.7,.03,0,2.96,8.34,6.48],8:[13.91,.67,0,4.16,7,6.88],9:[2.65,-3.1,4.08,4.88,1.94,1.46],10:[-3.5,-3.05,3.89,2.17,2.28,1.77],encoder:[-6.91,3.16,-11,6.51,5.72,6.39],cross:[-7.76,2.86,-5.3,3.22,5.83,5.42]};function pv(n,t){if(!Im[n])return null;let[e,i,s,...r]=Im[n];return{x:e+(Kd.includes(n)?7*t:0),y:i,z:s,size:r}}function Dm(n,t){let e={tone:{value:new ot},dimensions:{value:new F}},i=new he({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:Qn,vertexShader:`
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
    }`}),s=new ge(new _n,i);return s.renderOrder=8,s.visible=!1,n.add(s),(r,o)=>{s.visible=!!r,r&&(s.position.set(r.x,r.y,r.z),s.scale.set(...r.size),e.tone.value.set(o),e.dimensions.value.copy(s.scale)),t.locate(r)}}var Lm=n=>document.querySelector(n);function Fm({stages:n,world:t,entries:e,current:i,block:s,dual:r,leave:o,visit:a,library:l}){let c=Lm("#content"),h=n.map(([b,S,E],T)=>({stage:T,name:b,tone:E,count:e.filter(M=>M.stage===T).length}));h.push({name:"Encoder",stage:"encoder",tone:"#65ffe5"},{name:"Cross-attention",stage:"cross",tone:"#ffcb76"});let f=document.createElement("div");f.id="destinations";let d=Math.max(0,h.findIndex(b=>b.stage===i)),u=0,g=[],x=[];f.innerHTML='<div class="blockSwitch"><span>Block</span><div></div></div>';let m=f.querySelector(".blockSwitch div");for(let b=0;b<3;b++){let S=document.createElement("button");S.textContent=String(b+1),S.setAttribute("aria-label","Block "+(b+1)),S.onclick=()=>p(b),x.push(S),m.append(S)}function p(b){s=(b+3)%3,x.forEach((S,E)=>S.setAttribute("aria-pressed",String(E===s))),g.forEach(([S],E)=>{let{stage:T}=h[E];S.href="#flight/"+(r&&T===0?"dual":T)+(Kd.includes(T)?"/"+(s+1):"")}),_(d,u)}function _(b,S,E=!1){d=b,u=Math.max(0,Math.min(S,g[b].length-1));let T=g[d][u],{stage:M,tone:w}=h[d];Lm("#heading").textContent="Flight map \xB7 "+e.length,f.querySelector(".blockSwitch span").textContent=Kd.includes(M)?"Block "+(s+1):"Block";for(let A of g)A[0].parentNode.classList.toggle("highlighted",A.includes(T));if(t.locate(pv(M,s),w),E){T.focus({preventScroll:!0});let A=c.closest("aside"),R=T.getBoundingClientRect(),C=A.getBoundingClientRect(),P=f.firstChild.getBoundingClientRect().bottom;R.top<P?A.scrollTop+=R.top-P-4:R.bottom>C.bottom-4&&(A.scrollTop+=R.bottom-C.bottom+8)}}function y(b,S){let E=(d+S+h.length)%h.length;_(E,Math.max(0,u+b),!0)}for(let[b,{name:S,stage:E,count:T,tone:M}]of h.entries()){if(E==="encoder"){let C=document.createElement("small");C.textContent="Encoder\u2013decoder",f.append(C)}let w=document.createElement("div");w.className="destination",w.style.setProperty("--tone",M);let A=document.createElement("a");A.textContent=S,A.setAttribute("aria-label","Fly to "+S),E===i&&A.setAttribute("aria-current","location"),A.dataset.place=E,A.onclick=C=>{C.ctrlKey||C.shiftKey||C.altKey||C.metaKey||(C.preventDefault(),a(A.hash))};let R=[A];if(T){let C=document.createElement("button");C.textContent=T,C.title="Browse "+T+" entries",C.setAttribute("aria-label","Browse "+T+" "+S+" entries"),C.onclick=()=>l(E),R.push(C)}R.forEach((C,P)=>{C.onfocus=()=>_(b,P),C.onpointerenter=I=>{I.pointerType!=="touch"&&_(b,P)},w.append(C)}),g.push(R),f.append(w)}c.replaceChildren(f),p(s);let v=()=>{let b=innerWidth/innerHeight,S=innerWidth<=760,E=(S?new F(-10,49,17):new F(-11,32,23)).multiplyScalar(S?Math.max(1,.66/b):Math.max(.91,1.67/b));r&&E.multiplyScalar(S?1.05:1.16),t.fly(new F(0,.22,r?-4.9:.61),E)};return v(),_(d,0,!0),{view:v,end(){t.locate(null),f.remove()},key(b){let S={ArrowDown:[0,1],ArrowUp:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]};if(S[b])return y(...S[b]),!0;if(b==="[")p(s-1);else if(b==="]")p(s+1);else return!1;return!0},pad(b){if(b(1)){o();return}(b(4)||b(5))&&p(s+(b(4)?-1:1)),(b(12)||b(13))&&y(0,b(12)?-1:1),(b(14)||b(15))&&y(b(14)?-1:1,0),b(0)&&g[d][u].click()}}}function Oi(n,t,e,i,s,r=-1){let o=n.encoder,a=(t?n:o).tokens,l=o.tokens,c=a[i]===void 0?a.length-1:i,h=(t?n:o).layers[e],f=h.rows[c],d=(t?f.cross:f).heads[s],u=t?h.memory:h.cache,g=t?s:d.group,x=t?d.q:h.cache[c].Q[s],{weights:m,scores:p,value:_}=d,y=m.indexOf(Math.max(...m)),v=l[r]===void 0?y:r,b=u[v].K[g],S=u[v].V[g],E=x.map((M,w)=>M*b[w]/Math.sqrt(x.length)),T=S.map(M=>M*m[v]);return{queries:a,keys:l,q:c,h:s,k:v,group:g,Q:x,K:b,V:S,weights:m,scores:p,value:_,scaled:E,contribution:T,layer:e,cross:t,best:y}}var Ss=n=>Number(n.toPrecision(6)).toString(),km=n=>document.getElementById(n),Um=`<details id="dotTerms" hidden>
  <summary>Trace projection</summary>
  <div class="dotMath"></div>
  <table><thead><tr><th>i</th><th>Input</th><th>Weight</th><th>Product</th></tr></thead>
  <tbody></tbody></table>
  <output id="factor" hidden></output>
</details>`;function Nm(n,t,e,i,s){let r=n.source?t.encoder:t,o=Y1(r,n.layer,e,i,s),{d:a,group:l,angle:c,mate:h,direct:f,before:d,storage:u,value:g,input:x,weights:m,terms:p,reconstructed:_}=o,y=i==="Q"||_?"Head "+(l+1):i==="Latent"?"Latent":"KV group "+(l+1),v=km("dotTerms"),b=i==="Latent"?y:y+" \xB7 "+i;v.querySelector("summary").textContent=b+" \xB7 C"+(s+1)+" \xB7 "+x.length+" products";let S=v.querySelector(".dotMath");S.replaceChildren();let E=A=>{let R=document.createElement("p");R.textContent=A,S.append(R)};E("Dot product of "+(_?"stored latent channels":"normalized inputs")+" and weight row "+(a+1)+" = "+Ss(f)),c!==null&&(E("RoPE \xB7 \u03B8 = "+Ss(c)+" rad at position "+e),E(Ss(f)+" \xD7 cos \u03B8 "+(a%2?"+":"\u2212")+" ("+Ss(h)+") \xD7 sin \u03B8 = "+Ss(d))),u&&E(u+" write and read \xB7 "+Ss(d)+" \u2192 "+Ss(g)+" \xB7 \u0394 "+Ss(g-d));let T=km("factor");T.hidden=!0;let M=Math.max(1e-12,...p.map(Math.abs)),w=v.querySelector("tbody");w.replaceChildren();for(let[A,R]of p.entries()){let C=w.insertRow();for(let L of[A+1,x[A],m[A],R]){let N=C.insertCell();N.textContent=Ss(L),N.title=L,N.dataset.exact=L}let P=C.lastElementChild,I=document.createElement("button");I.textContent=P.textContent,I.style.setProperty("--bar",100*Math.abs(R)/M+"%"),I.style.setProperty("--ink",R<0?"#ff529443":"#32ffee32"),I.setAttribute("aria-label","Show full calculation for product "+(A+1)+", "+R),I.setAttribute("aria-pressed","false"),I.setAttribute("aria-controls","factor"),I.onclick=()=>{let L=I.getAttribute("aria-pressed")==="true";for(let U of w.querySelectorAll('[aria-pressed="true"]'))U.setAttribute("aria-pressed","false");if(T.hidden=L,L)return;I.setAttribute("aria-pressed","true"),T.textContent="i = "+(A+1)+" \xB7 "+x[A]+" \xD7 "+m[A]+" = "+R;let N=I.getBoundingClientRect().bottom+8-T.getBoundingClientRect().top;N>0&&(v.closest("aside").scrollTop+=N)},P.replaceChildren(I)}return i!=="Q"&&!_&&i!=="Latent"?l*4/r.groups:l}var ni=n=>document.getElementById(n),mv=`<section id="signal">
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
${Um}
<p id="stepDescription"></p>
</section>`;function gv(n,t){return n.section==="Position"&&t.position==="None"?"No positional offset or rotation is applied.":n.section==="Position"?t.position==="RoPE"?"The input is unchanged here. RoPE rotates paired channels of Q and K in each attention block.":"Each channel adds its sinusoidal offset to the embedding.":n.label.endsWith("Weighted values")?"Each row is one head\u2019s weighted sum of value vectors. Read the four rows together for the input to the output projection.":n.label.includes("Q \xB7 ")?"Four projected queries, one per row. Select K or V to inspect the vectors read by attention.":n.label.includes("Residual")?n.readout.split(" \xB7 ")[0]+" addition.":n.label.endsWith("Attention")||n.section==="Cross-attention"?"The output projection combines the four heads. This is the update before residual addition.":n.section==="Feed-forward"?"Sixteen channels after the down projection, before residual addition.":n.label==="Logits"?"Dot products with the rows of the output matrix, in vocabulary order.":n.label==="Sampling"?"Softmax of the logits divided by temperature, in vocabulary order. Sampling draws from this distribution.":n.label.endsWith("norm")||n.label.endsWith("Norm")?t.norm+" output.":n.label.endsWith("Embedding")?t.checkpoint==="Initial"?"Each distinct spelling has an initial embedding. Known words ignore case.":"The decoder learned 20 word embeddings. Unseen tokens use the initial vector for that spelling.":"Normalized encoder output for cross-attention."}function Zd(n,t,e,i,s=()=>{}){n("Live tensor",mv,!0);let r=ni("packetLane"),o=0,a;ni("priorStep").onclick=()=>t(-1),ni("nextStep").onclick=()=>t(1),ni("resumeSignal").onclick=e;function l({step:c},h,f){if(c===a)return;let d=h.indexOf(c);a=c,ni("stepName").textContent=d+1+" / "+h.length+" \xB7 "+c.label,ni("priorStep").disabled=d===0,ni("nextStep").disabled=d===h.length-1;let u=Math.max(c.focus,c.skip);i=i>=u&&i<c.tokens.length?i:c.tokens.length-1,r.replaceChildren();for(let S=u;S<c.tokens.length;S++)r.add(new Option(S+1+" \xB7 "+c.tokens[S],S));r.value=i,r.disabled=r.length<2;let g=!!c.values.length,x=ni("flowCells");x.classList.toggle("vocabulary",!g);let m=c.source?f.encoder:f,p=c.label.includes("Q \xB7 "),_="Q",y=ni("roles");y.hidden=ni("dotTerms").hidden=!p,ni("dotTerms").open=!1,y.replaceChildren();let v=(g?" Mint is nonnegative. Pink is negative.":"")+(c.skip&&c.values.length>1?" "+c.skip+" cached tokens skipped.":"");if(p)for(let S of["Q","K","V",...m.cfg.attention==="MLA"?["Latent"]:[]]){let E=document.createElement("button");E.textContent=S,E.title={Q:"Queries",K:"Keys",V:"Values",Latent:"Compressed latent channels"}[S],E.onclick=()=>{_=S,b()},y.append(E)}function b(){for(let w of y.children)w.setAttribute("aria-pressed",String(_===w.textContent));let S=p&&m.layers[c.layer].cache[i],E=_==="Q"?gv(c,f.cfg):_==="Latent"?"These four stored channels reconstruct all keys and values for this token.":{K:"Keys",V:"Values"}[_]+" as read by attention. "+(S.latent?"Each row is one reconstructed head.":"One row for each stored KV group.");ni("stepDescription").textContent=E+v+(p?" Expand the products and select a bar for full precision.":"");let T=_==="Latent"?S.latent:_!=="Q"?S[_].flat():g?c.values[i-c.focus]:c.label==="Logits"?f.logits:f.probabilities;o>=T.length&&(o=0),x.replaceChildren();let M=w=>{o=w;for(let[C,P]of Array.from(x.children).entries())P.setAttribute("aria-pressed",String(C===w));ni("datum").textContent=(g?"C"+(w+1):f.vocab[w])+" = "+T[w];let A=p?Nm(c,f,i,_,w):null,R=A===null?w:4*A+w%4;l.highlight=()=>s(c,i,R),l.highlight()};for(let[w,A]of T.entries()){let R=document.createElement("button"),C=g?"C"+(w+1):f.vocab[w];R.title=C+" = "+A,R.setAttribute("aria-label",R.title),R.dataset.value=A,R.textContent=g?A.toFixed(3):C+" "+A.toFixed(3),R.style.setProperty("--fill",A<0?"255 64 138":"31 255 209"),R.style.setProperty("--energy",.05+.26*Math.abs(Math.tanh(A))),R.onclick=()=>M(w),x.append(R)}M(o)}r.onchange=()=>{i=+r.value,b()},b()}return l}var o0={self:2.69,cross:3.15,mlp:6.22};function Om(n,t=n.tokens.length-1){let e=n.input[t],i=[];for(let[s,r]of n.layers.entries()){let a=function(l,c,h,f,d){let u=0;for(let x=1;x<f.length;x++)Math.abs(f[x])>Math.abs(f[u])&&(u=x);let g=Math.sqrt(f.reduce((x,m)=>x+m*m,0)/f.length);i.push({kind:l,l:s,token:t,name:c,color:h,channel:u,rms:g,at:-9.6+s*7+o0[l],before:e[u],update:f[u],after:d[u]}),e=d},o=r.rows[t];a("self","Self","#ffbb67",o.attention,o.selfResidual),o.cross&&a("cross","Cross","#ff7eaf",o.cross.update,o.residual),a("mlp","MLP","#bc8aff",o.down,o.output)}return i}function jd(n,t,e){let i=-12+24*n,s=(i+10.395)*Math.PI/3.5,r=Math.min(1,Math.max(0,(12-Math.abs(i))/1.42)),o=r*r*(3-2*r);return[i,.038+t*.134+.158*o*Math.sin(2*s),e*(2.5+o*(1.58-.47*Math.cos(2*s)))]}var zm=`
vec3 bypassPoint(float t,float lane,float side) {
 float x=-12.+24.*t, angle=(x+10.395)*1.795195802;
 float envelope=smoothstep(0.,1.42,12.-abs(x));
 return vec3(x,.038+lane*.134+.158*envelope*sin(angle),side*(2.5+envelope*(1.58-.47*cos(angle))));
}`;var Bm=n=>n.map(t=>(100*t).toFixed(1)+"%").join("  "),dh=(n,t)=>n==="LayerNorm"?"\u03BC "+t.mean.toFixed(4)+" \xB7 \u03C3\xB2 "+t.variance.toFixed(4):"RMS "+t.rms.toFixed(4);function a0(n,t=!1){let e=t?n.encoder:n,{tokens:i,embeddings:s,layers:r,cfg:o}=e,a=[],l=(h,f,d,u,g,x=0,m=0)=>{a.push({x:h,label:(t?"Encoder \xB7 ":"")+f,section:d,values:u,readout:g,layer:x,focus:m,source:t,tokens:i,skip:e.reuse})},c=i.join("  \xB7  ");l(-13,"Embedding","Input",s,c),l(-11.24,"Position","Position",e.input,o.position+" \xB7 "+c);for(let[h,{cache:f,rows:d,store:u}]of r.entries()){let g=-9.6+7*h,x=(y,v,...b)=>l(g+y,"Block "+(h+1)+" \xB7 "+v,...b,h),m=d.at(-1),p=o.norm,_=y=>d.map(v=>v[y]);x(0,p,"Normalization",f.map(y=>y.pre.output),dh(p,f.at(-1).pre)),x(.79,t?"Q \xB7 K \xB7 V":"Q \xB7 KV cache",t?"Encoder":"KV cache",f.map(y=>y.Q.flat()),t?"4 queries \xB7 "+e.groups+" KV groups":o.precision+" \xB7 "+u.bytes+" B \xB7 "+e.reuse+" reused tokens"),x(1.26,"Weighted values","Attention",d.map(y=>y.heads.flatMap(v=>v.value)),"Head 1 \xB7 "+Bm(m.heads[0].weights)),a.at(-1).transfer=t?"encoder":"self",x(1.72,"Attention","Attention",_("attention"),"Output projection \xB7 C1 "+m.attention[0].toFixed(4)),x(o0.self,"Residual","Residual",_("selfResidual"),"After attention \xB7 C1 "+m.selfResidual[0].toFixed(4)),m.cross&&(x(2.805,p,"Normalization",d.map(y=>y.cross.pre.output),dh(p,m.cross.pre)),x(2.92,"Cross-attention","Cross-attention",d.map(y=>y.cross.update),"Source \xB7 "+Bm(m.cross.heads[0].weights)),a.at(-1).transfer="cross",x(o0.cross,"Residual","Residual",_("residual"),"After cross-attention \xB7 C1 "+m.residual[0].toFixed(4))),x(3.42,p,"Normalization",d.map(y=>y.post.output),dh(p,m.post)),x(4.88,"Feed-forward","Feed-forward",_("down"),o.mlp+" \xB7 16 \u2192 32 \u2192 16"+(m.routing.length>1?" \xB7 Expert "+(m.expert+1):"")),x(o0.mlp,"Residual","Residual",_("output"),"After MLP \xB7 C1 "+m.output[0].toFixed(4))}if(t)l(11.3,"Source memory","Encoder",e.context,i.length+" normalized source vectors",2),a.at(-1).memory=!0;else{let h=e.ranking.slice(0,3).map(d=>d.token+" "+(100*d.p).toFixed(2)+"%").join(" \xB7 "),f=i.length-1;l(11.93,"Final norm","Output",[e.final.output],o.norm+" \xB7 "+dh(o.norm,e.final),2,f),l(13.46,"Logits","Output",[],h,2,f),l(14.87,"Sampling","Output",[],h,2,f)}return a}function yv(n,t){let e=n.length*Math.max(0,Math.min(1,t)),i=Math.min(n.length-1,Math.floor(e)),s=n[i],r=n[i+1]||s;return{step:s,x:s.x+(e-i)*(r.x-s.x),phase:e-i}}function Vm(n,t){let e=t>8e3,i=n.encoder&&!n.reuse?e?t*30/27:3200:0,s=e?.17:0,r=e?4/30:0,o=e?18/30:1,a=a0(n),l=i?a0(n,!0):[],c=[...l,...a];function h(g){let x=g<i,m=x?(g/i-r)/o:((g-i)/t-s)/(1-s);return{...yv(x?l:a,m),elapsed:g,done:g>=i+t}}function f(g){return g<l.length?(r+g/l.length*o)*i:i+t*(s+(1-s)*(g-l.length)/a.length)}function d(g){return f(Math.min(c.length-1,Math.max(0,g))+.33)}function u(g){return g<=0?0:g>=c.length?t+i:g===l.length?i:f(g)}return{steps:c,trace:h,seek:d,startAt:u,prefill:i,duration:t}}var vv=[[-15.15,16.35,-4.32,-3.48,-4.13,4.13],[-14.35,-11.23,-2,.89,-3.14,3.18],[-11.76,9.66,-2.87,4.58,-4.22,-3.99],[-10.62,9.86,-3.68,3.54,3.9,4.64],[11.31,14.76,-3.77,3.84,-3.97,3.52],[11.7,16.12,3.2,5.1,-3.28,3.28],[-9.18,7.49,2.2,4.45,-2.93,2.93]],_v=vv.flatMap(([n,t,e,i,s,r])=>[n,t].flatMap(o=>[e,i].flatMap(a=>[s,r].map(l=>[o,a,l])))),bv=.5/Math.tan(21*Math.PI/180);function Hm(n,t){let e=t*bv,i=t<=600,s=t<=740,r=(n*.5-(s?16:n*.0245+(n>850?139:36)))/e,o=(n*.5-(n<=760?n*.02+42:n*.03+52))/e,a=(t*.5-(i?131:s?184:n<=760?t*.12+99:t*.128+100))/e,l=(t*.5-(i?115:n<=760?124:160+t*.02))/e,c=Math.min(1,Math.max(0,(n/t-.433)/.467)),h=(12.2+49.45*c)*Math.PI/180,f=(45-22.71*c)*Math.PI/180,d=Math.cos(h),u=Math.sin(h),g=Math.cos(f),x=Math.sin(f),m=-1/0,p=1/0,_=-1/0,y=1/0;for(let[E,T,M]of _v){let w=d*E-u*M,A=u*E+d*M,R=x*w+g*T,C=g*w-x*T;m=Math.max(m,A-o*C),p=Math.min(p,A+r*C),_=Math.max(_,R-a*C),y=Math.min(y,R+l*C)}let v=Math.max((m-p)/(r+o),(_-y)/(a+l)),b=.5*(p+m+(r-o)*v),S=.5*(y+_+(l-a)*v);return{target:[u*b+d*x*S,g*S,d*b-u*x*S],offset:[-d*g*v,x*v,u*g*v]}}function c0(n,t){let e=n/t;if(t>=461&&n>=240&&e<.84)return Hm(n,t);let i=e<.9,s=i&&t<=460?Math.max(1,.51/e,.52+364/t):Math.max(.84,1.46/e,.56+295/t),r=[-1.6,.02,0],o=(i&&t<=460?[-39.5,24.14,3.06]:[-16.35,14.1,30.29]).map(f=>s*f);if(t<461||n<240||e>=1.16)return{target:r,offset:o};let a=Hm(n,t),l=(e-.84)/.32,c=l*l*(3-2*l),h=(f,d)=>f.map((u,g)=>u+(d[g]-u)*c);return{target:h(a.target,r),offset:h(a.offset,o)}}var pi=["Architecture","Embedding","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Training","Quantization"];function Gm(n,t){return n==="architectures"?0:n==="cache"?5:t.family==="positional"?2:n==="attention"?4:["fp8","gptq","awq"].includes(t.slug)?10:{"embeddings-tokenization":1,normalization:3,"residual-depth":6,activations:7,"ffn-moe":7,inference:8,training:9}[t.family]}var Mv=[[-12.68,-2.5,4.13,6],[-12.68,-1.45,4.13,5],[-11.42,3.43,-4.04,7],[-9.57,3.26,3.95,4,3],[-8,3.74,-4.04,6,3],[-8,-3.68,4.42,8,3],[-6.18,-1.04,3.95,3,3],[-4.6,3.86,-4.04,6,3],[14,-1.49,4.07,5],[2.65,-3.68,4.42,5],[10.5,-3.82,4,3]],Sv={attention:"attention",techniques:"techniques",cache:"kv-cache",architectures:"architectures"};function wv(n){let t=pi.map(()=>0),e=[...t];for(let[i,s]of Object.entries(n))for(let r of s)e[Gm(i,r)]++;return Object.entries(n).flatMap(([i,s])=>s.map(r=>{let o=Gm(i,r),a=i+"-"+(r.slug||r.id),[l,c,h,f,d=1]=Mv[o],u=t[o]++,g=Math.ceil(e[o]/d),x=Math.floor(u/g),m=u%g,p=h<0?-1:1,_=Math.min(g,e[o]-g*x),y=Math.ceil(_/f),v=[l+7*x+p*(m%f-(f-1)/2)*.38,c+.36*(y-1-Math.floor(m/f)),h];return{id:a,stage:o,bank:x,point:v,index:u,total:e[o],banks:d,side:p,rack:{center:[l+7*x,c+.18*(y-1),h],cols:f,rows:y},raw:r,search:(pi[o]+" "+i+" "+Object.values(r).join(" ")).toLowerCase()}}))}var Tv={attention:120,techniques:76,cache:48,architectures:12};async function Ev(n,t){for(let e=0;e<2;e++){let i=new AbortController,s=setTimeout(()=>i.abort(),6e3);try{let r=await fetch("./data/"+t+".json",{signal:i.signal,cache:e?"reload":"default"});if(!r.ok)throw Error(t+" returned HTTP "+r.status);let o=await r.json();if(!Array.isArray(o)||o.length!==Tv[n]||o.some(a=>!a?.name||!(a.slug||a.id))||new Set(o.map(a=>String(a.slug||a.id))).size!==o.length)throw Error("Incomplete "+t+" catalog");return o}catch(r){if(e)throw r}finally{clearTimeout(s)}await new Promise(r=>setTimeout(r,240))}}async function Wm(n=()=>{}){let t=0,e=!1;n(0);let i=await Promise.all(Object.entries(Sv).map(async([r,o])=>{let a=await Ev(r,o);return t+=a.length,e||n(t),[r,a]})).catch(r=>{throw e=!0,r}),s=wv(Object.fromEntries(i));if(s.length!==256||new Set(s.map(r=>r.id)).size!==256)throw Error("Incomplete atlas");return s}var Wo=n=>document.querySelector(n),Nn=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),l0=n=>String(n).normalize("NFKD").toLowerCase().replace(/\p{M}+/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim(),$d=n=>n.raw.slug||n.raw.id,Jd=n=>({architectures:"Architecture",attention:"Attention",techniques:"Technique",cache:"KV cache"})[n.id.split("-")[0]],Xm={formula:"Formula",composition:"Component ratio",complexity:"Time and memory",stateNote:"KV state",shrinks:"What shrinks",claim:"Reported result",claimX:"Reported multiplier",phase:"Phase",training:"Training requirements",tradeoff:"Tradeoff",risk:"Risks",adopters:"Adopters",usedIn:"Used in",impl:"Implementations",kernelNote:"Kernel notes",role:"Role",exactness:"Exactness",maturity:"Maturity",pattern:"Attention pattern",status:"Status",aliases:"Also known as",tags:"Explore tags",verification:"Source verification",verified:"Verified in the catalog",prominence:"Prominence",inPost:"Included in the original post"},fh=["#66e6db","#9daeff","#ffbd80","#f599be"];function Av(n){return'<div class="shares" aria-hidden="true">'+n.map((e,i)=>'<i style="flex:'+e.share+";background:"+fh[i%fh.length]+'"></i>').join("")+"</div>"+n.map((e,i)=>'<div class="portion" style="--c:'+fh[i%fh.length]+'"><span>'+Nn(e.label)+"</span><b>"+e.share+"</b></div>").join("")}function Cv(n,t){return n==="composition"?Av(t):n==="formula"?'<code class="formula" role="math">'+Nn(t)+"</code>":n==="tags"||n==="aliases"?t.map(e=>'<button type="button" data-tag="'+Nn(e)+'">'+Nn(e)+"</button>").join(""):n==="claimX"?Nn(t)+"\xD7":typeof t=="boolean"?t?"Yes":"No":Nn(t)}function Rv(n,t,e){if(!t)return 0;let{name:i,slug:s,terms:r,aliases:o,compact:a}=n;return s===t||i===t?500:o.includes(t)?450:a===t.replaceAll(" ","")?410:e.every(l=>r.includes(l))?(i.startsWith(t)?180:i.includes(t)?110:0)+(s.startsWith(t)?90:s.includes(t)?60:0)+(e.every(l=>i.includes(l))?35:0):-1}function Pv(n,t){let e=n.raw,i=t.raw;return $d(n)===$d(t)?1e3:e.sourceUrl===i.sourceUrl?900:(e.tags||[]).filter(r=>i.tags?.includes(r)).length*16+(e.family===i.family?12:0)+(n.stage===t.stage?4:0)+(e.pattern&&e.pattern===i.pattern?5:0)}function Qd(n){return"#flight/"+n.stage+(n.banks>1?"/"+(n.bank+1):"")}function qm(n,t,{panel:e,close:i,highlight:s}){let r=pi.map((f,d)=>n.filter(u=>u.stage===d)),o=n.map(f=>{let d=f.raw,u=l0(d.name);return{entry:f,name:u,compact:u.replaceAll(" ",""),slug:l0($d(f)),aliases:(d.aliases||[]).map(l0),terms:l0(f.search+" "+JSON.stringify(d.composition||[]))}}),a=new Map(n.map(f=>[f.id,f]));function l(f){let d=pi[f.stage]+(Jd(f)===pi[f.stage]?"":" / "+Jd(f));return'<a class="result" style="--c:'+t[f.stage][2]+'" href="#node/'+f.id+'">'+Nn(f.raw.name)+"<small>"+Nn(d)+" \xB7 "+Nn(f.raw.family)+" \xB7 "+f.raw.year+"</small></a>"}function c(f=-1,d=""){i(),e("Search atlas",'<input type="search" id="query" placeholder="Name, formula, family\u2026" aria-label="Search entries" autocomplete="off" aria-controls="matches"><select id="district" aria-label="District"><option value="-1">All districts</option>'+pi.map((p,_)=>'<option value="'+_+'">'+p+" \xB7 "+r[_].length+"</option>").join("")+'</select><p id="total" aria-live="polite"></p><div id="matches"></div>');let u=Wo("#query"),g=Wo("#district"),x=Wo("#matches");u.value=d,g.value=f;function m(){s(null);let p=l0(u.value),_=p.split(" "),y=o.filter(({entry:v})=>g.value==="-1"||v.stage===+g.value).map(v=>({e:v.entry,score:Rv(v,p,_)})).filter(v=>v.score>=0).sort((v,b)=>b.score-v.score);x.innerHTML=y.map(({e:v})=>l(v)).join("")||'<p>No stations match these terms.</p><button id="resetFilter">Clear filters</button>',y.length||(Wo("#resetFilter").onclick=()=>c()),Wo("#total").textContent=y.length+" of "+n.length+" entries"}u.oninput=g.onchange=m,m(),u.focus(),d&&u.select(),u.onkeydown=p=>{p.key==="Enter"&&x.querySelector("a")?.click(),p.key==="ArrowDown"&&(p.preventDefault(),x.querySelector("a")?.focus())},x.onkeydown=p=>{if(!["ArrowDown","ArrowUp"].includes(p.key))return;p.preventDefault(),p.stopPropagation();let _=p.key==="ArrowDown"?p.target.nextElementSibling:p.target.previousElementSibling;_?_.focus():p.key==="ArrowUp"&&u.focus()},x.onfocusin=x.onpointerover=p=>{let _=p.target.closest("a");_&&s(a.get(_.hash.slice(6)))},x.onfocusout=x.onpointerleave=()=>s(null)}function h(f){let{raw:d,stage:u,bank:g,banks:x}=f,m=r[u],p=t[u][2],_=pi[u]+(x>1?" / Block "+(g+1):""),y=M=>"#node/"+m[(f.index+M+m.length)%m.length].id,v=Jd(f),b=(v===pi[u]?"":v+" \xB7 ")+d.family+" \xB7 "+d.year,S='<div class="neighbors"><a href="'+y(-1)+'" aria-label="Previous station">\u2190</a><span>'+(f.index+1)+" / "+m.length+'</span><a href="'+y(1)+'" aria-label="Next station">\u2192</a><button id="nearby">Browse '+pi[u]+"</button></div>",E=Object.keys(Xm).filter(M=>d[M]!=null&&String(d[M])!=="").map(M=>"<dt>"+Xm[M]+'</dt><dd data-field="'+M+'">'+Cv(M,d[M])+"</dd>").join(""),T=n.filter(M=>M!==f).map(M=>({other:M,score:Pv(f,M)})).filter(M=>M.score>0).sort((M,w)=>w.score-M.score).slice(0,3);e(_,'<article class="entry" style="--tone:'+p+'">'+S+'<div class="stamp">'+Nn(b)+"</div><h2>"+Nn(d.name)+'</h2><p class="intro">'+Nn(d.mechanism||d.tagline)+'</p><div id="nodeActions"><a class="button" href="'+Qd(f)+'">Fly to '+(u?t[u][0]:"stack")+" \u2197</a></div><dl>"+E+'</dl><a class="source" target="_blank" rel="noopener" href="'+Nn(d.sourceUrl)+'">'+Nn(d.sourceLabel)+' \u2197</a><h3>Related stations</h3><div id="related">'+T.map(({other:M})=>l(M)).join("")+'</div><details id="source-record"><summary>Original record</summary><pre>'+Nn(JSON.stringify(d))+"</pre></details></article>"),Wo("#nearby").onclick=()=>c(u);for(let M of document.querySelectorAll("[data-tag]"))M.onclick=()=>c(-1,M.dataset.tag)}return{open:h,search:c}}function Ym(n,t,e){let{point:i,side:s,rack:r}=n,o=t<=760,a=o?10:t>=1210?190:18,l=o?t-10:t*.98-420,c=o?64:96,h=o?e*.42:e-(e<490?110:149),f=e/(2*Math.tan(21*Math.PI/180)),d=i[2]+s*.19,u=o||l-a<468||h-c<290,g=u?i:r.center,x=Math.min((l-a)/(.38*r.cols+.28),(h-c)/(.36*r.rows+.25)),m=u?Math.max(160,Math.min(278,e*.31)):Math.max(177,Math.min(290,x)),p=f/m,_=-.136+s*(i[0]-g[0])*.075,y=.102+(i[1]-g[1])*.06,[v,b,S,E]=[Math.sin(_),Math.cos(_),Math.sin(y),Math.cos(y)],T=(t-a-l)*.5/m,M=(c+h-e)*.5/m;return{target:[g[0]+s*(b*T-S*v*M),g[1]+E*M,d-s*(v*T+S*b*M)],offset:[s*v*E*p,S*p,s*b*E*p]}}function Km(n,t){let e=Math.max(...n);return e+Math.log(n.reduce((s,r)=>s+Math.exp(r-e),0))-En(n,t)}function Iv(n,t,e=.1,i="SGD"){let s=n.final.output,r=i==="Smooth 0.1"?.1:0,o=n.vocab.map((x,m)=>r/n.vocab.length+(m===t?1-r:0)),a=zr(n.logits),l=a.map((x,m)=>x-o[m]),c=l.map(x=>s.map(m=>x*m)),h=Math.sqrt(c.reduce((x,m)=>x+En(m,m),0)),f=i==="Clip 1.0"&&h>1?1/h:1,d=n.unembedding.map((x,m)=>x.map((p,_)=>p-e*f*c[m][_])),u=d.map(x=>En(x,s)),g=zr(u);return{target:t,rate:e,method:i,labels:o,current:a,delta:l,gradient:c,magnitude:h,clip:f,weights:d,logits:u,next:g,before:Km(n.logits,o),after:Km(u,o)}}function Zm(){let n=new Map,t=new WeakMap,e={target:5,method:"SGD",rate:.1};function i(r){t.has(r)||t.set(r,r.unembedding);let{weights:o,steps:a}=n.get(r.cfg.checkpoint)??{weights:null,steps:0};return r.unembedding=o??t.get(r),r.logits=r.unembedding.map(l=>En(l,r.final.output)),Object.assign(r,Ja(r,r.cfg.temperature)),r.lesson={...Iv(r,e.target,e.rate,e.method),steps:a},r}function s(r,o){return o==="step"?n.set(r.cfg.checkpoint,{weights:r.lesson.weights,steps:r.lesson.steps+1}):o==="reset"?n.delete(r.cfg.checkpoint):e={...e,...o},i(r)}return{attach:i,change:s}}function ph(n,t,e,i=!1){let{lesson:s}=t;n.replaceChildren();let r=(a,l,c,h,f=d=>d)=>{let d=document.createElement("select");d.setAttribute("aria-label",a),d.id=(i?"learn-":"train-")+l,c.forEach((u,g)=>d.add(new Option(f(u),g))),d.selectedIndex=h,d.onchange=()=>e({[l]:l==="target"?d.selectedIndex:c[d.selectedIndex]}),n.append(d)};if(r("Target word","target",t.vocab,s.target,a=>"\u2192 "+a),i){let a=["SGD","Smooth 0.1","Clip 1.0"];r("Update rule","method",a,a.indexOf(s.method));let l=[.01,.05,.1,.2];r("Learning rate","rate",l,l.indexOf(s.rate),c=>"\u03B7 "+c)}let o=(a,l)=>{let c=document.createElement("button");c.type="button",c.id=(i?"learn-":"train-")+a,c.textContent=l,a==="step"&&(c.className="teach"),a==="reset"&&(c.disabled=s.steps===0),c.onclick=()=>e(a),n.append(c)};o("step","Train \xD71"),o("reset","Reset")}function jm(n,t){let{target:e,labels:i,current:s,next:r,gradient:o,delta:a,method:l,steps:c,before:h,after:f,clip:d,magnitude:u,rate:g,weights:x}=n.lesson,m=_=>_.toFixed(5),p=_=>(100*_).toFixed(3)+"%";return"<dt>Step "+c+" \xB7 target \u201C"+n.vocab[e]+'\u201D</dt><dd id="loss">Loss '+m(h)+" \u2192 "+m(f)+"<br>Probability "+p(s[e])+" \u2192 "+p(r[e])+'</dd><dd id="trainingControls"></dd><dd>This previews one update to the output matrix at temperature 1. Train \xD71 applies it to future predictions in this tab. Reset restores this checkpoint. Reload clears your updates to both checkpoints.</dd><dt>Target logit gradient</dt><dd>p \u2212 y = '+m(s[e])+" \u2212 "+m(i[e])+" = "+m(a[e])+"</dd><dt>Cross-entropy \xB7 \u2212\u03A3 y log p</dt><dd>"+(l==="Smooth 0.1"?"Mix the target with 10% uniform probability. ":"")+"\u2016\u2207W\u2016 = "+m(u)+(l==="Clip 1.0"?" \xB7 clip factor "+m(d):"")+"<br>W\u2032 = W \u2212 "+g+" \xD7 "+m(d)+" \xD7 \u2207W</dd>"+t("Label distribution",i,e)+t("Current softmax",s,e)+t("\u2202L / \u2202logits",a,e)+t("Hidden state",n.final.output)+t("\u2202L / \u2202W \xB7 target row",o[e])+t("Current weights",n.unembedding[e])+t("Weights after step",x[e])+t("Next softmax",r,e)}var mh=n=>new Xs(n.map(t=>new F(...t)),!1,"catmullrom",.5),Jm=mh([[-22,10,19],[-22,7,13],[-21,6,8],[-19,4.9,5],[-17.3,3.2,3.1],[-15.3,1.7,1.3],[-13.2,1.06,.3],[-11.42,.6,.17],[-10,.41,.16],[-8.3,.397,.14],[-6.6,.395,.08],[-4.85,.396,.06],[-3.1,.399,.1],[-1.5,.4,.18],[-.82,.39,.67],[-.84,.39,2.2],[-.88,.52,4.46],[-.68,1.42,6.8],[.26,3.08,8.36],[1.42,5,9.03],[3.14,7,8.82],[5.05,8,8.1],[7.32,8,7.9],[9.87,7.6,8.33],[12.6,7.2,9.59],[15.2,6.6,10],[17.5,6.27,9.83],[19,6,9]]),$m=mh([[-13,0,0],[-13,.05,0],[-13,.15,0],[-13,.3,0],[-12.8,.42,0],[-12,.44,0],[-10.4,.4,.1],[-8,.42,.14],[-6.1,.4,.14],[-4.4,.4,.18],[-3,.41,.18],[-1.7,.41,.21],[.13,.4,.15],[1.6,.4,.12],[2.3,.41,.15],[2.55,.43,.35],[2.36,.6,1],[2.15,.88,1.4],[2.17,1,1.6],[2.6,1.3,1.6],[3.9,1.38,1.38],[6,1.5,.73],[7.7,1.47,.36],[9.65,1.3,.15],[12,1.3,0],[13.6,1.32,0],[13.77,1.24,0],[13.8,1.18,0]]),Lv=mh([[-29,23,8],[-26,19,3],[-23,14,-1.5],[-20,10,-4.6],[-18,8.7,-6.12],[-16.27,9.12,-6.41],[-14.4,9.65,-6.35],[-12.77,10.1,-6.11],[-11.36,10.67,-6.27],[-9.9,10.96,-6.82],[-8.46,10.86,-7.65],[-6.98,10.28,-8.34],[-5.76,9.62,-8.98],[-4.45,9.37,-9.66],[-2.87,9.14,-10.17],[-1.11,9.22,-10.01],[.67,9.54,-9.42],[2.56,10.27,-8.65],[4.52,11.25,-7.11],[6.78,12.03,-5.91],[9.28,12.18,-4.63],[11.71,11.52,-3.72],[13.46,11.28,-2.02],[14.1,11.67,.8],[12.2,14.3,5.6],[7.34,17,11.65],[.04,18.4,17.26],[-8.43,17.96,21.35],[-15.61,16.12,23.2],[-20.15,13.19,22.14],...Jm.points.map(n=>n.toArray())]),Dv=mh([[-9.6,2.7,-10],[-11.05,2.9,-10.5],[-12.2,3.12,-11],[-13.2,3.71,-11],[-12.7,4.07,-11],[-11.07,4.52,-11],[-9.17,4.91,-11],[-7.98,5.22,-11],[-6.8,5.25,-11],[-5.27,5.24,-11],[-3.66,5.25,-11],[-2.33,5.25,-11],[-1.23,5.26,-11],[-.26,5.26,-11],[1.05,5.26,-11],[2.8,5.28,-11],[4.27,5.29,-11],[5.29,5.31,-11],[6.21,5.36,-11],[7.66,5.82,-11],[9.36,6.87,-11],[10.76,7.29,-11],[11.23,7.37,-11],[10.51,6.73,-10.7],[7.7,5.16,-9.34],[4.35,3.97,-7.1],[.15,3.22,-5.4],[-4.56,2.42,-3.7],[-8.97,1.13,-1.77],[-12.12,.33,-.53],...$m.points.map(n=>n.toArray())]),Fv=n=>n*n*(3-2*n);function Qm(n,t,e,i,s,r,o){let a=Math.min(1,Math.max(0,t/(e+i))),l=Fv(Math.min(1,t*6/e)),c=(i?Dv:$m).getPoint(a),h=(i?Lv:Jm).getPoint(a);if(i){let f=30*t/i,d=_e.smoothstep(f,0,3.65)*(1-_e.smoothstep(f,22,26)),u=Math.hypot(.83,.5*(.641+(s-1)*Math.min(.86,5/s))),g=_e.clamp(1-2*(o<465?119:177)/o,.3,.7),x=Math.tan(21*Math.PI/180),m=Math.max((u+.61)/(x*r)+1.17,(u+.18)/(x*g)+.64),p=h.distanceTo(c),_=m-p,y=.5*(_+Math.hypot(_,.84));h.sub(c).setLength(p+y*d).add(c)}if(l<1){let f=new Pi().setFromVector3(n.eye.clone().sub(n.center)),d=new Pi().setFromVector3(h.clone().sub(c)),u=-Math.PI/4,g=2*Math.PI;f.theta+=g*Math.round((u-f.theta)/g),c.lerp(n.center,1-l),h.setFromSphericalCoords(_e.lerp(f.radius,d.radius,l),_e.lerp(f.phi,d.phi,l),_e.lerp(f.theta,d.theta,l)).add(c)}return{to:c,eye:h}}function t2(n){let t,{camera:e,controls:i}=n;function s(){n.interrupt(),i.enableDamping=!1,i.update(),i.enableDamping=!0,t={eye:e.position.clone(),center:i.target.clone()}}function r(a,l,c,h){if(!t)return;let{to:f,eye:d}=Qm(t,a,l,c,h,e.aspect,innerHeight);i.target.copy(f),e.position.copy(d)}function o(){t=null}return{begin:s,update:r,end:o,active:()=>!!t}}var{atan2:xh,PI:e2,abs:kv,max:gh,min:tf,sin:h0,cos:ef,hypot:Uv}=Math,n2=({x:n,y:t,z:e})=>xh(t,Uv(n,e));function Nv(n){if(n<=0)return 0;if(n>=1)return 1;let t=n>.5?1-n:n,e=t<1/3?.75*(t-h0(3*e2*t)/(3*e2)):1.5*t-.25;return n>.5?1-e:e}function i2(n,t,e,i,s){let r=t.clone(),o=e.clone(),a=n.clone(),l=a.clone().sub(r),c=i.clone(),h=xh(l.x,l.z),f=xh(i.x,i.z)-h,d=xh(h0(f),ef(f)),u=n2(l),g=n2(c),x=l.length(),m=c.length(),p=r.distanceTo(o),_=h0(.5*kv(d)),y=gh(0,tf(1.34-gh(u,g),.21,p*.007+.128*_)),v=gh(0,tf(s-gh(x,m),5,p*.125+tf(x,m)*.115*_)),b=new F;return(S,E,T)=>{if(S<=0){T.copy(r),E.copy(a);return}if(S>=1){T.copy(o),E.copy(o).add(c);return}let M=Nv(S),w=4*M*(1-M),A=h+d*M,R=u+(g-u)*M+y*w,C=x+(m-x)*M+v*w,P=ef(R)*C;b.set(h0(A)*P,h0(R)*C,ef(A)*P),T.lerpVectors(r,o,M),E.copy(T).add(b)}}function s2(n){return new he({uniforms:{brightness:{value:.019},density:{value:n.density},atmosphere:{value:n.color}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`
  varying vec3 pigment;
  varying vec2 local;
  varying float tint;
  uniform float density;
  void main(){
   vec4 pos=instanceMatrix*vec4(position,1.);
   vec4 eye=modelViewMatrix*pos;
   gl_Position=projectionMatrix*eye;
   pigment=instanceColor;
   if(instanceColor.r<0.){
     if(normal.x>-.5)gl_Position=vec4(2.,2.,2.,1.);
     local=position.zy*vec2(6.65,1.938);
     vec3 delta=cameraPosition-pos.xyz;
     float f=clamp(-delta.x*.19,0.,1.);
     tint=smoothstep(.0,.69,f)*(1.-.69*smoothstep(10.,28.,length(delta)));
   }else{
     local=vec2(0.);
     tint=density*eye.z;
   }
  }`,fragmentShader:`
  varying vec3 pigment;
  varying vec2 local;
  varying float tint;
  uniform float brightness;
  uniform vec3 atmosphere;
  void main(){
   if(pigment.r>=0.){
     gl_FragColor=vec4(brightness*mix(atmosphere,pigment,exp(-tint*tint)),0.);
     return;
   }
   vec2 d=vec2(3.325,.969)-abs(local);
   float bevel=min(min(d.x,d.y),.707*(d.x+d.y-.178));
   float px=clamp(fwidth(bevel)*.71,.002,.08);
   float film=smoothstep(-px,px,bevel);
   float line=(1.-smoothstep(.006-px,.006+px,abs(bevel-.045)))*min(1.,.011/px);
   vec3 base=vec3(.004,.015,.032);
   base+=vec3(.018,.034,.061)*(1.-smoothstep(-.968,1.44,local.y));
   base+=vec3(.13,.289,.45)*line;
   float alpha=tint*film*.854;
   gl_FragColor=vec4(base*alpha,alpha);
  }`})}function r2(n,t){n(-10.144,js.y,0,.002,1.938,6.65,new ot(-1,0,0),t)}var Ov=new ot("#76ffd8"),nf=new ot("#ae7aff"),o2=new ot("#ffac44"),zv=new ot("#ffd171");function a2(n){let t=n.final.output,e=Math.max(1e-10,...t.map(Math.abs)),i=Hd(n);return{state:t.map((s,r)=>({d:r,y:Ji(r),value:s,energy:Math.abs(s)/e})),tiles:rh(n),ports:n.ranking.map(({logit:s,p:r},o)=>({xz:$i(o,n.ranking,n.heightScale),port:Fi(o,n.ranking.length),top:Js+i*s,logit:s,weight:Math.abs(s)*i/.322,p:r,fraction:r/n.ranking[0].p}))}}var ts=new F;function c2({step:n,phase:t},e,i,s=0){if(n.source||n.section!=="Output")return 0;let r=s>0,o=ei-(r?.148*s:0),a=0;function l(y,v,b,S,E,T,M,w,A,R,C,P,I){if(!R)return;let L=Math.sqrt(R),N=P*L*(1-.79*S)**2;i[a++]=y,i[a++]=v,i[a++]=b,i[a++]=-8,i[a++]=I*(1-.39*S)*(.57+.43*L),i[a++]=E,i[a++]=A,i[a++]=C.r*N,i[a++]=C.g*N,i[a++]=C.b*N,i[a++]=T,i[a++]=M,i[a++]=w}let{state:c,tiles:h,ports:f}=e,d=n.label==="Final norm",u=n.label==="Logits",g=u&&t<.66,x=g?t/.66:u?(t-.66)/.34:t,m=Math.max(0,Math.min(1,12*x,12*(1-x))),p=r?Vo:0,_=r?s:1;for(let y=0;y<sn;y++){let v=y/(sn-1),b=x-v*(g?.076:.146);if(b<0)break;if(d)for(let{d:S,y:E,value:T,energy:M}of c)l(o,p+E*_,(3.17+.282*M)*(1-2*b)*_,v,b,-1,S,4,T,M,T<0?nf:Ov,1.28*m,.589);else if(g)for(let{rank:S,d:E,y:T,z:M,fraction:w,value:A}of h){let R=r?Js:-2.47,C=.73*m*(1-.91*b*b);l(o,p+(T+(R-T)*b)*_,M*_,v,b,S,E,5,A,w,A<0?nf:o2,C,.344)}else if(u||n.label==="Sampling")for(let S=0;S<f.length;S++){let{xz:E,port:T,top:M,logit:w,weight:A,p:R,fraction:C}=f[S];u?(r?ts.set(o,p+_*(Js+(M-Js)*b),T*_):uh(E,T,b,ts),l(ts.x,ts.y,ts.z,v,b,S,-1,6,w,A,w<0?nf:o2,1.61*m,.643)):(r?ts.set(o,p-2.52*_,(T+.136*(2*b-1))*_):ts.set(E.x+.375,hh+E.height*b,E.z),l(ts.x,ts.y,ts.z,v,b,S,-1,7,R,C,zv,1.57*m,.777))}}if(a>i.length)throw new Error("Output pulse capacity exceeded");return a/An}function l2(n){return/SwiftShader|llvmpipe|softpipe/i.test(n)?"software":/^(Apple GPU|Generic GPU|WebKit WebGL|WebGL)$/i.test(n)?"generic":"hardware"}function h2(n){let t=n.getParameter(n.RENDERER);if(t&&t!=="WebKit WebGL")return l2(t);let e=n.getExtension("WEBGL_debug_renderer_info");return e?l2(n.getParameter(e.UNMASKED_RENDERER_WEBGL)):"hardware"}function u2(){let n=null,t=0,e=0,i=0,s=0,r=1/0,o=()=>{t=e=i=s=0,r=1/0};return(a,l)=>{let c=n===null?0:a-n;if(n=l?a:null,!l||c<3||c>500)return o(),!1;if(s=Math.max(s,c),r=Math.min(r,c),i+=c,t++,c>23&&e++,t<12)return!1;let h=i/t>20.5&&e>=4&&(s>39||s-r>6);return o(),h}}var Hr=(...n)=>new F(...n);function ii(n,t,e=0,i=0){return(s,r=Hr())=>(r.copy(n).lerp(t,s),r.y+=e*4*s*(1-s),i&&(r.z+=i*Math.sin(s*Math.PI)),r)}var d2=n=>n/(1+Math.exp(-n));function Xn(n,t,e,i,s,r=0,o){return{b:n.b,d:n.d,value:t,tint:new ot(n.tint),point:e,start:i,end:s,kind:r,active:n.active,key:n.key,caption:o??n.caption,energy:Math.sqrt(Math.tanh(Math.abs(t)))}}function f2(n,t,e){let i=n.routing.length>1,s=[];if(i){let r=n.expert,o=n.routing[r];for(let a of[0,1]){let l=ii(Hr($s(t,r),3.59,3.322),Hr($s(t,a),.984,3.322),0,.19);s.push(Xn({b:a,d:r,tint:"#ffc15f",active:!0,key:-1},o,l,0,.167,3,"Expert "+(r+1)+" \xB7 "+(100*o).toFixed(2)+"%"))}}for(let r of e){let{x:o,base:a,tip:l,z:c,w:h,b:f}=r,d=(x,m=Hr())=>{let p=(f<2?x:1-x)*1.1;return m.set(o-.96*h*Math.min(1,Math.max(0,11-10*p)),a+(l-a)*Math.min(p,1),c)},[u,g]=f<2?[i?.167:0,.332]:f===2?[.519,.7]:[.822,1];s.push(Xn(r,r.value,d,u,g))}for(let r of[1,-1]){let o=e.filter(x=>x.active&&x.side===r),a=r>0?3.285:-2.787,l=o.map(x=>Hr(x.x,a,x.z));o.forEach((x,m)=>{let p=Hr(x.x,x.tip,x.z);s.push(Xn(x,x.value,m<2?ii(p,l[m]):ii(l[m],p),m<2?.332:m===2?.493:.786,m<2?.389:m===2?.519:.822,1))});let[c,h,f,d]=o,u=f.value*n.downWeights[d.d][f.d]*n.routing[n.expert],g="N"+(f.d+1)+" \u2192 C"+(d.d+1)+" \xB7 ";s.push(Xn(c,d2(c.value),ii(l[0],l[2],r>0?.423:-.104),.389,.493,2,"SiLU \xB7 "+d2(c.value).toFixed(4))),s.push(Xn(h,h.value,ii(l[1],l[2],r>0?.161:-.045),.389,.493,2)),s.push(Xn(f,u,ii(l[2],l[3],r>0?.35:-.11),.57,.786,2,g+u.toFixed(4)))}return s}var yh=Hr();function p2(n,t,e,i){let{step:s,phase:r}=n;if(s.source&&!i||s.section!=="Feed-forward"||s.skip>=s.tokens.length)return 0;let o=0,a=s.source?i:t;for(let{start:l,end:c,b:h,d:f,kind:d,value:u,point:g,tint:x,energy:m,active:p}of a[s.layer]){let _=(r-l)/(c-l);if(_<0||_>=1||m===0)continue;let y=d!==0||p,v=y?.196:.145;for(let b=0;b<sn;b++){let S=b/(sn-1),E=_-S*v;if(E<0)break;g(E,yh);let T=Math.min(1,_*10,(1-_)*10),M=(y?1.37:.638)*m*T*(1-.81*S)**2;e[o++]=yh.x,e[o++]=yh.y,e[o++]=yh.z,e[o++]=-8,e[o++]=(y?.78:.425)*(1-.345*S)*(.63+.37*m),e[o++]=E,e[o++]=u,e[o++]=x.r*M,e[o++]=x.g*M,e[o++]=x.b*M,e[o++]=h,e[o++]=f,e[o++]=d}}if(o>e.length)throw new Error("Feed-forward pulse capacity exceeded");return o/An}function g2(){return new he({vertexShader:`
 attribute vec4 charge;
 attribute vec3 pigment;
 varying vec4 data;
 varying vec3 tint,shell;
 varying vec2 f;
 void main(){
   data=charge;f=uv;tint=pigment;
   vec3 eye=normalize(cameraPosition-(modelMatrix*vec4(position,1.)).xyz);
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
     vec3 rim=mix(tube,vec3(1.,.035,.142),negative);
     c=mix(shell*.83,tube,disc)+rim*band(r-.81,.077,scale)*.87;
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
 }`})}var m2=Array.from({length:ki},(n,t)=>{let e=(t-.5)*Math.PI*2/ki;return[Math.cos(e),Math.sin(e)]});function vh(n,t,e){let i=[],s=[],r=[],o=[],a=[],l=[],c=[];for(let{x:f,y:d,z:u,h:g,w:x,depth:m,side:p,strength:_,tint:y,value:v,active:b}of n){let S=new ot(y),E=[],T=i.length/3,M=d-.5*g,w=d+.5*g,A=(C,P,I,L,N,U)=>{i.push(f+x*C,d+g*I*.5,u+P*m),a.push(S.r,S.g,S.b),o.push(_,v<0?1:0,+b,U),r.push(...L),s.push(...N)},R=l.length;for(let C=0;C<=ki;C++){let[P,I]=m2[C%ki],L=new F(P/x,0,I/m).normalize().toArray();for(let U of[-1,1])A(P,I,U,L,[C,U===p?g:0],g);if(C===ki)break;let N=T+2*C;if(l.push(N,N+1,N+2,N+2,N+1,N+3),e){let U=oh[C][0]/x,B=oh[C][1]/m;E.push([U,B,Gd-.063*Math.hypot(U,B)])}}for(let C of[-1,1]){let P=i.length/3;for(let[I,L]of m2)A(I,L,C,[0,C,0],[I,L],-1);for(let I=1;I<ki-1;I++)C>0?l.push(P,P+I+1,P+I):l.push(P,P+I,P+I+1)}e&&c.push({x:f,z:u,bottom:M,top:w,end:E,start:R,bounds:new Se(new F(f-x,M,u-m),new F(f+x,w,u+m))})}let h=new me;for(let[f,d,u]of[["position",i,3],["normal",r,3],["charge",o,4],["pigment",a,3],["uv",s,2]])h.setAttribute(f,new ee(d,u));if(h.setIndex(l),e){let f=h.index.setUsage(Zi),d=f.array;e.push((u,g)=>{let x=0;for(let{start:m,end:p,x:_,z:y,top:v,bottom:b,bounds:S}of c){if(!u.intersectsBox(S))continue;let E=m;for(let[M,w,A]of p){if((g.x-_)*M+(g.z-y)*w>=A)for(let R=0;R<6;R++)d[x++]=l[E+R];E+=6}let T=(ki-2)*3;if(g.y<b+.064)for(let M=0;M<T;M++)d[x++]=l[E+M];if(g.y>v-.064)for(let M=0;M<T;M++)d[x++]=l[E+T+M]}h.setDrawRange(0,x),x&&(f.clearUpdateRanges(),f.addUpdateRange(0,x),f.needsUpdate=!0)})}return new ge(h,t)}function x2(n,t,e,{all:i=[],pipes:s,box:r,led:o,plaque:a,zone:l,glow:c,path:h,seed:f}){for(let[d,{rows:u}]of n.layers.entries()){let g=u.length-1,x=u[g],m=um(x,d,g);i.push(...m);let p="#14243e",_="#2e4063";Ui.forEach(([,y,v],b)=>{let S=$s(d,b);for(let T of[-1,1])r(S,T>0?.764:-.488,0,.563,T>0?.342:.136,6.45,_),o(S,T>0?.637:-.456,0,.584,.032,6.51,v);let E=b===2?"SiLU\xD7U":y.toUpperCase();r(S,.832,3.28,.634,.303,.145,p),a(E,v,S,.832,3.354,.619,.202),c(S,1.36,1.69,2.77,v),c(S,-1.26,-1.63,2.31,v),l("Feed-forward",d,S,.832,3.3,.634,.3,.16,0,g,y)});for(let y of m){let{x:v,y:b,z:S,h:E,side:T,depth:M,w,base:A,strength:R,tint:C,key:P,caption:I,active:L}=y;l("Feed-forward",d,v,b,S,2*w,E,2*M,0,g,I,-1,P,N=>Ho(y,N)),(L||R>.34)&&f(v-w,A,S,-9,E*T,.29+.17*R,C)}s[d]=f2(x,d,m);for(let{kind:y,point:v,tint:b,key:S,caption:E,b:T}of s[d]){if(!y)continue;let M={section:"Feed-forward",l:d,head:0,token:g,key:S,caption:E},w=[0,1,16,18][y];if(h(v,w,[0,.032,.027,.024][y],b,null,M),y===1){let A=v(T<2?1:0);o(A.x,A.y,A.z,.145,.113,.144,b)}}x.routing.length>1&&x.routing.forEach((y,v)=>{let b=$s(d,v),S=3.39,E=v===x.expert,T=E?"#ffc15f":"#667196",M=.21+1.55*y,w=3.62+M*.5;r(b,w,S,.57,M,.47,_),o(b,w,S+.245,.43,M,.016,T),o(b,w+M*.5,S,.5,.068,.43,T),a("E"+(v+1),T,b,3.492,3.63,.51,.23),r(b,3.49,S,.57,.245,.469,p),l("Feed-forward",d,b,w,S,.587,M+.078,.49,0,g,"Expert "+(v+1)+(E?" \xB7 routed":"")+" \xB7 "+(y*100).toFixed(2)+"%")}),l("Feed-forward",d,$s(d,1.5),0,0,2.672,1.1,6.51,0,g,x.routing.length===1?"SwiGLU":"Expert "+(x.expert+1))}return vh(i,t,e)}function y2(n,t){let e=[],i=[],s=[],r=[],o=new de,a=new F,l=new ot,c=n.geometry.attributes,h=[];for(let x=0;x<c.position.count;x+=3)h.push(new F().fromBufferAttribute(c.normal,x));let f=h[0].dot(a.fromBufferAttribute(c.position,0));for(let x=0;x<t;x++){n.getMatrixAt(x,o),n.getColorAt(x,l);let m=new Se;for(let p=0;p<c.position.count;p++)a.fromBufferAttribute(c.position,p).applyMatrix4(o),e.push(a.x,a.y,a.z),m.expandByPoint(a),s.push(...h[Math.floor(p/3)].toArray()),i.push(l.r,l.g,l.b);r.push({bounds:m,center:new F().setFromMatrixPosition(o)})}function d(x,m,p){let _=x.length/3;x.push(...e),m.push(...i);let y=new Float32Array(x.length);y.set(s,3*_);for(let v=0;v<e.length/3;v++)p.push(_+v);return{normalData:y,clip:(v,b,S,E)=>g(v,b,S,E,_)}}let u=new F;function g(x,m,p,_,y){for(let{center:v,bounds:b}of r){if(x.intersectsBox(b)){u.subVectors(m,v);for(let S=0;S<h.length;S++){if(u.dot(h[S])<f-.085)continue;let E=y+3*S;p[_++]=E,p[_++]=E+1,p[_++]=E+2}}y+=c.position.count}return _}return{append:d}}var sf="#101d36",rf="#3a5478";function v2(n,{box:t,led:e,path:i,seed:s,zone:r}){let o=["#1da8ed","#3fe7ff","#a8ffef","#20ecc4"],a=Om(n).map(h=>({...h,section:"Residual",key:h.channel,head:0,caption:h.name+" add \xB7 C"+(h.channel+1)+" \xB7 \u0394 "+h.update.toFixed(4)})),c={segments:Array.from({length:169},(h,f)=>{let d=-12+24*f/168,u=a.find(g=>g.at>=d)??a.at(-1);return{...u,caption:"Skip to "+u.name+" \xB7 C"+(u.channel+1)}})};for(let h of[-1,1]){for(let[f,d]of o.entries()){i(g=>new F(...jd(g,f,h)),168,f===2?.051:.034,new ot(d).multiplyScalar(f===2?.85:.73),null,c);for(let g=0;g<6;g++){let x=(g+.05*f+.3*h)/6;for(let m=0;m<=7;m++)s(x,f,h,4,m/7,.126,d)}}for(let{l:f,token:d,kind:u,at:g,channel:x,caption:m,rms:p,color:_}of a){let v=jd((g+12)/24,1.5,h)[2],b=v+h*.2,S=n.encoder&&u!=="mlp"?.344:.448,E=h*3.32,T=u==="cross"?1:-1,M=.237+T*.554;t(g-.56,M,h*2.98,.25,.174,.865,sf),t(g-.56,M,E,.287,.226,.217,rf),e(g-.56,M,E+h*.115,.162,.059,.024,_),i(w=>{let A=w*w*(3-2*w);return new F(g-.56*(1-A),M-T*.18*w*w*w,E+(v-E)*(2*w-w*w))},12,.064,_,null,{section:"Residual",l:f,token:d,caption:m,head:0,key:x}),s(g,h,v,-6,T,.86,_),t(g,.237,v,S,.798,.358,sf);for(let w of[-1,1])t(g,.237+w*.351,v,S+.052,.118,.457,rf),e(g,.237+w*.351,b+h*.033,S*.81,.036,.018,_);t(g,.237,b,S-.01,.47,.052,rf),t(g,.237,b+h*.036,S-.05,.398,.035,sf);for(let[w,A]of[[.235,.05],[.05,.264]])e(g,.237,b+h*.062,w,A,.011,_);s(g,.237,b+h*.076,-5,p,0,_),r("Residual",f,g,.237,b,S+.04,.8,.39,0,d,m,-1,x)}}}function _2(){return new he({vertexShader:`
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
 }`})}function b2(n,t,e,i,s,r){let o=Math.min(1.65,e)*(i==="Performance"?.8:1),a=Math.max(1,n*t),l=i==="Cinematic"?8294400:i==="Performance"?11e5:s?161e4:27e5,c=Math.floor(r/1.55)/Math.max(1,n,t);return Math.min(o,Math.sqrt(l/a),c)}function M2(){let n=0,t=0,e=0,i=0,s=1,r=1;function o(){n=t=e=0}function a(c){return o(),i=0,r=s=c,r}function l(c,h,f){return!h||c<3||c>500?(i>=105&&(r=Math.min(s,r+(f?.045:.095)),i=0),o(),r):(n++,e=f&&c>=48?e+1:0,c>22?(t+=c>40?2:1,i=Math.max(0,i-20)):i++,(n>=21||e>=6)&&(t>=4&&(r=Math.max(f?.435:.57,r*(t>=9?.82:.9)),i=0),o()),r)}return{observe:l,reset:a}}function S2(n){let t=n.index.setUsage(Zi),e=t.array,i=e.slice(),s=n.getAttribute("position"),r=new F,o=new F,a=new F,l=[];for(let c=0;c<i.length;){let h=c+3;for(;h<i.length&&i[h]===i[c];)h+=3;let f=new Se;for(let g=c;g<h;g++)f.expandByPoint(a.fromBufferAttribute(s,i[g]));r.fromBufferAttribute(s,i[c]),o.fromBufferAttribute(s,i[c+1]).sub(r),a.fromBufferAttribute(s,i[c+2]).sub(r);let d=o.clone().cross(a).normalize(),u=d.dot(r)-.16;l.push({bounds:f,center:f.getCenter(new F),normal:d,offset:u,i:c,j:h}),c=h}return(c,h)=>{let f=0;for(let d of l)if(!(d.normal.dot(h)<d.offset-87e-5*h.distanceToSquared(d.center)||!c.intersectsBox(d.bounds)))for(let u=d.i;u<d.j;u++)e[f++]=i[u];n.setDrawRange(0,f),f&&(t.clearUpdateRanges(),t.addUpdateRange(0,f),t.needsUpdate=!0)}}function w2(){let n=new he({vertexShader:`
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
    if(kind>8.5){
      // Recessed shelves and an inset gold conductor on each corner.
      float frame=stripe(side-.047,.019,dx);
      float rib=stripe(mod(v+.037,.308)-.154,.021,dy)*(1.-smoothstep(.045,.146,dy));
      float foot=stripe(v-1.469,.041,dy)+stripe(v-6.759,.043,dy);
      float seal=stripe(side-.04,.007,dx);
      c=face*(.39+.63*frame+.54*rib)+signal*(.025+.66*seal+.77*foot);
      float seam=stripe(mod(v,.073)-.0365,.012,dy)*(1.-smoothstep(.016,.038,dy));
      c+=face*(.5*seam+stripe(v-6.89,.029,dy));
      c+=signal*(.057+.46*rib)*stripe(side-.103,.012,dx);
    }else if(kind>7.5) {
      // Burnish the angled shoulders on the token case.
      c=face*(.69+.25*cos(3.54*u))+.047*signal;
      c+=vec3(.165,.249,.33)*stripe(abs(u)-1.146,.104,dx);
      float thread=abs(u)-1.273;
      c*=1.-stripe(thread,.011,dx)*.72;
      c+=vec3(.127,.216,.266)*stripe(thread+.03,.004,dx);
    }else if(kind>6.5) {
      // Each well carries a signed embedding or source memory component.
      vec2 q=abs(pattern.xy);
      float d=max(q.x-.89,q.y-.79);
      float gain=pattern.z;
      // Preserve linear length from the smallest nonzero weight
      // to the largest. Feather the two ends independently.
      float lens=1.-smoothstep(-dx,dx,d);
      float lit=(smoothstep(-.77-dx,-.77+dx,u)-
        smoothstep(-.77+1.54*gain-dx,-.77+1.54*gain+dx,u))*
        (1.-smoothstep(.48-dy,.48+dy,q.y));
      c=face*(.46-.38*lens)+signal*(.009+.03*lens+lit*(.47+.84*gain));
      float s=clamp((.34+.34*v-.22*u),0.,1.);
      c+=vec3(.113,.27,.344)*s*stripe(d,.053,dx);
      c+=signal*stripe(d,.011,dx)*.19;
      c+=signal*.249*stripe(v-.366,.04,dy)*lit;
      float highlights=stripe(v+.195-.24*u,.265,dy);
      c+=vec3(.011,.029,.04)*highlights*lens;
    }else if(kind>5.5) {
      float a=pattern.z-abs(u);
      c=face*.48+signal*stripe(a-.031,.009,dx)*.35;
      c+=signal*stripe(abs(v)-.616,.012,dy)*.95;
    }else if(kind>4.5){
      float arc=abs(v)-.445+smoothstep(.66,1.15,abs(u))*.157;
      float ridge=stripe(abs(u)-1.144,.098,dx);
      c*=.87+.58*ridge;
      float pipe=stripe(arc,.092,dy);
      c=c*(1.-.87*pipe)+signal*(.087*pipe+stripe(arc,.02,dy)*1.16);
      c+=signal*stripe(arc-.06,.006,dy)*.82;
      float field=smoothstep(.32,.45,1.2-abs(u));
      float blades=mod(u+.21*v,.159)-.079;
      float vent=field*stripe(v,.188,dy);
      c*=1.-.82*stripe(blades,.035,dx)*vent;
      c+=vec3(.079,.164,.278)*stripe(blades-.047,.008,dx)*vent;
      c+=signal*stripe(abs(u)-1.144,.031,dx)*stripe(v,.067,dy)*.72;
    }else if(kind>3.5){
      float side=abs(u),ledge=pattern.z-abs(v);
      float cap=smoothstep(1.034,1.149,side);
      c=face*(.51+.72*cap);
      c+=signal*(stripe(ledge-.031,.011,dy)*1.24+stripe(side-1.115,.016,dx)*.72);
      float scale=stripe(mod(v,.056)-.028,.014,dy);
      c+=signal*stripe(side-1.203,.046,dx)*scale*.77;
      c+=signal*stripe(ledge-.078,.005,dy)*.43;
      c+=vec3(.12,.17,.23)*stripe(side-1.07,.008,dx);
    }else if(kind>2.5) {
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
  }`}),t,e,i,s,r;function o(){t=[],e=[],i=[],s=[],r=[]}function a(h,f,d=0,u=0,g=1){let x=new ot(f).toArray(),m=[[-.191,-.134],[-.191,.134],[-.132,.193],[.132,.193],[.191,.134],[.191,-.134],[.132,-.193],[-.132,-.193]];function p(_,y){let v=2.92+_,b=3.45+_,S=.627+_*(2-Math.SQRT2);return[[v,b-S],[v-S,b],[-v+S,b],[-v,b-S],[-v,-b+S],[-v+S,-b],[v-S,-b],[v,-b+S]][y%8]}for(let _=0;_<8;_++){let[y,v]=p(0,_),[b,S]=p(0,_+1),E=Math.hypot(b-y,S-v),T=(S-v)/E,M=-(b-y)/E;for(let w=0;w<m.length;w++){let A=m[w],R=m[(w+1)%m.length],C=R[0]-A[0],P=R[1]-A[1],I=Math.hypot(C,P),L=w%2?3:w===2?1:w===6?2:0,N=t.length/3;for(let[U,[B,V]]of[[0,A],[1,A],[1,R],[0,R]]){let[Y,st]=p(V,_+U);t.push(h+B*g,d+Y*g,u+st*g),e.push(-P/I,T*C/I,M*C/I),i.push(...x),s.push(E*g*U,(L===0?V:B)*g,E*g,L)}r.push(N,N+1,N+2,N,N+2,N+3)}}}function l(h,f,d){let u=new F().subVectors(h[1],h[0]).cross(new F().subVectors(h[2],h[0])).normalize(),g=t.length/3;for(let x=0;x<h.length;x++){let m=h[x];t.push(m.x,m.y,m.z),e.push(u.x,u.y,u.z),i.push(d.r,d.g,d.b),s.push(...f[x]),x>=2&&r.push(g,g+x-1,g+x)}}function c(h){let f=new me;f.setIndex(r);for(let[d,u]of[["position",t],["normal",e],["paint",i],["engraving",s]])f.setAttribute(d,new ee(u,d==="engraving"?4:3));return h&&h.push(S2(f)),new ge(f,n)}return{begin:o,add:a,finish:c,facet:l}}function T2(n,t,e){for(let{rack:i,stage:s,color:r}of n){let{center:[o,a,l],rows:c,cols:h}=i,f=.38*h,d=.36*c,u=Math.sign(l),g=a-d/2,x=a+d/2,m="#102036",p="#293f61",_=new ot(r).multiplyScalar(.45);for(let v=0;v<=c;v++)t(o,g+v*.36,l,f,.032,.284,m);for(let v of[-1,1]){let b=o+v*(f*.5+.027);t(b,a,l,.058,d+.11,.225,p),e(b,a,l-u*.123,.018,d,.025,_),e(b,a,l+u*.123,.018,d,.025,_)}if(t(o,g-.075,l,f+.16,.115,.29,p),t(o,x+.05,l,f+.12,.062,.26,m),e(o,x+.085,l,f*.67,.016,.083,_),s===4||s===7||s===2)for(let v of[-1,1]){let b=o+v*f*.34;t(b,(g-3.1)*.5,l,.118,g+3.1,.14,m),e(b,(g-3.1)*.5,l+.079,.034,g+3.1,.018,_),t(b,-3.07,l+.22,.205,.263,.69,p)}else if(s===3||s===6){let v=s===3?2.23:-1.74;t(o,(g+v)/2,l,.21,g-v,.22,m),t(o,v,l-.234,.24,.261,.646,p)}else if(s===1)for(let v of[-1,1])t(o+.29*v,g-.137,l,.08,.164,.09,p);else g>-2.92?(t(o,(g-3.02)/2,l,.24,g+3.02,.17,p),t(o,-3.05,l-.26,.46,.19,.67,m)):t(o,x+.09,l-.28,f*.8,.18,.87,p)}}function E2(){return new he({vertexColors:!0,vertexShader:`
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
    }`})}function A2(){return new he({vertexShader:`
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
  }`})}function C2(){return new he({transparent:!0,depthWrite:!1,blending:Qn,vertexShader:`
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
  `})}function R2(n){let t=new he({uniforms:{twin:{value:0},horizon:{value:n.background}},vertexShader:"varying vec3 pos; void main(){vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`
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
 }`}),e=new ge(new di(154,154),t);e.rotation.x=-Math.PI*.5,e.position.y=-4.43,e.renderOrder=4,n.add(e);function i(s){t.uniforms.twin.value=+!!s.encoder}return i.plane=e,i}var P2=(...n)=>new F(...n),I2=6,_h=168,L2={"scaled-dot-product-mha":"Scaled dot|product",mla:"MLA",yoco:"YOCO",csa:"CSA",dsa:"DSA",hca:"HCA",nca:"NCA","infini-attention":"Infini|Attention","hyper-connections":"Hyper|Connections","looped-recurrent-depth":"Recurrent|Depth","mixture-of-depths":"Mixture of|Depths","early-exit":"Early exit","pre-post-ln":"Pre-LN|Post-LN","yarn-ntk":"NTK / YaRN","shaw-relative":"Shaw|Relative","radix-attention":"Radix|Attention","striped-attention":"Striped|ZigZag","nemotron-hybrid":"Nemotron|Hybrid","qwen3-next-stack":"Qwen3-Next|Qwen3.5","stochastic-depth":"Stochastic|depth","peri-ln":"Peri-LN",ul2:"UL2",griffin:"Griffin|Hawk","mamba2-ssd":"Mamba-2|SSD",hgrn2:"HGRN|HGRN2","sparsemax-entmax":"Sparsemax|\u03B1-Entmax","contention-aware-on-device-llm-inference-with-quality-predicted-kv-cache-compres":"On-device|contention","sliding-window":"Sliding|window","multiplicative-attention":"Luong","additive-attention":"Bahdanau","cross-attention":"Cross|attention","learned-absolute-position":"Learned|positions","decoder-only":"Decoder|only","encoder-decoder":"Encoder|Decoder","encoder-only":"Encoder|only","sinusoidal-position":"Sinusoidal","cross-attention-adapter":"Cross-attn|adapter",residual:"Residual","grad-clipping":"Gradient|clipping",sinusoidal:"Sinusoidal",layernorm:"LayerNorm",rmsnorm:"RMSNorm",rope:"RoPE","switch-moe":"Switch|MoE"};function Bv(n){let t=n.slug||n.id;if(n.family==="positional"&&["alibi","rope","fire","nope","longrope","sinusoidal","sinusoidal-position"].includes(t))return[{alibi:"ALiBi",rope:"RoPE",fire:"FIRE",nope:"NoPE",longrope:"LongRoPE"}[t]||"Sinusoidal",n.slug?"Technique":"Attention"];if(L2[t])return L2[t].split("|");let e=n.name.split(/ (?=—|–|\()/)[0].trim();if(e.length<=13)return[e];if(!e.includes(" ")&&e.length<=23){let a=e.search(/[a-z0-9][A-Z]/)+1;if(a>=4&&Math.max(a,e.length-a)<=13)return[e.slice(0,a),e.slice(a)]}let i=e.split(/\s+/),s=1/0,r;for(let a=1;a<i.length;a++){let l=i.slice(0,a).join(" "),c=i.slice(a).join(" ");Math.max(l.length,c.length)<s&&(r=[l,c],s=Math.max(l.length,c.length))}if(s<=13)return r;let o=t.replaceAll("-"," ");return o.length<12?[o]:s<=19?r:[e.slice(0,11)+"\u2026"]}function Vv(n,t,e,i,s){let r=t%I2*_h,o=Math.floor(t/I2)*_h;n.save(),n.translate(r,o);let a=n.createLinearGradient(9,0,91,160);a.addColorStop(0,"#223953"),a.addColorStop(.52,"#0c192b"),a.addColorStop(1,"#0b1424"),n.fillStyle=a,n.fillRect(0,0,_h,_h),n.lineWidth=2,n.strokeStyle="#466180",n.beginPath(),n.roundRect(6,6,156,156,10),n.stroke(),n.fillStyle=i,n.beginPath(),n.roundRect(12,14,5,29,2),n.fill(),n.font="600 20px monospace",n.textAlign="left",n.textBaseline="middle",n.fillText(String(s).padStart(2,"0"),24,29),n.fillStyle="#9fb7d3",n.font="500 17px monospace",n.textAlign="right",n.fillText(String(e.raw.year),149,29),n.fillStyle="#0a1525",n.beginPath(),n.roundRect(11,52,146,104,7),n.fill(),n.textAlign="center",n.fillStyle="#bfd1ea";let l=Bv(e.raw),c=Math.max(...l.map(f=>f.length)),h=Math.min(30,Math.max(16,241/c));n.font="600 "+h+"px Arial,sans-serif",l.forEach((f,d)=>n.fillText(f,84,104+(d-(l.length-1)/2)*31,134)),n.restore()}function D2(n,t,e,i){let s,r,o,a,l,c=!1,h,f,d,u=1,g=new Map,x=new Map;for(let[M,w]of n.entries()){let A=w.stage+"/"+w.bank;g.has(A)||g.set(A,[]);let R={entry:w,index:M,slot:g.get(A).length,number:w.index+1,key:A};g.get(A).push(R),x.set(w,R)}function m(){let M=document.createElement("canvas");M.width=M.height=1024,a=M.getContext("2d"),l=new Er(M),l.anisotropy=4,l.colorSpace=Dn,s=new Gs(new _n,new Rr({color:16777215,specular:5137015,shininess:31,transparent:!0}),140),s.renderOrder=1,s.frustumCulled=!1,e.add(s),o=new he({uniforms:{map:{value:l},tone:{value:new ot},chosen:{value:-1},hover:{value:-1},weight:{value:1}},transparent:!0,depthWrite:!0,vertexShader:`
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
   }`})}function p({rack:{center:M,rows:w,cols:A}},R){let C=.38*A,P=.36*w;s.count=0;function I(B,V,Y,st,G,tt,it){let W=s.count++;s.setMatrixAt(W,new de().makeScale(st,G,tt).setPosition(M[0]+B*u,M[1]+V,M[2]+Y*u)),s.setColorAt(W,new ot(it))}let L="#253853",N="#0c1a2e",U="#546d87";I(0,0,.07,C+.086,P+.086,.21,N);for(let B of[-1,1]){I(.5*B*(C+.052),0,.09,.047,P+.091,.19,L),I(.5*B*(C+.066),0,.191,.011,P+.009,.009,R),I(0,.5*B*(P+.056),.07,C+.045,.038,.22,L);for(let V of[-1,1])I(V*(.5*C-.061),B*(.5*P+.027),.11,.146,.063,.162,U),I(V*(.5*C-.061),B*(.5*P+.027),.198,.09,.021,.01,N),I(V*(.5*C-.061),B*(.5*P+.027),.206,.044,.01,.01,R);for(let V=0;V<w;V++){let Y=(V-(w-1)*.5)*.36;I(B*(C*.5+.045),Y,.16,.062,.224,.098,L);for(let st=-2;st<=2;st++)I(B*(C*.5+.046),Y+st*.038,.21,.049,.017,.006,N)}for(let V=0;V<A;V++)I(.38*(V-(A-1)*.5),B*(P*.5+.031),.19,.088,.012,.014,V%2===0?R:U)}s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0}let _=null,y=0;function v(M){r||m(),h=M;let w=g.get(x.get(M).key);if(w!==d){d=w,r&&(e.remove(r),r.geometry.dispose());let A=t[M.stage][2];o.uniforms.tone.value.set(A),a.fillStyle="#0b1727",a.fillRect(0,0,1024,1024),u=M.point[2]<0?-1:1,p(M,A);let R=[],C=[],P=[],I=[];for(let N of d){let{entry:U,slot:B,number:V}=N;Vv(a,B,U,A,V);let[Y,st,G]=U.point;for(let[tt,it]of[[0,0],[1,0],[1,1],[0,1]])R.push(Y+u*(tt-.5)*.366,st+(it-.5)*.348,G+u*.19),C.push(B),P.push(tt,it);for(let tt of[0,1,2,0,2,3])I.push(B*4+tt)}let L=new me;L.setAttribute("position",new ee(R,3)),L.setAttribute("uv",new ee(P,2)),L.setAttribute("slot",new ee(C,1)),L.setIndex(I),l.needsUpdate=!0,r=new ge(L,o),r.renderOrder=2,e.add(r)}o.uniforms.chosen.value=x.get(M).slot,b(f),i.refresh()}function b(M){if(f=M,!d)return;let w=x.get(M),A=w&&d[w.slot]===w?w.slot:-1;o.uniforms.hover.value!==A&&(o.uniforms.hover.value=A,i.refresh())}function S(M,w=!1){let A=w||matchMedia("(prefers-reduced-motion: reduce)").matches;if(!M&&y===0&&!_)return;let R=M&&d===g.get(x.get(M).key);if(M&&(A||R||!c)){if(v(M),_=null,A||R&&y===1){y=1;return}_={from:0,to:1,start:performance.now()}}else r&&(_={from:y,to:0,start:performance.now(),next:M,duration:A?1:230})}function E(M,w){if(!r)return;if(_){let P=_e.smoothstep(w-_.start,0,_.duration||310);if(y=_e.lerp(_.from,_.to,P),P>=1){let I=_.next;_=null,I&&(v(I),_={from:0,to:1,start:w})}i.refresh()}let A=M.position.distanceTo(P2(...h.point))/Math.max(1,innerHeight/1480),R=(M.position.z-h.point[2])*u,C=y*(1-_e.smoothstep(A,8.5,11.6))*_e.smoothstep(R,.18,1);return o.uniforms.weight.value=C,c=C>.2,r.visible=s.visible=C>.001,s.material.opacity=C,i.reading(h.point[2],C),c&&f&&x.get(f).key===x.get(h).key}function T(M){if(!c||Math.abs(M.direction.z)<1e-5)return;let w=(h.point[2]+.19*u-M.origin.z)/M.direction.z;if(w<0)return;let A=M.at(w,P2());for(let R of d){let[C,P]=R.entry.point;if(Math.abs(A.x-C)<.191&&Math.abs(A.y-P)<.181)return{entry:R.index}}}return{pick:T,tick:E,show:S,mark:b,delay(M){_&&(_.start+=M)}}}var of=n=>4.79-n*.218,af=(n,t)=>.08+(n?.36*t:0),cf=(n,t)=>.072+.385*Math.abs(n)/Math.sqrt(3)*t,bh=.862,Gr=new F,Hv=new ot("#ffda8d"),F2=new ot("#77cdf8"),k2=new ot("#ff699a"),U2=({d:n})=>n<8?-1:1;function N2(n,t,e,i=new F){let{p:s,energy:r}=t,o=n.y0+.756,a=n.center+U2(t)*(n.span*.5-.031),l=c=>s.z+n.pitch*.49*(1.54*r*c-.77);if(e<.25)return i.set(Di-.012,s.y,l(e*4));if(e<.52){let c=(e-.25)/.27;return i.set(Di-.012,s.y+(o-s.y)*c,l(1)+(a-l(1))*c)}return i.set(Di-.012+2.752*(e-.52)/.48,o,a)}function Gv(n,t,e,i=new F){N2(n,t,1,i);let s=(n.y0?3.068:0)+(t.d%8-3.5)*.094;return i.x+=(-9.6-i.x)*e,i.y+=(s-i.y)*e+.29*Math.sin(Math.PI*e),i.z+=(n.center+U2(t)*.047-i.z)*e,i}function lf({step:n,phase:t},e,i,s=0){let r=n.section==="Input";if(!e||!!n.source!=!!e.source||!r&&n.section!=="Position")return 0;let{slots:o,selection:a,offsets:l}=e,c=o.length,h=Math.min(1,6/c/.9),f=o[a.t]?a.t:c-1,d=Math.max(0,a.d),u=0;function g(m,p,_,y,v,b,S,E,T,M){i[u++]=Gr.x,i[u++]=Gr.y,i[u++]=Gr.z,i[u++]=-8,i[u++]=M*(.62+.38*E)*(1-.39*S),i[u++]=b,i[u++]=y;let w=T*E*(1-.83*S)**2;i[u++]=w*v.r,i[u++]=w*v.g,i[u++]=w*v.b,i[u++]=m,i[u++]=p,i[u++]=_}let x=Math.max(0,Math.min(1,t*16,(1-t)*16));if(s&&!r){if(f<n.skip)return 0;let m=[o[f].cells[d].value,l[f][d],n.values[f][d]];for(let p=0;p<3;p++){let _=m[p],y=_<0?k2:p===0?o[f].cells[d].paint:p===1?F2:Hv,v=p===2?(t-.5)*2:t*2;if(!(v<0||v>=1||_===0))for(let b=0;b<sn;b++){let S=b/(sn-1),E=v-S*.38;if(E<0)break;Gr.set(-13-1.812*s,bh+.219*s,((p-1)*2.064+_*.288*E)*s),g(f,d,10+p,_,y,E,S,Math.sqrt(Math.tanh(Math.abs(_))),Math.min(1,v*10,(1-v)*10)*1.37,.58)}}}else for(let m=n.skip;m<c;m++){let p=o[m];for(let _ of p.cells){let y=n.values[m][_.d];if(!y)continue;let v=Math.sqrt(Math.tanh(Math.abs(y))),b=r?_.paint:y<0?k2:F2,S=_.d%8*.011,E=1.077*t-S;if(E<0||E>=1)continue;let T=s&&f===m&&d===_.d,M=Math.min(x,E*17,(1-E)*17)*(T?2.18:s?.8:r?.636:.443);for(let w=0;w<sn;w++){let A=w/(sn-1),R=E-.094*A;if(R<0)break;if(s){let C=af(m===f,h)+.029+cf(y,h)+.038,P=y<0?-1:1;Gr.set(-13-s*C,bh+of(_.d)*s,s*(p.center+.89*Math.min(.94,6/c)*.352*R*P))}else r?N2(p,_,R,Gr):Gv(p,_,R,Gr);g(m,_.d,r?8:9,y,b,R,A,v,M,T?.571:.388)}}}if(u>i.length)throw new Error("Embedding pulse capacity exceeded");return u/An}var u0=(...n)=>new F(...n),mi="#233853",Wr="#112138",hf="#6283a7",d0="#ffcb76",Xr="#5debe3",Wv="#ff84a9",Mh=["#54ffe2","#62bdff","#bc8aff","#ff75af"],uf=(n,t)=>new ot(n).multiplyScalar(t),O2=(n,t=10)=>Array.from(n).length>t?Array.from(n).slice(0,t-1).join("")+"\u2026":n,Sh=n=>(100*n).toFixed(1)+"%";function z2(n,t,e,i,s,r,o,a){let{hit:l,box:c,ring:h,dial:f,beam:d,strand:u}=e,g=Oi(n,a,t,s,r,o),{h:x,q:m,k:p,queries:_,keys:y,weights:v}=g,b=y.length,S=Mh[x],T=innerWidth/innerHeight<.76?2.78:0,M=U=>3.94+T-(1.13+T/3)*U,w=(U,B,V)=>({section:a?"Cross-attention":"Encoder",l:t,token:a?m:n.tokens.length-1,head:B,key:{query:m,key:U},caption:V}),A=-3,R=3.05,C=Math.min(1.12+T/5,(4.55+T)/b),P=U=>2.245+T*.5+C*((b-1)/2-U);for(let U of[-1,1]){let B=U*3.03;c(B,-.26,0,2.39,.42,1.63,mi),c(B,-.48,0,2.06,.12,1.44,Wr);for(let V of[-.83,.83])c(B+V,-2.92,.05,.26,4.92+T,.54,Wr),c(B+V,-2.92,.33,.083,4.8,.036,U<0?Xr:S,!0);c(B,2.36+T*.5,-.726,1.98,4.75+T,.167,Wr);for(let V=0;V<7;V++){let Y=(V-3)*.222;c(B+Y,2.36+T*.5,-.627,.051,4.72+T,.034,mi),V%2===0&&c(B+Y,2.36+T*.5,-.603,.018,4.71+T,.021,uf(U<0?Xr:S,.136),!0)}for(let V of[-1,1]){c(B+V,2.38+T*.5,-.4,.16,5.07+T,.52,hf),c(B+V,2.36+T*.5,-.13,.035,5.05+T,.018,U<0?Xr:S,!0);for(let Y=0;Y<9;Y++)c(B+V,.03+Y*(.597+T/8),-.099,.185,.061,.121,mi)}c(B,4.92+T,-.12,2.2,.44,.98,Wr),c(B,5.16+T,-.12,2.26,.038,1.02,U<0?Xr:S,!0)}i(a?"MEMORY":"SOURCE",Xr,A,4.92+T,.39,1.97,.38),i("Q"+(m+1)+" "+O2(_[m]),S,R,4.92+T,.39,1.97,.38),c(.02,-.228,-.29,4.14,.3,.7,mi);for(let U of[-1,1])d(u0(0,-.27,-.39),u0(1.91*U,.42,-.39),.12,hf,!1);c(0,-.21,.258,3.63,.555,.413,Wr),i("Q"+(m+1)+" \xB7 K"+(p+1)+"    "+Sh(v[p]),d0,0,-.21,.47,3.39,.459),c(0,.112,.285,3.44,.041,.153,mi),c(-1.72*(1-v[p]),.119,.291,3.44*v[p],.061,.17,d0,!0);let I=(U,B=x)=>w(U,B,"H"+(B+1)+" \xB7 Q"+(m+1)+" \u2192 K"+(U+1)+" \xB7 "+y[U]+" \xB7 "+Sh(v[U])),L=U=>u0(-1.86,P(U),.41),N=U=>u0(1.913,M(U),.34);for(let U=0;U<b;U++){let B=P(U),V=p===U,Y=V?d0:Xr,st=v[U],G=V?.44:.307;c(A,B,-.035,2.053,C*.882,.63,mi),c(A,B,G-.11,2,C*.82,.225,Wr);let tt=b>9?"K"+(U+1)+" "+Sh(st):O2(y[U],12);i(tt,V?d0:"#dcefff",A,b>9?B:B+C*.14,G+.018,1.908,Math.min(b>9?.353:.389,C*(b>9?.78:.418))),b<=9&&(i(Sh(st),Y,A-.5,B-C*.206,G+.018,.86,Math.min(.253,C*.258)),c(A+.445,B-C*.21,G,.868,.054,.034,mi),c(A+.011+st*.434,B-C*.21,G+.027,Math.max(.012,st*.868),.059,.037,Y,!0)),c(-1.899,B,.26,.29,Math.min(.32,C*.48),.31,mi),c(-1.855,B,.425,.18,Math.min(.16,C*.305),.04,Y,!0),l(-3.01,B,2.34,C*.94,I(U),G,.54)}for(let U=0;U<4;U++){let B=Oi(n,a,t,m,U),V=U===x,Y=M(U),st=Mh[U],G=V?.586:.362;c(R,Y,-.06,2.06,1.042,.703,mi),c(R,Y,G-.117,2.048,.973,.25,Wr),c(4.039,Y,G,.039,.958,.045,st,!0),f(2.475,Y,G,.371,.093,mi),h(2.475,Y,G+.056,.338,V?.068:.032,st,!0),h(2.475,Y,G+.057,.404,.014,hf,!0),i("H"+(U+1),st,2.475,Y,G+.063,.448,.263),c(1.933,Y,.222,.329,.382,.335,mi),c(1.893,Y,.402,.19,.237,.09,st,!0);for(let[tt,it]of B.value.entries()){let W=3.039+tt*.234,$=.393*Math.tanh(it);c(W,Y,G+.02,.183,.848,.051,mi),c(W,Y+$/2,G+.051,.149,Math.max(.02,Math.abs($)),.039,it<0?Wv:Xr,!0),c(W,Y,G+.079,.184,.013,.026,"#c4e4ff",!0)}l(3.01,Y,2.25,1.083,w(U===x?p:B.best,U,"Head "+(U+1)+" \xB7 "+_[m]),G,.59)}for(let U of[0,1,2,3]){let{weights:B,best:V}=Oi(n,a,t,m,U),Y=U===x;for(let[st,G]of B.entries()){if(!Y&&st!==V)continue;let tt=Y&&st===p,it=L(st),W=N(U),$=[],ft=Y?tt?d0:uf(Mh[U],.38+.62*Math.sqrt(G)):uf(Mh[U],.157),mt=Y?.023+.115*Math.sqrt(G):.026;for(let Tt=0;Tt<=26;Tt++){let yt=Tt/26,$t=yt*yt*(3-2*yt),z=Math.sin(Math.PI*yt),Zt=u0(it.x+(W.x-it.x)*yt,(1-$t)*it.y+$t*W.y+z*(.68+.46*G),(1-yt)*it.z+yt*W.z+z*(Y?.59+.96*G:-1.51));if(Y&&Tt&&Tt<26){let At=Math.max(.082,mt*1.07);l(Zt.x,Zt.y,At+.16,At+.2,I(st),Zt.z,At+.145)}$.push(Zt)}if(u($,mt,ft,Y?.37+.34*G:.27,st*.641+U*.273),tt)for(let Tt of[6,12,18]){let yt=$[Tt];c(yt.x,yt.y,yt.z,.152,.152,.152,"#fff6d8",!0,.785)}}}}var qr=(...n)=>new F(...n),df="#71beff",wh="#56f5d6",B2="#ff87b2",Th="#ffd591",f0="#0a1931",Yr="#263d5a",Eh="#577399",Kr="#ecffff",Ah=(n,t)=>new ot(n).multiplyScalar(t);function V2(n,t,{box:e,hit:i,packet:s,strand:r},o,a,l){let{tokens:c,embeddings:h,offsets:f,input:d}=n,u=c.length,g=Math.min(.94,6/u),x=g*.89,m=Math.min(1,g/.9),p=u*g,_=A=>(A-(u-1)/2)*g,y=of,v=l>=0?l:0,b=h[a][v],S=f[a][v],E=d[a][v],T=A=>Array.from(c[A]).slice(0,13).join(""),M=(A,R)=>({l:0,head:0,section:"Input",token:A,key:R,caption:"E"+(A+1)+" \xB7 C"+(R+1)+" \xB7 "+c[A]+" \xB7 "+h[A][R].toFixed(5)}),w=-p*.5;e(0,.02,.06,Math.max(2.85,p+.64),.214,1.78,f0);for(let A=0;A<u;A++){let R=_(A),C=a===A,P=C?wh:df,I=af(C,m),L=C?1:.59;e(R,2.61,I-.24,x,5.07,.41,Yr),e(R,3.1,I-.012,x*.94,3.71,.083,f0),e(R,1.05,I-.125,x+.02,.325,.66,Yr),e(R,.35,I-.19,x+.02,.33,.51,Yr),e(R,1.04,I+.212,x*.77,.047,.043,P,!0),s(qr(R,.05,I+.098),qr(R,1.04,I+.098),P,.58,.22*A,.51);for(let U of[-1,1])e(R+U*x*.464,3.08,I+.024,.026,3.76,.092,Eh),e(R+U*x*.464,3.08,I+.084,.015,3.72,.028,Ah(P,L*.37),!0);e(R,5.183,I-.02,x+.043,.404,.68,C?Eh:Yr),e(R,5.395,I-.018,x*.87,.02,.55,Ah(P,L),!0);let N=g<.61?String(A+1).padStart(2,"0"):T(A);o(N,C?wh:Kr,R,5.181,I+.327,x*.99,.267),i(R,5.182,x,.42,M(A,v),I,.674);for(let U=0;U<16;U++){let B=h[A][U],V=Math.abs(B)/Math.sqrt(3),Y=v===U&&C,st=B<0?B2:wh,G=cf(B,m),tt=Y?.168:.133,it=I+.029+G,W=y(U);if(e(R,W,I+.029+G*.5,x*.786,tt,G,Y?Eh:Yr),e(R,W,it+.007,x*.783,tt*.85,.028,Ah(st,L*(.058+.42*V)),!0),e(R+x*.185*Math.sign(B),W,it+.023,x*.312,tt*.4,.012,Y?Kr:Ah(st,L*(.38+.58*V)),!0),i(R,W,x*.96,.218,M(A,U),I+.029+G*.5,G+.03),Y){for(let mt of[-1,1])e(R,W+mt*.098,it,x*.89,.021,.054,Th,!0);let $=qr(R,W,it+.03),ft=qr(R+x*.483,W,1.37);r([$,ft,qr(R+x*.483,1.061,1.37),qr(-2.04,.91,1.37),qr(-2.04,.66,1.39)],.02,Th,.68)}}}for(let A=0;A<16;A++){let R=w-.201;e(R,y(A),.134,.333,.196,.447,f0),o(String(A+1).padStart(2,"0"),A===v?Th:df,R,y(A),.362,.286,.183),i(R,y(A),.324,.216,M(a,A),.134,.448)}e(0,.416,1.41,6.31,.66,.473,f0),e(0,.07,1.45,6.35,.039,.416,Eh);for(let[A,[R,C,P]]of[["E",b,wh],["P",S,df],["IN",E,Th]].entries()){let I=(A-1)*2.064;e(I,.434,1.65,1.82,.56,.18,Yr),o(R+" "+C.toFixed(4),P,I,.458,1.746,1.71,.339),e(I,.219,1.75,1.76,.048,.03,f0);let L=C*.288;Math.abs(L)>1e-5&&e(I+L*.5,.219,1.782,Math.abs(L),.037,.021,C<0?B2:P,!0),e(I,.219,1.798,.018,.081,.016,Kr,!0),i(I,.43,1.85,.53,M(a,v),1.662,.237)}for(let A of[-1,1]){let R=A*1.036;e(R,.435,1.716,.151,.031,.031,Kr,!0),A===-1?e(R,.435,1.716,.029,.146,.031,Kr,!0):e(R,.357,1.716,.151,.031,.031,Kr,!0)}e(0,.91,1.57,2,.26,.169,Yr),o("C"+(v+1)+" / "+T(a),Kr,0,.909,1.667,1.92,.217)}var Ch=(...n)=>new F(...n),ff="#233b61",H2="#0a162c",Xv="#69b7ff",qv="#bf90ff",G2="#ffbb61";function W2(n,t,e,i,s,{box:r,hit:o,strand:a},l,c,h){let{cache:f,rows:d}=n.layers[t],u=f[i],g=!!u.latent,x=g?1:n.groups,m=b=>g?0:d[i].heads[b].group,p=b=>h*((b+.5)/4-.5),_=b=>h*((b+.5)/x-.5),y=-1.553;r(y+.172,-1.548,0,.254,1.516,h+.1,H2);for(let b of[-1,1])r(y+.08,-1.536,b*(h/2+.021),.146,1.51,.052,ff),r(y,-1.54,b*(h/2+.021),.027,1.16,.013,"#35516f",!0);for(let b=0;b<4;b++){let S=p(b),E=m(b),T=!s||b===e,M=T?c[b]:"#435472",w=_(E);r(y,-1.035,S,.15,.286,.64,ff),l("H"+(b+1),M,y-.077,-1.035,S,.54,.22,"left"),o(y,-1.032,.21,.29,{section:"Attention",l:t,token:i,head:b,caption:"H"+(b+1)+" \xB7 "+(g?"Latent KV":"KV "+(E+1))},S,.68);let A=w+(S-w)*.225;a([Ch(y-.044,-1.739,A),Ch(y-.044,-1.606,A),Ch(y-.044,-1.321,S),Ch(y-.044,-1.156,S)],.02,M,T?.71:0,b*.14),r(y-.045,-1.184,S,.04,.064,.145,M,!0)}let v=h/x;for(let b=0;b<x;b++){let S=_(b),E=v-.083,T=!s||m(e)===b,M=m(e)===b?e:d[i].heads.findIndex(P=>P.group===b),w=g?"LATENT":x===1?"SHARED KV":"KV "+(b+1),A=g?"Latent KV":w;r(y,-1.997,S,.174,.618,E,ff),r(y-.088,-2.084,S,.016,.336,E-.061,H2),l(w,T?g?G2:"#ceeffe":"#778ca8",y-.091,-1.843,S,Math.min(E-.038,2.48),.228,"left"),(g?[u.latent]:[u.K[b],u.V[b]]).forEach((P,I)=>P.forEach((L,N)=>{let U=g?G2:I===0?Xv:qv,B=new ot(U).multiplyScalar((T?1:.26)*(.102+.84*Math.abs(Math.tanh(L)))),V=S+(N-1.5)*.218*E,Y=g?-2.102:-2.018-.133*I;r(y-.101,Y,V,.024,g?.21:.094,.187*E,B,!0)})),o(y-.014,-2.01,.218,.636,{section:"KV cache",l:t,head:M,token:i,caption:A+" \xB7 "+n.tokens[i]+" \xB7 "+(g?4:8)+" channels"},S,E)}}var er=(...n)=>new F(...n),Rh="#0c1932",Xo="#233b61",Yv="#4d628b",p0="#ffd18b",m0=["#50f6e3","#66bcff","#c894ff","#ff84bd"],X2=n=>-1.08+.72*n;function q2(n,t,e,i,s){let{box:r,hit:o,beam:a,packet:l}=e,{rows:c,cache:h}=n.layers[t],f=c.length,d=innerWidth/innerHeight<.76,{pitch:u,len:g,span:x,size:m,center:p,panelX:_,mid:y}=ch(f,d),v=Math.floor((s.x-1)/4)===t,b=v?(s.x-1)%4:0,S=v&&s.y>=0&&s.y<f?s.y:f-1,E=v&&s.z>=0?s.z:-1,T=m0[b],M=c[S].heads[b].group;for(let C=0;C<4;C++){let P=X2(C),I=!v||C===b,L=I?m0[C]:Yv;r(P,-.29,0,.645,.31,g,Xo),r(P,-.135,0,.612,.063,g,Rh),r(P-.302,-.118,0,.024,.019,g,L,!0),I&&l(er(P-.302,-.089,-g/2),er(P-.302,-.089,g/2),L,.43,.21*C,.42),r(P,-.309,g*.5+.017,.691,.44,.115,Rh),r(P,-.31,g*.5+.08,.432,.092,.027,L,!0),o(P,-.31,.66,.51,{section:"Attention",l:t,token:S,head:C,caption:"Inspect H"+(C+1)},g*.5,.28);for(let N=0;N<f;N++){let U=(N-(f-1)/2)*u,B=C===b&&(S===N||E===N),V=Math.min(.355,u*.779);r(P,-.079,U,.426,.079,V,Xo),r(P,-.027,U,.312,.036,.67*V,B?p0:L,!0),r(P,0,U,.193,.093,.19,B?"#e4ffff":L,!0),o(P,-.041,.43,.31,{section:"Attention",l:t,token:N,head:C,caption:"H"+(C+1)+" \xB7 "+n.tokens[N]},U,V)}}let w=-1.536;r(w+.049,-.432,0,.168,.862,g+.12,Rh);for(let C=0;C<f;C++){let P=(C-(f-1)/2)*u,I=f===1?1.76:u*.969,L=S===C||E===C,N=Array.from(n.tokens[C]),U=f>10?String(C+1):N.length>12?N.slice(0,11).join("")+"\u2026":n.tokens[C];i(U,L?p0:"#d9eaff",w-.044,-.116,P,I,Math.min(.245,I*.55),"left"),[h[C].Q[b],h[C].K[M],h[C].V[M]].forEach((V,Y)=>{V.forEach((st,G)=>{let tt=-.327-Y*.193,it=P+I*(G-1.5)*.213,W=.24+.74*Math.abs(Math.tanh(st)),$=new ot(m0[Y]).multiplyScalar(W);r(w-.052,tt,it,.043,.117,.164*I,$,!0)})}),o(w,-.412,.176,.886,{section:"Attention",l:t,token:C,head:b,caption:"Q"+(C+1)+" \xB7 "+n.tokens[C]+(h[C].latent?" \xB7 Latent \u2192 H"+(b+1):" \xB7 KV "+(M+1))},P,I)}for(let C=0;C<3;C++)i(["Q","K","V"][C],m0[C],w-.066,-.327-C*.193,-g*.5-.188,.261,.191,"left");W2(n,t,b,E>=0?E:S,v,e,i,m0,x);let A=m/f;for(let C of[-1,1]){let P=p+C*(m*.5+.046);r(_+.09,y,P,.316,m+.176,.075,Xo),r(_-.071,y,P,.022,m+.112,.019,T,!0)}r(_+.161,y,p,.214,m+.105,m+.095,Rh),r(_,y+m*.5+.214,p,.201,.421,m+.246,Xo),o(_,y+m*.5+.214,.21,.45,{section:"Attention",l:t,token:S,head:b,maskSwitch:!0,caption:"Switch to "+(n.cfg.mask==="Causal"?"Window 4":"Causal")},p,m+.246);let R="H"+(b+1)+"   "+n.cfg.mask.toUpperCase()+"  \u21C4";if(i(R,T,_-.111,y+m*.5+.208,p,m+.112,.283,"left"),i(f<=5?"SOFTMAX  %":"P = SOFTMAX",p0,_-.085,y-m*.5-.193,p,m,.25,"left"),d)for(let C of[-1,1]){let P=p+C*m*.395;a(er(_+.018,y+m*.5,P),er(-1.4,-2.26,P),.091,Xo,!1)}else a(er(_,y-.77,p-m*.5),er(X2(1),-.296,g*.5),.047,Xo,!1);c.forEach(({heads:C},P)=>C[b].weights.forEach((I,L)=>{let N=y+((f-1)*.5-P)*A,U=p+(L-(f-1)*.5)*A,B=P===S&&L===E,V=.078+.81*I,Y=B?p0:I?new ot(T).multiplyScalar(V):"#71304e",st=.04+Math.min(.234,A)*I;if(r(_-st*.5,N,U,st,.84*A,.84*A,Y,!0),I&&f<=5){let tt=I<5e-4?"<.1":(100*I).toFixed(I>.9995?0:1);i(tt,B?p0:"#ebffff",_-st-.006,N,U,Math.min(1.56,A*.755),Math.min(.64,A*.367),"left")}if(!I&&f<=9){let tt=A*.21;a(er(_-st-.009,N-tt,U-tt),er(_-st-.009,N+tt,U+tt),A*.049,"#d57c99")}let G="Q"+(P+1)+" \u2192 K"+(L+1)+" \xB7 "+(I?(I*100).toFixed(2)+"%":"Masked");o(_-st/2,N,st+.058,A,{section:"Attention",l:t,token:P,key:L,head:b,caption:G},U,A)}))}var si=(...n)=>new F(...n),g0="#5cf5ce",Ph="#6bd8ff",Kv="#ffbb67",Zv="#ff7eaf",jv="#bc8aff",x0="#0f213c",Zr="#344c70";function Y2(n,t,{box:e,beam:i,packet:s,strand:r,hit:o},a,l,c){let h=n.layers[t].rows[l],f=t?n.layers[t-1].rows[l].output:n.input[l],d=Math.max(0,c),u=[[-3.95,"INPUT",f,Ph],[h.cross?-1.73:-.93,"SELF",h.selfResidual,Kv,h.attention],...h.cross?[[.69,"CROSS",h.residual,Zv,h.cross.update]]:[],[3.21,"MLP",h.output,jv,h.down]],g=1.33/Math.max(...u.flatMap(p=>p[2].map(Math.abs)),.01),x=2.39,m=p=>x+g*p;e(0,.25,0,9.09,.39,4.51,x0),e(0,.457,-.032,9.01,.036,4.36,Zr);for(let p of[-1,1])e(0,.54,p*2.163,9.12,.181,.115,x0),e(0,.632,p*2.163,9.12,.019,.044,Ph,!0),i(si(p*4,.23,-1.9),si(p*2,1.15,-2.97),.157,Zr,!1);for(let p=0;p<16;p++){let _=p===d,y=(p-7.5)*.546,v=1.97-p*.262,b=_?g0:Ph,S="Channel "+(p+1)+" \xB7 "+f[p].toFixed(3)+" \u2192 "+h.output[p].toFixed(3),E={l:t,token:l,head:0,section:"Residual",key:p,caption:S};e(y,.421,2.394,.504,.562,.42,_?g0:Zr,_),a(String(p+1).padStart(2,"0"),b,y,.42,2.612,.475,.32),o(y,.421,.537,.69,E,2.39,.54),e(0,.487,v,8.77,.021,.024,x0);for(let w of[-1,1]){let A=w===1?h.output[p]:f[p],R=w*4.48,C=m(A);e(R,(C+.49)/2,v,.134,C-.45,.219,x0),e(R,C,v,.196,.099,.211,b,!0),e(R-.08,(C+.58)/2,v,.022,C-.58,.035,_?g0:Zr,!0),o(R,C-.062,.239,.351,E,v,.237)}for(let w of[-1,1]){let A=w*4.472;e(A,x,v,.138,.022,.19,Zr,!0)}let T=[si(-4.47,m(f[p]),v)];u.forEach(([w,A,R,C,P],I)=>{let L=m(R[p]),N=si(w,L,v),U=T.at(-1),B=w-U.x,V=new ys(U,U.clone().add(si(B*.43,0,0)),N.clone().sub(si(B*.43,0,0)),N);if(T.push(...V.getPoints(Math.max(2,Math.round(B*3.5))).slice(1)),e(w,L,v,_?.159:.094,_?.159:.094,_?.166:.101,_?"#ffffff":new ot(C).multiplyScalar(.44),!0),o(w,L,.216,.205,E,v,.19),_&&P){let Y=si(w-1.47,m(u[I-1][2][p]),v-.84);i(Y,si(Y.x,.54,Y.z),.057,Zr,!1),e(Y.x,.62,Y.z,.18,.083,.19,C,!0);let st=new ys(Y,Y.clone().add(si(.55,0,.11)),N.clone().sub(si(.45,0,.14)),N);r(st.getPoints(15),.062,C,.81,p*.371),e(Y.x,Y.y,Y.z,.167,.219,.148,C,!0)}});for(let w=1;w<=4;w++)T.push(si(3.21+w*1.25/4,m(h.output[p]),v));let M=new ot(g0).lerp(new ot(Ph),p/15);r(T,_?.072:.029,_?g0:M.multiplyScalar(.39),.19+p%4*.017,p*.439),_&&T.forEach((w,A)=>{A%2===0&&o(w.x,w.y,.24,.188,E,w.z,.19)})}u.forEach(([p,_,y,v,b],S)=>{let E=u.length===4?(S-1.5)*2.24:(S-1)*2.94,T=m(y[d]),M=1.97-d*.262,w=si(E,4.12,-1.98);e(E,4.461,-2.034,2.149,1.044,.203,x0),e(E,4.968,-1.911,2.1,.035,.088,v,!0),e(E,2.22,-2.227,.091,3.99,.125,Zr);let A=b?(b[d]>=0?"+":"")+b[d].toFixed(4):"CH "+(d+1);a(_+" "+A,v,E,4.672,-1.922,2.014,.272),a(y[d].toFixed(4),"#effdff",E,4.262,-1.922,1.86,.382);let R=si(p,T,M);i(w,R,.013,v),s(w,R,v,.42,S*.21,.387)})}var nr=(...n)=>new F(...n),Ih="#6ec7ff",Lh="#ff86ae",qo="#ffbb6a",Dh="#49ffd0",Fh="#152343",jr="#283a5f";function K2(n,t,{box:e,hit:i,beam:s,packet:r},o){let a=n.lesson,{current:l,next:c,target:h,steps:f}=a,d=Math.max(...l,...c),u=4.31,g={section:"Training",l:2,token:n.tokens.length-1,head:0},x=p=>(p*100).toFixed(2)+"%";e(0,-.028,.225,9,.11,4.75,Fh);for(let p of[-1,1])e(0,.205,p*2.046,8.98,.019,.024,Lh,!0),e(p*u,.18,-.12,.37,.28,4.29,jr),e(p*u,2.31,-1.908,.224,4.47,.41,Fh),e(p*u,2.31,-1.678,.062,4.38,.037,Lh,!0),s(nr(p*u,4.53,-1.89),nr(p*u,.29,1.71),.106,jr,!1),s(nr(p*u,4.58,-1.795),nr(p*u,.28,1.81),.03,Ih);e(0,4.56,-1.89,8.94,1.1,.43,Fh),e(0,4.09,-1.642,8.86,.03,.021,jr),e(0,4.97,-1.648,8.86,.024,.028,Lh,!0),o("STEP "+f+" / "+a.method,Lh,-2.74,4.661,-1.654,2.78,.33),o("\u03B7 "+a.rate+"   T 1",qo,-2.74,4.282,-1.654,2.32,.243),o("LOSS  "+a.before.toFixed(4)+" \u2192 "+a.after.toFixed(4),"#fdf0fe",1.48,4.68,-1.645,5.65,.37);let m=n.vocab[h];o(m+"   "+x(l[h])+" \u2192 "+x(c[h]),Dh,1.48,4.315,-1.644,5.14,.294);for(let p=0;p<19;p++){let _=p===h,y=(p-9)*.426;e(y,.421,-.355,.396,.886,2.65,_?"#364973":jr),e(y,.379,1.66,.398,.092,1.78,_?qo:jr,_,new wn().setFromAxisAngle(nr(1,0,0),Math.PI/6)),o(n.vocab[p],_?qo:"#c6dcf1",y,.434,1.69,1.718,.338,"ramp"),i(y,.433,.405,.9,{...g,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},1.682,1.45);let v=[];for(let[M,w]of[l[p],c[p]].entries()){let A=M?-1.24:.628,R=2.788*w/d,C=new ot(M?Dh:Ih).multiplyScalar(_?1.2:.615),P=_?.361:.311;e(y,.904+R/2,A,P,.105+R,.41,Fh),e(y,.904+R/2,A+.215,P*.48,R+.021,.018,C,!0),e(y-P*.5-.01,.904+R/2,A,.018,R+.028,.09,C,!0),e(y,.958+R,A,P+.046,.054,.461,_?"#ffffff":C,!0),(_||w>.6*d)&&r(nr(y,.887,A+.23),nr(y,.992+R,A+.23),C,.69,p*.75,.337),v.push(nr(y,1.007+R,A)),i(y,.904+R/2,.389,R+.323,{...g,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},A,.61)}let[b,S]=v,E=_?qo:c[p]>=l[p]?Dh:Ih,T=new ot(E).multiplyScalar(_?.86:.16);s(b,S,_?.043:.016,T),(_||p%2===0)&&r(b,S,E,.423,p*.231,_?.638:.259),e(y,.035,2.436,.38,.065,.125,_?qo:jr,_),i(y,.44,.407,.622,{...g,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},1.982,.35)}e(0,-.089,2.513,6.72,.323,.187,jr),o("NOW",Ih,-2.611,-.087,2.619,1.08,.29),o("TARGET   "+m,qo,-.121,-.087,2.619,3.69,.296),o("STEP +1",Dh,2.453,-.087,2.619,1.648,.282)}var es=(...n)=>new F(...n),pf="#0f1d38",ir="#243653",y0="#435878",ns="#60d5ff",Yo="#70f4ca",_0="#ffbc65",mf="#ff7395",Jv={Sign:mf,Exponent:_0,Fraction:ns,Integer:Yo},v0=Math.PI*2;function Ko(n,t){return t===0?"Sign":n.precision.startsWith("INT")?"Integer":t<=(n.bits===32?8:4)?"Exponent":"Fraction"}function Z2(n,t,{box:e,beam:i,hit:s,dial:r,ring:o,packet:a},l,c,h,f){let d=n.layers[t],{store:u}=d,{reference:g,packet:x,errors:m,d:p,binary:_,raw:y,name:v}=Yl(d,c,h),b={section:"Quantization",l:t,token:c,head:0},S=-1.95,E=2.68;e(-.04,.1,-.12,8.96,.27,1.94,ir),e(-.04,.173,.864,8.87,.032,.018,ns,!0);for(let L of[-3.78,-.1,1.7,3.86])i(es(L,.08,-.54),es(L*.4,1,-2.58),.21,ir,!1),i(es(L,.08,-.39),es(L*.4,1.13,-2.58),.04,ns);r(S,E,-.54,2.57,.68,ir),r(S,E,-.13,2.47,.31,pf),o(S,E,.039,2.416,.022,ns,!0),o(S,E,.049,2.33,.067,ir),o(S,E,.05,1.63,.064,y0),o(S,E,.055,1.108,.015,ns,!0);let T=u.bits===4?_:"0x"+y.toString(16).toUpperCase().padStart(u.bits/4,"0");l(v+" / "+u.precision,Yo,S,E+.543,.084,1.74,.273),l(T,"#f0feff",S,E+.195,.091,1.978,.379),l(g[p].toFixed(5),ns,S,E-.181,.091,1.82,.242),l(x.values[p].toFixed(5),_0,S,E-.47,.091,1.72,.242),l("\u0394 "+m[p].toExponential(1),mf,S,E-.751,.091,1.451,.204);for(let L=0;L<64;L++){let N=v0*L/64;e(S+2.324*Math.sin(N),E+2.324*Math.cos(N),.065,.017,L%8?.048:.12,.015,L%8?y0:ns,!0,-N)}for(let L=0;L<u.bits;L++){let N=v0*L/u.bits,U=Math.sin(N),B=Math.cos(N),V=Math.min(.61,10.41/u.bits),Y=S+1.93*U,st=E+1.93*B,G=Number(_[L]),tt=Jv[Ko(u,L)],it=f===L,W=(G?.447:.133)+(it?.29:0);e(Y,st,.051+W*.5,V,.624,W,it?y0:ir,!1,-N),e(Y,st,.054+W,V*.81,.486,.034,G?tt:new ot(tt).multiplyScalar(.075),!0,-N),e(S+2.21*U,E+2.21*B,W+.08,V*.94,.051,.028,it?"#ffffff":tt,!0,-N),(it||G)&&a(es(Y,st,.041),es(Y,st,W+.16),tt,.68,L*.646,.34);let $=v0*(.25-(L+.5)/u.bits);o(S,E,.073,1.55,.104,tt,!0,$+.021,$+v0/u.bits-.021),it&&(o(S,E,.092,1.413,.05,"#ffffff",!0,$+.015,$+v0/u.bits-.015),i(es(S+U*1.06,E+B*1.06,.11),es(Y,st,W+.197),.033,"#ffffff"));let ft=Math.min(.66,11.3/u.bits);s(Y,st,ft,ft,{...b,key:{scalar:p,bit:L},caption:Ko(u,L)+" bit "+(u.bits-1-L)+" \xB7 "+G},.05+W/2,W+.176)}let M=Math.max(.001,...g.map(Math.abs),...x.values.map(Math.abs)),w=n.cfg.attention==="MLA",A=w?1:2,R=u.width/A,C=Math.min(.91,4.21/R),P=L=>1.72+L*1.85+(w?.944:0),I=2.43;e(2.66,2.69,-.336,3.89,4.98,.811,pf);for(let L=0;L<A;L++){let N=P(L);e(N,I,.096,1.78,4.52,.17,ir),e(N,I,.209,1.66,4.38,.11,pf),l(w?"LATENT":L?"VALUE":"KEY",L?_0:ns,N,4.926,.22,1.73,.31);for(let U=0;U<R;U++){let B=L*R+U,V=B===p,Y=I+((R-1)/2-U)*C,st=V?.735:.422;if(e(N,Y,(st+.2)/2,1.65,C*.95,st-.2,V?y0:ir),V){e(N,Y+C*.432,st+.034,1.64,.026,.044,Yo,!0),e(N,Y-C*.432,st+.034,1.64,.026,.044,Yo,!0);let it=es(N-.82,Y,st+.13),W=es(.73,Y,st+.13);i(it,W,.03,Yo),a(it,W,Yo,.64,0,.37)}[g[B],x.values[B]].forEach((it,W)=>{let $=.036+1.33*Math.abs(it)/M,ft=Y+(W?-.185:.185)*C;e(N-.749,ft,st+.057,.077,C*.249,.066,it<0?mf:y0,it<0),e(N-.642+$/2,ft,st+.056,$,C*.28,.091,W?_0:ns,!0)});let tt=(w?"Latent":L?"Value":"Key")+" "+(U+1);s(N,Y,1.66,C,{...b,key:{scalar:B,bit:-1},caption:tt+" \xB7 "+g[B].toFixed(4)+" \u2192 "+x.values[B].toFixed(4)},(st+.2)/2,st+.012)}}for(let L of[.72,4.59])e(L,2.72,.204,.106,4.96,.68,ir),e(L,2.72,.55,.03,4.89,.026,ns,!0);l(u.stride+" B / TOKEN",_0,2.645,.216,.926,2.93,.231)}var ws=(...n)=>new F(...n),kh="#0d1c39",Jr="#243b61",gf="#060e22",Uh="#547597",b0="#5ed9ff",$v="#ce8aff",M0="#6cffd6",j2="#ffbe7a",J2=["#50f6e3","#66bcff","#c894ff","#ff84bd"];function $2(n,t,{box:e,beam:i,packet:s,hit:r},o,a,l){let{cache:c,store:h}=n.layers[t],f=!!c[0].latent,d=f?1:n.groups,u=P=>Math.floor(P*d/4),g=P=>.65+(P-(d-1)*.5)*x,x=d===4?1.56:d===2?2.39:3.07,m=g(0)-x/2,p=g(d-1)+x/2,_=h.pageSize*h.pages.length,y=n.cfg.layout==="Paged",v=.101,b=Math.min(.648,(3.88-v*(h.pages.length-1))/_),S=b*_+(h.pages.length-1)*v,E=.47+(3.88-S)*.5,T=E+S,M=p-m+1.67,w=.65-.72,A=T+.33;e(w,(T+E)/2,-.71,M,S+.44,.35,kh);for(let P of[-1,1]){let I=w+P*M*.5;e(I,T*.5,-.05,.156,T+.35,1.78,Jr),e(I,T*.5,.848,.041,T+.33,.027,b0,!0),e(I,.05,-.084,.47,.125,2.06,Jr),e(I,.08,.95,.36,.04,.028,b0,!0),i(ws(I,1,-1),ws(I*.31,1,-2.42),.105,Jr,!1),s(ws(I,1,-1),ws(I*.31,1,-2.42),b0)}for(let P of[E-.106,T+.14])e(w,P,-.02,M,.22,1.65,Jr),e(w,P,.812,M-.14,.024,.026,Uh,!0);for(let P=0;P<4;P++){let I=(P-1.5)*1.74+.38,L=J2[P],N=u(P),U=g(N),B=ws(U,A-.04,.23),V=ws(I,5.5,-.26);e(V.x,V.y,V.z,1.25,.55,.57,Jr),e(V.x,V.y-.223,V.z+.297,1.14,.036,.026,L,!0),o("HEAD "+(P+1),L,V.x,V.y,V.z+.29,1.17,.32);let Y=l<0||P===l,st=new ot(L).multiplyScalar(Y?.86:.29);B.x+=((P+.5)%(4/d)-2/d)*.14,i(B,V,.073,gf,!1);let G=ws(0,0,.046);B.add(G),V.add(G),i(B,V,.037,st),Y&&s(B,V,L,.52,.13*P),r(V.x,V.y,1.28,.55,{section:"KV cache",token:a,head:P,l:t,caption:"Head "+(P+1)+" \xB7 "+(f?"latent":"group "+(N+1))},V.z,.57)}let R=l<0?-1:u(l);for(let P=0;P<d;P++){let I=g(P),L=f?"LATENT \xB7 4":"K"+(P+1)+" / V"+(P+1);e(I,A,.24,x-.03,.53,.89,kh),o(L,P===R?M0:b0,I,A,.699,x-.08,.28),e(I,A+.23,.695,x-.16,.035,.02,P===R?M0:Uh,!0)}for(let P=0;P<h.pages.length;P++){let I=h.pageSize*b,L=T-P*(I+v)-I*.5,N=J2[P];e(w,L,-.458,M-.06,I,.077,gf),y&&(e(w,L+I*.5+.022,.824,M-.14,.035,.032,N,!0),o("P"+(P+1),N,p+.55,L,.959,.47,.282),e(p+.498,L,.81,.73,.38,.27,Jr));for(let U=0;U<h.pageSize;U++){let B=P*h.pageSize+U,V=L+((h.pageSize-1)/2-U)*b,Y=B<h.count,st=(B+1).toString().padStart(2,"0")+"  "+(Y?Array.from(n.tokens[B]).slice(0,12).join("")+(Array.from(n.tokens[B]).length>12?"\u2026":""):"FREE");o(st,Y?B===a?M0:"#bccfed":Uh,m-.72,V,.86,1.33,Math.min(.31,b*.93));for(let G=0;G<d;G++){let tt=g(G),it=B===a&&(R<0||R===G),W=h.bits===32?1:h.bits===8?.72:.54,$=Y?.62+(it?.26:0)+W*.076:.12;if(e(tt,V,$-W*.5,x-.052,b*.9,W,Y?Jr:kh),e(tt,V,$+.022,x-.133,b*.767,.041,gf),!Y){e(tt,V,$+.055,x-.32,.026,.022,Uh);continue}let ft=f?c[B].latent:[...c[B].K[G],...c[B].V[G]],mt=(x-.27)/(ft.length+(f?0:.53));if(ft.forEach((yt,$t)=>{let z=$t-(ft.length-1)*.5,Zt=tt+(z+(f?0:Math.sign(z)*.265))*mt,At=Math.abs(Math.tanh(yt)),Dt=new ot(f?j2:$t<4?b0:$v).multiplyScalar((it?1:.73)*(.133+At));e(Zt,V,$+.069,mt*.755,b*.535,.079,Dt,!0)}),it){for(let yt of[-1,1])e(tt,V+b*yt*.417,$+.092,x-.108,.023,.031,M0,!0);s(ws(tt-x/2+.09,V-b*.417,$+.12),ws(tt+x/2-.09,V-b*.417,$+.12),M0,.45,0,.44)}let Tt="Token "+(B+1)+" \xB7 "+(f?"latent":"KV "+(G+1))+" \xB7 "+h.stride+" B / token";r(tt,V,x-.026,b,{section:"KV cache",l:t,head:G*(4/d),token:B,caption:Tt+" \xB7 "+n.tokens[B]},$-W*.5,W+.23)}}}let C=n.cfg.attention+"   "+n.cfg.precision+"   "+h.count+"/"+_+"   "+h.bytes+" B";e(w,E-.31,.733,M-.19,.44,.294,kh),o(C,j2,w,E-.306,.887,Math.min(4.4,M-.36),.334)}function Q2(n,t,e){if(!n.length)return[];let i=Math.ceil(n.length/3),s=-1/0,r,o,a,l;for(let c=1;c<=i;c++){let h=Math.floor(t/c),f=Math.floor(e/Math.ceil(i/c)),d=Math.max(5,Math.floor(.081*Math.min(h,f))),u=h-2*d,g=f-2*d;if(u<22||g<22)continue;let x=0;for(let m of n)x+=Math.log(Math.min(g/m.height,u/m.width));x>s&&(s=x,r=c,o=h,a=f,l=d)}if(!r)throw new Error("Label atlas is full");return n.map(({width:c,height:h},f)=>{let d=Math.floor(f/3),u=Math.min((o-2*l)/c,(a-2*l)/h);return{x:Math.floor(o*(d%r+.5)),y:Math.floor(a*(Math.floor(d/r)+.5)),width:c*u,height:h*u,channel:f%3,pad:l}})}function Nh(n=1024){let t=document.createElement("canvas");t.width=1024,t.height=n;let e=t.getContext("2d"),i=document.createElement("canvas"),s=i.getContext("2d");i.width=i.height=1;let r=new Er(t);r.anisotropy=4;let o=new he({uniforms:{letters:{value:r},pixelRatio:{value:new Ut},base:{value:new ot("#081422")}},vertexShader:`
      attribute vec3 ink;
      attribute vec4 tile;
      attribute vec2 localFace;
      varying vec2 point,face;
      varying vec4 mask;
      varying vec3 pigment;
      void main(){
        mask=tile;point=uv;face=localFace;pigment=ink;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      uniform sampler2D letters;
      uniform vec2 pixelRatio;
      uniform vec3 base;
      varying vec2 point,face;
      varying vec4 mask;
      varying vec3 pigment;
      void main(){
        vec2 size=vec2(textureSize(letters,0));
        vec2 dx=dFdx(point),dy=dFdy(point);
        // Fade by the shorter projected edge in CSS pixels. The atlas
        // changes density as tokens arrive, independently of the camera.
        vec2 px=dFdx(face)*pixelRatio.x,py=dFdy(face)*pixelRatio.y;
        vec2 sq=px*px+py*py;
        float span=sqrt(max(sq.x,sq.y));
        float fade=1.-smoothstep(.102,.265,span);
        // Bound the filter in texture space to keep neighboring glyphs
        // outside the footprint, even when a grazing ray hits the edge.
        vec2 kernel=(abs(dx)+abs(dy))*size;
        float taper=min(1.,.51*mask.w/max(.001,max(kernel.x,kernel.y)));
        float a=dot(textureGrad(letters,point,dx*taper,dy*taper).rgb,mask.xyz);
        // Small type loses coverage at the next mip. Preserve its stems.
        a*=mix(.50+.5*a,1.,smoothstep(.025,.119,span));
        gl_FragColor=vec4(mix(base,pigment,a*fade),1.);
      }
    `}),a=[],l=[],c=[],h=[],f=null,d,u=new Map;function g(){c=[],a=[],l=[],h=[],u.clear()}function x(_,y,v,b,S,E,T,M="front"){_=String(_);let w=JSON.stringify([_,E,T]),A=u.get(w);A===void 0&&(u.set(w,A=c.length),c.push({text:_,width:E,height:T}));let R=new ot(y);for(let[C,P]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let I=E*C/2,L=T*P/2;if(M==="up")a.push(v+I,b,S-L);else if(M==="summit"){let N=.515*I-.636*L,U=-.857*I-.382*L;a.push(v+N,b+.671*L,S+U)}else M==="ramp"?a.push(v-L,b+I*.5,S-I*Math.sqrt(.75)):M==="left"?a.push(v,b+L,S+I):a.push(v+I,b+L,S);l.push(R.r,R.g,R.b),h.push(A,C,P)}}function m(){e.globalCompositeOperation="source-over",e.fillStyle="#000",e.fillRect(0,0,t.width,t.height),e.globalCompositeOperation="lighter";let _=b=>2*Math.ceil(b/2),y=Math.max(1,...d.map(b=>_(b.width))),v=Math.max(1,...d.map(b=>_(b.height)));i.width<y&&(i.width=y),i.height<v&&(i.height=v),s.textAlign="center",s.textBaseline="middle";for(let[b,{x:S,y:E,width:T,height:M,channel:w}]of d.entries()){let A=_(T),R=_(M),{text:C}=c[b],P=Math.max(1,Math.floor(M*.76)),I=U=>{s.font="600 "+U+"px monospace";let B=s.measureText(C);return{w:Math.max(B.width,B.actualBoundingBoxLeft+B.actualBoundingBoxRight,1),h:Math.max(B.actualBoundingBoxAscent+B.actualBoundingBoxDescent,1),x:.5*(B.actualBoundingBoxLeft-B.actualBoundingBoxRight),y:.5*(B.actualBoundingBoxAscent-B.actualBoundingBoxDescent)}},L=P,N=I(L);for(;L>1&&(N.w>T*.95||N.h>M*.92);)L=Math.max(1,Math.min(L-1,Math.floor(L*Math.min(T*.95/N.w,M*.92/N.h)))),N=I(L);s.globalCompositeOperation="source-over",s.clearRect(0,0,A,R),s.fillStyle="#fff",s.fillText(C,A*.5+N.x,R*.5+N.y),s.globalCompositeOperation="source-in",s.fillStyle=["#ff0000","#00ff00","#0000ff"][w],s.fillRect(0,0,A,R),e.drawImage(i,0,0,A,R,S-A*.5,E-R*.5,A,R)}r.needsUpdate=!0}function p(){let _=JSON.stringify(c);_!==f&&(d=Q2(c,t.width,t.height),m(),f=_);let y=[],v=[],b=[];for(let M=0;M<h.length;M+=3){let{x:w,y:A,width:R,height:C,channel:P,pad:I}=d[h[M]];y.push((w+h[M+1]*R*.5)/t.width,1-(A-h[M+2]*C*.5)/t.height),v.push(h[M+1]*.5,h[M+2]*.5),b.push(+(P===0),+(P===1),+(P===2),I)}let S=new me;S.setAttribute("position",new ee(a,3)),S.setAttribute("uv",new ee(y,2)),S.setAttribute("tile",new ee(b,4)),S.setAttribute("localFace",new ee(v,2)),S.setAttribute("ink",new ee(l,3));let E=new ge(S,o),T=new We;return E.onBeforeRender=M=>{M.getCurrentViewport(T),o.uniforms.pixelRatio.value.set(T.z/innerWidth,T.w/innerHeight)},E}return{begin:g,plaque:x,finish:p}}function xf(n,t){let e=n.routing[n.expert],i=n.downWeights[t],s=0,r=0,o=0;return{terms:i.map((l,c)=>{let h=l*n.product[c]*e;return h>0?s+=h:r+=h,o=Math.max(o,Math.abs(h)),h}),plus:s,minus:r,route:e,peak:o,net:n.down[t]}}function t3(n,t){let e=n.down.map((r,o)=>xf(n,o)),i=Math.max(1e-12,...e.flatMap(r=>[r.plus,-r.minus])),s=[];for(let[r,{terms:o,plus:a,minus:l}]of e.entries())for(let c of[-1,1]){let h=c>0?a:l;if(!h)continue;let f=c>0?Math.max(...o):Math.min(...o),d=o.indexOf(f),u=Math.abs(h)*2.54/i;s.push({channel:r,neuron:d,x:t+c*.527,y:.564+u*.5,z:(r-7.5)*.35,h:u,side:c,sum:h})}return s}var Zo=(...n)=>new F(...n),is="#25345c",yf="#101e36",e3="#a4bfe3",S0="#46f7d4",Ts=Ui.map(([,,n])=>n);function n3(n,t,{box:e,hit:i,beam:s,packet:r,cylinder:o},a,l,c,h){let f=n.layers[t].rows[l],d=Math.max(0,c),u=h<0?Ql(f,c):h,g=[];Ui.forEach(([,_],y)=>{let v=(y-1.5)*1.71,b=Ts[y],S=y===3?d:u;e(v,.21,0,1.57,.44,6.25,is),e(v,.38,0,1.47,.22,6.15,yf),e(v,.052,0,1.5,.04,6.3,b,!0);for(let E of[-1,1]){let T=v+E*.713;e(T,.45,0,.09,.22,6.08,is),e(T,.564,0,.024,.014,6.06,b,!0);for(let M=0;M<16;M++)e(T,.565,(M-7.5)*.35,.084,.02,.024,M%4?b:e3,!0)}e(v,.39,3.109,1.62,.63,.144,is),a(_.toUpperCase(),b,v,.41,3.184,1.58,.4);for(let E of dm(f,y,S)){let{x:T,z:M,w,d:A,tip:R,base:C,active:P,strength:I,caption:L}=E,N=y===3?32+A:{neuron:A,index:d},U={section:"Feed-forward",l:t,head:0,token:l,key:N,caption:L};if(o(E,U),P){g.push(Zo(T,R,M)),e(T,R+.07,M,.112,.135,.125,b,!0),i(T,R+.07,.112,.135,U,M,.125);for(let B of[-1,1]){let V=T+B*(w+.017);e(V,C+.035,M,.042,.096,.285,b,!0)}}(P||I>.46)&&r(Zo(T-w,C,M),Zo(T-w,R,M),b,.32+.19*I,A*.614,.27)}});for(let _ of t3(f,1.5*1.71)){let{channel:y,neuron:v,x:b,y:S,z:E,h:T,sum:M,side:w}=_,A=w>0?S0:"#ff4777",R={neuron:v,index:y},C=(w>0?"Positive":"Negative")+" \xB7 C"+(y+1)+" \xB7 "+M.toFixed(4)+" \xB7 N"+(v+1);e(b,S,E,.116,T,.177,is),e(b,S,E,.075,T,.19,new ot(A).multiplyScalar(.66),!0),e(b,S+T*.5,E,.142,.045,.211,A,!0),i(b,S,.143,T+.05,{section:"Feed-forward",l:t,head:0,token:l,key:R,caption:C},E,.213)}let x=3.97;for(let _ of[-1,1]){let y=2.56*_;for(let v=0;v<4;v++){let b=(v-1.5)*.676,S=Ts[v];e(b,-1.16,y,.18,2.36,.2,is),e(b,-1.16,y+_*.102,.033,2.36,.01,S,!0),e(b,-.22,y,.31,.45,.34,yf),e(b,-.439,y,.34,.046,.35,S,!0)}e(0,-.016,y,5.8,.14,.46,is)}let m=g.map((_,y)=>{let v=Zo(_.x,x,_.z);s(_,v,.029,Ts[y]),y===0||y===1?r(_,v,Ts[y],.65,0):r(v,_,Ts[y],.65,-.65);let b={section:"Feed-forward",l:t,token:l,head:0,key:{neuron:u,index:d},caption:Ui[y][1]+" "+((y===3?d:u)+1)+" \xB7 "+f[Ui[y][0]][y===3?d:u].toFixed(4)};return e(v.x,v.y-.055,v.z,.246,.165,.221,is),e(v.x,v.y-.027,v.z,.251,.067,.226,Ts[y],!0),e(v.x,v.y+.062,v.z,.117,.11,.12,"#ecfaff",!0),i(v.x,v.y,.264,.274,b,v.z,.24),v}),p=(_,y,v,b)=>{r(_,y,v,.6,-.34,.5,b);let S=new Cr(_,_.clone().lerp(y,.5).add(Zo(0,b,0)),y),E=_;for(let T=1;T<=20;T++){let M=S.getPoint(T/20);s(E,M,.028,v),E=M}};p(m[0],m[2],Ts[0],1.55),p(m[1],m[2],Ts[1],.47),p(m[2],m[3],Ts[3],1.12),f.routing.length>1&&f.routing.forEach((y,v)=>{let b=(v-1.5)*1.72,S=-3.16,E=f.expert===v,T="E"+(v+1)+" "+(y*100).toFixed(1)+"%",M=E?S0:e3;if(e(b,2.36,S,.056,4.04,.07,is),e(b,4.48,S,1.61,1.25,.34,yf),e(b,4.48-.42,S+.18,1.45,.123,.06,is),e(b-1.45*(1-y)/2,4.48-.42,S+.22,y*1.45,.12,.04,M,!0),e(b,4.48+.573,S,1.61,.044,.41,E?S0:is,E),a(T,M,b,4.48+.11,S+.178,1.52,.41),E){let w=Zo(b,4.0200000000000005,S+.17);for(let A of[m[0],m[1]])s(w,A,.021,S0),r(w,A,S0,.62)}i(b,4.48,1.6,1.24,{section:"Feed-forward",l:t,token:l,head:0,caption:"Expert "+(v+1)+(E?" \xB7 routed":"")+" \xB7 "+(y*100).toFixed(2)+"%"},S,.42)})}var jo="#25395b",s3="#101d34",w0="#456180",Jo="#57f5cf",vf="#ca9efe",i3="#5edaff",Qv="#ff8cba",T0=Math.PI*2,ss=(...n)=>new F(...n);function t8(n){let t=[],e=[[],[]],i=[[],[]],s=[[],[]],r=[[],[]],o=[],a=[],l=new de,c=new wn,h=ss(),f=ss(),d=new le,u=ss(0,0,1),g=new _n;function x(T,M,w,A,R,C,P,I,L=!1,N=0){let U=Number(L);l.compose(ss(M,w,A),N?.isQuaternion?N:c.setFromAxisAngle(u,N),ss(R,C,P)),d.getNormalMatrix(l);let B=new ot(I),V=T.attributes,Y=T.index?.array,st=e[U].length/3;for(let G=0;G<(Y?.length??V.position.count);G++)i[U].push(st+(Y?Y[G]:G));for(let G=0;G<V.position.count;G++)h.fromBufferAttribute(V.position,G).applyMatrix4(l),L||f.fromBufferAttribute(V.normal,G).applyNormalMatrix(d),e[U].push(h.x,h.y,h.z),L||r[U].push(f.x,f.y,f.z),s[U].push(B.r,B.g,B.b)}let m=(...T)=>x(g,...T),p=(T,M,w,A,R,C,P=!1,I=0,L=T0)=>{let N=Math.max(4,Math.ceil(84*(L-I)/T0)),U=new Ia(A-R,A,N,1,I,L-I);x(U,T,M,w,1,1,1,C,P),U.dispose()},_=(T,M,w,A,R,C)=>{let P=new Ca(A*.96,A,R,64);P.rotateX(Math.PI*.5),x(P,T,M,w,1,1,1,C),P.dispose()},y=ss(0,1,0);function v(T,M,w,A,R=!0){let C=M.clone().sub(T),P=C.length();P<1e-5||m((T.x+M.x)/2,(T.y+M.y)/2,(T.z+M.z)/2,w,P,w,A,R,c.setFromUnitVectors(y,C.normalize()))}function b(T,M,w,A=.8,R=0,C=.48,P=0){a.push([...T.toArray(),P?8:7,P||C,A,R,...new ot(w).toArray(),...M.toArray()])}function S(T,M,w,A=.31,R=0){let C=T.length-1,P=new ot(w).toArray();for(let I=0;I<C;I++){let L=T[I],N=T[I+1];v(L,N,M,w),A&&a.push([...L.toArray(),9,C,A,R-I/C,...P,...N.toArray()])}}return{box:m,beam:v,strand:S,packet:b,packets:a,dial:_,ring:p,hit:(T,M,w,A,R,C=0,P=.7)=>o.push({box:new Se().setFromCenterAndSize(ss(T,M,C),ss(w,A,P)),data:R}),zones:o,cylinder(T,M){t.push(T),o.push({cell:T,data:M})},finish(T,M){t.length&&T.add(vh(t,n)),g.dispose(),e.forEach((w,A)=>{let R=new me;R.setAttribute("position",new ee(w,3)),R.setAttribute("color",new ee(s[A],3)),R.setIndex(i[A]),r[A].length&&R.setAttribute("normal",new ee(r[A],3)),T.add(new ge(R,M[A]))})}}}function e8(n,{box:t,dial:e,ring:i,hit:s},r){let o=n.tokens.length;n.tokens.forEach((a,l)=>{let{x:c,y:h,r:f,pitch:d}=n0(o,l),u=n.cfg.position==="RoPE"?Jo:n.cfg.position==="None"?w0:i3;t(c,h*.5,-.07,.094,h,.13,jo),t(c+.03,h*.5,.008,.025,h,.022,u,!0),e(c,h,.01,f,.18,s3),i(c,h,.105,f*.96,f*.095,jo),i(c,h,.115,f*.932,.019,u,!0),i(c,h,.119,f*.825,.016,w0,!0);for(let p=0;p<24;p++){let _=p*T0/24,y=f*.777;t(c+y*Math.cos(_),h+y*Math.sin(_),.123,f*(p%6?.043:.128),.012,.012,p%6?w0:i3,!0,_)}if(n.cfg.position!=="Sinusoidal"){let p=n.cfg.position==="RoPE";ti(4,l).forEach((y,v)=>{let b=p?y:0,S=p?v?vf:Jo:w0,E=zd(f,v);i(c,h,.133+v*.04,E,.016,w0),b!==0&&i(c,h,.14+v*.04,E,.025,S,!0,0,b%T0);let T=E*Math.cos(b),M=E*Math.sin(b);t(c+T/2,h+M/2,.157+v*.04,E,.021,.018,S,!0,b),i(c+T,h+M,.173+v*.04,.048,.047,S,!0)})}else n.offsets[l].forEach((p,_)=>{let y=_*T0/16,v=Bd(f,p);t(c+Math.cos(y)*v/2,h+Math.sin(y)*v/2,.16,v,.032,.02,p<0?Qv:Jo,!0,y)});e(c,h,.22,.037,.07,jo);let x=Array.from(a).slice(0,14).join("");r(l+1+" / "+x,u,c,h-f-.123,.129,d*.94,.21);let m=n.cfg.position==="RoPE"?" \xB7 "+ti(4,l).join(" / ")+" rad":" \xB7 "+n.cfg.position;s(c,h-.109,d*.94,f*2+.25,{section:"Position",l:0,token:l,head:0,caption:a+m})})}function n8(n,t,{box:e,hit:i},s,r,o){let a=t?n.layers[t-1].rows[r].output:n.input[r],{pre:l}=n.layers[t].cache[r],h=1.44/Math.max(1,...a.map(Math.abs),...l.output.map(Math.abs));e(0,1.88,-.095,6.9,3.72,.25,s3);for(let d=0;d<9;d++)e(0,1.87+.36*(d-4),.04,6.57,.01,.012,d===4?"#929aba":"#26314d",!0);for(let d=0;d<16;d++){let u=(d-7.5)*.403;d===o&&(e(u,1.87,.061,.39,3.07,.018,"#283148",!0),e(u,.29,.129,.39,.045,.03,"#ffcc80",!0));for(let[g,x]of[a[d],l.output[d]].entries()){let m=h*x,p=u+(g?.077:-.077),_=g?Jo:vf;e(p,1.87+m/2,.112,.127,Math.max(.016,Math.abs(m)),.127,jo),e(p,1.87+m/2,.185,.092,Math.max(.015,Math.abs(m)),.013,new ot(_).multiplyScalar(.61),!0),e(p,1.87+m,.16,.14,.026,.135,_,!0)}i(u,1.87,.395,3.45,{section:"Normalization",l:t,token:r,head:0,key:d,caption:"Channel "+(d+1)+" \xB7 "+a[d].toFixed(3)+" \u2192 "+l.output[d].toFixed(3)})}for(let d of[-1,1])e(d*3.44,1.87,0,.12,3.88,.41,jo),e(d*3.44,1.87,.211,.034,3.84,.022,Jo,!0),e(0,1.87+d*1.86,0,6.88,.117,.44,jo);let f=n.cfg.norm==="LayerNorm";f&&e(0,1.87+l.mean*h,.27,6.4,.023,.03,"#ffbd60",!0),s("IN",vf,-2.18,3.52,.17,.89,.23),s(n.cfg.norm,Jo,-.75,3.52,.17,1.76,.23),s(f?"MEAN "+l.mean.toFixed(3):"RMS "+l.rms.toFixed(3),"#ffcc79",1.85,3.52,.17,2.34,.23)}function r3(n,t,e,i,s,r,o){let a=[new Da({metalness:.56,roughness:.415,vertexColors:!0}),new Xi({vertexColors:!0})],l={query:-1,h:0,key:-1},c,h,f=[],d,u=0,g=0,x=0,m,p=-1,_=-1,y=-1,v=2.99;function b(){h&&(n.remove(h),t.packets(),h.traverse(A=>A.geometry?.dispose()),h=null,f=[])}function S(A){x=A,h.userData.instrument===4?(h.position.y=.62+s.getComponent(g),h.scale.set(1,Math.max(1e-4,A),1),h.visible=A>.012):h.scale.setScalar(Math.max(1e-4,A)),e.set(h.position.x,A,h.userData.instrument),t.refresh()}function E(){if(b(),![1,2,3,4,5,6,7,9,10,11,12,13].includes(u))return;if((u===11||u===12)&&!d.encoder){u=0,m=null,e.set(0,0,0);return}h=new Ci,h.userData.instrument=u,h.userData.narrow=innerWidth/innerHeight<.76,h.rotation.y=u>=4?0:-Math.PI/2,u===13?(h.rotation.y=-Math.PI/2,h.position.set(ei,Vo,0),h.add(o.build(d,!0))):u>=11?(h.position.set(-7.94+7*g,8.35,u===11?-11:-5.77),h.rotation.y=-Math.PI/2):u===1?h.position.set(-13,bh,0):u===4?h.position.set(-7.97+g*7,3.74,0):u===6?h.position.set(-7.9+7*g,-3.45,7.63):u===9?h.position.set(2.65,-3.75,7.45):u===10?h.position.set(-3.5+7*g,-3.75,7.45):u===5?h.position.set(-8+7*g,-3.75,7.45):h.position.set(u===2?t0:(u===7?-4.7:-9.6)+g*7,u===7?5.86:u===2?e0:v,0);let A=t8(r);if(c??=Nh(512),c.begin(),u===13)cm(d,A,c.plaque);else if(u>=11)z2(d,g,A,c.plaque,l.query,l.h,l.key,u===12);else if(u===4)q2(d,g,A,c.plaque,i);else if(u===2)e8(d,A,c.plaque);else{let R={1:V2,3:n8,5:$2,6:Y2,7:n3,9:K2,10:Z2}[u];R(d,g,A,c.plaque,d.tokens[p]?p:d.tokens.length-1,_,y)}A.finish(h,a),A.packets.length&&t.packets(A.packets,h),h.add(c.finish()),n.add(h),f=A.zones,S(x)}function T(A,R=0,C=!1){[1,2,3,4,5,6,7,9,10,11,12,13].includes(A)||(A=0);let P=innerWidth/innerHeight<.76,I=u!==A||g!==R||(A===4||A>=11)&&h?.userData.narrow!==P;if(!A&&!h)return;u=A,A&&(g=R),A&&I&&(x=0,E());let L=A?1:0;C||matchMedia("(prefers-reduced-motion: reduce)").matches?(m=null,S(L),A||b()):m={from:x,to:L,start:performance.now()}}function M(A){if(!m)return;let R=_e.smoothstep(A-m.start,0,h.userData.instrument===4?1100:860);S(_e.lerp(m.from,m.to,R)),R>=1&&(m=null,u||b())}function w(A){if(!u||!h||x<.25)return;h.updateMatrixWorld();let R=A.clone().applyMatrix4(h.matrixWorld.clone().invert()),C=ss(),P=null,I=1/0;for(let L of f){let N=L.cell?Ho(L.cell,R):R.intersectBox(L.box,C)?C.distanceTo(R.origin):1/0;N<I&&(P=u===2?{...L.data,dial:!0,box:L.box.clone().applyMatrix4(h.matrixWorld)}:L.data,I=N)}return P}return{set:T,animate:M,pick:w,subject(){if(!u||!h)return;let A=[];for(let{geometry:R}of h.children){if(!R?.attributes.position.count)continue;R.boundingBox||R.computeBoundingBox();let{min:C,max:P}=R.boundingBox;for(let I of[C.x,P.x])for(let L of[C.y,P.y])for(let N of[C.z,P.z])A.push(ss(I,L,N).applyQuaternion(h.quaternion).add(h.position))}return A},delay(A){m&&(m.start+=A)},source(A,R,C){A===l.query&&R===l.h&&C===l.key||(l={query:A,h:R,key:C},u>=11&&E())},edge(){u===4&&E()},channel(A=-1,R=-1,C=-1){p===A&&_===R&&y===C||(y=C,p=A,_=R,(u===1||u>=3&&u!==4&&u<11)&&E())},load(A){d=A,u&&E()}}}function o3(n,t,e){let i=n.index.setUsage(Zi),s=i.array.slice(),r=i.array;return(o,a)=>{let l=0;for(let c of t){let{bounds:h,offset:f,plane:d}=c;if(!o.intersectsBox(h))continue;let{min:u,max:g}=h;for(let x=0;x<3;x++){if(d>=0&&x!==d)continue;let m=x===0?"x":x===1?"y":"z",p=f+(d<0?x*12:0),_=a[m]>g[m]?p:a[m]<u[m]?p+6:-1;if(Math.min(Math.abs(a[m]-u[m]),Math.abs(a[m]-g[m]))<.085){for(let y=0;y<12;y++)r[l++]=s[p+y];continue}if(!(_<0))for(let y=0;y<6;y++)r[l++]=s[_+y]}}e&&(l=e(o,a,r,l)),n.setDrawRange(0,l),l&&(i.clearUpdateRanges(),i.addUpdateRange(0,l),i.needsUpdate=!0)}}function a3(n,t,e,i,s){let r=n.index.setUsage(Zi),o=r.array.slice();r.array=o;let a=new Se;return(l,c,h)=>{s.value=h;let f=l.planes[5],d=f.normal,u=0;for(let g of t){if(!i(g.data))continue;if(a.copy(g.bounds),g.bank>=0){let m=e.getComponent(g.bank);a.max.y+=m,g.data?.stem||(a.min.y+=m)}if(!l.intersectsBox(a))continue;let x=g.range;if(g.options.length){let{min:m,max:p}=a,_=f.constant+d.x*(d.x>0?m.x:p.x)+d.y*(d.y>0?m.y:p.y)+d.z*(d.z>0?m.z:p.z);for(let y of g.options){if(y.limit>_*h)break;x=y.indices}}o.set(x,u),u+=x.length}n.setDrawRange(0,u),u&&(r.clearUpdateRanges(),r.addUpdateRange(0,u),r.needsUpdate=!0)}}function c3(n,{V:t,box:e,led:i,base:s,arch:r,glow:o,path:a,plaque:l,seed:c,zone:h,facadeGlass:f}){let d="#ffb44a",u="#ffdb83",g="#191e34",{ranking:x}=n;s(14.04,4.45,d),r(11.98,d);let m=hh;x.forEach(({token:p,p:_},y)=>{let v=Fi(y,x.length),{height:b,x:S,z:E}=$i(y,x,n.heightScale),T=m+b,M=_/x[0].p,w=new ot(u).multiplyScalar(.55+.45*Math.sqrt(M));h("Output",2,S,(T-2.5)/2,E,.85,T+3.24,1.06,0,n.tokens.length-1,p+" \xB7 "+(_>0&&_<5e-5?"<0.01":(_*100).toFixed(2))+"%",y);let A=new ot(d).multiplyScalar(.58);e(S,-2.645,E,.83,.43,1.075,g),i(S,-2.46,E,.89,.026,1.085,A),e(S,-2.405,E,.806,.07,.982,"#45516e"),b>1e-4&&e(S,m+b/2,E,.702,b,.89,new ot(M,y/19,0),f);for(let R of[-1,1])i(S+.425,-2.63,E+R*.36,.01,.125,.035,w),i(S+R*.35,T+.068,E,.023,.035,.884,w);e(S,T+.038,E,.79,.079,1.01,"#574857"),e(S,T+.092,E,.724,.067,.909,"#141c30"),i(S,T+.087,E,.748,.016,.967,w),l(p,"#fff0d1",S+.037,T+.249,E+.011,.98,.34,"summit"),o(S,T+.16,E,y<3?1.82:.58,d),c(S+.375,m,E,2,b,.28+.11*M,u),a(R=>uh({x:S,z:E},v,R,t()),8,.013+.033*M,w)})}function l3(n){let t=new Ut(-1,-1),e=new he({side:Wn,uniforms:{selection:{value:n},activeTile:{value:t}},vertexShader:`
      uniform vec3 selection; uniform vec2 activeTile;
      attribute vec3 cell;
      attribute vec4 weights;
      varying vec3 tint;
      varying vec4 dial; varying float hot;
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        hot=0.;
        if(cell.z<0.){
          if(activeTile.x==cell.y)hot=(activeTile.y==cell.x?1.:.33);
          else if(activeTile.y==cell.x && activeTile.x>=0.)hot=.15;
          tint=weights.x<0.?vec3(.554,.251,1.):vec3(1.,.525,.106);
          if(weights.x==0.)tint=vec3(.19,.315,.47);
          dial=vec4(weights.zw,weights.x,weights.y);
          return;
        }
        dial=vec4(0.,0.,-2.,0.);
        bool here=floor((selection.x-1.)/4.)==cell.z;
        int head=here?int(mod(selection.x-1.,4.)):0;
        float w=weights[head];
        vec3 hue=vec3(.08,.88,.74);
        if(head==1)hue=vec3(.14,.52,1.);
        if(head==2)hue=vec3(.59,.28,1.);
        if(head==3)hue=vec3(1.,.26,.51);
        tint=w>0.?hue*(.17+.96*w):vec3(.138,.018,.065);
        if(here&&selection.y==cell.x&&selection.z==cell.y)tint=mix(tint,vec3(1.,.88,.61),.66);
      }`,fragmentShader:`
      varying vec3 tint;
      varying vec4 dial; varying float hot;
      float ink(float x,float r,float w){
        return 1.-smoothstep(r-w,r+w,x);
      }
      void main(){
        if(dial.z< -1.5){ gl_FragColor=vec4(tint,1.); return; }
        vec2 p=dial.xy;
        vec2 a=abs(p);
        float w=clamp(length(fwidth(p))*.52,.001,.8);
        float detail=1.-smoothstep(.095,.344,w);
        float value=abs(dial.z);
        vec3 base=tint*(.067+.696*sqrt(value))+hot*vec3(.26,.51,.43);
        if(detail<.001){gl_FragColor=vec4(base,1.);return;}
        float r=length(p);
        vec2 corners=max(a-.824,0.);
        float border=length(corners);
        if(border>.176)discard;
        // Steel casing, an inset lens and a luminous ring on both faces.
        vec3 shell=vec3(.034,.056,.094)*(.91+.37*p.y-.13*p.x);
        shell+=vec3(.103,.15,.19)*ink(abs(border-.105),.027,w)*(.86+.58*p.y);
        shell+=vec3(.07,.123,.161)*ink(abs(r-.842),.017,w);
        vec3 optic=vec3(.009,.016,.034)+tint*(.07+.21*value)*max(0.,1.-r*1.56);
        float glint=length((p-vec2(-.248,.39))*vec2(.8,1.84));
        optic+=vec3(.141,.172,.246)*exp(-glint*glint*14.);
        vec3 color=mix(shell,optic,ink(r,.79,w));
        float ring=ink(abs(r-.689),.082,w);
        float y=p.y/max(.0001,r);
        float lit=smoothstep(dial.w-w*.48,dial.w+w*.48,y)*smoothstep(0.,w*.23,value);
        color+=ring*tint*(.103+lit*1.1);
        float line=max(a.y-.065,a.x-.317);
        if(dial.z>0.)line=min(line,max(a.x-.065,a.y-.317));
        if(dial.z==0.)line=abs(r-.196)-.048;
        color+=tint*ink(line,0.,w)*(.61+.52*value);
        color+=tint*ink(abs(max(a.x-.843,a.y-.83)),.028,w)*step(.803,min(a.x,a.y));
        color+=hot*(.08+ink(abs(border-.127),.049,w))*vec3(.52,.96,.88);
        gl_FragColor=vec4(mix(base,color,detail),1.);
      }`}),i;function s(o,a=!1){let l=[],c=[],h=[],f=[];i=o.layers.map(u=>u.rows),a||i.forEach((u,g)=>{let x=1.47/u.length;u.forEach(({heads:m},p)=>m[0].weights.forEach((_,y)=>{let v=-9.6+7*g+1.84+x*(y-(u.length-1)/2),b=2.01-x*(p-(u.length-1)/2),S=l.length/3;for(let[E,T]of[[-1,-1],[1,-1],[1,1],[-1,1]])l.push(v+E*.405*x,b+T*.405*x,3.55),c.push(p,y,g),h.push(...m.map(M=>M.weights[y]));f.push(S,S+1,S+2,S,S+2,S+3)}))});for(let{rank:u,d:g,value:x,y:m,z:p,fraction:_,threshold:y}of rh(o)){let v=l.length/3;for(let[b,S]of[[-1,-1],[1,-1],[1,1],[-1,1]])a?l.push(p+b*.132,m+S*.132,.061):l.push(ei,m+S*.132,p+b*.132),c.push(g,u,-1),h.push(Math.sign(x)*_,y,b,S);f.push(v,v+1,v+2,v,v+2,v+3)}let d=new me;for(let[u,g,x]of[["position",l,3],["cell",c,3],["weights",h,4]])d.setAttribute(u,new ee(g,x));return d.setIndex(f),new ge(d,e)}function r(o,a){let l=i[o],c=Math.floor((n.x-1)/4)===o?(n.x-1)%4:0,h=g=>Math.max(0,Math.min(l.length-1,Math.floor((.5+g/1.47)*l.length))),f=h(a.x-(-9.6+7*o+1.84)),d=h(2.01-a.y),u=l[d].heads[c].weights[f];return{section:"Attention",l:o,head:c,token:d,key:f,caption:"Q"+(d+1)+" \u2192 K"+(f+1)+" \xB7 "+(u?(u*100).toFixed(2)+"%":"Masked")}}return{build:s,cellAt:r,mark:(o,a)=>t.set(o,a)}}var Oh=[.0025,.005,.0075,.01,.015,.02,.03,.04,.06,.08],i8=Oh.map(n=>n*n);function h3(n,t,e,i,s){if(e-t<2)return[];let r=new Uint8Array(e-t),o=n[t].clone(),a=o.clone(),l=0;function c(d,u,g){a.subVectors(n[d],u);let x=g>0?Math.max(0,Math.min(1,a.dot(o)/g)):0;return a.addScaledVector(o,-x)}function h(d,u,g){if(u-d<=1)return;let x=n[d],m=o.subVectors(n[u],x).lengthSq(),p=-1,_;for(let v=d+1;v<u;v++){let b=c(v,x,m).lengthSq();b>p&&(p=b,_=v)}let y=0;for(;y<g&&p>i8[y];)y++;r[_-t]=y,l|=1<<y,h(d,_,y),h(_,u,y)}h(t,e,Oh.length);let f=[];for(let d=0;d<Oh.length;d++){if(!(l&1<<d))continue;let u=Oh[d],g=[],x=t;for(let m=t+1;m<=e;m++){if(m<e&&r[m-t]<=d)continue;let p=i+2*x,_=i+2*m;if(g.push(p,p+1,_,_,p+1,_+1),m>x+1){let y=n[x],v=o.subVectors(n[m],y).lengthSq();for(let b=x+1;b<m;b++)r[b-t]===d&&s(b,c(b,y,v),u)}x=m}f.push({limit:u,indices:new Uint32Array(g)})}return f}function u3(n,t,e,i){let s={value:0},r=new he({defines:i?{CURVE_DETAIL:1}:{},side:Wn,uniforms:{rowScope:e,tolerance:s,selection:{value:n},rise:{value:t}},vertexShader:`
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
      }`}),o=[],a=[],l=[],c=[],h=[],f=[],d=[];function u(E){if(!E)return!0;let{l:T,head:M,token:w,stem:A}=E,R=Math.floor((n.x-1)/4)===T;if(R&&n.x!==T*4+M+1)return!1;if(A)return!0;let C=R&&n.y>=0?n.y:e.value;return C<0||w===C}let g=[],x=[],m=new F;function p(E,T,M,w,A=null,R=null){let C=Array.from({length:T+1},(V,Y)=>E(Y/T));if(R){let V=new Se().setFromPoints(C).expandByScalar(1.4);a.push({points:C,width:M,bounds:V,bridge:R})}let P=new ot(w),I=l.length/3,L=(V,Y,st)=>{let G=(I+2*V)*4;for(let tt of[G,G+4])x[tt]=Y.x,x[tt+1]=Y.y,x[tt+2]=Y.z,x[tt+3]=st};if(i)for(let V=0;V<C.length;V++)x.push(0,0,0,0,0,0,0,0);let N=T>=64?12:T>=20?10:T,U=d.length;for(let V=0;V<T;V+=N){let Y=Math.min(T,V+N);g.push({options:i?h3(C,V,Y,I,L):[],bounds:new Se().setFromPoints(C.slice(V,Y+1)).expandByScalar(.18),bank:A?.l??-1,data:A,offset:U+V*6,count:(Y-V)*6})}let B=A?A.l*4+A.head+1:0;A&&!A.stem&&o.push({data:A,points:C,width:M,id:B});for(let V=0;V<=T;V++){let Y=l.length/3,st=C[V];m.subVectors(C[Math.min(V+1,T)],C[Math.max(0,V-1)]).normalize();for(let G of[-1,1])l.push(st.x,st.y,st.z),c.push(m.x,m.y,m.z),f.push(M*G,A?.stem?-B:B,A?.token??-1,A?.stem?V/T:A?.key??-1),h.push(P.r,P.g,P.b);V&&d.push(Y-2,Y-1,Y,Y,Y-1,Y+1)}}function _(E){let T=new me;for(let[M,w,A]of[["position",l,3],["axis",c,3],["hue",h,3],["edge",f,4]])T.setAttribute(M,new ee(w,A));if(T.setIndex(d),E){for(let M of g)M.range=T.index.array.subarray(M.offset,M.offset+M.count);T.setAttribute("chord",new ee(x,4)),E.push(a3(T,g,t,u,s))}return g=[],x=[],T.computeBoundingSphere(),T.boundingSphere.radius+=4,l=[],c=[],h=[],f=[],d=[],new ge(T,r)}let y=new F,v=new F;function b(E,T,M,w,A){let R=null;for(let{points:C,width:P,id:I,data:L}of o)if(!(L.l!==A||!u(L)))for(let N=1;N<C.length;N++){let U=E.distanceSqToSegment(C[N-1],C[N],y),B=v.subVectors(y,E.origin).dot(E.direction);B>T&&B<M&&B<w&&U<(P*.55+B*3.2/innerHeight)**2&&(R={...L,d:B},w=B)}return R}function S(E,T,M,w){let A=null,R=1/0,C=null;for(let{points:P,bounds:I,width:L,bridge:N}of a)if(E.intersectsBox(I)){if(N.peak){let U=.025281-E.distanceSqToPoint(N.peak);if(U>=0){let B=v.subVectors(N.peak,E.origin).dot(E.direction)-Math.sqrt(U);B>=T&&B<M&&B<w&&(C=N,w=B)}}if(!C)for(let U=1;U<P.length;U++){let B=E.distanceSqToSegment(P[U-1],P[U],y),V=v.subVectors(y,E.origin).dot(E.direction);if(V<T||V>M||V>w+.05)continue;let Y=L*.5+V*2.1/innerHeight;if(B>Y*Y)continue;let st=B/(V*V);st>=R||(A=N.segments?N.segments[U]:N,R=st)}}return C??A}return{crossHit:S,visible:u,begin(){o=[],a=[]},path:p,finish:_,intersect:b,line(E,T,M,w){p(A=>A===0?E:T,1,M,w)}}}var A0=n=>Math.min(.713,4.05/n),C0=(n,t)=>-11+(n-(t-1)/2)*Math.min(.86,5/t),R0=2.399;function d3({encoder:n,tokens:t}){let e=n.tokens.length,i=nh(n,s=>C0(s,e),R0,A0(e));return i.forEach(({cells:s},r)=>{for(let o of s)o.caption="Source "+(r+1)+" \xB7 "+o.caption,o.section="Source input",o.key={query:r,channel:o.d},o.token=t.length-1}),i}var bf=new ot("#ffc066"),s8=new ot("#ff507d"),Es=11.3,xi=7.011,gi=.857,$o=1.056,Mf=.308,P0=n=>6.425-Mf*n,As=(...n)=>new F(...n),zh=(n,...t)=>new Se().setFromCenterAndSize(n,As(...t)),_f=[[-1,-1],[1,-1],[1,1],[-1,1]];function f3({encoder:n,tokens:t}){let e=n.tokens.length,i=A0(e),s=Math.max(...n.context.flat().map(Math.abs),1e-10);return n.context.map((r,o)=>{let a=C0(o,e),l=n.tokens[o],c=t.length-1,h="Memory "+(o+1)+" \xB7 "+l,f={section:"Cross-attention",head:0,l:0,token:c,caption:h,key:{query:c,key:o}},d=r.map((p,_)=>{let y=Es+(Math.floor(_/4)-1.5)*.381,v=(_%4-1.5)*.213*i,b=As(y,xi,a+v);return{...f,p:b,value:p,d:_,energy:Math.abs(p)/s,tint:p<0?s8:bf,box:zh(b,.377,.01,.211*i),caption:h+" \xB7 C"+(_+1)+" \xB7 "+p.toFixed(5),key:{...f.key,channel:_}}}),u=[-1,1].map(p=>d.map(_=>({..._,box:zh(As(Es,P0(_.d),a+p*.5*i),1.42,Mf,.008)}))),g=zh(As(Es,.5*($o+xi),a),2*gi,xi-$o,i);function x(p){let _=p.x-Es,y=(p.z-a)/i;if(p.y>=xi-1e-5){let v=Math.floor(_/.381+2),b=Math.floor(y/.213+2);if(v>=0&&v<4&&b>=0&&b<4)return d[4*v+b]}if(Math.abs(y)>.4999&&Math.abs(_)<.71){let v=Math.round((P0(0)-p.y)/Mf);if(v>=0&&v<16)return u[y>0?1:0][v]}return f}let m={box:zh(As(Es,xi,a),2*gi,1e-5,Math.min(.86,5/e)),resolve:x,caption:h};return{z:a,depth:i,cells:d,box:g,rim:m,resolve:x,caption:h}})}function p3({cells:n,z:t,depth:e},i){let s=Es,r=e*.5-.008,o=Math.min(.094,r*.48),a=[[gi,r-o],[gi-o,r],[-gi+o,r],[-gi,r-o],[-gi,-r+o],[-gi+o,-r],[gi-o,-r],[gi,-r+o]];for(let l=0;l<8;l++){let c=a[l],h=a[(l+1)%8],f=[[c,$o],[c,xi-.008],[h,xi-.008],[h,$o]],d=Math.hypot(c[0]-h[0],c[1]-h[1]);i(f.map(([[u,g],x])=>As(s+u,x,t+g)),f.map(([u,g])=>[u===c?0:d,g,d,9]),bf)}for(let l of[$o,xi-.008]){let c=l===$o?a:a.slice().reverse();i(c.map(([h,f])=>As(s+h,l,t+f)),c.map(([h,f])=>[f,h,r,6]),bf)}for(let l of n){let c=_f.map(([h,f])=>[h,f,l.energy,7]);i(_f.map(([h,f])=>As(l.p.x+.18*h,xi,l.p.z-.1*e*f)),c,l.tint);for(let h of[-1,1])i(_f.map(([f,d])=>As(s+h*.71*f,P0(l.d)+.154*d,t+h*e*.5)),c,l.tint)}}var Sf=n=>n.reduce((t,e,i)=>Math.abs(e)>Math.abs(n[t])?i:t,0),sr=(n,t)=>-9.6+n*7+3.655+t*.424;function m3(n,t,e){let i=[],r=n.downWeights.map(c=>c.map((h,f)=>h*n.product[f]*n.routing[n.expert])),o=r.map(Sf),a=Sf(r.map((c,h)=>c[o[h]])),l=o[a];for(let c of[2,3]){let h=c===3,f=h?n.down:n.product,d=Math.max(...f.map(Math.abs),1e-10);f.forEach((u,g)=>{let x=sr(t,h?4:g%4),m=-11+(h?g-7.5:Math.floor(g/4)-3.5)*(h?.326:.652),p=1.524,_=Math.abs(u)/d,y=.52+2.25*_,v={query:e,neuron:h?o[g]:g,index:h?g:Sf(r.map(b=>b[g]))};i.push({l:t,b:c,d:g,x,y:p+y*.5,z:m,base:p,h:y,tip:p+y,side:1,w:.194,depth:h?.151:.284,strength:_,value:u,key:v,tint:h?"#ffae66":"#46efc1",active:g===(h?a:l),caption:"Source "+(e+1)+(h?" \xB7 Down ":" \xB7 SiLU \xD7 Up ")+(g+1)+" \xB7 "+u.toFixed(4)})})}return i}var rr=(...n)=>new F(...n),g3=n=>rr(n.x,n.tip,n.z),Bh=n=>rr(n.x,4.58,n.z);function wf(n,t){return ii(Bh(n),Bh(t),.195)}var Tf=n=>.15+1.29*n;function x3(n,t,e){let i=[],[s,r]=e.filter(l=>l.active),o=n.routing.length>1;if(o){let l=n.expert,c=sr(t,l),h=n.routing[l];i.push(Xn({b:4,d:l,active:!0,tint:"#ffc066"},h,ii(rr(c,1.433+Tf(h),-8.12),rr(c,1.433,-8.12)),0,.12,3))}for(let l of e){let{x:c,z:h,base:f,tip:d,d:u}=l,g=l.b===2,x=h+.974*l.depth,m=rr(c,f+.28,x);if(g)for(let _ of[0,1]){let y=c+(_?1:-1)*.159,v=rr(y,f+.025,h+.245),b=rr(y,f+.188,h+.245),[S,,E]=Ui[_],T=n[S][u],M={b:_,tint:E,d:u,active:l.active};i.push(Xn(M,T,ii(v,b),o?.12:0,.225)),i.push(Xn(M,_?T:T/(1+Math.exp(-T)),ii(b,m,0,.039),.225,.367,4))}let p=(_,y=rr())=>{let v=(g?_:1-_)*1.25;return y.set(c,m.y+(d-m.y)*Math.min(1,v),h+(x-h)*Math.min(1,5-4*v))};i.push(Xn(l,l.value,p,g?.367:.836,g?.555:1))}let a=s.value*n.downWeights[r.d][s.d]*n.routing[n.expert];return i.push(Xn(s,s.value,ii(g3(s),Bh(s)),.555,.613,1)),i.push(Xn(s,a,wf(s,r),.613,.78,2)),i.push(Xn(r,r.value,ii(Bh(r),g3(r)),.78,.836,1)),i}var I0="#223958",Hh="#294966",Qo="#0a172c",Cn="#46f7dd",y3="#8ccaff",ri="#ffc066",zi=(n,t)=>new ot(n).multiplyScalar(t),r8=(n,t)=>zi(t,.12+.78*Math.abs(Math.tanh(n))),Ef=n=>n.indexOf(Math.max(...n));function v3(n,{V:t,chambers:e,boxes:i,sourcePipes:s,frames:r,orb:o,glass:a,box:l,led:c,glow:h,line:f,path:d,plaque:u,zone:g,seed:x,register:m,colors:p}){let{encoder:_}=n,y=_.tokens.length,v=R=>C0(R,y),b=A0(y),S=n.tokens.length-1,E=(R,C,P,I)=>f(t(...R),t(...C),P,I);function T(R,C,P){l(R,.58,-11,C,.51,6.85,Qo),l(R,.91,-11,C-.24,.175,6.656,I0),l(R,.254,-11,C-.48,.168,6.285,Hh);for(let I of[-1,1]){let L=-11+3.44*I;c(R,.423,L,C-.054,.044,.048,zi(P,.54)),c(R,.844,L-.107*I,C-.26,.028,.048,P);for(let N of[-1,1]){let U=R+C*.351*N,B=-11+2.663*I;l(U,-2.04,B,C*.19,4.5,.963,Qo),l(U,-.352,B,C*.233,.854,1.3,I0),l(U,-4.089,B,C*.25,.634,1.4,Hh),c(U,-.716,B,C*.241,.052,1.32,zi(P,.4)),c(U,-3.899,B,C*.253,.062,1.41,zi(P,.4));for(let V of[-1,1])c(U+V*C*.062,-2.372,B+I*.49,.033,2.28,.025,zi(P,.26))}for(let N=0;N<4;N++)c(R+(N-1.5)*C*.2,1.009,L-I*.35,C*.165,.019,.063,zi(P,.42))}}function M(R,C){r.add(R,C,3.602,-11,.891),l(R,3.602,-11,.032,4.96,5.9,C,a);for(let P of[-1,1])h(R,5.93,-11+P*2.78,1.63,C)}T(-12.847,3.64,Cn),T(11.31,2.405,ri),M(-10.696,Cn),M(10.18,ri);let w=d3(n),A=f3(n);for(let R=0;R<y;R++){let C=v(R),P=_.tokens[R],I=Array.from(P).slice(0,14).join("");ih(w[R],r.facet),i.push(w[R]),u(I,Cn,-13,R0+.728,C,2.2,b-.121,"up"),h(-13,R0+.878,C,1.49,Cn,v(1)-v(0),y),p3(A[R],r.facet),i.push(A[R].rim,A[R]),l(-13,1.467,C,2.834,.27,b,I0),c(-13,1.63,C,2.722,.035,.65*b,zi(Cn,.62)),h(11.3,7.022,C,1.091,ri,v(1)-v(0),y);let L=[t(-12.579,3.068,C)];for(let N=0;N<3;N++){let U=-9.6+7*N;L.push(t(U+3.3,3.068,C),t(U+3.397,1.278,C),t(U+5.609,1.278,C),t(U+5.73,3.068,C))}L.push(t(10.421,3.068,C));for(let N=1;N<L.length;N++)f(L[N-1],L[N],.034,Cn);for(let N=0;N<9;N++)x(0,3.098,C,-4,0,.119+.006*N,N%2?Cn:y3);g("Encoder",0,-13,R0,C,2.738,1.458,b,0,S,"Source "+(R+1)+" \xB7 "+P,-1,{query:R,key:Ef(_.layers[0].rows[R].heads[0].weights)})}u("SOURCE",Cn,-12.844,.631,-7.56,2.92,.348),u("MEMORY",ri,11.31,.631,-7.56,2.116,.339);for(let R of[-1,1])for(let C=0;C<3;C++){let P=3.266+C*.126,I=C===1?"#d1fff4":Cn;d(L=>t(-10.2+21*L,P+.11*Math.sin(12*Math.PI*L),-11+R*(2.67+.81*Math.sin(6*Math.PI*L)**2)),144,C===1?.052:.031,I);for(let L=0;L<11;L++)x(0,P,R,-3,0,.123+C*.011,I)}return _.layers.forEach(({rows:R},C)=>{let P=-9.6+7*C;T(P+2.91,6.7,Cn),M(P,Cn),M(P+3.25,y3),u("ENCODER 0"+(C+1),Cn,P+2.91,.63,-7.56,3.8,.358);let I=R.at(-1);l(P+1.58,2.495,-11,2.666,.639,5.92,Qo),l(P+1.58,2.164,-11,2.79,.136,6.026,I0),c(P+1.58,2.064,-11,2.74,.052,5.92,Cn);for(let G=0;G<4;G++){let tt=P+.626+G*.645,it=p[G];l(tt,2.935,-11,.61,.267,6,Hh),c(tt,3.074,-11,.526,.044,5.94,zi(it,.48));for(let $=0;$<y;$++){let ft=v($);c(tt,3.156,ft,.286,.118,b*.485,it),c(tt,3.201,ft,.126,.103,b*.314,"#ceffff")}for(let $=0;$<4;$++)c(tt,2.739-$*.136,-8.015,.542,.087,.053,r8(I.heads[G].value[$],it));for(let $ of y===1?[0]:[0,y-1])R[$].heads[G].weights.forEach((mt,Tt)=>{let yt=v(Tt),$t=v($),z=.38+Math.sqrt(mt)*.7,Zt=zi(it,z),At=Q1(tt,yt,$t);m("encoder",C,G,$,Tt,mt,it,At),d(At,20,.019+.115*mt,Zt),x(tt,3.226,yt,-1,$t,.42+.35*mt,Zt)});h(tt,3.55,-11,3.42,it);let W=G%2?y-1:0;g("Encoder",C,tt,4.411,-11,.639,4.41,6.14,G,S,"Encoder "+(C+1)+" \xB7 H"+(G+1),-1,{query:W,key:Ef(R[W].heads[G].weights)})}let L=m3(I,C,y-1);e.push(...L),s[C]=x3(I,C,L);let N=sr(C,2);l(N,1.213,-11,2.117,.426,5.57,I0),c(N,1.203,-8.206,2.03,.052,.039,Cn);for(let G=0;G<5;G++){let tt=sr(C,G);l(tt,1.475,-11,.399,.098,5.25,Qo),c(tt,1.449,-11,.405,.024,5.28,G===4?ri:Cn)}for(let G of L){let{x:tt,y:it,z:W,h:$,w:ft,depth:mt,base:Tt,active:yt,strength:$t,key:z,caption:Zt,tint:At}=G;g("Encoder MLP",C,tt,it,W,2*ft,$,2*mt,0,S,Zt,-1,z,Dt=>Ho(G,Dt)),(yt||$t>.28)&&x(tt-ft,Tt,W,-9,$,.29+$t*.16,At)}let[U,B]=L.filter(G=>G.active),V=I.product[U.d]*I.downWeights[B.d][U.d]*I.routing[I.expert],Y={section:"Encoder MLP",l:C,head:0,token:S,key:U.key,caption:"N"+(U.d+1)+" \u2192 C"+(B.d+1)+" \xB7 "+V.toFixed(4)};for(let G of[U,B]){let tt=4.58-G.tip;c(G.x,G.tip+.5*tt,G.z,.048,tt,.048,G.tint),c(G.x,4.58,G.z,.149,.125,.135,G.tint),h(G.x,G.tip,G.z,1.74,G.tint)}d(wf(U,B),18,.036,ri,null,Y);for(let G=0;G<4;G++){let tt=sr(C,G),it=I.routing[G];if(I.routing.length===1){G===1&&u("SiLU \xD7 Up",Cn,N-.212,1.332,-8.192,1.535,.183);continue}let W=Tf(it),$=1.433+W*.5,ft=I.expert===G?ri:"#688aa4";l(tt,$,-8.24,.36,W,.173,Qo),c(tt,$,-8.143,.274,W,.027,ft),c(tt,$+W*.5,-8.24,.365,.059,.176,ft),u("E"+(G+1),ft,tt,1.333,-8.192,.394,.167),g("Encoder MLP",C,tt,$,-8.222,.365,W+.061,.213,0,S,"Expert "+(G+1)+(I.expert===G?" \xB7 routed":"")+" \xB7 "+(100*it).toFixed(2)+"%",-1,U.key)}u("\u2193",ri,sr(C,4),1.334,-8.192,.32,.17),n.layers[C].rows.at(-1).cross.heads.forEach(({weights:G},tt)=>{let it=P+.52+tt*.77,W=p[tt];l(it,2.731,-7.1,.668,2.51,.62,Qo),l(it,2.92,-7.1,.611,1.684,.67,Hh),c(it,3,-6.749,.316,1.58,.05,W),c(it,4.011,-7.1,.639,.064,.599,ri),x(11.29,4.069,-7.1,-2,it,.229+.018*tt,ri);let $=Ef(G),ft=mt=>"Cross "+(C+1)+" \xB7 H"+(tt+1)+" \u2192 K"+(mt+1);g("Cross-attention",C,it,2.77,-7.1,.69,2.63,.67,tt,S,ft($),-1,{query:S,key:$}),G.forEach((mt,Tt)=>{let yt=(Tt-(y-1)/2)*.61/y;x(it,4.09,-7.1,5,mt,.28+.47*mt,W,0,yt);let $t=tm(it,yt,mt);m("cross",C,tt,S,Tt,mt,W,$t);let z=Tt===$?$t(15/24):null;z&&(o(z.x,z.y,z.z,.159,zi(W,1.64)),h(z.x,z.y,z.z,1.64,W)),d($t,24,.021+.094*mt,zi(W,.48+.69*Math.sqrt(mt)),null,{section:"Cross-attention",peak:z,l:C,head:tt,token:S,caption:ft(Tt)+" \xB7 "+(mt*100).toFixed(2)+"%",key:{query:S,key:Tt}})})}),u("CROSS",ri,P+1.638,1.78,-6.706,2.582,.337)}),E([11.3,4.069,-7.93],[11.3,4.069,-7.1],.086,ri),E([11.3,4.069,-7.1],[-9.15,4.069,-7.1],.067,ri),{source:!0,slots:w,selection:{t:-1,d:0},offsets:_.offsets,storage:A}}var Gh=new F,$r=(n,t,e)=>n+(t-n)*e,_3=Es-gi-.031;function o8(n,t,e,i,s=new F){let r=P0(t.d),o=n.depth*.5+.012,a=n.z+e*o,l=Es-e*.71*.77,c=l+e*.71*1.54*t.energy;if(i<.2){let h=i/.2;return s.set(_3,$r(3.068,r,h),$r(n.z,a,h))}if(i<.34)return s.set($r(_3,l,(i-.2)/.14),r,a);if(i<.56)return s.set($r(l,c,(i-.34)/.22),r,a);if(i<.85){let h=(i-.56)/.29;return s.set($r(c,t.p.x,h),$r(r,xi+.025,h),a)}return s.set(t.p.x,xi+.025,$r(a,t.p.z,(i-.85)/.15))}function b3({step:n,phase:t},e,i){if(!n.source||!n.memory||t<=0||t>=1)return 0;let s=e.storage,r=0;for(let o=0;o<s.length;o++){let a=s[o];for(let l of a.cells){let c=n.values[o][l.d];if(!c)continue;let h=t*1.063-l.d%4*.021;if(h<=0||h>=1)continue;let f=Math.min(1,h*14,(1-h)*14)*Math.sqrt(l.energy);for(let d=-1;d<=1;d+=2)for(let u=0;u<sn;u++){let g=u/(sn-1),x=h-.07*g;if(x<0)break;o8(a,l,d,x,Gh);let m=f*(1-.85*g)**2*(x<.2?.42:.85);i[r++]=Gh.x,i[r++]=Gh.y,i[r++]=Gh.z,i[r++]=-8,i[r++]=(.24+.168*Math.sqrt(l.energy))*(1-.5*g),i[r++]=x,i[r++]=c,i[r++]=m*l.tint.r,i[r++]=m*l.tint.g,i[r++]=m*l.tint.b,i[r++]=o,i[r++]=l.d,i[r++]=d<0?15:16}}}if(r>i.length)throw new Error("Source memory pulse capacity exceeded");return r/An}function M3(n,t){let e=new Float32Array(An*em*sn),i=new Ta(e,An).setUsage(rd),s=new me;for(let[o,a,l]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])s.setAttribute(o,new Ea(i,a,l));let r=new hi(s,t);return r.frustumCulled=!1,r.visible=!1,n.add(r),(o,a,l)=>{let c=0;if(o){let{section:h,transfer:f}=o.step;f?c=a.write(o,e):o.step.memory?c=b3(o,a.source,e):h==="Output"?c=c2(o,a.readout,e,l.z===13?l.y:0):h==="Input"||h==="Position"?c=o.step.source?lf(o,a.source,e):lf(o,a.entry,e,l.z===1?l.y:0):c=p2(o,a.pipes,e,a.sourcePipes),(h==="KV cache"||h==="Position"&&l.z!==1)&&(c=sm(o,a.entry,e,c,l.z===2?l.y:0))}r.visible=c>0,c&&(s.setDrawRange(0,c),i.clearUpdateRanges(),i.addUpdateRange(0,c*An),i.needsUpdate=!0)}}function S3(n,t){let e=new Set,i=new Set,s=new Set;for(let r of t){for(let o of r.textures)s.add(o);s.add(r.depthTexture)}for(let r of n)r.traverse(o=>{if(o.isInstancedMesh&&e.add(o),o.geometry&&e.add(o.geometry),!o.material)return;let a=Array.isArray(o.material)?o.material:[o.material];for(let l of a)if(!e.has(l)){e.add(l);for(let c of Object.values(l))c?.isTexture&&i.add(c);for(let c of Object.values(l.uniforms??{}))c.value?.isTexture&&i.add(c.value)}});for(let r of e)r.dispose();for(let r of i)s.has(r)||r.dispose();for(let r of t)r.dispose()}function a8(n,t,e){return e.position.copy(n.position),e.position.y=t*2-n.position.y,e.quaternion.copy(n.quaternion),e.quaternion.x*=-1,e.quaternion.z*=-1,e.projectionMatrix.copy(n.projectionMatrix),e.projectionMatrix.elements[9]*=-1,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld(),e}function w3(n,t){let e=new gn(1,1),i=new mn,s={horizon:{value:n.background},groundY:{value:t.position.y}},r=new de,o=new F,a=new Ut;Object.assign(s,{reflected:{value:null},mirrorView:{value:r},mirrorEye:{value:o},mirrorPixel:{value:a},strength:{value:0}});let l=!1;function c(){l=!1,s.reflected.value=null}function h(f,d,u,g,x,m,p,_){let y=t.position.y;s.strength.value=0;let v=m*_e.smoothstep(d.position.y-y,.12,1.5);if(!(v<=1e-4)){if(!p){a8(d,y,i),e.setSize(Math.ceil(g/5),Math.ceil(x/8)),u(e.height,!0,i),t.visible=!1;try{f.setRenderTarget(e),f.render(n,i)}finally{t.visible=!0}_&&f.getContext().flush(),l=!0,r.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o.copy(d.position),a.set(1/g,1/x),s.reflected.value=e.texture}l&&(s.strength.value=v)}}return{uniforms:s,reset:c,render:h,target:e}}var T3=`
void main(){
 vec3 amount=vec3(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec3 c=texture2D(source,v+vec2(float(i),float(j))*pixel*2.).rgb;
  amount+=c*smoothstep(.155,.86,max(max(c.r,c.g),c.b));
 }
 gl_FragColor=vec4(amount/9.,1.);
}`,E3=`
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
}`,A3=`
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
}`;function Af(n,t){return t?4.027+1.249*_e.smoothstep(n,-12.5,-8)+2.33*_e.smoothstep(n,7.5,9.15):.076+1.058*(1-_e.smoothstep(n,-10.93,-9.57))}var L0=new F;function yi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;L0.copy(t),L0[i]=0,L0.normalize();let c=.5*o/(o+a),h=1-L0.angleTo(n)/l;return Math.sign(L0[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Wh=class n extends _n{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,x=new F,m=.5/o;for(let p=0,_=0;p<f.length;p+=3,_+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),u[_+0]=yi(x,c,"z","y",r,i),u[_+1]=1-yi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),u[_+0]=1-yi(x,c,"z","y",r,i),u[_+1]=1-yi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),u[_+0]=1-yi(x,c,"x","z",r,t),u[_+1]=yi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),u[_+0]=1-yi(x,c,"x","z",r,t),u[_+1]=1-yi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),u[_+0]=1-yi(x,c,"x","y",r,t),u[_+1]=1-yi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),u[_+0]=yi(x,c,"x","y",r,t),u[_+1]=1-yi(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function C3(n,t){let e=new Wh(1.66,.46,.58,1,.045),i=new Oa;i.index=e.index;for(let S of["position","normal","uv"])i.setAttribute(S,e.getAttribute(S));let s=["lane","first","second","third","fourth"].map(S=>{let E=new wr(new Float32Array(64),4);return E.setUsage(Zi),i.setAttribute(S,E),E}),r=document.createElement("canvas");r.width=512,r.height=2048;let o=r.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(r.width*r.height),l=new Ao(a,512,2048,ko);l.minFilter=Yi,l.magFilter=Jn,l.generateMipmaps=!0,l.anisotropy=4;let c=new he({uniforms:{...t,words:{value:l},height:{value:0},launch:{value:new We},fade:{value:1},burst:{value:1},follow:{value:0},ghost:{value:1}},depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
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
   }`}),h=new ge(i,c);h.frustumCulled=!1,h.visible=!1,h.renderOrder=2,n.add(h);let f,d,u,g=new Se,x=new F,m=new F,p=new F;function _(S){let E=S.source?Math.min(.86,5/S.tokens.length):Math.min(.94,6/S.tokens.length),T=Math.min(.641,.825*E);return{pitch:E,width:T}}function y(S){if(!h.visible||c.uniforms.fade.value<.2||u.guided)return;if(u.sample)return g.setFromCenterAndSize(u.pose,p.set(1.66,.46,.641)),S.intersectBox(g,x)?{receipt:!0,caption:u.step.tokens[0]+" \xB7 Inspect sample"}:void 0;let{step:E,x:T}=u,{pitch:M,width:w}=_(E),A=Af(T,E.source),R=(E.source?-11:0)-M*.5*(E.tokens.length-1),C=1/0,P;p.set(1.66,.46,w);for(let I=E.focus;I<E.focus+E.values.length;I++){if(I<E.skip||(m.set(T,A,R+M*I),g.setFromCenterAndSize(m,p),!S.intersectBox(g,x)))continue;let L=S.origin.distanceTo(x);L>=C||S.origin.distanceTo(m)<.45||(C=L,P={packet:u,token:I,caption:E.tokens[I]+" \xB7 "+E.label})}return P}function v(S){o.fillStyle="black",o.fillRect(0,0,512,2048),o.textAlign="center",o.textBaseline="middle",o.fillStyle="white";for(let[T,M]of S.entries()){let w=Array.from(M).slice(0,14).join(""),A=_(f).width,R=Math.min(448/1.66,124/A),C=Math.floor(.61*A*R);do o.font="600 "+C--+"px monospace";while(o.measureText(w).width>1.442*R&&C>10);o.fillText(w,256,128*T+64)}let E=o.getImageData(0,0,r.width,r.height).data;for(let T=0;T<a.length;T++)a[T]=E[T*4];l.needsUpdate=!0,d=S}function b(S){u=S;let E=S?.step;if(h.visible=!!E?.values.length,!h.visible)return;if(E!==f){f=E,E.tokens!==d&&v(E.tokens);let M=d.length,{pitch:w,width:A}=_(E),R=0;E.values.forEach((C,P)=>{let I=E.focus+P;if(!(I<E.skip)){s[0].setXYZW(R,w*(I-.5*(M-1)),A,I,+(I===M-1));for(let L=0;L<4;L++)s[L+1].setXYZW(R,...C.slice(4*L,4*L+4));R++}}),i.instanceCount=R;for(let C of s)C.needsUpdate=!0}let T=c.uniforms;S.sample||(T.height.value=Af(S.x,S.step.source)),S.sample?T.launch.value.set(S.pose.x,S.pose.y,S.pose.z,1):T.launch.value.setScalar(0),T.fade.value=S.sample?S.fade:1-_e.smoothstep(S.x,12.38,13.42),T.burst.value=1-S.phase,T.ghost.value=S.guided?0:1,T.follow.value=S.follow?1:0}return{carry:b,pick:y}}function R3(n,t,e,i,s,r,o,a,l){let c=new gn(1,1,{depthTexture:new Ar(1,1,Ki)}),h=new gn(1,1,{depthBuffer:!1}),f=new gn(1,1,{depthBuffer:!1}),d=new gn(1,1,{depthBuffer:!1}),u=new gn(1,1,{depthBuffer:!1}),g=w3(t,l.plane),x={...g.uniforms,twin:{value:0},district:{value:new F},districtSize:{value:new F},reading:{value:new Ut},held:{value:d.texture},blend:{value:1},source:{value:c.texture},rowScope:o,focal:{value:a},rise:{value:r},selection:{value:s},depthMap:{value:c.depthTexture},bloom:{value:h.texture},atmosphere:{value:f.texture},focus:{value:35},pixel:{value:new Ut},clock:{value:0},sweep:{value:-60},inPass:{value:0},fillKV:{value:new F},addressing:{value:new F},projecting:{value:-1},addAt:{value:-100},plane:{value:0},eye:{value:e.matrixWorld},projectInv:{value:e.projectionMatrixInverse},still:{value:d.texture},resolution:{value:new Ut}},m=new di(2,2);function p(K){return new ge(m,new he({uniforms:x,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 v;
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
float deck=focal.z==7.?p.y-${5.86}+2.99:p.y;
float local=(1.-smoothstep(radius,radius+.31,abs(p.x-focal.x)))*smoothstep(2.84,3.1,deck)*(1.-smoothstep(depth,depth+.2,abs(p.z)));
if(focal.z==1.)local=smoothstep(.62,.83,p.y)*(1.-smoothstep(3.49,3.82,abs(p.z)))*(1.-smoothstep(1.85,2.12,abs(p.x-focal.x)));
if(focal.z==5.||focal.z==6.||focal.z>=9.)local=smoothstep(4.56,5.1,p.z)*(1.-smoothstep(4.8,5.3,abs(p.x-focal.x)))*smoothstep(-4.2,-3.85,p.y);
if(focal.z>=11.)local=smoothstep(7.69,7.97,p.y)*(1.-smoothstep(1.9,2.4,abs(p.x-focal.x)));
if(focal.z==13.)local=smoothstep(5.17,5.53,p.y)*(1.-smoothstep(.36,.71,abs(p.x-focal.x)))*(1.-smoothstep(3.8,4.,abs(p.z)));
return factor*(1.-focal.y*(1.-local)*.95);}
 ${K}`}))}let _=p(T3),y=p(E3),v=p(A3);v.frustumCulled=!1;let b=` if(sweep>-40.){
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
`,S=p(`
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
 ${b}
 gl_FragColor=vec4(c,1.);
 }`);S.frustumCulled=_.frustumCulled=y.frustumCulled=!1;let E=p(`
 uniform sampler2D held;
 uniform float blend;
 void main(){
 vec3 c=texture2D(still,v).rgb;
 if(blend<1.)c=mix(texture2D(held,v).rgb,c,blend);
 ${b}
 gl_FragColor=vec4(c,1.);
 }`);E.frustumCulled=!1;let T=new Sr,{carry:M,pick:w}=C3(T,x),A=Rm(T,x),R=new me,C=new he({uniforms:x,transparent:!0,depthWrite:!1,depthTest:!1,blending:Qn,vertexShader:`${zm}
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
 if(inPass>0. && (path.x==1. || path.x==-1. || path.x==2. || path.x==5. || path.x==-9.)){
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
 else if(path.x==-4.){
    p.x=-12.579+23.*phase;
    float lane=mod(max(0.,p.x+9.6),7.);
    p.y-=1.79*clamp(min((lane-3.30)/.097,(5.73-lane)/.121),0.,1.);
 }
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
 }`}),P,I=M3(T,C),L=new hi(R,C);L.frustumCulled=!1,T.add(L);let N=!0,U=!1,B=0,V=!1,Y=1/0,st=1,G=!0,tt=0,it=M2(),W=new de,$=new de;function ft(K,q){K.dispose();for(let[ct,Lt,Bt]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])K.setAttribute(ct,new ee(q.flatMap(O=>O.slice(Bt,Bt+Lt)),Lt))}let mt;function Tt(K,q){if(mt&&(T.remove(mt),mt.geometry.dispose(),mt=null),!K?.length)return;let ct=new me;ft(ct,K),mt=new hi(ct,C),mt.matrixAutoUpdate=!1,mt.frustumCulled=!1,mt.matrix=q.matrix,T.add(mt)}function yt(K,q,ct,Lt,Bt){P=Bt,x.addressing.value.set(ah(Lt).pitch,q,Math.max(1,Lt.width/8)),g.reset(),x.twin.value=ct?1:0,Y=42e4-Math.max(0,q-8)*14500,ft(R,K),N=!0}let $t=new Ut,z=!0,Zt=0,At=0;function Dt(K,q,ct){if(ct){let Lt=x.sweep.value;x.sweep.value=-50,u.setSize(c.width,c.height),n.setRenderTarget(u),n.render(S,e),n.setRenderTarget(null),x.sweep.value=Lt,x.held.value=u.texture,Zt=210,At=K}Zt>0&&(Zt=q?0:Math.max(0,Zt-Math.min(34,K-At)),At=K,x.blend.value=1-_e.smoothstep(Zt,0,210),Zt||(x.held.value=d.texture,u.setSize(1,1)))}function Rt(K,q,ct,Lt,Bt,O,D,Z,nt){M(A(Z)??D),x.inPass.value=D?1:0,I(D,P,a);let dt=!$.equals(e.projectionMatrix);for(let Vt=0;Vt<16&&!dt;Vt++)dt=Math.abs(W.elements[Vt]-e.matrixWorld.elements[Vt])>1e-10;dt&&($.copy(e.projectionMatrix),W.copy(e.matrixWorld)),G&&(st=it.observe(K-tt,dt&&V&&!nt&&!U&&!document.hidden,O)),tt=K,U?(B=0,U=!1):dt&&(B=K+160);let rt=z&&nt&&O&&K<B&&st<.8&&!D&&!Z;rt&&(B=0),n.getSize($t);let Yt=$t.x*$t.y*Bt*Bt,_t=nt&&G&&O?Math.max(st,.58):st,Wt=G&&_t<.62?Math.min(_t,Math.max(.38,Math.sqrt(Y/Yt))):_t;for(let Vt=rt?2:1;Vt>0;Vt--){let xt=Vt===2||K<B,Ct=xt&&st<.8,ne=rt&&!xt,Pt=Ct&&G&&O&&Yt>56e4;Dt(K,!ne&&(dt||N),ne||V&&!xt&&st<.8&&!dt&&!N);let It=Pt?Bt*Wt:Bt;n.getPixelRatio()!==It&&(n.setPixelRatio(It),N=!0);let te=n.getDrawingBufferSize(x.resolution.value),X=q==null?-50:-14+q*28;if(x.sweep.value=X,x.plane.value=ct,D&&x.fillKV.value.set(i0(D,0),i0(D,1),i0(D,2)),x.projecting.value=D?.step.section==="KV cache"?D.step.layer:-1,x.addAt.value=D&&!D.step.source&&D.step.section==="Residual"?D.step.x:-100,dt||N||xt!==V||Ct&&q!=null){let vt=xt?Pt?1:Wt:Math.max(1,Math.min(1.55,Math.sqrt(26e5/(te.x*te.y)))),Et=Math.ceil(te.x*vt),Ht=Math.ceil(te.y*vt);c.setSize(Et,Ht),d.setSize(Pt?1:Math.min(Et,te.x),Pt?1:Math.min(Ht,te.y)),h.setSize(Math.ceil(Et/6),Math.ceil(Ht/6)),x.pixel.value.set(1/Et,1/Ht),x.focus.value=e.position.distanceTo(i.target);let Mt=Math.max(a.y,Math.min(1,r.x+r.y+r.z),x.reading.value.y);g.render(n,e,Lt,Et,Ht,1-Mt,Ct,O),Lt(Ht,Ct),n.setRenderTarget(c),n.render(t,e),n.setRenderTarget(h),n.render(_,e),f.setSize(h.width,h.height),n.setRenderTarget(f),n.render(v,e),Pt||(n.setRenderTarget(d),n.render(Ct?S:y,e)),n.setRenderTarget(null),N=!1,V=xt}if(Ct&&!Pt&&(x.sweep.value=-50),x.clock.value=(D?.elapsed??K)*.001,O&&!xt&&X<=-40&&x.blend.value===1&&d.width===te.x&&d.height===te.y){let vt=n.getContext();n.clear(!0,!1,!1),n.setRenderTarget(d),vt.bindFramebuffer(vt.DRAW_FRAMEBUFFER,null),vt.blitFramebuffer(0,0,te.x,te.y,0,0,te.x,te.y,vt.COLOR_BUFFER_BIT,vt.NEAREST),n.setRenderTarget(null)}else n.render(Pt?S:E,e);x.sweep.value=X,n.autoClear=!1,n.render(T,e),n.autoClear=!0,ne&&Dt(K,!0,!1),Ct&&O&&z&&(z=!1,n.getContext().flush())}}return{pick:w,load:yt,packets:Tt,render:Rt,release(){S3([t,T,_,v,y,S,E],[c,h,f,d,u,g.target])},restore(){z=!0,g.reset(),x.held.value=d.texture,x.blend.value=1,Zt=B=tt=0,V=!1,N=!0,u.setSize(1,1)},refresh(K=!1){K&&(U=!0),N=!0},locate(K){K?(x.district.value.set(K.x,K.y,K.z),x.districtSize.value.set(...K.size)):x.districtSize.value.setScalar(0),N=!0},reading(K,q){x.reading.value.set(K,q)},quality(K,q=!0){G=q,st=it.reset(K),N=!0}}}var P3={type:"change"},Rf={type:"start"},L3={type:"end"},Xh=new gs,I3=new ai,c8=Math.cos(70*_e.DEG2RAD),dn=new F,qn=2*Math.PI,He={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cf=1e-6,qh=class extends Ba{constructor(t,e=null){super(t,e),this.state=He.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ks.ROTATE,MIDDLE:Ks.DOLLY,RIGHT:Ks.PAN},this.touches={ONE:Zs.ROTATE,TWO:Zs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new wn,this._lastTargetPosition=new F,this._quat=new wn().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pi,this._sphericalDelta=new Pi,this._scale=1,this._panOffset=new F,this._rotateStart=new Ut,this._rotateEnd=new Ut,this._rotateDelta=new Ut,this._panStart=new Ut,this._panEnd=new Ut,this._panDelta=new Ut,this._dollyStart=new Ut,this._dollyEnd=new Ut,this._dollyDelta=new Ut,this._dollyDirection=new F,this._mouse=new Ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=h8.bind(this),this._onPointerDown=l8.bind(this),this._onPointerUp=u8.bind(this),this._onContextMenu=y8.bind(this),this._onMouseWheel=p8.bind(this),this._onKeyDown=m8.bind(this),this._onTouchStart=g8.bind(this),this._onTouchMove=x8.bind(this),this._onMouseDown=d8.bind(this),this._onMouseMove=f8.bind(this),this._interceptControlDown=v8.bind(this),this._interceptControlUp=_8.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(P3),this.update(),this.state=He.NONE}update(t=null){let e=this.object.position;dn.copy(e).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===He.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=qn:i>Math.PI&&(i-=qn),s<-Math.PI?s+=qn:s>Math.PI&&(s-=qn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),e.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=dn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Xh.origin.copy(this.object.position),Xh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xh.direction))<c8?this.object.lookAt(this.target):(I3.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xh.intersectPlane(I3,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Cf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cf||this._lastTargetPosition.distanceToSquared(this.target)>Cf?(this.dispatchEvent(P3),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?qn/60*this.autoRotateSpeed*t:qn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){dn.setFromMatrixColumn(e,0),dn.multiplyScalar(-t),this._panOffset.add(dn)}_panUp(t,e){this.screenSpacePanning===!0?dn.setFromMatrixColumn(e,1):(dn.setFromMatrixColumn(e,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(t),this._panOffset.add(dn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;dn.copy(s).sub(this.target);let r=dn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function l8(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function h8(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function u8(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(L3),this.state=He.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function d8(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ks.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=He.DOLLY;break;case Ks.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=He.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=He.ROTATE}break;case Ks.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=He.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=He.PAN}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(Rf)}function f8(n){switch(this.state){case He.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case He.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case He.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function p8(n){this.enabled===!1||this.enableZoom===!1||this.state!==He.NONE||(n.preventDefault(),this.dispatchEvent(Rf),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(L3))}function m8(n){this.enabled!==!1&&this._handleKeyDown(n)}function g8(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Zs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=He.TOUCH_ROTATE;break;case Zs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=He.TOUCH_PAN;break;default:this.state=He.NONE}break;case 2:switch(this.touches.TWO){case Zs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=He.TOUCH_DOLLY_PAN;break;case Zs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=He.TOUCH_DOLLY_ROTATE;break;default:this.state=He.NONE}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(Rf)}function x8(n){switch(this._trackPointer(n),this.state){case He.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case He.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case He.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case He.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=He.NONE}}function y8(n){this.enabled!==!1&&n.preventDefault()}function v8(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _8(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var qt=(...n)=>new F(...n),vi=["#50f6e3","#66bcff","#c894ff","#ff84bd"],{sin:Pf,cos:IT,PI:b8}=Math;function D3(n){let t=new Gl({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"}),e=h2(t.getContext()),i=e!=="hardware",s=e==="software",r=u2(),o=new de,a=0,l=new Sr,c=new mn(42,1,.09,180);l.background=new ot("#040813"),l.fog=new wa("#061024",.013);let h=new qh(c,n);h.enableDamping=!0,h.dampingFactor=.13,h.minDistance=.65,h.maxDistance=139,h.zoomToCursor=!0;let f=new Po(13036287,2.15);f.position.set(-6,14,5);let d=new Po(9796351,2.6);d.position.set(4,2,-7),l.add(f,d,new Ua(10141695,4531830,1.65));let u=new me,g=[];for(let lt=0;lt<5400;lt++)g.push(...qt(Math.random()-.5,Math.random()-.5,Math.random()-.5).setLength(24+Math.random()*56).toArray());u.setAttribute("position",new ee(g,3)),l.add(new hi(u,C2()));let x=R2(l),m,p=!1,_="Auto",y=0,v=0,b=0,S=0,E;function T(){let lt=innerWidth,Jt=innerHeight;if(y===0&&v===0){c.clearViewOffset();return}let oe=lt<=760,ye=lt>=1210?172:0,Ee=400+lt*.02,Ve=lt-Ee-ye,Me=oe?.82:Math.max(.4,Math.min(.92,Ve/(lt*.63))),Ae=Jt<=528&&lt>=450,qe=Ae?Math.min(10,.02*Jt):Math.min(54,.075*Jt),rn=Ae?.044:Jt<760?.095:.071,ue=_e.lerp(1,Me,y)-rn*v,we=oe?0:(Ee-ye)*.5,on=oe?.25*Jt:0;c.setViewOffset(lt*ue,Jt*ue,(ue-1)*lt/2+we*y,(ue-1)*Jt/2+on*y+qe*v,lt,Jt)}function M(lt,Jt,oe=!1,ye=!1){let Ee=Number(ye&&!lt);if((+lt!==S||Ee!==b)&&(S=+lt,b=Ee,E={from:y,play:v,start:Jt}),!E)return;let Ve=oe||matchMedia("(prefers-reduced-motion: reduce)").matches,Me=Ve?1:_e.smoothstep(Jt-E.start,0,550);Ve&&!p&&!Ee&&!E.play&&mt.refresh(!0),y=_e.lerp(E.from,S,Me),v=_e.lerp(E.play,b,Me),T(),Me>=1&&(E=null)}function w(){return b2(innerWidth,innerHeight,devicePixelRatio,_,s,t.capabilities.maxTextureSize)}function A(){let lt=innerWidth,Jt=innerHeight;c.aspect=lt/Jt,T(),t.setPixelRatio(w()),t.setSize(lt,Jt,!1)}A();function R(lt=qt(),Jt,oe=!1){Jt??=qt(...c0(innerWidth,innerHeight).offset);let ye=c.position.clone(),Ee=h.target.clone();h.enableDamping=!1,h.update(),h.enableDamping=!0,c.position.copy(ye),h.target.copy(Ee),c.lookAt(Ee),m={start:performance.now(),sample:i2(ye,Ee,lt,Jt,h.maxDistance)},(oe||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(c.position.copy(lt).add(Jt),h.target.copy(lt),p=!0,m=null,h.update())}h.addEventListener("start",()=>m=null),R(qt(...c0(innerWidth,innerHeight).target),null,!0);let C=new _n,P=new di(2,2),I=E2(),L=_2(),N=w2(),U=g2(),B=A2(),V=new Xi,Y=new he({uniforms:{haze:{value:l.fog.color},density:{value:l.fog.density}},vertexColors:!0,vertexShader:`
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
     void main(){gl_FragColor=vec4(mix(haze,radiance,exp(-distanceFog*distanceFog)),1.);}`}),st=s2(l.fog),G=new di,tt=new he({transparent:!0,depthWrite:!1,blending:Qn,vertexShader:`
      varying vec2 v;varying vec3 tint;
      void main(){
        v=uv-.5;
        vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        float diameter=instanceMatrix[0][0]*smoothstep(1.,7.,-p.z);
        tint=instanceColor;
        // The derivative of the projected lane center along world Z,
        // in the same view-space units as the billboard diameter.
        float limit=instanceMatrix[2][2];
        if(limit<1.){
          vec3 axis=modelViewMatrix[2].xyz;
          float pitch=instanceMatrix[1][1];
          float projectedPitch=pitch*length(axis.xy+axis.z*p.xy/max(-p.z,.01));
          tint*=clamp(3.45*projectedPitch/max(.01,diameter),limit,1.);
        }
        p.xy+=position.xy*diameter;
        gl_Position=projectionMatrix*p;
      }
    `,fragmentShader:"varying vec2 v;varying vec3 tint;void main(){float a=max(0.,1.-2.*length(v));gl_FragColor=vec4(tint,a*a*a*.36);}"}),it=new F,W=new F(0,-1,-1),$={value:-1},ft=new F,mt=R3(t,l,c,h,W,it,$,ft,x),Tt=l3(W),yt=r3(l,mt,ft,W,it,U,Tt);mt.quality(s?.58:1);let $t,z=u3(W,it,$,i),{path:Zt,line:At}=z,Dt=Nh(),Rt=Dt.plaque,K=[],q=[],ct,Lt=-1,Bt=new Ws,O=new de,D=[];function Z(lt,Jt,oe=c){if(D.length){Bt.setFromProjectionMatrix(O.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse));for(let ye of D)ye(Bt,oe.position,Jt?.32*2/(lt*oe.projectionMatrix.elements[5]):0)}}let nt=new Tr(new Ra(new _n(1,1,1)),new xs({color:"#fffdee"}));nt.visible=!1;let dt=new Co(new me().setAttribute("position",new vn(new Float32Array(102),3)),new xs({color:"#fff1ae"}));dt.frustumCulled=!1,dt.visible=!1;let rt=new Tr(nt.geometry,new xs({color:"#6dffe0"}));rt.visible=!1,rt.scale.set(.086,.245,.268);let Yt=-1;l.add(nt,dt,rt);function _t(lt=-1,Jt=-1){let oe=!!q[lt];if(lt=oe?lt:-1,oe||(Jt=-1),!(lt===Lt&&Yt===Jt)){if(Yt=Jt,Tt.mark(lt,Jt),rt.visible=Jt>=0,Lt=lt,oe){let{x:ye,z:Ee,height:Ve}=$i(lt,q,ct),Me=Fi(lt,q.length);rt.visible&&rt.position.set(ei,Ji(Jt),Me);let Ae=dt.geometry.getAttribute("position"),qe=12.057;Ae.setXYZ(0,qe,2.35,Me),Ae.setXYZ(1,qe,2.35,Me-.145),Ae.setXYZ(2,qe,-2.35,Me-.145),Ae.setXYZ(3,qe,-2.35,Me+.145),Ae.setXYZ(4,qe,2.35,Me+.145);let rn=qt(qe,2.35,Me),ue=qt(ye,Ve-2.37+.45,Ee),we=Math.max(rn.y,ue.y)+1,on=new ys(rn,qt(qe+.2,we,Me),qt(ye,we,Ee),ue);for(let ke=0;ke<=28;ke++){let Ye=on.getPoint(ke/28);Ae.setXYZ(ke+5,Ye.x,Ye.y,Ye.z)}Ae.needsUpdate=!0,nt.position.set(ye,-2.16+Ve*.5,Ee),nt.scale.set(.93,Ve+.6,1.13)}(oe||nt.visible)&&mt.refresh(),nt.visible=dt.visible=oe}}let Wt=new Tr(nt.geometry,new xs({color:"#fff5aa"}));Wt.visible=!1,l.add(Wt);let Vt=[],xt={t:-1,d:-1};function Ct(lt=-1,Jt=-1){let oe=Vt[lt],ye=oe?.cells[Jt];!ye&&!Wt.visible||(Wt.visible=!!ye,ye&&(Wt.position.copy(ye.p),Wt.scale.set(.009,.132,oe.pitch)),mt.refresh())}function ne(lt){x(lt),K=[],D=[],q=lt.ranking,ct=lt.heightScale,_t(),Dt.begin(),N.begin(),z.begin();let Jt=[],oe=nm(z.visible,W,it),ye=3299394;function Ee(){return ye=Math.imul(ye,1664525)+1013904223>>>0,ye/4294967296}function Ve(ht,at,Ft,wt,gt,jt,Kt,ce=0,Xt=-1,Ot=-1){Jt.push([ht,at,Ft,wt,gt,jt,Ee(),...new ot(Kt).toArray(),ce,Xt,Ot])}for(let ht=0;ht<580;ht++)Ve(Ee()*38-19,Ee()*10-5,Ee()*12-6,3,0,.08,vi[ht%4]);let Me=(ht,at,Ft,wt,gt,jt,Kt,ce,Xt=0,Ot=lt.tokens.length-1,kt="",se=-1,re=-1,De=null)=>{K.push({contact:De,box:new Se().setFromCenterAndSize(qt(Ft,wt,gt),qt(jt,Kt,ce)),section:ht,l:at,head:Xt,token:Ot,caption:kt,rank:se,key:re})};$t&&(l.remove($t),$t.traverse(ht=>{ht.isInstancedMesh?ht.dispose():ht.isMesh&&ht.geometry.dispose()})),$t=new Ci,l.add($t);let Ae=new Map,qe=new cn;function rn(ht,at,Ft,wt,gt,jt,Kt,ce,Xt,Ot){qe.position.set(Ft,wt,gt),qe.scale.set(jt,Kt,ce),qe.rotation.set(0,0,0),Ot&&qe.quaternion.copy(Ot),qe.updateMatrix();let kt=ht.uuid+at.uuid;Ae.has(kt)||Ae.set(kt,{geo:ht,mat:at,items:[]}),Ae.get(kt).items.push([qe.matrix.clone(),new ot(Xt)])}let ue=(ht,at,Ft,wt,gt,jt,Kt,ce=I)=>rn(C,ce,ht,at,Ft,wt,gt,jt,Kt),we=(...ht)=>ue(...ht,V),on=(ht,at,Ft,wt,gt,jt=wt,Kt=1)=>rn(G,tt,ht,at,Ft,wt,jt,1/Kt,gt),ke=(ht,at,Ft,wt,gt)=>rn(P,B,ht,at,Ft,wt,wt,wt,gt),Ye="#233653",Vn="#0d192f",en=vi[0],Hn=vi[1],k=vi[2],j="#ffbd62",et=lt.tokens.length,Q=ht=>Bo(ht,et);for(let ht=0;ht<200;ht++)Ve(0,.29*Pf(ht),Q(ht%et),0,0,.11+.006*(ht%9),ht%3?en:"#ffffff");T2(Et,ue,we);function J(ht,at){N.add(ht,at);for(let Ft of[-1,1])on(ht,2.51,Ft*3.26,1.94,at);ue(ht,0,0,.03,5.6,6.8,at,st)}function St(ht,at,Ft){ue(ht,-3.12,0,at,.42,7.65,Vn),ue(ht,-3.39,0,at*.93,.19,7.35,Ye);for(let gt of[-1,1])we(ht,-3.09,3.84*gt,at,.042,.04,Ft),we(ht+gt*at/2,-3.1,0,.046,.056,7.6,Ft);let wt=new ot(Ft).multiplyScalar(.47);for(let gt=0;gt<7;gt++){let jt=(gt-3)*1.035;ue(ht,-2.89,jt,at*.95,.072,.997,Ye);for(let Kt of[-1,1])ue(ht+at*.435*Kt,-2.851,jt,.065,.026,.794,Vn),we(ht+at*.435*Kt,-2.832,jt,.034,.013,.44,wt)}for(let gt of[-1,1]){ue(ht+at*.5*gt,-3.11,0,.11,.34,7.3,Ye),we(ht+at*.5*gt+.061*gt,-3.12,0,.014,.04,7.24,Ft);for(let jt of[-1,1]){let Kt=ht+gt*at*.343,ce=jt*2.92;ue(Kt,-3.88,ce,at*.22,1,1.1,Vn),ue(Kt,-4.28,ce,at*.26,.29,1.41,Ye),ue(Kt,-3.72,ce,at*.247,.145,1.26,Ye),we(Kt,-4.12,ce,at*.249,.05,1.33,wt);for(let Xt=0;Xt<4;Xt++)we(Kt+(Xt-1.5)*at*.034,-3.949,ce+jt*.56,.064,.179,.021,wt)}}}v2(lt,{box:ue,led:we,path:Zt,seed:Ve,zone:Me}),St(-12.6,4.4,en),J(-10.75,en),ue(-12.99,-2.62,0,3.08,.43,6.65,Vn),ue(-12.99,-2.41,0,2.96,.16,6.4,Ye),ue(-12.99,-.934,0,2.93,.16,6.48,Ye),we(-12.99,-1.03,0,2.92,.037,6.44,en);for(let ht of[-1,1]){ue(-12.99,-1.68,ht*3.04,2.8,1.46,.31,Vn);for(let at=0;at<7;at++)we(-14.4,-2.11+at*.132,ht*3.04,.02,.046,.265,en)}Vt=nh(lt,Q),oe.entry={slots:Vt,selection:xt,position:lt.cfg.position,offsets:lt.offsets},Vt.forEach((ht,at)=>{ue(-12.98,-1.72,Q(at),2.57,1.17,Math.min(.68,4.81/et),Vn),we(-14.28,-1.72,Q(at),.05,.89,Math.min(.072,1/et),en),we(-12.99,-.77,Q(at),2.54,.08,Math.min(.49,4.21/et),en);let Ft=ht.span;ih(ht,N.facet),K.push(ht),Me("Input",0,-13,0,Q(at),2.738,1.526,Ft,0,at,lt.tokens[at]),Rt(Array.from(lt.tokens[at]).slice(0,14).join(""),en,-13,.726,Q(at),2.174,Ft-.134,"up"),on(-13,.85,Q(at),1.85,en,Q(1)-Q(0),et);for(let wt=0;wt<5;wt++){let gt=(wt-2)*.12;we(-.7,gt,Q(at)+.06*Pf(wt),25,.018,.018,[en,Hn,"#ffffff",k,Hn][wt])}}),J1(lt,{path:Zt,box:ue,led:we,orb:ke,zone:Me,glow:on}),lt.layers.forEach(({rows:ht,cache:at,store:Ft},wt)=>{let gt=-9.6+wt*7;St(gt+2.9,6.62,Hn),Rt("0"+(wt+1)+" / "+lt.cfg.attention,Hn,gt+1.4,-3.11,3.88,2.43,.34),Rt(lt.cfg.norm,en,gt-.24,2.92,0,2.2,.24,"left"),Rt("KV \xB7 "+lt.cfg.precision,Hn,gt+1.74,-1.685,4.49,1.92,.25),Rt("MASK",en,gt+1.84,2.99,3.57,1.5,.3),Rt(lt.cfg.mlp,k,gt+4.88,-3.11,3.88,2.4,.34),J(gt,lt.cfg.norm==="RMSNorm"?Hn:en),Me("Normalization",wt,gt,0,0,.4,6.2,7.1),Me("Normalization",wt,gt+3.42,0,0,.4,6.2,7.1),Me("Residual",wt,gt+1.7,0,0,2.94,.82,6.3),Me("Attention",wt,gt+1.7,-2.38,0,2.94,.88,6.3,0,et-1,"KV cache"),Me("Attention",wt,gt+1.87,1.98,3.55,1.55,1.55,.14,0,et-1,"Mask");for(let Xt=0;Xt<4;Xt++){let Ot=gt+.55+Xt*.72;Me("Attention",wt,Ot,3.43,0,.7,5.92,6.3,Xt,et-1,"Head "+(Xt+1))}J(gt+3.42,k);for(let Xt=0;Xt<3;Xt++){let Ot=[at.at(-1).Q,at.at(-1).K,at.at(-1).V][Xt],kt=-.57-Xt*.36;Ot.forEach((se,re)=>{let De=gt+.8+re*.64;ue(De,kt,0,.55,.28,6.4,Ye),se.forEach((Je,pe)=>we(De-.18+pe*.12,kt,3.22,.095,.2,.04,new ot(vi[re]).multiplyScalar(.5+.4*Math.tanh(Je))))})}let jt=at[0].latent?1:lt.groups,{depth:Kt,pitch:ce}=ah(Ft);for(let Xt=0;Xt<jt;Xt++){let Ot=gt+1.7+.64*(Xt-(jt-1)/2),kt=3.67+Kt+(Ft.pages.length>1?.15:0);for(let se of[-1,1])ue(Ot+se*.283,-2.47,3.67+Kt*.5,.038,1.31,Kt+.06,Ye),Ve(Ot+se*.237,-2.97,kt+.062,-7,ce,wt,en)}ue(gt+1.7,-2.3,3.57,2.88,1.58,.11,Vn);for(let Xt of[-1,1])we(gt+1.7+Xt*1.42,-2.32,4.12,.04,1.6,.05,Hn);for(let Xt=0;Xt<3;Xt++)Rt(["Q","K","V"][Xt],vi[Xt],gt+.29,-.57-Xt*.36,3.36,.32,.28);ht.forEach((Xt,Ot)=>{Xt.heads.forEach(({weights:kt},se)=>{let re=gt+.55+se*.72,De=vi[se];ke(re,.62,Q(Ot),.087,De),Zt(Je=>qt(re,.62+.005*Je,Q(Ot)),1,.032,new ot(De).multiplyScalar(.43),{l:wt,head:se,stem:!0}),Ve(re,.62,Q(Ot),6,0,.33,De,1+wt*4+se,Ot),kt.forEach((Je,pe)=>{if(!Je)return;let Qe=$1(re,Q(pe),Q(Ot));oe.register("self",wt,se,Ot,pe,Je,De,Qe);let Re=new ot(De).multiplyScalar(.13+1.37*Je);Ot!==pe&&Ve(re,.62,Q(pe),1,Q(Ot),.4+Je*.52,De,1+wt*4+se,Ot,pe);let Te=Ot===pe?16:et>9?14:28;Zt(Ot===pe?Qe:Fe=>Qe(Fe+.075*Pf(2*b8*Fe)),Te,.019+.074*Je,Re,{section:"Attention",l:wt,head:se,token:Ot,key:pe,caption:"Head "+(se+1)+" \xB7 "+lt.tokens[Ot]+" \u2192 "+lt.tokens[pe]+" \xB7 "+(Je*100).toFixed(2)+"%"})})});for(let kt=0;kt<(lt.cfg.attention==="MLA"?1:lt.groups);kt++){let se=at[Ot].latent||at[Ot].K[kt],re=gt+1.7+.64*(kt-(jt-1)/2),De=Math.floor(Ot/Ft.pageSize),Je=3.67+Kt/2+De%2*.15,pe=-2.97+Ot*ce,Qe=Je+Kt/2+.012;ue(re,pe,Je,.51,ce*.82,Kt,Ye);let Re=(Te,Ke,Fe,Ue)=>we(re+Te,pe,Qe,Ke,ce*.593,.023,new ot(Ue).multiplyScalar(.178+.87*Math.tanh(Math.hypot(...Fe)/2)));at[Ot].latent?Re(0,.411,se,j):(Re(-.109,.19,se,"#50d3ff"),Re(.109,.19,at[Ot].V[kt],"#c787ff")),Ot<lt.reuse&&we(re,pe,Qe+.017,.023,ce*.706,.018,en),Me("KV cache",wt,re,pe,Qe,.507,ce*.994,.053,at[Ot].latent?0:kt*4/lt.groups,Ot,(at[Ot].latent?"Latent":"KV "+(kt+1))+" \xB7 T"+(Ot+1)+" \xB7 P"+(De+1)+(Ot<lt.reuse?" \xB7 Reused":"")),lt.cfg.layout==="Paged"&&Ot%4===0&&we(re,pe-ce*.51,Je,.56,.028,Kt+.04,vi[De]),ue(re,-2.38,Q(Ot),.53,Kt,Math.min(.78,4.9/et),Vn),se.forEach((Te,Ke)=>we(re-.27,-2.38+(Ke-1.5)*Kt*.22,Q(Ot),.03,.055,Math.min(.65,4.2/et),new ot(Hn).multiplyScalar(.6+.35*Math.tanh(Te))))}});for(let Xt=0;Xt<4;Xt++)on(gt+.55+Xt*.72,1,0,5,vi[Xt])});let Nt=[];lt.encoder&&(oe.source=v3(lt,{register:oe.register,sourcePipes:oe.sourcePipes=[],boxes:K,chambers:Nt,V:qt,frames:N,orb:ke,glass:st,box:ue,led:we,glow:on,line:At,path:Zt,plaque:Rt,zone:Me,seed:Ve,colors:vi})),$t.add(x2(lt,U,i?D:null,{pipes:oe.pipes,all:Nt,V:qt,box:ue,led:we,plaque:Rt,zone:Me,glow:on,path:Zt,seed:Ve})),oe.readout=a2(lt),K.push(om(lt)),c3(lt,{V:qt,box:ue,led:we,base:St,arch:J,glow:on,path:Zt,plaque:Rt,seed:Ve,zone:Me,facadeGlass:L}),r2(ue,st);for(let{geo:ht,mat:at,items:Ft}of Ae.values()){if(i&&(at===I||at===V)){let gt=new me,jt=[],Kt=[],ce=[],Xt=[],Ot=[],kt=[],se=qt(),re=qt(),De=new le;for(let[pe,Qe]of Ft){let Re=Kt.length/3;if(De.getNormalMatrix(pe),ht===C){let Te=pe.elements,Ke=new Se().setFromCenterAndSize(qt(Te[12],Te[13],Te[14]),qt(Te[0],Te[5],Te[10]));jt.push({bounds:Ke,offset:kt.length,plane:-1})}if(at===V&&ht===C){let Te=[pe.elements[0],pe.elements[5],pe.elements[10]],Ke=Math.min(...Te);if(Ke<=.06){let Fe=Te.indexOf(Ke)*8;jt.at(-1).plane=Fe/8;for(let Ue=Fe;Ue<Fe+8;Ue++)Kt.push(...se.fromBufferAttribute(ht.attributes.position,Ue).applyMatrix4(pe).toArray()),Ot.push(Qe.r,Qe.g,Qe.b);for(let Ue=0;Ue<12;Ue++)kt.push(ht.index.array[Fe*1.5+Ue]-Fe+Re);continue}}for(let Te=0;Te<ht.attributes.position.count;Te++){if(se.fromBufferAttribute(ht.attributes.position,Te),at===I){let Ke=pe.elements,Fe=Ke[0],Ue=Ke[5],Fs=Ke[10];Te<8?Xt.push(se.z*Fs,se.y*Ue,Fs*.5,Ue*.5):Te<16?Xt.push(se.x*Fe,se.z*Fs,Fe*.5,Fs*.5):Xt.push(se.x*Fe,se.y*Ue,Fe*.5,Ue*.5)}Kt.push(...se.applyMatrix4(pe).toArray()),Ot.push(Qe.r,Qe.g,Qe.b),at===I&&ce.push(...re.fromBufferAttribute(ht.attributes.normal,Te).applyNormalMatrix(De).toArray())}if(ht.index)for(let Te of ht.index.array)kt.push(Te+Re)}let Je=at===V?vt.append(Kt,Ot,kt):null;kt.length&&gt.setIndex(kt);for(let[pe,Qe,Re]of[["position",Kt,3],["normal",Je?.normalData??ce,3],["section",Xt,4],["color",Ot,3]])Qe.length&&gt.setAttribute(pe,new ee(Qe,Re));jt.length&&D.push(o3(gt,jt,Je?.clip)),$t.add(new ge(gt,at===V?Y:I));continue}let wt=new Gs(ht,at,Ft.length);Ft.forEach(([gt,jt],Kt)=>{wt.setMatrixAt(Kt,gt),wt.setColorAt(Kt,jt)}),at===st&&(wt.renderOrder=3),$t.add(wt)}$t.add(Dt.finish(),N.finish(i?D:null),z.finish(i?D:null),Tt.build(lt)),mt.load(Jt,lt.tokens.length,lt.encoder,lt.layers[0].store,oe),yt.load(lt)}let Pt=new za,It=new Gs(new Ro(.122),new Rr({emissive:528937,shininess:16,specular:1316642}),256),te=new ge(new Ro(.235),new Xi({color:16777215,wireframe:!0}));te.visible=!1;let X,vt,Et=[];function Ht(lt,Jt){X=D2(lt,Jt,l,mt);let oe=new Set;lt.forEach(({point:ye,stage:Ee,bank:Ve,rack:Me},Ae)=>{let[qe,rn,ue]=ye,we=Jt[Ee][2];It.setMatrixAt(Ae,new de().makeTranslation(qe,rn,ue)),It.setColorAt(Ae,new ot(we).multiplyScalar(.58));let on=Ee+"/"+Ve;oe.has(on)||(Et.push({rack:Me,stage:Ee,color:we}),oe.add(on))}),i?vt=y2(It,lt.length):l.add(It),l.add(te)}function Mt(lt,Jt){c.updateMatrixWorld(),Pt.setFromCamera({x:lt/innerWidth*2-1,y:1-Jt/innerHeight*2},c);let oe=mt.pick(Pt.ray);if(oe)return oe;let ye=yt.pick(Pt.ray);if(ye)return ye;let Ee=X.pick(Pt.ray);if(Ee)return Ee;let Ve=Pt.ray.direction.dot(c.getWorldDirection(qt()));Pt.near=c.near/Ve,Pt.far=c.far/Ve;let Me=Pt.intersectObject(It,!1)[0];if(Me)return{entry:Me.instanceId};let Ae=1/0,qe=null,rn=qt(),ue=[0,1,2].map(ke=>{let Ye=Pt.ray.clone();return Ye.origin.y-=it.getComponent(ke),Ye}),we=new Set;for(let ke of K){let Ye=ke.caption.startsWith("Head "),Vn=Ye?ue[ke.l]:Pt.ray;if(!Vn.intersectBox(ke.box,rn))continue;let en=ke.contact?ke.contact(Vn):rn.distanceTo(Vn.origin);if(!(en<Pt.near||en>Pt.far)){if(Ye){if(Math.floor((W.x-1)/4)===ke.l&&W.x!==ke.l*4+ke.head+1)continue;we.add(ke.l)}if(en<Ae){let Hn=ke.resolve?ke.resolve(rn):ke.caption==="Mask"?Tt.cellAt(ke.l,rn):ke;if(!Hn)continue;Ae=en,qe=Hn}}}let on=qe?.caption.startsWith("Head ")?1/0:Ae;for(let ke of we){let Ye=z.intersect(ue[ke],Pt.near,Pt.far,on,ke);Ye&&(qe=Ye,on=Ye.d)}return z.crossHit(Pt.ray,Pt.near,Pt.far,on)??qe}let pt;function Qt(lt){lt!==pt&&mt.refresh(),pt=lt,X.mark(lt),lt&&te.position.set(...lt.point)}let ie;function Be(lt=-1,Jt=!1){let oe=qt();lt>=0&&oe.setComponent(lt,s0(innerWidth/innerHeight<.76)),Jt||matchMedia("(prefers-reduced-motion: reduce)").matches?(ie=null,it.copy(oe),mt.refresh()):oe.equals(ie?.destination||it)||(ie={start:performance.now(),from:it.clone(),destination:oe})}function Le(lt,Jt,oe,ye,Ee){if(ie){let Ae=_e.smoothstep(lt-ie.start,0,1100);it.lerpVectors(ie.from,ie.destination,Ae),mt.refresh(),Ae>=1&&(ie=null)}if(m){let Ae=(lt-m.start)/1200;m.sample(Ae,c.position,h.target),Ae>=1&&(m=null)}if(h.update(),c.updateMatrixWorld(),i&&!s){o.equals(c.matrixWorld)||(a=lt+160);let Ae=lt<a&&_==="Auto"&&!document.hidden;o.copy(c.matrixWorld),r(lt,Ae&&!p)&&(s=!0,mt.quality(.58))}let Ve=Math.hypot(c.position.y,c.position.z);st.uniforms.brightness.value=.019+.054*_e.smoothstep(Ve,1,9),yt.animate(lt);let Me=X.tick(c,lt);te.visible=!!pt&&!Me,mt.render(lt,Jt,oe,Z,w(),s,ye,Ee,p),p=!1}return{interrupt(){m=null},scope(lt){$.value!==lt&&($.value=lt,mt.refresh())},locate:Dm(l,mt),gates:yt.set,subject:yt.subject,selectSource:yt.source,selectChannel(lt=-1,Jt=-1,oe=-1){xt.t=lt,xt.d=Jt,yt.channel(lt,Jt,oe)},cell:Ct,expand:Be,selectEdge(lt=-1,Jt=-1,oe=-1,ye=-1){let Ee=lt<0||Jt<0?0:lt*4+Jt+1;W.x===Ee&&W.y===oe&&W.z===ye||(W.set(Ee,oe,ye),yt.edge(),mt.refresh())},compose:M,outline:_t,install:Ht,dock(lt,Jt){X.show(lt,Jt)},pick:Mt,highlight:Qt,frame:Le,build:ne,fly:R,resize(){A(),mt.refresh(matchMedia("(prefers-reduced-motion: reduce)").matches)},camera:c,controls:h,renderer:t,release:mt.release,delayView(lt){for(let Jt of[m,ie,E])Jt&&(Jt.start+=lt);yt.delay(lt),X.delay(lt)},recover(){mt.restore(),A()},quality(lt){_=lt,mt.quality(lt==="Cinematic"?1:lt==="Performance"?.54:s?.58:1,lt==="Auto"),A()}}}function F3(n,t){let e=new Set,i=0,s=[],r=0,o=(p,_,y)=>Math.min(y,Math.max(_,p)),a=p=>p.target.matches("input,select,textarea");function l(p,_){let y=h.querySelector("#packetLane");if(!y||h.hidden)return!1;_&&y.options.length>1&&(y.selectedIndex=o(y.selectedIndex+_,0,y.options.length-1),y.dispatchEvent(new Event("change")));let v=[...h.querySelectorAll("#flowCells button")],b=v.findIndex(E=>E.getAttribute("aria-pressed")==="true"),S=v[o(b+p,0,v.length-1)];if(S){p&&S.click(),S.focus({preventScroll:!0});let E=S.getBoundingClientRect();(E.top<h.querySelector(".row").getBoundingClientRect().bottom||E.bottom>h.getBoundingClientRect().bottom)&&S.scrollIntoView({block:"center",behavior:"instant"})}return!0}addEventListener("keydown",p=>{if(p.target.closest("dialog")||a(p)||p.metaKey||p.altKey||p.ctrlKey||p.defaultPrevented)return;let _=p.key.toLowerCase();if(_==="m"&&!p.repeat){p.preventDefault(),t.map();return}if(t.board()?.key(p.key)){p.preventDefault();return}if(_.startsWith("arrow")&&p.target.closest("#signal")&&l(+(_==="arrowright")-+(_==="arrowleft"),+(_==="arrowdown")-+(_==="arrowup"))){p.preventDefault();return}(_.startsWith("arrow")||"wasdqe".split("").includes(_))&&(p.preventDefault(),e.add(_)),!p.repeat&&(_==="home"&&t.home(),_==="i"&&t.inspect(),_==="t"&&t.tour(),(_==="["||_==="]")&&t.step(_==="["?-1:1))}),addEventListener("keyup",p=>e.delete(p.key.toLowerCase())),addEventListener("blur",()=>e.clear());let c=document.querySelector("#mini"),h=document.querySelector("aside"),f=document.querySelector("#cursor");c.onclick=p=>{if(!p.detail)return t.map();let _=c.querySelector("svg").getBoundingClientRect(),y=o((p.clientX-_.left)/_.width,0,1),v=o((p.clientY-_.top)/_.height,0,1),b=c.classList.contains("pair"),S=b?v<.37?"encoder":v<.6?"cross":null:null;t.jump(y*32-16,(b?v*2-1:v)*10-5,S)};let{camera:d,controls:u}=n,g=new Pi,x=document.getElementById("snapshot");function m(p){if(x.open){e.clear();let P=navigator.getGamepads?.()?.find(Boolean)?.buttons.map(L=>L.pressed)??[];P[1]&&!s[1]&&x.close(),P[0]&&!s[0]&&document.activeElement?.click();let I=Number(P[13]&&!s[13])-Number(P[12]&&!s[12]);if(I){let L=[...x.querySelectorAll("button,input:not(:disabled)")];L[(L.indexOf(document.activeElement)+L.length+I)%L.length]?.focus()}s=P,i=p;return}let _=Math.min(.05,(p-i)/1e3);i=p;let y=navigator.getGamepads?.()?.find(Boolean),v=P=>Math.abs(y?.axes[P])>.18?y.axes[P]:0,b=P=>Number(e.has(P)),S=b("d")-b("a")+v(0),E=b("w")-b("s")-v(1),T=b("e")-b("q")+(y?.buttons[7]?.value||0)-(y?.buttons[6]?.value||0),M=b("arrowright")-b("arrowleft")+v(2),w=b("arrowdown")-b("arrowup")+v(3);if(y){let P=y.buttons.map(L=>L.pressed),I=L=>P[L]&&!s[L];if(I(8))t.focus();else if(I(2))t.map();else if(I(9))t.home();else if(t.board())t.board().pad(I);else if(!h.hidden&&h.querySelector("#matches")){if(I(1)&&t.close(),I(12)||I(13)||I(0)){let L=Array.from(h.querySelectorAll(".result")),N=L.indexOf(document.activeElement),U=I(0)?Math.max(N,0):N<0?0:o(N+(I(12)?-1:1),0,L.length-1);I(0)?L[U]?.click():L[U]?.focus()}}else{if(h.hidden){let L=Number(I(15))-Number(I(14)),N=Number(I(12))-Number(I(13));(L||N)&&t.tile(L,N)}if(!h.hidden){if(h.querySelector("#packetLane")){let L=Number(I(15))-Number(I(14)),N=Number(I(13))-Number(I(12));(L||N)&&l(L,N)}else h.scrollTop+=((P[13]?1:0)-(P[12]?1:0))*_*415;h.querySelector(".neighbors")&&(I(14)||I(15))&&t.step(I(14)?-1:1)}if(I(0)){let L=h.hidden?null:h.querySelector("#source-record");L?(L.open=!L.open,L.open&&L.scrollIntoView({block:"center"})):!h.hidden&&h.querySelector("#resumeSignal")?h.querySelector("#resumeSignal").click():t.inspect()}I(1)&&t.close(),I(3)&&t.tour(),(I(4)||I(5))&&t.step(I(4)?-1:1)}s=P}else s=[];if(S||E||T||M||w){n.interrupt();let P=qt(S,T,-E).applyQuaternion(d.quaternion).multiplyScalar(_*7);u.target.add(P),d.position.add(P),(M||w)&&(g.setFromVector3(d.position.clone().sub(u.target)),g.theta-=M*_*1.55,g.phi=o(g.phi+w*_*1.55,.025,Math.PI-.025),d.position.setFromSpherical(g).add(u.target)),u.update()}let A=!!(S||E||T||M||w);if(document.body.classList.contains("riding")||!h.hidden)return A;let R=u.target;r=Math.atan2(d.position.x-R.x,d.position.z-R.z)*180/Math.PI;let C="translate("+o(80+R.x*5,3,157)+" "+o(c.classList.contains("pair")?37.5+R.z*(25/11):25+R.z*5,3,47)+") rotate("+-r+")";return f.getAttribute("transform")!==C&&f.setAttribute("transform",C),A}return m}function k3(n,t="Forward pass"){let{cfg:e,tokens:i,ranking:s,layers:r,encoder:o}=n,a=o?a0(n,!0):[],l=a0(n),c=[...a,...l],h=[],f=0;function d(g,x,m,p,_,y,v){let b=c.slice(f,f+p);f+=p;let S=c[f];h.push({stage:g,title:x,caption:m,block:_,view:y,key:v,operations:b,next:S?.source===b.at(-1).source?S:null})}let u=g=>(100*g).toFixed(2)+"%";if(o){d(0,"Encode the source",o.tokens.length+" source tokens enter a bidirectional stack. Each token gets a 16-channel embedding. The decoder will read the encoded sequence after its own self-attention.",2,void 0,"source");for(let g=0;g<3;g++){let x=o.tokens.length-1,m=Oi(n,!1,g,0,0,x),p=x===0?"There is only one source token, so it gets all the weight.":"The first query can read later tokens. In H1, source key "+(x+1)+" receives "+u(m.weights[x])+" of its attention.";d(0,"Encoder block "+(g+1),p+(g===2?" The final norm prepares the source memory.":" The weighted values feed the residual path and the gated MLP."),g===2?9:8,g+1,"encoder",x)}}d(1,"From words to vectors",(i.length===1?"One token enters.":i.length+" tokens enter in parallel.")+" Each lane carries a 16-channel embedding. "+(e.checkpoint==="Trained"?"This decoder learned from 76 short sentences.":"The decoder starts from seeded weights."),1),d(2,e.position,e.position==="RoPE"?"The input stays unchanged. Each attention block rotates query and key pairs so their dot products can depend on relative position.":e.position==="None"?"No position signal is added. The causal mask still limits each query to its prefix.":"Each channel adds a sinusoid to its embedding. Pairs of channels share a frequency, with a quarter turn between them.",1);for(let g=0;g<3;g++){let x=g+1,m=r[g].rows.at(-1),p=r[g].cache.at(-1).pre,_=m.heads[0],y=_.weights.indexOf(Math.max(..._.weights));if(d(3,e.norm+" gate",e.norm==="LayerNorm"?"The last token has mean "+p.mean.toFixed(3)+" and variance "+p.variance.toFixed(3)+". Center its channels and divide by \u221A(variance + \u03B5).":"The last token has RMS "+p.rms.toFixed(3)+". Scale each token by 1 / \u221A(mean square + \u03B5). The skip path keeps the original vector.",1,x),d(5,"Inside the KV vault",(e.attention==="MLA"?"A four-channel latent reconstructs each head\u2019s key and value.":e.attention+" stores "+n.groups+" key\u2013value "+(n.groups===1?"pair":"pairs")+" per token.")+" This block allocates "+r[g].store.bytes+" bytes in "+e.precision+". The next token can reuse these records.",1,x),d(4,"Four attention heads","Divide the dot products by \u221A4, mask "+(e.mask==="Causal"?"future positions":"future positions and keys outside the last four positions")+", then apply softmax. H1\u2019s strongest weight for the last query is "+u(_.weights[y])+" at K"+(y+1)+".",2,x,void 0,y),d(6,"Add the attention update","Project the four concatenated head outputs and add the result to the incoming stream. For the final token, channel 1 becomes "+m.selfResidual[0].toFixed(3)+".",1,x),o){let v=Oi(n,!0,g,-1,0);d(4,"Cross-attention","The decoder reads the source memory. In H1 the final query gives source key "+(v.k+1)+" a weight of "+u(v.weights[v.k])+". Add the projected value mixture to the stream.",3,x,"cross",v.k)}d(7,e.mlp==="MoE"?"Route to expert "+(m.expert+1):"Expand and gate","Normalize again. Expand 16 channels to 32. Multiply SiLU(gate) by up, project down to 16"+(e.mlp==="MoE"?", scale by the selected router probability":"")+" and add the residual.",3,x)}if(d(8,"Predict the next token","Normalize the last state and project to logits. Softmax at temperature "+e.temperature.toFixed(2)+" gives \u201C"+s[0].token+"\u201D "+u(s[0].p)+". Finish to sample from all 19 words.",3),f!==c.length)throw new Error("Forward pass and tour disagree");return t==="Attention"?h.filter(g=>[2,3,4,5,6].includes(g.stage)&&(!g.block||g.block===1)):t==="Generation"?h.filter(g=>[1,5,7,8].includes(g.stage)&&(!g.block||g.block===3)):h}function ta(n,t){let e=n.operations,i=Math.min(.999999,Math.max(0,t))*e.length,s=Math.floor(i),r=e[s],o=e[s+1]||n.next||r,a=i-s;return{step:r,phase:a,guided:!0,x:r.x+a*(o.x-r.x)}}function U3({model:n,fly:t,reset:e,release:i,complete:s,openTensor:r,closeTensor:o}){let a=P=>document.getElementById(P),l=typeof SpeechSynthesisUtterance=="function"&&window.speechSynthesis,c=[],h=0,f=0,d=0,u=!1,g=!1,x,m,p,_=0;function y(){!g||!l||(l.cancel(),l.paused&&l.resume())}function v(){if(!g||!l)return;l.cancel();let P=new SpeechSynthesisUtterance(c[h].title+". "+c[h].caption);P.lang="en-US",l.speak(P)}function b(){if(!c.length)return;let P=performance.now();if(m)return C(!0);u?(f=P-_,u=!1,g&&l.paused?l.resume():v()):(u=!0,g&&l.speaking&&l.pause()),a("pause").textContent=u?"Play":"Pause"}function S(P){if(P>=c.length){let L=c.at(-1).stage===8;E(),L&&s();return}y(),h=Math.max(0,P);let I=c[h];a("story").textContent=I.caption,a("storytitle").textContent=I.title,a("counter").textContent=h+1+" / "+c.length+(I.block?" \xB7 Block "+I.block:""),a("back").disabled=!h,a("next").textContent=h===c.length-1?"Finish":"Next \u2192",d=Math.max(6800,I.caption.split(" ").length*375),f=performance.now(),_=0,M(ta(I,0).step),t(I),u||v()}function E(){c.length&&(y(),m&&R(),c=[],p=null,x=null,a("narrator").hidden=!0,a("tour").textContent="Start tour",i())}function T(){e(),c=k3(n(),a("route").value),p=c.flatMap(P=>P.operations),u=matchMedia("(prefers-reduced-motion: reduce)").matches,a("pause").textContent=u?"Play":"Pause",a("narrator").hidden=!1,a("tour").textContent="End tour",S(0)}function M(P){if(x===P)return;x=P;let L=P.values.at(-1)||(P.label==="Logits"?n().logits:n().probabilities);a("operation").textContent=P.label.split(" \xB7 ").slice(P.source?1:0).join(" \xB7 ").replace(/^Block \d · /,""),a("operation").title=P.label;let N=a("traceValues");N.replaceChildren();for(let U of L){let B=document.createElement("i");B.style.backgroundColor=U<0?"#ff558e":"#50f9d7",B.style.opacity=.26+.74*Math.abs(Math.tanh(U)),B.style.height=(.38+.62*Math.abs(Math.tanh(U)))*100+"%",N.append(B)}}function w(){if(c.length){if(m)return C(!0);u||b(),a("narrator").inert=!0,m=r(A,()=>C(!0)),t(c[h]),m(ta(c[h],_/d),p,n())}}function A(P){let I=ta(c[h],_/d).step,L=p[p.indexOf(I)+P];if(!L)return;let N=c.findIndex(V=>V.operations.includes(L));N!==h&&S(N);let U=c[h].operations;_=(U.indexOf(L)+.35)*d/U.length;let B=ta(c[h],_/d);M(B.step),m(B,p,n())}function R(){m=null,o(),a("narrator").inert=!1}function C(P=!1){m&&(R(),t(c[h]),P&&b(),a("pause").focus({preventScroll:!0}))}return a("tourActivity").onclick=w,a("route").onchange=T,a("tour").hidden=!1,a("tour").onclick=()=>c.length?E():T(),a("back").onclick=()=>S(h-1),a("next").onclick=()=>S(h+1),a("pause").onclick=b,a("voice").hidden=!l,a("voice").onclick=()=>{g&&y(),g=!g,a("voice").setAttribute("aria-pressed",g),g&&v()},{end:E,pause:b,paused:()=>u,active:()=>c.length>0,reading:()=>!!m,inspect:w,back:C,step:P=>m?A(P):S(h+P),refocus(){t(c[h]),m?.highlight?.()},delay(P){c.length&&!u&&(f+=P)},tick(P){if(!c.length||(P-f>=d&&!u&&(!g||!l?.speaking)&&S(h+1),!c.length))return null;u||(_=Math.max(0,Math.min(d,P-f)));let I=_/d,L=ta(c[h],I);M(L.step);let N="scaleX("+I+")";return a("stopProgress").style.transform!==N&&(a("stopProgress").style.transform=N),L}}}function N3(n,t,e,i=-1,s="Attention"){let r=s==="Encoder",o=s==="Cross-attention",a=r?n.encoder:n,{rows:l,cache:c,memory:h}=a.layers[t],f=l[i]?i:l.length-1,d=l[f],u=(o?d.cross:d).heads[e],g=o?u.q:c[f].Q[e],x=o?e:u.group,{scores:m,weights:p,value:_}=u,y=Math.max(...m),v=m.map(T=>Math.exp(T-y)),b=v.reduce((T,M)=>T+M,0),S=p.indexOf(Math.max(...p)),E=(o?h:c).map((T,M)=>{let w=T.K[x],A=T.V[x],R=g.map((V,Y)=>V*w[Y]),C=R.reduce((V,Y)=>V+Y,0),P=C/Math.sqrt(g.length),I=m[M],L=p[M],N=I===-1/0?M>f?"Future key":"Outside window":"",U=I-y,B=A.map(V=>L*V);return{k:M,K:w,V:A,products:R,dot:C,raw:P,mask:N,score:I,shift:U,exp:v[M],weight:L,contribution:B}});return{layer:t,h:e,q:f,group:x,Q:g,value:_,max:y,sum:b,best:S,terms:E}}var M8=n=>n===-1/0?"\u2212\u221E":n===0?"0":Math.abs(n)<1e-4?n.toExponential(2):n.toFixed(5),or=n=>'<span data-n="'+n+'" title="'+n+'">'+M8(n)+"</span>";function If(n,t,e,i,s,r){let o=N3(n,t,e,i,r),a=o.terms[s]||o.terms[o.best],l="Q"+(o.q+1)+" \xD7 K"+(a.k+1),c=(f,d)=>'<div class="score-strip"><b>'+f+"</b>"+d.map(or).join("")+"</div>",h=o.terms.map(f=>{let d="K"+(f.k+1),u=d+" \xB7 "+(f.mask||"exp = "+f.exp+" \xB7 weight = "+f.weight);return'<button type="button" data-key="'+f.k+'" aria-pressed="'+(f===a)+'" aria-label="'+u+'" title="'+u+'" style="--strength:'+100*f.exp+'%" class="'+(f.mask?"disabled-key":"")+'">'+d+"</button>"}).join("");return'<dt id="weightLabel">Softmax \xB7 H'+(e+1)+" \xB7 "+l+'</dt><dd id="scoreNote">'+c("Q\xB7K",a.products)+'<div class="scale-step">Sum '+or(a.dot)+" \xF7 \u221A"+o.Q.length+" = "+or(a.raw)+"</div>"+(a.mask?'<div class="mask-step">'+a.mask+" \xB7 score becomes \u2212\u221E</div>":"")+'<div class="scale-step">Subtract max '+or(o.max)+" \u2192 "+or(a.shift)+'</div><div class="exp-keys">'+h+'</div><div class="exp-caption">Select a key. Fill shows exp(score \u2212 max). Rose marks the mask.</div><div class="scale-step">exp '+or(a.exp)+" \xF7 sum "+or(o.sum)+"<br>Weight "+or(a.weight)+" \xB7 "+(a.weight*100).toFixed(3)+"%</div>"+c("V",a.V)+c("wV",a.contribution)+c("\u03A3 wV",o.value)+"</dd>"}function O3(n,t,e,i,s){let r=Qa(n.cfg.position);if(!r)return"";let{theta:o,sin:a,cos:l}=Od(r*2,e,s),c=b=>b.toFixed(6),h=Array.from({length:r},(b,S)=>"<option"+(S===s?" selected":"")+">Pair "+(S+1)+" \xB7 Channels "+(S*2+1)+" and "+(S*2+2)+"</option>").join(""),f=(b,S,E)=>'<dd title="'+E.join(" ")+'"><b>'+b+"</b> "+S+"</dd>",d=s*2,u=b=>b.slice(d,d+2),g=b=>b.map(c).join("  \xB7  "),x='<dd><select id="pairPlane" aria-label="Position pair">'+h+'</select></dd><dd id="phaseValue" title="'+o+'">\u03B8 = '+e+" / 10000<sup>"+d+"/"+r*2+"</sup> = "+c(o)+" rad</dd>"+f("cos \u03B8 / sin \u03B8",g([l,a]),[l,a]);if(r===8){let b=u(n.embeddings[e]),S=u(n.offsets[e]),E=u(n.input[e]);return x+f("Input pair",g(b),b)+f("Add sin \u03B8 and cos \u03B8",g(S),S)+f("Block input",g(E),E)}let m=n.layers[t],p=m.rows[e].heads[i],_=p.group,y=m.cache[e];x+="<dd>Each pair rotates from (a, b) to (a cos \u03B8 \u2212 b sin \u03B8, a sin \u03B8 + b cos \u03B8). Values stay unchanged by RoPE.</dd>";let v=(b,S,E)=>{let[T,M]=u(S),w=[T*l-M*a,T*a+M*l],A=u(E).map((R,C)=>R-w[C]);return f(b,g([T,M])+" \u2192 "+g(w),[T,M,...w])+(b[0]==="K"&&!y.latent?f("Cache error",g(A),A):"")};return x+=v("Query H"+(i+1),y.q0[i],y.Q[i])+v("Key G"+(_+1),y.k0[_],y.K[_]),y.latent&&(x+="<dd>In this MLA example the cache stores the latent vector. Key reconstruction and rotation happen after the read.</dd>"),x}var z3=n=>n.toFixed(4),Lf=n=>(n>0?"+":"")+z3(n);function B3(n,t,e,i=!1){let{plus:s,minus:r,net:o,peak:a,terms:l}=xf(n,t),c=50/Math.max(1e-12,s,-r),h=l.map((f,d)=>{let u="Neuron "+(d+1)+" \xB7 "+f,g=Math.abs(f)/Math.max(a,1e-12);return'<button type="button" title="'+u+'" aria-label="'+u+'" aria-pressed="'+(e===d)+'" class="'+(f<0?"negative":"positive")+'" style="--column:'+g+'"><i></i><span>'+(d+1)+"</span></button>"}).join("");return"<dt>32 contributions to C"+(t+1)+'</dt><dd id="summation"><div class="balance"><i style="width:'+-r*c+'%"></i><i style="width:'+s*c+'%"></i></div><div class="balanceValues"><span title="'+r+'">'+Lf(r)+'</span><strong title="'+o+'">Net '+z3(o)+'</strong><span title="'+s+'">'+Lf(s)+'</span></div><div class="weights32" role="group" aria-label="Select a routed term">'+h+'</div><output title="'+l[e]+'">N'+(e+1)+" \u2192 C"+(t+1)+" &nbsp; "+Lf(l[e])+"</output><p>"+(i?"Select a neuron to trace its routed term. The rose and mint bars show the negative and positive totals. The cylinders show the last source token.":"Rose rails sum negative terms. Mint rails sum positive ones. Tap either rail to trace its largest term by magnitude.")+"</p></dd>"}var fe=n=>n===-1/0?"\u2212\u221E":n.toFixed(4);function Gt(n,t,e=-1){return"<dt>"+n+'</dt><dd class="tensor">'+t.map((i,s)=>"<span "+(e===s?'class="term" ':"")+'title="['+s+"] "+i+'" style="background:rgba('+(i>=0?"52,220,194":"229,112,168")+","+(.08+.36*Math.abs(Math.tanh(i)))+')">'+fe(i)+"</span>").join("")+"</dd>"}function Qr(n,t){return"<dt>"+n+"</dt><dd>\u03BC "+fe(t.mean)+" \xB7 \u03C3\xB2 "+fe(t.variance)+" \xB7 RMS "+fe(t.rms)+"</dd>"+Gt("Normalized",t.output)}function V3(n,t,e=0,i=n.tokens.length-1,s=0,r="Attention",o=-1,a=()=>{},l=()=>{},c=()=>{},h=()=>{},f=()=>{}){let d="Encoder MLP",u="Source input",g=G=>G===d||G===u;r===u&&!n.encoder&&(r="Input",o=o?.channel??0),r===d&&!n.encoder&&(r="Feed-forward");let x=G=>G==="Feed-forward"||G===d,m=["Input","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Quantization","Training",...n.encoder?[u,"Encoder",d,"Cross-attention"]:[]];t("Tensor inspector",'<div class="pickers"><select id="layer" aria-label="Block"></select><select id="token" aria-label="Token"></select><select id="head" aria-label="Head"></select></div><select id="section" aria-label="Operation"></select><select id="sourceToken" aria-label="Source token" hidden></select><select id="originKey" aria-label="Source key" hidden></select><select id="candidate" aria-label="Predicted token" hidden></select><select id="scalar" hidden aria-label="Stored scalar"></select><select id="neuron" hidden aria-label="Hidden neuron"></select><select id="channel" hidden aria-label="Residual channel"></select><dl id="data"></dl><small>'+n.cfg.checkpoint+" decoder \xB7 \u03B5 = 0.00001 \xB7 hover a value for full precision.</small>");let p=(G,tt,it)=>{let W=document.getElementById(G);return tt.forEach($=>W.add(new Option($))),W.selectedIndex=it,W.onchange=()=>{o=-1,st()},W},_=p("layer",["Block 1","Block 2","Block 3"],e),y=p("token",n.tokens.map((G,tt)=>tt+1+" \xB7 "+G),i),v=p("head",["Head 1","Head 2","Head 3","Head 4"],s),b=p("section",m,Math.max(0,m.indexOf(r))),S=n.encoder?.tokens||[],E=S.length-1,T=G=>S[G]!==void 0?G:E,M=p("originKey",S.map((G,tt)=>"Key "+(tt+1)+" \xB7 "+G),T(o?.key)),w=p("sourceToken",(n.encoder?.tokens||[]).map((G,tt)=>"Source "+(tt+1)+" \xB7 "+G),T(r==="Encoder"||g(r)?o?.query:o?.key)),A=r==="Cross-attention"?o?.channel??0:0;["Encoder","Cross-attention"].includes(r)&&(o=-1);let R=p("candidate",n.ranking.map(G=>G.token+" \xB7 "+(100*G.p).toFixed(3)+"%"),r==="Output"?Math.max(0,o?.rank??o):0),C=n.layers[0].store.width,P=r==="Quantization"?o:null,I=p("scalar",["Largest absolute error",...Array.from({length:C},(G,tt)=>n.cfg.attention==="MLA"?"Latent "+(tt+1):(tt<C/2?"Key ":"Value ")+(tt%(C/2)+1))],Math.min(C,(P?.scalar??-1)+1)),L=P?.bit??-1;r==="Quantization"&&(o=-1);let N=x(r),U=N?o?.index??(o>=32?o-32:0):0,B=p("neuron",Array.from({length:32},(G,tt)=>"Neuron "+(tt+1)),N?o?.neuron??(o>=0&&o<32?o:Ql(r===d?n.encoder.layers[e].rows[w.selectedIndex]:n.layers[e].rows[i],o>=32?U:-1)):0),V=p("channel",Array.from({length:16},(G,tt)=>"Channel "+(tt+1)),["Input","Normalization","Residual"].includes(r)?Math.max(0,o):r==="Output"||r===u?o?.channel??0:r==="Cross-attention"?A:U);(["Output","Input","Normalization","Residual",u].includes(r)||N)&&(o=-1);let Y=o?.rotor??0;function st(){R.hidden=b.value!=="Output",l(b.value==="Output"?R.selectedIndex:-1,V.selectedIndex),_.disabled=["Output","Training"].includes(b.value),_.disabled&&(_.selectedIndex=2,y.selectedIndex=n.tokens.length-1),M.hidden=b.value!=="Encoder",w.setAttribute("aria-label",b.value==="Encoder"?"Encoder query":g(b.value)?"Source token":"Source key"),w.hidden=![u,"Encoder",d,"Cross-attention"].includes(b.value),y.hidden=v.hidden=g(b.value),y.disabled=b.value==="Encoder"||g(b.value)||_.disabled,v.disabled=!["Attention","Position","KV cache","Cross-attention","Encoder"].includes(b.value);let G=y.selectedIndex,tt=v.selectedIndex,it=_.selectedIndex;I.hidden=b.value!=="Quantization",B.hidden=!x(b.value),V.hidden=B.hidden&&!["Input","Normalization","Residual","Output",u,"Cross-attention"].includes(b.value),b.value==="Quantization"?(L>=n.layers[it].store.bits&&(L=-1),c(it,G,I.selectedIndex-1,L,b.value)):b.value==="KV cache"?c(it,G,tt,-1,b.value):V.hidden?c():c(it,G,V.selectedIndex,B.hidden?-1:B.selectedIndex,b.value);let{cache:W,rows:$}=n.layers[it],ft=$[G],{pre:mt,Q:Tt}=W[G],yt=ft.heads[tt],$t=it?n.layers[it-1].rows[G].output:n.input[G],z=n.cfg.norm,Zt=()=>{if(W[G].latent)return"One latent vector is shared by H1, H2, H3 and H4. Each head reconstructs its own key and value.";let K=ft.heads.flatMap((q,ct)=>q.group===yt.group?["H"+(ct+1)]:[]);return"Head "+(tt+1)+" reads KV group "+(yt.group+1)+(K.length===1?" exclusively":", shared by "+K.join(" + "))+"."},At="";switch(b.value){case"Encoder":case"Cross-attention":{let K=b.value==="Cross-attention",q=K?G:w.selectedIndex,ct=K?w.selectedIndex:M.selectedIndex,Lt=Oi(n,K,it,q,tt,ct),Bt=Lt.weights[ct],O=Lt.scores[ct],D=Lt.weights.reduce((Z,nt)=>Z+nt,0);if(f(K,it,q,tt,ct),At='<dt id="sourceRead">H'+(tt+1)+" \xB7 Q"+(q+1)+" \u2192 K"+(ct+1)+" \xB7 "+(100*Bt).toFixed(3)+"%</dt><dd>"+(K?"A target query reads every source position. This projection uses four KV heads.":n.cfg.attention==="MLA"?"Each source query can read earlier and later positions. All four heads reconstruct keys and values from the shared latent.":"Each source query can read earlier and later positions. KV group "+(Lt.group+1)+" of "+n.encoder.groups+".")+" The highlighted beam carries the chosen key\u2019s weight. Faint lines mark the strongest key at each other head. The four bars show the signed value mixture, with mint above zero and pink below.</dd>"+Gt(K?"Decoder Q":"Source query",Lt.Q)+Gt("Encoder K",Lt.K)+Gt("Encoder V",Lt.V)+Gt("Products / \u221A4",Lt.scaled)+Gt("QK\u1D40 / \u221A4",Lt.scores,ct)+"<dt>Score = "+fe(O)+" \xB7 softmax sum = "+fe(D)+"</dt>"+Gt(K?"Weights over source":"Bidirectional weights",Lt.weights,ct)+Gt("Weighted V from K"+(ct+1),Lt.contribution)+Gt("Value mixture",Lt.value)+If(n,it,tt,q,ct,b.value),K){let Z=V.selectedIndex,nt=n.encoder.layers.at(-1).rows[ct].output,dt=Or(nt,z),rt=z==="LayerNorm",Yt=rt?dt.mean:0,_t=Math.sqrt((rt?dt.variance:dt.rms**2)+1e-5);At="<dt>Memory K"+(ct+1)+" \xB7 "+z+" \xB7 C"+(Z+1)+'</dt><dd id="memoryEquation">('+fe(nt[Z])+" \u2212 "+fe(Yt)+") / "+fe(_t)+" = "+fe(dt.output[Z])+"</dd><dd>Each gold or rose strip stores one signed channel after the last encoder block. The roof repeats the 16 channels in a grid. The decoder projects this vector into keys and values.</dd>"+At,At+=Gt("Source memory at K"+(ct+1),n.encoder.context[ct],Z)+Gt("Last encoder output",nt,Z)+Qr("Final source "+z,dt)+Qr(z+" before cross-attention",ft.cross.pre)+Gt("Cross update",ft.cross.update)+Gt("Residual",ft.residual)}else{let Z=n.encoder.layers[it],nt=Z.rows[q];At+=Gt("Source embedding",n.encoder.embeddings[q])+Gt("Position offset",n.encoder.offsets[q])+Gt("Encoder input",n.encoder.input[q])+Qr(z+" before source attention",Z.cache[q].pre)+Gt("After attention",nt.residual)+Qr(z+" before source MLP",nt.post)+Gt("SiLU(gate) \u2299 up",nt.product)+Gt("MLP update",nt.down)+Gt("Block output",nt.output)+Gt("Final source memory",n.encoder.context[q])}break}case"Position":{At="<dt>"+n.cfg.position+" \xB7 position "+G+"</dt>",At+=O3(n,it,G,tt,Y),n.cfg.position==="RoPE"?At+="<dd>Each hand shows the angle of one query and key pair. Mint is the first pair, violet the second. Values use zero-based positions and radians. During Q \xB7 KV cache the moving lights sweep out those angles. The fixed hands show the endpoints.</dd>"+Gt("Pair angles \xB7 radians",ti(4,G))+Gt("Q before rotation",W[G].q0[tt])+Gt("Q after rotation",Tt[tt])+Gt("K before rotation",W[G].k0[yt.group])+Gt(W[G].latent?"K after reconstruction and rotation":"K after storage",W[G].K[yt.group]):At+="<dd>"+(n.cfg.position==="None"?"No sinusoidal offsets or rotations are applied.":"Each spoke shows one of sixteen sine and cosine offsets. Mint is positive and rose is negative. Follow the lights during the Position step.")+"</dd>"+Gt("Token embedding",n.embeddings[G])+Gt("Position offset",n.offsets[G])+Gt("Embedding + offset",n.input[G]);break}case u:case"Input":{let K=b.value===u,q=K?n.encoder:n,ct=K?w.selectedIndex:y.selectedIndex,Lt=it?q.layers[it-1].rows[ct].output:q.input[ct],Bt=V.selectedIndex,O=Math.max(0,q.tokenCount-q.tokens.length),D=q.embeddings[ct][Bt],Z=q.offsets[ct][Bt];At="<dt>"+(q.tokenCount?(K?"Source ":"Token ")+(O+ct+1)+" of "+q.tokenCount+(O?" \xB7 "+O+" earlier tokens omitted":""):"Empty prompt \xB7 \u2205 placeholder")+"</dt><dd>Position "+ct+" \xB7 Channel "+(Bt+1)+'</dd><dd id="lookup">E '+D.toFixed(6)+" + P ("+Z.toFixed(6)+") = "+q.input[ct][Bt].toFixed(6)+"</dd><dd>"+(q.cfg.position==="Sinusoidal"?"The sinusoidal position vector is added before the first block.":q.cfg.position==="RoPE"?"RoPE rotates queries and keys inside attention. The input offset is zero.":"Position is disabled. The input offset is zero.")+"</dd>"+Gt("Token embedding E",q.embeddings[ct],Bt)+Gt("Position offset P",q.offsets[ct],Bt)+Gt("Embedding input \xB7 "+q.cfg.position,q.input[ct],Bt)+Gt("Block input",Lt,Bt)+"<dt>Reading the columns</dt><dd>One column per token. Longer bars show larger embedding magnitudes. Mint is positive and rose is negative. The first channel is at the top.</dd><dd>This demo groups consecutive letters and digits, splits punctuation into separate tokens and ignores spaces. It keeps the last 16 tokens. Known inputs ignore case. "+(q.cfg.checkpoint==="Trained"?"The decoder learned 20 word vectors. Unseen tokens keep a fixed initial vector for each spelling.":"The demo uses a fixed initial vector for each spelling.")+"</dd>";break}case"Normalization":{let K=V.selectedIndex,q=z==="LayerNorm"?mt.mean:0,ct=Math.sqrt((z==="LayerNorm"?mt.variance:mt.rms*mt.rms)+1e-5);At="<dt>"+z+" \xB7 channel "+(K+1)+"</dt><dd id='normEquation'>("+fe($t[K])+" \u2212 "+fe(q)+") / "+fe(ct)+" = "+fe(mt.output[K])+"</dd><dd>Violet shows the input and mint shows the result. The orange line marks the mean for LayerNorm. Values are rounded for display.</dd>"+Gt("Pre-attention input",$t)+Qr("Pre-attention \xB7 "+z,mt)+Qr("Pre-MLP \xB7 "+z,ft.post);break}case"Training":At=jm(n,Gt);break;case"Quantization":{let K=n.layers[it],{store:q}=K,{d:ct,binary:Lt,raw:Bt,packet:O,pageByte:D,name:Z,maximum:nt,rmse:dt,errors:rt,reference:Yt}=Yl(K,G,I.selectedIndex-1),_t=xt=>xt.toPrecision(7),Wt=L<0?"Choose a bit to trace it.":Ko(q,L)+" \xB7 bit "+(q.bits-1-L)+" = "+Lt[L],Vt=ct%2?"upper":"lower";At="<dt>"+(q.precision==="FP8"?"FP8 \xB7 E4M3FN":q.precision)+" \xB7 "+Z+'</dt><dd id="quantEquation">Before storage '+_t(Yt[ct])+"<br>"+(q.header?(q.precision==="FP8"?ql(O.codes[ct]):O.codes[ct])+" \xD7 "+_t(O.scale)+" = ":"Stored ")+_t(O.values[ct])+"<br>Signed error "+_t(rt[ct])+'</dd><dd id="bits" data-bit="'+L+'">'+[...Lt].map((xt,Ct)=>'<button data-kind="'+Ko(q,Ct)+'" aria-pressed="'+(L===Ct)+'" aria-label="'+Ko(q,Ct)+" bit "+(q.bits-1-Ct)+" equals "+xt+'">'+xt+"</button>").join("")+'</dd><dd id="bitDetail">'+Wt+"<br>Page "+(1+Math.floor(G/q.pageSize))+" \xB7 byte offset "+D+(q.bits===4?" \xB7 "+Vt+" half of 0x"+Bt.toString(16).padStart(2,"0"):q.bits===32?" \xB7 little-endian storage":"")+"</dd><dd>Largest error "+_t(nt)+" \xB7 RMS error "+_t(dt)+" over "+Yt.length+" stored values.</dd><dd>Blue shows the original magnitude and amber the stored magnitude. Rose lamps mark negative values. Read the dial clockwise from the top. Rose is the sign, gold the exponent, blue the fraction and mint the remaining integer bits. A raised light is a one.</dd>"+Gt("Before storage",Yt,ct)+Gt("After storage",O.values,ct)+Gt("Signed errors",rt,ct);break}case"KV cache":{let K=n.layers[it].store,q=Ka(K,G);At="<dt>"+n.cfg.layout+" \xB7 "+n.cfg.precision+"</dt><dd>Page "+(1+Math.floor(G/K.pageSize))+" of "+K.pages.length+" \xB7 slot "+(G%K.pageSize+1)+" of "+K.pageSize+"<br>"+K.bytes+" bytes in this block \xB7 "+n.reuse+" prefix tokens reused</dd><dd id='occupancy'>"+K.count+" / "+K.pageSize*K.pages.length+" slots \xB7 "+K.count*K.stride+" B used \xB7 "+(K.bytes-K.count*K.stride)+" B padding</dd><dd>"+Zt()+(W[G].latent?" Amber lamps show the latent channels.":" Blue lamps show keys and violet lamps show values.")+" Each lamp gets brighter with magnitude.</dd>",K.header&&(At+="<dt>Per-token scale</dt><dd>"+q.scale+"</dd>"+Gt(K.precision==="FP8"?"E4M3FN \xB7 unsigned bytes":"Signed codes",q.codes)),At+=Gt(W[G].latent?"Latent KV":"All keys, then values",q.values)+Gt("Head key",W[G].K[yt.group])+Gt("Head value",W[G].V[yt.group]);break}case"Attention":{let K=yt.group;At="<dt>"+n.cfg.attention+" \xB7 "+n.cfg.mask+(W[G].latent?" \xB7 H"+(tt+1)+" reconstruction":" \xB7 KV group "+(K+1))+"</dt><dd>"+Zt()+"</dd><dd>"+n.reuse+" cached prefix tokens reused</dd>"+(n.cfg.position==="RoPE"?Gt("Q before RoPE",W[G].q0[tt])+Gt("K before RoPE",W[G].k0[K])+Gt("Rotation angles \xB7 radians",ti(4,G)):"")+Gt("Q \xB7 query",Tt[tt])+Gt("K \xB7 this token",W[G].K[K])+Gt("V \xB7 this token",W[G].V[K])+(W[G].latent?Gt("Latent KV",W[G].latent):"")+Gt("QK\u1D40 / \u221A4",W.map(q=>En(Tt[tt],q.K[K])/2))+Gt("After mask",yt.scores)+Gt("Softmax weights",yt.weights)+Gt("\u03A3 weight \xD7 V",yt.value)+Gt("Concatenate heads \xB7 project",ft.attention)+If(n,it,tt,G,o,b.value);break}case"Residual":{let K=V.selectedIndex,q=(ct,Lt,Bt)=>fe(ct[K])+" + ("+fe(Lt[K])+") = "+fe(Bt[K]);At="<dt>Channel "+(K+1)+' \xB7 residual additions</dt><dd id="residualEquation">Self \xB7 '+q($t,ft.attention,ft.selfResidual)+(ft.cross?"<br>Cross \xB7 "+q(ft.selfResidual,ft.cross.update,ft.residual):"")+"<br>MLP \xB7 "+q(ft.residual,ft.down,ft.output)+"</dd><dd>Each strand carries one channel. Height at a junction gives its value on a shared scale. Amber, rose and violet show the attention, cross-attention and feed-forward updates.</dd>"+Gt("x",$t,K)+Gt("Attention",ft.attention,K)+Gt("x + self-attention",ft.selfResidual,K)+(ft.cross?Gt("Cross update",ft.cross.update,K)+Gt("r after cross-attention",ft.residual,K):"")+Gt("MLP",ft.down,K)+Gt("y = r + MLP",ft.output,K);break}case d:case"Feed-forward":{let K=b.value===d?n.encoder.layers[it].rows[w.selectedIndex]:$[G],q=B.selectedIndex,ct=V.selectedIndex,Lt=K.downWeights[ct],Bt=Lt.map((Z,nt)=>Z*K.product[nt]),O=K.gate[q],D=O/(1+Math.exp(-O));At="<dt>"+n.cfg.mlp+" \xB7 neuron "+(q+1)+" \u2192 channel "+(ct+1)+'</dt><dd id="mlpEquation">SiLU('+fe(O)+") = "+fe(D)+"<br>"+fe(D)+" \xD7 "+fe(K.up[q])+" = "+fe(K.product[q])+"<br>\xD7 W\u2193 = "+fe(K.product[q])+" \xD7 "+fe(Lt[q])+" = "+fe(Bt[q])+'<br><span id="routedTerm" title="'+Bt[q]*K.routing[K.expert]+'">N'+(q+1)+" \u2192 C"+(ct+1)+" \xB7 "+fe(Bt[q])+" \xD7 "+fe(K.routing[K.expert])+" = "+fe(Bt[q]*K.routing[K.expert])+"</span><br>\u03A3\u2083\u2082 \xD7 route = "+fe(En(Lt,K.product))+" \xD7 "+fe(K.routing[K.expert])+" = "+fe(K.down[ct])+"</dd><dd>One routed term feeds the selected channel. The last line sums all 32 terms with the same route weight. Height scales by the peak magnitude of each bank. A rose ring at the base and cap marks a negative value.</dd>"+B3(K,ct,q,b.value===d)+(K.routing.length>1?Gt("Router \xB7 expert "+(K.expert+1),K.routing,K.expert):"")+Gt("Gate",K.gate,q)+Gt("Up",K.up,q)+Gt("SiLU(gate) \u2299 up",K.product,q)+Gt("Down row \xB7 weights",Lt,q)+Gt("Terms before routing",Bt,q)+Gt("Down \xB7 weighted output",K.down,ct);break}case"Output":{let K=V.selectedIndex,{item:q,weights:ct,products:Lt,state:Bt,shifted:O,total:D,numerator:Z,max:nt}=Ms(n,R.selectedIndex);At="<dt>Unembedding \xB7 "+q.token+"</dt><dd id='logit'>Logit "+fe(q.logit)+" \xB7 T "+n.cfg.temperature.toFixed(2)+" \xB7 softmax(logits / T) \u2192 "+(100*q.p).toFixed(3)+"%</dd><dt>Channel "+(K+1)+' \xB7 weight \xD7 state</dt><dd id="projectionFactor" title="'+ct[K]+" \xD7 "+Bt[K]+" = "+Lt[K]+'">'+fe(ct[K])+" \xD7 "+fe(Bt[K])+" = "+fe(Lt[K])+"</dd>"+Gt("W \xD7 final state \xB7 16 terms",Lt,K)+'<dd>Sum the 16 terms to get this logit. On the projection wall, each column is a word. Channel one is at the bottom. Gold adds and violet subtracts. Ring length shows magnitude relative to the largest of all 304 products.</dd><dt>Stable softmax</dt><dd id="posterior" title="'+Z+" / "+D+" = "+q.p+'">Logit / T \u2212 max = '+fe(q.logit/n.cfg.temperature)+" \u2212 ("+fe(nt)+") = "+fe(O)+"<br>exp("+fe(O)+") / \u03A3 exp = "+fe(Z)+" / "+fe(D)+"<br>p = "+q.p.toPrecision(7)+"</dd><dt>Probability tower \xB7 rank "+(R.selectedIndex+1)+"</dt><dd>The line connects this word to its projection column. Above the plinth, height is proportional to "+(n.heightScale==="Linear"?"p, the sampling probability.":"\u221Ap, the square root of the sampling probability. This makes small values easier to see.")+" The tallest word sets the scale. The sampler always uses p.</dd>"+Qr("Final token \xB7 "+z,n.final)+Gt("Unembedding row",ct,K)+"<dt>Vocabulary \xB7 logit \xB7 probability</dt>"+n.ranking.map((dt,rt)=>'<button class="prob" aria-pressed="'+(rt===R.selectedIndex)+'" style="--p:'+dt.p*100/n.ranking[0].p+'%"><b>'+dt.token+"</b><span>"+fe(dt.logit)+"</span><span>"+(100*dt.p).toFixed(3)+"%</span></button>").join("");break}}b.value==="Attention"?a(it,tt,G,o):a();let Dt=document.getElementById("data");Dt.innerHTML=At,Dt.querySelectorAll("#scoreNote button").forEach((K,q)=>{K.onclick=()=>{b.value==="Encoder"?M.selectedIndex=q:b.value==="Cross-attention"?w.selectedIndex=q:o=q;let ct=Dt.closest("aside"),Lt=K.getBoundingClientRect().top;st();let Bt=Dt.querySelectorAll("#scoreNote button")[q];ct.scrollTop+=Bt.getBoundingClientRect().top-Lt,Bt.focus({preventScroll:!0})}});let Rt=Dt.querySelector("#pairPlane");if(Rt&&(Rt.onchange=()=>{Y=Rt.selectedIndex,st(),document.getElementById("pairPlane").focus({preventScroll:!0})}),b.value==="Output"){let K=Dt.querySelector(".tensor");K.id="logitTerms",Array.from(K.children).forEach((q,ct)=>{let Lt=document.createElement("button");Lt.type="button",Lt.setAttribute("aria-label","Channel "+(ct+1)+" \xB7 "+q.title.split(" ")[1]),Lt.setAttribute("aria-pressed",String(ct===V.selectedIndex)),q.replaceWith(Lt),Lt.append(q),Lt.onclick=()=>{let Bt=Lt.getBoundingClientRect().top;V.selectedIndex=ct,st();let O=Dt.querySelector("#logitTerms").children[ct];Dt.closest("aside").scrollTop+=O.getBoundingClientRect().top-Bt,O.focus({preventScroll:!0})}})}if(x(b.value)){let K=()=>Dt.querySelectorAll(".weights32 button");K().forEach((q,ct)=>q.onclick=()=>{let Lt=Dt.closest("aside"),Bt=q.getBoundingClientRect().top;B.selectedIndex=ct,st();let O=K()[ct];Lt.scrollTop+=O.getBoundingClientRect().top-Bt,O.focus({preventScroll:!0})})}if(b.value==="Training"&&ph(document.getElementById("trainingControls"),n,K=>{let q=document.activeElement?.id;h(K),st(),q&&document.getElementById(q)?.focus({preventScroll:!0})},!0),b.value==="Quantization"&&Dt.querySelectorAll("#bits button").forEach((K,q)=>K.onclick=()=>{L=q,st(),Dt.querySelectorAll("#bits button")[q].focus({preventScroll:!0})}),b.value==="Output"&&Dt.querySelectorAll(".prob").forEach((K,q)=>K.onclick=()=>{R.selectedIndex=q,st(),R.closest("aside").scrollTop=0}),b.value==="Attention"){let K=document.createElement("div");if(K.className="heat",K.style.setProperty("--n",$.length),$.forEach((q,ct)=>q.heads[tt].weights.forEach((Lt,Bt)=>{let O=document.createElement("button");O.style.background=Lt?"rgba(83,242,216,"+(.12+Lt*.88)+")":"#472838",O.title="Query "+(ct+1)+" \u2192 key "+(Bt+1)+" \xB7 "+Lt,O.setAttribute("aria-label",O.title),O.onclick=()=>{y.selectedIndex=ct,o=Bt,st()},ct===G&&(O.style.outline="1px solid white"),ct===G&&Bt===o&&O.classList.add("chosen"),K.append(O)})),Dt.insertAdjacentHTML("afterbegin",'<dt>Queries \u2193 \xB7 keys \u2192</dt><dd id="edge">Select a square. Rose means masked.</dd>'),Dt.firstChild.after(K),o>=0){let q=document.getElementById("edge"),ct=W[o],Lt=En(Tt[tt],ct.K[yt.group])/2;q.textContent="Q"+(G+1)+" \u201C"+n.tokens[G]+"\u201D \u2192 K"+(o+1)+" \u201C"+n.tokens[o]+"\u201D \xB7 "+fe(Lt)+(yt.weights[o]===0?" \xB7 masked to \u2212\u221E":"")+" \xB7 "+(100*yt.weights[o]).toFixed(3)+"%",q.insertAdjacentHTML("afterend",Gt("Selected key",ct.K[yt.group])+Gt("V \xD7 attention weight",ct.V[yt.group].map(Bt=>Bt*yt.weights[o])))}}}st()}var H=n=>document.querySelector(n),S8={search:"M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",settings:"M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M7 4h4v4H7zM13 10h4v4h-4zM9 16h4v4H9z",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",home:"M3 10 12 2l9 8v11h-6v-7H9v7H3Z",terminal:"M4 6l6 6-6 6m9 0h7",loop:"M4 11V6h16l-4-4m4 11v5H4l4 4",play:"M6 3v18l14-9Z"};function j3(){document.querySelectorAll("i[data-icon]").forEach(n=>n.outerHTML='<svg viewBox="0 0 24 24"><path d="'+S8[n.dataset.icon]+'"/></svg>')}j3();var Yn=[["Overview",-1.6,"#64f7dc"],["Embedding",-13,"#62efd6"],["Position",-10.8,"#54d6f7"],["Normalization",-9.6,"#66bcff"],["Attention",-8,"#82a0ff"],["KV cache",-8,"#6699ee"],["Residual",-.9,"#a89bff"],["Feed-forward",2.2,"#ce91ff"],["Output",13.5,"#ffc778"],["Training",2.65,"#ff94ab"],["Quantization",10.5,"#ffb986"]],Mi=await Wm(n=>{H("#boot").firstChild.textContent="Loading stations \xB7 "+n+" of 256\u2026 "}).catch(n=>{throw H("#boot").firstChild.textContent="The station library is incomplete. ",H("#retryScene").hidden=!1,n});H("#boot").firstChild.textContent="Starting WebGL\u2026 ";function w8(){try{return D3(H("#world"))}catch(n){throw H("#boot").firstChild.textContent="WebGL 2 is unavailable. Enable acceleration or ",n}}var Ie,zf=Zm(),ze={...jl},bt=w8(),Is=H("#prompt"),Bf=Mm(Is),Rn=t2(bt),lr=fm({flight:Vf,pause:()=>Ce.active()?Ce.pause():xe!==null&&Ps()}),hr=8e3,xn=null,H3="Auto",Cs="Auto";function _i(){Rn.end(),document.body.classList.remove("riding"),H("#ride").setAttribute("aria-pressed","false")}function Vf(){if(H("#tip").hidden=!0,Rn.active()){_i(),Ge(0);return}nn(),bt.dock(null),au(),hr=16500,ln=-1,H("#headbar").hidden=!0,bt.gates(0),H("#gatebar").hidden=!0,bt.expand(),bt.selectEdge(),bt.cell(),Rn.begin(),document.body.classList.add("riding"),H("#ride").setAttribute("aria-pressed","true")}H("#ride").onclick=Vf;H("#rowScope").onchange=sg;for(let n of["mask","attention"]){let t=H("#deck-"+n);t.onchange=()=>{ze[n]=t.value,yn(),H("#phase").textContent=t.value+" active"}}var ut,xe=null,ae=0,je=!1,bn=null,fn=-1,ea=!1,eo="",Pn,G3,W3,Bi,Kn;function tu(){ut===G3&&W3===ut.ranking&&Pn.duration===hr||(G3=ut,W3=ut.ranking,Pn=Vm(ut,hr))}function J3(n,t=Bi){xe===null||!t||!Pn.steps.includes(t.step)||(xn===null&&Ps(),lu(t.elapsed),Ie&&nn(),Kn=Zd(Bn,Hf,Ps,n),Kn(t,Pn.steps,ut))}var eu=1;function Df(n){return xe===null?0:Math.max(0,((xn??n)-xe)*eu)}function T8(n){if(!Number.isFinite(n)||n<.1||n>2)return;let t=xn??no??performance.now();xe!==null&&(xe=t-Df(t)/n),eu=n}function Hf(n){if(xe===null||On)return;xn===null&&Ps(),tu();let t=Pn.steps.indexOf(Bi?.step);lu(Pn.seek(Math.max(0,t)+n)),Kn&&Kn(Bi,Pn.steps,ut)}var $3=pm(T8,Hf);H("#readout").onclick=()=>J3();var $e=null,On=!1;function Ls(){$e=null,On=!1,H("#phase").disabled=!0,H("#phase").title=""}function Q3(){$e&&(On&&xn===null&&Ps(),Pm($e,Bn,On?()=>{nn(),xn!==null&&Ps()}:null))}H("#phase").onclick=Q3;function tg(n=performance.now(),t=!1){let e=$l(ut),i=e.token;$e={...e,started:n,elapsed:0,count:ut.tokenCount,loop:t,heightScale:ut.heightScale,temperature:ut.cfg.temperature,cfg:{...ut.cfg}},H("#phase").disabled=!1,H("#phase").title="Inspect the random draw",Is.value=(eo?eo+" ":"")+i,Bf.settle();let s=e.p;H("#phase").textContent="Sampled \u201C"+i+"\u201D \xB7 "+(100*s).toFixed(2)+"%",H("#readout").textContent=ut.ranking.slice(0,3).map(r=>r.token+" "+(100*r.p).toFixed(1)+"%").join("   \xB7   "),H("#readout").hidden=!1}var Ff;Is.addEventListener("input",eg);Is.addEventListener("compositionend",eg);function eg(n){Ls(),xe!==null&&Hi(),Ce.active()&&Ce.end(),clearTimeout(Ff),n.isComposing||(Ff=setTimeout(()=>yn(ut),220)),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input"}bt.install(Mi,Yn);function ng(){if(!H("#bytes"))return;let n=ut.layers[0].store;H("#bytes").textContent=n.bytes*3+" bytes allocated across 3 decoder self-attention KV stores \xB7 "+n.pages.length+" "+(n.pages.length===1?"page":"pages")+" per block \xB7 "+n.stride+" bytes per token per block. Includes padding and scales. Inspector copies excluded."}function Gf(){let n=H("#leaders");n.replaceChildren(),ut.ranking.slice(0,3).forEach(({token:t,p:e},i)=>{let s=document.createElement("button");s.textContent=t+" "+(100*e).toFixed(1)+"%",s.onmouseenter=()=>bt.outline(i),s.onmouseleave=()=>{H("aside").hidden&&bt.outline()},s.onclick=()=>so(ut,Bn,2,ut.tokens.length-1,0,"Output",i),n.append(s)}),H("#degree").textContent=ze.temperature.toFixed(2)}H("#heightScale").onchange=n=>{ut.heightScale=n.target.value,$e&&($e={...$e,heightScale:ut.heightScale}),bt.build(ut)};var k0=0;H("#temperature").oninput=n=>{$e&&(On&&Hi(),Ls(),H("#phase").textContent="Temperature changed",H("#readout").hidden=!0),ze.temperature=Number(n.target.value),ut.cfg.temperature=ze.temperature,Object.assign(ut,Ja(ut,ze.temperature)),Gf(),cancelAnimationFrame(k0),k0=requestAnimationFrame(()=>{k0=0,bt.build(ut)})};function yn(n,t=!1){clearTimeout(Ff);let e=Is.value.trim();if(!ut||t&&ut.reuse||e!==eo||JSON.stringify(ze)!==JSON.stringify(ut.cfg)){Ls(),eo=e,cancelAnimationFrame(k0),k0=0;let s=ut?.tokens.length;if(ut=zf.attach(Jl(eo,ze,n)),ut.heightScale=H("#heightScale").value,bt.build(ut),je&&Vi.load(ut),fn>=0&&s!==ut.tokens.length&&(fn=Math.min(fn,ut.tokens.length-1),!Rs&&!Rn.active()&&og(!1)),bn&&!Rs&&!Rn.active()&&s!==ut.tokens.length&&iu(!1),ln>=0&&s!==ut.tokens.length&&!Rs){let r=Ds;Ge(4,!1,qt(-8+ln*7,0,0)),sa(r)}}ig(),Gf(),H("#sourceNav").hidden=!ut.encoder;let i=H("#mini");i.classList.toggle("pair",!!ut.encoder),i.setAttribute("aria-label",ut.encoder?"Minimap. Encoder above, cross-attention between stacks and decoder below. Enter opens the flight map.":"Minimap. Choose a location in the decoder. Enter opens the flight map."),ng(),ru(),!H("aside").hidden&&H("#compare")&&dg(),!H("aside").hidden&&H("#layer")&&so(ut,Bn,H("#layer").selectedIndex,Math.min(ut.tokens.length-1,H("#token").selectedIndex),H("#head").selectedIndex,H("#section").value,["Encoder","Cross-attention"].includes(H("#section").value)&&In?{query:In.q,key:In.k,channel:H("#channel").selectedIndex}:H("#section").value==="Output"?{rank:H("#candidate").selectedIndex,channel:H("#channel").selectedIndex}:["Feed-forward","Encoder MLP","Source input"].includes(H("#section").value)?{query:H("#sourceToken").selectedIndex,channel:H("#channel").selectedIndex,index:H("#channel").selectedIndex,neuron:H("#neuron").selectedIndex}:H("#section").value==="Quantization"?{scalar:H("#scalar").selectedIndex-1,bit:Number(H("#bits")?.dataset.bit??-1)}:["Input","Normalization","Residual"].includes(H("#section").value)?H("#channel").selectedIndex:-1),O0()}function kf(){return Cs==="Last query"||Cs==="Auto"&&ut.tokens.length>8}function ig(){for(let n of["mask","attention"])H("#deck-"+n).value=ut.cfg[n];bt.scope(kf()?ut.tokens.length-1:-1),H("#rowScope").value=kf()?"Last query":"All queries",H("#rowScope").title=Cs==="Auto"?"Auto shows the last query above eight tokens":Cs,H("#beamScope")&&(H("#beamScope").value=Cs),O0()}function sg(n){Cs=n.target.value,ig()}function O0(){if(Xe&&ut.encoder){H("#meta").textContent="Block "+(zn+1)+" / "+ut.encoder.tokens.length+" source \xB7 "+ut.tokens.length+" target";return}let n=ut.tokens.length,t=Yn[ae][0],e=n===1?" token":" tokens";H("#meta").textContent=ln>=0?"Block "+(ln+1)+" / "+ut.cfg.attention+" \xB7 "+n+e:ae?([3,5,6,7,10].includes(ae)?"Block "+(zn+1):"Decoder")+" / "+t+" \xB7 "+n+e:ut.encoder?"3 + 3 blocks \xB7 "+ut.encoder.tokens.length+" source \xB7 "+n+" target":"3 layers \xB7 4 heads \xB7 "+n+" tokens \xB7 "+Mi.length+" entries",kf()&&(ln>=0||!ae)&&(H("#meta").textContent+=" \xB7 Q"+n),ut.lesson.steps>0&&(H("#meta").textContent+=" \xB7 "+ut.lesson.steps+" SGD")}var Rs=!1;function os(n=!0){H("#tip").hidden=!0,n!==Rs&&(Rs=n,document.body.classList.toggle("free-camera",n))}var ln=-1,Ds=-1;function sa(n){Ds=n,bt.selectEdge(ln,n),H("#headbar").querySelectorAll("button").forEach((t,e)=>t.setAttribute("aria-pressed",String(e-1===n)))}for(let n=-1;n<4;n++){let t=document.createElement("button");t.textContent=n<0?"All":"H"+(n+1),t.style.setProperty("--tone",vi[n]||"#d4e3fa"),t.setAttribute("aria-label",n<0?"All heads":"Isolate head "+(n+1)),t.onclick=()=>sa(n===Ds?-1:n),H("#headbar").append(t)}function so(n,t,e,i,s,r,o=-1){V3(n,t,e,i,s,r,o,(a,l,c,h)=>{a==null?bt.selectEdge(ln,Ds):(ln>=0&&ln!==a&&(Ge(4,!1,qt(-8+a*7,5.43,0)),history.replaceState(null,"","#flight/4/"+(a+1))),bt.selectEdge(a,l,c,h))},(a,l)=>je?Vi.match(a,l):bt.outline(a,l),(a,l,c,h,f)=>{if(f&&f!==(ae===1?"Input":Yn[ae][0])){bt.selectChannel();return}a!=null&&[3,5,6,7,10].includes(ae)&&zn!==a&&(Ge(ae,!1,qt(-9.6+a*7,0,0)),history.replaceState(null,"","#flight/"+ae+"/"+(a+1))),ae===1&&f==="Input"?ia(l,c):bt.selectChannel(l,c,h)},su,(a,l,c,h,f)=>{if(!n.encoder||!Xe)return;let d=a?"cross":"encoder";(Xe!==d||l!==zn)&&bi(d,!1,l,!0),io(c,h,f)})}var zn=0,Xe=null,In=null,ur=-1,dr=0;function nu(){return ut.tokens[ur]?ur:ut.tokens.length-1}function rg(){return rm(innerWidth,innerHeight,ut.tokens.length,fn)}function og(n){let{position:t,offset:e}=rg();bt.fly(t,e,n)}function $h(n){if(Ie||Ce.active()||xe!==null)return;let t=Math.max(-1,Math.min(ut.tokens.length-1,n));Ge(2,!1,null,null,t),history.replaceState(null,"",t<0?"#flight/2":"#flight/2/dial?view=1&q="+(1+t)+"&position="+ze.position)}function E8(n){let t=document.createElement("select");t.id="dialToken",t.setAttribute("aria-label","Focus position dial"),t.add(new Option("All dials")),ut.tokens.forEach((e,i)=>t.add(new Option(1+i+" \xB7 "+e))),t.selectedIndex=1+fn,t.onchange=()=>$h(t.selectedIndex-1),n.append(t)}function ag(){return K1(innerWidth,innerHeight,ut.tokens.length,nu(),bn==="zoom")}function iu(n){let{position:t,offset:e}=ag();bt.fly(t,e,n)}function cg(n){Ie||Ce.active()||(xe!==null&&Hi(),Ge(1,!1,null,null,n),history.pushState(null,"","#flight/1"+(n?"/"+n:"")))}function ia(n,t){ur=n<ut.tokens.length?n:-1,dr=t;let e=nu();if(bt.selectChannel(e,t),bn&&bt.cell(e,t),H("#lane")){H("#lane").selectedIndex=e,H("#component").selectedIndex=t;let i=s=>s.toFixed(4);H("#sum").textContent="E "+i(ut.embeddings[e][t])+" + P ("+i(ut.offsets[e][t])+") = "+i(ut.input[e][t])}}function A8(n){function t(l,c,h){let f=document.createElement("select");return f.id=l,f.setAttribute("aria-label",c),h.forEach(d=>f.add(new Option(d))),n.append(f),f}let e=t("inputView","Embedding view",["Bars","Tokens","Zoom"]),i=[null,"tokens","zoom"];e.selectedIndex=i.indexOf(bn),e.onchange=()=>cg(i[e.selectedIndex]);let s=t("lane","Input token",ut.tokens.map((l,c)=>c+1+" \xB7 "+l)),r=t("component","Embedding channel",Array.from({length:16},(l,c)=>"Ch "+(c+1))),o=document.createElement("output");o.id="sum",n.append(o),s.onchange=r.onchange=()=>{ia(s.selectedIndex,r.selectedIndex),bn==="zoom"&&(os(!1),iu(!1))},ia(ur,dr);let a=t("embeddingMode","Position encoding",["RoPE","Sinusoidal","None"]);a.value=ut.cfg.position,a.onchange=()=>{ze.position=a.value,yn(),H("#phase").textContent="Embedding \xB7 "+ze.position}}function su(n){xe!==null&&Hi(),Is.value.trim()!==eo&&yn();let t=ut.lesson;Ls(),zf.change(ut,n),bt.build(ut),Gf(),O0(),ru(),H("#readout").hidden=!0,H("#phase").textContent=n==="step"?"Loss "+t.before.toFixed(3)+" \u2192 "+ut.lesson.before.toFixed(3):n==="reset"?ze.checkpoint+" weights restored":"Target \u201C"+ut.vocab[ut.lesson.target]+"\u201D \xB7 "+ut.lesson.method}function ru(){let n={1:["position","RoPE","Sinusoidal","None"],2:["position","RoPE","Sinusoidal","None"],3:["norm","RMSNorm","LayerNorm"],5:["layout","Dense","Paged"],7:["mlp","SwiGLU","MoE"],10:["precision","FP32","FP8","INT8","INT4"]},t=H("#gatebar");if(Xe&&ut.encoder&&!Ie){t.hidden=!1,O8(t);return}let e=n[ae];if(ae===9&&!Ie){t.hidden=!1,ph(t,ut,su);return}if(t.hidden=!e||!!Ie,t.hidden)return;t.replaceChildren(),ae===1&&A8(t);let[i,...s]=e;if(ae===5)for(let[r,o,a]of[["attention","KV grouping",["MHA","GQA","MQA","MLA"]],["precision","KV precision",["FP32","FP8","INT8","INT4"]]]){let l=document.createElement("select");l.id="vault-"+r,l.setAttribute("aria-label",o),a.forEach(c=>l.add(new Option(c))),l.value=ut.cfg[r],l.onchange=()=>{ze[r]=l.value,yn(),H("#phase").textContent=ze[r]+" active"},t.append(l)}for(let r of s){let o=document.createElement("button");o.type="button",o.textContent=r,o.setAttribute("aria-pressed",String(ut.cfg[i]===r)),o.onclick=()=>{ze[i]=r,yn(),H("#readout").hidden=!0,H("#phase").textContent=r==="None"?"Position disabled":r+" active",t.querySelectorAll("button").forEach(a=>a.setAttribute("aria-pressed",String(a.textContent===r)))},t.append(o)}ae===2&&E8(t)}var C8=[null,[-7,8,6],[-7,3,8],[-7,4,10],[-10,3.05,5.65],[-2,1,7],[-3,4,9],[-5,7,9],[13.75,6.2,10.5],[-2,1,8],[-2,1,6]],Qh=null,D0,Vi=lm({fly:({target:n,offset:t},e)=>{os(!1),bt.fly(qt(...n),qt(...t),e)},inspect:n=>so(ut,Bn,2,ut.tokens.length-1,0,"Output",n),outline:bt.outline});function Ge(n,t=!1,e=null,i=null,s=null){bt.cell(),bn=n===1&&!Ie&&(s==="zoom"||s==="tokens")?s:null,document.body.classList.toggle("token-view",!!bn),je=n===8&&s==="logits",fn=n===2&&!Ie&&Number.isInteger(s)?Math.max(-1,Math.min(s,ut.tokens.length-1)):-1,Xe=je||bn||n===2?null:s,H("#projector").hidden=H("#focusTerm").hidden=!je,document.body.classList.toggle("projecting",je);let r=H("#project");r.title=je?"Show probability skyline":"Inspect the projection wall",r.textContent=je?"Skyline":"Logits",Xe||(In=null),_i(),ae=n,Ie||bt.dock(null,t),n!==1&&(ur>=0||dr!==0)&&(ur=-1,dr=0,bt.selectChannel()),os(!1),bt.outline(),H("#prediction").hidden=n!==8||!!Ie;let o=n===4&&!Ie&&(e?.z??0)>-4,a=Math.max(0,Math.min(2,Math.floor(((e?.x??Yn[n][1])+10)/7)));ln=o?a:-1,H("#headbar").hidden=ln<0,sa(-1),bt.expand(ln,t),zn=a;let l=!bn&&!Ie&&[1,2,3,5,6,7,9,10].includes(n);if(bt.gates(je?13:Xe?Xe==="cross"?12:11:l||o?n:0,a,t),l&&n===1){let f=innerWidth/innerHeight;e=qt(-13.48,2.82,0),i=(f<.76?qt(-11.8,1.64,.92):qt(-12.56,2.46,3.76)).multiplyScalar(Math.max(1,1.03/f,Math.min(1.41,720/innerHeight)))}else if(l&&n===6)e=qt(-7.9+7*a,-1.35,7.63),i=qt(-4.5,6.9,14.3).multiplyScalar(Math.max(1,1.02*innerHeight/innerWidth,Math.min(1.3,720/innerHeight)));else if(l&&n===9)e=qt(2.65,-2.15,7.45),i=qt(-2.62,8.17,15.12).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,732/innerHeight)));else if(l&&n===10)e=qt(-3.5+a*7,-1.34,7.94),i=qt(-3.55,4.52,12.44).multiplyScalar(Math.max(1,1.1*innerHeight/innerWidth,Math.min(1.36,720/innerHeight)));else if(l&&n===5)e=qt(-8+a*7,-1.33,7.54),i=qt(-3.28,1.68,13.64).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,714/innerHeight)));else if(l&&n===7)e=qt(-4.7+a*7,5.86+1.37,0),i=qt(-3.25,9.25,14.05).multiplyScalar(Math.max(1,.94*innerHeight/innerWidth));else if(l){let f=n===2?-10.75:-9.6+a*7,d=innerWidth/innerHeight;e=qt(f,n===3?4.78:ut.tokens.length>6?4.74:4.02,0),i=d<.8?qt(-10,1.5,.9).multiplyScalar(1.15/d):qt(-9.65,2.27,3.48).multiplyScalar(Math.max(1,.99/d))}if(ru(),o&&({position:e,offset:i}=Sm(ut.tokens.length,a,innerWidth,innerHeight),xe===null&&(H("#readout").hidden=!0)),Vi.load(je?ut:null),bn&&({position:e,offset:i}=ag()),fn>=0&&({position:e,offset:i}=rg()),n===8&&!e){let f=je?Vi.pose():Tm(innerWidth,innerHeight);e=qt(...f.target),i=qt(...f.offset)}!n&&ut.encoder&&!e&&({position:e,offset:i}=lh(innerWidth,innerHeight)),!n&&!e&&(e=qt(...c0(innerWidth,innerHeight).target)),H("#browse").textContent=pi[n]+" \xB7 "+Mi.filter(f=>f.stage===n).length+" \u2197";let[c,h]=Yn[n];if(document.body.classList.toggle("detail-view",!!n),H("#crumb").textContent=je?"Unembedding":n?c:ut.encoder?"Encoder\u2013decoder":"Decoder stack",O0(),R8.select(n),e??=qt(h,n===5?-2:n>=9?-3.6:n===4?5.43:n===8?1:-.25,n>=9?4:n===5||n===6?3.55:0),i??=n?qt(...C8[n]).multiplyScalar(innerWidth<700?1.5:1):null,Qh){D0={position:e,offset:i};let f=Em(bt,ut,Qh,i,Ce.reading());f&&({position:e,offset:i}=f)}bt.fly(e,i,t)}var R8=Xf(H("#map"),H("#hud"),Yn,Mi,Gi);function lg(n){os(),_i(),bt.interrupt();let t=bt.controls.target;bt.camera.position.sub(t).multiplyScalar(n).add(t),bt.controls.update()}var rs=null,Uf;function ou(n=!0){if(rs&&(rs.end(),rs=null,document.body.classList.remove("mapping"),H("#crumb").setAttribute("aria-expanded","false"),n)){let t=Xe?Xe==="cross"?12:11:[1,2,3,4,5,6,7,9,10].includes(ae)?ae:0;bt.gates(bn?0:je?13:t,zn),bt.expand(ln),bt.fly(Uf.target,Uf.offset),H("#crumb").focus({preventScroll:!0})}}function hg(){if(rs){nn();return}Ie&&(nn(),Ge(ae,!0)),Bn("Flight map","");let n=bt.controls.target.clone();Uf={target:n,offset:bt.camera.position.clone().sub(n)},document.body.classList.add("mapping"),H("#crumb").setAttribute("aria-expanded","true"),bt.gates(0),bt.expand(-1),bt.selectEdge(),rs=Fm({stages:Yn,entries:Mi,world:bt,block:zn,current:Xe??ae,dual:!!ut.encoder,leave:nn,library:cu,visit(t){ou(!1),location.hash!==t&&history.pushState(null,"",t),z0()}})}H("#crumb").onclick=hg;function Bn(n,t,e=!1,i=!1){lr.toggle(!1),ou(),Kn=null,bt.selectChannel(),bt.outline(),bt.selectEdge(ln,Ds),e||_i(),i||Ce.end(),H("aside").hidden=!1,H("#heading").textContent=n,H("#content").innerHTML=t,H("aside").scrollTop=0}function nn(){ou(),Kn=null,bt.highlight(null),ae===1&&!Ie?ia(ur,dr):bt.selectChannel(),bt.outline(),bt.selectEdge(ln,Ds),Ce.end(),H("aside").hidden=!0,je&&Vi.refresh(),Ie&&(Ie=null,bt.highlight(null),history.replaceState(null,"","#flight/"+ae))}function ug(){Ce.reading()?Ce.back():nn()}H("#close").onclick=ug;H("#home").onclick=()=>Gi(0);H("#sourceNav").onclick=()=>bi(Xe==="encoder"?"cross":"encoder",!1,Xe?zn:1);H("#plus").onclick=()=>lg(.77);H("#minus").onclick=()=>lg(1.3);H("#help").onclick=()=>Bn("Flight controls","Fly through follows a token lane for a full pass. R starts a ride. Pause or drag the colored timeline to inspect a stage. The arrows step by operation. Set a playback speed between 0.1\xD7 and 2\xD7. Select a moving token or Values to freeze the current vector. Use brackets to step through the math. Drag the scene to take control and orbit. Right-drag or use two fingers to pan. Click a diamond for its full record, or the machinery to inspect tensors.<p>M opens the flight map. Use arrows to choose a destination or its records. Brackets select the block. Gamepad X opens the map. Select with the D-pad and A.</p><p>WASD flies. Q and E move down and up. Arrow keys orbit. Brackets switch stages. Home resets. Press / to search, T for a tour, I to inspect or Esc to close. At Embedding, switch between Bars, Tokens and Zoom. Use Z to toggle between the token row and a single token. At Position, select a token for a close-up of its dial or press Z. Gamepad left and right switch tokens. Up or down returns to all dials. At Output, Logits opens the projection wall. Choose a word and channel or use the D-pad. Press Z to zoom on the term or fit the wall.</p><p>H hides the controls. Press H again or use the corner button to bring them back. In this view F toggles fullscreen on supported browsers. On a gamepad use View or Select.</p><p>Gamepad sticks fly and orbit. Triggers change elevation. Bumpers change stages. A inspects, B closes, Y tours and Start resets.</p> Scroll or pinch to zoom. Select a stage to fly there. Run a prompt to sample a token. The loop button enables autoregression.<p>Select Compare weights at Output to switch between initial and trained predictions. Select Sampled to explore the random draw.</p><p>Toy decoder \xB7 16 channels \xB7 16-token context \xB7 word and punctuation tokens.</p>");function dg(){let n=zf.attach(Jl(eo,{...ze,checkpoint:ze.checkpoint==="Trained"?"Initial":"Trained"}));Am(Bn,ut,n,{change(t){ze.checkpoint=t,yn(),H("#phase").textContent=t+" weights"},example(t){Is.value=t,Bf.settle(),yn(),H("#phase").textContent=ze.checkpoint+" weights"},inspect(t){so(ut,Bn,2,ut.tokens.length-1,0,"Output",t)},highlight:bt.outline})}function fg(){xe!==null&&Hi(),Ls(),H("#readout").hidden=!0,H("#phase").textContent=ze.checkpoint+" weights",Gi(8),yn(),dg()}H("#contrast").onclick=fg;H("#project").onclick=()=>{je?Gi(8):(nn(),Ge(8,!1,null,null,"logits"),history.pushState(null,"","#flight/8/logits"))};H("#settings").onclick=()=>{Bn("Model settings",'<button id="compareLink">Compare initial and trained weights \u2197</button>'+Object.entries(Br).map(([n,t])=>"<label>"+(n==="layout"?"KV LAYOUT":n==="precision"?"KV PRECISION":n.toUpperCase())+'<select id="'+n+'">'+t.map(e=>"<option "+(e===ze[n]?"selected":"")+">"+e+"</option>").join("")+"</select></label>").join("")+'<label>ATTENTION BEAMS<select id="beamScope"><option>Auto</option><option>All queries</option><option>Last query</option></select></label><label>RENDERING<select id="quality"><option>Auto</option><option>Performance</option><option>Cinematic</option></select></label><div id="sourceForm" hidden><label>Source<input id="sourceText" maxlength="180" aria-label="Source sequence"></label><button id="applySource">Encode source</button><button id="bridge">Cross-attention</button></div><p id="bytes"></p><button id="vault">View KV cache \u2197</button><p>Trained uses 76 short sentences. Initial uses the starting weights. Extra projections for encoder, cross-attention, MLA and MoE keep their initial values. Training updates the output matrix separately for each checkpoint in this tab. The last 16 tokens are used. MLA demonstrates low-rank KV projection. MoE uses top-1 routing. Auto shows the last query\u2019s beams above eight tokens. The mask and inspector keep every query.</p>'),H("#compareLink").onclick=fg,H("#beamScope").value=Cs,H("#beamScope").onchange=sg,H("#quality").value=H3,H("#quality").onchange=n=>bt.quality(H3=n.target.value),H("#sourceForm").hidden=!ut.encoder,H("#sourceText").value=ze.source,H("#applySource").onclick=()=>{ze.source=H("#sourceText").value,yn(),bi("encoder")},H("#bridge").onclick=()=>bi("cross"),H("#vault").onclick=()=>Gi(5),ng(),document.querySelectorAll("#content select:not(#quality, #beamScope)").forEach(n=>n.onchange=()=>{if(ze[n.id]=n.value,n.id==="architecture"){H("#sourceForm").hidden=ze.architecture==="Decoder",Hi(),yn(),Ge(0),history.replaceState(null,"",ut.encoder?"#flight/dual":"#flight/0");return}xe!==null?au():(yn(),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input")})};H("#loop").onclick=()=>{H("#loop").setAttribute("aria-pressed",String(ea=!ea))};function au(n){(Kn||!H("aside").hidden&&(H("#sampleDetail")||H("#compare")))&&nn(),Ls(),Bi=null,H("#readout").disabled=!1,H("#readout").title="Pause and inspect the active tensor",Ce.end(),hr=8e3,xn=null,yn(n||ut),H("#readout").hidden=!1,H("#readout").textContent=ut.tokens.join("  \xB7  "),xe=performance.now(),H("#scrub").hidden=!1,H("#hold").hidden=!1,H("#hold").textContent="\u2161",H("#run").textContent="Stop"}function Hi(){(Kn||!H("aside").hidden&&(H("#sampleDetail")||H("#compare")))&&nn(),On&&(On=!1,$e.elapsed=Vr,$e.started=performance.now()-Vr,H("#readout").hidden=!0),Bi=null,H("#readout").disabled=!0,H("#readout").title="",_i(),xn=null,xe=null,H("#scrub").hidden=!0,H("#hold").hidden=!0,H("#run").innerHTML='<i data-icon="play"></i>Run',j3()}H("form").onsubmit=n=>{n.preventDefault(),xe===null?au():(Hi(),Ls(),H("#readout").hidden=!0,H("#phase").textContent="Stopped")};function P8(n,t,e){let i=n.label.includes("Weighted values")||n.label.includes("Q \xB7 ")?Math.floor(e/4):0;if(Xe){let s=Xe==="encoder"&&!n.source?0:t;io(s,i,-1)}else if(ae===4){let s=ut.layers[n.layer].rows[t].heads[i];bt.selectEdge(n.layer,i,t,s.weights.indexOf(Math.max(...s.weights)))}else ae===8?bt.outline(n.values.length?-1:ut.ranking.findIndex(s=>s.token===ut.vocab[e])):[1,3,5,6,7].includes(ae)&&bt.selectChannel(t,ae===5?i:e)}var Ce=U3({model:()=>ut,reset(){nn(),Hi(),yn(void 0,!0),Ls(),H("#phase").textContent="\u25CF  Ready for input"},openTensor(n,t){let e=Zd((i,s)=>Bn("Tour tensor",s,!0,!0),n,t,void 0,P8);return H("#resumeSignal").textContent="\u25B6 Resume tour",H("#resumeSignal").focus({preventScroll:!0}),e},closeTensor(){bt.selectChannel(),bt.outline(),H("aside").hidden=!0,H("#content").replaceChildren()},fly(n){Qh=n;let{stage:t,block:e,view:i,key:s}=n,r=(e??1)-1;if(i==="encoder"||i==="cross")In=null,bi(i,!1,r,!0),io(i==="encoder"?0:-1,0,s);else{if(i==="source"){let o=innerWidth/innerHeight<.76;Ge(0,!1,qt(-1,3,-11),o?qt(-43,29,4):qt(-21,23,26)),H("#crumb").textContent="Encoder"}else Ge(t,!1,e?qt(-9.6+7*r,1,0):null);t===4&&(sa(0),bt.selectEdge(r,0,ut.tokens.length-1,s)),history.replaceState(null,"","#flight/"+(i==="source"?"dual":t)+(e?"/"+e:""))}H("#meta").textContent=(i==="source"||i==="encoder"?"Encoder / ":"Decoder / ")+(e?"Block "+e+" / ":"")+(i==="cross"?"Cross-attention":i==="encoder"?"Self-attention":i==="source"?"Input":Yn[t][0]),Qh=null},release(){D0&&!Rs&&bt.fly(D0.position,D0.offset),D0=null,O0()},complete(){tg()}});function I8(n){if(Kn||xe!==null&&!On){Hf(n);return}if(Ie&&H(".neighbors")){let t=H(".neighbors").querySelectorAll("a");history.pushState(null,"",t[n<0?0:1].hash),z0();return}Ce.active()?Ce.step(n):Gi((ae+n+Yn.length)%Yn.length)}function L8(n,t,e){nn();let i=Math.min(2,Math.max(0,Math.floor((n+10)/7)));if(ut.encoder&&e){bi(e,!1,i);return}let s=n<-11?1:n<-10?2:n>11?8:n+9.6-7*i<3.4?t>3?5:4:7;Ge(s,!1,qt(n,s===5?-1.8:.3,t),qt(-4,5,11)),history.pushState(null,"","#flight/"+s+"/"+(i+1))}var D8=F3(bt,{home:()=>Gi(0),inspect:()=>H("#inspect").click(),close:()=>lr.active()?lr.toggle(!1):ug(),focus:()=>lr.toggle(),tour:()=>H("#tour").click(),step:I8,map:hg,board:()=>rs,tile:(n,t)=>{if(je)Vi.step(n,t);else if(ae===2&&!Ie&&!Ce.active()&&xe===null){let e=ut.tokens.length;n?$h(fn<0?n>0?0:e-1:(fn+n+e)%e):t&&$h(fn<0?e-1:-1)}else if(ae===1&&!Ie&&!Ce.active()&&xe===null){let e=Math.max(0,Math.min(ut.tokens.length-1,nu()+n));ia(e,(dr-t+16)%16),bn==="zoom"&&n&&(os(!1),iu(!1))}},jump:L8});H("#phase").textContent="\u25CF  Ready for input";window.onresize=()=>{if(bt.resize(),H("#tip").hidden=!0,rs)rs.view();else if(Ce.active())Ce.refocus();else{if(Rn.active()||Rs)return;if(Ie)gg(Ie);else if(ut.encoder&&Xe)bi(Xe,!1,zn,!0,!1);else if(ln>=0){let n=Ds;Ge(4,!1,qt(-8+ln*7,5.43,0)),sa(n)}else[3,5,6,7,10].includes(ae)?Ge(ae,!1,qt(-9.6+zn*7,0,0)):je?Ge(8,!1,null,null,"logits"):bn?Ge(1,!1,null,null,bn):fn>=0?Ge(2,!1,null,null,fn):Ge(ae)}};var Yh=!1,Kh=!1,X3=0,to=null,Zh=0;function pg(){to=null,Zh=0,H("#fps").textContent=""}document.addEventListener("visibilitychange",pg);var F8=H("#progress div"),jh=H("#scrub"),q3=H("#labels"),no=null,na=null,F0=!1;function Nf(n){n=Math.max(n,na);let t=n-na;return xe!==null&&xn===null&&(xe+=Math.min(t,Math.max(0,n-xe))),$e&&!On&&($e.started+=Math.min(t,Math.max(0,n-$e.started))),Ce.delay(t),bt.delayView(t),na=n,n}var mg=H("#world");mg.addEventListener("webglcontextlost",n=>{n.preventDefault(),no===null&&(no=na??performance.now(),na=no,bt.release(),H("#boot").firstChild.textContent="Restoring the 3D view\u2026 ",H("#boot").hidden=!1,pg())});mg.addEventListener("webglcontextrestored",()=>{no!==null&&(Nf(performance.now()),bt.recover(),F0=!0,no=null,Yh=Kh=!1)});var k8=wm(bt.camera,n=>{n==="decoder"?Gi(4):bi(n)}),Y3=-1;function Of(n){if(no!==null){requestAnimationFrame(Of);return}F0&&(n=Nf(n)),D8(n)&&(os(),_i());let t=Ce.tick(n),e=t?(t.x+14)/28:null,i=t?.step.source;On?($e.elapsed=Df(n),ea?$e.elapsed>=Vr&&au(ut):Hi()):$e&&($e.elapsed=Math.max(0,n-$e.started)),xe!==null&&tu();let s=xe===null?0:Pn.prefill,r=Df(n);if(Rn.active()?Rn.update(r,hr,s,ut.encoder?.tokens.length):document.body.classList.contains("riding")&&_i(),xe!==null&&!On){if(t=Pn.trace(r),t.follow=Rn.active(),$3(Pn,t.step),i=t.step.source,e=(t.x+14)/28,(Bi?.step!==t.step||H("#phase").textContent!==t.step.label)&&(H("#phase").textContent=t.step.label,H("#readout").toggleAttribute("data-writing",t.step.section==="KV cache"),H("#readout").textContent=t.step.readout),t.step.section==="KV cache"){let h=mm(t,ut);H("#readout").textContent!==h&&(H("#readout").textContent=h)}Bi=t,Kn&&Kn(t,Pn.steps,ut),t.done&&(t=null,tg(n,ea),Rn.active()&&(_i(),Gi(ea?0:8)),ea?(On=!0,e=null,xe=n,Bi=null,H("#scrub").hidden=!0,H("#readout").disabled=!0,H("#readout").title="",H("#readout").textContent="Returning \u201C"+$e.token+"\u201D to the input"):Hi())}let o=On?1-$e.elapsed/Vr:xe!==null?Math.max(0,r/(hr+s)):e,a=Math.min(1,Math.max(0,o??0));if(a!==Y3&&(Y3=a,F8.style.transform="scaleX("+a+")",xe!==null)){let h=Math.min(999,Math.round(a*1e3));(xn!==null||jh.matches(":hover,:focus")||Math.abs(h-jh.valueAsNumber)>=10)&&(jh.value=h)}lr.status(xe!==null||Ce.active(),Ce.active()?Ce.paused():xn!==null,Rn.active()),bt.compose(!H("aside").hidden&&!Ie&&!Ce.reading(),n,!1,xe!==null&&!lr.active()&&!Rn.active()&&!Rs&&!rs&&!Ie),bt.frame(n,e,i?-11:0,t,$e);let l=!lr.active()&&!Ie&&(!$e||$e.elapsed>3700)&&!Ce.active()&&xe===null&&H("aside").hidden&&ae===0&&!Xe;k8(l&&!!ut.encoder&&!Rs&&!rs);let c=l&&!ut.encoder;if(q3.hidden===c&&(q3.hidden=!c),c&&V8(),!Ie&&xe===null&&H("aside").hidden&&!Ce.active()&&n-X3>125){X3=n;let{x:h,y:f,z:d}=bt.camera.position,u=Mi.find(({point:[g,x,m]})=>(h-g)**2+(f-x)**2+(d-m)**2<.055);u&&(location.hash="node/"+u.id)}if(!Yh&&Kh?(H("#boot").hidden=!0,F0||(H("#fps").title="First frame \xB7 "+Math.round(performance.now())+" ms after navigation"),F0&&(n=Nf(performance.now())),F0=!1,Yh=!0):Kh||(Kh=!0),na=n,Yh&&!document.hidden){let h=performance.now();if(to===null)to=h;else if(h>to&&(Zh++,h-to>=1200)){let f=Zh*1e3/(h-to);H("#fps").textContent=(f<1?"<1":Math.round(f))+" FPS",to=h,Zh=0}}requestAnimationFrame(Of)}var{open:U8,search:cu}=qm(Mi,Yn,{close:nn,panel:Bn,highlight:bt.highlight});function gg(n,t=!1){let e=Ym(n,innerWidth,innerHeight);bt.dock(n,t),bt.fly(qt(...e.target),qt(...e.offset),t),bt.highlight(n)}var N8={"encoder-decoder":["architecture","Encoder\u2013decoder"],"decoder-only":["architecture","Decoder"],"cross-attention":["architecture","Encoder\u2013decoder"],"scaled-dot-product-mha":["attention","MHA"],gqa:["attention","GQA"],mqa:["attention","MQA"],mla:["attention","MLA"],"sliding-window":["mask","Window 4"],rope:["position","RoPE"],nope:["position","None"],sinusoidal:["position","Sinusoidal"],"sinusoidal-position":["position","Sinusoidal"],rmsnorm:["norm","RMSNorm"],layernorm:["norm","LayerNorm"],swiglu:["mlp","SwiGLU"],fp8:["precision","FP8"],"grad-clipping":["training","Clip 1.0"],"label-smoothing":["training","Smooth 0.1"],"switch-moe":["mlp","MoE"],pagedattention:["layout","Paged"]};function xg(n,t=!1){bt.compose(!1,performance.now(),t),Ie=n,Ge(n.stage,t),gg(n,t);let{raw:e}=n;U8(n);let i=document.createElement("button");i.type="button",i.className="shareNode",i.textContent="Share view",i.onclick=yg.open,H("#nodeActions").append(i);let s=N8[e.slug||e.id];if(s){let[r,o]=s,a=document.createElement("button");a.className="primary try",a.textContent="Try "+o,a.onclick=()=>{if(r==="training"){Gi(9),su({method:o});return}ze[r]=o,yn(),r==="architecture"&&e.id==="cross-attention"?bi("cross"):(history.pushState(null,"",Qd(n)),z0()),H("#phase").textContent=o+" active"},H("#nodeActions").append(a)}}function Gi(n){nn(),Ge(n);let t="#flight/"+(!n&&ut.encoder?"dual":n);location.hash!==t&&history.pushState(null,"",t)}function io(n,t,e){let s=Oi(ut,Xe==="cross",zn,n,t,e);In=s,bt.selectSource(s.q,s.h,s.k),H("#sourceLane")&&(H("#sourceLane").selectedIndex=s.q,H("#sourceHead").selectedIndex=s.h,H("#sourceLayer").selectedIndex=zn,H("#sourceKey").selectedIndex=s.k)}function O8(n){n.replaceChildren();let t=Xe==="cross";function e(l,c,h){let f=document.createElement("select");return f.id=l,f.setAttribute("aria-label",c),h.forEach(d=>f.add(new Option(d))),n.append(f),f}let i=e("sourceLayer","Attention block",["Block 1","Block 2","Block 3"]),s=e("sourceHead","Attention head",["H1","H2","H3","H4"]),r=l=>(c,h)=>l+(h+1)+" \xB7 "+c,o=e("sourceLane",t?"Target query":"Source query",(t?ut:ut.encoder).tokens.map(r("Q"))),a=e("sourceKey","Source key",ut.encoder.tokens.map(r("K")));i.onchange=()=>bi(Xe,!1,i.selectedIndex),s.onchange=o.onchange=()=>io(o.selectedIndex,s.selectedIndex,-1),a.onchange=()=>io(o.selectedIndex,s.selectedIndex,a.selectedIndex),io(In?.q??-1,In?.h??0,In?.k??-1)}function bi(n,t=!1,e=1,i=!1,s=!0){i||nn(),Xe!==n&&(In=null);let r=n==="encoder",o=innerWidth/innerHeight<.76,a=Math.max(1,1.219*innerHeight/innerWidth,Math.min(1.36,720/innerHeight));Ge(r?0:4,t,qt(-7.94+7*e,o?11.97:innerHeight<410?9.48:10.05,r?-11:-5.77),(o?qt(-11.7,1.68,1.48):qt(-12.99,2.5,3.28)).multiplyScalar(a),n),document.body.classList.add("detail-view"),H("#crumb").textContent=r?"Encoder":"Cross-attention",s&&history.replaceState(null,"","#flight/"+n+"/"+(e+1))}var yg=bm(()=>{let n=bt.camera.position.clone().sub(bt.controls.target);return{title:Ie?.raw.name??H("#crumb").textContent,cfg:{...ze},scope:Cs,scale:H("#heightScale").value,record:Ie?.id,stage:ae,entrance:bn,projected:je,...je?Vi.link():{},layer:zn,bridge:Xe,head:In?.h??Ds,query:ae===2?fn:In?.q??ur,key:In?.k,component:dr,text:Is.value,angle:[...bt.controls.target.toArray(),...n.toArray()]}});function z0(n=!1){let t=location.hash,e=_m(t),[i,s,r]=t.slice(1).split("?")[0].split("/");if(H("#snapshot").open&&yg.close(),ou(!1),Kn&&nn(),Ce.end(),Ie=null,bt.highlight(null),H("aside").hidden=!0,e?(xe!==null&&Hi(),Xe=In=null,Ls(),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input",H("#temperature").value=e.cfg.temperature,H("#heightScale").value=e.scale,Object.assign(ze,e.cfg),Cs=e.scope,e.text!==null&&(Is.value=e.text,Bf.settle()),ut&&ut.heightScale!==e.scale&&(ut=null),yn(void 0,!0)):ut||yn(),z8(i,s,r,!!e||n,!!e),!!e&&(Ie||(Xe?io(e.query,Math.max(0,e.head),e.key):je?Vi.remember(e):ae===4?sa(e.head):ae===2&&fn>=0&&e.query>=0&&e.query!==fn?(fn=Math.min(e.query,ut.tokens.length-1),og(!0),ru()):ae===1&&(ia(e.query,e.component),bn==="zoom"&&iu(!0))),e.angle)){let[o,a,l,c,h,f]=e.angle;bt.fly(qt(o,a,l),qt(c,h,f),!0),os()}}function z8(n,t,e,i,s){if(n==="flight"&&t==="1"&&["tokens","zoom"].includes(e))return Ge(1,i,null,null,e);if(n==="flight"&&t==="2"&&e==="dial")return Ge(2,i,null,null,ut.tokens.length-1);if(n==="flight"&&t==="8"&&e==="logits")return Ge(8,i,null,null,"logits");if(n==="flight"&&["encoder","cross","dual"].includes(t)){ut.encoder||(ze.architecture="Encoder\u2013decoder",yn()),t==="dual"?Ge(0,i):bi(t,i,[1,2,3].includes(+e)?+e-1:1,!1,!s);return}let r=n==="node"&&Mi.find(o=>o.id===t);if(r)xg(r,i);else if(n==="flight"&&[3,4,5,6,7,10].includes(+t)&&[1,2,3].includes(+e)){let o={3:-9.6,4:-8,5:-8,6:-7.6,7:-4.7,10:-3.5}[+t]+7*(e-1);Ge(+t,i,qt(o,+t==5?-2:.5,+t==5?3.6:0))}else Ge(n==="flight"&&Yn[+t]?+t:0,i)}window.onhashchange=()=>z0();H("#search").hidden=!1;H("#search").onclick=()=>cu();H("#browse").onclick=()=>cu(ae);var ar,U0,cr,Jh=!1,N0=new Set,fr=H("#world"),K3=xm(H("#tip"),bt.camera);fr.addEventListener("pointerdown",n=>{if(U0=null,N0.add(n.pointerId),Jh=N0.size>1,ar=[n.clientX,n.clientY],Jh||n.button!==0){Jh&&os(),Rn.active()&&_i(),cr=null;return}let t=xe!==null&&bt.pick(n.clientX,n.clientY);cr=t?.packet?t:null});fr.addEventListener("wheel",()=>{os(),Rn.active()&&_i()},{passive:!0});fr.addEventListener("pointercancel",n=>{N0.delete(n.pointerId),cr=null});fr.addEventListener("pointerup",n=>{N0.delete(n.pointerId),!(Jh||n.button!==0)&&(!ar||Math.hypot(n.clientX-ar[0],n.clientY-ar[1])>6||(U0={x:n.clientX,y:n.clientY}))});fr.addEventListener("click",()=>{if(!U0)return;let{x:n,y:t}=U0;U0=null;let e=cr&&Pn?.steps.includes(cr.packet.step)?cr:bt.pick(n,t),i=Mi[e?.entry];if(H("#tip").hidden=!0,cr=null,e?.maskSwitch){nn();let s=H("#deck-mask");s.value=ze.mask==="Causal"?"Window 4":"Causal",s.dispatchEvent(new Event("change"));return}if(e?.receipt){Q3();return}if(e?.packet){J3(e.token,e.packet);return}if(e&&!i){nn(),e.section==="Training"&&su({target:e.key}),["Encoder","Cross-attention"].includes(e.section)&&!Xe&&bi(e.section==="Encoder"?"encoder":"cross",!1,e.l),so(ut,Bn,e.l,Math.min(ut.tokens.length-1,e.token),e.head,e.caption==="KV cache"?"KV cache":e.section,e.section==="Output"?e.key?.rank!=null?e.key:e.rank:e.key);return}i&&(location.hash==="#node/"+i.id?xg(i):location.hash="node/"+i.id)});fr.addEventListener("pointermove",n=>{N0.has(n.pointerId)&&ar&&Math.hypot(n.clientX-ar[0],n.clientY-ar[1])>6&&(os(),ar=null,cr=null,Rn.active()&&_i());let t=!n.buttons&&bt.pick(n.clientX,n.clientY),e=Mi[t?.entry];if(bt.highlight(e||Ie),H("aside").hidden&&(je&&(t?.rank??-1)<0?Vi.highlight():bt.outline(t?.rank,t?.key?.channel)),fr.style.cursor=t?"pointer":"",t){let i=t.receipt||t.maskSwitch?t.caption:t.section==="Output"?t.caption+" \xB7 logit "+ut.ranking[t.rank].logit.toFixed(3):t.packet?t.caption+" \xB7 Freeze":e?e.raw.name:t.section==="Residual"&&t.caption?t.caption+" \xB7 B"+(t.l+1):(t.caption||t.section)+" \xB7 Inspect "+(t.section==="Input"||t.section==="Position"?"token "+(t.token+1):"block "+(t.l+1));K3(n,i,t.section==="Output"&&ae===8,t.box,t.dial)}else K3(n,null)});fr.onpointerleave=()=>{H("aside").hidden&&(je?Vi.highlight():bt.outline()),H("#tip").hidden=!0,bt.highlight(Ie)};window.addEventListener("keydown",n=>{if(!(H("#snapshot").open||lr.key(n))){if(n.key.toLowerCase()==="z"&&(je||[1,2].includes(ae)&&!Ie&&xe===null)&&!Ce.active()&&H("aside").hidden&&!n.target.matches("input,select,textarea")&&!n.ctrlKey&&!n.metaKey&&!n.altKey){n.repeat||(je?H("#focusTerm").click():ae===2?$h(fn<0?ut.tokens.length-1:-1):cg(bn==="zoom"?"tokens":"zoom"));return}if(n.key==="Escape"){if(Ce.reading()){Ce.back();return}if(Kn){nn();return}Rn.active()&&(_i(),Ge(0)),nn();return}n.target.matches("input,select,textarea")||(n.key.toLowerCase()==="r"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.repeat&&Vf(),n.key===" "&&Ce.active()&&!n.target.matches("button,a")&&(n.preventDefault(),Ce.pause()),n.key===" "&&xe!==null&&!n.target.matches("button,a")&&(n.preventDefault(),Ps()),n.key==="/"&&(n.preventDefault(),cu()))}});H("#inspect").onclick=()=>{if(Ce.active())return Ce.inspect();if(nn(),Xe&&In){let{cross:n,q:t,k:e,h:i}=In;so(ut,Bn,zn,n?t:ut.tokens.length-1,i,n?"Cross-attention":"Encoder",{query:t,key:e});return}so(ut,Bn,[3,5,6,7,10].includes(ae)?zn:ln>=0?ln:Math.max(0,Math.min(2,Math.floor((bt.controls.target.x+10)/7))),ae===1?nu():fn>=0?fn:ut.tokens.length-1,Math.max(0,Ds),ae===1?"Input":ae===5?"KV cache":ae?Yn[ae][0]:"Attention",ae===1?dr:je?Vi.selected():-1)};var B8=[[1,"Tokens",-13.21,2.5,-1.5],[4,"Attention",-8,6,-3.4],[7,"Feed-forward",2.25,5.3,-2.3],[8,"Logits",13,5.9,-2.6]].map(([n,t,e,i,s])=>{let r=document.createElement("button");return r.textContent=t,r.style.setProperty("--tone",Yn[n][2]),r.onclick=()=>Gi(n),H("#labels").append(r),{b:r,anchor:qt(e,i,s)}}),Wf=Mi.filter(n=>n.point[1]>1).map(n=>qt(...n.point));for(let n=-10.75;n<12;n+=.6)Wf.push(qt(n,3.24,-3.6));for(let n=12;n<=16;n+=.5)Wf.push(qt(n,4.98,-2.46));var Z3="";function V8(){if(innerWidth<940||innerHeight<660||ae||Ce.active())return;let n=bt.camera.position,t=n.toArray().concat(bt.controls.target.toArray(),innerWidth,innerHeight).join("/");if(Z3===t)return;Z3=t;let e=0,i=["#map","#hud","#camera","#mini"].map(r=>H(r).getBoundingClientRect()),s=Wf.map(r=>r.clone().project(bt.camera));for(let{b:r,anchor:o}of B8){let a=o.clone().project(bt.camera),l=(1+a.x)*innerWidth*.5,c=(1-a.y)*innerHeight*.5;for(let f of s){let d=Math.abs(l-(1+f.x)*innerWidth*.5),u=Math.max(0,d-72);c=Math.min(c,(1-f.y)*innerHeight*.5+4+.043*u*u)}let h=l;for(let f of i)f.right>h-76&&f.left<h+76&&f.top<c-22&&f.bottom>c-63&&f.right+76-h<64&&(h=f.right+76);r.style.setProperty("--shift",l-h+"px"),r.hidden=i.some(f=>f.right>h-76&&f.left<h+76&&f.top<c-22&&f.bottom>c-63)||h<e+128||h<188||h>innerWidth-115||c<146||c>innerHeight*.62||n.y<6||n.z<16||n.x>1||bt.controls.target.length()>6,r.hidden||(r.style.transform="translate3d("+Math.round(h-58)+"px,"+Math.round(c-57)+"px,0)",e=h)}}z0(!0);H("#boot").firstChild.textContent="Rendering "+Mi.length+" stations\u2026 ";requestAnimationFrame(Of);function lu(n){xe=xn-n/eu,tu(),Bi=Pn.trace(n),$3(Pn,Bi.step);let{prefill:t}=Pn;jh.value=Math.min(999,Math.round(1e3*n/(hr+t)))}function Ps(){let n=performance.now();xn===null?(xn=n,On?xe=xn-$e.elapsed/eu:lu(Bi?.elapsed??0),H("#hold").textContent="\u25B6"):((Kn||!H("aside").hidden&&(H("#sampleDetail")||H("#compare")))&&nn(),xe+=n-xn,xn=null,H("#hold").textContent="\u2161")}H("#hold").onclick=Ps;H("#scrub").oninput=n=>{if(xe===null||On)return;let t=n.target.valueAsNumber;xn===null&&Ps(),tu();let{prefill:e}=Pn;lu((hr+e)*t/1e3)};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
