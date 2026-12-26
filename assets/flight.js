var s4=["M2 7 12 2 22 7 12 12ZM2 12 12 17 22 12M2 17 12 22 22 17","M3 5h5v14H3zM11 5h4v14h-4zM18 5h3v14h-3zM5.5 9v4","M2 12C5 12 5 4 8 4S12 20 16 20S19 12 22 12M5 12h1m2 0h1m6 0h1m2 0h1","M3 8h18M3 16h18M6 4v16M12 6v12M18 3v18","M3 19C3 0 12 0 12 19C12 2 21 2 21 19M3 19C4 6 20 6 21 19M2 20h2m7 0h2m7 0h2","M4 6a8 3.4 0 1 0 16 0a8 3.4 0 1 0-16 0v12c0 4.4 16 4.4 16 0V6M4 12c0 4.4 16 4.4 16 0","M2 15h4c4 0 3-9 7-9h7m-4-4 4 4-4 4M6 15h6m5-4v8m-4-4h8","M3 10 9 5M3 14l6 5m6 0 6-5M15 5l6 5M3 10v4M21 10v4M10 3v18m4-18v18","M3 20h18M5 16V9m5 7V4m5 12v-6m5 6v-3","M3 4v16h18M6 6l5 7 4-3 5 6","M2 20h6v-6h6V8h6V3M3 11V5h6"];function yp(n,t,e,i,s){let r=matchMedia("(max-width: 900px), (max-height: 680px)");n.setAttribute("aria-label","Districts");let o=document.createElement("div");o.id="districtCue",o.setAttribute("role","status"),o.hidden=!0,t.append(o);let a=e.map((f,_)=>i.filter(y=>y.stage===_).length),l=e.map(([f,,_],y)=>{let v=document.createElement("button");return v.style.setProperty("--c",_),v.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+s4[y]+'"/></svg><span>'+f+"</span>",v.title=f,v.setAttribute("aria-label",f),v.onclick=()=>s(y),n.append(v),v}),c=-1,h=null,u=!1;function d(f){if(f===c||(l[c]?.classList.remove("proposed"),c=f,o.hidden=f<0,f<0))return;let[_,,y]=e[f];l[f].classList.add("proposed"),o.style.setProperty("--c",y);let v=document.createElement("small");v.textContent=a[f],v.setAttribute("aria-label",a[f]+" entries"),o.replaceChildren(_,v)}function p(f){return l.indexOf(f.target.closest("button"))}function m(){h&&(u=!0),h=null,d(-1)}function x(f){m(),l.forEach((_,y)=>{_.classList.toggle("active",y===f),y===f?_.setAttribute("aria-current","location"):_.removeAttribute("aria-current")})}function g(f){if(!h||f.pointerId!==h.id)return;let{centres:_,across:y,rect:v}=h,M=f.clientX,S=f.clientY;if(M<v.left-14||M>v.right+14||S<v.top-14||S>v.bottom+14)return d(-1);let E=y?M:S,T=0;for(let b=1;b<_.length;b++)Math.abs(_[b]-E)<Math.abs(_[T]-E)&&(T=b);d(T)}n.addEventListener("pointerdown",f=>{if(u=!1,!r.matches||!f.isPrimary||f.button!==0)return;let _=p(f);if(_<0)return;let y=n.getBoundingClientRect(),v=y.width>y.height,M=l.map(S=>{let{x:E,y:T,width:b,height:w}=S.getBoundingClientRect();return v?E+.5*b:T+.5*w});h={id:f.pointerId,rect:y,across:v,centres:M},l[_].setPointerCapture(f.pointerId),d(_)}),n.addEventListener("pointermove",g),n.addEventListener("pointerup",f=>{if(!h||f.pointerId!==h.id)return;g(f);let _=c;h=null,d(-1),u=!0,_>=0&&s(_)}),n.addEventListener("click",f=>{u&&f.detail>0&&(f.preventDefault(),f.stopImmediatePropagation()),u=!1},!0);for(let f of["pointercancel","lostpointercapture"])n.addEventListener(f,_=>{_.pointerId===h?.id&&m()});n.addEventListener("pointerover",f=>{r.matches&&!h&&f.pointerType==="mouse"&&d(p(f))}),n.addEventListener("pointerleave",()=>{h||d(-1)}),n.addEventListener("focusin",f=>{r.matches&&!h&&f.target.matches(":focus-visible")&&d(p(f))}),n.addEventListener("focusout",()=>{h||d(-1)}),window.addEventListener("pointerdown",f=>{h&&f.pointerId!==h.id&&m()},!0),window.addEventListener("keydown",f=>{f.key==="Escape"&&m()});for(let f of["resize","blur"])window.addEventListener(f,m);return{select:x}}var er={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},nr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jp=0,md=1,Jp=2;var gd=1,$p=2,$i=3,bs=0,Bn=1,Yn=2,Ts=0,Ir=1,ni=2,xd=3,yd=4,Qp=5,Zs=100,t1=101,e1=102,n1=103,i1=104,s1=200,r1=201,o1=202,a1=203,Lc=204,Dc=205,c1=206,l1=207,h1=208,u1=209,d1=210,f1=211,p1=212,m1=213,g1=214,ul=0,dl=1,fl=2,Lr=3,pl=4,ml=5,gl=6,xl=7,yl=0,x1=1,y1=2,Es=0,v1=1,_1=2,b1=3,M1=4,S1=5,w1=6,T1=7;var vd=300,Hr=301,Gr=302,vl=303,_l=304,e0=306,kc=1e3,Ks=1001,Fc=1002,qn=1003,E1=1004;var n0=1005;var ti=1006,bl=1007;var Qi=1008;var Ui=1009,_d=1010,bd=1011,Xo=1012,Ml=1013,ts=1014,Ni=1015,qo=1016,Sl=1017,wl=1018,Yo=1020,Md=35902,Sd=35899,wd=1021,Td=1022,gi=1023,Fo=1026,Ko=1027,Zo=1028,Tl=1029,Ed=1030,El=1031;var Al=1033,i0=33776,s0=33777,r0=33778,o0=33779,Cl=35840,Rl=35841,Pl=35842,Il=35843,Ll=36196,Dl=37492,kl=37496,Fl=37808,Ul=37809,Nl=37810,Ol=37811,zl=37812,Bl=37813,Vl=37814,Hl=37815,Gl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Kl=37821,Zl=36492,jl=36494,Jl=36495,$l=36283,Ql=36284,th=36285,eh=36286;var Ra=2300,Uc=2301,Ic=2302,od=2400,ad=2401,cd=2402;var A1=3200,C1=3201;var nh=0,R1=1,As="",Nn="srgb",Dr="srgb-linear",Pa="linear",ze="srgb";var Pr=7680;var ld=519,P1=512,I1=513,L1=514,Ad=515,D1=516,k1=517,F1=518,U1=519,Nc=35044,es=35048,Cd=35040;var Rd="300 es",Li=2e3,Ia=2001;var ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vp=1234567,Do=Math.PI/180,Uo=180/Math.PI;function vs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function Pd(n,t){return(n%t+t)%t}function r4(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function o4(n,t,e){return n!==t?(e-n)/(t-n):0}function Ea(n,t,e){return(1-e)*n+e*t}function a4(n,t,e,i){return Ea(n,t,1-Math.exp(-e*i))}function c4(n,t=1){return t-Math.abs(Pd(n,t*2)-t)}function l4(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function h4(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function u4(n,t){return n+Math.floor(Math.random()*(t-n+1))}function d4(n,t){return n+Math.random()*(t-n)}function f4(n){return n*(.5-Math.random())}function p4(n){n!==void 0&&(vp=n);let t=vp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function m4(n){return n*Do}function g4(n){return n*Uo}function x4(n){return(n&n-1)===0&&n!==0}function y4(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function v4(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _4(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),p=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ii(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Oe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _e={DEG2RAD:Do,RAD2DEG:Uo,generateUUID:vs,clamp:ve,euclideanModulo:Pd,mapLinear:r4,inverseLerp:o4,lerp:Ea,damp:a4,pingpong:c4,smoothstep:l4,smootherstep:h4,randInt:u4,randFloat:d4,randFloatSpread:f4,seededRandom:p4,degToRad:m4,radToDeg:g4,isPowerOfTwo:x4,ceilPowerOfTwo:y4,floorPowerOfTwo:v4,setQuaternionFromProperEuler:_4,normalize:Oe,denormalize:Ii},Ut=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==d||c!==p||h!==m){let g=1-a,f=l*d+c*p+h*m+u*x,_=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let M=Math.sqrt(y),S=Math.atan2(M,f*_);g=Math.sin(g*S)/M,a=Math.sin(a*S)/M}let v=a*_;if(l=l*g+d*v,c=c*g+p*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-a*p,t[e+2]=c*m+h*p+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_p.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_p.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Du.copy(this).projectOnVector(t),this.sub(Du)}reflect(t){return this.sub(Du.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Du=new F,_p=new Cn,le=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],x=s[0],g=s[3],f=s[6],_=s[1],y=s[4],v=s[7],M=s[2],S=s[5],E=s[8];return r[0]=o*x+a*_+l*M,r[3]=o*g+a*y+l*S,r[6]=o*f+a*v+l*E,r[1]=c*x+h*_+u*M,r[4]=c*g+h*y+u*S,r[7]=c*f+h*v+u*E,r[2]=d*x+p*_+m*M,r[5]=d*g+p*y+m*S,r[8]=d*f+p*v+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,m=e*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ku.makeScale(t,e)),this}rotate(t){return this.premultiply(ku.makeRotation(-t)),this}translate(t,e){return this.premultiply(ku.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ku=new le;function Id(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function La(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function N1(){let n=La("canvas");return n.style.display="block",n}var bp={};function No(n){n in bp||(bp[n]=!0,console.warn(n))}function O1(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Mp=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sp=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b4(){let n={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(s.r=ko(s.r),s.g=ko(s.g),s.b=ko(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===As?Pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return No("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return No("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Dr]:{primaries:t,whitePoint:i,transfer:Pa,toXYZ:Mp,fromXYZ:Sp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:i,transfer:ze,toXYZ:Mp,fromXYZ:Sp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var Ie=b4();function _s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _o,Oc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_o===void 0&&(_o=La("canvas")),_o.width=t.width,_o.height=t.height;let s=_o.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=_o}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=La("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_s(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_s(e[i]/255)*255):e[i]=_s(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},M4=0,Oo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:M4++}),this.uuid=vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fu(s[o].image)):r.push(Fu(s[o]))}else r=Fu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Fu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var S4=0,Uu=new F,zn=class n extends ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ks,s=Ks,r=ti,o=Qi,a=gi,l=Ui,c=n.DEFAULT_ANISOTROPY,h=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S4++}),this.uuid=vs(),this.name="",this.source=new Oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uu).x}get height(){return this.source.getSize(Uu).y}get depth(){return this.source.getSize(Uu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kc:t.x=t.x-Math.floor(t.x);break;case Ks:t.x=t.x<0?0:1;break;case Fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kc:t.y=t.y-Math.floor(t.y);break;case Ks:t.y=t.y<0?0:1;break;case Fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=vd;zn.DEFAULT_ANISOTROPY=1;var We=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],x=l[2],g=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(p+1)/2,M=(f+1)/2,S=(h+d)/4,E=(u+x)/4,T=(m+g)/4;return y>v&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=E/i):v>M?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=T/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=E/r,s=T/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zc=class extends ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new zn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Oo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends zc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Da=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bc=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Me=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sc.copy(i.boundingBox)),sc.applyMatrix4(t.matrixWorld),this.union(sc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(va),rc.subVectors(this.max,va),bo.subVectors(t.a,va),Mo.subVectors(t.b,va),So.subVectors(t.c,va),Hs.subVectors(Mo,bo),Gs.subVectors(So,Mo),Er.subVectors(bo,So);let e=[0,-Hs.z,Hs.y,0,-Gs.z,Gs.y,0,-Er.z,Er.y,Hs.z,0,-Hs.x,Gs.z,0,-Gs.x,Er.z,0,-Er.x,-Hs.y,Hs.x,0,-Gs.y,Gs.x,0,-Er.y,Er.x,0];return!Nu(e,bo,Mo,So,rc)||(e=[1,0,0,0,1,0,0,0,1],!Nu(e,bo,Mo,So,rc))?!1:(oc.crossVectors(Hs,Gs),e=[oc.x,oc.y,oc.z],Nu(e,bo,Mo,So,rc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fs=[new F,new F,new F,new F,new F,new F,new F,new F],Ci=new F,sc=new Me,bo=new F,Mo=new F,So=new F,Hs=new F,Gs=new F,Er=new F,va=new F,rc=new F,oc=new F,Ar=new F;function Nu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ar.fromArray(n,r);let a=s.x*Math.abs(Ar.x)+s.y*Math.abs(Ar.y)+s.z*Math.abs(Ar.z),l=t.dot(Ar),c=e.dot(Ar),h=i.dot(Ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var w4=new Me,_a=new F,Ou=new F,ui=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):w4.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_a.subVectors(t,this.center);let e=_a.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(_a,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ou.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_a.copy(t.center).add(Ou)),this.expandByPoint(_a.copy(t.center).sub(Ou))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ps=new F,zu=new F,ac=new F,Ws=new F,Bu=new F,cc=new F,Vu=new F,Ms=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zu.copy(t).add(e).multiplyScalar(.5),ac.copy(e).sub(t).normalize(),Ws.copy(this.origin).sub(zu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ac),a=Ws.dot(this.direction),l=-Ws.dot(ac),c=Ws.lengthSq(),h=Math.abs(1-o*o),u,d,p,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zu).addScaledVector(ac,d),p}intersectSphere(t,e){ps.subVectors(t.center,this.origin);let i=ps.dot(this.direction),s=ps.dot(ps)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,i,s,r){Bu.subVectors(e,t),cc.subVectors(i,t),Vu.crossVectors(Bu,cc);let o=this.direction.dot(Vu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ws.subVectors(this.origin,t);let l=a*this.direction.dot(cc.crossVectors(Ws,cc));if(l<0)return null;let c=a*this.direction.dot(Bu.cross(Ws));if(c<0||l+c>o)return null;let h=-a*Ws.dot(Vu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,p,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,p,m,x,g)}set(t,e,i,s,r,o,a,l,c,h,u,d,p,m,x,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/wo.setFromMatrixColumn(t,0).length(),r=1/wo.setFromMatrixColumn(t,1).length(),o=1/wo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,m=c*h,x=c*u;e[0]=d+x*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,m=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,p=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(T4,t,E4)}lookAt(t,e,i){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Xs.crossVectors(i,$n),Xs.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Xs.crossVectors(i,$n)),Xs.normalize(),lc.crossVectors($n,Xs),s[0]=Xs.x,s[4]=lc.x,s[8]=$n.x,s[1]=Xs.y,s[5]=lc.y,s[9]=$n.y,s[2]=Xs.z,s[6]=lc.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],x=i[6],g=i[10],f=i[14],_=i[3],y=i[7],v=i[11],M=i[15],S=s[0],E=s[4],T=s[8],b=s[12],w=s[1],A=s[5],C=s[9],R=s[13],P=s[2],I=s[6],L=s[10],U=s[14],k=s[3],B=s[7],V=s[11],q=s[15];return r[0]=o*S+a*w+l*P+c*k,r[4]=o*E+a*A+l*I+c*B,r[8]=o*T+a*C+l*L+c*V,r[12]=o*b+a*R+l*U+c*q,r[1]=h*S+u*w+d*P+p*k,r[5]=h*E+u*A+d*I+p*B,r[9]=h*T+u*C+d*L+p*V,r[13]=h*b+u*R+d*U+p*q,r[2]=m*S+x*w+g*P+f*k,r[6]=m*E+x*A+g*I+f*B,r[10]=m*T+x*C+g*L+f*V,r[14]=m*b+x*R+g*U+f*q,r[3]=_*S+y*w+v*P+M*k,r[7]=_*E+y*A+v*I+M*B,r[11]=_*T+y*C+v*L+M*V,r[15]=_*b+y*R+v*U+M*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],x=t[7],g=t[11],f=t[15];return m*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*p-i*l*p)+x*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+g*(+e*c*u-e*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+f*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],x=t[13],g=t[14],f=t[15],_=u*g*c-x*d*c+x*l*p-a*g*p-u*l*f+a*d*f,y=m*d*c-h*g*c-m*l*p+o*g*p+h*l*f-o*d*f,v=h*x*c-m*u*c+m*a*p-o*x*p-h*a*f+o*u*f,M=m*u*l-h*x*l-m*a*d+o*x*d+h*a*g-o*u*g,S=e*_+i*y+s*v+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=_*E,t[1]=(x*d*r-u*g*r-x*s*p+i*g*p+u*s*f-i*d*f)*E,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*f+i*l*f)*E,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*p-i*l*p)*E,t[4]=y*E,t[5]=(h*g*r-m*d*r+m*s*p-e*g*p-h*s*f+e*d*f)*E,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*f-e*l*f)*E,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*p+e*l*p)*E,t[8]=v*E,t[9]=(m*u*r-h*x*r-m*i*p+e*x*p+h*i*f-e*u*f)*E,t[10]=(o*x*r-m*a*r+m*i*c-e*x*c-o*i*f+e*a*f)*E,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*p-e*a*p)*E,t[12]=M*E,t[13]=(h*x*s-m*u*s+m*i*d-e*x*d-h*i*g+e*u*g)*E,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*g-e*a*g)*E,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,m=r*u,x=o*h,g=o*u,f=a*u,_=l*c,y=l*h,v=l*u,M=i.x,S=i.y,E=i.z;return s[0]=(1-(x+f))*M,s[1]=(p+v)*M,s[2]=(m-y)*M,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(d+f))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(m+y)*E,s[9]=(g-_)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=wo.set(s[0],s[1],s[2]).length(),o=wo.set(s[4],s[5],s[6]).length(),a=wo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ri.copy(this);let c=1/r,h=1/o,u=1/a;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=u,Ri.elements[9]*=u,Ri.elements[10]*=u,e.setFromRotationMatrix(Ri),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Li,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Li)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ia)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Li,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Li)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ia)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},wo=new F,Ri=new de,T4=new F(0,0,0),E4=new F(1,1,1),Xs=new F,lc=new F,$n=new F,wp=new de,Tp=new Cn,di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tp.setFromEuler(this),this.setFromQuaternion(Tp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},A4=0,Ep=new F,To=new Cn,ms=new de,hc=new F,ba=new F,C4=new F,R4=new Cn,Ap=new F(1,0,0),Cp=new F(0,1,0),Rp=new F(0,0,1),Pp={type:"added"},P4={type:"removed"},Eo={type:"childadded",child:null},Hu={type:"childremoved",child:null},un=class n extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A4++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new di,i=new Cn,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new le}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return To.setFromAxisAngle(t,e),this.quaternion.multiply(To),this}rotateOnWorldAxis(t,e){return To.setFromAxisAngle(t,e),this.quaternion.premultiply(To),this}rotateX(t){return this.rotateOnAxis(Ap,t)}rotateY(t){return this.rotateOnAxis(Cp,t)}rotateZ(t){return this.rotateOnAxis(Rp,t)}translateOnAxis(t,e){return Ep.copy(t).applyQuaternion(this.quaternion),this.position.add(Ep.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ap,t)}translateY(t){return this.translateOnAxis(Cp,t)}translateZ(t){return this.translateOnAxis(Rp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hc.copy(t):hc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(ba,hc,this.up):ms.lookAt(hc,ba,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),To.setFromRotationMatrix(ms),this.quaternion.premultiply(To.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pp),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(P4),Hu.child=t,this.dispatchEvent(Hu),Hu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pp),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,t,C4),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,R4,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};un.DEFAULT_UP=new F(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=new F,gs=new F,Gu=new F,xs=new F,Ao=new F,Co=new F,Ip=new F,Wu=new F,Xu=new F,qu=new F,Yu=new We,Ku=new We,Zu=new We,ys=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pi.subVectors(s,e),gs.subVectors(i,e),Gu.subVectors(t,e);let o=Pi.dot(Pi),a=Pi.dot(gs),l=Pi.dot(Gu),c=gs.dot(gs),h=gs.dot(Gu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xs.x),l.addScaledVector(o,xs.y),l.addScaledVector(a,xs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Yu.setScalar(0),Ku.setScalar(0),Zu.setScalar(0),Yu.fromBufferAttribute(t,e),Ku.fromBufferAttribute(t,i),Zu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yu,r.x),o.addScaledVector(Ku,r.y),o.addScaledVector(Zu,r.z),o}static isFrontFacing(t,e,i,s){return Pi.subVectors(i,e),gs.subVectors(t,e),Pi.cross(gs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Pi.cross(gs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ao.subVectors(s,i),Co.subVectors(r,i),Wu.subVectors(t,i);let l=Ao.dot(Wu),c=Co.dot(Wu);if(l<=0&&c<=0)return e.copy(i);Xu.subVectors(t,s);let h=Ao.dot(Xu),u=Co.dot(Xu);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ao,o);qu.subVectors(t,r);let p=Ao.dot(qu),m=Co.dot(qu);if(m>=0&&p<=m)return e.copy(r);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Co,a);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Ip.subVectors(r,s),a=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Ip,a);let f=1/(g+x+d);return o=x*f,a=d*f,e.copy(i).addScaledVector(Ao,o).addScaledVector(Co,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},z1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qs={h:0,s:0,l:0},uc={h:0,s:0,l:0};function ju(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ie.workingColorSpace){if(t=Pd(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ju(o,r,t+1/3),this.g=ju(o,r,t),this.b=ju(o,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let i=z1[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}copyLinearToSRGB(t){return this.r=ko(t.r),this.g=ko(t.g),this.b=ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return Ie.workingToColorSpace(An.copy(this),t),Math.round(ve(An.r*255,0,255))*65536+Math.round(ve(An.g*255,0,255))*256+Math.round(ve(An.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(An.copy(this),e);let i=An.r,s=An.g,r=An.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Nn){Ie.workingToColorSpace(An.copy(this),t);let e=An.r,i=An.g,s=An.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(qs),this.setHSL(qs.h+t,qs.s+e,qs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qs),t.getHSL(uc);let i=Ea(qs.h,uc.h,e),s=Ea(qs.s,uc.s,e),r=Ea(qs.l,uc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new rt;rt.NAMES=z1;var I4=0,ki=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I4++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=Ir,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Dc,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(i.blending=this.blending),this.side!==bs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Lc&&(i.blendSrc=this.blendSrc),this.blendDst!==Dc&&(i.blendDst=this.blendDst),this.blendEquation!==Zs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ld&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ji=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var hn=new F,dc=new Ut,L4=0,Sn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:L4++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nc,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)dc.fromBufferAttribute(this,e),dc.applyMatrix3(t),this.setXY(e,dc.x,dc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ii(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Oe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nc&&(t.usage=this.usage),t}};var ka=class extends Sn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fa=class extends Sn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends Sn{constructor(t,e,i){super(new Float32Array(t),e,i)}},D4=0,hi=new de,Ju=new un,Ro=new F,Qn=new Me,Ma=new Me,xn=new F,ge=class n extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D4++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Id(t)?Fa:ka)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new le().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,i){return hi.makeTranslation(t,e,i),this.applyMatrix4(hi),this}scale(t,e,i){return hi.makeScale(t,e,i),this.applyMatrix4(hi),this}lookAt(t){return Ju.lookAt(t),Ju.updateMatrix(),this.applyMatrix4(Ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ro).negate(),this.translate(Ro.x,Ro.y,Ro.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Me);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ma.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(Qn.min,Ma.min),Qn.expandByPoint(xn),xn.addVectors(Qn.max,Ma.max),Qn.expandByPoint(xn)):(Qn.expandByPoint(Ma.min),Qn.expandByPoint(Ma.max))}Qn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xn.fromBufferAttribute(a,c),l&&(Ro.fromBufferAttribute(t,c),xn.add(Ro)),s=Math.max(s,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Sn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new F,l[T]=new F;let c=new F,h=new F,u=new F,d=new Ut,p=new Ut,m=new Ut,x=new F,g=new F;function f(T,b,w){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,w),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let A=1/(p.x*m.y-m.x*p.y);isFinite(A)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(A),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(A),a[T].add(x),a[b].add(x),a[w].add(x),l[T].add(g),l[b].add(g),l[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,b=_.length;T<b;++T){let w=_[T],A=w.start,C=w.count;for(let R=A,P=A+C;R<P;R+=3)f(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new F,v=new F,M=new F,S=new F;function E(T){M.fromBufferAttribute(s,T),S.copy(M);let b=a[T];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),v.crossVectors(S,b);let A=v.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,A)}for(let T=0,b=_.length;T<b;++T){let w=_[T],A=w.start,C=w.count;for(let R=A,P=A+C;R<P;R+=3)E(t.getX(R+0)),E(t.getX(R+1)),E(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new Sn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lp=new de,Cr=new Ms,fc=new ui,Dp=new F,pc=new F,mc=new F,gc=new F,$u=new F,xc=new F,kp=new F,yc=new F,xe=class extends un{constructor(t=new ge,e=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&($u.fromBufferAttribute(u,t),o?xc.addScaledVector($u,h):xc.addScaledVector($u.sub(e),h))}e.add(xc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fc.copy(i.boundingSphere),fc.applyMatrix4(r),Cr.copy(t.ray).recast(t.near),!(fc.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(fc,Dp)===null||Cr.origin.distanceToSquared(Dp)>(t.far-t.near)**2))&&(Lp.copy(r).invert(),Cr.copy(t.ray).applyMatrix4(Lp),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],f=o[g.materialIndex],_=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=_,M=y;v<M;v+=3){let S=a.getX(v),E=a.getX(v+1),T=a.getX(v+2);s=vc(this,f,t,i,c,h,u,S,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=vc(this,o,t,i,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],f=o[g.materialIndex],_=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=_,M=y;v<M;v+=3){let S=v,E=v+1,T=v+2;s=vc(this,f,t,i,c,h,u,S,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let _=g,y=g+1,v=g+2;s=vc(this,o,t,i,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function k4(n,t,e,i,s,r,o,a){let l;if(t.side===Bn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===bs,a),l===null)return null;yc.copy(a),yc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(yc);return c<e.near||c>e.far?null:{distance:c,point:yc.clone(),object:n}}function vc(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,pc),n.getVertexPosition(l,mc),n.getVertexPosition(c,gc);let h=k4(n,t,e,i,pc,mc,gc,kp);if(h){let u=new F;ys.getBarycoord(kp,pc,mc,gc,u),s&&(h.uv=ys.getInterpolatedAttribute(s,a,l,c,u,new Ut)),r&&(h.uv1=ys.getInterpolatedAttribute(r,a,l,c,u,new Ut)),o&&(h.normal=ys.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};ys.getNormal(pc,mc,gc,d.normal),h.face=d,h.barycoord=u}return h}var wn=class n extends ge{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function m(x,g,f,_,y,v,M,S,E,T,b){let w=v/E,A=M/T,C=v/2,R=M/2,P=S/2,I=E+1,L=T+1,U=0,k=0,B=new F;for(let V=0;V<L;V++){let q=V*A-R;for(let st=0;st<I;st++){let G=st*w-C;B[x]=G*_,B[g]=q*y,B[f]=P,c.push(B.x,B.y,B.z),B[x]=0,B[g]=0,B[f]=S>0?1:-1,h.push(B.x,B.y,B.z),u.push(st/E),u.push(1-V/T),U+=1}}for(let V=0;V<T;V++)for(let q=0;q<E;q++){let st=d+q+I*V,G=d+q+I*(V+1),tt=d+(q+1)+I*(V+1),it=d+(q+1)+I*V;l.push(st,G,it),l.push(G,tt,it),k+=6}a.addGroup(p,k,b),p+=k,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Wr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Rn(n){let t={};for(let e=0;e<n.length;e++){let i=Wr(n[e]);for(let s in i)t[s]=i[s]}return t}function F4(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ld(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var B1={clone:Wr,merge:Rn},U4=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N4=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U4,this.fragmentShader=N4,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wr(t.uniforms),this.uniformsGroups=F4(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ua=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ys=new F,Fp=new Ut,Up=new Ut,yn=class extends Ua{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z)}getViewSize(t,e){return this.getViewBounds(t,Fp,Up),e.subVectors(Up,Fp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Do*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Po=-90,Io=1,Vc=class extends un{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Po,Io,t,e);s.layers=this.layers,this.add(s);let r=new yn(Po,Io,t,e);r.layers=this.layers,this.add(r);let o=new yn(Po,Io,t,e);o.layers=this.layers,this.add(o);let a=new yn(Po,Io,t,e);a.layers=this.layers,this.add(a);let l=new yn(Po,Io,t,e);l.layers=this.layers,this.add(l);let c=new yn(Po,Io,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Na=class extends zn{constructor(t=[],e=Hr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hc=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:Wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:Ts});r.uniforms.tEquirect.value=e;let o=new xe(s,r),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=ti),new Vc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Di=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},O4={type:"move"},Bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),f=this._getHandJoint(c,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O4)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Di;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Oa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new rt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var kr=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},za=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nc,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Un=new F,Ba=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ii(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Oe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ii(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ii(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ii(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ii(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Vo=class extends zn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=qn,h=qn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class extends Sn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Lo=new de,Np=new de,_c=[],Op=new Me,z4=new de,Sa=new xe,wa=new ui,js=class extends xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,z4)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Me),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Lo),Op.copy(t.boundingBox).applyMatrix4(Lo),this.boundingBox.union(Op)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Lo),wa.copy(t.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(wa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(i),t.ray.intersectsSphere(wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lo),Np.multiplyMatrices(i,Lo),Sa.matrixWorld=Np,Sa.raycast(t,_c);for(let o=0,a=_c.length;o<a;o++){let l=_c[o];l.instanceId=r,l.object=this,e.push(l)}_c.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vo(new Float32Array(s*this.count),s,this.count,Zo,Ni));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qu=new F,B4=new F,V4=new le,On=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Qu.subVectors(i,e).cross(B4.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Qu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||V4.getNormalMatrix(t),s=this.coplanarPoint(Qu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rr=new ui,H4=new Ut(.5,.5),bc=new F,Js=class{constructor(t=new On,e=new On,i=new On,s=new On,r=new On,o=new On){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Li,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],x=r[9],g=r[10],f=r[11],_=r[12],y=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-o,p-h,f-m,M-_).normalize(),s[1].setComponents(c+o,p+h,f+m,M+_).normalize(),s[2].setComponents(c+a,p+u,f+x,M+y).normalize(),s[3].setComponents(c-a,p-u,f-x,M-y).normalize(),i)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,p-d,f-g,M-v).normalize();else if(s[4].setComponents(c-l,p-d,f-g,M-v).normalize(),e===Li)s[5].setComponents(c+l,p+d,f+g,M+v).normalize();else if(e===Ia)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(t){Rr.center.set(0,0,0);let e=H4.distanceTo(t.center);return Rr.radius=.7071067811865476+e,Rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(bc.x=s.normal.x>0?t.max.x:t.min.x,bc.y=s.normal.y>0?t.max.y:t.min.y,bc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ss=class extends ki{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gc=new F,Wc=new F,zp=new de,Ta=new Ms,Mc=new ui,td=new F,Bp=new F,Ho=class extends un{constructor(t=new ge,e=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Gc.fromBufferAttribute(e,s-1),Wc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Gc.distanceTo(Wc);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mc.copy(i.boundingSphere),Mc.applyMatrix4(s),Mc.radius+=r,t.ray.intersectsSphere(Mc)===!1)return;zp.copy(s).invert(),Ta.copy(t.ray).applyMatrix4(zp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=c){let f=h.getX(x),_=h.getX(x+1),y=Sc(this,t,Ta,l,f,_,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(p),f=Sc(this,t,Ta,l,x,g,m-1);f&&e.push(f)}}else{let p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=c){let f=Sc(this,t,Ta,l,x,x+1,x);f&&e.push(f)}if(this.isLineLoop){let x=Sc(this,t,Ta,l,m-1,p,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Gc.fromBufferAttribute(a,s),Wc.fromBufferAttribute(a,r),e.distanceSqToSegment(Gc,Wc,td,Bp)>i)return;td.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(td);if(!(c<t.near||c>t.far))return{distance:c,point:Bp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Vp=new F,Hp=new F,Ur=class extends Ho{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Vp.fromBufferAttribute(e,s),Hp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Vp.distanceTo(Hp);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xc=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gp=new de,hd=new Ms,wc=new ui,Tc=new F,fi=class extends un{constructor(t=new ge,e=new Xc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(s),wc.radius+=r,t.ray.intersectsSphere(wc)===!1)return;Gp.copy(s).invert(),hd.copy(t.ray).applyMatrix4(Gp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=d,x=p;m<x;m++){let g=c.getX(m);Tc.fromBufferAttribute(u,g),Wp(Tc,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=d,x=p;m<x;m++)Tc.fromBufferAttribute(u,m),Wp(Tc,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wp(n,t,e,i,s,r,o){let a=hd.distanceSqToPoint(n);if(a<e){let l=new F;hd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Nr=class extends zn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Or=class extends zn{constructor(t,e,i=ts,s,r,o,a=qn,l=qn,c,h=Fo,u=1){if(h!==Fo&&h!==Ko)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Oo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Va=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ha=class n extends ge{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,x=[],g=i/2,f=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(p,2));function _(){let v=new F,M=new F,S=0,E=(e-t)/i;for(let T=0;T<=r;T++){let b=[],w=T/r,A=w*(e-t)+t;for(let C=0;C<=s;C++){let R=C/s,P=R*l+a,I=Math.sin(P),L=Math.cos(P);M.x=A*I,M.y=-w*i+g,M.z=A*L,u.push(M.x,M.y,M.z),v.set(I,E,L).normalize(),d.push(v.x,v.y,v.z),p.push(R,1-w),b.push(m++)}x.push(b)}for(let T=0;T<s;T++)for(let b=0;b<r;b++){let w=x[b][T],A=x[b+1][T],C=x[b+1][T+1],R=x[b][T+1];(t>0||b!==0)&&(h.push(w,A,R),S+=3),(e>0||b!==r-1)&&(h.push(A,C,R),S+=3)}c.addGroup(f,S,0),f+=S}function y(v){let M=m,S=new Ut,E=new F,T=0,b=v===!0?t:e,w=v===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,g*w,0),d.push(0,w,0),p.push(.5,.5),m++;let A=m;for(let C=0;C<=s;C++){let P=C/s*l+a,I=Math.cos(P),L=Math.sin(P);E.x=b*L,E.y=g*w,E.z=b*I,u.push(E.x,E.y,E.z),d.push(0,w,0),S.x=I*.5+.5,S.y=L*.5*w+.5,p.push(S.x,S.y),m++}for(let C=0;C<s;C++){let R=M+C,P=A+C;v===!0?h.push(P,P+1,R):h.push(P+1,P,R),T+=3}c.addGroup(f,T,v===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qc=class n extends ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new F,v=new F,M=new F;for(let S=0;S<e.length;S+=3)p(e[S+0],y),p(e[S+1],v),p(e[S+2],M),l(y,v,M,_)}function l(_,y,v,M){let S=M+1,E=[];for(let T=0;T<=S;T++){E[T]=[];let b=_.clone().lerp(v,T/S),w=y.clone().lerp(v,T/S),A=S-T;for(let C=0;C<=A;C++)C===0&&T===S?E[T][C]=b:E[T][C]=b.clone().lerp(w,C/A)}for(let T=0;T<S;T++)for(let b=0;b<2*(S-T)-1;b++){let w=Math.floor(b/2);b%2===0?(d(E[T][w+1]),d(E[T+1][w]),d(E[T][w])):(d(E[T][w+1]),d(E[T+1][w+1]),d(E[T+1][w]))}}function c(_){let y=new F;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new F;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=g(_)/2/Math.PI+.5,M=f(_)/Math.PI+.5;o.push(v,1-M)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],M=o[_+4],S=Math.max(y,v,M),E=Math.min(y,v,M);S>.9&&E<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){let _=new F,y=new F,v=new F,M=new F,S=new Ut,E=new Ut,T=new Ut;for(let b=0,w=0;b<r.length;b+=9,w+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),S.set(o[w+0],o[w+1]),E.set(o[w+2],o[w+3]),T.set(o[w+4],o[w+5]),M.copy(_).add(y).add(v).divideScalar(3);let A=g(M);x(S,w+0,_,A),x(E,w+2,y,A),x(T,w+4,v,A)}}function x(_,y,v,M){M<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=M/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Ec=new F,Ac=new F,ed=new F,Cc=new ys,Ga=class extends ge{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Do*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:f}=Cc;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),Cc.getNormal(ed),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=u[_],M=u[y],S=Cc[h[_]],E=Cc[h[y]],T=`${v}_${M}`,b=`${M}_${v}`;b in d&&d[b]?(ed.dot(d[b].normal)<=r&&(p.push(S.x,S.y,S.z),p.push(E.x,E.y,E.z)),d[b]=null):T in d||(d[T]={index0:c[_],index1:c[y],normal:ed.clone()})}}for(let m in d)if(d[m]){let{index0:x,index1:g}=d[m];Ec.fromBufferAttribute(a,x),Ac.fromBufferAttribute(a,g),p.push(Ec.x,Ec.y,Ec.z),p.push(Ac.x,Ac.y,Ac.z)}this.setAttribute("position",new ee(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ut:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,s=[],r=[],o=[],a=new F,l=new de;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ve(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ve(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Wa=class extends pi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ut){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yc=class extends Wa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Rc=new F,nd=new Dd,id=new Dd,sd=new Dd,$s=class extends pi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Rc.subVectors(s[0],s[1]).add(s[0]),c=Rc);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Rc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),nd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),id.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),sd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(nd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),id.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),sd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(nd.calc(l),id.calc(l),sd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function G4(n,t){let e=1-n;return e*e*t}function W4(n,t){return 2*(1-n)*n*t}function X4(n,t){return n*n*t}function Aa(n,t,e,i){return G4(n,t)+W4(n,e)+X4(n,i)}function q4(n,t){let e=1-n;return e*e*e*t}function Y4(n,t){let e=1-n;return 3*e*e*n*t}function K4(n,t){return 3*(1-n)*n*n*t}function Z4(n,t){return n*n*n*t}function Ca(n,t,e,i,s){return q4(n,t)+Y4(n,e)+K4(n,i)+Z4(n,s)}var Kc=class extends pi{constructor(t=new Ut,e=new Ut,i=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ut){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ca(t,s.x,r.x,o.x,a.x),Ca(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ws=class extends pi{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ca(t,s.x,r.x,o.x,a.x),Ca(t,s.y,r.y,o.y,a.y),Ca(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zc=class extends pi{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jc=class extends pi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jc=class extends pi{constructor(t=new Ut,e=new Ut,i=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ut){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Aa(t,s.x,r.x,o.x),Aa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends pi{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Aa(t,s.x,r.x,o.x),Aa(t,s.y,r.y,o.y),Aa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$c=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Xp(a,l.x,c.x,h.x,u.x),Xp(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},j4=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:$s,CubicBezierCurve:Kc,CubicBezierCurve3:ws,EllipseCurve:Wa,LineCurve:Zc,LineCurve3:jc,QuadraticBezierCurve:Jc,QuadraticBezierCurve3:zr,SplineCurve:$c});var Go=class n extends qc{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},mi=class n extends ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],m=[],x=[],g=[];for(let f=0;f<h;f++){let _=f*d-o;for(let y=0;y<c;y++){let v=y*u-r;m.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<a;_++){let y=_+c*f,v=_+c*(f+1),M=_+1+c*(f+1),S=_+1+c*f;p.push(y,v,S),p.push(v,M,S)}this.setIndex(p),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Xa=class n extends ge{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,p=new F,m=new Ut;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let f=r+g/i*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let f=0;f<i;f++){let _=f+g,y=_,v=_+i+1,M=_+i+2,S=_+1;a.push(y,v,S),a.push(v,M,S)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var qa=class n extends ge{constructor(t=new zr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new Ut,h=new F,u=[],d=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(p,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),f()}function g(y){h=t.getPointAt(y/e,h);let v=o.normals[y],M=o.binormals[y];for(let S=0;S<=s;S++){let E=S/s*Math.PI*2,T=Math.sin(E),b=-Math.cos(E);l.x=b*v.x+T*M.x,l.y=b*v.y+T*M.y,l.z=b*v.z+T*M.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let M=(s+1)*(y-1)+(v-1),S=(s+1)*y+(v-1),E=(s+1)*y+v,T=(s+1)*(y-1)+v;m.push(M,S,T),m.push(S,E,T)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new j4[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ya=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Br=class extends ki{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new rt(16777215),this.specular=new rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Qc=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tl=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function J4(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Vr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},el=class extends Vr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:od,endingEnd:od}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ad:r=t,a=2*e-i;break;case cd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ad:o=t,l=2*i-e;break;case cd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,f=-d*g+2*d*x-d*m,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-p)*g+(1.5+p)*x+.5*m,v=p*g-p*x;for(let M=0;M!==a;++M)r[M]=f*o[h+M]+_*o[c+M]+y*o[l+M]+v*o[u+M];return r}},nl=class extends Vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},il=class extends Vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ei=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pc(e,this.TimeBufferType),this.values=Pc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Pc(t.times,Array),values:Pc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new el(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ra:e=this.InterpolantFactoryMethodDiscrete;break;case Uc:e=this.InterpolantFactoryMethodLinear;break;case Ic:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return Uc;case this.InterpolantFactoryMethodSmooth:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&J4(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ic,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Uc;var Qs=class extends ei{constructor(t,e,i){super(t,e,i)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Ra;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}};sl.prototype.ValueTypeName="color";var rl=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}};rl.prototype.ValueTypeName="number";var ol=class extends Vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ka=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends ei{constructor(t,e,i){super(t,e,i)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Ra;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}};al.prototype.ValueTypeName="vector";var cl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},V1=new cl,ll=class{constructor(t){this.manager=t!==void 0?t:V1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var Za=class extends un{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ja=class extends Za{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rd=new de,qp=new F,Yp=new F,ud=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;qp.setFromMatrixPosition(t.matrixWorld),e.position.copy(qp),Yp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yp),e.updateMatrixWorld(),rd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rd,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ja=class extends Ua{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dd=class extends ud{constructor(){super(new Ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wo=class extends Za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new dd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $a=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var hl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var kd="\\[\\]\\.:\\/",$4=new RegExp("["+kd+"]","g"),Fd="[^"+kd+"]",Q4="[^"+kd.replace("\\.","")+"]",t5=/((?:WC+[\/:])*)/.source.replace("WC",Fd),e5=/(WCOD+)?/.source.replace("WCOD",Q4),n5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fd),i5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fd),s5=new RegExp("^"+t5+e5+n5+i5+"$"),r5=["material","materials","bones","map"],fd=class{constructor(t,e,i){let s=i||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($4,"")}static parseTrackName(t){let e=s5.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);r5.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=fd;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I7=new Float32Array(1);var Kp=new de,Qa=class{constructor(t,e,i=0,s=1/0){this.ray=new Ms(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kp),this}intersectObject(t,e=!0,i=[]){return pd(t,this,i,e),i.sort(Zp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)pd(t[s],this,i,e);return i.sort(Zp),i}};function Zp(n,t){return n.distance-t.distance}function pd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)pd(r[o],t,e,!0)}}var Fi=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var t0=class extends ji{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ud(n,t,e,i){let s=o5(i);switch(e){case wd:return n*t;case Zo:return n*t/s.components*s.byteLength;case Tl:return n*t/s.components*s.byteLength;case Ed:return n*t*2/s.components*s.byteLength;case El:return n*t*2/s.components*s.byteLength;case Td:return n*t*3/s.components*s.byteLength;case gi:return n*t*4/s.components*s.byteLength;case Al:return n*t*4/s.components*s.byteLength;case i0:case s0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case r0:case o0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rl:case Il:return Math.max(n,16)*Math.max(t,8)/4;case Cl:case Pl:return Math.max(n,8)*Math.max(t,8)/2;case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zl:case jl:case Jl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $l:case Ql:return Math.ceil(n/4)*Math.ceil(t/4)*8;case th:case eh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o5(n){switch(n){case Ui:case _d:return{byteLength:1,components:1};case Xo:case bd:case qo:return{byteLength:2,components:1};case Sl:case wl:return{byteLength:2,components:4};case ts:case Ml:case Ni:return{byteLength:4,components:1};case Md:case Sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function um(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function c5(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],x=u[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let x=u[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var l5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h5=`#ifdef USE_ALPHAHASH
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
#endif`,u5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m5=`#ifdef USE_AOMAP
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
#endif`,g5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x5=`#ifdef USE_BATCHING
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
#endif`,y5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M5=`#ifdef USE_IRIDESCENCE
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
#endif`,S5=`#ifdef USE_BUMPMAP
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
#endif`,w5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C5=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I5=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L5=`#define PI 3.141592653589793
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
} // validated`,D5=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k5=`vec3 transformedNormal = objectNormal;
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
#endif`,F5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U5=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N5=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z5="gl_FragColor = linearToOutputTexel( gl_FragColor );",B5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V5=`#ifdef USE_ENVMAP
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
#endif`,H5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G5=`#ifdef USE_ENVMAP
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
#endif`,W5=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X5=`#ifdef USE_ENVMAP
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
#endif`,q5=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j5=`#ifdef USE_GRADIENTMAP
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
}`,J5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tx=`uniform bool receiveShadow;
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
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ox=`PhysicalMaterial material;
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
#endif`,ax=`struct PhysicalMaterial {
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
}`,cx=`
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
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
#endif`,hx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yx=`#if defined( USE_POINTS_UV )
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
#endif`,vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wx=`#ifdef USE_MORPHTARGETS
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
#endif`,Tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ix=`#ifdef USE_NORMALMAP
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
#endif`,Lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yx=`float getShadowMask() {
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
}`,Kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,$x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t6=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e6=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n6=`#ifdef USE_TRANSMISSION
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
#endif`,i6=`#ifdef USE_TRANSMISSION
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
#endif`,s6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a6=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c6=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l6=`uniform sampler2D t2D;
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
}`,h6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u6=`#ifdef ENVMAP_TYPE_CUBE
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
}`,d6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f6=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p6=`#include <common>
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
}`,m6=`#if DEPTH_PACKING == 3200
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
}`,g6=`#define DISTANCE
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
}`,x6=`#define DISTANCE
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
}`,y6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v6=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_6=`uniform float scale;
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
}`,b6=`uniform vec3 diffuse;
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
}`,M6=`#include <common>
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
}`,S6=`uniform vec3 diffuse;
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
}`,w6=`#define LAMBERT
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
}`,T6=`#define LAMBERT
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
}`,E6=`#define MATCAP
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
}`,A6=`#define MATCAP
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
}`,C6=`#define NORMAL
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
}`,R6=`#define NORMAL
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
}`,P6=`#define PHONG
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
}`,I6=`#define PHONG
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
}`,L6=`#define STANDARD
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
}`,D6=`#define STANDARD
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
}`,k6=`#define TOON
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
}`,F6=`#define TOON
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
}`,U6=`uniform float size;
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
}`,N6=`uniform vec3 diffuse;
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
}`,O6=`#include <common>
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
}`,z6=`uniform vec3 color;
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
}`,B6=`uniform float rotation;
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
}`,V6=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:l5,alphahash_pars_fragment:h5,alphamap_fragment:u5,alphamap_pars_fragment:d5,alphatest_fragment:f5,alphatest_pars_fragment:p5,aomap_fragment:m5,aomap_pars_fragment:g5,batching_pars_vertex:x5,batching_vertex:y5,begin_vertex:v5,beginnormal_vertex:_5,bsdfs:b5,iridescence_fragment:M5,bumpmap_pars_fragment:S5,clipping_planes_fragment:w5,clipping_planes_pars_fragment:T5,clipping_planes_pars_vertex:E5,clipping_planes_vertex:A5,color_fragment:C5,color_pars_fragment:R5,color_pars_vertex:P5,color_vertex:I5,common:L5,cube_uv_reflection_fragment:D5,defaultnormal_vertex:k5,displacementmap_pars_vertex:F5,displacementmap_vertex:U5,emissivemap_fragment:N5,emissivemap_pars_fragment:O5,colorspace_fragment:z5,colorspace_pars_fragment:B5,envmap_fragment:V5,envmap_common_pars_fragment:H5,envmap_pars_fragment:G5,envmap_pars_vertex:W5,envmap_physical_pars_fragment:ex,envmap_vertex:X5,fog_vertex:q5,fog_pars_vertex:Y5,fog_fragment:K5,fog_pars_fragment:Z5,gradientmap_pars_fragment:j5,lightmap_pars_fragment:J5,lights_lambert_fragment:$5,lights_lambert_pars_fragment:Q5,lights_pars_begin:tx,lights_toon_fragment:nx,lights_toon_pars_fragment:ix,lights_phong_fragment:sx,lights_phong_pars_fragment:rx,lights_physical_fragment:ox,lights_physical_pars_fragment:ax,lights_fragment_begin:cx,lights_fragment_maps:lx,lights_fragment_end:hx,logdepthbuf_fragment:ux,logdepthbuf_pars_fragment:dx,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:px,map_fragment:mx,map_pars_fragment:gx,map_particle_fragment:xx,map_particle_pars_fragment:yx,metalnessmap_fragment:vx,metalnessmap_pars_fragment:_x,morphinstance_vertex:bx,morphcolor_vertex:Mx,morphnormal_vertex:Sx,morphtarget_pars_vertex:wx,morphtarget_vertex:Tx,normal_fragment_begin:Ex,normal_fragment_maps:Ax,normal_pars_fragment:Cx,normal_pars_vertex:Rx,normal_vertex:Px,normalmap_pars_fragment:Ix,clearcoat_normal_fragment_begin:Lx,clearcoat_normal_fragment_maps:Dx,clearcoat_pars_fragment:kx,iridescence_pars_fragment:Fx,opaque_fragment:Ux,packing:Nx,premultiplied_alpha_fragment:Ox,project_vertex:zx,dithering_fragment:Bx,dithering_pars_fragment:Vx,roughnessmap_fragment:Hx,roughnessmap_pars_fragment:Gx,shadowmap_pars_fragment:Wx,shadowmap_pars_vertex:Xx,shadowmap_vertex:qx,shadowmask_pars_fragment:Yx,skinbase_vertex:Kx,skinning_pars_vertex:Zx,skinning_vertex:jx,skinnormal_vertex:Jx,specularmap_fragment:$x,specularmap_pars_fragment:Qx,tonemapping_fragment:t6,tonemapping_pars_fragment:e6,transmission_fragment:n6,transmission_pars_fragment:i6,uv_pars_fragment:s6,uv_pars_vertex:r6,uv_vertex:o6,worldpos_vertex:a6,background_vert:c6,background_frag:l6,backgroundCube_vert:h6,backgroundCube_frag:u6,cube_vert:d6,cube_frag:f6,depth_vert:p6,depth_frag:m6,distanceRGBA_vert:g6,distanceRGBA_frag:x6,equirect_vert:y6,equirect_frag:v6,linedashed_vert:_6,linedashed_frag:b6,meshbasic_vert:M6,meshbasic_frag:S6,meshlambert_vert:w6,meshlambert_frag:T6,meshmatcap_vert:E6,meshmatcap_frag:A6,meshnormal_vert:C6,meshnormal_frag:R6,meshphong_vert:P6,meshphong_frag:I6,meshphysical_vert:L6,meshphysical_frag:D6,meshtoon_vert:k6,meshtoon_frag:F6,points_vert:U6,points_frag:N6,shadow_vert:O6,shadow_frag:z6,sprite_vert:B6,sprite_frag:V6},zt={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},ns={basic:{uniforms:Rn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Rn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new rt(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Rn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Rn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Rn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new rt(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Rn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Rn([zt.points,zt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Rn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Rn([zt.common,zt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Rn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Rn([zt.sprite,zt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:Rn([zt.common,zt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:Rn([zt.lights,zt.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};ns.physical={uniforms:Rn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var ih={r:0,b:0,g:0},Xr=new di,H6=new de;function G6(n,t,e,i,s,r,o){let a=new rt(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,M=m(y);M===null?f(a,l):M&&M.isColor&&(f(M,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){let M=m(v);M&&(M.isCubeTexture||M.mapping===e0)?(h===void 0&&(h=new xe(new wn(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:Wr(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xr.copy(v.backgroundRotation),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(H6.makeRotationFromEuler(Xr)),h.material.toneMapped=Ie.getTransfer(M.colorSpace)!==ze,(u!==M||d!==M.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new xe(new mi(2,2),new he({name:"BackgroundMaterial",uniforms:Wr(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(M.colorSpace)!==ze,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,p=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,v){y.getRGB(ih,Ld(n)),i.buffers.color.setClear(ih.r,ih.g,ih.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(a,l)},render:x,addToRenderList:g,dispose:_}}function W6(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(w,A,C,R,P){let I=!1,L=u(R,C,A);r!==L&&(r=L,c(r.object)),I=p(w,R,C,P),I&&m(w,R,C,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,v(w,A,C,R),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,A,C){let R=C.wireframe===!0,P=i[w.id];P===void 0&&(P={},i[w.id]=P);let I=P[A.id];I===void 0&&(I={},P[A.id]=I);let L=I[R];return L===void 0&&(L=d(l()),I[R]=L),L}function d(w){let A=[],C=[],R=[];for(let P=0;P<e;P++)A[P]=0,C[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:R,object:w,attributes:{},index:null}}function p(w,A,C,R){let P=r.attributes,I=A.attributes,L=0,U=C.getAttributes();for(let k in U)if(U[k].location>=0){let V=P[k],q=I[k];if(q===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),V===void 0||V.attribute!==q||q&&V.data!==q.data)return!0;L++}return r.attributesNum!==L||r.index!==R}function m(w,A,C,R){let P={},I=A.attributes,L=0,U=C.getAttributes();for(let k in U)if(U[k].location>=0){let V=I[k];V===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(V=w.instanceColor));let q={};q.attribute=V,V&&V.data&&(q.data=V.data),P[k]=q,L++}r.attributes=P,r.attributesNum=L,r.index=R}function x(){let w=r.newAttributes;for(let A=0,C=w.length;A<C;A++)w[A]=0}function g(w){f(w,0)}function f(w,A){let C=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;C[w]=1,R[w]===0&&(n.enableVertexAttribArray(w),R[w]=1),P[w]!==A&&(n.vertexAttribDivisor(w,A),P[w]=A)}function _(){let w=r.newAttributes,A=r.enabledAttributes;for(let C=0,R=A.length;C<R;C++)A[C]!==w[C]&&(n.disableVertexAttribArray(C),A[C]=0)}function y(w,A,C,R,P,I,L){L===!0?n.vertexAttribIPointer(w,A,C,P,I):n.vertexAttribPointer(w,A,C,R,P,I)}function v(w,A,C,R){x();let P=R.attributes,I=C.getAttributes(),L=A.defaultAttributeValues;for(let U in I){let k=I[U];if(k.location>=0){let B=P[U];if(B===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(B=w.instanceColor)),B!==void 0){let V=B.normalized,q=B.itemSize,st=t.get(B);if(st===void 0)continue;let G=st.buffer,tt=st.type,it=st.bytesPerElement,W=tt===n.INT||tt===n.UNSIGNED_INT||B.gpuType===Ml;if(B.isInterleavedBufferAttribute){let $=B.data,ft=$.stride,mt=B.offset;if($.isInstancedInterleavedBuffer){for(let Tt=0;Tt<k.locationSize;Tt++)f(k.location+Tt,$.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Tt=0;Tt<k.locationSize;Tt++)g(k.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,G);for(let Tt=0;Tt<k.locationSize;Tt++)y(k.location+Tt,q/k.locationSize,tt,V,ft*it,(mt+q/k.locationSize*Tt)*it,W)}else{if(B.isInstancedBufferAttribute){for(let $=0;$<k.locationSize;$++)f(k.location+$,B.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let $=0;$<k.locationSize;$++)g(k.location+$);n.bindBuffer(n.ARRAY_BUFFER,G);for(let $=0;$<k.locationSize;$++)y(k.location+$,q/k.locationSize,tt,V,q*it,q/k.locationSize*$*it,W)}}else if(L!==void 0){let V=L[U];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(k.location,V);break;case 3:n.vertexAttrib3fv(k.location,V);break;case 4:n.vertexAttrib4fv(k.location,V);break;default:n.vertexAttrib1fv(k.location,V)}}}}_()}function M(){T();for(let w in i){let A=i[w];for(let C in A){let R=A[C];for(let P in R)h(R[P].object),delete R[P];delete A[C]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let A=i[w.id];for(let C in A){let R=A[C];for(let P in R)h(R[P].object),delete R[P];delete A[C]}delete i[w.id]}function E(w){for(let A in i){let C=i[A];if(C[w.id]===void 0)continue;let R=C[w.id];for(let P in R)h(R[P].object),delete R[P];delete C[w.id]}}function T(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function X6(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function q6(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==gi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let T=E===qo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Ui&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ni&&!T)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:M,maxSamples:S}}function Y6(n){let t=this,e=null,i=0,s=!1,r=!1,o=new On,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,f=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,y=_*4,v=f.clippingState||null;l.value=v,v=h(m,d,y,p);for(let M=0;M!==y;++M)v[M]=e[M];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let f=p+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,v=p;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function K6(n){let t=new WeakMap;function e(o,a){return a===vl?o.mapping=Hr:a===_l&&(o.mapping=Gr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===vl||a===_l)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Hc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Jo=4,H1=[.125,.215,.35,.446,.526,.582],Kr=20,Nd=new Ja,G1=new rt,Od=null,zd=0,Bd=0,Vd=!1,Yr=(1+Math.sqrt(5))/2,jo=1/Yr,W1=[new F(-Yr,jo,0),new F(Yr,jo,0),new F(-jo,0,Yr),new F(jo,0,Yr),new F(0,Yr,-jo),new F(0,Yr,jo),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Z6=new F,oh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Z6}=r;Od=this._renderer.getRenderTarget(),zd=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),Vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Y1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Od,zd,Bd),this._renderer.xr.enabled=Vd,t.scissorTest=!1,sh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hr||t.mapping===Gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Od=this._renderer.getRenderTarget(),zd=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),Vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:qo,format:gi,colorSpace:Dr,depthBuffer:!1},s=X1(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=X1(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j6(r)),this._blurMaterial=J6(r,t,e)}return s}_compileMaterial(t){let e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,Nd)}_sceneToCubeUV(t,e,i,s,r){let l=new yn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(G1),u.toneMapping=Es,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ji({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),g=new xe(new wn,x),f=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,f=!0):(x.color.copy(G1),f=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let M=this._cubeSize;sh(s,v*M,y>2?M:0,M,M),u.setRenderTarget(s),f&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Hr||t.mapping===Gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Y1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=q1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;sh(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Nd)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=W1[(s-r-1)%W1.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xe(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Kr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Kr;g>Kr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Kr}`);let f=[],_=0;for(let E=0;E<Kr;++E){let T=E/x,b=Math.exp(-T*T/2);f.push(b),E===0?_+=b:E<g&&(_+=2*b)}for(let E=0;E<f.length;E++)f[E]=f[E]/_;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-i;let v=this._sizeLods[s],M=3*v*(s>y-Jo?s-y+Jo:0),S=4*(this._cubeSize-v);sh(e,M,S,3*v,2*v),l.setRenderTarget(e),l.render(u,Nd)}};function j6(n){let t=[],e=[],i=[],s=n,r=n-Jo+1+H1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Jo?l=H1[o-n+Jo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,x=3,g=2,f=1,_=new Float32Array(x*m*p),y=new Float32Array(g*m*p),v=new Float32Array(f*m*p);for(let S=0;S<p;S++){let E=S%3*2/3-1,T=S>2?0:-1,b=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];_.set(b,x*m*S),y.set(d,g*m*S);let w=[S,S,S,S,S,S];v.set(w,f*m*S)}let M=new ge;M.setAttribute("position",new Sn(_,x)),M.setAttribute("uv",new Sn(y,g)),M.setAttribute("faceIndex",new Sn(v,f)),t.push(M),s>Jo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function X1(n,t,e){let i=new vn(n,t,e);return i.texture.mapping=e0,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function J6(n,t,e){let i=new Float32Array(Kr),s=new F(0,1,0);return new he({name:"SphericalGaussianBlur",defines:{n:Kr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jd(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function q1(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jd(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Y1(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Jd(){return`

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
	`}function $6(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===vl||l===_l,h=l===Hr||l===Gr;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new oh(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new oh(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Q6(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&No("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ty(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],n.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,m=u.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let y=0,v=_.length;y<v;y+=3){let M=_[y+0],S=_[y+1],E=_[y+2];d.push(M,S,S,E,E,M)}}else if(m!==void 0){let _=m.array;x=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let M=y+0,S=y+1,E=y+2;d.push(M,S,S,E,E,M)}}else return;let g=new(Id(d)?Fa:ka)(d,1);g.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ey(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),e.update(p,i,1)}function c(d,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,d*o,m),e.update(p,i,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,i,1)}function u(d,p,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,x,0,m);let f=0;for(let _=0;_<m;_++)f+=p[_]*x[_];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ny(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function iy(n,t,e){let i=new WeakMap,s=new We;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*M*4*u),E=new Da(S,v,M,u);E.type=Ni,E.needsUpdate=!0;let T=y*4;for(let w=0;w<u;w++){let A=g[w],C=f[w],R=_[w],P=v*M*4*w;for(let I=0;I<A.count;I++){let L=I*T;p===!0&&(s.fromBufferAttribute(A,I),S[P+L+0]=s.x,S[P+L+1]=s.y,S[P+L+2]=s.z,S[P+L+3]=0),m===!0&&(s.fromBufferAttribute(C,I),S[P+L+4]=s.x,S[P+L+5]=s.y,S[P+L+6]=s.z,S[P+L+7]=0),x===!0&&(s.fromBufferAttribute(R,I),S[P+L+8]=s.x,S[P+L+9]=s.y,S[P+L+10]=s.z,S[P+L+11]=R.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new Ut(v,M)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function sy(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var dm=new zn,K1=new Or(1,1),fm=new Da,pm=new Bc,mm=new Na,Z1=[],j1=[],J1=new Float32Array(16),$1=new Float32Array(9),Q1=new Float32Array(4);function Qo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Z1[s];if(r===void 0&&(r=new Float32Array(s),Z1[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function fn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function pn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ch(n,t){let e=j1[t];e===void 0&&(e=new Int32Array(t),j1[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ry(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2fv(this.addr,t),pn(e,t)}}function ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;n.uniform3fv(this.addr,t),pn(e,t)}}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4fv(this.addr,t),pn(e,t)}}function ly(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,i))return;Q1.set(i),n.uniformMatrix2fv(this.addr,!1,Q1),pn(e,i)}}function hy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,i))return;$1.set(i),n.uniformMatrix3fv(this.addr,!1,$1),pn(e,i)}}function uy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,i))return;J1.set(i),n.uniformMatrix4fv(this.addr,!1,J1),pn(e,i)}}function dy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2iv(this.addr,t),pn(e,t)}}function py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3iv(this.addr,t),pn(e,t)}}function my(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4iv(this.addr,t),pn(e,t)}}function gy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2uiv(this.addr,t),pn(e,t)}}function yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3uiv(this.addr,t),pn(e,t)}}function vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4uiv(this.addr,t),pn(e,t)}}function _y(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(K1.compareFunction=Ad,r=K1):r=dm,e.setTexture2D(t||r,s)}function by(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pm,s)}function My(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||mm,s)}function Sy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||fm,s)}function wy(n){switch(n){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return cy;case 35674:return ly;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return dy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return xy;case 36295:return yy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return My;case 36289:case 36303:case 36311:case 36292:return Sy}}function Ty(n,t){n.uniform1fv(this.addr,t)}function Ey(n,t){let e=Qo(t,this.size,2);n.uniform2fv(this.addr,e)}function Ay(n,t){let e=Qo(t,this.size,3);n.uniform3fv(this.addr,e)}function Cy(n,t){let e=Qo(t,this.size,4);n.uniform4fv(this.addr,e)}function Ry(n,t){let e=Qo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Py(n,t){let e=Qo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Iy(n,t){let e=Qo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ly(n,t){n.uniform1iv(this.addr,t)}function Dy(n,t){n.uniform2iv(this.addr,t)}function ky(n,t){n.uniform3iv(this.addr,t)}function Fy(n,t){n.uniform4iv(this.addr,t)}function Uy(n,t){n.uniform1uiv(this.addr,t)}function Ny(n,t){n.uniform2uiv(this.addr,t)}function Oy(n,t){n.uniform3uiv(this.addr,t)}function zy(n,t){n.uniform4uiv(this.addr,t)}function By(n,t,e){let i=this.cache,s=t.length,r=ch(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||dm,r[o])}function Vy(n,t,e){let i=this.cache,s=t.length,r=ch(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pm,r[o])}function Hy(n,t,e){let i=this.cache,s=t.length,r=ch(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||mm,r[o])}function Gy(n,t,e){let i=this.cache,s=t.length,r=ch(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||fm,r[o])}function Wy(n){switch(n){case 5126:return Ty;case 35664:return Ey;case 35665:return Ay;case 35666:return Cy;case 35674:return Ry;case 35675:return Py;case 35676:return Iy;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return ky;case 35669:case 35673:return Fy;case 5125:return Uy;case 36294:return Ny;case 36295:return Oy;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Gy}}var Gd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=wy(e.type)}},Wd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wy(e.type)}},Xd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Hd=/(\w+)(\])?(\[|\.)?/g;function tm(n,t){n.seq.push(t),n.map[t.id]=t}function Xy(n,t,e){let i=n.name,s=i.length;for(Hd.lastIndex=0;;){let r=Hd.exec(i),o=Hd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){tm(e,c===void 0?new Gd(a,n,t):new Wd(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Xd(a),tm(e,u)),e=u}}}var $o=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Xy(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function em(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var qy=37297,Yy=0;function Ky(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var nm=new le;function Zy(n){Ie._getMatrix(nm,Ie.workingColorSpace,n);let t=`mat3( ${nm.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(n)){case Pa:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function im(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ky(n.getShaderSource(t),a)}else return r}function jy(n,t){let e=Zy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jy(n,t){let e;switch(t){case v1:e="Linear";break;case _1:e="Reinhard";break;case b1:e="Cineon";break;case M1:e="ACESFilmic";break;case w1:e="AgX";break;case T1:e="Neutral";break;case S1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rh=new F;function $y(){Ie.getLuminanceCoefficients(rh);let n=rh.x.toFixed(4),t=rh.y.toFixed(4),e=rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(a0).join(`
`)}function tv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ev(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function a0(n){return n!==""}function sm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function qd(n){return n.replace(nv,sv)}var iv=new Map;function sv(n,t){let e=be[t];if(e===void 0){let i=iv.get(t);if(i!==void 0)e=be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return qd(e)}var rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function om(n){return n.replace(rv,ov)}function ov(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function am(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function av(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===$p?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===$i&&(t="SHADOWMAP_TYPE_VSM"),t}function cv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hr:case Gr:t="ENVMAP_TYPE_CUBE";break;case e0:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Gr&&(t="ENVMAP_MODE_REFRACTION"),t}function hv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case yl:t="ENVMAP_BLENDING_MULTIPLY";break;case x1:t="ENVMAP_BLENDING_MIX";break;case y1:t="ENVMAP_BLENDING_ADD";break}return t}function uv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function dv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=av(e),c=cv(e),h=lv(e),u=hv(e),d=uv(e),p=Qy(e),m=tv(r),x=s.createProgram(),g,f,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(a0).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(a0).join(`
`),f.length>0&&(f+=`
`)):(g=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(a0).join(`
`),f=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Es?"#define TONE_MAPPING":"",e.toneMapping!==Es?be.tonemapping_pars_fragment:"",e.toneMapping!==Es?Jy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,jy("linearToOutputTexel",e.outputColorSpace),$y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(a0).join(`
`)),o=qd(o),o=sm(o,e),o=rm(o,e),a=qd(a),a=sm(a,e),a=rm(a,e),o=om(o),a=om(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=_+g+o,v=_+f+a,M=em(s,s.VERTEX_SHADER,y),S=em(s,s.FRAGMENT_SHADER,v);s.attachShader(x,M),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(A){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",R=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(S)||"",I=C.trim(),L=R.trim(),U=P.trim(),k=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,S);else{let V=im(s,M,"vertex"),q=im(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+V+`
`+q)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||U==="")&&(B=!1);B&&(A.diagnostics={runnable:k,programLog:I,vertexShader:{log:L,prefix:g},fragmentShader:{log:U,prefix:f}})}s.deleteShader(M),s.deleteShader(S),T=new $o(s,x),b=ev(s,x)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,qy)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var fv=0,Yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Kd(t),e.set(t,i)),i}},Kd=class{constructor(t){this.id=fv++,this.code=t,this.usedTimes=0}};function pv(n,t,e,i,s,r,o){let a=new zo,l=new Yd,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,w,A,C,R){let P=C.fog,I=R.geometry,L=b.isMeshStandardMaterial?C.environment:null,U=(b.isMeshStandardMaterial?e:t).get(b.envMap||L),k=U&&U.mapping===e0?U.image.height:null,B=m[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,q=V!==void 0?V.length:0,st=0;I.morphAttributes.position!==void 0&&(st=1),I.morphAttributes.normal!==void 0&&(st=2),I.morphAttributes.color!==void 0&&(st=3);let G,tt,it,W;if(B){let Le=ns[B];G=Le.vertexShader,tt=Le.fragmentShader}else G=b.vertexShader,tt=b.fragmentShader,l.update(b),it=l.getVertexShaderID(b),W=l.getFragmentShaderID(b);let $=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),mt=R.isInstancedMesh===!0,Tt=R.isBatchedMesh===!0,yt=!!b.map,$t=!!b.matcap,z=!!U,Zt=!!b.aoMap,At=!!b.lightMap,Dt=!!b.bumpMap,Rt=!!b.normalMap,K=!!b.displacementMap,Y=!!b.emissiveMap,lt=!!b.metalnessMap,Lt=!!b.roughnessMap,Vt=b.anisotropy>0,O=b.clearcoat>0,D=b.dispersion>0,Z=b.iridescence>0,nt=b.sheen>0,dt=b.transmission>0,ot=Vt&&!!b.anisotropyMap,Yt=O&&!!b.clearcoatMap,bt=O&&!!b.clearcoatNormalMap,Xt=O&&!!b.clearcoatRoughnessMap,Ht=Z&&!!b.iridescenceMap,xt=Z&&!!b.iridescenceThicknessMap,Ct=nt&&!!b.sheenColorMap,ne=nt&&!!b.sheenRoughnessMap,Pt=!!b.specularMap,It=!!b.specularColorMap,te=!!b.specularIntensityMap,X=dt&&!!b.transmissionMap,vt=dt&&!!b.thicknessMap,Et=!!b.gradientMap,Gt=!!b.alphaMap,Mt=b.alphaTest>0,pt=!!b.alphaHash,Qt=!!b.extensions,ie=Es;b.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ie=n.toneMapping);let Ve={shaderID:B,shaderType:b.type,shaderName:b.name,vertexShader:G,fragmentShader:tt,defines:b.defines,customVertexShaderID:it,customFragmentShaderID:W,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Tt,batchingColor:Tt&&R._colorsTexture!==null,instancing:mt,instancingColor:mt&&R.instanceColor!==null,instancingMorph:mt&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Dr,alphaToCoverage:!!b.alphaToCoverage,map:yt,matcap:$t,envMap:z,envMapMode:z&&U.mapping,envMapCubeUVHeight:k,aoMap:Zt,lightMap:At,bumpMap:Dt,normalMap:Rt,displacementMap:d&&K,emissiveMap:Y,normalMapObjectSpace:Rt&&b.normalMapType===R1,normalMapTangentSpace:Rt&&b.normalMapType===nh,metalnessMap:lt,roughnessMap:Lt,anisotropy:Vt,anisotropyMap:ot,clearcoat:O,clearcoatMap:Yt,clearcoatNormalMap:bt,clearcoatRoughnessMap:Xt,dispersion:D,iridescence:Z,iridescenceMap:Ht,iridescenceThicknessMap:xt,sheen:nt,sheenColorMap:Ct,sheenRoughnessMap:ne,specularMap:Pt,specularColorMap:It,specularIntensityMap:te,transmission:dt,transmissionMap:X,thicknessMap:vt,gradientMap:Et,opaque:b.transparent===!1&&b.blending===Ir&&b.alphaToCoverage===!1,alphaMap:Gt,alphaTest:Mt,alphaHash:pt,combine:b.combine,mapUv:yt&&x(b.map.channel),aoMapUv:Zt&&x(b.aoMap.channel),lightMapUv:At&&x(b.lightMap.channel),bumpMapUv:Dt&&x(b.bumpMap.channel),normalMapUv:Rt&&x(b.normalMap.channel),displacementMapUv:K&&x(b.displacementMap.channel),emissiveMapUv:Y&&x(b.emissiveMap.channel),metalnessMapUv:lt&&x(b.metalnessMap.channel),roughnessMapUv:Lt&&x(b.roughnessMap.channel),anisotropyMapUv:ot&&x(b.anisotropyMap.channel),clearcoatMapUv:Yt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:bt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ne&&x(b.sheenRoughnessMap.channel),specularMapUv:Pt&&x(b.specularMap.channel),specularColorMapUv:It&&x(b.specularColorMap.channel),specularIntensityMapUv:te&&x(b.specularIntensityMap.channel),transmissionMapUv:X&&x(b.transmissionMap.channel),thicknessMapUv:vt&&x(b.thicknessMap.channel),alphaMapUv:Gt&&x(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Rt||Vt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(yt||Gt),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:R.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:st,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:yt&&b.map.isVideoTexture===!0&&Ie.getTransfer(b.map.colorSpace)===ze,decodeVideoTextureEmissive:Y&&b.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(b.emissiveMap.colorSpace)===ze,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Yn,flipSided:b.side===Bn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Qt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&b.extensions.multiDraw===!0||Tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function f(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)w.push(A),w.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(_(w,b),y(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function _(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let w=m[b.type],A;if(w){let C=ns[w];A=B1.clone(C.uniforms)}else A=b.uniforms;return A}function M(b,w){let A;for(let C=0,R=h.length;C<R;C++){let P=h[C];if(P.cacheKey===w){A=P,++A.usedTimes;break}}return A===void 0&&(A=new dv(n,w,b,r),h.push(A)),A}function S(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:T}}function mv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function gv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function cm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function lm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,p,m,x,g){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=x,f.group=g),t++,f}function a(u,d,p,m,x,g){let f=o(u,d,p,m,x,g);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,m,x,g){let f=o(u,d,p,m,x,g);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||gv),i.length>1&&i.sort(d||cm),s.length>1&&s.sort(d||cm)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function xv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new lm,n.set(i,[o])):s>=r.length?(o=new lm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function yv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new rt};break;case"SpotLight":e={position:new F,direction:new F,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":e={color:new rt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function vv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var _v=0;function bv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Mv(n){let t=new yv,e=vv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new de,o=new de;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,m=0,x=0,g=0,f=0,_=0,y=0,v=0,M=0,S=0,E=0;c.sort(bv);for(let b=0,w=c.length;b<w;b++){let A=c[b],C=A.color,R=A.intensity,P=A.distance,I=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=C.r*R,u+=C.g*R,d+=C.b*R;else if(A.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(A.sh.coefficients[L],R);E++}else if(A.isDirectionalLight){let L=t.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let U=A.shadow,k=e.get(A);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=A.shadow.matrix,_++}i.directional[p]=L,p++}else if(A.isSpotLight){let L=t.get(A);L.position.setFromMatrixPosition(A.matrixWorld),L.color.copy(C).multiplyScalar(R),L.distance=P,L.coneCos=Math.cos(A.angle),L.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),L.decay=A.decay,i.spot[x]=L;let U=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,U.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[x]=U.matrix,A.castShadow){let k=e.get(A);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=I,v++}x++}else if(A.isRectAreaLight){let L=t.get(A);L.color.copy(C).multiplyScalar(R),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=L,g++}else if(A.isPointLight){let L=t.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),L.distance=A.distance,L.decay=A.decay,A.castShadow){let U=A.shadow,k=e.get(A);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,k.shadowCameraNear=U.camera.near,k.shadowCameraFar=U.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=A.shadow.matrix,y++}i.point[m]=L,m++}else if(A.isHemisphereLight){let L=t.get(A);L.skyColor.copy(A.color).multiplyScalar(R),L.groundColor.copy(A.groundColor).multiplyScalar(R),i.hemi[f]=L,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==p||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==f||T.numDirectionalShadows!==_||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==M||T.numLightProbes!==E)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,T.directionalLength=p,T.pointLength=m,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=f,T.numDirectionalShadows=_,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=M,T.numLightProbes=E,i.version=_v++)}function l(c,h){let u=0,d=0,p=0,m=0,x=0,g=h.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let y=c[f];if(y.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function hm(n){let t=new Mv(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Sv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new hm(n),t.set(s,[a])):r>=o.length?(a=new hm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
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
}`;function Ev(n,t,e){let i=new Js,s=new Ut,r=new Ut,o=new We,a=new Qc({depthPacking:C1}),l=new tl,c={},h=e.maxTextureSize,u={[bs]:Bn,[Bn]:bs,[Yn]:Yn},d=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:wv,fragmentShader:Tv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ge;m.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gd;let f=this.type;this.render=function(S,E,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),w=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Ts),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=f!==$i&&this.type===$i,P=f===$i&&this.type!==$i;for(let I=0,L=S.length;I<L;I++){let U=S[I],k=U.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let B=k.getFrameExtents();if(s.multiply(B),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,k.mapSize.y=r.y)),k.map===null||R===!0||P===!0){let q=this.type!==$i?{minFilter:qn,magFilter:qn}:{};k.map!==null&&k.map.dispose(),k.map=new vn(s.x,s.y,q),k.map.texture.name=U.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let V=k.getViewportCount();for(let q=0;q<V;q++){let st=k.getViewport(q);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),C.viewport(o),k.updateMatrices(U,q),i=k.getFrustum(),v(E,T,k.camera,U,this.type)}k.isPointLightShadow!==!0&&this.type===$i&&_(k,T),k.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(b,w,A)};function _(S,E){let T=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new vn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,T,d,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,T,p,x,null)}function y(S,E,T,b){let w=null,A=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)w=A;else if(w=T.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let C=w.uuid,R=E.uuid,P=c[C];P===void 0&&(P={},c[C]=P);let I=P[R];I===void 0&&(I=w.clone(),P[R]=I,E.addEventListener("dispose",M)),w=I}if(w.visible=E.visible,w.wireframe=E.wireframe,b===$i?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=n.properties.get(w);C.light=T}return w}function v(S,E,T,b,w){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===$i)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let R=t.update(S),P=S.material;if(Array.isArray(P)){let I=R.groups;for(let L=0,U=I.length;L<U;L++){let k=I[L],B=P[k.materialIndex];if(B&&B.visible){let V=y(S,B,b,w);S.onBeforeShadow(n,S,E,T,R,V,k),n.renderBufferDirect(T,null,R,V,S,k),S.onAfterShadow(n,S,E,T,R,V,k)}}}else if(P.visible){let I=y(S,P,b,w);S.onBeforeShadow(n,S,E,T,R,I,null),n.renderBufferDirect(T,null,R,I,S,null),S.onAfterShadow(n,S,E,T,R,I,null)}}let C=S.children;for(let R=0,P=C.length;R<P;R++)v(C[R],E,T,b,w)}function M(S){S.target.removeEventListener("dispose",M);for(let T in c){let b=c[T],w=S.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var Av={[ul]:dl,[fl]:gl,[pl]:xl,[Lr]:ml,[dl]:ul,[gl]:fl,[xl]:pl,[ml]:Lr};function Cv(n,t){function e(){let X=!1,vt=new We,Et=null,Gt=new We(0,0,0,0);return{setMask:function(Mt){Et!==Mt&&!X&&(n.colorMask(Mt,Mt,Mt,Mt),Et=Mt)},setLocked:function(Mt){X=Mt},setClear:function(Mt,pt,Qt,ie,Ve){Ve===!0&&(Mt*=ie,pt*=ie,Qt*=ie),vt.set(Mt,pt,Qt,ie),Gt.equals(vt)===!1&&(n.clearColor(Mt,pt,Qt,ie),Gt.copy(vt))},reset:function(){X=!1,Et=null,Gt.set(-1,0,0,0)}}}function i(){let X=!1,vt=!1,Et=null,Gt=null,Mt=null;return{setReversed:function(pt){if(vt!==pt){let Qt=t.get("EXT_clip_control");pt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),vt=pt;let ie=Mt;Mt=null,this.setClear(ie)}},getReversed:function(){return vt},setTest:function(pt){pt?$(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(pt){Et!==pt&&!X&&(n.depthMask(pt),Et=pt)},setFunc:function(pt){if(vt&&(pt=Av[pt]),Gt!==pt){switch(pt){case ul:n.depthFunc(n.NEVER);break;case dl:n.depthFunc(n.ALWAYS);break;case fl:n.depthFunc(n.LESS);break;case Lr:n.depthFunc(n.LEQUAL);break;case pl:n.depthFunc(n.EQUAL);break;case ml:n.depthFunc(n.GEQUAL);break;case gl:n.depthFunc(n.GREATER);break;case xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Gt=pt}},setLocked:function(pt){X=pt},setClear:function(pt){Mt!==pt&&(vt&&(pt=1-pt),n.clearDepth(pt),Mt=pt)},reset:function(){X=!1,Et=null,Gt=null,Mt=null,vt=!1}}}function s(){let X=!1,vt=null,Et=null,Gt=null,Mt=null,pt=null,Qt=null,ie=null,Ve=null;return{setTest:function(Le){X||(Le?$(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(Le){vt!==Le&&!X&&(n.stencilMask(Le),vt=Le)},setFunc:function(Le,ht,Jt){(Et!==Le||Gt!==ht||Mt!==Jt)&&(n.stencilFunc(Le,ht,Jt),Et=Le,Gt=ht,Mt=Jt)},setOp:function(Le,ht,Jt){(pt!==Le||Qt!==ht||ie!==Jt)&&(n.stencilOp(Le,ht,Jt),pt=Le,Qt=ht,ie=Jt)},setLocked:function(Le){X=Le},setClear:function(Le){Ve!==Le&&(n.clearStencil(Le),Ve=Le)},reset:function(){X=!1,vt=null,Et=null,Gt=null,Mt=null,pt=null,Qt=null,ie=null,Ve=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],m=null,x=!1,g=null,f=null,_=null,y=null,v=null,M=null,S=null,E=new rt(0,0,0),T=0,b=!1,w=null,A=null,C=null,R=null,P=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,U=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(k)[1]),L=U>=1):k.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),L=U>=2);let B=null,V={},q=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),G=new We().fromArray(q),tt=new We().fromArray(st);function it(X,vt,Et,Gt){let Mt=new Uint8Array(4),pt=n.createTexture();n.bindTexture(X,pt),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<Et;Qt++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Gt,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(vt+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return pt}let W={};W[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(Lr),Dt(!1),Rt(md),$(n.CULL_FACE),Zt(Ts);function $(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function ft(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function mt(X,vt){return u[X]!==vt?(n.bindFramebuffer(X,vt),u[X]=vt,X===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=vt),X===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function Tt(X,vt){let Et=p,Gt=!1;if(X){Et=d.get(vt),Et===void 0&&(Et=[],d.set(vt,Et));let Mt=X.textures;if(Et.length!==Mt.length||Et[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Qt=Mt.length;pt<Qt;pt++)Et[pt]=n.COLOR_ATTACHMENT0+pt;Et.length=Mt.length,Gt=!0}}else Et[0]!==n.BACK&&(Et[0]=n.BACK,Gt=!0);Gt&&n.drawBuffers(Et)}function yt(X){return m!==X?(n.useProgram(X),m=X,!0):!1}let $t={[Zs]:n.FUNC_ADD,[t1]:n.FUNC_SUBTRACT,[e1]:n.FUNC_REVERSE_SUBTRACT};$t[n1]=n.MIN,$t[i1]=n.MAX;let z={[s1]:n.ZERO,[r1]:n.ONE,[o1]:n.SRC_COLOR,[Lc]:n.SRC_ALPHA,[d1]:n.SRC_ALPHA_SATURATE,[h1]:n.DST_COLOR,[c1]:n.DST_ALPHA,[a1]:n.ONE_MINUS_SRC_COLOR,[Dc]:n.ONE_MINUS_SRC_ALPHA,[u1]:n.ONE_MINUS_DST_COLOR,[l1]:n.ONE_MINUS_DST_ALPHA,[f1]:n.CONSTANT_COLOR,[p1]:n.ONE_MINUS_CONSTANT_COLOR,[m1]:n.CONSTANT_ALPHA,[g1]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(X,vt,Et,Gt,Mt,pt,Qt,ie,Ve,Le){if(X===Ts){x===!0&&(ft(n.BLEND),x=!1);return}if(x===!1&&($(n.BLEND),x=!0),X!==Qp){if(X!==g||Le!==b){if((f!==Zs||v!==Zs)&&(n.blendEquation(n.FUNC_ADD),f=Zs,v=Zs),Le)switch(X){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ni:n.blendFunc(n.ONE,n.ONE);break;case xd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ni:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}_=null,y=null,M=null,S=null,E.set(0,0,0),T=0,g=X,b=Le}return}Mt=Mt||vt,pt=pt||Et,Qt=Qt||Gt,(vt!==f||Mt!==v)&&(n.blendEquationSeparate($t[vt],$t[Mt]),f=vt,v=Mt),(Et!==_||Gt!==y||pt!==M||Qt!==S)&&(n.blendFuncSeparate(z[Et],z[Gt],z[pt],z[Qt]),_=Et,y=Gt,M=pt,S=Qt),(ie.equals(E)===!1||Ve!==T)&&(n.blendColor(ie.r,ie.g,ie.b,Ve),E.copy(ie),T=Ve),g=X,b=!1}function At(X,vt){X.side===Yn?ft(n.CULL_FACE):$(n.CULL_FACE);let Et=X.side===Bn;vt&&(Et=!Et),Dt(Et),X.blending===Ir&&X.transparent===!1?Zt(Ts):Zt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Gt=X.stencilWrite;a.setTest(Gt),Gt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Y(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(X){w!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),w=X)}function Rt(X){X!==jp?($(n.CULL_FACE),X!==A&&(X===md?n.cullFace(n.BACK):X===Jp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),A=X}function K(X){X!==C&&(L&&n.lineWidth(X),C=X)}function Y(X,vt,Et){X?($(n.POLYGON_OFFSET_FILL),(R!==vt||P!==Et)&&(n.polygonOffset(vt,Et),R=vt,P=Et)):ft(n.POLYGON_OFFSET_FILL)}function lt(X){X?$(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function Lt(X){X===void 0&&(X=n.TEXTURE0+I-1),B!==X&&(n.activeTexture(X),B=X)}function Vt(X,vt,Et){Et===void 0&&(B===null?Et=n.TEXTURE0+I-1:Et=B);let Gt=V[Et];Gt===void 0&&(Gt={type:void 0,texture:void 0},V[Et]=Gt),(Gt.type!==X||Gt.texture!==vt)&&(B!==Et&&(n.activeTexture(Et),B=Et),n.bindTexture(X,vt||W[X]),Gt.type=X,Gt.texture=vt)}function O(){let X=V[B];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function D(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function nt(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function dt(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Yt(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ht(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ct(X){G.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),G.copy(X))}function ne(X){tt.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),tt.copy(X))}function Pt(X,vt){let Et=c.get(vt);Et===void 0&&(Et=new WeakMap,c.set(vt,Et));let Gt=Et.get(X);Gt===void 0&&(Gt=n.getUniformBlockIndex(vt,X.name),Et.set(X,Gt))}function It(X,vt){let Gt=c.get(vt).get(X);l.get(vt)!==Gt&&(n.uniformBlockBinding(vt,Gt,X.__bindingPointIndex),l.set(vt,Gt))}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},B=null,V={},u={},d=new WeakMap,p=[],m=null,x=!1,g=null,f=null,_=null,y=null,v=null,M=null,S=null,E=new rt(0,0,0),T=0,b=!1,w=null,A=null,C=null,R=null,P=null,G.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:ft,bindFramebuffer:mt,drawBuffers:Tt,useProgram:yt,setBlending:Zt,setMaterial:At,setFlipSided:Dt,setCullFace:Rt,setLineWidth:K,setPolygonOffset:Y,setScissorTest:lt,activeTexture:Lt,bindTexture:Vt,unbindTexture:O,compressedTexImage2D:D,compressedTexImage3D:Z,texImage2D:Ht,texImage3D:xt,updateUBOMapping:Pt,uniformBlockBinding:It,texStorage2D:bt,texStorage3D:Xt,texSubImage2D:nt,texSubImage3D:dt,compressedTexSubImage2D:ot,compressedTexSubImage3D:Yt,scissor:Ct,viewport:ne,reset:te}}function Rv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(O,D){return p?new OffscreenCanvas(O,D):La("canvas")}function x(O,D,Z){let nt=1,dt=Vt(O);if((dt.width>Z||dt.height>Z)&&(nt=Z/Math.max(dt.width,dt.height)),nt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ot=Math.floor(nt*dt.width),Yt=Math.floor(nt*dt.height);u===void 0&&(u=m(ot,Yt));let bt=D?m(ot,Yt):u;return bt.width=ot,bt.height=Yt,bt.getContext("2d").drawImage(O,0,0,ot,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ot+"x"+Yt+")."),bt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),O;return O}function g(O){return O.generateMipmaps}function f(O){n.generateMipmap(O)}function _(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(O,D,Z,nt,dt=!1){if(O!==null){if(n[O]!==void 0)return n[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ot=D;if(D===n.RED&&(Z===n.FLOAT&&(ot=n.R32F),Z===n.HALF_FLOAT&&(ot=n.R16F),Z===n.UNSIGNED_BYTE&&(ot=n.R8)),D===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.R8UI),Z===n.UNSIGNED_SHORT&&(ot=n.R16UI),Z===n.UNSIGNED_INT&&(ot=n.R32UI),Z===n.BYTE&&(ot=n.R8I),Z===n.SHORT&&(ot=n.R16I),Z===n.INT&&(ot=n.R32I)),D===n.RG&&(Z===n.FLOAT&&(ot=n.RG32F),Z===n.HALF_FLOAT&&(ot=n.RG16F),Z===n.UNSIGNED_BYTE&&(ot=n.RG8)),D===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RG16UI),Z===n.UNSIGNED_INT&&(ot=n.RG32UI),Z===n.BYTE&&(ot=n.RG8I),Z===n.SHORT&&(ot=n.RG16I),Z===n.INT&&(ot=n.RG32I)),D===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),Z===n.UNSIGNED_INT&&(ot=n.RGB32UI),Z===n.BYTE&&(ot=n.RGB8I),Z===n.SHORT&&(ot=n.RGB16I),Z===n.INT&&(ot=n.RGB32I)),D===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ot=n.RGBA32UI),Z===n.BYTE&&(ot=n.RGBA8I),Z===n.SHORT&&(ot=n.RGBA16I),Z===n.INT&&(ot=n.RGBA32I)),D===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ot=n.R11F_G11F_B10F)),D===n.RGBA){let Yt=dt?Pa:Ie.getTransfer(nt);Z===n.FLOAT&&(ot=n.RGBA32F),Z===n.HALF_FLOAT&&(ot=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ot=Yt===ze?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(O,D){let Z;return O?D===null||D===ts||D===Yo?Z=n.DEPTH24_STENCIL8:D===Ni?Z=n.DEPTH32F_STENCIL8:D===Xo&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===ts||D===Yo?Z=n.DEPTH_COMPONENT24:D===Ni?Z=n.DEPTH_COMPONENT32F:D===Xo&&(Z=n.DEPTH_COMPONENT16),Z}function M(O,D){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==qn&&O.minFilter!==ti?Math.log2(Math.max(D.width,D.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?D.mipmaps.length:1}function S(O){let D=O.target;D.removeEventListener("dispose",S),T(D),D.isVideoTexture&&h.delete(D)}function E(O){let D=O.target;D.removeEventListener("dispose",E),w(D)}function T(O){let D=i.get(O);if(D.__webglInit===void 0)return;let Z=O.source,nt=d.get(Z);if(nt){let dt=nt[D.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&b(O),Object.keys(nt).length===0&&d.delete(Z)}i.remove(O)}function b(O){let D=i.get(O);n.deleteTexture(D.__webglTexture);let Z=O.source,nt=d.get(Z);delete nt[D.__cacheKey],o.memory.textures--}function w(O){let D=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(D.__webglFramebuffer[nt]))for(let dt=0;dt<D.__webglFramebuffer[nt].length;dt++)n.deleteFramebuffer(D.__webglFramebuffer[nt][dt]);else n.deleteFramebuffer(D.__webglFramebuffer[nt]);D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer[nt])}else{if(Array.isArray(D.__webglFramebuffer))for(let nt=0;nt<D.__webglFramebuffer.length;nt++)n.deleteFramebuffer(D.__webglFramebuffer[nt]);else n.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&n.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let nt=0;nt<D.__webglColorRenderbuffer.length;nt++)D.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(D.__webglColorRenderbuffer[nt]);D.__webglDepthRenderbuffer&&n.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let Z=O.textures;for(let nt=0,dt=Z.length;nt<dt;nt++){let ot=i.get(Z[nt]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),o.memory.textures--),i.remove(Z[nt])}i.remove(O)}let A=0;function C(){A=0}function R(){let O=A;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),A+=1,O}function P(O){let D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()}function I(O,D){let Z=i.get(O);if(O.isVideoTexture&&lt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&Z.__version!==O.version){let nt=O.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Z,O,D);return}}else O.isExternalTexture&&(Z.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+D)}function L(O,D){let Z=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Z.__version!==O.version){W(Z,O,D);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+D)}function U(O,D){let Z=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Z.__version!==O.version){W(Z,O,D);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+D)}function k(O,D){let Z=i.get(O);if(O.version>0&&Z.__version!==O.version){$(Z,O,D);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+D)}let B={[kc]:n.REPEAT,[Ks]:n.CLAMP_TO_EDGE,[Fc]:n.MIRRORED_REPEAT},V={[qn]:n.NEAREST,[E1]:n.NEAREST_MIPMAP_NEAREST,[n0]:n.NEAREST_MIPMAP_LINEAR,[ti]:n.LINEAR,[bl]:n.LINEAR_MIPMAP_NEAREST,[Qi]:n.LINEAR_MIPMAP_LINEAR},q={[P1]:n.NEVER,[U1]:n.ALWAYS,[I1]:n.LESS,[Ad]:n.LEQUAL,[L1]:n.EQUAL,[F1]:n.GEQUAL,[D1]:n.GREATER,[k1]:n.NOTEQUAL};function st(O,D){if(D.type===Ni&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===ti||D.magFilter===bl||D.magFilter===n0||D.magFilter===Qi||D.minFilter===ti||D.minFilter===bl||D.minFilter===n0||D.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,B[D.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,B[D.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,B[D.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,V[D.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,V[D.minFilter]),D.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,q[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===qn||D.minFilter!==n0&&D.minFilter!==Qi||D.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(O,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function G(O,D){let Z=!1;O.__webglInit===void 0&&(O.__webglInit=!0,D.addEventListener("dispose",S));let nt=D.source,dt=d.get(nt);dt===void 0&&(dt={},d.set(nt,dt));let ot=P(D);if(ot!==O.__cacheKey){dt[ot]===void 0&&(dt[ot]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),dt[ot].usedTimes++;let Yt=dt[O.__cacheKey];Yt!==void 0&&(dt[O.__cacheKey].usedTimes--,Yt.usedTimes===0&&b(D)),O.__cacheKey=ot,O.__webglTexture=dt[ot].texture}return Z}function tt(O,D,Z){return Math.floor(Math.floor(O/Z)/D)}function it(O,D,Z,nt){let ot=O.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,D.width,D.height,Z,nt,D.data);else{ot.sort((xt,Ct)=>xt.start-Ct.start);let Yt=0;for(let xt=1;xt<ot.length;xt++){let Ct=ot[Yt],ne=ot[xt],Pt=Ct.start+Ct.count,It=tt(ne.start,D.width,4),te=tt(Ct.start,D.width,4);ne.start<=Pt+1&&It===te&&tt(ne.start+ne.count-1,D.width,4)===It?Ct.count=Math.max(Ct.count,ne.start+ne.count-Ct.start):(++Yt,ot[Yt]=ne)}ot.length=Yt+1;let bt=n.getParameter(n.UNPACK_ROW_LENGTH),Xt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ht=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,D.width);for(let xt=0,Ct=ot.length;xt<Ct;xt++){let ne=ot[xt],Pt=Math.floor(ne.start/4),It=Math.ceil(ne.count/4),te=Pt%D.width,X=Math.floor(Pt/D.width),vt=It,Et=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,te),n.pixelStorei(n.UNPACK_SKIP_ROWS,X),e.texSubImage2D(n.TEXTURE_2D,0,te,X,vt,Et,Z,nt,D.data)}O.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,bt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ht)}}function W(O,D,Z){let nt=n.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),D.isData3DTexture&&(nt=n.TEXTURE_3D);let dt=G(O,D),ot=D.source;e.bindTexture(nt,O.__webglTexture,n.TEXTURE0+Z);let Yt=i.get(ot);if(ot.version!==Yt.__version||dt===!0){e.activeTexture(n.TEXTURE0+Z);let bt=Ie.getPrimaries(Ie.workingColorSpace),Xt=D.colorSpace===As?null:Ie.getPrimaries(D.colorSpace),Ht=D.colorSpace===As||bt===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let xt=x(D.image,!1,s.maxTextureSize);xt=Lt(D,xt);let Ct=r.convert(D.format,D.colorSpace),ne=r.convert(D.type),Pt=y(D.internalFormat,Ct,ne,D.colorSpace,D.isVideoTexture);st(nt,D);let It,te=D.mipmaps,X=D.isVideoTexture!==!0,vt=Yt.__version===void 0||dt===!0,Et=ot.dataReady,Gt=M(D,xt);if(D.isDepthTexture)Pt=v(D.format===Ko,D.type),vt&&(X?e.texStorage2D(n.TEXTURE_2D,1,Pt,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,Pt,xt.width,xt.height,0,Ct,ne,null));else if(D.isDataTexture)if(te.length>0){X&&vt&&e.texStorage2D(n.TEXTURE_2D,Gt,Pt,te[0].width,te[0].height);for(let Mt=0,pt=te.length;Mt<pt;Mt++)It=te[Mt],X?Et&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,It.width,It.height,Ct,ne,It.data):e.texImage2D(n.TEXTURE_2D,Mt,Pt,It.width,It.height,0,Ct,ne,It.data);D.generateMipmaps=!1}else X?(vt&&e.texStorage2D(n.TEXTURE_2D,Gt,Pt,xt.width,xt.height),Et&&it(D,xt,Ct,ne)):e.texImage2D(n.TEXTURE_2D,0,Pt,xt.width,xt.height,0,Ct,ne,xt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){X&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,Pt,te[0].width,te[0].height,xt.depth);for(let Mt=0,pt=te.length;Mt<pt;Mt++)if(It=te[Mt],D.format!==gi)if(Ct!==null)if(X){if(Et)if(D.layerUpdates.size>0){let Qt=Ud(It.width,It.height,D.format,D.type);for(let ie of D.layerUpdates){let Ve=It.data.subarray(ie*Qt/It.data.BYTES_PER_ELEMENT,(ie+1)*Qt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,ie,It.width,It.height,1,Ct,Ve)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,It.width,It.height,xt.depth,Ct,It.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,It.width,It.height,xt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,It.width,It.height,xt.depth,Ct,ne,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,It.width,It.height,xt.depth,0,Ct,ne,It.data)}else{X&&vt&&e.texStorage2D(n.TEXTURE_2D,Gt,Pt,te[0].width,te[0].height);for(let Mt=0,pt=te.length;Mt<pt;Mt++)It=te[Mt],D.format!==gi?Ct!==null?X?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,It.width,It.height,Ct,It.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,Pt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Et&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,It.width,It.height,Ct,ne,It.data):e.texImage2D(n.TEXTURE_2D,Mt,Pt,It.width,It.height,0,Ct,ne,It.data)}else if(D.isDataArrayTexture)if(X){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,Pt,xt.width,xt.height,xt.depth),Et)if(D.layerUpdates.size>0){let Mt=Ud(xt.width,xt.height,D.format,D.type);for(let pt of D.layerUpdates){let Qt=xt.data.subarray(pt*Mt/xt.data.BYTES_PER_ELEMENT,(pt+1)*Mt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pt,xt.width,xt.height,1,Ct,ne,Qt)}D.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ct,ne,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,xt.width,xt.height,xt.depth,0,Ct,ne,xt.data);else if(D.isData3DTexture)X?(vt&&e.texStorage3D(n.TEXTURE_3D,Gt,Pt,xt.width,xt.height,xt.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ct,ne,xt.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,xt.width,xt.height,xt.depth,0,Ct,ne,xt.data);else if(D.isFramebufferTexture){if(vt)if(X)e.texStorage2D(n.TEXTURE_2D,Gt,Pt,xt.width,xt.height);else{let Mt=xt.width,pt=xt.height;for(let Qt=0;Qt<Gt;Qt++)e.texImage2D(n.TEXTURE_2D,Qt,Pt,Mt,pt,0,Ct,ne,null),Mt>>=1,pt>>=1}}else if(te.length>0){if(X&&vt){let Mt=Vt(te[0]);e.texStorage2D(n.TEXTURE_2D,Gt,Pt,Mt.width,Mt.height)}for(let Mt=0,pt=te.length;Mt<pt;Mt++)It=te[Mt],X?Et&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Ct,ne,It):e.texImage2D(n.TEXTURE_2D,Mt,Pt,Ct,ne,It);D.generateMipmaps=!1}else if(X){if(vt){let Mt=Vt(xt);e.texStorage2D(n.TEXTURE_2D,Gt,Pt,Mt.width,Mt.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,ne,xt)}else e.texImage2D(n.TEXTURE_2D,0,Pt,Ct,ne,xt);g(D)&&f(nt),Yt.__version=ot.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function $(O,D,Z){if(D.image.length!==6)return;let nt=G(O,D),dt=D.source;e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+Z);let ot=i.get(dt);if(dt.version!==ot.__version||nt===!0){e.activeTexture(n.TEXTURE0+Z);let Yt=Ie.getPrimaries(Ie.workingColorSpace),bt=D.colorSpace===As?null:Ie.getPrimaries(D.colorSpace),Xt=D.colorSpace===As||Yt===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let Ht=D.isCompressedTexture||D.image[0].isCompressedTexture,xt=D.image[0]&&D.image[0].isDataTexture,Ct=[];for(let pt=0;pt<6;pt++)!Ht&&!xt?Ct[pt]=x(D.image[pt],!0,s.maxCubemapSize):Ct[pt]=xt?D.image[pt].image:D.image[pt],Ct[pt]=Lt(D,Ct[pt]);let ne=Ct[0],Pt=r.convert(D.format,D.colorSpace),It=r.convert(D.type),te=y(D.internalFormat,Pt,It,D.colorSpace),X=D.isVideoTexture!==!0,vt=ot.__version===void 0||nt===!0,Et=dt.dataReady,Gt=M(D,ne);st(n.TEXTURE_CUBE_MAP,D);let Mt;if(Ht){X&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,te,ne.width,ne.height);for(let pt=0;pt<6;pt++){Mt=Ct[pt].mipmaps;for(let Qt=0;Qt<Mt.length;Qt++){let ie=Mt[Qt];D.format!==gi?Pt!==null?X?Et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt,0,0,ie.width,ie.height,Pt,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt,te,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt,0,0,ie.width,ie.height,Pt,It,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt,te,ie.width,ie.height,0,Pt,It,ie.data)}}}else{if(Mt=D.mipmaps,X&&vt){Mt.length>0&&Gt++;let pt=Vt(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,te,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(xt){X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Ct[pt].width,Ct[pt].height,Pt,It,Ct[pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,te,Ct[pt].width,Ct[pt].height,0,Pt,It,Ct[pt].data);for(let Qt=0;Qt<Mt.length;Qt++){let Ve=Mt[Qt].image[pt].image;X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt+1,0,0,Ve.width,Ve.height,Pt,It,Ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt+1,te,Ve.width,Ve.height,0,Pt,It,Ve.data)}}else{X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Pt,It,Ct[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,te,Pt,It,Ct[pt]);for(let Qt=0;Qt<Mt.length;Qt++){let ie=Mt[Qt];X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt+1,0,0,Pt,It,ie.image[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt+1,te,Pt,It,ie.image[pt])}}}g(D)&&f(n.TEXTURE_CUBE_MAP),ot.__version=dt.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function ft(O,D,Z,nt,dt,ot){let Yt=r.convert(Z.format,Z.colorSpace),bt=r.convert(Z.type),Xt=y(Z.internalFormat,Yt,bt,Z.colorSpace),Ht=i.get(D),xt=i.get(Z);if(xt.__renderTarget=D,!Ht.__hasExternalTextures){let Ct=Math.max(1,D.width>>ot),ne=Math.max(1,D.height>>ot);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,ot,Xt,Ct,ne,D.depth,0,Yt,bt,null):e.texImage2D(dt,ot,Xt,Ct,ne,0,Yt,bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,O),Y(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,dt,xt.__webglTexture,0,K(D)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,dt,xt.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(O,D,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,O),D.depthBuffer){let nt=D.depthTexture,dt=nt&&nt.isDepthTexture?nt.type:null,ot=v(D.stencilBuffer,dt),Yt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=K(D);Y(D)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,ot,D.width,D.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,ot,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,ot,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Yt,n.RENDERBUFFER,O)}else{let nt=D.textures;for(let dt=0;dt<nt.length;dt++){let ot=nt[dt],Yt=r.convert(ot.format,ot.colorSpace),bt=r.convert(ot.type),Xt=y(ot.internalFormat,Yt,bt,ot.colorSpace),Ht=K(D);Z&&Y(D)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,Xt,D.width,D.height):Y(D)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht,Xt,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,Xt,D.width,D.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Tt(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,O),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(D.depthTexture);nt.__renderTarget=D,(!nt.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),I(D.depthTexture,0);let dt=nt.__webglTexture,ot=K(D);if(D.depthTexture.format===Fo)Y(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0);else if(D.depthTexture.format===Ko)Y(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function yt(O){let D=i.get(O),Z=O.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==O.depthTexture){let nt=O.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),nt){let dt=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,nt.removeEventListener("dispose",dt)};nt.addEventListener("dispose",dt),D.__depthDisposeCallback=dt}D.__boundDepthTexture=nt}if(O.depthTexture&&!D.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let nt=O.texture.mipmaps;nt&&nt.length>0?Tt(D.__webglFramebuffer[0],O):Tt(D.__webglFramebuffer,O)}else if(Z){D.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[nt]),D.__webglDepthbuffer[nt]===void 0)D.__webglDepthbuffer[nt]=n.createRenderbuffer(),mt(D.__webglDepthbuffer[nt],O,!1);else{let dt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=D.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,ot)}}else{let nt=O.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=n.createRenderbuffer(),mt(D.__webglDepthbuffer,O,!1);else{let dt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=D.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,ot)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(O,D,Z){let nt=i.get(O);D!==void 0&&ft(nt.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&yt(O)}function z(O){let D=O.texture,Z=i.get(O),nt=i.get(D);O.addEventListener("dispose",E);let dt=O.textures,ot=O.isWebGLCubeRenderTarget===!0,Yt=dt.length>1;if(Yt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=D.version,o.memory.textures++),ot){Z.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer[bt]=[];for(let Xt=0;Xt<D.mipmaps.length;Xt++)Z.__webglFramebuffer[bt][Xt]=n.createFramebuffer()}else Z.__webglFramebuffer[bt]=n.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer=[];for(let bt=0;bt<D.mipmaps.length;bt++)Z.__webglFramebuffer[bt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Yt)for(let bt=0,Xt=dt.length;bt<Xt;bt++){let Ht=i.get(dt[bt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&Y(O)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let bt=0;bt<dt.length;bt++){let Xt=dt[bt];Z.__webglColorRenderbuffer[bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[bt]);let Ht=r.convert(Xt.format,Xt.colorSpace),xt=r.convert(Xt.type),Ct=y(Xt.internalFormat,Ht,xt,Xt.colorSpace,O.isXRRenderTarget===!0),ne=K(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,Ct,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(Z.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),st(n.TEXTURE_CUBE_MAP,D);for(let bt=0;bt<6;bt++)if(D.mipmaps&&D.mipmaps.length>0)for(let Xt=0;Xt<D.mipmaps.length;Xt++)ft(Z.__webglFramebuffer[bt][Xt],O,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Xt);else ft(Z.__webglFramebuffer[bt],O,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(D)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Yt){for(let bt=0,Xt=dt.length;bt<Xt;bt++){let Ht=dt[bt],xt=i.get(Ht),Ct=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ct=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,xt.__webglTexture),st(Ct,Ht),ft(Z.__webglFramebuffer,O,Ht,n.COLOR_ATTACHMENT0+bt,Ct,0),g(Ht)&&f(Ct)}e.unbindTexture()}else{let bt=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(bt=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,nt.__webglTexture),st(bt,D),D.mipmaps&&D.mipmaps.length>0)for(let Xt=0;Xt<D.mipmaps.length;Xt++)ft(Z.__webglFramebuffer[Xt],O,D,n.COLOR_ATTACHMENT0,bt,Xt);else ft(Z.__webglFramebuffer,O,D,n.COLOR_ATTACHMENT0,bt,0);g(D)&&f(bt),e.unbindTexture()}O.depthBuffer&&yt(O)}function Zt(O){let D=O.textures;for(let Z=0,nt=D.length;Z<nt;Z++){let dt=D[Z];if(g(dt)){let ot=_(O),Yt=i.get(dt).__webglTexture;e.bindTexture(ot,Yt),f(ot),e.unbindTexture()}}}let At=[],Dt=[];function Rt(O){if(O.samples>0){if(Y(O)===!1){let D=O.textures,Z=O.width,nt=O.height,dt=n.COLOR_BUFFER_BIT,ot=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=i.get(O),bt=D.length>1;if(bt)for(let Ht=0;Ht<D.length;Ht++)e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer);let Xt=O.texture.mipmaps;Xt&&Xt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Ht=0;Ht<D.length;Ht++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),bt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[Ht]);let xt=i.get(D[Ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xt,0)}n.blitFramebuffer(0,0,Z,nt,0,0,Z,nt,dt,n.NEAREST),l===!0&&(At.length=0,Dt.length=0,At.push(n.COLOR_ATTACHMENT0+Ht),O.depthBuffer&&O.resolveDepthBuffer===!1&&(At.push(ot),Dt.push(ot),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Dt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),bt)for(let Ht=0;Ht<D.length;Ht++){e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[Ht]);let xt=i.get(D[Ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,xt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let D=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[D])}}}function K(O){return Math.min(s.maxSamples,O.samples)}function Y(O){let D=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function lt(O){let D=o.render.frame;h.get(O)!==D&&(h.set(O,D),O.update())}function Lt(O,D){let Z=O.colorSpace,nt=O.format,dt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||Z!==Dr&&Z!==As&&(Ie.getTransfer(Z)===ze?(nt!==gi||dt!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),D}function Vt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=I,this.setTexture2DArray=L,this.setTexture3D=U,this.setTextureCube=k,this.rebindTextures=$t,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Y}function Pv(n,t){function e(i,s=As){let r,o=Ie.getTransfer(s);if(i===Ui)return n.UNSIGNED_BYTE;if(i===Sl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Md)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_d)return n.BYTE;if(i===bd)return n.SHORT;if(i===Xo)return n.UNSIGNED_SHORT;if(i===Ml)return n.INT;if(i===ts)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===qo)return n.HALF_FLOAT;if(i===wd)return n.ALPHA;if(i===Td)return n.RGB;if(i===gi)return n.RGBA;if(i===Fo)return n.DEPTH_COMPONENT;if(i===Ko)return n.DEPTH_STENCIL;if(i===Zo)return n.RED;if(i===Tl)return n.RED_INTEGER;if(i===Ed)return n.RG;if(i===El)return n.RG_INTEGER;if(i===Al)return n.RGBA_INTEGER;if(i===i0||i===s0||i===r0||i===o0)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===i0)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===s0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===r0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===o0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===i0)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===s0)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===r0)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===o0)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cl||i===Rl||i===Pl||i===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Dl||i===kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ll||i===Dl)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Fl||i===Ul||i===Nl||i===Ol||i===zl||i===Bl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ul)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ol)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zl||i===jl||i===Jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zl)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$l||i===Ql||i===th||i===eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===th)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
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

}`,Zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new he({vertexShader:Iv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jd=class extends ji{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,x=typeof XRWebGLBinding<"u",g=new Zd,f={},_=e.getContextAttributes(),y=null,v=null,M=[],S=[],E=new Ut,T=null,b=new yn;b.viewport=new We;let w=new yn;w.viewport=new We;let A=[b,w],C=new hl,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let $=M[W];return $===void 0&&($=new Bo,M[W]=$),$.getTargetRaySpace()},this.getControllerGrip=function(W){let $=M[W];return $===void 0&&($=new Bo,M[W]=$),$.getGripSpace()},this.getHand=function(W){let $=M[W];return $===void 0&&($=new Bo,M[W]=$),$.getHandSpace()};function I(W){let $=S.indexOf(W.inputSource);if($===-1)return;let ft=M[$];ft!==void 0&&(ft.update(W.inputSource,W.frame,c||o),ft.dispatchEvent({type:W.type,data:W.inputSource}))}function L(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",U);for(let W=0;W<M.length;W++){let $=S[W];$!==null&&(S[W]=null,M[W].disconnect($))}R=null,P=null,g.reset();for(let W in f)delete f[W];t.setRenderTarget(y),p=null,d=null,u=null,s=null,v=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",L),s.addEventListener("inputsourceschange",U),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,mt=null,Tt=null;_.depth&&(Tt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=_.stencil?Ko:Fo,mt=_.stencil?Yo:ts);let yt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new vn(d.textureWidth,d.textureHeight,{format:gi,type:Ui,depthTexture:new Or(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ft={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new vn(p.framebufferWidth,p.framebufferHeight,{format:gi,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(W){for(let $=0;$<W.removed.length;$++){let ft=W.removed[$],mt=S.indexOf(ft);mt>=0&&(S[mt]=null,M[mt].disconnect(ft))}for(let $=0;$<W.added.length;$++){let ft=W.added[$],mt=S.indexOf(ft);if(mt===-1){for(let yt=0;yt<M.length;yt++)if(yt>=S.length){S.push(ft),mt=yt;break}else if(S[yt]===null){S[yt]=ft,mt=yt;break}if(mt===-1)break}let Tt=M[mt];Tt&&Tt.connect(ft)}}let k=new F,B=new F;function V(W,$,ft){k.setFromMatrixPosition($.matrixWorld),B.setFromMatrixPosition(ft.matrixWorld);let mt=k.distanceTo(B),Tt=$.projectionMatrix.elements,yt=ft.projectionMatrix.elements,$t=Tt[14]/(Tt[10]-1),z=Tt[14]/(Tt[10]+1),Zt=(Tt[9]+1)/Tt[5],At=(Tt[9]-1)/Tt[5],Dt=(Tt[8]-1)/Tt[0],Rt=(yt[8]+1)/yt[0],K=$t*Dt,Y=$t*Rt,lt=mt/(-Dt+Rt),Lt=lt*-Dt;if($.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Lt),W.translateZ(lt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Tt[10]===-1)W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Vt=$t+lt,O=z+lt,D=K-Lt,Z=Y+(mt-Lt),nt=Zt*z/O*Vt,dt=At*z/O*Vt;W.projectionMatrix.makePerspective(D,Z,nt,dt,Vt,O),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function q(W,$){$===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices($.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let $=W.near,ft=W.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(ft=g.depthFar)),C.near=w.near=b.near=$,C.far=w.far=b.far=ft,(R!==C.near||P!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,P=C.far),C.layers.mask=W.layers.mask|6,b.layers.mask=C.layers.mask&3,w.layers.mask=C.layers.mask&5;let mt=W.parent,Tt=C.cameras;q(C,mt);for(let yt=0;yt<Tt.length;yt++)q(Tt[yt],mt);Tt.length===2?V(C,b,w):C.projectionMatrix.copy(b.projectionMatrix),st(W,C,mt)};function st(W,$,ft){ft===null?W.matrix.copy($.matrixWorld):(W.matrix.copy(ft.matrixWorld),W.matrix.invert(),W.matrix.multiply($.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Uo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(W){return f[W]};let G=null;function tt(W,$){if(h=$.getViewerPose(c||o),m=$,h!==null){let ft=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let mt=!1;ft.length!==C.cameras.length&&(C.cameras.length=0,mt=!0);for(let z=0;z<ft.length;z++){let Zt=ft[z],At=null;if(p!==null)At=p.getViewport(Zt);else{let Rt=u.getViewSubImage(d,Zt);At=Rt.viewport,z===0&&(t.setRenderTargetTextures(v,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(v))}let Dt=A[z];Dt===void 0&&(Dt=new yn,Dt.layers.enable(z),Dt.viewport=new We,A[z]=Dt),Dt.matrix.fromArray(Zt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Zt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(At.x,At.y,At.width,At.height),z===0&&(C.matrix.copy(Dt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),mt===!0&&C.cameras.push(Dt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let z=u.getDepthInformation(ft[0]);z&&z.isValid&&z.texture&&g.init(z,s.renderState)}if(Tt&&Tt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let z=0;z<ft.length;z++){let Zt=ft[z].camera;if(Zt){let At=f[Zt];At||(At=new Va,f[Zt]=At);let Dt=u.getCameraImage(Zt);At.sourceTexture=Dt}}}}for(let ft=0;ft<M.length;ft++){let mt=S[ft],Tt=M[ft];mt!==null&&Tt!==void 0&&Tt.update(mt,$,c||o)}G&&G(W,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),m=null}let it=new um;it.setAnimationLoop(tt),this.setAnimationLoop=function(W){G=W},this.dispose=function(){}}},qr=new di,Dv=new de;function kv(n,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Ld(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,_,y,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,v)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),x(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,_,y):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Bn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Bn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let _=t.get(f),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,qr.copy(v),qr.x*=-1,qr.y*=-1,qr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),g.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(qr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,_,y){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*_,g.scale.value=y*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,_){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Bn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let _=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(m(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",g));let M=y.program;i.updateUBOMapping(_,M);let S=t.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function h(_){let y=u();_.__bindingPointIndex=y;let v=n.createBuffer(),M=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=s[_.id],v=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,E=v.length;S<E;S++){let T=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,w=T.length;b<w;b++){let A=T[b];if(p(A,S,b,M)===!0){let C=A.__offset,R=Array.isArray(A.value)?A.value:[A.value],P=0;for(let I=0;I<R.length;I++){let L=R[I],U=x(L);typeof L=="number"||typeof L=="boolean"?(A.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,C+P,A.__data)):L.isMatrix3?(A.__data[0]=L.elements[0],A.__data[1]=L.elements[1],A.__data[2]=L.elements[2],A.__data[3]=0,A.__data[4]=L.elements[3],A.__data[5]=L.elements[4],A.__data[6]=L.elements[5],A.__data[7]=0,A.__data[8]=L.elements[6],A.__data[9]=L.elements[7],A.__data[10]=L.elements[8],A.__data[11]=0):(L.toArray(A.__data,P),P+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,y,v,M){let S=_.value,E=y+"_"+v;if(M[E]===void 0)return typeof S=="number"||typeof S=="boolean"?M[E]=S:M[E]=S.clone(),!0;{let T=M[E];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return M[E]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function m(_){let y=_.uniforms,v=0,M=16;for(let E=0,T=y.length;E<T;E++){let b=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,A=b.length;w<A;w++){let C=b[w],R=Array.isArray(C.value)?C.value:[C.value];for(let P=0,I=R.length;P<I;P++){let L=R[P],U=x(L),k=v%M,B=k%U.boundary,V=k+B;v+=B,V!==0&&M-V<U.storage&&(v+=M-V),C.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=U.storage}}}let S=v%M;return S>0&&(v+=M-S),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var ah=class{constructor(t={}){let{canvas:e=N1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,f=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=Nn;let S=0,E=0,T=null,b=-1,w=null,A=new We,C=new We,R=null,P=new rt(0),I=0,L=e.width,U=e.height,k=1,B=null,V=null,q=new We(0,0,L,U),st=new We(0,0,L,U),G=!1,tt=new Js,it=!1,W=!1,$=new de,ft=new F,mt=new We,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function $t(){return T===null?k:1}let z=i;function Zt(N,j){return e.getContext(N,j)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),z===null){let j="webgl2";if(z=Zt(j,N),z===null)throw Zt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let At,Dt,Rt,K,Y,lt,Lt,Vt,O,D,Z,nt,dt,ot,Yt,bt,Xt,Ht,xt,Ct,ne,Pt,It,te;function X(){At=new Q6(z),At.init(),Pt=new Pv(z,At),Dt=new q6(z,At,t,Pt),Rt=new Cv(z,At),Dt.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),K=new ny(z),Y=new mv,lt=new Rv(z,At,Rt,Y,Dt,Pt,K),Lt=new K6(v),Vt=new $6(v),O=new c5(z),It=new W6(z,O),D=new ty(z,O,K,It),Z=new sy(z,D,O,K),xt=new iy(z,Dt,lt),bt=new Y6(Y),nt=new pv(v,Lt,Vt,At,Dt,It,bt),dt=new kv(v,Y),ot=new xv,Yt=new Sv(At),Ht=new G6(v,Lt,Vt,Rt,Z,p,l),Xt=new Ev(v,Z,Dt),te=new Fv(z,K,Dt,Rt),Ct=new X6(z,At,K),ne=new ey(z,At,K),K.programs=nt.programs,v.capabilities=Dt,v.extensions=At,v.properties=Y,v.renderLists=ot,v.shadowMap=Xt,v.state=Rt,v.info=K}X();let vt=new jd(v,z);this.xr=vt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let N=At.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=At.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(N){N!==void 0&&(k=N,this.setSize(L,U,!1))},this.getSize=function(N){return N.set(L,U)},this.setSize=function(N,j,et=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=N,U=j,e.width=Math.floor(N*k),e.height=Math.floor(j*k),et===!0&&(e.style.width=N+"px",e.style.height=j+"px"),this.setViewport(0,0,N,j)},this.getDrawingBufferSize=function(N){return N.set(L*k,U*k).floor()},this.setDrawingBufferSize=function(N,j,et){L=N,U=j,k=et,e.width=Math.floor(N*et),e.height=Math.floor(j*et),this.setViewport(0,0,N,j)},this.getCurrentViewport=function(N){return N.copy(A)},this.getViewport=function(N){return N.copy(q)},this.setViewport=function(N,j,et,Q){N.isVector4?q.set(N.x,N.y,N.z,N.w):q.set(N,j,et,Q),Rt.viewport(A.copy(q).multiplyScalar(k).round())},this.getScissor=function(N){return N.copy(st)},this.setScissor=function(N,j,et,Q){N.isVector4?st.set(N.x,N.y,N.z,N.w):st.set(N,j,et,Q),Rt.scissor(C.copy(st).multiplyScalar(k).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(N){Rt.setScissorTest(G=N)},this.setOpaqueSort=function(N){B=N},this.setTransparentSort=function(N){V=N},this.getClearColor=function(N){return N.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(N=!0,j=!0,et=!0){let Q=0;if(N){let J=!1;if(T!==null){let St=T.texture.format;J=St===Al||St===El||St===Tl}if(J){let St=T.texture.type,Nt=St===Ui||St===ts||St===Xo||St===Yo||St===Sl||St===wl,ut=Ht.getClearColor(),ct=Ht.getClearAlpha(),kt=ut.r,wt=ut.g,gt=ut.b;Nt?(m[0]=kt,m[1]=wt,m[2]=gt,m[3]=ct,z.clearBufferuiv(z.COLOR,0,m)):(x[0]=kt,x[1]=wt,x[2]=gt,x[3]=ct,z.clearBufferiv(z.COLOR,0,x))}else Q|=z.COLOR_BUFFER_BIT}j&&(Q|=z.DEPTH_BUFFER_BIT),et&&(Q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ht.dispose(),ot.dispose(),Yt.dispose(),Y.dispose(),Lt.dispose(),Vt.dispose(),Z.dispose(),It.dispose(),te.dispose(),nt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Jt),vt.removeEventListener("sessionend",oe),ye.stop()};function Et(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let N=K.autoReset,j=Xt.enabled,et=Xt.autoUpdate,Q=Xt.needsUpdate,J=Xt.type;X(),K.autoReset=N,Xt.enabled=j,Xt.autoUpdate=et,Xt.needsUpdate=Q,Xt.type=J}function Mt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function pt(N){let j=N.target;j.removeEventListener("dispose",pt),Qt(j)}function Qt(N){ie(N),Y.remove(N)}function ie(N){let j=Y.get(N).programs;j!==void 0&&(j.forEach(function(et){nt.releaseProgram(et)}),N.isShaderMaterial&&nt.releaseShaderCache(N))}this.renderBufferDirect=function(N,j,et,Q,J,St){j===null&&(j=Tt);let Nt=J.isMesh&&J.matrixWorld.determinant()<0,ut=ln(N,j,et,Q,J);Rt.setMaterial(Q,Nt);let ct=et.index,kt=1;if(Q.wireframe===!0){if(ct=D.getWireframeAttribute(et),ct===void 0)return;kt=2}let wt=et.drawRange,gt=et.attributes.position,jt=wt.start*kt,Kt=(wt.start+wt.count)*kt;St!==null&&(jt=Math.max(jt,St.start*kt),Kt=Math.min(Kt,(St.start+St.count)*kt)),ct!==null?(jt=Math.max(jt,0),Kt=Math.min(Kt,ct.count)):gt!=null&&(jt=Math.max(jt,0),Kt=Math.min(Kt,gt.count));let ce=Kt-jt;if(ce<0||ce===1/0)return;It.setup(J,Q,ut,et,ct);let qt,Ot=Ct;if(ct!==null&&(qt=O.get(ct),Ot=ne,Ot.setIndex(qt)),J.isMesh)Q.wireframe===!0?(Rt.setLineWidth(Q.wireframeLinewidth*$t()),Ot.setMode(z.LINES)):Ot.setMode(z.TRIANGLES);else if(J.isLine){let Ft=Q.linewidth;Ft===void 0&&(Ft=1),Rt.setLineWidth(Ft*$t()),J.isLineSegments?Ot.setMode(z.LINES):J.isLineLoop?Ot.setMode(z.LINE_LOOP):Ot.setMode(z.LINE_STRIP)}else J.isPoints?Ot.setMode(z.POINTS):J.isSprite&&Ot.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)No("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ot.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))Ot.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ft=J._multiDrawStarts,se=J._multiDrawCounts,re=J._multiDrawCount,De=ct?O.get(ct).bytesPerElement:1,Qe=Y.get(Q).currentProgram.getUniforms();for(let me=0;me<re;me++)Qe.setValue(z,"_gl_DrawID",me),Ot.render(Ft[me]/De,se[me])}else if(J.isInstancedMesh)Ot.renderInstances(jt,ce,J.count);else if(et.isInstancedBufferGeometry){let Ft=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,se=Math.min(et.instanceCount,Ft);Ot.renderInstances(jt,ce,se)}else Ot.render(jt,ce)};function Ve(N,j,et){N.transparent===!0&&N.side===Yn&&N.forceSinglePass===!1?(N.side=Bn,N.needsUpdate=!0,cn(N,j,et),N.side=bs,N.needsUpdate=!0,cn(N,j,et),N.side=Yn):cn(N,j,et)}this.compile=function(N,j,et=null){et===null&&(et=N),f=Yt.get(et),f.init(j),y.push(f),et.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),N!==et&&N.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),f.setupLights();let Q=new Set;return N.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let St=J.material;if(St)if(Array.isArray(St))for(let Nt=0;Nt<St.length;Nt++){let ut=St[Nt];Ve(ut,et,J),Q.add(ut)}else Ve(St,et,J),Q.add(St)}),f=y.pop(),Q},this.compileAsync=function(N,j,et=null){let Q=this.compile(N,j,et);return new Promise(J=>{function St(){if(Q.forEach(function(Nt){Y.get(Nt).currentProgram.isReady()&&Q.delete(Nt)}),Q.size===0){J(N);return}setTimeout(St,10)}At.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Le=null;function ht(N){Le&&Le(N)}function Jt(){ye.stop()}function oe(){ye.start()}let ye=new um;ye.setAnimationLoop(ht),typeof self<"u"&&ye.setContext(self),this.setAnimationLoop=function(N){Le=N,vt.setAnimationLoop(N),N===null?ye.stop():ye.start()},vt.addEventListener("sessionstart",Jt),vt.addEventListener("sessionend",oe),this.render=function(N,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(j),j=vt.getCamera()),N.isScene===!0&&N.onBeforeRender(v,N,j,T),f=Yt.get(N,y.length),f.init(j),y.push(f),$.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),tt.setFromProjectionMatrix($,Li,j.reversedDepth),W=this.localClippingEnabled,it=bt.init(this.clippingPlanes,W),g=ot.get(N,_.length),g.init(),_.push(g),vt.enabled===!0&&vt.isPresenting===!0){let St=v.xr.getDepthSensingMesh();St!==null&&Ae(St,j,-1/0,v.sortObjects)}Ae(N,j,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(B,V),yt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,yt&&Ht.addToRenderList(g,N),this.info.render.frame++,it===!0&&bt.beginShadows();let et=f.state.shadowsArray;Xt.render(et,N,j),it===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=g.opaque,J=g.transmissive;if(f.setupLights(),j.isArrayCamera){let St=j.cameras;if(J.length>0)for(let Nt=0,ut=St.length;Nt<ut;Nt++){let ct=St[Nt];Se(Q,J,N,ct)}yt&&Ht.render(N);for(let Nt=0,ut=St.length;Nt<ut;Nt++){let ct=St[Nt];He(g,N,ct,ct.viewport)}}else J.length>0&&Se(Q,J,N,j),yt&&Ht.render(N),He(g,N,j);T!==null&&E===0&&(lt.updateMultisampleRenderTarget(T),lt.updateRenderTargetMipmap(T)),N.isScene===!0&&N.onAfterRender(v,N,j),It.resetDefaultState(),b=-1,w=null,y.pop(),y.length>0?(f=y[y.length-1],it===!0&&bt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Ae(N,j,et,Q){if(N.visible===!1)return;if(N.layers.test(j.layers)){if(N.isGroup)et=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(j);else if(N.isLight)f.pushLight(N),N.castShadow&&f.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||tt.intersectsSprite(N)){Q&&mt.setFromMatrixPosition(N.matrixWorld).applyMatrix4($);let Nt=Z.update(N),ut=N.material;ut.visible&&g.push(N,Nt,ut,et,mt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||tt.intersectsObject(N))){let Nt=Z.update(N),ut=N.material;if(Q&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),mt.copy(N.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),mt.copy(Nt.boundingSphere.center)),mt.applyMatrix4(N.matrixWorld).applyMatrix4($)),Array.isArray(ut)){let ct=Nt.groups;for(let kt=0,wt=ct.length;kt<wt;kt++){let gt=ct[kt],jt=ut[gt.materialIndex];jt&&jt.visible&&g.push(N,Nt,jt,et,mt.z,gt)}}else ut.visible&&g.push(N,Nt,ut,et,mt.z,null)}}let St=N.children;for(let Nt=0,ut=St.length;Nt<ut;Nt++)Ae(St[Nt],j,et,Q)}function He(N,j,et,Q){let J=N.opaque,St=N.transmissive,Nt=N.transparent;f.setupLightsView(et),it===!0&&bt.setGlobalState(v.clippingPlanes,et),Q&&Rt.viewport(A.copy(Q)),J.length>0&&Ce(J,j,et),St.length>0&&Ce(St,j,et),Nt.length>0&&Ce(Nt,j,et),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Se(N,j,et,Q){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Q.id]===void 0&&(f.state.transmissionRenderTarget[Q.id]=new vn(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?qo:Ui,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));let St=f.state.transmissionRenderTarget[Q.id],Nt=Q.viewport||A;St.setSize(Nt.z*v.transmissionResolutionScale,Nt.w*v.transmissionResolutionScale);let ut=v.getRenderTarget(),ct=v.getActiveCubeFace(),kt=v.getActiveMipmapLevel();v.setRenderTarget(St),v.getClearColor(P),I=v.getClearAlpha(),I<1&&v.setClearColor(16777215,.5),v.clear(),yt&&Ht.render(et);let wt=v.toneMapping;v.toneMapping=Es;let gt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),f.setupLightsView(Q),it===!0&&bt.setGlobalState(v.clippingPlanes,Q),Ce(N,et,Q),lt.updateMultisampleRenderTarget(St),lt.updateRenderTargetMipmap(St),At.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Kt=0,ce=j.length;Kt<ce;Kt++){let qt=j[Kt],Ot=qt.object,Ft=qt.geometry,se=qt.material,re=qt.group;if(se.side===Yn&&Ot.layers.test(Q.layers)){let De=se.side;se.side=Bn,se.needsUpdate=!0,Ye(Ot,et,Q,Ft,se,re),se.side=De,se.needsUpdate=!0,jt=!0}}jt===!0&&(lt.updateMultisampleRenderTarget(St),lt.updateRenderTargetMipmap(St))}v.setRenderTarget(ut,ct,kt),v.setClearColor(P,I),gt!==void 0&&(Q.viewport=gt),v.toneMapping=wt}function Ce(N,j,et){let Q=j.isScene===!0?j.overrideMaterial:null;for(let J=0,St=N.length;J<St;J++){let Nt=N[J],ut=Nt.object,ct=Nt.geometry,kt=Nt.group,wt=Nt.material;wt.allowOverride===!0&&Q!==null&&(wt=Q),ut.layers.test(et.layers)&&Ye(ut,j,et,ct,wt,kt)}}function Ye(N,j,et,Q,J,St){N.onBeforeRender(v,j,et,Q,J,St),N.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),J.onBeforeRender(v,j,et,Q,N,St),J.transparent===!0&&J.side===Yn&&J.forceSinglePass===!1?(J.side=Bn,J.needsUpdate=!0,v.renderBufferDirect(et,j,Q,J,N,St),J.side=bs,J.needsUpdate=!0,v.renderBufferDirect(et,j,Q,J,N,St),J.side=Yn):v.renderBufferDirect(et,j,Q,J,N,St),N.onAfterRender(v,j,et,Q,J,St)}function cn(N,j,et){j.isScene!==!0&&(j=Tt);let Q=Y.get(N),J=f.state.lights,St=f.state.shadowsArray,Nt=J.state.version,ut=nt.getParameters(N,J.state,St,j,et),ct=nt.getProgramCacheKey(ut),kt=Q.programs;Q.environment=N.isMeshStandardMaterial?j.environment:null,Q.fog=j.fog,Q.envMap=(N.isMeshStandardMaterial?Vt:Lt).get(N.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&N.envMap===null?j.environmentRotation:N.envMapRotation,kt===void 0&&(N.addEventListener("dispose",pt),kt=new Map,Q.programs=kt);let wt=kt.get(ct);if(wt!==void 0){if(Q.currentProgram===wt&&Q.lightsStateVersion===Nt)return we(N,ut),wt}else ut.uniforms=nt.getUniforms(N),N.onBeforeCompile(ut,v),wt=nt.acquireProgram(ut,ct),kt.set(ct,wt),Q.uniforms=ut.uniforms;let gt=Q.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(gt.clippingPlanes=bt.uniform),we(N,ut),Q.needsLights=Ke(N),Q.lightsStateVersion=Nt,Q.needsLights&&(gt.ambientLightColor.value=J.state.ambient,gt.lightProbe.value=J.state.probe,gt.directionalLights.value=J.state.directional,gt.directionalLightShadows.value=J.state.directionalShadow,gt.spotLights.value=J.state.spot,gt.spotLightShadows.value=J.state.spotShadow,gt.rectAreaLights.value=J.state.rectArea,gt.ltc_1.value=J.state.rectAreaLTC1,gt.ltc_2.value=J.state.rectAreaLTC2,gt.pointLights.value=J.state.point,gt.pointLightShadows.value=J.state.pointShadow,gt.hemisphereLights.value=J.state.hemi,gt.directionalShadowMap.value=J.state.directionalShadowMap,gt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,gt.spotShadowMap.value=J.state.spotShadowMap,gt.spotLightMatrix.value=J.state.spotLightMatrix,gt.spotLightMap.value=J.state.spotLightMap,gt.pointShadowMap.value=J.state.pointShadowMap,gt.pointShadowMatrix.value=J.state.pointShadowMatrix),Q.currentProgram=wt,Q.uniformsList=null,wt}function ue(N){if(N.uniformsList===null){let j=N.currentProgram.getUniforms();N.uniformsList=$o.seqWithValue(j.seq,N.uniforms)}return N.uniformsList}function we(N,j){let et=Y.get(N);et.outputColorSpace=j.outputColorSpace,et.batching=j.batching,et.batchingColor=j.batchingColor,et.instancing=j.instancing,et.instancingColor=j.instancingColor,et.instancingMorph=j.instancingMorph,et.skinning=j.skinning,et.morphTargets=j.morphTargets,et.morphNormals=j.morphNormals,et.morphColors=j.morphColors,et.morphTargetsCount=j.morphTargetsCount,et.numClippingPlanes=j.numClippingPlanes,et.numIntersection=j.numClipIntersection,et.vertexAlphas=j.vertexAlphas,et.vertexTangents=j.vertexTangents,et.toneMapping=j.toneMapping}function ln(N,j,et,Q,J){j.isScene!==!0&&(j=Tt),lt.resetTextureUnits();let St=j.fog,Nt=Q.isMeshStandardMaterial?j.environment:null,ut=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Dr,ct=(Q.isMeshStandardMaterial?Vt:Lt).get(Q.envMap||Nt),kt=Q.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,wt=!!et.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),gt=!!et.morphAttributes.position,jt=!!et.morphAttributes.normal,Kt=!!et.morphAttributes.color,ce=Es;Q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ce=v.toneMapping);let qt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ot=qt!==void 0?qt.length:0,Ft=Y.get(Q),se=f.state.lights;if(it===!0&&(W===!0||N!==w)){let Fe=N===w&&Q.id===b;bt.setState(Q,N,Fe)}let re=!1;Q.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==se.state.version||Ft.outputColorSpace!==ut||J.isBatchedMesh&&Ft.batching===!1||!J.isBatchedMesh&&Ft.batching===!0||J.isBatchedMesh&&Ft.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ft.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ft.instancing===!1||!J.isInstancedMesh&&Ft.instancing===!0||J.isSkinnedMesh&&Ft.skinning===!1||!J.isSkinnedMesh&&Ft.skinning===!0||J.isInstancedMesh&&Ft.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ft.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ft.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ft.instancingMorph===!1&&J.morphTexture!==null||Ft.envMap!==ct||Q.fog===!0&&Ft.fog!==St||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==bt.numPlanes||Ft.numIntersection!==bt.numIntersection)||Ft.vertexAlphas!==kt||Ft.vertexTangents!==wt||Ft.morphTargets!==gt||Ft.morphNormals!==jt||Ft.morphColors!==Kt||Ft.toneMapping!==ce||Ft.morphTargetsCount!==Ot)&&(re=!0):(re=!0,Ft.__version=Q.version);let De=Ft.currentProgram;re===!0&&(De=cn(Q,j,J));let Qe=!1,me=!1,sn=!1,Re=De.getUniforms(),Te=Ft.uniforms;if(Rt.useProgram(De.program)&&(Qe=!0,me=!0,sn=!0),Q.id!==b&&(b=Q.id,me=!0),Qe||w!==N){Rt.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Re.setValue(z,"projectionMatrix",N.projectionMatrix),Re.setValue(z,"viewMatrix",N.matrixWorldInverse);let Ne=Re.map.cameraPosition;Ne!==void 0&&Ne.setValue(z,ft.setFromMatrixPosition(N.matrixWorld)),Dt.logarithmicDepthBuffer&&Re.setValue(z,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Re.setValue(z,"isOrthographic",N.isOrthographicCamera===!0),w!==N&&(w=N,me=!0,sn=!0)}if(J.isSkinnedMesh){Re.setOptional(z,J,"bindMatrix"),Re.setOptional(z,J,"bindMatrixInverse");let Fe=J.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Re.setValue(z,"boneTexture",Fe.boneTexture,lt))}J.isBatchedMesh&&(Re.setOptional(z,J,"batchingTexture"),Re.setValue(z,"batchingTexture",J._matricesTexture,lt),Re.setOptional(z,J,"batchingIdTexture"),Re.setValue(z,"batchingIdTexture",J._indirectTexture,lt),Re.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&Re.setValue(z,"batchingColorTexture",J._colorsTexture,lt));let Ze=et.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&xt.update(J,et,De),(me||Ft.receiveShadow!==J.receiveShadow)&&(Ft.receiveShadow=J.receiveShadow,Re.setValue(z,"receiveShadow",J.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Te.envMap.value=ct,Te.flipEnvMap.value=ct.isCubeTexture&&ct.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&j.environment!==null&&(Te.envMapIntensity.value=j.environmentIntensity),me&&(Re.setValue(z,"toneMappingExposure",v.toneMappingExposure),Ft.needsLights&&Ue(Te,sn),St&&Q.fog===!0&&dt.refreshFogUniforms(Te,St),dt.refreshMaterialUniforms(Te,Q,k,U,f.state.transmissionRenderTarget[N.id]),$o.upload(z,ue(Ft),Te,lt)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&($o.upload(z,ue(Ft),Te,lt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Re.setValue(z,"center",J.center),Re.setValue(z,"modelViewMatrix",J.modelViewMatrix),Re.setValue(z,"normalMatrix",J.normalMatrix),Re.setValue(z,"modelMatrix",J.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Fe=Q.uniformsGroups;for(let Ne=0,Vs=Fe.length;Ne<Vs;Ne++){let Tr=Fe[Ne];te.update(Tr,De),te.bind(Tr,De)}}return De}function Ue(N,j){N.ambientLightColor.needsUpdate=j,N.lightProbe.needsUpdate=j,N.directionalLights.needsUpdate=j,N.directionalLightShadows.needsUpdate=j,N.pointLights.needsUpdate=j,N.pointLightShadows.needsUpdate=j,N.spotLights.needsUpdate=j,N.spotLightShadows.needsUpdate=j,N.rectAreaLights.needsUpdate=j,N.hemisphereLights.needsUpdate=j}function Ke(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(N,j,et){let Q=Y.get(N);Q.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Y.get(N.texture).__webglTexture=j,Y.get(N.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:et,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,j){let et=Y.get(N);et.__webglFramebuffer=j,et.__useDefaultFramebuffer=j===void 0};let Wn=z.createFramebuffer();this.setRenderTarget=function(N,j=0,et=0){T=N,S=j,E=et;let Q=!0,J=null,St=!1,Nt=!1;if(N){let ct=Y.get(N);if(ct.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(z.FRAMEBUFFER,null),Q=!1;else if(ct.__webglFramebuffer===void 0)lt.setupRenderTarget(N);else if(ct.__hasExternalTextures)lt.rebindTextures(N,Y.get(N.texture).__webglTexture,Y.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let gt=N.depthTexture;if(ct.__boundDepthTexture!==gt){if(gt!==null&&Y.has(gt)&&(N.width!==gt.image.width||N.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(N)}}let kt=N.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Nt=!0);let wt=Y.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(wt[j])?J=wt[j][et]:J=wt[j],St=!0):N.samples>0&&lt.useMultisampledRTT(N)===!1?J=Y.get(N).__webglMultisampledFramebuffer:Array.isArray(wt)?J=wt[et]:J=wt,A.copy(N.viewport),C.copy(N.scissor),R=N.scissorTest}else A.copy(q).multiplyScalar(k).floor(),C.copy(st).multiplyScalar(k).floor(),R=G;if(et!==0&&(J=Wn),Rt.bindFramebuffer(z.FRAMEBUFFER,J)&&Q&&Rt.drawBuffers(N,J),Rt.viewport(A),Rt.scissor(C),Rt.setScissorTest(R),St){let ct=Y.get(N.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct.__webglTexture,et)}else if(Nt){let ct=j;for(let kt=0;kt<N.textures.length;kt++){let wt=Y.get(N.textures[kt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+kt,wt.__webglTexture,et,ct)}}else if(N!==null&&et!==0){let ct=Y.get(N.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ct.__webglTexture,et)}b=-1},this.readRenderTargetPixels=function(N,j,et,Q,J,St,Nt,ut=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=Y.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Nt!==void 0&&(ct=ct[Nt]),ct){Rt.bindFramebuffer(z.FRAMEBUFFER,ct);try{let kt=N.textures[ut],wt=kt.format,gt=kt.type;if(!Dt.textureFormatReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=N.width-Q&&et>=0&&et<=N.height-J&&(N.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ut),z.readPixels(j,et,Q,J,Pt.convert(wt),Pt.convert(gt),St))}finally{let kt=T!==null?Y.get(T).__webglFramebuffer:null;Rt.bindFramebuffer(z.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(N,j,et,Q,J,St,Nt,ut=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=Y.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Nt!==void 0&&(ct=ct[Nt]),ct)if(j>=0&&j<=N.width-Q&&et>=0&&et<=N.height-J){Rt.bindFramebuffer(z.FRAMEBUFFER,ct);let kt=N.textures[ut],wt=kt.format,gt=kt.type;if(!Dt.textureFormatReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,jt),z.bufferData(z.PIXEL_PACK_BUFFER,St.byteLength,z.STREAM_READ),N.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ut),z.readPixels(j,et,Q,J,Pt.convert(wt),Pt.convert(gt),0);let Kt=T!==null?Y.get(T).__webglFramebuffer:null;Rt.bindFramebuffer(z.FRAMEBUFFER,Kt);let ce=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await O1(z,ce,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,jt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,St),z.deleteBuffer(jt),z.deleteSync(ce),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,j=null,et=0){let Q=Math.pow(2,-et),J=Math.floor(N.image.width*Q),St=Math.floor(N.image.height*Q),Nt=j!==null?j.x:0,ut=j!==null?j.y:0;lt.setTexture2D(N,0),z.copyTexSubImage2D(z.TEXTURE_2D,et,0,0,Nt,ut,J,St),Rt.unbindTexture()};let on=z.createFramebuffer(),Xn=z.createFramebuffer();this.copyTextureToTexture=function(N,j,et=null,Q=null,J=0,St=null){St===null&&(J!==0?(No("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=J,J=0):St=0);let Nt,ut,ct,kt,wt,gt,jt,Kt,ce,qt=N.isCompressedTexture?N.mipmaps[St]:N.image;if(et!==null)Nt=et.max.x-et.min.x,ut=et.max.y-et.min.y,ct=et.isBox3?et.max.z-et.min.z:1,kt=et.min.x,wt=et.min.y,gt=et.isBox3?et.min.z:0;else{let Ze=Math.pow(2,-J);Nt=Math.floor(qt.width*Ze),ut=Math.floor(qt.height*Ze),N.isDataArrayTexture?ct=qt.depth:N.isData3DTexture?ct=Math.floor(qt.depth*Ze):ct=1,kt=0,wt=0,gt=0}Q!==null?(jt=Q.x,Kt=Q.y,ce=Q.z):(jt=0,Kt=0,ce=0);let Ot=Pt.convert(j.format),Ft=Pt.convert(j.type),se;j.isData3DTexture?(lt.setTexture3D(j,0),se=z.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(lt.setTexture2DArray(j,0),se=z.TEXTURE_2D_ARRAY):(lt.setTexture2D(j,0),se=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,j.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,j.unpackAlignment);let re=z.getParameter(z.UNPACK_ROW_LENGTH),De=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Qe=z.getParameter(z.UNPACK_SKIP_PIXELS),me=z.getParameter(z.UNPACK_SKIP_ROWS),sn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,qt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,qt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,kt),z.pixelStorei(z.UNPACK_SKIP_ROWS,wt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,gt);let Re=N.isDataArrayTexture||N.isData3DTexture,Te=j.isDataArrayTexture||j.isData3DTexture;if(N.isDepthTexture){let Ze=Y.get(N),Fe=Y.get(j),Ne=Y.get(Ze.__renderTarget),Vs=Y.get(Fe.__renderTarget);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,Ne.__webglFramebuffer),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Vs.__webglFramebuffer);for(let Tr=0;Tr<ct;Tr++)Re&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Y.get(N).__webglTexture,J,gt+Tr),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Y.get(j).__webglTexture,St,ce+Tr)),z.blitFramebuffer(kt,wt,Nt,ut,jt,Kt,Nt,ut,z.DEPTH_BUFFER_BIT,z.NEAREST);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||N.isRenderTargetTexture||Y.has(N)){let Ze=Y.get(N),Fe=Y.get(j);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,on),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Xn);for(let Ne=0;Ne<ct;Ne++)Re?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ze.__webglTexture,J,gt+Ne):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ze.__webglTexture,J),Te?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.__webglTexture,St,ce+Ne):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Fe.__webglTexture,St),J!==0?z.blitFramebuffer(kt,wt,Nt,ut,jt,Kt,Nt,ut,z.COLOR_BUFFER_BIT,z.NEAREST):Te?z.copyTexSubImage3D(se,St,jt,Kt,ce+Ne,kt,wt,Nt,ut):z.copyTexSubImage2D(se,St,jt,Kt,kt,wt,Nt,ut);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Te?N.isDataTexture||N.isData3DTexture?z.texSubImage3D(se,St,jt,Kt,ce,Nt,ut,ct,Ot,Ft,qt.data):j.isCompressedArrayTexture?z.compressedTexSubImage3D(se,St,jt,Kt,ce,Nt,ut,ct,Ot,qt.data):z.texSubImage3D(se,St,jt,Kt,ce,Nt,ut,ct,Ot,Ft,qt):N.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,St,jt,Kt,Nt,ut,Ot,Ft,qt.data):N.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,St,jt,Kt,qt.width,qt.height,Ot,qt.data):z.texSubImage2D(z.TEXTURE_2D,St,jt,Kt,Nt,ut,Ot,Ft,qt);z.pixelStorei(z.UNPACK_ROW_LENGTH,re),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,De),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Qe),z.pixelStorei(z.UNPACK_SKIP_ROWS,me),z.pixelStorei(z.UNPACK_SKIP_IMAGES,sn),St===0&&j.generateMipmaps&&z.generateMipmap(se),Rt.unbindTexture()},this.initRenderTarget=function(N){Y.get(N).__webglFramebuffer===void 0&&lt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?lt.setTextureCube(N,0):N.isData3DTexture?lt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?lt.setTexture2DArray(N,0):lt.setTexture2D(N,0),Rt.unbindTexture()},this.resetState=function(){S=0,E=0,T=null,Rt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};function gm(n,t,e){let i=t===e,s=i?.46:1.5+Math.abs(e-t)*.75;return(r,o=new F)=>{let a=Math.sin(Math.PI*r);return o.set(n+(i?.14*Math.sin(2*Math.PI*r):.08*a),.62+s*a,t+(e-t)*r)}}function xm(n,t,e){let i=.71+.57*Math.abs(e-t);return(s,r=new F)=>r.set(n+.13*Math.sin(2*Math.PI*s),3.226+i*Math.sin(Math.PI*s),t+(e-t)*s)}function ym(n,t,e){let i=5.04+.61*e;return(s,r=new F)=>r.set(n+t*(1-s),4.09-3.39*s+i*Math.sin(s**1.7*Math.PI),-7.1+4.4*s)}var tn=7,_n=13,vm=1088/2;function _m(n,t,e){let i={self:[[],[],[]],encoder:[[],[],[]],cross:[[],[],[]]},s=new F,r=new Map;function o(l,c,h,u,d,p,m,x){r.has(m)||r.set(m,new rt(m)),i[l][c].push({l:c,head:h,token:u,key:d,weight:p,tint:r.get(m),point:x})}function a(l,c){let{step:h,phase:u}=l,d=h.transfer;if(!d)return 0;let p=d==="self",m=p?e.getComponent(h.layer):0,x=Math.max(1,h.tokens.length-1),g=0;for(let f of i[d][h.layer]){let{l:_,head:y,token:v,key:M,weight:S,tint:E,point:T}=f;if(v<h.skip||S<=0||p&&(!n(f)||t.x===_*4+y+1&&t.z>=0&&t.z!==M))continue;let b=1.2*u-.11*v/x-.03*y,w=Math.sqrt(S);for(let A=0;A<tn;A++){let C=A/(tn-1),R=b-C*.105;if(R<0||R>=1.042)continue;T(Math.min(1,R),s);let P=_e.smoothstep(R,0,.036)*(1-_e.smoothstep(R,1,1.042)),I=(.11+1.56*w)*P*(1-.9*C)**2,L=(.53+.56*w)*(1-.45*C);c[g++]=s.x,c[g++]=s.y+m,c[g++]=s.z,c[g++]=-8,c[g++]=L,c[g++]=R,c[g++]=S,c[g++]=E.r*I,c[g++]=E.g*I,c[g++]=E.b*I,c[g++]=y,c[g++]=v,c[g++]=M}}if(g>c.length)throw new Error("Attention pulse capacity exceeded");return g/_n}return{register:o,write:a,pipes:[]}}var ir=(...n)=>new F(...n),c0=n=>n?9.43:5.64;function lh(n,t){let e=Math.min(.94,6/n),i=Math.max(n*e,2),s=t?Math.min(2.94,2.22+.095*n):n>9?2.74:2.36,r=c0(t),o=t?.816:i*.5+s*.5+.53,a=t?-2.63:-.37,l=t?-s*.5-2.89:1.64,c=Math.max(4.08,Math.min(5.4,i));return{pitch:e,len:i,size:s,rise:r,center:o,panelX:a,mid:l,span:c}}function $d(n,t){let{pitch:e,len:i,size:s,center:r,panelX:o,mid:a,span:l}=lh(n,t),c=[];function h(d,p,m,x,g,f){for(let _ of[d,p])for(let y of[m,x])for(let v of[g,f])c.push(ir(_,y,v))}h(-1.62,1.47,-.884,.111,-i*.5-.32,i*.5+.11),h(-1.7,-1.28,-2.33,-.82,-l*.5-.09,l*.5+.09),h(o-.29,o+.29,a-s*.5-.35,a+s*.5+.47,r-s*.5-.15,r+s*.5+.15);let u=e*(n-1);for(let d=0;d<=16;d++){let p=d/16,m=(n===1?.46:1.5+.75*u)*Math.sin(p*Math.PI)+.072;for(let x of[-1.21,1.23])c.push(ir(x,m,u*(p-.5)))}return c}function bm(n,t,e,i){let s=e/i<.76,{rise:r}=lh(n,s),o=ir(-7.97+7*t,.62+r,0),a=(s?ir(-14.22,3.84,4.18):ir(-11.9,3.75,5.9)).normalize(),l=i<=460?60:i<=600?e<=560?135:78:s?.12*i+99:e<1e3?152:93,c=i-(i<=460?124:i<=600?153:e<761?.02*i+168:.04*i+172),h=e>850&&i>680?174:46,u=e-(e>760?77:47);return Zr(o,$d(n,s),a,e,i,{left:h,rightEdge:u,top:l,bottom:c},8.9)}function Zr(n,t,e,i,s,{left:r,rightEdge:o,top:a,bottom:l},c){let h=ir().crossVectors(ir(0,1,0),e).normalize(),u=ir().crossVectors(e,h),d=.5*s/Math.tan(21*Math.PI/180);function p(f,_,y){let v=_/d,M=y/d,S=-1/0,E=1/0;for(let T of t){let b=T.dot(f),w=T.dot(e);S=Math.max(S,b+M*w),E=Math.min(E,b+v*w)}return{d:(S-E)/(M-v),shift:T=>(S+E-(M+v)*T)*.5}}let m=p(h,r-i*.5,o-i*.5),x=p(u,s*.5-l,s*.5-a),g=Math.max(c,m.d,x.d);return n.addScaledVector(h,m.shift(g)).addScaledVector(u,x.shift(g)),{position:n,offset:e.multiplyScalar(g)}}function ta(n,t,e,i=-1,s="Attention"){let r=s==="Encoder",o=s==="Cross-attention",a=r?n.encoder:n,{rows:l,cache:c,memory:h}=a.layers[t],u=l[i]?i:l.length-1,d=l[u],p=(o?d.cross:d).heads[e],m=o?p.q:c[u].Q[e],x=o?e:p.group,{scores:g,weights:f,value:_}=p,y=Math.max(...g),v=g.map(T=>Math.exp(T-y)),M=v.reduce((T,b)=>T+b,0),S=f.indexOf(Math.max(...f)),E=(o?h:c).map((T,b)=>{let w=T.K[x],A=T.V[x],C=m.map((V,q)=>V*w[q]),R=C.reduce((V,q)=>V+q,0),P=R/Math.sqrt(m.length),I=g[b],L=f[b],U=I===-1/0?b>u?"Future key":"Outside window":"",k=I-y,B=A.map(V=>L*V);return{k:b,K:w,V:A,products:C,dot:R,raw:P,mask:U,score:I,shift:k,exp:v[b],weight:L,contribution:B}});return{layer:t,h:e,q:u,group:x,Q:m,value:_,max:y,sum:M,best:S,terms:E}}var l0=(...n)=>new F(...n),sr=Math.PI*2,hh=Math.PI*.5,h0=11.74,u0=n=>-7.97+7*n,ii=(n,t,e=0)=>l0(n*Math.cos(t),n*Math.sin(t),e),Uv=(n,t,e,i)=>l0(u0(n)-i,h0+e,t),Cs=.451,Mm=.301;function Sm(n,t,e=0,i=-1,s=-1){let r=ta(n,t,e,i),o=r.terms[s]?s:r.best,a=sr/r.terms.length,l=Math.max(1e-10,...r.terms.flatMap(p=>p.products.map(Math.abs))),c=hh,h=Math.min(a*.945,1.23),u=Math.min(h*.91,.815),d=r.terms.map(p=>{let m=hh-a*p.k,x=c-p.weight*sr,g=p.products.map((y,v)=>{let M=m-(v-1.5)*Math.min(.109,a*.209);return{v:y,a:M,depth:.032+.315*Math.abs(y)/l}}),f=m-.5*u,_={...p,u:m,start:c,stop:x,products:g,expStart:f,expEnd:f+p.exp*u};return c=x,_});return{row:r,selected:o,step:a,blades:d,width:h,expWidth:u}}function wm({blades:n,step:t,selected:e},i){let s=Math.hypot(i.x,i.y);if(s>3.64)return-1;if(s<1.29)return e;let r=Math.atan2(i.y,i.x),o=(hh-r+sr)%sr;if(s<1.765){let a=n.findIndex(l=>o<hh-l.stop&&l.weight>0);return a<0?n.findLast(l=>l.weight>0).k:a}return Math.floor(o/t+.5)%n.length}function Tm(n,t,e){let i=Uv(n,0,0,0),s=t/e<.78,r=e<=460,o=(s?l0(-1,.096,.104):l0(-1,.156,.279)).normalize(),a=[];for(let d=0;d<64;d++)for(let p of[-.58,.74]){let m=d*sr/64;a.push(l0(-p,3.78*Math.sin(m),3.78*Math.cos(m)))}let l=t>850&&e>680?174:47,c=t-(t>760?77:47),h=r?61:e<=600?t<=560?125:79:s?.11*e+98:t<1e3?152:96,u=e-(e>560?49:20)-(r?121:e<=600?151:t<761?.02*e+168:.04*e+170);return Zr(i,a,o,t,e,{left:l,rightEdge:c,top:h,bottom:u},8.9)}var Rm=new rt("#ff6889"),Nv=new rt("#62ffdb"),Em=new rt("#e7faff"),Qd=new rt("#ffcd75"),Oi=(n,t,e)=>n+(t-n)*e,Am=n=>n<0?Rm:Nv,Cm=(n,t)=>n+Math.atan2(Math.sin(t-n),Math.cos(t-n)),d0=n=>-(.5+(1.5-n)*.128)*Math.PI;function uh(n){return n<.27?"Four Q \xD7 K products":n<.35?"Divide by \u221A4 \xB7 apply mask":n<.56?"exp(score \u2212 max)":n<.69?"Sum over keys":n<.87?"Divide by the sum":"Weight \xD7 V"}function tf({step:n,phase:t},e,i,s=1){if(!e||n.transfer!=="self"||e.row.layer!==n.layer||e.row.q<n.skip||t<=0||t>=1||s<=0)return 0;let{row:r,selected:o}=e,a=u0(r.layer),l=0,c=Math.min(1,t*23,(1-t)*23);for(let h of e.blades){let p=function(m,x,g,f,_,y,v,M){i[l++]=a-g*s,i[l++]=h0+m*Math.sin(x)*s,i[l++]=m*Math.cos(x)*s,i[l++]=-8;let S=Math.sqrt(Math.tanh(Math.abs(y)));i[l++]=(.264+.259*S)*(u?1.23:1)*(1-.4*_),i[l++]=f,i[l++]=y;let E=d*(.19+.91*S)*(1-.83*_)**2;i[l++]=E*v.r,i[l++]=E*v.g,i[l++]=E*v.b,i[l++]=h.k,i[l++]=r.h,i[l++]=M},u=h.k===o,d=s*c*(u?1.64:.923);for(let m=0;m<tn;m++){let x=m/(tn-1),g=t-.047*x;if(g<0)break;if(g<.27){let f=Math.min(1,g/.155),_=Math.max(0,(g-.155)/.115);for(let y=0;y<4;y++){let v=h.products[y],M=Oi(.325+v.depth,.341,_)+.132*Math.sin(Math.PI*_);p(2.836-.307*f-.185*_,Oi(v.a,h.u,_),M,g,x,v.v,Am(v.v),20+y)}}else if(g<.35){let f=(g-.27)/.08;p(Oi(2.344,2.17,f),Oi(h.u,h.mask?h.u:h.expStart,f),.341,g,x,h.raw,h.mask?Rm:Em,24)}else if(!h.mask)if(g<.56)p(2.17,Oi(h.expStart,h.expEnd,(g-.35)/.21),.341,g,x,h.exp,Qd,25);else if(g<.69){let f=(g-.56)/.13,_=Oi(h.expEnd,Cm(h.expEnd,h.start),f),y=Oi(.341,Cs+.038,f)+.429*Math.sin(Math.PI*f);p(Oi(2.17,1.54,f),_,y,g,x,h.exp,Qd,25)}else if(g<.87)p(1.54,Oi(h.start,h.stop,(g-.69)/.18),Cs+.038,g,x,h.weight,u?Qd:Em,26);else{let f=(g-.87)/.13;for(let _=0;_<4;_++){let y=h.contribution[_],v=Oi(h.stop,Cm(h.stop,d0(_)),f);p(1.54-.265*f,v,Oi(Cs+.038,.633,f)+.318*Math.sin(Math.PI*f),g,x,y,Am(y),27+_)}}}}if(l>i.length)throw new Error("Score trace capacity exceeded");return l/_n}var ef=n=>document.getElementById(n),Rs=n=>n!==0&&Math.abs(n)<1e-4?n.toExponential(1):n.toFixed(4);function Pm(n,t,e){return e<.27?"\u03A3 Q \xD7 K = "+Rs(t.dot):e<.35?Rs(t.dot)+" \xF7 \u221A4 = "+Rs(t.raw):t.mask?t.mask+" \xB7 \u2212\u221E \u2192 0%":e<.56?"exp("+Rs(t.shift)+") = "+Rs(t.exp):e<.69?"Sum of exp = "+Rs(n.sum):e<.87?Rs(t.exp)+" \xF7 "+Rs(n.sum)+" = "+(100*t.weight).toFixed(2)+"%":"Weight \xD7 V\u2081 = "+Rs(t.contribution[0])}function Im(n){let t=ef("scorePlay"),e=ef("scoreStep"),i=ef("scoreRead"),s=9e3,r,o,a,l=null,c=null,h,u=-1,d=()=>c!==null,p=()=>l===null;function m(){let v=d()?p()?"Resume score calculation":"Pause score calculation":"Play score calculation";t.title=v+" \xB7 P",t.setAttribute("aria-label",v),t.classList.toggle("running",!p()),e.hidden=!d()}function x(){d()&&(l=c=null,i.textContent=a,i.title="exp(score \u2212 maximum) \xF7 sum = probability",e.value=0,n(null),m())}function g(v,M,S){(h!==v||r?.layer!==M.layer||r.q!==M.q||r.h!==M.h||o.k!==S.k)&&x(),r=M,o=S,h=v,a=Pm(r,o,.76),i.textContent=a,i.classList.toggle("blocked",!!o.mask),i.title="exp(score \u2212 maximum) \xF7 sum = probability",u=-1,d()&&f()}function f(){let v=c/s;n(v);let M=uh(v);u!==M&&(u=M,i.title=M,i.textContent=Pm(r,o,v),e.setAttribute("aria-valuetext",M+" \xB7 "+i.textContent)),e.value=Math.round(c)}function _(){p()||(l=null,m())}function y(){if(r){if(!p())return _();(!d()||c>=s)&&(c=0,u=-1),l=performance.now()-c,f(),m()}}return t.onclick=()=>{y(),t.blur()},e.oninput=()=>{l=null,c=e.valueAsNumber,f(),m()},document.addEventListener("visibilitychange",()=>{document.hidden&&_()}),m(),{set:g,freeze:_,clear:x,toggle:y,active:d,paused:p,tick(v,M){if(d()){if(!M||!p()&&(c=Math.max(0,v-l),c>=s))return x();f()}}}}var jr=n=>document.getElementById(n);function Lm(n,t,e,i){let s=Im(i),r=null,o=0,a=0,l=-1,c=-1,h=jr("scorebar"),u=jr("scoreQuery"),d=jr("scoreKey"),p=jr("scoreHead"),m=document.createElement("button");m.id="scoreEnter",m.title="Explore softmax scores",m.setAttribute("aria-label",m.title),m.innerHTML="<span>Scores</span><b aria-hidden='true'>\u03A3</b>",m.onclick=()=>t(!0),jr("headbar").append(m),jr("scoreReturn").onclick=()=>t(!1),jr("inspectScore").onclick=()=>e(o,a,l,c);function x(f,_,y=-1){if(!r)return;let v=ta(r,o,Math.max(0,f),_);a=v.h,l=v.q,c=v.terms[y]?y:v.best,p.selectedIndex=a,u.selectedIndex=l,d.selectedIndex=c,u.title="Q"+(l+1)+" \xB7 "+r.tokens[l],d.title="K"+(c+1)+" \xB7 "+r.tokens[c],s.set(r,v,v.terms[c]),n(o,a,l,c)}p.onchange=()=>x(p.selectedIndex,l,c),u.onchange=()=>x(a,u.selectedIndex,c),d.onchange=()=>x(a,l,d.selectedIndex);function g(f,_,y){if(h.hidden=!f,!f){s.clear(),r=null;return}if(f!==r)for(let[v,M]of[[u,"Q"],[d,"K"]])v.replaceChildren(),f.tokens.forEach((S,E)=>v.add(new Option(M+(E+1)+" \xB7 "+S)));r=f,o=_,y?x(y.head,y.query,y.key):x(a,l,c)}return{load:g,review:s,choose:x,step(f,_){if(!r)return;let y=r.tokens.length;x(a,(l-_+y)%y,(c+f+y)%y)},state:()=>({head:a,query:l,key:c})}}function fh(n){let t=n&128?-1:1,e=n>>3&15,i=n&7;if(e===15&&i===7)return NaN;let s=e===0?i*2**-9:(1+i/8)*2**(e-7);return t*s}var dh=Array.from({length:127},(n,t)=>fh(t));function Ov(n){if(Number.isNaN(n))return 127;let t=n<0||Object.is(n,-0)?128:0,e=Math.abs(n),i=0,s=126;if(e>=dh[s])return t|s;for(;s-i>1;){let o=i+s>>1;e<dh[o]?s=o:i=o}let r=(dh[s]+dh[i])*.5;return t|(e>r||e===r&&i%2?s:i)}function Dm(n,t,e,i){let s=e.precision,r={FP32:32,FP8:8,INT8:8,INT4:4}[s],o=r===32?0:4,a=r*t/8+o,l=e.layout==="Paged"?4:n,c=Array.from({length:Math.ceil(n/l)},(h,u)=>{let d=i?.pages[u];if(d&&l===i.pageSize&&(u+1)*l<=i.count)return d;let p=new Uint8Array(l*a);return d&&p.set(d.subarray(0,p.length)),p});return{count:n,width:t,stride:a,bits:r,precision:s,header:o,pageSize:l,pages:c,bytes:c.length*l*a}}function nf(n,t){let e=n.pages[Math.floor(t/n.pageSize)];return new DataView(e.buffer,t%n.pageSize*n.stride,n.stride)}function km(n,t,e){let i=nf(n,t),{bits:s}=n;if(s===32){e.forEach((l,c)=>i.setFloat32(c*4,l,!0));return}let r=n.precision==="FP8",o=r?448:2**(s-1)-1,a=Math.fround(Math.max(...e.map(Math.abs))/o)||1;i.setFloat32(0,a,!0),e.forEach((l,c)=>{if(r){i.setUint8(4+c,Ov(l/a));return}let h=Math.max(-o,Math.min(o,Math.round(l/a)));if(s===8)i.setInt8(4+c,h);else{let u=4+Math.floor(c/2);i.setUint8(u,c%2?i.getUint8(u)&15|(h&15)<<4:h&15)}})}function f0(n,t){let e=nf(n,t),{bits:i,width:s}=n,r=i===32?1:e.getFloat32(0,!0);if(n.precision==="FP8"){let a=Array.from({length:s},(l,c)=>e.getUint8(4+c));return{scale:r,codes:a,values:a.map(l=>fh(l)*r)}}let o=Array.from({length:s},(a,l)=>{if(i===32)return e.getFloat32(l*4,!0);if(i===8)return e.getInt8(4+l);let c=e.getUint8(4+Math.floor(l/2))>>4*(l%2)&15;return c>=8?c-16:c});return{scale:r,codes:o,values:o.map(a=>a*r)}}function ph(n,t,e=-1){let{store:i,cache:s}=n,{header:r,bits:o}=i,a=f0(i,t),l=s[t].payload,c=l.map((M,S)=>a.values[S]-M),h=Math.max(...c.map(Math.abs)),u=Math.sqrt(c.reduce((M,S)=>M+S*S,0)/l.length),d=e>=0&&e<l.length?e:c.findIndex(M=>Math.abs(M)===h),p=r+Math.floor(d*o/8),m=nf(i,t),x=o===32?m.getUint32(p,!0):m.getUint8(p),f=(o===4?x>>4*(d%2)&15:x).toString(2).padStart(o,"0"),y=(s[t].latent?"Latent":d<l.length/2?"K":"V")+" "+(1+d%(s[t].latent?l.length:l.length/2)),v=t%i.pageSize*i.stride+p;return{packet:a,reference:l,errors:c,rmse:u,maximum:h,d,binary:f,raw:x,pageByte:v,name:y}}var Fm=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space"],p0=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space","intelligence"],m0={parameters:8304,steps:360,batch:24,smoothing:.06,train:{sentences:76,targets:502,initial:{nll:3.4335336471873563,correct:14},trained:{nll:.4134227856651758,correct:412}},heldout:{sentences:8,targets:53,initial:{nll:3.4137823109956105,correct:0},trained:{nll:1.1742842985463529,correct:31}}},sf={embed:[[1.4816387,1.0516322,-.088953,-.1055399,.8751349,-1.0434721,.6389305,-.2696727,1.6018732,-.3338444,1.172513,.3070819,.5121118,-.2544241,-.9141603,-1.2850385],[1.2574951,.4144777,-1.6755176,-1.3632311,-1.1019977,-.1299057,-1.5517114,-.057777,-.4608615,.6662968,.2041702,1.7655039,-.4104195,.5721078,1.7139566,.9034566],[-.2740367,-1.0469138,.6296391,1.0761231,1.4257665,.5851483,.7602259,1.031106,-1.1008029,1.3578238,1.0252071,.4746633,1.5285731,-1.511814,-1.1659319,-.6344916],[1.3665089,1.0930386,1.2218383,-1.2098194,-.5507822,-.7538205,-.2655476,.4001207,1.1598476,-1.3212904,-1.2848571,-.1562932,.8365398,1.2181413,.0387857,-.7220967],[.9321784,-.1220118,-1.624363,-.9357034,.4766717,.7197446,-.7373363,1.6246165,1.4105727,1.5733164,1.3677575,-.2099875,1.2442349,.0698614,.2895611,-1.0791838],[1.3697634,-1.5599383,.9051297,-1.1843497,-1.6341589,-1.2925183,.0054818,1.2131264,-1.5452824,1.514996,.9152549,.6781398,-.5073745,1.4403748,1.740967,1.0399139],[-1.0863051,.1859136,1.4421733,-1.4005218,.2180083,-.7147058,1.2104857,-1.051115,.9269998,-.1512618,-.35074,.7647527,.4126283,-1.3802045,-1.5011886,.5284612],[.9788448,.371297,1.3845298,-.3848499,.9288109,-1.1654912,.7438305,-1.2642905,-1.4400582,.5753879,-.2379372,1.1733892,1.2363594,-.4794426,1.6236408,-1.0089744],[-.7615453,-1.0704078,.2661759,-1.3056906,.1842394,-1.119637,.4196887,.6056001,-1.454944,.0549651,.4257743,1.6586925,-1.0914699,.0977107,-.9948928,.575984],[.7322228,-.7434107,.4215909,-.529413,-.4375668,1.2761967,.8947033,-1.2605204,-.8897985,-1.0924063,1.5807631,.6264744,.1166653,.5364954,-.5630983,-.0774003],[1.3101116,.6504685,.2682183,-1.1117977,-.1793078,.735519,.9077438,-1.0125209,-.7094179,-1.3240229,1.5690925,-1.4169001,.465242,.5681492,-1.0424024,-.3211529],[.9073127,-.7724109,-1.5584749,.664272,.1603172,-1.5813709,1.1536933,.2448727,-.6862199,.8286369,.382579,-1.0553897,1.0139745,.7986514,.8241251,-.029357],[-.478174,-.1655951,.3837212,-1.7003839,1.5926204,-.5683333,1.3535053,-.9512512,-.5392389,1.3421555,-1.5259448,-.3576371,-1.4921702,1.8329004,.8829633,-.9316499],[.0950436,-1.4173418,.999107,-.4262335,.6966917,1.5154774,-.5498408,-.9497058,-1.4885199,1.4299985,-.9679557,.2166563,-.6231105,-.5949037,-.2765631,.106712],[1.5917514,-1.6137175,.600861,-.4297147,.8191659,1.0369067,.7112789,-.5650201,-.2619027,.4871388,-.4745641,-.6997035,.255962,-.0680012,-1.2757034,.2308275],[.2260912,.325811,1.1450808,-1.4778534,1.5289478,.6990147,-1.2856324,-.6831766,-.5238062,-1.3362059,-1.4708751,-.2184634,-1.4531837,-.9227451,-1.4010521,-1.4090124],[.2875926,-.4317671,.6025816,-1.3954754,-1.3636091,1.3289374,1.6335514,.3444242,-1.0107897,1.3525846,-.5891554,1.0994612,.4220666,-1.4151845,.6791939,.8390175],[.5926502,-1.373551,-.7608367,1.5455652,-.192115,1.152617,-.4240801,-1.5203285,1.2559734,-.5717011,.1539162,.1930363,.7122208,.7741081,-1.4721123,-.7279076],[.4127128,-1.6204567,-1.4631646,.7422924,1.3094713,.7680278,.3542781,-1.5629212,-1.430056,.4176622,1.6688104,-.6273064,-1.5973567,1.4658144,1.3671354,.6751945],[-1.1003456,1.5812294,.4311046,1.0025043,-1.1728423,-1.2563693,.3989523,-1.2257531,.7384461,1.052082,.4764629,-.3385083,-.7709598,1.655373,-.5898081,-.006118]],unembed:[[.8350968,-.0847847,.6331995,-.3610059,-.3231993,-.184428,.2234513,-.2033748,-.2555785,-.2749073,-.3844467,.4096866,.3848878,.2406602,-.2683526,.5597575],[.682494,.6942809,-.5125576,-.2205316,.217952,-.3134006,-.167555,-.2106494,.2481926,.0159518,-.1280711,-.3305067,.0411899,-.4175118,.4221673,-.600311],[.5103277,.1366533,-.5428401,.1454886,.3189175,.369039,.4151073,.6250988,-.3175678,.2526223,-.6922238,-.3941785,.3899048,.4922637,.1188233,-.2990945],[-.1005249,.4439308,.0455462,-.0993788,.7125607,.2166247,-.0074082,-.1653154,-.3698766,.1275653,.4458093,-.0960442,.3547916,-.2776827,.596191,.4256987],[-.3641767,.7553516,.6885951,.4907921,.4462284,.4511011,.4659937,-.1245938,.1966098,.0128166,-.5180827,-.4628225,-.3457336,.3378679,-.1426523,-.0535264],[.4465524,.1276193,.4013253,-.3704044,.0054907,.1370293,.1799953,.2636197,.6523801,-.7105284,.6548272,.0569034,-.6435372,-.683357,-.17949,-.6100671],[.5008995,-.5757768,-.5421467,-.0498347,-.3891805,.087463,-.6275354,-.0098468,.2997028,-.2580363,.2613348,.0824198,.3921906,.386812,.2249466,-.1615983],[-.0104451,-.0340685,-.3398156,.5537422,-.6393664,-.012077,.6337961,-.1683618,.0979235,.2014717,-.470372,.725414,-.1655836,-.3351408,-.1334547,.0522519],[.2580199,.1184473,.4518516,.0573402,.2997808,-.4031125,.4497129,-.1156424,-.7466507,.4012905,.6060377,.51385,.189818,.2320521,-.5805376,.2705933],[-.4929385,.345301,-.3409927,-.3985554,.3326731,-.56057,-.2768299,-.0684255,.1345617,.5974541,-.2411376,-.0050864,.1172551,-.5523597,-.6679586,-.1931097],[-.3370857,.1417474,.3601646,-.5907148,-.126563,.5739321,-.1310725,.5277491,.303466,.2977389,.0226173,.6151113,.2015571,.5325346,.1522156,-.5092135],[.2397402,.081113,-.1163959,-.1708984,-.6361269,.3497116,.2709063,-.6169979,.0926773,.2183211,.3825437,-.6270346,-.4078713,-.6306463,-.0101821,.5564394],[-.634557,.470335,-.2469728,.5148011,-.3968858,.1858024,-.3139571,-.1327776,-.265602,-.333956,-.3556977,.2875316,.2252174,-.0297998,-.0917207,-.182051],[.4677147,.4893213,.0092436,.1019331,.0283566,.530783,-.3856156,-.7500077,.3694591,.3871175,-.5985194,-.067409,-.105945,.1109704,-.0171767,.1353727],[-.2604411,.3005458,.2371743,.6020106,-.6452711,-.5766949,-.1053134,-.3425286,.2786857,-.3803073,.0228081,.4280169,-.2422654,-.3882512,.4098942,.4206526],[-.0830259,-.3016787,.2882566,-.2979622,.163809,-.404983,.4797237,-.2530744,-.4655103,-.3761971,-.4915653,.0984351,-.5141784,.6223966,.1758858,-.5413508],[-.6386414,-.4785582,-.5470857,.3495983,.448192,-.4348483,.2646394,-.2172925,.612735,.0140009,.4242769,-.5952765,-.1955498,.3545058,-.1640992,.190142],[.1777389,-.3771177,.2904846,.7824867,-.3728851,-.22798,.5436245,.4870267,-.2835495,.3090652,.2765775,-.4034926,.3861798,-.1748706,-.0883106,-.6155712],[-.4153667,-.4900448,.3435644,-.5118881,.0107971,.2798936,.2888024,-.0594295,-.3493699,-.7015925,.018614,-.3240776,.2665643,-.104544,-.915514,.0020193]],"0/Q":[[.2924556,-.0882871,.2859115,.4797325,.0990261,-.1398823,.3286018,.1074009,-.5744484,.160228,.2420924,-.3865549,.2253023,-.3057154,.1041184,.4181924],[-.1676682,-.3437998,-.0750495,.5820274,-.3345333,.4214519,-.2087758,-.0530754,-.067659,-.1662206,.2846477,-.1116804,.3190777,-.3181411,-.3018957,-.110273],[-.1834033,-.3911299,-.2045771,-.2333348,.4455071,.0470202,.2837511,.0516832,-.3484426,.240427,.3801878,.2240229,.047792,-.3420283,.0710427,.1588376],[-.0022719,-.0875723,-.172757,.2778912,.1039316,.4419091,.2312665,-.0542423,-.3271545,-.0073735,-.1957706,.3128576,-.4105258,.0711588,.002709,.1983819],[-.3847207,-.2279622,-.1471014,-.2726242,.3782435,.2621875,.3029917,-.2364557,-.0939678,-.1783042,.0957118,-.4544546,-.0098503,-.1682244,-.2077794,-.0553879],[-.2871235,-.3244183,-.3317665,-.1646424,.0320248,.3107369,-.3414706,-.3215996,-.2273065,.1491905,.1891909,-.1622837,-.2028933,-.0931132,-.3329976,.1709719],[-.4298692,-.3467346,.0621557,-.3441395,-.5063599,.4467686,-.0984862,.2286055,-.137482,.361287,.4032836,.0552653,-.0818319,.574319,-.0928575,.2564007],[.3117316,-.0741164,-.0035378,-.143948,-.1585743,.0692755,-.2260858,-.2000218,.2008944,-.3298348,-.0430026,-.0021175,-.1855094,-.1083478,.2312889,-.0213711],[-.1140448,-.454862,.2938289,-.2085123,-.4385271,-.1932857,-.2410347,.221341,.1903588,.1810416,.4748807,-.3906806,-.0711766,.3352563,-.1713947,.3516439],[-.0207407,-.2250458,-.0768465,.2153984,-.1403276,-.0373066,-.2297766,.2103027,.2268657,.3005939,.4952524,-.1154244,-.1406729,.1312815,.2358257,-.1198167],[.2086612,-.1897106,-.0841156,.1858634,-.3204669,-.0642821,-.0486673,-.311924,-.2582181,-.3325194,.356751,.0033761,-.2003247,.0761318,-.0445783,-.3412811],[.1715783,.3308288,-.3808034,.2386778,.1865427,-.1990383,.3777868,.3558949,-.2374071,.194788,.1588669,-.0622012,-.1473649,.2831499,.3295494,-.0103878],[.367013,.2590043,-.1060801,-.2025534,-.2573654,-.1245247,-.0366843,-.5098797,-.3295622,-.1839528,.3973656,-.2272883,-.5220507,.0137054,-.1198249,-.0734648],[.1027206,-.3413366,-.3855555,-.3552734,.5019028,-.2397,-.2067182,4302e-7,.036352,-.1355222,.3568365,-.1983082,.4596526,.1061447,.125019,.0913459],[.0539103,-.205341,-.2137503,.0637052,-.2205356,-.3936453,-.0850795,.0170642,-.1195396,-.2174671,.4551589,-.0522967,-.3024821,-.3079077,-.3780734,-.288056],[.261777,-.4081918,-.195037,-.2892633,-.1968427,-.4352774,.1257154,.0445151,.1926043,-.1847732,.4429813,-.2111227,.0130484,.1432305,-.3303973,.0214926]],"0/K":[[.0623909,.1436659,-.4334257,.501762,.0460515,-.2806773,.2641828,.3075803,-.1970754,.0140733,-.3233965,-.211549,-.1896844,.1639811,.1293558,.1005368],[.0798367,-.1110959,.4406185,.0184196,-.2258487,-.3623016,-.1281524,.1961895,-.2364159,-.4429702,-.0278901,-.0939559,-.1754374,.5594955,.1283748,.3777783],[.114959,-.0689208,-.0016356,.3895628,.1632968,.2561799,-.435841,-.1216863,-.3139123,.1796719,-.1760155,.0837029,-.090804,-.0295841,.2983139,-.022335],[-.0266534,.1556484,-.1568876,.4636309,.2361061,-.3823265,-.2515916,.4293242,-.4282903,-.1707378,-.1451651,.0799563,.0024694,.1161382,-.351772,-.2876669],[.2510331,.0662977,.1154699,-.3686435,.3447753,-.0703743,-.2826684,-.1925762,.0416857,-.2867572,-.0979959,-.0835991,-.2409634,-.393923,.0812626,-.4304582],[-.0883463,-.1436703,.0815724,.2115875,-.2664638,-.5688619,2921e-7,-.0583007,-.1130356,.0138303,-.1196415,.0587775,-.3540489,-.3646842,-.0985222,.3225497],[-.1290125,-.0112346,-.2510326,.2618565,.2645945,-.1417679,.1697997,-.1323401,-.0671642,.2658839,-.4938808,-.0181617,-.2712606,-.2248039,.0735967,.062096],[.0462622,.2175003,-.1462072,.1106366,.0627736,.4005702,.1577618,.0493083,.1530656,.2091104,.2361045,.0556488,.0538868,-.1779521,-.2155905,.3263779],[-.2320753,-.0673551,-.1130018,-.1905345,.2237619,.1357327,.0689584,.4367164,.3004372,.2663209,.1105579,-.1492294,-.1320827,-.0159828,-.022148,.0841357],[.0104902,-.1012242,.4350909,-.2194299,.1584671,.3326471,-.2108357,-.0473105,.019509,.1091373,-.0248447,.0236684,.4342446,-.3359136,-.2605895,.3930604],[-.2633627,.1896755,.2619028,-.0241343,.4003438,.3993538,.1332896,.2367866,.006189,.3037024,-.3421067,-.1598035,-.2458224,.1348108,-.039264,.139231],[.098815,-.3454538,.4851793,.3641286,-.3107716,.0386931,-.1899446,-.426068,-.2551778,-.2302378,.113334,-.1938877,.0211838,.4063911,-.0900558,.2761182],[-.1579727,-.4162887,.4566603,-.2767485,.4571658,-.3939295,.2281627,.0339097,-.3377678,.0409217,.0366802,-.0456849,-.4675054,.3253118,.0052171,-.1637051],[-.0109211,-.1691369,-.0457257,.0183199,-.1366945,.1193807,-.1218842,-.439104,-.0362282,.5246211,-.1077446,-.0179766,-.0435752,-.0320074,-.2171416,.4792516],[.2607884,.1371476,-.1259638,-.1941494,-.4451676,-.0878633,.0950724,-.1987506,.1829549,-.3610105,-.2815748,-.1862088,-.4015189,-.1054923,-.2518906,.3494708],[.0512858,-.0723609,-.2402404,.0425725,.0277836,-.3250679,.4274834,.1687598,.3535085,.1608897,-.3311424,-.1991477,.1680859,.1061259,.0251464,.3644959]],"0/V":[[.2773757,.1540836,-.0122001,-.3070711,.3391027,.1721257,.2217989,-.2314887,-.1197075,-.4077513,-.3430616,-.2252474,-.1395506,.2076714,.2639532,.490551],[-.3457317,.0181347,-.3467425,-.3313219,-.3025486,.3783001,.258732,-.2050224,.182483,.1032111,.1118814,-.0450774,.0290834,.0657069,-.1324205,.2158683],[-.2219694,.0485142,.0362781,-.2061042,-.3204305,-.2123543,-.1645163,-.2852857,.0676444,.1375307,-.1626616,.3147651,-.1415811,-.0144238,.0969158,.1593993],[.3383783,.3398006,.2160711,.2958355,-.4600242,.3988448,.1032307,.2968842,.0915755,.1841459,-.3047823,.158687,-.542483,.2725492,.2885705,-.2437426],[-.2650955,.0618526,.404955,-.3431583,-.3208431,-.3033533,.3166692,.291728,.2195686,.1984196,-.2821013,-.1401775,-.2603928,-.3173189,.1865139,-.0728924],[-.2355306,-.0016756,-.0224582,.0045105,.2352735,.1635971,.132293,.5138649,.1781224,-.4105465,.2458584,.0493368,-.3012775,.343173,-.1626352,.2455765],[.4509727,.1291349,-.2258341,.3765147,-.1341549,.1583599,-.2443507,.0521372,.2094054,.3059925,-.1329517,.2238157,-.3119954,-.3061351,-.0912562,.240272],[.1729607,-.2890503,-.3772508,-.0266209,.0938017,.1370362,-.1932107,-.1473053,-.3227503,-.2262765,-.1508974,.0282065,-.3653332,-.1756426,.30253,-.2913256],[-.0436457,-.0386106,.043622,-.1214566,-.3089314,-.2021713,-.1901091,-.143022,-.2958754,-.1150401,-.1994368,-.0960063,-.2294241,-.0474705,.2200284,-.3765954],[-.1829524,-.0631921,-.2484958,.2468212,-.0552067,-.1880609,.2275024,.2493851,.1866462,-.03793,.2373684,.0793587,.3487194,-.3739623,-.2712936,.2931003],[.1218368,.2944873,.4027159,.2006263,.087213,-.2453049,-.4039535,.2316555,.3604677,.2715795,-.2563689,-.0330617,-.2682464,.1319557,-.3871842,.1522951],[.1189696,-.1346244,.0677797,.3696809,-.1511434,-.1362405,.3519994,.3242439,.1972123,.2071887,.0319973,-.0105729,-.2659803,.414974,-.4191754,-.3828297],[.2023675,-.3548555,.4664669,-.138379,-.2855477,.1684721,.0042974,.2287114,.0036356,.2751032,-.1474894,-.1192668,.3426219,-.2995044,.1869771,.1684287],[-.1821505,-.045529,.2255682,-.1859695,-.3427661,-.3008228,.1834199,-.003735,.3349608,.1006088,.3216321,.2094366,.1689873,-.2932276,-.4546815,.3775222],[-.0959716,.3928678,.0044238,.0109494,.0406023,.1596478,.326513,-.2563633,-.3614797,-.3438209,-.1284796,.0581777,-.3849365,-.171141,.3473172,-.3611037],[.2121048,.3347978,.4211123,-.214659,.2942345,-.3889559,.0817243,.1581493,-.1200185,-.2160591,.29781,-.0831061,-.1811775,.0050979,-.1989439,.3581168]],"0/O":[[-.3869755,.1468399,.099025,.358043,.0733519,.3334874,.0786227,.0151127,.2957125,-.1052181,-.0821827,-.1359162,-.2834199,-.1760852,-2064e-7,.348633],[.2529203,.2652115,.2760062,-.269221,-.3624239,-.2874467,-.0823431,.005804,-.3598299,-.3095435,-.1613033,.1243442,-.4103655,.248176,.0590334,.3908159],[.2025942,-.3505713,-.0030547,.1634631,.1669041,-.1193551,-.0269588,.1977815,.0420659,-.3999287,.0689435,.1501454,-.1063735,-.3049943,-.1172532,-.3217343],[-.2079577,-.2527573,-.3989609,-.3955651,-.2625398,-.1253029,-.2476512,-.2950652,.2053563,-.0126806,.4876228,-.1152384,.0307151,-.206923,.1940878,-.2827015],[.3794963,.0532153,-.1853354,.3122333,.3422123,.0636281,.3964872,.1744273,-.096237,.0113225,.0187357,-.4085033,1337e-7,.2472135,.2810119,.3289791],[-.2738121,-.0443245,-.0556869,.004076,.2115516,.1076668,-.0261889,-.0410436,-.0786721,-.1225446,-.2400374,.1346571,.1652292,-.0802284,.0985052,.096787],[.2636385,-.2070082,-.1051413,.0726479,-.0882832,-.2499159,-.0946545,-.029944,.1735934,-.2423023,-.1271357,.216315,.351883,-.1501734,-.3880215,-.113153],[-.1025496,-.1252895,.0039223,.3732399,-.471618,.1521857,.0982496,.2793997,.0168387,-.3102483,-.261329,.0298162,-.0306573,-.2248017,.1909457,.0535813],[-.1855835,.1214039,.040665,-.2282336,-.3330794,.4901942,.3915276,-.0702069,-.3145326,-.1892549,.2633743,.3375414,-.179626,.2035668,.2198411,-.127107],[.2350461,-.331865,.3520837,-.2704463,.1657932,.0809131,.2741969,-.2487075,.1820181,-.2499241,-.190316,.0280338,.0878913,.4369742,.0805663,-.3429083],[-.4768669,.3500507,-.0189996,.0180789,.2960085,.3453464,.2115355,.2069927,.2718536,.2521016,-.0613542,-.3695595,-.3146452,-.0063902,.2613934,-.0636465],[-.0123393,.0119696,.1825708,.1062919,-.1017598,-.3353125,.3805333,-.3437718,.333657,.2990542,-.3091048,.1363957,.0309186,.348197,.2209844,.3872392],[-.1330656,-.4022067,.0241158,.2029037,.225312,-.36505,.0425106,-.3213685,-.0229212,.1915435,-.2173873,-.2982602,-.2441512,-.1017336,.1430731,-.3111991],[.3461295,-.3850314,.1219366,-.0083334,-.1986821,.0500609,.2365486,-.2120101,.2504845,.0435104,-.0437923,-.1904307,-.2767193,.3103549,.0089747,-.2091184],[.30931,.126928,-.2004977,-.209772,-.36331,.1444749,-.2714362,.0627879,.2929805,-.1182237,.2020191,.0686045,-.4917308,.2308559,.2452405,-.0697562],[.2997395,-.1074279,.0510484,-.3801156,.3474939,-.4235259,-.3272818,-.0798214,-.0216516,.4142075,.0310418,.316762,-.12997,.4511997,-.1400975,.0391042]],"0/gate0":[[-.0523433,-.2350021,-.2064933,-.0284857,-.2428851,-.3844186,.0674227,.0027782,.2955552,.2426371,-.1165684,.1226617,-.3292609,-.146975,.3392899,.2662607],[-.3708432,.1516161,-.2894319,.4074011,.2947047,-.0817173,-.1072782,-.0589967,-.0342897,-.1300531,.2068515,.1268665,-.3742829,.2684194,-.2428982,.3913006],[-.0818774,-.3060703,.4406194,.3469791,-.0752423,.1130607,-.4283417,.2435179,-.3407792,-.1756507,.0548137,-.2722372,-.3601798,.2079021,.1551397,.0498238],[-.303594,-.3982211,-.2118455,-.1598316,-.0176879,.0665168,-.0123687,.3962429,-.2354733,-.0628074,.0045829,.1799921,-.2685437,.2445118,.2485582,.2885835],[.2597565,-.3163727,.0182881,-.0424292,-.2842421,.244847,-.0920141,-.3618947,-.2846721,.476996,-.169594,-.1052694,-.4662253,-.1027789,-.088228,-.0269163],[-.2591975,-.0584044,.1636771,-.0230117,-.3092763,.4173901,-.1937386,.0351706,.3083234,-.3221684,.3834868,.1089633,-.1900962,-.0420304,-.3498427,.3606935],[.2606812,.2777946,-.4154539,-.2866479,-.0506411,-.2343811,-.0957836,-.3073943,.0785059,.3572203,-.04886,-.0031589,.3527474,-.0743794,-.0082897,-.4213986],[-.1488902,-.4824534,.3430633,-.2966465,-.2235111,-.390939,-.0327732,.3497477,.2017563,-.2765207,.1123011,-.3746359,-.1032503,.230339,.1476049,-.2819735],[.3418659,.3344087,.2672457,-.153545,.1330062,-.2502688,-.3687302,.0683709,.2054496,.0779691,-.2090472,.3028631,.0080744,.2025286,-.1561406,-.1450207],[-.0655296,-.4470968,-.1071958,-.3412495,-.1497519,-.5341044,.2037051,.1249038,-.0605708,-.3183661,.2314729,-.3191686,-.0663815,-.1141786,-.481999,.1714818],[.4479431,.5178575,.2106008,-.3131679,.3578986,-.0190777,-.3537788,-.2901839,.4992229,-.1928277,.2660632,.4718654,-.4060114,-.3733949,.2298926,.3609046],[.3941899,-.1506202,.4180063,.0263739,.2784824,-.3023744,-.3236616,.0866147,-.4376337,-.1320113,.032265,.4074471,-.160208,-.1438804,-.0040106,.2427789],[.0737896,-.3171896,.1263274,-.1958406,-.0295011,-.4062316,.1745224,-.3621603,-.275592,-.2049677,-.5317159,.2337633,.2501153,.0899736,-.0428408,.1035246],[-.3629831,-.3336521,-.3067164,-.0792351,-.055265,-.0157848,-.1213229,.416321,.2511573,.2647093,.0725671,.2904911,.0042373,-.2853402,-.2030546,-.450233],[.1735615,-.0253299,-.2992404,-.2893038,-9879e-7,-.2021473,-.0120843,-.1237663,-.2650655,.2822094,.2875387,.168103,.1692568,-.2523335,.1516784,.1493285],[.243254,.323657,-.0755754,-.0537259,.0976245,-.3117285,-.3056439,-.0329677,.4301677,-.0461309,-.3661034,-.0295408,-.1337114,.0597863,.1430465,.1707177],[.2416983,.108949,-.1858859,-.0099849,.2831884,.2216837,.0310746,-.4546333,.111096,.1195103,-.1728497,-.4385693,-.2504332,-.0849224,-.093954,.4465747],[.1554287,-.0561384,.268633,-.2095818,.230186,.3552291,.0420026,-.2679808,.0660869,.204215,.263001,.036948,.2538574,-.3699657,-.4262455,-.2984927],[.2567335,.3729796,-.2135323,-.032394,-.3912158,-.2393615,-.2248398,.0399529,.2915051,-.3548208,-.048212,-.1654966,.2106876,.080282,-.2204942,.2095306],[-.1148907,-.3546161,.321717,-.0818895,-.1918572,-.256194,.2089483,-.1574021,.4076686,-.4137022,-.1122177,-.3504333,-.1132836,.1224712,-.0435805,.2614001],[-.0500282,-.0859848,.4323399,-.0127279,-.1236584,-.3810337,-.2319778,.387808,.2329773,-.077627,-.1591781,.0880809,.0540904,.2635775,.5779793,.188664],[-.2394854,.2127287,.09048,-.2984762,-.3783453,-.2091289,-.2506743,.3327295,.3598381,.2220968,.0322249,-.3584798,.0754907,.2831295,-.3324674,.243196],[.1737961,.1890279,.1450981,.3272375,-.1698404,-.1113182,.1892735,.4372511,.4180773,.4194673,.0810111,.0705978,.0375108,.0487708,-.2195373,.0137172],[-.3125814,-.1724015,.4027862,-.4364642,.2177693,-.3164803,-.1908061,-.2009888,-.029481,-.1559711,-.2922705,-.400234,-.3358673,.1842349,-.0864221,-.3086969],[.3529145,.1355706,.2813224,.2535682,-.3269173,-.3529399,.0537608,.3434378,.2500678,.0508227,.4543409,-.0729779,.2904792,.3787822,-.2721078,-.170164],[.224303,-.1443133,.406808,-.2758648,-.2094948,.3243801,-.0122631,.096545,.3264918,.1653011,.2175985,-.1662024,-.1854015,.1078813,.3764041,-.3338482],[.1037646,-.0909865,.0150342,.1123543,.1467904,.368846,-.3411699,.0766344,-.0594715,-.0239336,.0497429,.0827786,.2428107,-.0836149,-.1612527,.2132644],[.4061311,.2980117,.1884546,.1200728,-.2480327,.1035716,-.0415159,-.1756229,.1751905,.3186126,.4083539,-.183632,-.0216586,.3658862,.3555154,-.2003211],[-.3847486,-.4494583,.3816021,.3689579,-.2505206,-.1384148,.3987807,.4603063,.1285118,.2796715,.032724,-.1427253,.0277241,.1708716,-.2400394,-.3513158],[.1878418,.3736698,.0590392,-.2959705,.1260848,-.1019521,.0673161,-.1053288,.4034034,-.3282683,-.3942537,-.2704871,-.1380793,-.0159631,.2656284,-.3167456],[-.030045,-.0686634,-.2357017,.1296718,-.316892,.0442372,.0281014,-.0769582,.1221788,.2746296,-.1806107,.123677,-.0855973,.2774206,.2310299,-.054372],[-.364981,-.1894691,.3070463,-618e-6,.3940486,-.2449076,.1693939,-.2569748,-.1451952,.1829119,.1067443,-.3205869,-.1843501,-.0734091,.3640059,-.4941657]],"0/up0":[[.1479152,.0706501,.314574,.180437,.0016262,.431059,.1229602,-.3649017,-.2366672,-.1594027,-.2621334,-.0846811,-.209628,-.1744965,-.1591472,-.4044942],[.0453183,-.0272922,.2405036,.3162063,-.2321067,-.0837254,.1860326,-.1232847,.3070423,-.0185358,-.1177712,-.3666503,-.1496496,.3204582,-.1002291,-.4724751],[.0511999,.0168062,.438993,.1766916,-.263766,.0424401,-.0553475,.1666651,-.3411681,.2113641,.1667261,.3022228,.0970263,-.4073806,.2620802,-.3555847],[-.0714845,.2999258,-.0481124,.2790105,.0234077,-.0979689,.00916,-.282402,-.0492864,.2961972,.2071678,-.4259503,.3833076,.2136919,.0608857,-.211999],[.3783745,-.2253814,-.2786296,.327234,-.1485369,-.2039107,-.0501123,-.3875007,.31544,-.3990196,-.0334157,-.0707085,.265803,.4181063,.1471501,.3563225],[-.1566338,.4600044,-.2462885,.2213797,.334111,-.311884,.1465338,.2591369,-.0615907,-.3733358,.1565827,.2610659,-.0439877,.1094569,-.3444707,.4386658],[-.0123758,-.3382703,.05972,-.2334557,-.2751918,-.083811,-.4376329,-.0504427,.449024,-.3010789,-.1266056,.0127317,-.2166771,.0952532,-.0919924,.0318571],[.3232393,.3587127,.1991483,.1365788,-.2203925,.3128254,.0303988,.0316679,-.1338505,-.2619644,-.2513374,.3751376,-.3074089,.2072539,.5406294,.3003373],[-.0365269,.2129645,-.2593967,.1520909,.5390895,.4743557,.0812822,.166777,.1383258,.2116726,.1470504,-.317081,-.3819458,.115722,-.3563823,.3672258],[.4452989,.1995488,-.1288805,.3580368,.116071,.4142692,.1372385,.0918441,.3311575,.1938926,-.2625622,-.0095304,.1063811,.1774881,.1297787,-.4569911],[-.0522368,.0340415,.1171138,-.1673721,-.2358005,.1967671,-.3417004,-.4300862,-.0822444,.2009706,-.3799735,.0406409,-.1937028,-.3132949,.0987056,.0274273],[.1940671,-.4120804,-.3945579,-.1926499,.242326,-.088195,.0856485,.1412248,.3074114,-.1356556,.2484732,-.1758363,-.1433826,.0897813,-.2713993,.2216881],[.3803239,.4074095,.0154891,-.1347327,.0950006,-.3698811,-.1949059,-.4327654,-.228533,-.4601851,.4093742,-.1120827,.066817,.2172436,-.1596034,-.1611067],[.3009931,.2666723,.3005355,.0321144,.1378116,-.3044949,-.357097,.1541325,-.3291853,-.335693,-.1395415,-.5684416,-.1377901,-.2541557,.0039723,-.017978],[-.2742011,.1845387,.2376418,-.0475918,-.2287086,.1755015,-.2626616,-.0279239,-.2549822,-.2010249,.0889084,.1848735,.3048685,.0795347,-.0411627,-.2045967],[.1493811,.1081482,.2150772,.23994,.5296744,.2656989,-.1129499,-.4314711,.323974,.1725984,.2894421,-.0235047,.5057668,-.3852617,-.2585203,.1822045],[-.1665139,-.0408662,-.2195863,.3316373,.3015229,.2910719,.2515174,-.3569942,.0829136,-.0059788,-.2031627,.5229901,-.0481398,-.4826201,-.0530315,-.207791],[-.050016,.4708833,.0587255,-.3513863,.2595862,.3207164,.2531612,.2417004,.3645086,-.2904846,.2721233,.3872361,-.0429467,.2042427,.3053978,-.1352696],[.3011462,.2445567,.0575067,-.2390858,-.2461607,.240961,-.2613808,.0145047,-.2063883,-.2254026,-.2821058,-.036595,.1046646,-.1269647,.3765799,-.0300128],[-.197597,-.4558145,.2459701,.4291114,.1384354,.2242163,.0975623,.3264458,.2824967,-.2071351,.4312464,-.0239556,.4003879,-.2966589,.2422144,.4053257],[.2131355,.1216561,.1190898,-.1797216,.1284216,-.4833042,.0268078,-.0775503,-.1915369,.3898106,.0198437,.3816562,-.2181694,-.4196997,-.3225745,-.2752537],[-.1660252,-.0028379,.0571206,.1916722,.4015485,-.1641114,-.0136853,-.2382672,-.2138547,-.1705707,-.431644,.1553366,.2648893,.142705,-.0501052,-.1241974],[-.0671722,.0457062,.5194566,.1355009,.0258754,-.0915293,-.3775746,-.2192438,.2779336,.2101633,-.0982676,-.2090207,.219986,.4188558,.0260396,-.0734661],[-.4725496,-.3322529,.0677018,.1065549,-.1337258,.3201381,.3307169,.1668687,-.4213204,.4631973,-.3582006,-.3927426,-.0456948,.2710115,-.1492924,-.1434935],[.1568814,.0042075,-.0649425,-.0728652,-.1327816,.0700185,-.1147559,.1447774,-.0647465,-.1109004,.189812,-.3736163,.3144928,-.0132998,.2184446,.5323106],[-.0663945,-.0159453,-.0024279,-.0421486,-.2777606,.2973321,-.041088,.0921332,-.0743299,.4040547,.029109,.2938996,.0939288,.2856125,-.4424568,-.3971282],[.3240102,.1055046,-.2195131,.4221815,-.3825191,.0985866,.028374,-.008068,-.0526693,-.3230818,.2146096,.1309311,-.0625961,.3029071,-.0121536,-.0987093],[-.1564032,-.334286,.1687805,.0589546,-.375986,.025594,.3697309,.4378989,.3247118,-.277742,-.0380372,.3572971,.3622919,-.4215004,-.1606907,-.3214808],[.2729919,.405071,-.0359444,-.294916,.5447737,-.0398086,.0243765,.2113738,-.3216585,.1102572,-.0657394,.3025143,.3276794,-.3009361,-.6334779,.0568101],[-.1342547,-.3784678,-.268737,-.0058911,.0337632,.3787968,.2716245,.4147537,-.1384606,.1414719,-.5341732,-.3685335,-.1308686,-.2692252,-.0031426,-.319194],[.2127149,-.3356674,.3318387,-.1727013,.0139183,.0206767,.309627,-.0740003,.0828028,.3338132,-.1524595,.3771494,-.4329162,.1475405,-.2264637,-.4877347],[-.3584111,.2944488,.1009955,-.4275393,.2655542,.2490038,-.281847,-.352392,.0267426,-.1295266,.3383555,-.1256984,.1606715,.3380038,.020628,.3228739]],"0/down0":[[.4005736,.1793748,.1196753,-.0728555,-.0440365,.1498712,-.2948261,-.117099,-.0343604,.3162589,.1327971,.1925897,-.2986838,-.2627028,.1811593,-.0970003,-.1011277,-.1341665,-.203946,.1259384,.1028397,-.1470377,.1291152,.1492919,.166547,.0285739,-.0448445,.1415294,.1279646,-.0285225,.0741241,.1776166],[.2746465,-.0991689,-.1648081,.0971844,-.2485239,-.2642868,-.0316456,.3089702,-.2758318,.1124538,.1476816,.226843,.1527162,-.1129281,-.0050061,-.2577878,-.0762879,.0323787,-.0345041,-.2011071,.0818029,-.0788268,-.2556643,.2597742,.2631639,-.131978,-.0771009,.2832122,.2836851,-.0269357,-.1096033,.2966247],[-.3354016,.2149432,.001121,.1405146,.2947116,.0878677,-.1655355,.0974059,.1496508,.2738316,.1093105,-.0345259,-.0234095,-.2865977,-.1360844,-.1997297,-.2441396,.0513595,-.1036546,.0543605,-.2177082,-.1279729,-.1044956,-.1438191,.1520068,-.098526,-.1210449,-.1613937,.21401,-.0217487,-.0192211,.3066266],[.0535048,-.175036,.365224,.1875885,-.1991476,.2131426,-.044326,.1516944,-.1114612,-.3032439,.3250116,-.0594443,-.2361831,.1922374,-.0979091,.2399729,.208577,-.1474973,.1624703,-.2752082,-.2708072,-.2099065,-.0949089,-.0756702,.0299836,-.0681525,-.0903822,.1843416,-.0119259,-.2759594,.1064438,-.0233354],[-.0153267,-.0287584,-.4073409,-.1450605,.2631878,.1983354,.1234133,-.2323771,-.0966929,-.0571078,-.1683181,.1012793,-.2291831,.034823,.1511904,-.2719414,-.0861963,-.4277639,-.1132576,.2278681,.0983816,-.2140449,.1716596,.317423,-.0178708,-.0773979,.0535492,-.0373191,.0182756,-.2932702,.2749002,.0047335],[-.0988866,.1899571,.2109446,-.1445885,.087096,.1320339,-.0551456,-.1101986,.018218,.1281076,.2711452,-.2056214,.1701423,-.1160317,-.0740098,-.2947106,-.1216187,-.0165103,.3437493,-.2846672,-.0224392,-.3611716,.1076628,.385826,.1979827,.0678859,-.1901297,.1960646,-.0333053,.1129482,.2468368,-.1319939],[.0075584,.3021467,-.0329466,.2633864,-.2239983,-.0883416,.2568866,.1147361,-.1446853,.283233,.153578,.2483153,.2845587,.0153536,.0165844,.133762,.3322127,-.1649865,-.3481379,-.0379156,.2580238,-.1173193,-.0052734,.1622238,.0707182,.1408958,-.0727709,.1989128,.1995548,.0825931,-.1042068,-.0452591],[-.3834176,.0340516,.1175397,.1270363,.1736074,-.2051732,.1626554,-.0109711,-.2315126,.0980188,.2180709,-.0298902,-.1064593,.2456924,-.2394414,-.214677,.0493146,-.1922207,-.1754653,.3156525,.2034459,.1226526,-.1137678,-.3114017,-.0544406,.1622462,.2261758,-.3833468,.184618,-.1962515,.1299068,-.025186],[-.0659577,.0423287,.282109,-.1752855,-.3348852,-.2450369,.0201827,.068632,.0573233,-.1144082,-.057797,-.072933,-.1252426,.1094287,-.2215373,.3278907,.1117435,.0617459,-.2034123,.1902675,.2450202,.042509,-.2570956,.3185871,.1547274,.3334165,.0881513,-.0802667,-.099206,.073556,.0999473,.2782162],[.2069881,.2562329,-.0085062,-.2710663,.1203472,.126183,-.0456056,-.063117,-.1431788,-.3478233,-.2018617,.3459705,.2885404,.3046505,-.0919521,.0353514,-.2080131,-.1035397,.1115034,-.0515561,-.2566252,.1317147,.3055352,.2723402,-.1196959,-.1686271,.0831063,-.2924416,.0161535,.0859519,.2970346,.0299783],[.1272677,.3109942,.2018161,-.0172402,.2004252,-.1115957,.1067335,-.113331,.0598588,.0248195,.3461955,-.1811274,-.2555083,.0048837,-.0403013,-.2285876,-.0272173,.2403077,.0152174,-.2427588,-.1835202,-.0681572,.0672256,-.248524,.2897702,-.1364629,-.1453428,-.0210125,-.2595287,-.0479727,.0245347,-.0625827],[-.0221084,-.133018,-.029287,.0555045,-.1077679,.1239221,.0358918,-.2502932,.1435408,.0747278,.4342918,.02384,-.1713909,.2615253,.0959084,-.2173379,-.0560857,-.2298468,-.1295715,-.1819046,-.1654217,.2289827,-.2051887,.3745837,.1590119,.1807832,.0191435,-.1600519,.1735867,.262601,-.2287956,-.1490067],[.1530989,.1032943,-.2006667,.2125092,.1697516,.1141541,.1398064,-.0972557,.0667393,.0159524,.0315232,-.2090902,-.2520537,.136972,-.0170067,-.0177667,.0258581,-.123965,-.010129,.0055358,.4250723,-.0281667,-.0139283,.0361929,.1022223,-.1543721,.2734799,-.013061,-.0580915,.1985959,.1026933,.1016146],[-.0632126,-.0539735,.0916539,.2436961,.1665521,-.1284119,.2574491,.1922624,-.2811297,.1341391,-.0904152,-.1661751,.1619925,.2720617,.2659344,-.2854586,.36153,-.1614264,-.01213,-.2809645,.0968923,.0289067,.1337298,.0642551,-.3480679,.0521463,-.1405635,.147929,.3198388,.0612055,-.374602,.2117836],[-.174584,.0442711,-.1845874,-.1586573,-.423702,.2748835,.268481,-.0390529,-.2332698,.0941677,-.0327922,.2640809,-.2635703,.1104829,-.0814546,-.2633482,.0419181,-.3100879,.0162223,.1775913,-.0882643,-.1331143,.0998831,-.0053225,.2323547,.1031847,.1428122,-.1733964,.1147743,.2820208,-.1347295,.0024041],[.0707046,-.18952,-.0059615,-.1363797,-.1718903,-.1590804,-.1795933,.2706189,-.3729258,-.2980977,.211481,-.0438714,.1738778,-.1776464,-.0877705,-.148803,-.0864326,.0423877,.1441145,-.0405702,.0050921,.1984322,-.0384032,-.1364248,-.1677762,-.2441096,-.1240996,.1315208,-.0440954,.0696815,-.1674213,.1098364]],"1/Q":[[.2385868,-.346027,-.3155711,-.1419386,.3084947,.1373444,.3898615,-.4228196,.2309028,.2722726,.0071777,.1228823,.1584801,-.2779331,.2233752,.0118696],[.2783968,-.2042167,-.0333741,.0334201,.1320465,-.1937511,.4659956,-.0246255,-.108376,.0496639,-.2668577,-.4003896,.0850664,-.0554828,-.0199941,.1209365],[.3405921,.538503,-.3107788,.2983756,-.0222698,.2814712,.0804983,-.6218222,.246139,.2478667,.3120214,.3876522,.0179435,-.2401243,-.2297723,-.0185861],[.0946913,.2344026,.1505595,.1783788,.3022728,-.0019023,-.0330049,.3084993,-.1102694,.5138183,.117497,-.152859,-.117162,.4085312,.1175092,.0968508],[.2390557,-.2094823,.150278,-.2043535,.475289,.194241,-.1221623,.0545854,-.4694746,-.3398517,.2045097,-.1325342,-.0077518,-.0388839,-.0336349,-.2631013],[.3153351,-.3009371,-.2683076,.4784868,-.1672839,-.4725212,.3393494,-.2572271,-.1534196,.3420284,-.3269182,-.3791116,-.0889639,.0899417,-.175581,.0944265],[.1860545,-.1690027,.1547919,.0242474,.0049553,-.1621927,.1533241,-.2959632,-.387604,.362273,.5502044,.2502253,-.0737957,.4374852,-.4702321,.0866925],[-.1411189,.3339084,-.2550243,-.2702316,-.0024399,-.372108,-.5194219,-.2299213,-.4554735,.021318,.1072191,-.1068037,-.2941312,-.1887751,.1182501,.1422196],[-.3178734,.3475908,-.4380968,.0642345,.419338,-.232299,.0943718,-.5119658,.1120785,.2695865,.2345695,-.0808687,-.1260476,.3649834,.1863993,.0247568],[.1389346,-.2809523,.1875946,-.2542255,.3300332,.2886006,.1193316,.3682311,-.4125422,-.204344,-.1818498,.0671502,.571866,.1430495,.0031153,.4574732],[.2881388,-.4775903,-.0369376,-.1855748,-.171122,.3911513,.0168578,.2610875,-.2947665,-.2319752,.3956702,.2140726,-.1882062,-.0207445,.4965121,.2989745],[.0787857,-.3021044,-.1578901,.1405276,.4168131,.3396811,.0296186,.4073382,.0896259,-.2686975,.4335242,-.3035662,-.0246988,-.3505945,.4238438,.0358468],[-.1961135,.2176742,.1060696,-.0023464,-.5779913,.0173219,.2554764,.0179066,.191902,-.1473182,.4932628,-.0444667,-.4099557,.0469883,.2900171,.0255907],[.5185376,-.2858451,-.6149405,.1649132,.1097826,.0090333,.2355033,.0831744,.0980334,.1604327,-.1968524,-.0753174,.1250884,.4359699,-.1935161,.2291959],[-.2529849,-.1936522,.4003236,-.2371889,.3112031,-.1485816,.0377802,.4562774,-.3879243,-.0524834,.5199011,-.0434106,-.0917892,-.3489396,.2311608,.2269588],[.2126539,.2485825,.4318119,-.4120549,-.0642001,.2041285,-.0708609,.0511025,-.4071263,.0496039,-.1529407,.2905793,-.0067961,.1153422,-.2621391,-.0628921]],"1/K":[[-.2157288,-.0752878,.0675184,-.1852664,-.1526985,.0715873,-.1285953,-.1164851,.1467443,.0660295,-.2646794,.1865703,-.3096171,.3470769,.4206377,-.2353763],[.2450572,-.0211544,.5458275,-.4067762,.4403357,.2323688,.1360764,.4598265,-.304639,-.2252818,.147712,-.3245548,-.2621487,-.1296848,.4476102,-.3710144],[-.2119828,.1208444,-.2220945,.1532993,-.4760034,-.446266,-.2390335,.1068963,-.2677424,-.0163676,-.2955885,-.0148961,-.2531911,.1445949,-.1382156,-.3783393],[-.318526,-.3846327,.2718145,.3570397,.5453339,.1067863,.2446236,.3554679,.200284,.0521364,.014139,-.0314416,.0356218,.1995938,-.4025185,-.4754204],[.0439946,-.1449828,-.2218735,-.2352474,.1612068,.3758209,.2469123,.1520873,-.5194222,-.2749292,-.1965274,.2734914,-.1292851,-.2837929,.0928444,.3797569],[.0552154,.0132078,-.0886978,-.0968809,-.0294169,-.2794679,.1160747,.1364992,-.2024693,.0425756,.5132239,.050606,.3721318,-.1557738,.33038,-.1736568],[.2712139,-.0500928,.4019194,-.1011854,-.0727993,-.0480187,.1063941,.5132564,-.1395711,.4863685,-.212385,.1044256,-.2576066,-.377049,-.1629342,-.1892003],[.0217015,-.183947,-.2381636,-.1729202,-.0036558,-.0664186,.0869548,.1511909,-.3233255,.2999491,.4061667,-.449397,.0238339,.2036558,-.1529329,.1616299],[.3153297,-.3474086,.1019496,.0915131,.3233979,-.4030734,.3496536,-.1130713,-.0499005,.2608569,-.2412303,.25697,-.3004263,.106529,.4174956,-.0285284],[.3194505,.0532173,.5203177,.3163536,-.1030026,-.3603778,.338979,-.283318,-.0863235,.5262723,.2740874,-.1102968,.1154392,.0448726,.1313732,-.4119606],[.1230291,.3167183,.2487552,-.0596342,-.0190182,-.5288133,.183979,-.0461568,-.0412164,-.6245296,-.4173149,.0650441,-.1082396,.1241764,-.3555922,-.3055412],[-.1727506,.095668,-.0999001,.2283558,-.3616107,-.49249,-.2286638,-.3392598,.1760371,-.0266005,-.3045788,-.283108,.1077026,-.2909018,.0015106,.2611543],[-.5114906,.433225,-.2611305,.2027779,.5935734,-.0995071,-.5210562,.3778152,.2865043,.0407839,-.20668,.2869828,-.4804335,.4087038,.4402521,.371792],[-.4091323,.120421,-.1488644,-.0849162,.5160291,.3971537,.2389017,-.4356688,-.0426564,-.1846085,.2911135,.1383746,-.0672679,.0217194,-.0331386,-.2408453],[-.3043444,.3148164,-.1008428,-.4992158,-.0564361,.0921152,.0048614,.2298286,-.0264502,-.2613608,-.1011342,-.1750428,-.482355,-.2201924,.3094486,.1226454],[-.0763381,.4608591,.2541735,-.2513752,.0798021,.2525668,.0332201,.4060016,-.0495048,-.347269,-.2011731,.5647607,.154415,.1572546,.2297186,.1982066]],"1/V":[[-.0705694,.155216,.0699487,-.2141501,.3317525,.4383196,.2972557,.1989157,-.1733176,-.423743,.2704657,.2723354,-.2064363,.2407153,.4478974,.1204038],[.0263453,.0681913,-.3003223,.2097606,-.0495729,-.4146485,-.1191027,-.0993956,.1929785,.3696815,.5275641,-.0607802,-.248162,-.3282723,.2570475,-.4039875],[.1671399,.1568146,-.0282728,.1922205,.2698624,.0487934,-.2026981,.109906,.0321341,.24561,-.2463491,.4611316,-.0212752,-.0874299,-.3133959,-.1879578],[-.0762327,.0231398,-.0591111,.2887867,-.4177309,-.0213274,-.0806927,.2795594,-.319159,.3194224,-.2615213,-.0952132,-.3532142,.3435236,.2557851,-.2514816],[.1287361,.0258401,-.1285909,-.0557975,-.2787309,-.2268303,-.1853672,-.2480919,.0872911,.1216851,-.2952539,.3968391,-.1458917,-.3372282,.3523669,-.2069662],[.0480127,.1310097,.1558798,-.3554969,-.1177828,.4047871,-.1625029,-.4234555,.0271828,-.1626389,-.3452399,.077534,.4946763,-.1779989,.1074924,-.2986299],[.0228127,.0413363,-.2457827,.1196421,.1621496,-.4271316,-.1933972,.4257352,.2427098,.4157455,-.0977765,.2291024,-.3499347,-.2257399,.5230011,.0440966],[.084243,.2281439,.1921469,-.2855327,.2238002,-.2484013,.4141387,-.0615924,.2465058,.0957234,.1687573,-.1660325,-.2308938,.0651611,-.4079908,-.3537755],[-.2569625,-.0807345,.2535792,-.131303,-.3117538,.0637958,.0544414,.2859347,.2488027,-.1035086,-.2814051,.3125878,-.2744378,-.0866951,.4318096,.217145],[.2885911,-.1119417,-.209351,.0957248,.3641231,.1724617,-.179964,.2507673,.1390568,-.0463648,-.380046,.0825426,.1430079,-.0023438,.1138954,-.4054671],[-.3027382,.1527314,.1179356,.0518279,.4271199,-.0889074,-.4310007,-.2514148,.3415609,-.369406,-.1666823,.1913552,-.2155851,.1157657,-.0387324,.0055715],[.1191847,-.2795922,-.328016,.0175572,-.1484783,.4123397,-.0923565,-.2985694,-.1838175,.4693401,.3781067,-.3476857,-.1840075,-.1340545,-.21698,.4650321],[-.089929,-.4170108,-.1108742,.0792172,-.2904042,.3949296,.2670652,-.1899659,-.104082,.2107967,-.3114201,.3171052,.3454565,-.421436,.4502707,-.172052],[.3047263,.0245911,.1277301,.3811151,.0926922,.040179,-.3534026,.1660767,.3766168,.3358234,-.4184401,.0352816,-.1411821,-.043613,-.0758908,-.329152],[-.4348572,.222615,-.1567679,-.1360578,-.3558507,-.3579307,.4769438,.1365763,.3549842,-.159915,-.2598213,-.1480678,-.4048876,-.2650065,.1370888,.1865169],[.2736016,-.0956102,-.1547091,-.2021434,.346883,.2141533,-.2323475,.2376931,.2736492,-.0147811,-.294232,.3696355,-.0376246,.2752786,-.1423707,.1798079]],"1/O":[[.1303873,.2348656,.2999706,-.465547,-.0186864,-.2100973,.2421375,.4018502,.1317787,-.1478935,-.1469662,.1096066,-.2284938,-.1933283,.4340843,.0547729],[-.2842051,.2268376,.3219163,.2381489,.0547848,-.0163179,.3533299,.1468246,-.1445195,-.1990105,-.0110507,-.0133605,.3096395,-.2797406,.4828257,-.2628851],[-.0227138,-.3126575,-.1636573,.0227796,-.2867106,.209386,-.2168906,-.403329,-.1449502,-.2536896,.1164806,.2843336,-.0366309,-.1840225,.373366,.1232131],[-.3101635,.3398537,-.0665922,.5013005,-.3330398,.2115612,.2151998,.0095155,-.1810709,.0910255,-.4172491,.4448507,-.0439752,-.2054643,.4291522,-.3884713],[.3912167,.4174414,-.1127616,-.1963486,-.1314811,-.2787638,-.0828271,-.342332,.4562185,.1429129,-.4107401,-.0795846,.2987933,.434874,-.1795821,-.1031729],[.2380124,.1366169,.2951297,.178589,-.2298003,-.1396873,-.083699,-.330243,.0103184,-.2034686,.0367852,.1526024,.2482918,-.0513539,-.2338109,-.1124365],[.189331,.1025767,-.140493,-.057164,.1076977,.0630727,-.3086492,.114885,-.3908233,-.1173917,.2810219,.1446415,-.432065,.2436968,-.2991567,.0904406],[-.1806984,.4119636,-.2984964,.1043523,.1956828,-.0326748,.2809196,-.3283496,-.0308298,.2316193,-.1860988,-.0620984,.2904125,-.2481723,-.277811,.0769699],[.2282914,-.4858419,.2913252,-.0784651,.0056089,.3336779,-.3492702,.0055901,-.0763492,.5737562,-.0361279,.2471737,.2336802,.0747079,-.2638805,-.1096288],[.2081847,.348841,.3341834,-.1600467,.1426171,-.1907936,.4716021,.2517693,.2188181,.3453664,.1492364,-.2697715,.2413703,-.2943655,-.3859996,-.1207334],[.0182663,-.4445718,.4171815,.4520505,-.1149984,.2427606,-.465582,-.2774858,.1090553,-.3144871,.0349049,-.3019296,.3488821,.6639775,.4100649,.130046],[.1630708,-.1900454,-.3253102,-.1249414,-.0868348,-.4364988,.1636929,.0096702,.0347282,.12533,.2207596,-.3407535,.1375554,.3084524,.3904136,-.3372513],[.1916037,.1917683,.1562833,-.0768426,.3721718,.0064919,.4613014,-.2486467,-.1535198,-.1819732,.2403494,-.2399181,-.0874005,.2379231,-.0965521,-.2811494],[-.3440432,.069984,-.2988715,.2608844,-.2187353,-.0239564,.2389348,.0136089,-.2323958,.0838662,-.3011039,.2063619,.3929688,-.0495302,.0359347,-.1724764],[-.2750672,-.2536877,.2100324,-.2775425,.2655436,.0400457,-.0138165,.2919807,.3549657,-.4761758,.0216876,.40757,.1015794,.3422577,-.0523843,.2208483],[.4807116,-.2240014,.3764912,-.0633973,.187958,.2635151,-.3044264,.3265619,.1570351,-.0349584,-.3173056,-.1471434,.1057688,-.1245319,-.2064785,-.115626]],"1/gate0":[[.0168555,.3050334,-.2632429,-.0612299,-.3292961,-.1052823,-.4558333,.028768,-.4800869,.3759698,.3888068,.4424762,-.1804159,.2152483,.0301912,-.1136924],[.0974197,.093582,-.1812608,.2982922,.0219281,-.2942992,-.3307257,.2877479,-.34441,-.3984425,-.2334317,.3640443,.0872113,.0420428,.3677219,.2725757],[.3561667,-.2452374,-.088044,.479835,-.1825054,.350547,.2900591,-.1479278,-.0176173,-.097935,-.1075439,-.0523637,.1238176,-.4409315,.5820584,.0275689],[.0912057,-.3469402,.1986641,-.4843366,-.1040249,.0132852,.2734606,.4487029,.0600699,-.0426908,-.1864243,.4507963,.07993,-.1972223,-.2059749,-.2996609],[-.0652237,.502009,-.1721666,-.4705832,.3852712,-.1059636,.2437003,.1855327,-.0370356,.6171618,-.0261145,.131749,-.3107983,.1489418,-.1365916,-.2929638],[-.3546884,.0351353,-.0697691,-.110258,.2309804,.204934,-.3759064,-.1549617,.1711577,.5194228,.0983221,.2610682,-.1840312,-.4306513,-.107828,.0815264],[-.4120641,.1336897,.1762063,.0946739,.2913143,.5356245,-.104697,-.0704825,.1370541,.1778757,.3293568,.0960843,-.4619855,-.3366493,.1030134,-.0982824],[-.0468971,-.1218063,-.0337396,.2752228,.4597655,.1823117,.481777,.3599982,-.0982938,.2762979,-.2738665,.3477586,-.0524078,.4416105,.0501549,-.1767869],[-.3389159,.267409,-.0471422,.4301219,.1149258,-.1894583,.2091394,.2299939,-.2705267,-.5088654,.0401495,-.0464142,-.4724037,-.266336,.0234639,-.0516201],[-.0082104,.1580788,.4318464,.0346208,.0591438,.1214491,-.3866955,.3895109,-.2366676,.233055,-.1141741,-.1645109,-.2603877,-.1527153,-.4586472,.3568167],[-.0222914,-.0812445,.0489585,.3634019,-.52638,-.1560516,-.018975,.2770679,.0269979,.351519,.0327412,-.2242421,.3560608,-.2181214,.0929822,.3126016],[-.4823694,-.2540474,.3734089,.2625093,-.0369183,-.1949173,.1596187,.2700536,.483974,.0788592,.1835461,-.2837372,.0782304,-.218458,.2429143,-.4340078],[.1577134,.1059172,.3808267,-.3267971,.551369,-.2227301,-.5393379,.3930474,-.2173961,.0885469,-.1677513,.373268,-.4839088,.2840901,.312542,.3325231],[-.3656206,-.0281851,.0897661,-.3190687,.2958499,.0812205,.3593476,.2440075,-.0147121,.3682087,-.2913754,.3255581,-.0983836,.1667506,-.1694879,.2693845],[.3759939,-.2135157,.2014256,-5371e-7,.1344575,.2258235,.2647511,.3687448,-.1462808,.4321944,-.2580543,.4572139,.0532636,.0538375,.3828446,-.0737462],[-.3303899,.1877307,.0591396,-.2956065,-.2435861,.1957563,.4630015,-.250955,-.2328099,.3318043,-.468758,-.2124574,.3517845,.1412909,.3966206,-.1280249],[-.0245909,-.1816238,.3004414,.2007349,.531588,-.0561004,.3957476,-.0163996,.1890161,.4285606,-.0929624,.0108829,.5390369,-.3051948,-.059787,.2588129],[.1194801,.0740282,.22132,-.287715,-.0598496,.2894751,-.1544796,-.0061801,.1142233,.2321596,.2944586,.0446588,-.0516748,-.4770441,-.4194348,-.2649351],[-.0523372,-.0939074,.0904548,-.4561109,.0130426,.3989707,-.2586348,.2964817,.3993028,-.022751,-.2923166,.30441,-.4906653,.050675,-.0696826,.6522119],[-.4743634,.4308461,.4738362,.1198524,-.3829772,.0579078,.1177953,.3065889,-.4456997,.3563443,.0511259,-.2795901,-.1256787,-.037402,.2949748,.2708429],[.1284011,-.4973199,.4359347,-.0630201,-.3657955,-.0477545,.3672679,-.2520629,.4583227,.3003985,.1376225,-.4024775,-.3619484,-.270558,.3390323,-.3371404],[.4965491,-.322391,-.0638847,.0844801,-.2517458,.2509422,.4551134,-.3172072,-.4483486,.4689863,.0423706,.3724901,-.1242627,.218805,.431982,-.0337234],[-.0081196,.1202085,143e-7,-.1963269,-.2853505,-.3315008,.3097833,-.1647492,.2010554,.1215508,.185177,-.0328957,-.2224083,.5642051,-.3109616,-.2224893],[-.2598936,-.1013419,.2793734,-.1363483,-.1202386,-.04585,.2599307,.1233657,.0937191,-.1070709,.2206757,.4139816,-.0461958,.0910931,-.0302759,.5594646],[.1400174,.4215124,.3059837,-.44517,.2206967,-.070152,-.0363871,-.0842869,.147785,.009085,.0904093,.1416203,.1265312,.1962698,-.0843325,.2275343],[-.028917,-.0962975,.2840394,.4978713,-.3024097,-.3355392,.2066198,.3579769,-.3256048,.3247922,-.3760143,-.0673243,-.0404793,.0867189,-.0194987,-.1897014],[.3828856,-.1543233,-.1303651,.2707495,-.1949798,.0350543,.4220715,.2449137,-.2501179,.2302533,-.0019302,.2768446,-.4918633,.1647823,-.0073897,.5269399],[.4599223,-.0686709,.0963168,-.0159962,-.1455115,-.3975735,-.2492801,-.1267698,-.003935,-.0758087,-.1692104,.2608223,.3159892,-.3409322,-.1678993,-.2418408],[.1187319,.0857076,.1746237,.2872315,.1624123,-.0241188,-.083587,.4740589,.325997,-.1222619,-.0356212,.258848,.4965369,.2766149,-.2352266,.2605109],[-.0921687,-.0502924,.1750803,.4194969,.3171578,-.2635011,.2917921,-.1297511,-.2615289,.1876004,-.1577644,.4532157,.0868743,.2250617,-.22926,-.0513037],[.2663204,.2796575,.1473044,-.3715773,.2227648,.1317534,.1046044,-.2786291,-.0534387,-.0117365,.2117429,.5023324,-.3243163,.1382748,-.1403017,.2864543],[.2839889,.1566755,.4736958,.2417658,-.1685343,-.0074772,.0021009,-.1552128,.1372384,-.354599,-.0698822,.2242632,.2914406,.2508955,-.0315242,.3928899]],"1/up0":[[.1485511,.1006389,-.0940865,.3138517,.3770858,-.4915451,.1832383,-.0923082,.3667203,.2800635,.0704368,-.3366262,.0483121,.3378294,-.0551067,-.1906541],[.0769022,-.4217281,.2952793,.0475153,-.1627701,-.1905055,.4328506,-.536675,-.2404492,.1282973,-.1260682,.1300855,-.0044427,-.2425897,-.3313411,.5153735],[.3440501,-.1214189,.3720972,-.0928995,-.2231413,-.3241325,.1023701,.1699186,-.067959,-.1052866,-.3353177,-.2559243,.4022947,.0818247,-.2779901,-.2913067],[.2755746,-.1213132,-.0830428,.309271,.2730967,.2045106,-.3142488,-.2811155,-.3092811,-.2677648,-.1873413,.0746627,-.415796,-.1915701,.0407349,.4672693],[.275111,.3355917,.1106972,.493896,-.2081181,.0593466,-.4912473,.1294124,-.4507537,-.2408593,.3514151,.1915446,-.2150639,-.04266,-.1122594,-.4709701],[-.4805058,-.4244932,-.1943827,-.1403587,-.1222852,-.3584974,-.0476355,.1939408,-.1114826,.2765367,-.0251606,.287892,.0214084,.0998073,.0213959,.3236608],[-.0494287,.1529508,-.360639,.1114193,-.2726747,-.3818101,.4780012,.3971631,-.3630582,.3588676,-.0188319,-.168212,.2880463,.2420639,-.31707,.3749187],[-.1844019,.173692,.1731094,.1565304,-.1578967,-.128069,-.0580472,.3125774,-.3472032,.2035978,-.3315197,.4638465,.1919009,.1955565,-.3398534,.2760163],[-.2293428,-.0819191,.2065206,.2083683,-.2401359,-.1633203,-.275402,-.4708777,-.2286108,-.0319084,.1553957,-.0775922,-.1172501,-.4132759,.0101382,.4943293],[.1837463,.003725,.1074665,.0040354,.1587669,.2241664,.1874319,.3101053,-.3162317,.2779737,-.2100972,.0997422,-.0512728,-.087263,-.4300083,-.0139295],[-.3119474,.1705252,.2346111,-.2853756,.1558663,.3223425,.0728515,-.3784414,-.1969644,.3549215,-.2539709,-.2021182,.4129127,-.1600098,-.2367657,.2548429],[.1712686,-.3326605,-.0114079,.2369794,.2881885,.1913593,-.0595617,-.0062486,-.1426769,.3260264,-.3033443,.0993367,-.1638927,-.2664516,-.4065633,-.3948942],[.3594393,.0937509,.2019674,-.3473186,.0713683,-.2125208,.0237646,.2160072,.2188717,-.1474612,.0226393,-.33623,.5734778,.0284568,-.2658509,-.4117042],[-.1204988,-.2020187,-.0845902,-.4455232,.3210994,.1947357,.2363045,.0101239,.3027602,-.2732322,-.3437473,.3450619,.2256015,.4176978,.5148498,-.1697197],[.4835625,.4336112,-.3607076,-.257417,-.4183111,-.2058648,-.1424994,.1028379,-.1399602,.1127535,.2898764,.226624,-.224236,.0558458,-.2681993,-.0773953],[-.382695,.0016072,.0272525,-.002775,.1388277,-.00134,.0094588,.4032465,-.2288591,-.2052092,.1351179,-.0390262,-.4285849,-.3876042,-.3563834,-.3508948],[.3554748,.267311,.0609574,-.3084756,-.5024297,-.2275495,-.3045706,.1329319,.020476,.1615757,.1108559,.2637445,.027705,-.0634101,.0102076,-.1371097],[-5933e-7,.2021293,.4010491,.0699251,.1398473,-.1523221,.032603,.3830916,-.0043155,-.1751252,-.0117358,-.1549055,.2986757,.1559364,.0789205,-.3139812],[-.4165448,-.3161077,.2924591,-.3476895,.353565,.0933581,-.2024724,.134888,-.4067047,-.0545922,.3077161,-.1895671,.3895245,-.4220733,-.1069186,-.0697052],[.2681545,.1367937,-.2196006,-.4144461,-.2872162,.3613294,-.3901352,-.1192097,-.0601826,.3357658,.2337474,-.33531,-.1707542,.1968499,-.3579354,.636921],[-.4067129,.2497148,.1594783,.039805,-.1221052,.5171262,.2391324,.4131144,.2413378,-.3284079,-.0529216,-.1528708,.0844145,.3768033,.4856787,-.3516389],[-.0068813,-.0537623,-.4521577,-.2036407,-.3500785,-.3309319,-.0142553,.0567743,-.4111433,.2615376,.3852665,-.1043503,.2021761,.1083837,.0148571,.114951],[.320345,.3989571,.1612724,.0174238,.1898774,.1257921,.204761,-.0778928,.3014085,-.2987951,.2924674,.0747407,.1942231,.4797788,-.3125277,-.4654058],[.059172,-.3684379,.3392527,-.0213894,.3800853,-.2291811,-.4426784,.4060072,-.1074444,.1800963,.3054253,-.488792,-.1735758,-.0323257,-.0170255,.2075552],[-.0327116,-.2968896,.0180818,.1059098,.0347764,.3717639,-.2183065,-.1007351,.2960705,.0620909,.1778669,-.3710095,-.0985894,.4588375,-.1341603,.3455005],[.1097722,.2483433,.2248063,.1830115,.0695246,-.1784521,.2378906,-.2791254,-.2063536,.3470386,.2172406,.38453,.2451338,-.3310173,.1332835,-.145523],[-.1134416,-.376113,.1076013,.3732638,.2605647,.487594,.195381,.1040128,-.1901833,.2140431,-.2920091,-.1146918,.2969824,-.0684574,-.059742,.4226086],[.3792437,.1332688,.0133061,.009985,-.0689209,-.4535752,-.3628166,.2151311,.0272557,.3567544,-.3694586,.4319914,.33841,-.2553224,-.3680371,-.240521],[-.2010576,.0439015,.3486536,.0814682,.074167,.3251581,.4265651,.2531596,-.4707451,.203657,-.1172762,-.2339107,.1722758,-.1097617,.308808,.2904698],[-.1391979,-.2378236,.3601103,-.0668206,-.007219,-.313052,.284036,.3269119,.153742,.2478438,.1674552,-.1306031,-.2646703,-.1706149,-.565818,.2913306],[-.013021,.5250329,.1480409,.1076944,.3608077,-.1718269,-.0431089,-.2813573,.0837328,.3952381,-.3710583,.0066501,-.2898189,-.1570656,.3018498,-.2211071],[-.0065592,.4190471,-.526781,.193478,.5310612,-.2574343,-.5409019,-.2842362,-.2885363,-.1907834,-.0958265,.1955998,-.1428788,-.2138119,-.183692,.4169538]],"1/down0":[[.4213153,-.1694789,.079702,-.151832,-.1508806,.3203231,.2693035,.2946013,-.0404422,-.1646002,.0716661,-.2570981,.2092659,.1602227,.0503478,.2530932,-.2336238,-.0824027,-.0954696,.0026811,-.4488275,-.2099169,.0128273,-.1657571,-.166261,.2631786,.369811,-.0556437,-.1558913,-.1666771,-.2204735,.039961],[-.2238787,-.2949439,.1733197,.2091786,-.1786563,.0949562,.2727645,-.2250326,-.0766508,.1449487,-.1973753,-.2312649,.0652693,-.0864543,.1200819,-.32883,.0777575,-.2675662,.0414667,.2684102,.0558125,-.3589867,-.0039268,.1538833,.0223067,.1456233,-.0097725,-.3152255,-.2564871,.2263426,.0408839,-.3025329],[-.0624824,.0327319,-.0218923,.0095809,.0285751,-.1065583,.375318,-.2358334,-.0903067,-.194056,.3614918,.2881977,.0487037,.0878288,-.2508693,-.2749673,-.4056037,.2552198,-.4246449,.2398896,-.0655919,.0274974,-.0474285,.1802554,-.1216428,-.0690642,-.0767913,-.1053213,.2560709,-.1939187,.0386719,.0627349],[.312346,-.1992078,-.263844,-.2121815,.1525183,.1473857,-.167679,-.1573856,-.2807831,-.0313876,-.0101104,-.0835834,.1258223,-.0035223,-.0374228,-.2222927,.4983516,-.0198844,.0188717,.0819078,.2382537,.0587651,-.195577,-.0155469,-.315604,-.3692623,.1508381,-.0704462,.0018923,-.0465246,.2382536,.3161947],[.1289009,.0404403,.1649201,.2394088,.117339,.0691792,-.0610549,.0508844,.0670434,.2827991,-.0312387,-.232832,-.0011467,.116485,.3430897,-.2174409,-.1333118,.0703503,.216139,.4060986,.3135405,.2207394,.2996514,.4324245,-.1402148,-.2279412,-.1260598,.1032027,.3256612,.0999807,.2001909,-.0720862],[-.1968781,-.0841705,.4539778,-.2265965,-.3797652,-.0120956,-.0804115,-.0099534,-.0964189,-.182713,-.0653563,.0479851,.0164665,.135905,.3247969,-.3581368,.0828945,-.3449395,.3112239,.11668,-.5029282,-.0244118,-.1464711,-.0117548,.1674889,-.2665714,-.4265811,-.3689323,.2207379,-.1516475,-.0028868,.129593],[.2018982,-.1579902,.2562799,.4522753,.3540127,-.0461241,-.2936239,.0645571,-.0552343,-.0439207,.3885391,.1661463,-.1456586,-.264954,-.2043912,.2995281,.2933457,.2055379,.1791427,.4668984,-.0043116,-.233216,-.1842559,.0738384,-.2097095,.2270553,-.1915454,.2526391,-.0461551,-.3161172,-.1579166,-.3065979],[-.1778989,-.396016,.0646721,.0315661,.2476583,.2764739,-.2164246,-.2384403,.027841,-.3250257,.2431461,.0480283,-.2803466,-.0912882,-.0635339,.1340747,.2528287,-.378156,-.1600343,.115368,-.3076587,.1494602,.3691272,.1873613,.1778853,.2086876,.1142576,.2208384,-.2371236,-.4646685,-.2773172,-.044111],[-.3452419,.111149,-.2178475,-.1255057,-.2211139,.1055208,-.1418537,-.1638436,.3078081,-.3362095,.1765789,.3052351,-.341143,-.0327245,-.1555921,.0421819,.1720738,.0971936,-.2678778,.0711592,.1172987,.1527687,-.2204888,.0134114,.0539051,.161679,-.0510989,.3414951,-.3110352,.2544188,.0031659,.1749721],[-.0889834,-.1601865,.2446731,.1692679,-.1717932,.024188,.1734811,.2455925,-.1582457,-.0370584,.2814146,-.0366023,-.2583517,-.3732768,.1535777,.2299988,.3720413,-.2468288,.027564,.3112671,.3011229,.1558827,.2767821,-.0755645,.2013415,-.2518584,-.1026549,.2539479,.0742576,-.0595541,.0078812,-.211278],[-.2309113,.3829112,-.0985361,.0331974,.2220736,-.2274003,-.2381753,.1907484,.0927859,.3572496,.1750471,.1537587,.3074738,-.2290973,.0031402,-.1063006,.2884016,.0187281,-.1606595,-.0108729,-.1359176,.3355268,-.143158,.1316396,-.1872003,.0494976,.0244462,.1458409,-.1742848,.1251164,-.0451163,.0123168],[-.2344793,-.1445075,-.1809769,.2936996,-.1453258,-.0189899,.0819186,.1230204,-.1361849,.3580365,-.1917531,-.1416914,.4377918,-.1155264,-.0440245,.2046867,-.079409,-.0337981,-.3916421,-.0196665,-.3203636,-.0543839,.0493283,-.3500028,.1435073,.0076306,-.2229737,.1607552,.2847312,.1606559,-.2425629,.1747927],[-.0662197,.1630006,-.0159119,-.1075784,.0787972,.0020243,.2181559,-.1804236,.2668765,.0878441,-.0912405,-.0930728,-.2716627,-.108838,.2679206,.3127958,-.3288854,-.1432843,-.0468808,.0249365,-.297043,.0904749,.2101982,.3350085,-.1971269,-.18243,-.1465562,.1076977,-.0404865,-.0808757,-.203063,.2011121],[.1315203,-.1124445,.3681794,-.2343351,.1406132,.1080694,-.0484678,-.25929,.1663306,.1772713,.0367485,-.0178617,.3226368,.3406081,.2238348,-.394185,.1646467,.0402383,-.0074542,-.0797721,.1813183,.3075705,-.0722575,.0322899,-.2181713,.4189218,.1601399,-.1443624,.0115394,.2206007,-.069787,.2286045],[.2897207,-.2668136,.1097858,-.2732626,.0451426,-.352483,.0620416,-.1160685,-.1106057,.0656327,.1023197,.017244,.1903754,.030549,-.1875899,.1871234,-.177819,.042376,.1403751,.1540331,.2794895,.1400949,-.1973289,-.2869919,-.2987213,-.3111146,.3322985,.1455372,.3010924,-.0517082,-.1376738,.2017443],[.3556134,.028763,-.2426756,.0221614,-.0971892,-.3471854,-.1614749,.2548561,.2852663,.1622919,-.0814024,.2417288,.2473783,-.1405349,.0470522,.1663873,.1184939,-.3623737,.0864354,-.3066877,-.0711928,-.362626,-.2229375,.1009724,-.422343,-.0472964,-.3114501,-.2709339,.4777043,.2817637,.3190455,-.1947514]],"2/Q":[[-.3070162,-.2823403,.094422,.1721035,.1763986,.236495,-.0492377,-.0749616,.1640487,-.295181,-.16381,.3111383,.1424191,-.413346,.1570082,-.2195545],[-.1173663,-.2562186,.2345685,-.2233683,-.0923604,.2927302,-.0144924,-.1378274,-.1176354,.2452538,.0145913,-.6504497,-.211466,.273685,-.3465171,.4100596],[.2995729,.3580684,.2025539,.1424811,.2192801,-.4790813,.2322654,-.0467942,.3498776,.1791701,.4262852,.5039717,-.1688691,-.3883965,.3651334,.4288277],[-.2918318,-.1730269,-.1770923,.0139167,.2355253,-.3500989,-.4006954,.4608317,-.6446849,-.2828345,.1123878,.4447125,-.3791396,-.42136,.2720429,.3710343],[-.1875231,.3989827,.5629672,.2352307,.2528124,-.2927267,.1995013,.2598111,.3877242,-.5347828,.0661558,.3951854,-.0805558,-.1935084,.2833886,.6203427],[-.3469964,-.1407274,-.372455,.0736049,.4303356,-.1165123,-.2415655,-.1147909,-.1156406,-.3306076,-.0210052,-.1329728,.4858237,-.5827113,.2725403,.552761],[-.0311382,-.3900093,-.0328234,-.0248064,.6366822,.2981231,.112651,.1652756,.4590311,-.4633022,.3070608,.3653642,-.0925728,-.2772798,.0423086,-.2367048],[-.0704723,-.0120644,.0601455,-.5368878,-.2047349,.3891756,.0691916,.0480039,.0994103,.2455686,.2663271,.3763146,-.3116414,.1969549,.4832841,.1533038],[.1979474,.3819068,.0596601,-.0186362,.4750765,.1256994,.4691344,-.2596027,-.5404162,.3131907,.1345842,.5684628,-.2210466,.2962117,.2129295,-.0247997],[-.161513,-.2216794,.1592539,-.6180622,.0306037,-.2628676,-.2804203,-.2025621,-.1110678,.0294248,.1963177,-.0793024,.297609,-.0791598,.3412195,.3375511],[-.3151356,-.0208283,-.2980275,-.0186387,-.4600551,-.3381357,-.1180398,-.2741095,-.4064157,-.3343687,.245666,.206151,-.0883778,.2173867,-.0307285,-.2492924],[-.097287,.3049434,-.3975957,.003511,.3122909,.0912987,-.3343497,-.4410369,-.430767,-.2249515,-.2500882,.1869725,-.0440466,.0963446,-.3297386,-.0677118],[.1445303,.0048182,-.2965664,.1796028,-.2224347,.2237655,-.41688,.3632024,-.1117806,-.1591268,.3207524,-.270829,-.2182409,-.0375811,.2075941,-.1993707],[-.0029555,-.0138465,-.3680531,-.2874335,-.1657699,.3838978,-.3012966,.4542127,-.1059961,.447708,.2303121,-.1080894,.047639,-.0791705,.0744479,.2624971],[.4157343,-.1319178,.1095655,-.4962112,-.0148729,-.0052745,-.2570303,-.0572811,-.4148036,.0370838,-.6385916,.2190393,-.0312321,-.2284203,-.1623126,-.1223336],[-.0014003,-.3699076,-.1227474,.2152395,-.0131746,-.0847675,.4210886,.283618,.1877524,.3185107,.0259314,.0646279,.0212171,-.319527,-.3150076,-.1566156]],"2/K":[[.3813264,-.2635333,.1791164,.1220118,-.0841369,.3455873,.1618523,.5776031,-.0849022,.0504029,-.4785059,-.1659189,-.1188585,.3025465,-.2527575,.2842757],[-.3383401,.093415,.3241586,.3520398,.0227904,.1648799,-.0723559,-.2372584,-.2192715,.0731168,-.3101654,.0412817,.5072777,.0441388,-.0903611,-.1710887],[.380636,.2323101,-.4485916,-.1755282,.1652011,-.0868169,.4408084,-.3123069,-.5758493,.0585121,-.2155883,.2223066,.01249,-.0541233,-.4378518,.0588921],[-.436722,.4724354,-.568156,.1280983,.3861632,-.2174994,-.1296212,-.3667525,-.3393452,.2838437,.2747417,.4355179,-.1965125,-.3249749,-.2915918,.3970747],[-.2798222,-.4132205,-.3276604,.2462282,-.0582168,-.5643836,.2225975,-.0472604,.2862981,-.3679401,-.3445512,-.0797058,-.2095347,-.5349677,.5732304,.1021662],[-.2016178,.0735639,-.1918949,-.4138697,-.2165876,.2858328,-.223262,.3077087,-.0566416,.5541485,-.424057,-.1774646,.0097949,.2808608,-.2289038,-.2023272],[.0865928,-.0794324,.122948,-.3476392,.0662354,.3038254,.2408899,-.1312109,-.2634197,.431392,-.3382168,.2355919,-.1814979,-.4279716,.4530233,.336606],[-.4152452,.3502343,-.0749787,-.5319661,-.097542,-.2541037,-.4165966,.2104913,.1514616,-.2208739,-.318771,.4246461,-.1396941,.4739907,-.0013175,.3171026],[-.2035523,.5141277,.4433386,.1443566,.3355582,-.1424549,-.2940314,.2059432,-.2876843,.2289202,-.3913349,-.3974059,-.4838172,.0979253,.2729026,-.0803119],[-.2072959,-.30307,-.55362,.1271179,.399412,-.2152899,-.0449114,.1128811,-.4054738,-.2048315,-.4122023,-.1810599,.0369813,.4466748,-.147714,-.119442],[-.127225,-.0373987,.0594635,.2184455,.2964552,-.1027091,.1814847,.0958174,-.0581716,-.3366303,-.3524444,.131893,-.2706796,.1321041,.0368383,.5958031],[-.1420666,-.2879935,.4875236,.0615501,-.2810374,.1321163,.2622629,-.115116,-.2566388,.3210333,-.3628008,.1706687,-.1461737,.1077141,.1897488,.1636697],[.2131801,.1187746,-.0118626,.0846234,.4058598,.2298068,.008789,-.1820232,.1542426,-.1364985,-.0606136,-.2460887,-.3922234,.3750145,.3265674,.0386383],[.1447959,-.1359386,-.0182074,.1989098,.0710862,-.2048905,-.1071852,-.1468823,.043015,.0551163,-.1052653,-.0443462,-.2867556,-.4887495,-.3383332,-.1898073],[-.2774607,.151314,-.4517982,.312836,-.5766934,.3862078,.2235163,-.474627,.0812318,-.3727325,-.3007313,-.1707342,-.5006136,-.251901,-.0746144,-.3194785],[-.2413368,-.01679,-.0805986,-.1258107,.2139385,-.177911,.0082299,.4165915,.2289107,-.1491297,-.0452224,-.2157916,.0370631,-.3443585,.2445275,.2135557]],"2/V":[[-.3721149,-.0442563,-.3448433,-.0419769,.3173263,-.2787216,-.3227792,-.1956614,.3470329,.3222408,.2993423,-.190004,-.0254817,.0102891,-.253232,-.0716778],[-.484861,.1401616,-.2220935,-.0309246,-.0257968,-.0894836,.3474311,.0119284,.1411578,-.2356634,-.1427873,-.0892891,-.397465,-.2577666,-.3415069,-.3011828],[-.0400674,-.1223202,-.1921338,.0419173,-.4241974,.1825031,-.1741436,-.367556,-.002081,.2704889,-.1035307,.3514149,-.2954339,.0521501,.303637,.4171531],[-.0441139,-.4988517,.3466254,-.0344272,-.2999435,-.1726566,-.3761457,.4443897,.1161569,-.1461257,.1299956,.3694311,-.3435369,-.184443,.3876484,-.3266645],[-.160456,-.3189887,.1178044,.1981147,.3777014,-.0146917,-.0302009,.1266138,-.2644727,.0412191,.40236,-.3609225,-.232716,-.1941372,-.3905099,-.4381307],[-.4159648,-.0481029,.1769828,.3137184,.2657882,-.1703322,.2325776,-.1648627,.1882219,.1325804,-.2489265,-.1131196,.127772,.0953352,-.3587491,-.1939494],[-.1293573,.2013345,.3556389,-.1690307,-.1368929,-.2665757,-.3326119,.0727426,.0464424,.5341596,-.2532931,.3039592,-.1641974,-.3900025,.0069805,-.4340353],[-.0235416,-.2818118,-.2248722,-.3470967,.2949238,.390604,.2848125,.0538964,-.1922359,.3338178,.0218175,.245123,-.4770689,.2599742,-.3222058,.4725465],[.0179957,-.3078175,-.4233533,.1035346,-.2743945,.2636175,.2271271,-.184338,-.0151442,-.3473124,-.306741,-.0758597,-.3063475,.0661814,-.1592641,.090813],[-.1398316,.0667421,-.0848109,-.1932747,.023187,-.5810851,.2139139,.2904013,.1979256,.3513645,-.0583111,.0922692,-.0828322,.1077204,-.3893965,-.1839644],[.4685351,.4607182,-.0657955,-.1729145,-.0616998,.1610876,.4974022,.0749767,.322216,-.3648237,-.2212603,.1835222,-.2469387,.2886157,-.1652919,-.4140128],[.0334303,.248253,-.0861748,.160065,-.251521,.0636179,-.1655119,-.0715931,.2270969,-.2268089,-.3581688,.2314631,-.2692485,-.0021752,-.330826,.2982664],[.3204274,.046046,.2623845,.3532584,-.106462,-.1167537,-.2391236,.0865931,.5184354,.1476467,-.231985,-.3494622,-.5246062,-.3725758,-.2283437,-.2262292],[-.1471173,-.0848336,.2980539,-.0940354,-.2194621,.1920384,.0994114,.1068177,.2607315,-.1681843,.0907429,.0584277,-.0081785,.2969554,.3839578,-.066909],[.1527258,.2617003,-.2089071,.3615499,.1508014,-.079267,.4271273,-.3535602,.2795791,-.1852958,-.2355968,-.0860614,-.649247,-.2187052,-.259554,-.0126892],[.0180312,.4197413,.2716289,.5486528,.2020613,-.2613484,.3027426,.3152597,-.1491005,.1683715,-.1900395,.1655203,-.1608014,-.2971442,-.0198683,.1036025]],"2/O":[[-.0894657,.0749108,-.262615,-.2076331,.0030967,-.0274117,-.4324053,-.0649329,-.2496418,-.3928289,-.3713868,-.4339462,-.1876919,-.1858616,.2872917,-.026492],[.0417674,.2580256,.2821645,-.0484953,-.2008133,.2799444,-.1824161,.0594587,-.3735637,.150297,.2489321,-.0157293,.0722175,.0982688,-.1227642,-.1819681],[-.3572151,-.1135219,-.372143,-.5379711,.0595226,-.4005828,-.2278161,.0292862,-.033065,-.2413126,.2691618,.2534034,-.1983838,-.137219,.2076964,.1208805],[-.2735652,-.1692878,.5201105,.0542743,-.3481809,-.0485984,.0140396,.2547418,.1837451,-.419223,-.0488305,.1232128,-.1864779,.113168,-.4961024,.3419144],[.189846,-.1666921,-.370469,.0418973,.1846777,.0748464,.2922282,-.1950693,-.034802,.2146598,.2048393,.3131503,-.2149495,-.2661423,-.137217,.315196],[.1143323,-.0532503,-.1058852,-.2542898,-.1188755,-.3279536,-.3960792,-.5412247,-.0359013,.447979,-.0061591,-.1657176,-.2549657,-.0239445,.1430904,.160511],[-.3122512,.1524619,-.1896789,-.1148217,-.1835571,.1126573,.380118,.2817882,.1147707,-.2129294,-.0371462,-.2048545,-.195667,-.3273154,-.1108773,.3288409],[-.3213599,.0485265,.3215004,-.2531278,-.4818087,-.5511515,-.4357658,-.1232484,-.1066713,.1671869,-.1487771,.1022393,-.2226405,-.4281219,.2279351,.3707087],[.3963387,.2456395,.1937569,.0715541,.2255462,.1419847,-.240363,.1891927,.1873736,.3281707,.1755141,.0450662,.0217293,-.3817658,-.0075989,.5266562],[.0667119,.0567655,.3015115,.1823737,.02655,-.3554123,-.3035673,.0390347,.3268091,.0130525,-.2486622,.3681227,.2986257,-.0019319,-.1148059,.1231871],[.3383117,-.1612426,-.3204027,-.1997584,.2642855,-.1392118,-.1513289,-.0012009,.061352,-.1493943,.208258,-.1057319,.0266177,-.0847601,-.1801877,.3015033],[-.4024518,.3925384,.1195378,.2251191,-.0539652,.3968215,-.0842266,.3357801,-.0924382,-.0360685,-.1743404,.1188408,.2349548,-.3641087,.2769361,.0022869],[.0488408,-.3588564,.4816633,-.1002926,.4979452,-.2449991,-.192685,.1442742,-.1911715,.2889118,-.5502989,-.3620876,.3027007,-.1690756,.2569424,-.0145786],[-.2659453,-.4975727,.2460637,-.0380269,-.3146995,-.2234719,.1895777,.3313209,-.0686065,.1776686,.1094573,-.2835505,.3015253,.299554,.1689291,-.0942913],[-.0519297,.3101563,-.3662413,-.1135553,.2914414,-.2856894,-.4695662,.1892067,.2794036,.4232891,.1313642,-.268345,-.0871581,-.1770422,-.4774136,.1515563],[.1596499,-.5356315,-.3502118,.2555985,.2741042,-.0350368,-.0123745,-.4259094,-.5178023,.1939453,.2909504,-.4131668,-.4573906,.2759134,-.0760291,-.0422917]],"2/gate0":[[-.0926484,-.1923041,-.2480567,-.3662238,-.2198616,.2847726,.1902183,.301996,-.3914617,-.1032972,.1149717,.5079775,.3943066,-.3608381,-.5305197,-.4564551],[-.1920627,.0980489,-.0800342,.1648176,-.4351093,.3830783,.441021,-.3852035,.3210063,.0539752,-.1282418,-.2473008,.4898201,-.045297,.1200628,.004877],[.3127938,-.2775077,-.493645,.4185892,-.5265723,-.4236659,-.4283025,.1968953,.0655864,.3691747,.3472415,.1966773,.3898373,-.1089041,-.1467097,-.0407107],[-.3906981,.0893448,.3746096,.4942404,-.479541,-.0965818,-.2339785,-.2098941,-.3017776,-.3315231,-.3151224,-.2391566,-.4396335,.1874896,.0545732,.1310635],[.4146144,.3901311,.3280656,.0998706,.1331256,-.5387507,.1134121,-.273803,.2931991,.5448428,.0290373,-.3242342,-.1751929,-.1155141,-.5046654,-.6262798],[-.5064402,.350095,.1694852,-.3060626,.4325583,.2100463,-.2093183,.0240072,-.2821145,.3829138,-.0559189,.3133982,-.4366045,-.4146246,-.320721,-.4334673],[.1522728,-.1537129,-.1493805,-.5441485,-.3710177,.3049342,.4110599,-.6786814,-.2414449,.0068247,.0571299,-.0680174,-.2336808,.5318077,.457455,-.1935221],[.3961261,.35841,-.4292811,-.3913601,.0166082,-.2428174,-.1933397,.3612873,-.3045828,.0152544,-.1766059,.0403182,-.2511391,-.1893454,.0730095,.2631133],[.0892351,-.3214447,.5269039,-.2504668,.1091876,-.215913,.2642057,-.1280073,-.1338197,-.0676891,.4037538,.3970499,.1763406,-.0892416,-.2230393,-.1121896],[.1645032,-.3652584,.0924322,.4629716,.0377957,-.4439788,-.0357226,-.320604,.4554711,-.478462,-.0300283,-.1383454,-.0201238,.3418421,-.7027029,-.3932532],[-.138378,-.3617493,-.12738,.0787505,-.295911,-.595365,-.0170611,-.4845093,-.2511891,.1111565,-.2992835,.3436334,.1656936,-.0362595,-.3681436,.3041268],[-.0516425,.5343891,.1192059,-.1763335,-.1473276,.4038067,-.0396874,-.079234,.5432042,-.1194492,.3688153,-.3495174,.3286953,.3908569,-.3966744,.0300303],[-.4257771,-.3236263,-.3951174,-.4564965,-.1297563,.2778959,-.1015645,.1083185,-.0695789,.3111093,.0464214,.4602326,-.070156,-.0198905,-.1133174,-.5364192],[.3683182,-.0180712,-.0921748,.6494717,.2911009,-.2469632,-.6146331,.1971527,.1845548,-.4046011,.0584235,.5108402,-.5242715,-.1061135,-.4149198,.0578494],[.3150825,.3166453,-.0572826,.2989027,.0784294,-.0304313,-.3927905,-.0703457,.3143717,.2308985,.1056243,-.3401961,-.0461345,-.0841603,-.6469652,-.1503804],[.2378519,.392551,-.3407071,.3774319,.2115929,-.1049356,.1318072,.3691665,.4554854,-.2624236,-.4054215,-.4446017,-.0671156,.0251417,-.1550136,.280843],[-.0960924,-.1931897,-.0516848,-.3873724,-.5528855,-.2711009,.4945738,.4307584,-.5398973,.3975345,.1237675,-.1802647,.3107368,.3013117,-.1498817,-.0704046],[.304968,-.0691681,.3664014,-.3493009,.0299477,.4316498,-.0934828,.3753819,.305292,.1302656,.2291369,-.4502568,.6515472,-.3245941,-.3179916,-.3678608],[-.4073397,-.4128463,.3335563,.4016227,-.2737857,.4077874,.1438656,-.1498757,.1827734,-.554321,.0426922,.2203991,-.1342355,-.3357562,.2342495,-.3894517],[.3123331,.2112615,-.5641402,.1723033,.031332,-.2065776,.1272722,-.3480445,-.1854997,.289143,.142293,-.4969889,.068338,.5503257,-.0444467,.01813],[.5850885,-.1880001,.3783391,.5599495,.5018678,-.258358,-.1085158,.269818,-.1311213,-.0193023,-.1718146,.2079365,.0539881,.0734711,.078964,-.0591486],[.131576,-.1367073,-.1620681,.2462839,-.4532371,-.3593113,.0715634,-.1915421,-.2069888,-.4164635,-.0559033,.3300419,-.4417734,-.380382,.3427594,-.4869434],[-.095409,.1381301,.4567353,-.0397219,-.145018,-.3868434,.4999909,-.2663882,-.1469577,-.1540038,-.4007899,.5172833,.5168496,-.1098167,.4319936,-.4371103],[.049445,-.1017435,.4790312,.3580308,.1373087,.5336934,.1176075,.3977215,.035111,-.391455,.2095123,.011897,.3328488,-.0429243,.1181316,-.132618],[.015371,-.4288684,.3045335,.1377632,-.0616208,-.2870604,-.1163923,-.4812952,.3414129,.1358981,.196864,.4065485,.1540367,.2920085,.2256248,-.3714749],[.0376097,-.4747151,.1761735,.1995455,-.1354763,-.09025,-.0742461,-.4692781,.1238446,-.2117292,-.2919966,.0471616,.0176848,-.2035846,.4615014,.1477689],[.0407173,.3526953,-.1160023,.005793,-.5604961,.3179635,-.1126805,-.5897856,-.273839,.6389226,.0300553,-.2019569,-.3486312,.1657297,-.2464762,.0885648],[.2259065,-6567e-7,.227578,-.0554603,-.318674,.0414951,-.4598168,.111105,-.2048719,.5134537,.1994176,.1639558,-.2616416,.277445,.2962287,-.278303],[-.4216047,.2802988,.0250417,.1684773,-.2759965,.1238403,-.1795792,.3684577,.2907944,-.4929589,.0135492,-.0719423,-.2279764,.3296069,.0218306,.3238329],[-.4993156,-.304073,.2592501,.3679221,.4552353,-.3455003,-.2046694,.0213894,-.2377705,-.126445,.0606199,-.32804,.4866804,.194308,.2468355,.2754516],[-.2480841,-.1606407,.0137436,.1346731,-.2692738,.1715542,.5387329,-.1940452,-.5563158,-.1907304,-.2427281,-.1302124,.2163953,.0974742,.5858925,-.0985397],[.2476406,-.2804929,-.2637171,-.0768293,.5219882,.194121,-.0458055,.3906236,.1034698,-.0389768,.4274161,-.2753112,.2382146,.4616052,.4915498,-.0876528]],"2/up0":[[.2083454,-.2282164,.3422563,.1489466,-.3062231,-.197332,.2190256,.0293645,.1918551,-.4645152,-.1819692,-.25793,.2370176,-.1928279,.2648386,.523567],[.1721633,-.0087395,-.3773446,-.2162085,-.2833612,.0527018,-.0619185,.1507634,.0684344,.2309811,.0501221,.3222625,-.4635503,-.4868642,-.4349644,.5588302],[.429838,-.3088289,.4929094,-.2672495,-.2052307,.5344196,.2373842,-.0037176,-.0811286,-.3690178,-.0252992,.2186459,.3793749,-.0385349,.1783026,-.2005515],[-.1063598,.2832984,-.2403023,.2754869,-.3324636,.4670443,.3098031,.0947858,-.4954024,.0334657,.2091763,-.2797806,-.0461967,.3999693,.117967,.4284262],[.1285443,.007059,-.4842705,.3066762,-.2805588,.244245,.0746305,.6020611,-.0013785,.0431477,-.2714738,.4449471,-.0175595,-.4296627,-.2135988,-.0652764],[.4310762,-.227715,-.1376519,.228553,-.3473264,-.32539,-.0897378,.3929363,-.0932053,.4444277,-.1248432,.5502886,.5907779,-.0829511,.3507651,.2713902],[.2028943,.0558958,.2202348,-.3748191,.6408773,.2532525,.1213082,-.0505524,.2017772,.0759805,.5071993,-.4912666,.1339512,-.3685763,.1423615,-.1835507],[.3557148,-.4389783,.2116277,-.2647776,.3409939,.085984,.2846708,-.2866982,-.5511052,-.170418,.2179174,.2564587,.5180803,.6910438,.3379764,-.1922541],[-.5057637,-.4140994,-.1803916,.3626791,.2354589,.3784666,-.2612315,-.239648,.1853817,-.2828169,-.1243967,.1191474,-.294273,-.3372186,.3462363,-.4633998],[.2003251,-.1584776,.3993886,.3581323,-.0896179,.1526729,.4926993,.3869845,-.0942894,.0015341,-.3261655,-.3015442,-.5435547,.6034236,-.0861439,.0300953],[.2239145,-.5165323,.0584016,-.3622855,-.139905,-.3248562,.2445828,.6153478,-.2675635,.1652654,.0971594,.1983513,.0577617,.3934866,.3975446,.165279],[.1138764,-.2783597,.5555281,-.0473025,-.3111724,.1060257,.2330748,.0393814,.0404737,-.3770486,-.0539911,.345269,-.6990181,.2460767,-.3240661,.1956569],[-.0427859,-.2278643,-.023667,.137155,.2968279,-.1797162,.131094,.1302736,-.2858223,.1296486,-.087761,-.5329368,-.2962508,-.4666051,-.5386671,-.3712419],[.3097399,.177901,-.563242,.1946434,-.4302371,-.342199,.1713282,.0043204,-.0252804,.6294338,-.3313255,-.0579899,.4048087,.4062572,-.0267969,-.2494391],[.0532469,-.2662594,-.1385995,-.2736761,.2680438,.0846191,-.1945556,.1442862,-.2730046,-.2075973,.15357,.5881633,-.0344827,.1962773,-.3087847,.1876945],[.1800933,-.0943454,-.0777508,.1263184,-.1061916,-.4070509,.3789635,.4099005,.3047625,.1684146,-.2723974,-.173809,-.3466026,-.2906909,-.4449969,-.4007119],[-.0400703,-.2250956,-.3716345,-.0249385,-.1317085,.0394093,.1582031,-.3480701,.0700823,-.3386887,.3680655,.0670229,.4883227,.4161688,-.3352478,-.3328855],[-.0489032,.1142103,-.4008039,-.5343679,-.1348923,.077321,-.3248108,.0747103,.3808951,-.055959,-.0934552,-.3669278,.0583318,.4452307,-.158537,-.4556858],[-.0512593,.1712196,-.4969862,-.6093284,-.2608683,-.0395972,-.0849619,.2230155,.0545439,-.1214494,.4877384,.254238,.09178,-.1054814,-.4869846,.0452581],[-.1435541,.1778848,-.1330471,-.1539806,-.3190446,.4105016,.246298,.1601529,.2064793,-.052871,.4034169,.1727905,-.0673229,.0356469,-.2776345,-.4713416],[-.1570103,-.2274476,.1434692,-.354652,-.0763391,.1218803,.4268754,-.4179727,-.1396325,.1463143,.0825188,.3928773,.5381228,.0072509,-.0717408,-.1860959],[.0674348,-.1230902,.2078765,.3572557,.007783,.2816751,-.3050915,-.5281321,-.3473143,-.0877413,.111999,-.3520179,-.0495522,.1435386,.1772249,.3153977],[-.5016136,-.2451913,-.1661591,-.0915667,.1872156,-.0307002,-.0126386,-.0914345,.4001814,.04209,-.2435657,-.1789631,-.6512251,-.374293,.1225667,.0693135],[-.1026272,-.3094637,.3406322,-.3582732,.1782477,-.2183793,.2144254,.1611611,.2061702,.5253812,-.4678075,.5123736,.165818,-.335679,-.0775415,-.2087951],[-.1982129,.3835625,.3658635,.1771556,.4134743,-.2884683,-.3738438,.011987,-.5682857,-.16072,.3594225,-.2305684,-.3307122,-.4195373,.4476801,.4334666],[-.0025875,.5703148,-.2101298,.19139,.0261669,.4392651,.4233295,.3818197,-.0420559,-.0542725,-.0434122,.3835808,.3449437,-.1507584,-.313923,.0670997],[.4020331,.3198742,-.0059405,.3020761,-.4765848,-.26041,.2707452,.1240322,-.7121089,-.3909322,-.1183045,-.2285783,-.2353112,.5396632,.3646653,.1176096],[.4326269,.5812755,.0880905,-.5008763,.507575,-.0520521,-.17337,.121765,-.3337127,-.2468876,.1188737,.4823656,-.0151964,.1564057,.1050332,.0971846],[.2166407,.3472884,-.5225362,-.2306978,.3477879,-.0953806,.355261,.1576973,-.1384482,-6548e-7,-.0146804,-.4123458,-.1511807,.2143057,.569292,-.1863516],[-.1883041,-.2747732,.4391852,-.401201,-.1707352,-.2991413,.0433139,.0981788,-.5242727,.3684827,-.1994674,.1541578,.1407484,.5754775,.0788017,-.2770056],[-.2676199,.1652897,.0886097,-.3615036,-.4438245,-.094109,.5282219,.4636076,.3034789,-.2897024,.2738048,-.113045,-.3993581,-.3226433,.4065824,.0054288],[.1395164,.3990564,.0385789,.0168961,-.4542142,.2088327,.2964294,-.4607608,.4017231,.1250064,.0796739,.1949572,.3741626,-.4903731,-.298507,-.0781851]],"2/down0":[[.423616,.254439,.2391138,-.4219473,-.2541576,-.3291362,-.1323271,.3123045,-.1092332,-.0684511,.2564032,-.1279896,-.1782075,-.3831336,-.2247715,.1190923,.1993781,-.2014165,.080563,-.0390356,.2360273,.1300001,-.2028957,.0351194,.3764596,.0148355,-.1231399,-.1584646,-.0728853,.3846603,.138641,.0649911],[-.19967,-.0832584,-.2617869,.1570947,.1373594,.2250966,.0082042,-.0117008,.0847315,-.3044306,-.2751795,-.1358896,1078e-7,-.0653689,-.2021561,.2843454,-.1179175,-.1886107,-.0146008,-.078695,-.0590969,.2651676,-.2397775,-.0771156,.2715309,.1092571,-.3356911,.0135193,.0648873,.0966819,.0772062,-.0067795],[-.4304327,-.1318689,-.3550033,.4155752,-.0628479,.2929352,-.0098509,.1156005,.0730961,-.2860836,.2817981,-.0410977,.0391151,-.4004999,.3078242,.0441569,.4330657,.3515721,-.1379922,.2137926,.3825192,.0877099,-.10478,-.0930608,.2574197,-.1351282,-.0416515,-.1972492,.2234413,.0166878,.1695468,-.0940424],[-.0479877,.187707,.4293239,.111894,-.3068513,-.2339168,.1673766,.1328694,-.109818,-.4612715,-.3654734,-.1703759,.1704845,.0354332,.3200606,-.3200855,-.1777943,-.0924985,.104478,-.0454986,-.1451892,-.0516371,.2392712,-.1768217,.224249,.2532872,-.2287713,-.2892925,.1290405,.0972936,.302565,-.3703554],[-.2104557,-.1174646,-.2962629,.0463163,.2349149,.2102432,-.4106614,.1389716,.4066227,-.1053956,.3388832,.2003074,-.1768992,-.2658797,.3270926,.2362057,-.2346961,-.3929838,-.0399379,-.1345495,.2657371,-.4186357,.0135039,-.1656982,-.2564046,.1032091,.3110936,.2364715,.1295021,-.2010669,.2870763,.1788888],[.1702308,-.0933326,.0771579,.1573528,-.2406113,-.0588594,.2521925,.4407689,.5803175,-.1981526,.1613785,.1919632,-.4215472,.2922037,.0575914,-.330363,.0349484,.3865688,.3912844,-.447876,.0261663,.1940003,-.209429,.384281,.0378337,.2614588,-.1027176,.0307095,-.1280871,-.1658405,.1650906,-.0925376],[.123859,.2308321,-.193703,.0965702,-.3347061,.2136442,.1829899,.0918027,.1521916,.1284942,-.1084937,-.6015493,.0911085,-.2459427,.11822,-.3441453,-.2074373,.2199624,-.1356311,.0240824,-.1274745,-.2483748,-.0504835,.1476649,.1173179,.240561,.4604207,.4175501,-.3006901,.3047128,-.1062262,-.2808622],[-.3693265,.094815,-.1258534,.0178639,.0721662,.1556649,-.0403149,.3817179,.1041715,-.1635435,-.2791016,.4673085,-.4345098,-.2768794,-.1166693,.1142495,-.2159851,-.182267,.2280022,-.3694186,.185742,.0507601,-.0498071,-.0153217,-.1217197,-.0801453,.3324041,.2982485,.0462057,-.1370372,-.1986629,-.3910769],[-.017559,-.238252,.4647485,.2281914,-.1199829,-.0481116,.2203457,.1410332,-.3648557,-.4815275,.3947561,.208131,-.1769796,-.179625,-.1925124,-.1560158,.3443318,-.0534308,.0779353,-.301947,-.1403355,.2198182,-.1792954,-.1076815,.1524927,.1062629,.1486738,.1384655,.1280913,-.1439284,-.0875164,.1140391],[-.4006634,-.2008864,.2259787,.0892332,.2201224,-.3583921,.0496582,-.2904729,.1783379,.3921111,.0197155,-.098798,.1046071,-.0986141,-.1805303,.24145,-.0795859,.1288176,.1213975,-.012132,-.0209392,-.1380035,-.026179,.0387689,.4566482,.3510069,-.072254,.3644638,.0316075,-.2491041,-.117542,-.2225955],[-.2366263,-.5131211,.2765166,-.0404287,.2370604,-.1235482,.1729278,-.3072309,-.2099029,-.0729666,-.2334159,-.1034738,.2704928,-.1228831,.0029258,.1618108,.035157,.1062015,-.1823881,.2742889,-.1010885,-.2274481,-.0875386,-.0111363,-.1462794,-.2881298,-.0993941,-.430651,.0211034,.3396743,-.2090931,.2660052],[-.3563573,.0991736,465e-7,.0016527,-.1368297,.1959577,.0880709,.0116502,-.4136413,.1763439,-.1732798,.4110588,-.0347718,.0339639,-.2530269,.0481565,.2298408,-.1554147,-.37396,.1786409,-.0433659,.4767908,-.0916177,-.2699901,.0412094,.0551486,.1873169,-.1205975,.1394276,.0985925,-.4478041,.1546782],[.0482311,.3531335,-.0860253,.0399183,-.0408823,-.4512693,-.0332562,.0431415,.1084186,.3078013,.0827756,.3635818,-.2791921,-.1408523,.1567512,.1229869,.0506156,-.4078231,-.2007492,-.1210243,-.16267,-.0416121,-.4136446,.4456779,.0449659,-.0370207,-.1171461,.0069155,-.0566369,-.0773162,.0219073,-.3695995],[.159149,-.0092976,.1767112,-.1840759,-.2192177,-.0901185,-.5107042,-.0497605,.0471501,-.1494212,-.0723952,.081772,-.3971245,-.2290736,.1946333,-.299384,.0516136,-.4187715,-.3203966,-.2032231,.3699462,-.0615345,-.1843409,.3607511,-.2764026,-.1636932,-.1839857,.4633114,.1915121,-.4023027,.1840253,.3137088],[-.2396701,.1203329,.1815245,-.2380164,-.3282935,-.2484586,-.4524097,.2775116,-.1589103,-.3269603,-.2183328,-.2491551,-.3839426,.1246278,-.2393307,.2552031,.3878753,-.0670265,.1067501,-.1772396,-.1874556,.163221,.3017542,-.1399076,.0189063,.1395502,-.2475511,-.0745038,-.5166146,-.4364203,-.0044473,.300426],[-.1748154,-.2612889,.0156307,-.4007582,-.234881,-.4859417,.1662256,.2049518,-.0210289,.2844864,.1219433,-.3873399,.1707247,-.1181237,-.1282222,-.1009409,.2796294,.150946,-.3440118,.2464305,.3627048,-.1196574,-.3752056,.3959261,.0035452,-.0957212,-.0404246,.1900701,.1922732,-.0838611,-.2351154,.2887697]]};var of=new Map;for(let[n,t]of Object.entries(sf))if(n!=="embed"){if(!/^[0-2]\/[QKV]$/.test(n)){of.set(n,t);continue}for(let e=0;e<4;e++)of.set(n+e,t.slice(4*e,4*e+4))}var zv=n=>p0.indexOf(n.toLowerCase()),Vn=(n,t)=>Array.from({length:n},(e,i)=>t(i)),Pn=(n,t)=>n.reduce((e,i,s)=>e+i*t[s],0),mh=(n,t)=>n.map((e,i)=>e+t[i]);function $r(n){let t=Math.max(...n),e=n.map(s=>Math.exp(s-t)),i=e.reduce((s,r)=>s+r);return e.map(s=>s/i)}function Bv(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}var rf=new Map;function gh(n,t,e,i){if(i?.checkpoint==="Trained"){let r=of.get(e);if(r?.length===t&&r[0].length===n.length)return r}let s=[e,n.length,t].join("/");if(!rf.has(s)){let r=Bv([...s].reduce((o,a)=>Math.imul(31,o)+a.charCodeAt(0),17));rf.set(s,Vn(t,()=>n.map(()=>(r()-.5)*Math.sqrt(12/n.length))))}return rf.get(s)}function Um(n,t,e,i){return gh(n,t,e,i).map(s=>Pn(s,n))}function Jr(n,t){let e=n.reduce((o,a)=>o+a)/n.length,i=Pn(n,n)/n.length,s=i-e*e,r=t==="LayerNorm";return{mean:e,variance:s,rms:Math.sqrt(i),output:n.map(o=>(o-(r?e:0))/Math.sqrt((r?s:i)+1e-5))}}function si(n,t){return Vn(n/2,e=>t/1e4**(2*e/n))}function Vv(n,t){let e=si(n.length,t);return n.map((i,s)=>{let r=e[Math.floor(s/2)];return i*Math.cos(r)+(s%2?1:-1)*n[s^1]*Math.sin(r)})}var xh={checkpoint:"Trained",architecture:"Decoder",source:"A distant signal",attention:"MHA",position:"RoPE",norm:"RMSNorm",mlp:"SwiGLU",mask:"Causal",layout:"Dense",precision:"FP32",temperature:1};function af(n,t=xh){let e=zv(n);return e>=0&&t.checkpoint==="Trained"?sf.embed[e].slice():Um([1],16,"token/"+(p0[e]??n))}function yh(n,t={},e=null){let i={...xh,...t},s=n.match(/[\p{L}\p{N}]+|[^\s]/gu)||[],r=s.length?s.slice(-16):["\u2205"],o=s.length,a=Fm.slice(),l=r.map(E=>af(E,i)),c=r.map((E,T)=>{let b=si(16,T);return Vn(16,w=>i.position==="Sinusoidal"?Math.sin(b[Math.floor(w/2)]+w%2*Math.PI/2):0)}),h=l.map((E,T)=>mh(E,c[T])),u=h,d=i.attention==="MLA",p={GQA:2,MQA:1}[i.attention]||4,m=i.architecture!=="Encoder"&&e&&JSON.stringify(e.cfg)===JSON.stringify(i)&&e.tokens.length===r.length-1&&e.tokens.every((E,T)=>r[T]===E)?e.tokens.length:0,x=i.architecture==="Encoder",g=i.architecture==="Encoder\u2013decoder"?m?e.encoder:yh(i.source,{...i,architecture:"Encoder",mask:"Full",precision:"FP32",temperature:1,layout:"Dense"}):null,f=Vn(3,E=>{let T=(x?"source/":"")+E+"/",b=(L,U,k)=>Um(L,U,T+k,i),w=(L,U)=>i.position==="RoPE"?Vv(L,U):L,A=e?.layers[E],C=Dm(r.length,d?4:p*8,i,m?A.store:null),R=u.map((L,U)=>{let k=U<m?A.cache[U].pre:Jr(L,i.norm),B=U<m?A.cache[U].q0:Vn(4,it=>b(k.output,4,"Q"+it)),V=U<m&&!d?A.cache[U].k0:d?null:Vn(p,it=>b(k.output,4,"K"+it)),q=A?.cache[U]?.payload;U>=m&&(q=d?b(k.output,4,"latent"):[...V.flatMap(it=>w(it,U)),...Vn(p,it=>b(k.output,4,"V"+it)).flat()],km(C,U,q));let{values:st}=f0(C,U),G=d?st:null,tt=d?Vn(p,it=>b(G,4,"K"+it)):V;return{pre:k,payload:q,latent:G,q0:B,k0:tt,Q:B.map(it=>w(it,U)),K:Vn(p,it=>d?w(tt[it],U):st.slice(it*4,it*4+4)),V:Vn(p,it=>d?b(G,4,"V"+it):st.slice((p+it)*4,(p+it+1)*4))}}),P=g?m?A.memory:g.context.map(L=>({K:Vn(4,U=>b(L,4,"crossK"+U)),V:Vn(4,U=>b(L,4,"crossV"+U))})):null,I=R.map(({Q:L},U)=>{if(U<m){let yt=A.rows[U];return{...yt,heads:yt.heads.map($t=>({...$t,scores:[...$t.scores,-1/0],weights:[...$t.weights,0]}))}}let k=L.map((yt,$t)=>{let z=Math.floor($t*p/4),Zt=R.map(({K:Rt},K)=>!x&&(K>U||i.mask==="Window 4"&&U-K>=4)?-1/0:Pn(yt,Rt[z])/2),At=$r(Zt),Dt=Vn(4,Rt=>At.reduce((K,Y,lt)=>K+Y*R[lt].V[z][Rt],0));return{group:z,scores:Zt,weights:At,value:Dt}}),B=b(k.flatMap(yt=>yt.value),16,"O"),V=mh(u[U],B),q=V,st=null;if(P){let yt=Jr(V,i.norm),$t=Vn(4,Zt=>{let At=b(yt.output,4,"crossQ"+Zt),Dt=P.map(Y=>Pn(At,Y.K[Zt])/2),Rt=$r(Dt),K=Vn(4,Y=>Rt.reduce((lt,Lt,Vt)=>lt+Lt*P[Vt].V[Zt][Y],0));return{q:At,scores:Dt,weights:Rt,value:K}}),z=b($t.flatMap(Zt=>Zt.value),16,"crossO");st={pre:yt,heads:$t,update:z},q=mh(V,z)}let G=Jr(q,i.norm),tt=i.mlp==="MoE"?$r(b(G.output,4,"router")):[1],it=tt.indexOf(Math.max(...tt)),W=b(G.output,32,"gate"+it),$=b(G.output,32,"up"+it),ft=W.map((yt,$t)=>yt/(1+Math.exp(-yt))*$[$t]),mt=gh(ft,16,T+"down"+it,i),Tt=mt.map(yt=>Pn(yt,ft)*tt[it]);return{heads:k,attention:B,selfResidual:V,cross:st,residual:q,post:G,routing:tt,expert:it,gate:W,up:$,product:ft,downWeights:mt,down:Tt,output:mh(q,Tt)}});return u=I.map(L=>L.output),{cache:R,rows:I,store:C,memory:P}});if(x)return{tokens:r,tokenCount:o,embeddings:l,offsets:c,input:h,cfg:i,layers:f,groups:p,reuse:m,context:u.map(E=>Jr(E,i.norm).output)};let _=Jr(u.at(-1),i.norm),y=gh(_.output,a.length,"unembed",i),v=y.map(E=>Pn(E,_.output)),{ranking:M,probabilities:S}=g0({vocab:a,logits:v},i.temperature);return{tokens:r,tokenCount:o,encoder:g,embeddings:l,offsets:c,vocab:a,cfg:i,input:h,layers:f,final:_,unembedding:y,logits:v,probabilities:S,ranking:M,groups:p,reuse:m}}function g0({vocab:n,logits:t},e=1){if(!(e>0&&Number.isFinite(e)))throw RangeError("Invalid temperature");let i=$r(t.map(r=>r/e)),s=n.map((r,o)=>({token:r,p:i[o],logit:t[o]})).sort((r,o)=>o.p-r.p);return{probabilities:i,ranking:s}}function vh(n,t=Math.random()){if(!Number.isFinite(t)||t<0||t>=1)throw RangeError("A draw must lie in [0, 1)");let e=n.ranking,i=0;for(let[s,r]of e.entries()){let o=s===e.length-1?1:Math.min(1,i+r.p);if(t<o)return{rank:s,...r,low:i,high:o,r:t,ranking:e};i=o}}function _h(n,t=-1){let e=n.product.map((i,s)=>Math.abs(i*(n.downWeights[t]?.[s]??1)));return e.indexOf(Math.max(...e))}function Nm(n,t,e,i,s){let r=n.layers[t].cache[e],o=i==="Latent",a=!!r.latent&&(i==="K"||i==="V"),l=a?r.latent:r.pre.output,c=Math.floor(s/4),h=s%4,u=(n.cfg.architecture==="Encoder"?"source/":"")+t+"/",d=gh(l,4,u+(o?"latent":i+c),n.cfg),p=d[h].map((M,S)=>l[S]*M),m=p.reduce((M,S)=>M+S,0),x=(i==="Q"||i==="K")&&n.cfg.position==="RoPE",g=x?si(4,e)[Math.floor(h/2)]:null,f=x?Pn(l,d[h^1]):null,_=x?m*Math.cos(g)+(h%2?1:-1)*f*Math.sin(g):m,y=o||!a&&i!=="Q",v=o?r.latent[h]:r[i][c][h];return{input:l,weights:d[h],terms:p,direct:m,angle:g,mate:f,before:_,value:v,group:c,d:h,reconstructed:a,storage:y?n.cfg.precision:null}}var Hv=new rt("#3effdd"),Gv=new rt("#ff547f"),zi=-14.37,bh=.136,Mh=n=>Math.min(.65,4.8/n);function Sh(n,t,e=0,i=Mh(n.tokens.length)){let s=i*.384,r=Math.max(1e-10,...n.embeddings.flat().map(Math.abs));return n.embeddings.map((o,a)=>{let l=t(a),c=(p,m)=>new F(zi-.003,p+e,l+m),h=o.map((p,m)=>{let x=(3.5-m%8)*bh,g=m<8?-1:1,f=c(x,g*.5*s);return{value:p,d:m,token:a,p:f,energy:Math.abs(p)/r,paint:p<0?Gv:Hv,box:new Me().setFromCenterAndSize(f,new F(.006,.13,s*.96)),caption:n.tokens[a]+" \xB7 E"+(m+1)+" \xB7 "+p.toFixed(5),section:"Input",l:0,head:0,key:m}}),u=new Me().setFromCenterAndSize(c(0,0),new F(.006,8*bh,2*s));function d(p){let m=Math.floor((4*bh-(p.y-e))/bh),x=p.z<l?0:8;return m<0||m>=8?null:h[m+x]}return{center:l,span:i,pitch:s,cells:h,box:u,caption:"",resolve:d,y0:e}})}function wh(n,t){let{center:e,span:i,pitch:s,cells:r,y0:o=0}=n,a=i*.5,l=Math.min(a*.38,.094),c=new rt("#56e8d7"),h=(g,f,_)=>new F(g,f+o,_+e);function u(g,f){let _=.722-f,y=a-f,v=l-f*(2-Math.SQRT2);return[[_,y-v],[_-v,y],[-_+v,y],[-_,y-v],[-_,-y+v],[-_+v,-y],[_-v,-y],[_,-y+v]].map(([M,S])=>h(g,M,S))}let d=Math.min(.045,a*.16),m=[zi,zi+.073,-11.704,-11.63].map((g,f)=>u(g,f===0||f===3?d:0)),x=g=>[g.z-e,g.y-o];for(let g=0;g<3;g++){let f=m[g],_=m[g+1];for(let y=0;y<8;y++){let v=(y+1)%8,M=y%2===0||g!==1?8:y===1||y===5?5:4,S=[f[y],f[v],_[v],_[y]],E=S.map(T=>[T.x+13,M===4?T.z-e:T.y-o,a,M]);t(S,E,c)}}for(let g of[0,3]){let f=g===0?m[g].slice().reverse():m[g];t(f,f.map(_=>[...x(_),a,6]),c)}for(let{p:g,energy:f,paint:_}of r){let y=[[-1,-1],[-1,1],[1,1],[1,-1]];t(y.map(([v,M])=>new F(g.x,g.y+v*.061,g.z+M*s*.49)),y.map(([v,M])=>[M,v,f,7]),_)}}var x0=(...n)=>new F(...n);function ea(n,t){return(n-(t-1)/2)*Math.min(.94,6/t)}function cf(n,t){let e=t<625;return{left:n>850&&t>540?168:46,right:n-48,top:e?t<472?67:112:n<=760?192:118,bottom:t-(t<472?142:e?186:207)}}function Om(n,t,e,i,s=!1){let{left:r,right:o,top:a,bottom:l}=cf(n,t),c=s?ea(i,e):0,h=s?Mh(e)*.62:ea(e-1,e)+Mh(e)*.5,u=s?x0(-1,.079,.081):x0(-1,.728,.277);u.normalize();let d=x0(0,1,0).cross(u).normalize(),p=u.clone().cross(d),m=x0(s?zi:-13,0,c),x=-1/0,g=[];for(let S of[zi-.009,s?zi+.09:-11.63])for(let E of[-.725,.725])for(let T of[-h,h]){let b=x0(S,E,T+c).sub(m),w=b.dot(u);x=Math.max(x,w),g.push([b.dot(d),b.dot(p),w])}let f=.5*t/Math.tan(21*Math.PI/180);function _(S,E,T){let b=Math.max(...g.map(A=>A[S]+A[2]*(T/f))),w=Math.min(...g.map(A=>A[S]+A[2]*(E/f)));return{min:(b-w)*f/Math.max(T-E,32),center:A=>(b+w-(E+T)*A/f)*.5}}let y=_(0,r-n/2,o-n/2),v=_(1,t/2-l,t/2-a),M=Math.max(x+.7,y.min,v.min)*(s?1.026:1.041);return{position:m.addScaledVector(d,y.center(M)).addScaledVector(p,v.center(M)),offset:u.multiplyScalar(M)}}var rr={x:-10.904,y:1.812},lf="#54ffd8",zm="#d09bff",Bm=["#41e9fe","#69d4ff","#84b3ff","#bc9bff","#f392ec","#ff9eb2","#ffbe79","#faeb83"],y0=n=>n==="RoPE"?2:n==="Sinusoidal"?8:0,uf=(n,t)=>t===2?n===0?.663:.351:.69-n*.079;function df(n,t,e){let i=si(n,t)[e];return{theta:i,sin:Math.sin(i),cos:Math.cos(i)}}function hf(n,t,e,i,s=1,r=new F){let o=uf(e,n),{cos:a,sin:l}=df(2*n,t*s,e);return r.set(rr.x+o*a,rr.y+o*l,i)}function Vm(n,{path:t,box:e,led:i,orb:s,zone:r,glow:o}){let a=n.cfg.position,l=n.tokens.length,c=y0(a),{x:h,y:u}=rr,d=y=>ea(y,l),p=y=>new F(h,u,y),m="#19283f",x="#3b5b7e",g="#6f9abf",f=(y,v,M,S)=>{t(E=>new F(h+v*Math.cos(2*Math.PI*E),u+v*Math.sin(2*Math.PI*E),y),48,M,S)};e(h,u,0,.076,.076,6.78,m);for(let y of[-1,1])e(h,u,3.34*y,.56,.574,.354,m),e(h,u,3.163*y,.435,.436,.095,x),i(h,u,3.103*y,.312,.316,.045,c?lf:g),f(y*3.134,.332,.029,g),f(y*3.191,.383,.016,x);let _=c===2?.08:.032;for(let y=0;y<l;y++){let v=p(d(y));if(s(h,u,d(y),c?.061:.087,c?g:x),c===2&&(f(d(y),.685,.013,x),f(d(y),.33,.01,m)),!c){r("Position",0,h,u,d(y),.242,.242,.23,0,y,n.tokens[y]+" \xB7 Position disabled");continue}for(let M=0;M<c;M++){let S=hf(c,y,M,d(y)),E=c===2?M===0?lf:zm:Bm[M],T=new rt(E);if(s(S.x,S.y,S.z,_,E),c===2)t(P=>v.clone().lerp(S,P),1,.024,T.clone().multiplyScalar(.64)),o(S.x,S.y,S.z,.54,T);else{let P=hf(c,y,M,d(y)).lerp(v,.105);t(I=>P.clone().lerp(S,I),1,.015,T.clone().multiplyScalar(.39))}let b=si(2*c,y)[M],w=n.tokens[y]+" \xB7 Pair "+(M+1)+" \xB7 "+b.toFixed(5)+" rad",A=c===2?.103:.039,C=new ui(S,A),R=new F;r("Position",0,S.x,S.y,S.z,2*A,2*A,2*A,0,y,w,-1,{rotor:M},P=>P.intersectSphere(C,R)?R.distanceTo(P.origin):1/0)}}if(!(l<2))for(let y=0;y<c;y++){let v=c===2?y===0?lf:zm:Bm[y],M=c===2?.95:y<2?.74:.48,S=Math.max(3,Math.ceil(si(2*c,l-1)[y]*11/(l-1)))*(l-1);t(E=>hf(c,(l-1)*E,y,d((l-1)*E)),S,c===2?.04:.019,new rt(v).multiplyScalar(M))}}var v0=-10.75,_0=2.99,Hm=new rt("#54ffd8"),Wv=new rt("#d09bff"),Xv=new rt("#ff699a"),qv=new rt("#8cdfff");function b0(n,t){let e=n>6?Math.ceil(n/2):n,i=Math.min(2.01,6.96/e),s=i*.44,r=Math.floor(t/e),o=i*(t%e-(Math.min(e,n-r*e)-1)/2),a=.51+s+r*(i+.28);return{x:o,y:a,r:s,pitch:i}}var ff=(n,t)=>n*(t?.39:.71),pf=(n,t)=>n*(.43+.25*t);function Gm({step:n,phase:t},e,i,s=0,r=0){let{slots:o,offsets:a,position:l}=e,c=y0(l),h=l==="RoPE";if(n.source||!c||t<=0||t>=1||n.section!==(h?"KV cache":"Position"))return s;let u=o.length,d=s*_n,p=r>0;for(let m=n.skip;m<u;m++){let x=h?(m+1-n.skip)/(u-n.skip):1,g=Math.min(1,t/x),f=Math.max(0,Math.min(1,g*10,(1-t)*10,1-(t-x)*10));if(!f)continue;let _=p?b0(u,m):null,y=!h&&p;for(let v=0;v<(y?16:c);v++){let M=y?a[m][v]:m/1e4**(v/c),S=y?v*Math.PI/8:M,E=y?M<0?Xv:Hm:h?v?Wv:Hm:qv,T=y?.38:Math.min(.31,1.32/(.2+S));for(let b=0;b<tn;b++){let w=b/(tn-1),A=g-w*T;if(A<0)break;let C=y?S:A*S,R=p?h?ff(_.r,v):pf(_.r,M)*A:uf(v,c),P=R*Math.cos(C),I=R*Math.sin(C);p?(i[d++]=v0-(h?.193+v*.04:.182)*r,i[d++]=_0+(_.y+I)*r,i[d++]=(_.x+P)*r):(i[d++]=rr.x+P,i[d++]=rr.y+I,i[d++]=o[m].center);let L=h?.56:y?.29:.25,U=f*(1-.91*w)**2*(h?1.24:.57)*(p?r:1);i[d++]=-8,i[d++]=L*(1-.42*w),i[d++]=A,i[d++]=M,i[d++]=E.r*U,i[d++]=E.g*U,i[d++]=E.b*U,i[d++]=m,i[d++]=v,i[d++]=h?13:y?15:14}}}if(d>i.length)throw new Error("Position pulse capacity exceeded");return d/_n}function Wm(n,t,e,i){let{x:s,y:r,r:o,pitch:a}=b0(e,i),{top:l,bottom:c,left:h,right:u}=cf(n,t),d=t*.5/Math.tan(21*Math.PI/180),p=Math.max(.53,d*Math.max(a*.99/Math.max(32,u-h),(2*o+.29)/Math.max(32,c-l))*1.055),m=(u+h-n)*p/(2*d),x=(c+l-t)*p/(2*d);return{position:new F(v0,_0+r-.112+x,s-m),offset:new F(-p-.26,0,0)}}var mf=.29,ri=12.02,Th=6.14,is=n=>mf*(n-7.5),Bi=(n,t)=>(n-(t-1)/2)*Th/t;function Ps(n,t){let e=n.ranking[t],i=n.unembedding[n.vocab.indexOf(e.token)],s=n.final.output,r=i.map((h,u)=>h*s[u]),o=n.logits.map(h=>h/n.cfg.temperature),a=Math.max(...o),l=o.reduce((h,u)=>h+Math.exp(u-a),0),c=e.logit/n.cfg.temperature-a;return{item:e,weights:i,state:s,products:r,max:a,total:l,shifted:c,numerator:Math.exp(c)}}function Xm(n){let t=n.ranking.length,e=Th/t,i=16*mf,s=new Me().setFromCenterAndSize(new F(ri,0,0),new F(.028,i,Th)),r=n.ranking.map((o,a)=>{let{item:l,products:c}=Ps(n,a);return c.map((h,u)=>({section:"Output",l:2,head:0,token:n.tokens.length-1,rank:a,key:{rank:a,channel:u},box:new Me().setFromCenterAndSize(new F(ri,is(u),Bi(a,t)),new F(.026,.226,e*.82)),caption:l.token+" \xB7 C"+(u+1)+" \xB7 "+h.toFixed(5)}))});return{box:s,caption:"",resolve(o){let a=(o.z+Th*.5)/e,l=(o.y+i*.5)/mf,c=Math.floor(a),h=Math.floor(l);return Math.abs(a-c-.5)>.459||Math.abs(l-h-.5)>.459?null:r[c]?.[h]??null}}}function Eh(n){let t=n.ranking.length,e=n.ranking.map((s,r)=>Ps(n,r).products),i=Math.max(1e-12,...e.flat().map(Math.abs));return e.flatMap((s,r)=>s.map((o,a)=>{let l=Math.abs(o)/i;return{value:o,rank:r,d:a,y:is(a),z:Bi(r,t),fraction:l,threshold:Math.cos(Math.PI*l)}}))}var na=8.56,or=2.765,gf=n=>.322/Math.max(1e-10,...n.logits.map(Math.abs));function qm(n,t,e=null){let i=n>900||t<=680&&n>600||t<=460,s=t<=680,r=n>850&&!s?162:52,o=n-(i?n*.08+(s?n<=600?157:188:212):52),a=s?n<601&&t>460?130:78:n<761?188:116,l=t-(i?s?119:154:s?205:242),c=Math.min(Math.max(132,o-r)/7.82,Math.max(91,l-a)/6.82);if(e){let u=Math.min(202,Math.max(96,Math.min((o-r)/1.78,(l-a)/1.48))),d=t/(2*Math.tan(21*Math.PI/180)*u);return{target:[ri-.061,na+is(e.channel)+(a+l-t)/2/u,Bi(e.rank,19)+(n-o-r)*.5/u],offset:[-d,.001,.001]}}let h=t/(2*Math.tan(21*Math.PI/180)*c);return{target:[ri,na+.21+((a+l)/2-t/2)/c,(n/2-(o+r)/2)/c],offset:[-h,h*.064,h*.108]}}function Ym(n,t,e){let{box:i,hit:s}=t,r="#132039",o="#344264",a="#bfddff",l="#ffd38c",c="#bc91ff",h="#60ffdc",u="#fdab4e",d="#b281ff";i(0,.13,-.119,7.24,6.14,.228,r),i(0,0,.003,6.22,4.692,.041,"#0b1427");for(let g of[-1,1]){i(g*3.63,.13,-.078,.137,6.18,.298,o),i(g*3.648,.13,.077,.029,5.83,.021,l,!0),i(0,.13+g*3.07,-.053,7.43,.086,.288,o),i(0,.13+g*3.077,.098,7.03,.014,.013,l,!0);for(let f of[-2.71,2.97])i(g*3.55,f,.067,.16,.42,.125,o),i(g*3.55,f,.138,.086,.177,.016,u,!0)}let p=(g,f,_)=>({section:"Output",rank:g,key:{rank:g,channel:f},head:0,l:2,token:n.tokens.length-1,caption:_}),m=gf(n);n.ranking.forEach((g,f)=>{let{products:_}=Ps(n,f),y=Bi(f,n.ranking.length);for(let[b,w]of _.entries())s(y,is(b),.305,.277,p(f,b,g.token+" \xB7 C"+(b+1)+" \xB7 "+w.toFixed(5)),.061,.048);let v=m*Math.abs(g.logit),M=g.logit>=0?u:d,S=or+Math.sign(g.logit)*v*.5;i(y,or,0,.296,.018,.09,a,!0),v>1e-4&&(i(y,S,.05,.177,v,.094,new rt(M).multiplyScalar(.67),!0),i(y,2*S-or,.061,.215,.034,.138,M,!0)),e(String(f+1),l,y,-2.522,.024,.258,.213);let E=_.map(Math.abs),T=p(f,E.indexOf(Math.max(...E)),g.token+" \xB7 Rank "+(f+1));s(y,2.767,.301,.676,T,.033,.23),s(y,-2.526,.305,.278,T,.016,.1)});let x=Math.max(...n.final.output.map(Math.abs),1e-10);n.final.output.forEach((g,f)=>{let _=is(f);e(String(f+1),l,-3.334,_,.023,.258,.213);let y=Math.abs(g)*.282/x;y>1e-4&&i(3.17+y*.5,_,.044,y,.12,.051,g<0?c:h,!0),s(-3.335,_,.306,.278,p(0,f,n.ranking[0].token+" \xB7 C"+(f+1)),.017,.1),s(3.306,_,.361,.278,p(0,f,"C"+(f+1)+" \xB7 state "+g.toFixed(5)),.04,.13)}),e("C",a,-3.335,2.752,.024,.269,.237),e("h",h,3.335,2.752,.024,.269,.237),e("RANK",l,-3.33,-2.526,.023,.38,.201),e("LOGITS",l,-2.09,-2.782,.024,1.04,.231),e("+ ADD",l,0,-2.782,.024,.956,.231),e("\u2212 SUBTRACT",c,2.08,-2.782,.024,1.62,.231)}function Km({fly:n,outline:t,inspect:e}){let i=f=>document.getElementById(f),s=i("wallToken"),r=i("wallChannel"),o=i("focusTerm"),a=i("inspectTerm"),l=null,c=!1,h=()=>({rank:Math.max(0,s.selectedIndex),channel:Math.max(0,r.selectedIndex)});function u(){return qm(innerWidth,innerHeight,c?h():null)}function d(f=!1,_=!1){if(!l)return;let{rank:y,channel:v}=h(),{item:M,weights:S,state:E,products:T}=Ps(l,y),b=S[v].toPrecision(4)+" \xD7 "+E[v].toPrecision(4)+" = "+T[v].toPrecision(4);a.textContent=T[v].toFixed(4)+" \u2197",a.title=b,a.setAttribute("aria-label","Inspect "+M.token+", channel "+(v+1)+", "+b),o.textContent=c?"Fit wall":"Zoom",o.setAttribute("aria-pressed",String(c)),o.setAttribute("aria-label",c?"Fit the projection wall":"Zoom on the selected term"),o.title=o.getAttribute("aria-label")+" \xB7 Z",t(y,v),f&&n(u(),_)}function p(f,_,y=c,v=!1){l&&(s.selectedIndex=Math.min(l.ranking.length-1,Math.max(0,f)),r.selectedIndex=Math.min(15,Math.max(0,_)),d(y,v))}function m(f){if(!f){c=!1,l=null;return}let _=!l,y=h();if((f!==l||s.options[0]?.label!==x(0,f.ranking[0]))&&s.replaceChildren(...f.ranking.map((v,M)=>new Option(x(M,v),v.token))),l=f,_){let v=Ps(f,y.rank).products.map(Math.abs);y.channel=v.indexOf(Math.max(...v))}p(y.rank,y.channel,!1)}function x(f,_){return f+1+" \xB7 "+_.token}r.replaceChildren(...Array.from({length:16},(f,_)=>new Option("C"+(_+1),String(_))));let g=()=>d(c);return s.onchange=r.onchange=g,a.onclick=()=>e(h()),o.onclick=()=>{c=!c,d(!0)},{load:m,pose:u,highlight(){if(l){let f=h();t(f.rank,f.channel)}},selected:h,refresh:d,link(){return{wall:h(),zoom:c}},remember(f){!l||f.rank<0||(c=f.zoom,p(f.rank,f.component,!0,!0))},match(f,_){let y=h();f>=0&&_>=0&&(f!==y.rank||_!==y.channel)?p(f,_):d()},step(f,_){let y=h();p(y.rank+f,y.channel+_)}}}var Hi=[["gate","Gate","#5eb4ff"],["up","Up","#ca80ff"],["product","SiLU \xD7 Up","#46efc1"],["down","Down","#ffae66"]],ar=(n,t)=>-9.6+7*n+3.87+.676*t;function Zm(n,t){let e=t*8,i=t*16,s=-1;for(let r=i;r<16+t*16;r++){let o=Math.abs(n.downWeights[e][r]*n.product[r]);o>s&&(i=r,s=o)}return{index:i,out:e}}function jm(n,t,e){let i=[],s=[Zm(n,0),Zm(n,1)];return Hi.forEach(([r,o,a],l)=>{let c=n[r],h=c.length/2,u=Math.max(...c.map(Math.abs),1e-10);c.forEach((d,p)=>{let m=p<h?0:1,x=1-2*m,g=Math.abs(d)/u,f=.37+g*1.79,_=ar(t,l),y=(p%h-(h-1)/2)*(6.4/h),v=x>0?.935:-.56,M=v+x*f,S=l===3?.251:.233,{index:E,out:T}=s[m],b=l===3?p===T:p===E;i.push({l:t,b:l,d:p,x:_,y:(v+M)*.5,z:y,h:f,base:v,tip:M,side:x,w:S,depth:l===3?.304:.17,strength:g,value:d,token:e,tint:a,active:b,caption:o+" "+(p+1)+" \xB7 "+d.toFixed(4),key:b?{neuron:E,index:T}:l===3?32+p:p})})}),i}var Vi=8,Ah=Array.from({length:Vi},(n,t)=>{let e=t*2*Math.PI/Vi;return[Math.cos(e),Math.sin(e)]}),xf=Math.cos(Math.PI/Vi);function ia(n,{origin:t,direction:e}){let i=(t.x-n.x)/n.w,s=t.y-n.y,r=(t.z-n.z)/n.depth,o=e.x/n.w,a=e.z/n.depth,l=0,c=1/0;if(Math.abs(e.y)<1e-12){if(Math.abs(s)>.5*n.h)return 1/0}else{let h=-s/e.y,u=.5*n.h/Math.abs(e.y);l=Math.max(0,h-u),c=h+u}for(let[h,u]of Ah){let d=xf-h*i-u*r,p=h*o+u*a;if(Math.abs(p)<1e-12){if(d<0)return 1/0}else p>0?c=Math.min(c,d/p):l=Math.max(l,d/p);if(l>c)return 1/0}return l>0?l:1/0}function Jm(n,t,e){let[i,s,r]=Hi[t],o=n[i],a=Math.max(1e-10,...o.map(Math.abs)),l=(t-1.5)*1.71;return o.map((c,h)=>{let u=Math.abs(c)/a,d=.34+2.42*u,p=.52;return{b:t,d:h,value:c,tint:r,strength:u,h:d,base:p,x:t===3?l:l+(h<16?-.314:.314),z:(h%16-7.5)*.35,y:p+d*.5,tip:p+d,side:1,w:t===3?.394:.246,depth:.165,active:h===e,caption:s+" "+(h+1)+" \xB7 "+c.toFixed(4)}})}function $m({flight:n,pause:t}){let e=x=>document.getElementById(x),i=e("clearView"),s=e("focusTray"),r=e("showControls"),o=e("fillScreen"),a=e("playView"),l=document.fullscreenEnabled&&document.documentElement.requestFullscreen,c=!1;o.hidden=!l;let h=()=>!s.hidden;function u(x,g){x.title=g,x.setAttribute("aria-label",g)}function d(x=!h(),g=!1){x!==h()&&(x&&(!document.querySelector("aside").hidden||e("snapshot").open)||(document.body.classList.toggle("clear",x),s.hidden=!x,e("tip").hidden=!0,g?e("world").focus({preventScroll:!0}):document.activeElement?.blur(),x||(c&&document.fullscreenElement===document.documentElement&&document.exitFullscreen().catch(()=>{}),c=!1)))}function p(){!l||!h()||(document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().then(()=>c=!0).catch(()=>{o.hidden=!0}))}document.addEventListener("fullscreenchange",()=>{let x=!!document.fullscreenElement;x||(c=!1),o.setAttribute("aria-pressed",String(x)),u(o,x?"Leave fullscreen":"Fullscreen")}),o.onclick=p,i.onclick=x=>d(!0,!x.detail),r.onclick=x=>d(!1,!x.detail),a.onclick=()=>{t(),a.blur()},e("flyView").onclick=()=>{n(),e("flyView").blur()};function m(x,g,f){if(!h())return;a.hidden!==!x&&(a.hidden=!x),x&&a.classList.contains("resume")!==g&&(a.classList.toggle("resume",g),u(a,g?"Resume playback":"Pause playback"));let _=e("flyView");_.classList.contains("on")!==f&&(_.classList.toggle("on",f),u(_,f?"Leave flight":"Fly through"))}return{active:h,toggle:d,status:m,key(x){if(x.target.matches("input,select,textarea")||x.metaKey||x.altKey||x.ctrlKey)return!1;let g=x.key.toLowerCase();return g==="h"||h()&&g==="escape"?(x.repeat||d(!h(),!0),x.preventDefault(),!0):g==="f"&&h()&&l?(x.repeat||p(),x.preventDefault(),!0):!1}}}var Yv={Input:"#27ecd3",Position:"#66caff",Normalization:"#689eff",Attention:"#24ecdb",Encoder:"#589dff","KV cache":"#589dff","Cross-attention":"#fb83ad",Residual:"#f3af5f","Feed-forward":"#c895ff",Output:"#ffd775"};function Qm(n,t){let e=d=>document.getElementById(d),i=e("stepBack"),s=e("stepAhead"),r=e("speed"),o=e("scrub");for(let d of[r,o])d.addEventListener("keydown",p=>{p.altKey||p.metaKey||p.ctrlKey||!["[","]"].includes(p.key)||(p.preventDefault(),t(p.key==="["?-1:1))});let a=e("steps"),l="http://www.w3.org/2000/svg";i.onclick=()=>t(-1),s.onclick=()=>t(1),r.onchange=()=>n(Number(r.value));let c,h;function u(d){c=d,h=null;let{steps:p,startAt:m,duration:x,prefill:g}=c,f=1e3/(x+g);a.replaceChildren();for(let[_,y]of p.entries()){let v=m(_)*f,M=m(_+1)*f-v,S=document.createElementNS(l,"rect");S.setAttribute("x",v),S.setAttribute("width",Math.max(1,M-Math.min(3,.14*M))),S.setAttribute("height",7),S.setAttribute("rx",1.8),S.setAttribute("fill",Yv[y.section]||"#9bfafa"),a.append(S)}}return function(d,p){if(d!==c&&u(d),h===p)return;let m=c.steps.indexOf(p);if(m<0)return;h&&a.children[c.steps.indexOf(h)].classList.remove("selected"),a.children[m].classList.add("selected"),h=p;let x=m+1+" of "+c.steps.length+" \xB7 "+p.label;o.title=x,o.setAttribute("aria-valuetext",x),i.disabled=m===0,i.title=i.disabled?"Start of pass":c.steps[m-1].label+" \xB7 [",s.disabled=m===c.steps.length-1,s.title=s.disabled?"End of pass":c.steps[m+1].label+" \xB7 ]"}}function M0(n,t){let{step:e,phase:i}=n,{tokens:s,skip:r,source:o,section:a}=e;return o?0:a==="KV cache"&&t===e.layer?r+(s.length-r)*Math.max(0,Math.min(1,i)):e.x>=-9.6+t*7+.79?s.length:r}function Ch(n){let t=n.pageSize*n.pages.length;return{slots:t,depth:{32:.54,8:.31,4:.16}[n.bits],pitch:1.13/Math.max(6,t)}}function t2(n,t){let e=t.layers[n.step.layer].store,i=Math.floor(M0(n,n.step.layer));return i+"/"+t.tokens.length+" KV \xB7 "+t.reuse+" reused tokens \xB7 "+i*e.stride+"/"+e.bytes+" B"}function e2(n,t,e,i,s,r,o){let c=s-e-6,h=r-i-6;if(c<6||h<6)return null;let u=new Set([6,Math.floor(c)]),d=new Set([6,Math.floor(h)]),p=g=>u.add(Math.min(Math.floor(c),Math.max(6,Math.round(g)))),m=g=>d.add(Math.min(Math.floor(h),Math.max(6,Math.round(g))));for(let g of[0,.5,1])p(n-g*e),m(t-g*i);for(let g of o)p(Math.ceil(g.right+6)),p(Math.floor(g.left-e-6)),m(Math.ceil(g.bottom+6)),m(Math.floor(g.top-i-6));let x=(g,f,_)=>Math.max(0,f-g,g-f-_);for(let g of[40,19,8]){p(n+g),p(n-e-g),m(t+g),m(t-i-g);let f=null,_=1/0;for(let y of d){let v=o.filter(S=>y+i+6>S.top&&S.bottom+6>y),M=x(t,y,i);for(let S of u){if(v.some(C=>S+e+6>C.left&&C.right+6>S))continue;let E=x(n,S,e),T=E*E+M*M;if(T<g*g)continue;let b=S+e*.5-n,w=y+i*.5-t,A=T+.085*b*b+.035*w*w+Math.max(0,w)*1.5;A<_&&(f={left:S,top:y},_=A)}}if(f)return f}return null}function Kv(n,t){if(!n)return null;let e=t.projectionMatrix.clone().multiply(t.matrixWorldInverse),{min:i,max:s}=n.clone().applyMatrix4(e);return i.z<-1||s.z>1?null:{left:innerWidth*(1+i.x)*.5,right:innerWidth*(1+s.x)*.5,top:innerHeight*(1-s.y)*.5,bottom:innerHeight*(1-i.y)*.5}}function n2(n,t){let e=!1,i,s,r,o;function a(){if(e=!1,n.hidden)return;let l=[];for(let p of document.querySelectorAll("header,#map,#hud,#camera,#mini,#narrator,#prediction,aside,footer,#gatebar,#headbar,#scorebar,#scoreRead,#scoreStep,#readout,#labels button,#twins button")){let m=p.getBoundingClientRect();m.width&&m.height&&getComputedStyle(p).visibility!=="hidden"&&l.push(m)}let c=n.getBoundingClientRect(),h=p=>e2(i,s,c.width,c.height,innerWidth,innerHeight,p),u=Kv(r,t),d=u?h([...l,u])||!o&&h(l):h(l);n.style.visibility=d?"visible":"hidden",d&&(n.style.transform="translate3d("+d.left+"px,"+d.top+"px,0)")}return function(c,h,u,d,p=!1){if(!h){n.hidden=!0;return}n.textContent!==h&&(n.textContent=h),n.hidden=!1,n.toggleAttribute("data-tower",u),r=d,o=p,n.toggleAttribute("data-dial",o),i=c.clientX,s=c.clientY,e||(e=!0,requestAnimationFrame(a))}}var Qr={checkpoint:["Trained","Initial"],architecture:["Decoder","Encoder\u2013decoder"],attention:["MHA","GQA","MQA","MLA"],position:["RoPE","Sinusoidal","None"],norm:["RMSNorm","LayerNorm"],mlp:["SwiGLU","MoE"],mask:["Causal","Window 4"],layout:["Dense","Paged"],precision:["FP32","FP8","INT8","INT4"]},Zv=[3,4,5,6,7,10],i2=["Auto","All queries","Last query"];function jv({record:n,stage:t,layer:e,bridge:i,cfg:s,projected:r,scoring:o,entrance:a,query:l}){return n?"node/"+n:t===1&&["tokens","zoom"].includes(a)?"flight/1/"+a:t===2&&l>=0?"flight/2/dial":o&&t===4?"flight/scores/"+(e+1):r&&t===8?"flight/8/logits":i?"flight/"+i+"/"+(e+1):t===0&&s.architecture===Qr.architecture[1]?"flight/dual":"flight/"+t+(Zv.includes(t)?"/"+(e+1):"")}function s2(n,t=!1,e=!1){let{stage:i,bridge:s,cfg:r,record:o,head:a,query:l,key:c,component:h,scope:u,scale:d}=n,p=new URLSearchParams([["view","1"]]);for(let[m,x]of Object.entries(Qr))r[m]!==x[0]&&x.includes(r[m])&&p.set(m,r[m]);return r.temperature!==1&&p.set("temperature",r.temperature),d==="Linear"&&p.set("height","Linear"),u!=="Auto"&&i2.includes(u)&&p.set("beams",u),o||(n.projected&&n.wall&&(p.set("rank",n.wall.rank+1),p.set("c",n.wall.channel+1),n.zoom&&p.set("zoom","1")),(s||i===4)&&a>=0&&p.set("h",a+1),(s||n.scoring||i===1||i===2)&&l>=0&&p.set("q",l+1),(s||n.scoring)&&c>=0&&p.set("k",c+1),i===1&&h>=0&&p.set("c",h+1)),t&&(p.set("prompt",n.text),r.architecture===Qr.architecture[1]&&p.set("source",r.source)),e&&n.angle&&p.set("pose",n.angle.map(m=>Number(m.toFixed(5))).join(",")),"#"+jv(n)+"?"+p.toString()}function Jv(n){if(!n||n.length>115)return null;let t=n.split(",");if(t.length!==6||t.some(s=>!/^[-+]?\d+(\.\d+)?$/.test(s)))return null;let e=t.map(Number),i=Math.hypot(...e.slice(3));return e.some(s=>!Number.isFinite(s)||Math.abs(s)>300)||i<.64998||i>139.001?null:e}function r2(n){let t=n.indexOf("?");if(t<0||n.length>16384)return null;let e=new URLSearchParams(n.slice(t+1));if(e.get("view")!=="1")return null;let i={};for(let[l,c]of Object.entries(Qr)){let h=e.get(l);i[l]=c.includes(h)?h:c[0]}let s=Number(e.get("temperature"));i.temperature=Number.isFinite(s)&&s>=.25&&s<=2.5?Math.round(s*20)/20:1;function r(l,c){let h=Number(e.get(l));return Number.isInteger(h)&&h>0&&h<=c?h-1:-1}let o=e.get("prompt"),a=e.get("source");return a!==null&&a.length<=180&&i.architecture===Qr.architecture[1]&&(i.source=a),{cfg:i,head:r("h",4),query:r("q",16),key:r("k",16),component:Math.max(0,r("c",16)),rank:r("rank",19),zoom:e.get("zoom")==="1",scope:i2.includes(e.get("beams"))?e.get("beams"):"Auto",scale:e.get("height")==="Linear"?"Linear":"Root",angle:Jv(e.get("pose")),text:o!==null&&o.length<=1024?o:null}}function o2(n){let t=d=>document.getElementById(d),e=t("snapshot"),i=t("snapshotUrl"),s=t("copyView"),r=t("withText"),o=t("withPose"),a=t("linkStatus"),l;function c(){let d=new URL(location.href);d.search="",d.hash=s2(l,r.checked,o.checked),i.value=d.href,s.textContent="Copy link",a.textContent=r.checked?"Anyone with this link can read the included text.":"No prompt or source text in this link."}r.onchange=c,o.onchange=c;function h(){e.close()}function u(){l=n(),o.checked=!1,o.disabled=!l.angle,r.checked=!1,r.disabled=l.text.length>1024,t("sourceNotice").textContent=r.disabled?"Prompt exceeds 1,024 characters":l.cfg.architecture==="Encoder\u2013decoder"?"Include prompt and source":"Include prompt",t("shareWhat").textContent=l.title,t("shareLimit").textContent="Includes the location and model settings. Playback and edits to the weights stay in this tab.",c(),e.showModal()}return t("share").onclick=u,t("exitShare").onclick=h,e.addEventListener("close",()=>{l=null,i.value="",r.checked=o.checked=!1}),e.addEventListener("click",d=>{if(d.target!==e)return;let p=e.getBoundingClientRect();(d.clientX<p.left||d.clientX>p.right||d.clientY<p.top||d.clientY>p.bottom)&&h()}),s.onclick=async()=>{let d=i.value;try{await navigator.clipboard.writeText(d),d===i.value&&(s.textContent="Copied")}catch{i.focus(),i.select(),a.textContent="Link selected. Copy it with the keyboard or the selection menu."}},i.onclick=()=>i.select(),{open:u,close:h}}function a2(n){let t=n.form,e=matchMedia("(max-width: 490px), (max-height: 460px) and (max-width: 720px)"),i=document.getElementById("loop"),s=n.closest("footer"),r=document.getElementById("fps"),o=document.getElementById("run"),a=()=>document.activeElement===n;function l(){if(!a())return;n.style.height="";let p=n.scrollHeight;p>n.clientHeight&&(n.style.height=Math.min(Math.max(66,innerHeight*.21),p)+"px")}function c(){e.matches?r.before(i):o.before(i),l()}function h(){n.style.height="",n.scrollTop=n.scrollHeight,n.scrollLeft=n.scrollWidth,n.classList.toggle("tail",n.scrollLeft>0||n.scrollTop>0)}e.addEventListener("change",c),c(),s.addEventListener("pointerdown",p=>{a()&&p.button===0&&p.target.closest("button")&&p.preventDefault()}),s.addEventListener("click",p=>{a()&&p.target.closest("button")&&n.blur()},!0),n.addEventListener("focus",l),n.addEventListener("input",l),n.addEventListener("blur",h),n.addEventListener("keydown",p=>{p.isComposing||p.keyCode===229||(p.key==="Escape"&&(p.preventDefault(),p.stopPropagation(),n.blur()),p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),n.blur(),t.requestSubmit()))});function u(){let p=window.visualViewport,m=p&&a()?Math.max(0,innerHeight-p.height-p.offsetTop):0;m>1?s.style.bottom=m+7+"px":s.style.removeProperty("bottom")}n.addEventListener("focus",u),n.addEventListener("blur",u),window.visualViewport?.addEventListener("resize",u),window.visualViewport?.addEventListener("scroll",u);let d=0;return new ResizeObserver(([p])=>{d!==p.contentRect.width&&(d=p.contentRect.width,a()?l():h())}).observe(t),{settle:h}}function Rh(n,t){let e=n/t<.94,i=Math.max(0,Math.min(1,(440-t)/120)),s=i*i*(3-2*i),r=(e?new F(-44,65,1.2):new F(-16.92+9.42*s,30+27.5*s,36)).normalize(),o=new F(-1,0,-5.2),a=[];function l(f,_,y,v,M,S){for(let E of[f,_])for(let T of[y,v])for(let b of[M,S])a.push(new F(E,T,b).sub(o))}l(-14.72,12.53,.34,7.05,-14.43,-7.51),l(-14.45,12.3,-4.41,.4,-14.03,-7.86),l(-9.41,7.75,1.1,8.35,-6.6,-4.13),l(-14.81,16.32,-4.41,3.25,-4.29,4.53),l(-11.85,10,3,6.4,-4.29,3.72),l(12.18,16.22,1.6,5.09,-3.16,3.16);let c=t>=461&&t<=740&&n<=760?t<=600?143:202:0,h=t<=460,u=c?c+22:e&&n>=840?.128*t+158:h?67:t<=620?132:n<840?Math.max(.12*t+151,193):n<1170?140:137,d=n<761?.02*t+104:.04*t+115,p=t-(h?96:d+(e&&t>620&&!c?54:0)),m=n>=1170?171:n>850?156:n<=600?32:58,x=n-(n<=760?43:Math.max(77,.03*n+45));return{envelope:a.map(f=>f.clone().add(o)),stripY:c,...Zr(o,a,r,n,t,{left:m,rightEdge:x,top:u,bottom:p},32)}}function c2(n,t){let e=document.getElementById("twins"),i=Array.from(e.querySelectorAll("button"));for(let h of i)h.onclick=()=>t(h.dataset.route);let s,r,o,a,l;function c(){let h=innerWidth,u=innerHeight,d=o,p=T=>{let b=T.project(n);return{x:(.5+b.x*.5)*h,y:(.5-b.y*.5)*u}};function m(T,b,w,A){let C=T.offsetWidth,R=T.offsetHeight;if(b=Math.round(b-C*.5),w=Math.round(w-R*.5),b<3||b+C>h-3||w<3||w+R>u-3||x.some(P=>b+C+4>P.left&&b-4<P.right&&w+R+4>P.top&&w-4<P.bottom)){T.hidden=!0;return}T.style.transform="translate3d("+b+"px,"+w+"px,0)",T.dataset.dir=A,x.push({left:b,right:b+C,top:w,bottom:w+R})}let x=["header","#hud","#map","#camera","#mini","footer"].map(T=>document.querySelector(T).getBoundingClientRect()),g=x.length,[f,_,y]=i;for(let T of i)T.hidden=!1;let v=d.map(T=>p(T.clone())),M=Math.min(...v.map(T=>T.y)),S=Math.max(...v.map(T=>T.y));function E(T){let b=1/0,w=y.offsetWidth*.5+7;for(let A of v){Math.abs(A.x-T)<=w&&(b=Math.min(b,A.y));for(let C of v)if(!(A.x>=C.x))for(let R of[T-w,T+w])R>A.x&&R<C.x&&(b=Math.min(b,A.y+(C.y-A.y)*(R-A.x)/(C.x-A.x)))}return b}if(a){let T=a,b=Math.min(126,h/2-45);m(f,h*.5-b,T,"none"),m(y,h*.5,T,"none"),m(_,h*.5+b,T,"none")}else if(h/u<.94){let T=p(new F(-1,3.2,-11)).x,b=p(new F(-1,0,0)).x;m(f,T,M-25,"down"),m(_,b,M-25,"down"),m(y,(T+b)*.5,S+28,"up")}else{let T=p(new F(-14.3,2.67,-11)),b=p(new F(-14.4,.2,0)),w=Math.min(...v.map(R=>R.x)),A=p(new F(-1,7,-5));m(f,w-62,T.y,"right"),m(_,w-62,b.y,"right");let C=A.x-.072*h;if(m(y,C,E(C)-25,"down"),f.hidden&&_.hidden&&u>=650){f.hidden=_.hidden=!1;let R=Math.max(...v.map(P=>P.x));m(f,R+62,T.y,"left"),m(_,R+62,b.y,"left")}}if(y.hidden&&u<465){y.hidden=!1;let T=Math.max(...v.map(b=>b.x));m(y,T+73,.331*u,"left")}if(i.some(T=>T.hidden)&&u>620){let T=M-24,[,b,w,A,C]=x,R=U=>U.bottom>T-22&&U.top<T+22,P=Math.max(12,R(b)?b.right+8:0,R(w)?w.right+8:0),I=Math.min(h-12,R(A)?A.left-8:h,R(C)?C.left-8:h),L=(P+I)/2;if(I-P>=320){x.length=g;for(let U of i)U.hidden=!1;m(f,L-115,T,"none"),m(y,L,T,"none"),m(_,L+115,T,"none")}}}return h=>{if(!h){e.hidden||(e.hidden=!0);return}let u=innerWidth+"x"+innerHeight;if(u!==s){s=u,l=!0;let{position:p,offset:m,envelope:x,stripY:g}=Rh(innerWidth,innerHeight);r=p.add(m),o=x,a=g}let d=n.position.distanceToSquared(r)<1e-5;e.hidden===d&&(e.hidden=!d),d&&l&&(l=!1,c())}}function ss(n,t,e="Root"){let i=t[n].p/t[0].p;return{x:12.55+1.036*Math.floor(n/5),z:[0,1.36,-1.36,2.72,-2.72][n%5],height:7.1*(e==="Linear"?i:Math.sqrt(i))}}function l2(n,t){let e=n/t<.76,i=e?Math.max(1.47,530/n):Math.max(1,770/t);return{target:[13.74,e?.09:.51,0],offset:[16.42,8.46,8.75].map(s=>s*i)}}var Ph=-2.37;function Ih({x:n,z:t},e,i,s){return s.set(12.025+(n-12.025)*i,-2.47+.33*Math.sin(Math.PI*i),e+(t-e)*i)}var yf=(...n)=>new F(...n);function h2(n,t,e,i,s){let{stage:r,view:o,block:a}=e,l=innerWidth,c=innerHeight,h=l/c<.76,u=[];function d(E,T,b,w,A,C){for(let R of[E,T])for(let P of[b,w])for(let I of[A,C])u.push(yf(R,P,I))}if(r===4&&!o){let E=yf(-7.97+7*(a-1),.62+c0(h),0);u=$d(t.tokens.length,h).map(T=>T.add(E))}else o==="source"?d(-14.2,12.1,0,8,-14,-8):r===8?t.ranking.forEach((E,T)=>{let{x:b,z:w,height:A}=ss(T,t.ranking,t.heightScale);d(b-.46,b+.46,-2.88,A-2,w-.57,w+.57)}):u=n.subject();if(!u?.length)return;let p=new Me().setFromPoints(u).getCenter(yf());u.forEach(E=>E.sub(p));let m=document.getElementById("narrator").getBoundingClientRect(),x=m.left>l*.5,g=l>1100&&c>630,f=x?58:g?88:l>760?139:c<=630?69:150,_=x?c-14:m.top-14,y=x?14:g?180:l>760?57:20,v=x?m.left-16:l>760?l-74:l-20,M={left:y,rightEdge:v,top:Math.min(f,_-120),bottom:_};if(s){let E=l>600&&c<=630;l>760||E?(M.left=g?174:22,M.rightEdge=document.querySelector("aside").getBoundingClientRect().left-18,M.top=E?60:g?86:142,M.bottom=c-17):(M.left=15,M.rightEdge=l-15,M.top=60,M.bottom=c*.42-12)}let S=i.clone().normalize();return Zr(p,u,S,l,c,M,r===8?13:6.8)}var cr=n=>document.getElementById(n),$v=n=>(100*n).toFixed(2)+"%",sa=m0.heldout,Qv=`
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
<div id="benchmarks"><div><span>Mean loss</span><b>${sa.initial.nll.toFixed(3)} \u2192 ${sa.trained.nll.toFixed(3)}</b></div><div><span>Top choice correct</span><b>${sa.initial.correct} \u2192 ${sa.trained.correct} of ${sa.targets}</b></div></div>
<p>The full decoder learned on ${m0.train.sentences} short sentences about machines, light, time and space. These results use ${sa.sentences} separate sentences. Lower loss means the model assigned more probability to the correct next words, measured by mean negative log probability.</p>
<details><summary>Data and limitations</summary>
<p>This toy language has 20 known inputs and 19 possible outputs. \u201CIntelligence\u201D is input-only. Training ignores that target. Other inputs keep a fixed vector for each spelling.</p>
<p>During ${m0.steps} AdamW steps the decoder updated 8,304 parameters, including all three attention blocks, embeddings and output weights. The training loss used ${Math.round(100*m0.smoothing)}% label smoothing.</p>
<p>The scores above refer to the standard decoder with MHA, RoPE, RMSNorm, SwiGLU and temperature 1. Changing the settings reuses matching projections. Extra experts, routing, latent KV and the encoder and cross-attention blocks use their initial weights. You can train each output matrix further in this tab.</p>
</details></section>`;function u2(n,t,e,{change:i,example:s,inspect:r,highlight:o}){n("Compare weights",Qv);let a=t.cfg.checkpoint==="Trained"?[e,t]:[t,e];for(let d of cr("bases").children){let p=d.textContent;d.setAttribute("aria-pressed",String(t.cfg.checkpoint===p)),d.onclick=()=>i(p)}cr("modelPrompt").textContent=t.tokens.join(" ");for(let d of cr("examples").children)d.onclick=()=>s(d.textContent);let l=t.tokens.filter(d=>!p0.includes(d.toLowerCase())).length,c=(t.encoder?"Encoder\u2013decoder \xB7 ":"")+t.cfg.attention+" \xB7 T "+t.cfg.temperature.toFixed(2),h=a.map(d=>d.lesson.steps);cr("basisInfo").textContent=c+(l?" \xB7 "+l+" unseen "+(l===1?"input":"inputs"):" \xB7 all inputs known")+(h.some(Boolean)?" \xB7 "+h.join(" / ")+" local updates":"");let u=t.vocab.map((d,p)=>({token:d,p:a.map(m=>m.probabilities[p]),peak:Math.max(...a.map(m=>m.probabilities[p]))})).sort((d,p)=>p.peak-d.peak);for(let{token:d,p}of u){let m=document.createElement("button");m.className="compareRow";let x=t.ranking.findIndex(g=>g.token===d);m.innerHTML="<span></span><span></span><span></span>",m.children[0].textContent=d,p.forEach((g,f)=>{let _=m.children[f+1];_.style.setProperty("--pct",100*g+"%"),_.textContent=$v(g),_.title=String(g)}),m.onmouseenter=()=>o(x),m.onmouseleave=()=>o(),m.onclick=()=>r(x),cr("odds").append(m)}cr("moreWords").onclick=()=>{let d=cr("odds").classList.toggle("expanded");cr("moreWords").textContent=d?"Top five \u2191":"All 19 words \u2193"}}var rs=(...n)=>new F(...n),{smoothstep:vf}=_e,to=2450,d2=3700;function t8({ranking:n,rank:t,count:e,loop:i,heightScale:s}){let{x:r,z:o,height:a}=ss(t,n,s),l=rs(r,a-1.916,o),c=Math.min(16,e+1),h=.5*(c-1)*Math.min(.94,6/c);return new $s(i?[l,rs(r,a-1.02,o),rs(13.48,5.38,3.61),rs(6.88,6.77,4.4),rs(-1.1,6.68,4.15),rs(-8.2,5.65,4.08),rs(-12.52,3.68,h+.48),rs(-13,1.134,h)]:[l,rs(r,a-1.17,o),rs(r,a-.54,o)])}function f2(n,t){let e={depthMap:t.depthMap,resolution:t.resolution,head:{value:0},alpha:{value:0},clock:t.clock},i=(p,m)=>new he({uniforms:e,depthTest:!1,depthWrite:!1,transparent:!0,blending:ni,vertexShader:p,fragmentShader:m}),s=i(`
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
  }`),o,a,l,c,h;function u(){l&&(n.remove(l,c),l.geometry.dispose(),c.geometry.dispose(),l=c=h=a=o=null)}function d(p){u(),o=p,a=t8(p),l=new xe(new qa(a,p.loop?112:8,.037,6),s);let m=new ge,x=[],g=[],f=p.loop?608:54;for(let _=0;_<f;_++)x.push(...a.getPointAt(_/f).toArray()),g.push(_/f,_*.61803399%1,_*.821955%1);m.setAttribute("position",new ee(x,3)),m.setAttribute("seed",new ee(g,3)),c=new fi(m,r),l.frustumCulled=c.frustumCulled=!1,n.add(l,c),h={source:!1,focus:0,skip:0,tokens:[p.token],values:[af(p.token,p.cfg)]}}return p=>{if(!p||p.elapsed>(p.loop?to:d2))return u(),null;p!==o&&d(p);let m=p.elapsed/(p.loop?to:d2),x=vf(m,0,p.loop?1:.28),g=vf(m,0,.075)*(p.loop?1:1-vf(m,.77,1));return e.head.value=x,e.alpha.value=g,{step:h,sample:!0,pose:a.getPointAt(x),phase:m,fade:g}}}var Gi=n=>document.getElementById(n),_f=n=>(100*n).toFixed(3)+"%";function p2(n,t,e){let{token:i,ranking:s,rank:r,r:o,low:a,high:l,temperature:c}=n;t("How the token was sampled",`
 <div id="sampleDetail">
 <div id="actualPick"></div>
 <p>Temperature <span id="usedTemperature"></span>. Each word occupies its share of the interval from zero to one. The random draw lands in exactly one band.</p>
 <div id="cdf"></div>
 <input type="range" min="0" step="any" max="0.9999999999999999" id="probe" aria-label="Explore a random draw"/>
 <output id="probeWord"></output>
 <p>Move the slider or select a row to test another draw. This leaves the generated text unchanged.</p>
 <div id="drawActions"><button id="originalDraw">Original draw</button><button id="resumeLoop" class="primary">\u25B6 Resume</button></div>
 <div id="bands"></div></div>`),Gi("actualPick").textContent="\u201C"+i+"\u201D \xB7 rank "+(r+1)+" \xB7 "+_f(n.p),Gi("actualPick").title="Actual draw "+o+" in ["+a+", "+l+")",Gi("usedTemperature").textContent=String(c),Gi("resumeLoop").hidden=!e,e&&(Gi("resumeLoop").onclick=e);let h=Gi("cdf"),u=Gi("probe"),d=Gi("bands"),p=0;for(let[x,g]of s.entries()){let f=x===s.length-1?1:Math.min(1,p+g.p),_=p+(f-p)/2,y=document.createElement("span");y.style.width=g.p*100+"%",y.title=g.token+" \xB7 "+_f(g.p),h.append(y);let v=document.createElement("button");v.title="["+p+", "+f+")",v.disabled=!(p<f),v.innerHTML="<span></span><span></span><span></span>",v.children[0].textContent=x+1+"  "+g.token,v.children[1].textContent=_f(g.p),v.children[2].textContent="\u03A3 "+f.toFixed(6),v.onclick=()=>m(_),x===r&&v.classList.add("actual"),d.append(v),p=f}function m(x){u.value=x;let g=vh(n,x);Gi("probeWord").textContent="r = "+x.toFixed(7)+" \u2192 "+g.token+`
[`+g.low.toFixed(7)+", "+g.high.toFixed(7)+")",Gi("probeWord").title=x+" in ["+g.low+", "+g.high+")",h.style.setProperty("--at",x*100+"%"),[...h.children].forEach((f,_)=>{f.classList.toggle("chosen",_===g.rank),d.children[_].setAttribute("aria-pressed",String(_===g.rank))})}u.oninput=()=>m(Math.min(1-Number.EPSILON/2,u.valueAsNumber)),Gi("originalDraw").onclick=()=>m(o),m(o)}var bf=[3,4,5,6,7,10,"encoder","cross"],m2={1:[-12.89,.15,0,3.6,3.23,6.34],2:[-10.81,.38,0,.64,6.41,6.75],3:[-9.6,.48,0,.54,6.84,6.66],4:[-7.96,2.13,0,3.36,7.19,6.46],5:[-7.95,-2.24,2.5,3.43,2.54,2.83],6:[-6.4,.08,0,6.66,1.2,6.82],7:[-4.7,.03,0,2.96,8.34,6.48],8:[13.91,.67,0,4.16,7,6.88],9:[2.65,-3.1,4.08,4.88,1.94,1.46],10:[-3.5,-3.05,3.89,2.17,2.28,1.77],encoder:[-6.91,3.16,-11,6.51,5.72,6.39],cross:[-7.76,2.86,-5.3,3.22,5.83,5.42]};function e8(n,t){if(!m2[n])return null;let[e,i,s,...r]=m2[n];return{x:e+(bf.includes(n)?7*t:0),y:i,z:s,size:r}}function x2(n,t){let e={tone:{value:new rt},dimensions:{value:new F}},i=new he({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:ni,vertexShader:`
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
    }`}),s=new xe(new wn,i);return s.renderOrder=8,s.visible=!1,n.add(s),(r,o)=>{s.visible=!!r,r&&(s.position.set(r.x,r.y,r.z),s.scale.set(...r.size),e.tone.value.set(o),e.dimensions.value.copy(s.scale)),t.locate(r)}}var g2=n=>document.querySelector(n);function y2({stages:n,world:t,entries:e,current:i,block:s,dual:r,leave:o,visit:a,library:l}){let c=g2("#content"),h=n.map(([M,S,E],T)=>({stage:T,name:M,tone:E,count:e.filter(b=>b.stage===T).length}));h.push({name:"Encoder",stage:"encoder",tone:"#65ffe5"},{name:"Cross-attention",stage:"cross",tone:"#ffcb76"});let u=document.createElement("div");u.id="destinations";let d=Math.max(0,h.findIndex(M=>M.stage===i)),p=0,m=[],x=[];u.innerHTML='<div class="blockSwitch"><span>Block</span><div></div></div>';let g=u.querySelector(".blockSwitch div");for(let M=0;M<3;M++){let S=document.createElement("button");S.textContent=String(M+1),S.setAttribute("aria-label","Block "+(M+1)),S.onclick=()=>f(M),x.push(S),g.append(S)}function f(M){s=(M+3)%3,x.forEach((S,E)=>S.setAttribute("aria-pressed",String(E===s))),m.forEach(([S],E)=>{let{stage:T}=h[E];S.href="#flight/"+(r&&T===0?"dual":T)+(bf.includes(T)?"/"+(s+1):"")}),_(d,p)}function _(M,S,E=!1){d=M,p=Math.max(0,Math.min(S,m[M].length-1));let T=m[d][p],{stage:b,tone:w}=h[d];g2("#heading").textContent="Flight map \xB7 "+e.length,u.querySelector(".blockSwitch span").textContent=bf.includes(b)?"Block "+(s+1):"Block";for(let A of m)A[0].parentNode.classList.toggle("highlighted",A.includes(T));if(t.locate(e8(b,s),w),E){T.focus({preventScroll:!0});let A=c.closest("aside"),C=T.getBoundingClientRect(),R=A.getBoundingClientRect(),P=u.firstChild.getBoundingClientRect().bottom;C.top<P?A.scrollTop+=C.top-P-4:C.bottom>R.bottom-4&&(A.scrollTop+=C.bottom-R.bottom+8)}}function y(M,S){let E=(d+S+h.length)%h.length;_(E,Math.max(0,p+M),!0)}for(let[M,{name:S,stage:E,count:T,tone:b}]of h.entries()){if(E==="encoder"){let R=document.createElement("small");R.textContent="Encoder\u2013decoder",u.append(R)}let w=document.createElement("div");w.className="destination",w.style.setProperty("--tone",b);let A=document.createElement("a");A.textContent=S,A.setAttribute("aria-label","Fly to "+S),E===i&&A.setAttribute("aria-current","location"),A.dataset.place=E,A.onclick=R=>{R.ctrlKey||R.shiftKey||R.altKey||R.metaKey||(R.preventDefault(),a(A.hash))};let C=[A];if(T){let R=document.createElement("button");R.textContent=T,R.title="Browse "+T+" entries",R.setAttribute("aria-label","Browse "+T+" "+S+" entries"),R.onclick=()=>l(E),C.push(R)}C.forEach((R,P)=>{R.onfocus=()=>_(M,P),R.onpointerenter=I=>{I.pointerType!=="touch"&&_(M,P)},w.append(R)}),m.push(C),u.append(w)}c.replaceChildren(u),f(s);let v=()=>{let M=innerWidth/innerHeight,S=innerWidth<=760,E=(S?new F(-10,49,17):new F(-11,32,23)).multiplyScalar(S?Math.max(1,.66/M):Math.max(.91,1.67/M));r&&E.multiplyScalar(S?1.05:1.16),t.fly(new F(0,.22,r?-4.9:.61),E)};return v(),_(d,0,!0),{view:v,end(){t.locate(null),u.remove()},key(M){let S={ArrowDown:[0,1],ArrowUp:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]};if(S[M])return y(...S[M]),!0;if(M==="[")f(s-1);else if(M==="]")f(s+1);else return!1;return!0},pad(M){if(M(1)){o();return}(M(4)||M(5))&&f(s+(M(4)?-1:1)),(M(12)||M(13))&&y(0,M(12)?-1:1),(M(14)||M(15))&&y(M(14)?-1:1,0),M(0)&&m[d][p].click()}}}function Wi(n,t,e,i,s,r=-1){let o=n.encoder,a=(t?n:o).tokens,l=o.tokens,c=a[i]===void 0?a.length-1:i,h=(t?n:o).layers[e],u=h.rows[c],d=(t?u.cross:u).heads[s],p=t?h.memory:h.cache,m=t?s:d.group,x=t?d.q:h.cache[c].Q[s],{weights:g,scores:f,value:_}=d,y=g.indexOf(Math.max(...g)),v=l[r]===void 0?y:r,M=p[v].K[m],S=p[v].V[m],E=x.map((b,w)=>b*M[w]/Math.sqrt(x.length)),T=S.map(b=>b*g[v]);return{queries:a,keys:l,q:c,h:s,k:v,group:m,Q:x,K:M,V:S,weights:g,scores:f,value:_,scaled:E,contribution:T,layer:e,cross:t,best:y}}var Is=n=>Number(n.toPrecision(6)).toString(),v2=n=>document.getElementById(n),_2=`<details id="dotTerms" hidden>
  <summary>Trace projection</summary>
  <div class="dotMath"></div>
  <table><thead><tr><th>i</th><th>Input</th><th>Weight</th><th>Product</th></tr></thead>
  <tbody></tbody></table>
  <output id="factor" hidden></output>
</details>`;function b2(n,t,e,i,s){let r=n.source?t.encoder:t,o=Nm(r,n.layer,e,i,s),{d:a,group:l,angle:c,mate:h,direct:u,before:d,storage:p,value:m,input:x,weights:g,terms:f,reconstructed:_}=o,y=i==="Q"||_?"Head "+(l+1):i==="Latent"?"Latent":"KV group "+(l+1),v=v2("dotTerms"),M=i==="Latent"?y:y+" \xB7 "+i;v.querySelector("summary").textContent=M+" \xB7 C"+(s+1)+" \xB7 "+x.length+" products";let S=v.querySelector(".dotMath");S.replaceChildren();let E=A=>{let C=document.createElement("p");C.textContent=A,S.append(C)};E("Dot product of "+(_?"stored latent channels":"normalized inputs")+" and weight row "+(a+1)+" = "+Is(u)),c!==null&&(E("RoPE \xB7 \u03B8 = "+Is(c)+" rad at position "+e),E(Is(u)+" \xD7 cos \u03B8 "+(a%2?"+":"\u2212")+" ("+Is(h)+") \xD7 sin \u03B8 = "+Is(d))),p&&E(p+" write and read \xB7 "+Is(d)+" \u2192 "+Is(m)+" \xB7 \u0394 "+Is(m-d));let T=v2("factor");T.hidden=!0;let b=Math.max(1e-12,...f.map(Math.abs)),w=v.querySelector("tbody");w.replaceChildren();for(let[A,C]of f.entries()){let R=w.insertRow();for(let L of[A+1,x[A],g[A],C]){let U=R.insertCell();U.textContent=Is(L),U.title=L,U.dataset.exact=L}let P=R.lastElementChild,I=document.createElement("button");I.textContent=P.textContent,I.style.setProperty("--bar",100*Math.abs(C)/b+"%"),I.style.setProperty("--ink",C<0?"#ff529443":"#32ffee32"),I.setAttribute("aria-label","Show full calculation for product "+(A+1)+", "+C),I.setAttribute("aria-pressed","false"),I.setAttribute("aria-controls","factor"),I.onclick=()=>{let L=I.getAttribute("aria-pressed")==="true";for(let k of w.querySelectorAll('[aria-pressed="true"]'))k.setAttribute("aria-pressed","false");if(T.hidden=L,L)return;I.setAttribute("aria-pressed","true"),T.textContent="i = "+(A+1)+" \xB7 "+x[A]+" \xD7 "+g[A]+" = "+C;let U=I.getBoundingClientRect().bottom+8-T.getBoundingClientRect().top;U>0&&(v.closest("aside").scrollTop+=U)},P.replaceChildren(I)}return i!=="Q"&&!_&&i!=="Latent"?l*4/r.groups:l}var oi=n=>document.getElementById(n),n8=`<section id="signal">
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
${_2}
<p id="stepDescription"></p>
</section>`;function i8(n,t){return n.section==="Position"&&t.position==="None"?"No positional offset or rotation is applied.":n.section==="Position"?t.position==="RoPE"?"The input is unchanged here. RoPE rotates paired channels of Q and K in each attention block.":"Each channel adds its sinusoidal offset to the embedding.":n.label.endsWith("Weighted values")?"Each row is one head\u2019s weighted sum of value vectors. Read the four rows together for the input to the output projection.":n.label.includes("Q \xB7 ")?"Four projected queries, one per row. Select K or V to inspect the vectors read by attention.":n.label.includes("Residual")?n.readout.split(" \xB7 ")[0]+" addition.":n.label.endsWith("Attention")||n.section==="Cross-attention"?"The output projection combines the four heads. This is the update before residual addition.":n.section==="Feed-forward"?"Sixteen channels after the down projection, before residual addition.":n.label==="Logits"?"Dot products with the rows of the output matrix, in vocabulary order.":n.label==="Sampling"?"Softmax of the logits divided by temperature, in vocabulary order. Sampling draws from this distribution.":n.label.endsWith("norm")||n.label.endsWith("Norm")?t.norm+" output.":n.label.endsWith("Embedding")?t.checkpoint==="Initial"?"Each distinct spelling has an initial embedding. Known words ignore case.":"The decoder learned 20 word embeddings. Unseen tokens use the initial vector for that spelling.":"Normalized encoder output for cross-attention."}function Mf(n,t,e,i,s=()=>{}){n("Live tensor",n8,!0);let r=oi("packetLane"),o=0,a;oi("priorStep").onclick=()=>t(-1),oi("nextStep").onclick=()=>t(1),oi("resumeSignal").onclick=e;function l({step:c},h,u){if(c===a)return;let d=h.indexOf(c);a=c,oi("stepName").textContent=d+1+" / "+h.length+" \xB7 "+c.label,oi("priorStep").disabled=d===0,oi("nextStep").disabled=d===h.length-1;let p=Math.max(c.focus,c.skip);i=i>=p&&i<c.tokens.length?i:c.tokens.length-1,r.replaceChildren();for(let S=p;S<c.tokens.length;S++)r.add(new Option(S+1+" \xB7 "+c.tokens[S],S));r.value=i,r.disabled=r.length<2;let m=!!c.values.length,x=oi("flowCells");x.classList.toggle("vocabulary",!m);let g=c.source?u.encoder:u,f=c.label.includes("Q \xB7 "),_="Q",y=oi("roles");y.hidden=oi("dotTerms").hidden=!f,oi("dotTerms").open=!1,y.replaceChildren();let v=(m?" Mint is nonnegative. Pink is negative.":"")+(c.skip&&c.values.length>1?" "+c.skip+" cached tokens skipped.":"");if(f)for(let S of["Q","K","V",...g.cfg.attention==="MLA"?["Latent"]:[]]){let E=document.createElement("button");E.textContent=S,E.title={Q:"Queries",K:"Keys",V:"Values",Latent:"Compressed latent channels"}[S],E.onclick=()=>{_=S,M()},y.append(E)}function M(){for(let w of y.children)w.setAttribute("aria-pressed",String(_===w.textContent));let S=f&&g.layers[c.layer].cache[i],E=_==="Q"?i8(c,u.cfg):_==="Latent"?"These four stored channels reconstruct all keys and values for this token.":{K:"Keys",V:"Values"}[_]+" as read by attention. "+(S.latent?"Each row is one reconstructed head.":"One row for each stored KV group.");oi("stepDescription").textContent=E+v+(f?" Expand the products and select a bar for full precision.":"");let T=_==="Latent"?S.latent:_!=="Q"?S[_].flat():m?c.values[i-c.focus]:c.label==="Logits"?u.logits:u.probabilities;o>=T.length&&(o=0),x.replaceChildren();let b=w=>{o=w;for(let[R,P]of Array.from(x.children).entries())P.setAttribute("aria-pressed",String(R===w));oi("datum").textContent=(m?"C"+(w+1):u.vocab[w])+" = "+T[w];let A=f?b2(c,u,i,_,w):null,C=A===null?w:4*A+w%4;l.highlight=()=>s(c,i,C),l.highlight()};for(let[w,A]of T.entries()){let C=document.createElement("button"),R=m?"C"+(w+1):u.vocab[w];C.title=R+" = "+A,C.setAttribute("aria-label",C.title),C.dataset.value=A,C.textContent=m?A.toFixed(3):R+" "+A.toFixed(3),C.style.setProperty("--fill",A<0?"255 64 138":"31 255 209"),C.style.setProperty("--energy",.05+.26*Math.abs(Math.tanh(A))),C.onclick=()=>b(w),x.append(C)}b(o)}r.onchange=()=>{i=+r.value,M()},M()}return l}var S0={self:2.69,cross:3.15,mlp:6.22};function M2(n,t=n.tokens.length-1){let e=n.input[t],i=[];for(let[s,r]of n.layers.entries()){let a=function(l,c,h,u,d){let p=0;for(let x=1;x<u.length;x++)Math.abs(u[x])>Math.abs(u[p])&&(p=x);let m=Math.sqrt(u.reduce((x,g)=>x+g*g,0)/u.length);i.push({kind:l,l:s,token:t,name:c,color:h,channel:p,rms:m,at:-9.6+s*7+S0[l],before:e[p],update:u[p],after:d[p]}),e=d},o=r.rows[t];a("self","Self","#ffbb67",o.attention,o.selfResidual),o.cross&&a("cross","Cross","#ff7eaf",o.cross.update,o.residual),a("mlp","MLP","#bc8aff",o.down,o.output)}return i}function Sf(n,t,e){let i=-12+24*n,s=(i+10.395)*Math.PI/3.5,r=Math.min(1,Math.max(0,(12-Math.abs(i))/1.42)),o=r*r*(3-2*r);return[i,.038+t*.134+.158*o*Math.sin(2*s),e*(2.5+o*(1.58-.47*Math.cos(2*s)))]}var S2=`
vec3 bypassPoint(float t,float lane,float side) {
 float x=-12.+24.*t, angle=(x+10.395)*1.795195802;
 float envelope=smoothstep(0.,1.42,12.-abs(x));
 return vec3(x,.038+lane*.134+.158*envelope*sin(angle),side*(2.5+envelope*(1.58-.47*cos(angle))));
}`;var w2=n=>n.map(t=>(100*t).toFixed(1)+"%").join("  "),Lh=(n,t)=>n==="LayerNorm"?"\u03BC "+t.mean.toFixed(4)+" \xB7 \u03C3\xB2 "+t.variance.toFixed(4):"RMS "+t.rms.toFixed(4);function w0(n,t=!1){let e=t?n.encoder:n,{tokens:i,embeddings:s,layers:r,cfg:o}=e,a=[],l=(h,u,d,p,m,x=0,g=0)=>{a.push({x:h,label:(t?"Encoder \xB7 ":"")+u,section:d,values:p,readout:m,layer:x,focus:g,source:t,tokens:i,skip:e.reuse})},c=i.join("  \xB7  ");l(-13,"Embedding","Input",s,c),l(-11.24,"Position","Position",e.input,o.position+" \xB7 "+c);for(let[h,{cache:u,rows:d,store:p}]of r.entries()){let m=-9.6+7*h,x=(y,v,...M)=>l(m+y,"Block "+(h+1)+" \xB7 "+v,...M,h),g=d.at(-1),f=o.norm,_=y=>d.map(v=>v[y]);x(0,f,"Normalization",u.map(y=>y.pre.output),Lh(f,u.at(-1).pre)),x(.79,t?"Q \xB7 K \xB7 V":"Q \xB7 KV cache",t?"Encoder":"KV cache",u.map(y=>y.Q.flat()),t?"4 queries \xB7 "+e.groups+" KV groups":o.precision+" \xB7 "+p.bytes+" B \xB7 "+e.reuse+" reused tokens"),x(1.26,"Weighted values","Attention",d.map(y=>y.heads.flatMap(v=>v.value)),"Head 1 \xB7 "+w2(g.heads[0].weights)),a.at(-1).transfer=t?"encoder":"self",x(1.72,"Attention","Attention",_("attention"),"Output projection \xB7 C1 "+g.attention[0].toFixed(4)),x(S0.self,"Residual","Residual",_("selfResidual"),"After attention \xB7 C1 "+g.selfResidual[0].toFixed(4)),g.cross&&(x(2.805,f,"Normalization",d.map(y=>y.cross.pre.output),Lh(f,g.cross.pre)),x(2.92,"Cross-attention","Cross-attention",d.map(y=>y.cross.update),"Source \xB7 "+w2(g.cross.heads[0].weights)),a.at(-1).transfer="cross",x(S0.cross,"Residual","Residual",_("residual"),"After cross-attention \xB7 C1 "+g.residual[0].toFixed(4))),x(3.42,f,"Normalization",d.map(y=>y.post.output),Lh(f,g.post)),x(4.88,"Feed-forward","Feed-forward",_("down"),o.mlp+" \xB7 16 \u2192 32 \u2192 16"+(g.routing.length>1?" \xB7 Expert "+(g.expert+1):"")),x(S0.mlp,"Residual","Residual",_("output"),"After MLP \xB7 C1 "+g.output[0].toFixed(4))}if(t)l(11.3,"Source memory","Encoder",e.context,i.length+" normalized source vectors",2),a.at(-1).memory=!0;else{let h=e.ranking.slice(0,3).map(d=>d.token+" "+(100*d.p).toFixed(2)+"%").join(" \xB7 "),u=i.length-1;l(11.93,"Final norm","Output",[e.final.output],o.norm+" \xB7 "+Lh(o.norm,e.final),2,u),l(13.46,"Logits","Output",[],h,2,u),l(14.87,"Sampling","Output",[],h,2,u)}return a}function r8(n,t){let e=n.length*Math.max(0,Math.min(1,t)),i=Math.min(n.length-1,Math.floor(e)),s=n[i],r=n[i+1]||s;return{step:s,x:s.x+(e-i)*(r.x-s.x),phase:e-i}}function T2(n,t){let e=t>8e3,i=n.encoder&&!n.reuse?e?t*30/27:3200:0,s=e?.17:0,r=e?4/30:0,o=e?18/30:1,a=w0(n),l=i?w0(n,!0):[],c=[...l,...a];function h(m){let x=m<i,g=x?(m/i-r)/o:((m-i)/t-s)/(1-s);return{...r8(x?l:a,g),elapsed:m,done:m>=i+t}}function u(m){return m<l.length?(r+m/l.length*o)*i:i+t*(s+(1-s)*(m-l.length)/a.length)}function d(m){return u(Math.min(c.length-1,Math.max(0,m))+.33)}function p(m){return m<=0?0:m>=c.length?t+i:m===l.length?i:u(m)}return{steps:c,trace:h,seek:d,startAt:p,prefill:i,duration:t}}var o8=[[-15.15,16.35,-4.32,-3.48,-4.13,4.13],[-14.35,-11.23,-2,.89,-3.14,3.18],[-11.76,9.66,-2.87,4.58,-4.22,-3.99],[-10.62,9.86,-3.68,3.54,3.9,4.64],[11.31,14.76,-3.77,3.84,-3.97,3.52],[11.7,16.12,3.2,5.1,-3.28,3.28],[-9.18,7.49,2.2,4.45,-2.93,2.93]],a8=o8.flatMap(([n,t,e,i,s,r])=>[n,t].flatMap(o=>[e,i].flatMap(a=>[s,r].map(l=>[o,a,l])))),c8=.5/Math.tan(21*Math.PI/180);function E2(n,t){let e=t*c8,i=t<=600,s=t<=740,r=(n*.5-(s?16:n*.0245+(n>850?139:36)))/e,o=(n*.5-(n<=760?n*.02+42:n*.03+52))/e,a=(t*.5-(i?131:s?184:n<=760?t*.12+99:t*.128+100))/e,l=(t*.5-(i?115:n<=760?124:160+t*.02))/e,c=Math.min(1,Math.max(0,(n/t-.433)/.467)),h=(12.2+49.45*c)*Math.PI/180,u=(45-22.71*c)*Math.PI/180,d=Math.cos(h),p=Math.sin(h),m=Math.cos(u),x=Math.sin(u),g=-1/0,f=1/0,_=-1/0,y=1/0;for(let[E,T,b]of a8){let w=d*E-p*b,A=p*E+d*b,C=x*w+m*T,R=m*w-x*T;g=Math.max(g,A-o*R),f=Math.min(f,A+r*R),_=Math.max(_,C-a*R),y=Math.min(y,C+l*R)}let v=Math.max((g-f)/(r+o),(_-y)/(a+l)),M=.5*(f+g+(r-o)*v),S=.5*(y+_+(l-a)*v);return{target:[p*M+d*x*S,m*S,d*M-p*x*S],offset:[-d*m*v,x*v,p*m*v]}}function T0(n,t){let e=n/t;if(t>=461&&n>=240&&e<.84)return E2(n,t);let i=e<.9,s=i&&t<=460?Math.max(1,.51/e,.52+364/t):Math.max(.84,1.46/e,.56+295/t),r=[-1.6,.02,0],o=(i&&t<=460?[-39.5,24.14,3.06]:[-16.35,14.1,30.29]).map(u=>s*u);if(t<461||n<240||e>=1.16)return{target:r,offset:o};let a=E2(n,t),l=(e-.84)/.32,c=l*l*(3-2*l),h=(u,d)=>u.map((p,m)=>p+(d[m]-p)*c);return{target:h(a.target,r),offset:h(a.offset,o)}}var xi=["Architecture","Embedding","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Training","Quantization"];function A2(n,t){return n==="architectures"?0:n==="cache"?5:t.family==="positional"?2:n==="attention"?4:["fp8","gptq","awq"].includes(t.slug)?10:{"embeddings-tokenization":1,normalization:3,"residual-depth":6,activations:7,"ffn-moe":7,inference:8,training:9}[t.family]}var l8=[[-12.68,-2.5,4.13,6],[-12.68,-1.45,4.13,5],[-11.42,3.43,-4.04,7],[-9.57,3.26,3.95,4,3],[-8,3.74,-4.04,6,3],[-8,-3.68,4.42,8,3],[-6.18,-1.04,3.95,3,3],[-4.6,3.86,-4.04,6,3],[14,-1.49,4.07,5],[2.65,-3.68,4.42,5],[10.5,-3.82,4,3]],h8={attention:"attention",techniques:"techniques",cache:"kv-cache",architectures:"architectures"};function u8(n){let t=xi.map(()=>0),e=[...t];for(let[i,s]of Object.entries(n))for(let r of s)e[A2(i,r)]++;return Object.entries(n).flatMap(([i,s])=>s.map(r=>{let o=A2(i,r),a=i+"-"+(r.slug||r.id),[l,c,h,u,d=1]=l8[o],p=t[o]++,m=Math.ceil(e[o]/d),x=Math.floor(p/m),g=p%m,f=h<0?-1:1,_=Math.min(m,e[o]-m*x),y=Math.ceil(_/u),v=[l+7*x+f*(g%u-(u-1)/2)*.38,c+.36*(y-1-Math.floor(g/u)),h];return{id:a,stage:o,bank:x,point:v,index:p,total:e[o],banks:d,side:f,rack:{center:[l+7*x,c+.18*(y-1),h],cols:u,rows:y},raw:r,search:(xi[o]+" "+i+" "+Object.values(r).join(" ")).toLowerCase()}}))}var d8={attention:120,techniques:76,cache:48,architectures:12};async function f8(n,t){for(let e=0;e<2;e++){let i=new AbortController,s=setTimeout(()=>i.abort(),6e3);try{let r=await fetch("./data/"+t+".json",{signal:i.signal,cache:e?"reload":"default"});if(!r.ok)throw Error(t+" returned HTTP "+r.status);let o=await r.json();if(!Array.isArray(o)||o.length!==d8[n]||o.some(a=>!a?.name||!(a.slug||a.id))||new Set(o.map(a=>String(a.slug||a.id))).size!==o.length)throw Error("Incomplete "+t+" catalog");return o}catch(r){if(e)throw r}finally{clearTimeout(s)}await new Promise(r=>setTimeout(r,240))}}async function C2(n=()=>{}){let t=0,e=!1;n(0);let i=await Promise.all(Object.entries(h8).map(async([r,o])=>{let a=await f8(r,o);return t+=a.length,e||n(t),[r,a]})).catch(r=>{throw e=!0,r}),s=u8(Object.fromEntries(i));if(s.length!==256||new Set(s.map(r=>r.id)).size!==256)throw Error("Incomplete atlas");return s}var ra=n=>document.querySelector(n),Hn=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),E0=n=>String(n).normalize("NFKD").toLowerCase().replace(/\p{M}+/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim(),Tf=n=>n.raw.slug||n.raw.id,wf=n=>({architectures:"Architecture",attention:"Attention",techniques:"Technique",cache:"KV cache"})[n.id.split("-")[0]],R2={formula:"Formula",composition:"Component ratio",complexity:"Time and memory",stateNote:"KV state",shrinks:"What shrinks",claim:"Reported result",claimX:"Reported multiplier",phase:"Phase",training:"Training requirements",tradeoff:"Tradeoff",risk:"Risks",adopters:"Adopters",usedIn:"Used in",impl:"Implementations",kernelNote:"Kernel notes",role:"Role",exactness:"Exactness",maturity:"Maturity",pattern:"Attention pattern",status:"Status",aliases:"Also known as",tags:"Explore tags",verification:"Source verification",verified:"Verified in the catalog",prominence:"Prominence",inPost:"Included in the original post"},Dh=["#66e6db","#9daeff","#ffbd80","#f599be"];function p8(n){return'<div class="shares" aria-hidden="true">'+n.map((e,i)=>'<i style="flex:'+e.share+";background:"+Dh[i%Dh.length]+'"></i>').join("")+"</div>"+n.map((e,i)=>'<div class="portion" style="--c:'+Dh[i%Dh.length]+'"><span>'+Hn(e.label)+"</span><b>"+e.share+"</b></div>").join("")}function m8(n,t){return n==="composition"?p8(t):n==="formula"?'<code class="formula" role="math">'+Hn(t)+"</code>":n==="tags"||n==="aliases"?t.map(e=>'<button type="button" data-tag="'+Hn(e)+'">'+Hn(e)+"</button>").join(""):n==="claimX"?Hn(t)+"\xD7":typeof t=="boolean"?t?"Yes":"No":Hn(t)}function g8(n,t,e){if(!t)return 0;let{name:i,slug:s,terms:r,aliases:o,compact:a}=n;return s===t||i===t?500:o.includes(t)?450:a===t.replaceAll(" ","")?410:e.every(l=>r.includes(l))?(i.startsWith(t)?180:i.includes(t)?110:0)+(s.startsWith(t)?90:s.includes(t)?60:0)+(e.every(l=>i.includes(l))?35:0):-1}function x8(n,t){let e=n.raw,i=t.raw;return Tf(n)===Tf(t)?1e3:e.sourceUrl===i.sourceUrl?900:(e.tags||[]).filter(r=>i.tags?.includes(r)).length*16+(e.family===i.family?12:0)+(n.stage===t.stage?4:0)+(e.pattern&&e.pattern===i.pattern?5:0)}function Ef(n){return"#flight/"+n.stage+(n.banks>1?"/"+(n.bank+1):"")}function P2(n,t,{panel:e,close:i,highlight:s}){let r=xi.map((u,d)=>n.filter(p=>p.stage===d)),o=n.map(u=>{let d=u.raw,p=E0(d.name);return{entry:u,name:p,compact:p.replaceAll(" ",""),slug:E0(Tf(u)),aliases:(d.aliases||[]).map(E0),terms:E0(u.search+" "+JSON.stringify(d.composition||[]))}}),a=new Map(n.map(u=>[u.id,u]));function l(u){let d=xi[u.stage]+(wf(u)===xi[u.stage]?"":" / "+wf(u));return'<a class="result" style="--c:'+t[u.stage][2]+'" href="#node/'+u.id+'">'+Hn(u.raw.name)+"<small>"+Hn(d)+" \xB7 "+Hn(u.raw.family)+" \xB7 "+u.raw.year+"</small></a>"}function c(u=-1,d=""){i(),e("Search atlas",'<input type="search" id="query" placeholder="Name, formula, family\u2026" aria-label="Search entries" autocomplete="off" aria-controls="matches"><select id="district" aria-label="District"><option value="-1">All districts</option>'+xi.map((f,_)=>'<option value="'+_+'">'+f+" \xB7 "+r[_].length+"</option>").join("")+'</select><p id="total" aria-live="polite"></p><div id="matches"></div>');let p=ra("#query"),m=ra("#district"),x=ra("#matches");p.value=d,m.value=u;function g(){s(null);let f=E0(p.value),_=f.split(" "),y=o.filter(({entry:v})=>m.value==="-1"||v.stage===+m.value).map(v=>({e:v.entry,score:g8(v,f,_)})).filter(v=>v.score>=0).sort((v,M)=>M.score-v.score);x.innerHTML=y.map(({e:v})=>l(v)).join("")||'<p>No stations match these terms.</p><button id="resetFilter">Clear filters</button>',y.length||(ra("#resetFilter").onclick=()=>c()),ra("#total").textContent=y.length+" of "+n.length+" entries"}p.oninput=m.onchange=g,g(),p.focus(),d&&p.select(),p.onkeydown=f=>{f.key==="Enter"&&x.querySelector("a")?.click(),f.key==="ArrowDown"&&(f.preventDefault(),x.querySelector("a")?.focus())},x.onkeydown=f=>{if(!["ArrowDown","ArrowUp"].includes(f.key))return;f.preventDefault(),f.stopPropagation();let _=f.key==="ArrowDown"?f.target.nextElementSibling:f.target.previousElementSibling;_?_.focus():f.key==="ArrowUp"&&p.focus()},x.onfocusin=x.onpointerover=f=>{let _=f.target.closest("a");_&&s(a.get(_.hash.slice(6)))},x.onfocusout=x.onpointerleave=()=>s(null)}function h(u){let{raw:d,stage:p,bank:m,banks:x}=u,g=r[p],f=t[p][2],_=xi[p]+(x>1?" / Block "+(m+1):""),y=b=>"#node/"+g[(u.index+b+g.length)%g.length].id,v=wf(u),M=(v===xi[p]?"":v+" \xB7 ")+d.family+" \xB7 "+d.year,S='<div class="neighbors"><a href="'+y(-1)+'" aria-label="Previous station">\u2190</a><span>'+(u.index+1)+" / "+g.length+'</span><a href="'+y(1)+'" aria-label="Next station">\u2192</a><button id="nearby">Browse '+xi[p]+"</button></div>",E=Object.keys(R2).filter(b=>d[b]!=null&&String(d[b])!=="").map(b=>"<dt>"+R2[b]+'</dt><dd data-field="'+b+'">'+m8(b,d[b])+"</dd>").join(""),T=n.filter(b=>b!==u).map(b=>({other:b,score:x8(u,b)})).filter(b=>b.score>0).sort((b,w)=>w.score-b.score).slice(0,3);e(_,'<article class="entry" style="--tone:'+f+'">'+S+'<div class="stamp">'+Hn(M)+"</div><h2>"+Hn(d.name)+'</h2><p class="intro">'+Hn(d.mechanism||d.tagline)+'</p><div id="nodeActions"><a class="button" href="'+Ef(u)+'">Fly to '+(p?t[p][0]:"stack")+" \u2197</a></div><dl>"+E+'</dl><a class="source" target="_blank" rel="noopener" href="'+Hn(d.sourceUrl)+'">'+Hn(d.sourceLabel)+' \u2197</a><h3>Related stations</h3><div id="related">'+T.map(({other:b})=>l(b)).join("")+'</div><details id="source-record"><summary>Original record</summary><pre>'+Hn(JSON.stringify(d))+"</pre></details></article>"),ra("#nearby").onclick=()=>c(p);for(let b of document.querySelectorAll("[data-tag]"))b.onclick=()=>c(-1,b.dataset.tag)}return{open:h,search:c}}function I2(n,t,e){let{point:i,side:s,rack:r}=n,o=t<=760,a=o?10:t>=1210?190:18,l=o?t-10:t*.98-420,c=o?64:96,h=o?e*.42:e-(e<490?110:149),u=e/(2*Math.tan(21*Math.PI/180)),d=i[2]+s*.19,p=o||l-a<468||h-c<290,m=p?i:r.center,x=Math.min((l-a)/(.38*r.cols+.28),(h-c)/(.36*r.rows+.25)),g=p?Math.max(160,Math.min(278,e*.31)):Math.max(177,Math.min(290,x)),f=u/g,_=-.136+s*(i[0]-m[0])*.075,y=.102+(i[1]-m[1])*.06,[v,M,S,E]=[Math.sin(_),Math.cos(_),Math.sin(y),Math.cos(y)],T=(t-a-l)*.5/g,b=(c+h-e)*.5/g;return{target:[m[0]+s*(M*T-S*v*b),m[1]+E*b,d-s*(v*T+S*M*b)],offset:[s*v*E*f,S*f,s*M*E*f]}}function L2(n,t){let e=Math.max(...n);return e+Math.log(n.reduce((s,r)=>s+Math.exp(r-e),0))-Pn(n,t)}function y8(n,t,e=.1,i="SGD"){let s=n.final.output,r=i==="Smooth 0.1"?.1:0,o=n.vocab.map((x,g)=>r/n.vocab.length+(g===t?1-r:0)),a=$r(n.logits),l=a.map((x,g)=>x-o[g]),c=l.map(x=>s.map(g=>x*g)),h=Math.sqrt(c.reduce((x,g)=>x+Pn(g,g),0)),u=i==="Clip 1.0"&&h>1?1/h:1,d=n.unembedding.map((x,g)=>x.map((f,_)=>f-e*u*c[g][_])),p=d.map(x=>Pn(x,s)),m=$r(p);return{target:t,rate:e,method:i,labels:o,current:a,delta:l,gradient:c,magnitude:h,clip:u,weights:d,logits:p,next:m,before:L2(n.logits,o),after:L2(p,o)}}function D2(){let n=new Map,t=new WeakMap,e={target:5,method:"SGD",rate:.1};function i(r){t.has(r)||t.set(r,r.unembedding);let{weights:o,steps:a}=n.get(r.cfg.checkpoint)??{weights:null,steps:0};return r.unembedding=o??t.get(r),r.logits=r.unembedding.map(l=>Pn(l,r.final.output)),Object.assign(r,g0(r,r.cfg.temperature)),r.lesson={...y8(r,e.target,e.rate,e.method),steps:a},r}function s(r,o){return o==="step"?n.set(r.cfg.checkpoint,{weights:r.lesson.weights,steps:r.lesson.steps+1}):o==="reset"?n.delete(r.cfg.checkpoint):e={...e,...o},i(r)}return{attach:i,change:s}}function kh(n,t,e,i=!1){let{lesson:s}=t;n.replaceChildren();let r=(a,l,c,h,u=d=>d)=>{let d=document.createElement("select");d.setAttribute("aria-label",a),d.id=(i?"learn-":"train-")+l,c.forEach((p,m)=>d.add(new Option(u(p),m))),d.selectedIndex=h,d.onchange=()=>e({[l]:l==="target"?d.selectedIndex:c[d.selectedIndex]}),n.append(d)};if(r("Target word","target",t.vocab,s.target,a=>"\u2192 "+a),i){let a=["SGD","Smooth 0.1","Clip 1.0"];r("Update rule","method",a,a.indexOf(s.method));let l=[.01,.05,.1,.2];r("Learning rate","rate",l,l.indexOf(s.rate),c=>"\u03B7 "+c)}let o=(a,l)=>{let c=document.createElement("button");c.type="button",c.id=(i?"learn-":"train-")+a,c.textContent=l,a==="step"&&(c.className="teach"),a==="reset"&&(c.disabled=s.steps===0),c.onclick=()=>e(a),n.append(c)};o("step","Train \xD71"),o("reset","Reset")}function k2(n,t){let{target:e,labels:i,current:s,next:r,gradient:o,delta:a,method:l,steps:c,before:h,after:u,clip:d,magnitude:p,rate:m,weights:x}=n.lesson,g=_=>_.toFixed(5),f=_=>(100*_).toFixed(3)+"%";return"<dt>Step "+c+" \xB7 target \u201C"+n.vocab[e]+'\u201D</dt><dd id="loss">Loss '+g(h)+" \u2192 "+g(u)+"<br>Probability "+f(s[e])+" \u2192 "+f(r[e])+'</dd><dd id="trainingControls"></dd><dd>This previews one update to the output matrix at temperature 1. Train \xD71 applies it to future predictions in this tab. Reset restores this checkpoint. Reload clears your updates to both checkpoints.</dd><dt>Target logit gradient</dt><dd>p \u2212 y = '+g(s[e])+" \u2212 "+g(i[e])+" = "+g(a[e])+"</dd><dt>Cross-entropy \xB7 \u2212\u03A3 y log p</dt><dd>"+(l==="Smooth 0.1"?"Mix the target with 10% uniform probability. ":"")+"\u2016\u2207W\u2016 = "+g(p)+(l==="Clip 1.0"?" \xB7 clip factor "+g(d):"")+"<br>W\u2032 = W \u2212 "+m+" \xD7 "+g(d)+" \xD7 \u2207W</dd>"+t("Label distribution",i,e)+t("Current softmax",s,e)+t("\u2202L / \u2202logits",a,e)+t("Hidden state",n.final.output)+t("\u2202L / \u2202W \xB7 target row",o[e])+t("Current weights",n.unembedding[e])+t("Weights after step",x[e])+t("Next softmax",r,e)}var Fh=n=>new $s(n.map(t=>new F(...t)),!1,"catmullrom",.5),F2=Fh([[-22,10,19],[-22,7,13],[-21,6,8],[-19,4.9,5],[-17.3,3.2,3.1],[-15.3,1.7,1.3],[-13.2,1.06,.3],[-11.42,.6,.17],[-10,.41,.16],[-8.3,.397,.14],[-6.6,.395,.08],[-4.85,.396,.06],[-3.1,.399,.1],[-1.5,.4,.18],[-.82,.39,.67],[-.84,.39,2.2],[-.88,.52,4.46],[-.68,1.42,6.8],[.26,3.08,8.36],[1.42,5,9.03],[3.14,7,8.82],[5.05,8,8.1],[7.32,8,7.9],[9.87,7.6,8.33],[12.6,7.2,9.59],[15.2,6.6,10],[17.5,6.27,9.83],[19,6,9]]),U2=Fh([[-13,0,0],[-13,.05,0],[-13,.15,0],[-13,.3,0],[-12.8,.42,0],[-12,.44,0],[-10.4,.4,.1],[-8,.42,.14],[-6.1,.4,.14],[-4.4,.4,.18],[-3,.41,.18],[-1.7,.41,.21],[.13,.4,.15],[1.6,.4,.12],[2.3,.41,.15],[2.55,.43,.35],[2.36,.6,1],[2.15,.88,1.4],[2.17,1,1.6],[2.6,1.3,1.6],[3.9,1.38,1.38],[6,1.5,.73],[7.7,1.47,.36],[9.65,1.3,.15],[12,1.3,0],[13.6,1.32,0],[13.77,1.24,0],[13.8,1.18,0]]),v8=Fh([[-29,23,8],[-26,19,3],[-23,14,-1.5],[-20,10,-4.6],[-18,8.7,-6.12],[-16.27,9.12,-6.41],[-14.4,9.65,-6.35],[-12.77,10.1,-6.11],[-11.36,10.67,-6.27],[-9.9,10.96,-6.82],[-8.46,10.86,-7.65],[-6.98,10.28,-8.34],[-5.76,9.62,-8.98],[-4.45,9.37,-9.66],[-2.87,9.14,-10.17],[-1.11,9.22,-10.01],[.67,9.54,-9.42],[2.56,10.27,-8.65],[4.52,11.25,-7.11],[6.78,12.03,-5.91],[9.28,12.18,-4.63],[11.71,11.52,-3.72],[13.46,11.28,-2.02],[14.1,11.67,.8],[12.2,14.3,5.6],[7.34,17,11.65],[.04,18.4,17.26],[-8.43,17.96,21.35],[-15.61,16.12,23.2],[-20.15,13.19,22.14],...F2.points.map(n=>n.toArray())]),_8=Fh([[-9.6,2.7,-10],[-11.05,2.9,-10.5],[-12.2,3.12,-11],[-13.2,3.71,-11],[-12.7,4.07,-11],[-11.07,4.52,-11],[-9.17,4.91,-11],[-7.98,5.22,-11],[-6.8,5.25,-11],[-5.27,5.24,-11],[-3.66,5.25,-11],[-2.33,5.25,-11],[-1.23,5.26,-11],[-.26,5.26,-11],[1.05,5.26,-11],[2.8,5.28,-11],[4.27,5.29,-11],[5.29,5.31,-11],[6.21,5.36,-11],[7.66,5.82,-11],[9.36,6.87,-11],[10.76,7.29,-11],[11.23,7.37,-11],[10.51,6.73,-10.7],[7.7,5.16,-9.34],[4.35,3.97,-7.1],[.15,3.22,-5.4],[-4.56,2.42,-3.7],[-8.97,1.13,-1.77],[-12.12,.33,-.53],...U2.points.map(n=>n.toArray())]),b8=n=>n*n*(3-2*n);function N2(n,t,e,i,s,r,o){let a=Math.min(1,Math.max(0,t/(e+i))),l=b8(Math.min(1,t*6/e)),c=(i?_8:U2).getPoint(a),h=(i?v8:F2).getPoint(a);if(i){let u=30*t/i,d=_e.smoothstep(u,0,3.65)*(1-_e.smoothstep(u,22,26)),p=Math.hypot(.83,.5*(.641+(s-1)*Math.min(.86,5/s))),m=_e.clamp(1-2*(o<465?119:177)/o,.3,.7),x=Math.tan(21*Math.PI/180),g=Math.max((p+.61)/(x*r)+1.17,(p+.18)/(x*m)+.64),f=h.distanceTo(c),_=g-f,y=.5*(_+Math.hypot(_,.84));h.sub(c).setLength(f+y*d).add(c)}if(l<1){let u=new Fi().setFromVector3(n.eye.clone().sub(n.center)),d=new Fi().setFromVector3(h.clone().sub(c)),p=-Math.PI/4,m=2*Math.PI;u.theta+=m*Math.round((p-u.theta)/m),c.lerp(n.center,1-l),h.setFromSphericalCoords(_e.lerp(u.radius,d.radius,l),_e.lerp(u.phi,d.phi,l),_e.lerp(u.theta,d.theta,l)).add(c)}return{to:c,eye:h}}function O2(n){let t,{camera:e,controls:i}=n;function s(){n.interrupt(),i.enableDamping=!1,i.update(),i.enableDamping=!0,t={eye:e.position.clone(),center:i.target.clone()}}function r(a,l,c,h){if(!t)return;let{to:u,eye:d}=N2(t,a,l,c,h,e.aspect,innerHeight);i.target.copy(u),e.position.copy(d)}function o(){t=null}return{begin:s,update:r,end:o,active:()=>!!t}}var{atan2:Nh,PI:z2,abs:M8,max:Uh,min:Af,sin:A0,cos:Cf,hypot:S8}=Math,B2=({x:n,y:t,z:e})=>Nh(t,S8(n,e));function w8(n){if(n<=0)return 0;if(n>=1)return 1;let t=n>.5?1-n:n,e=t<1/3?.75*(t-A0(3*z2*t)/(3*z2)):1.5*t-.25;return n>.5?1-e:e}function V2(n,t,e,i,s){let r=t.clone(),o=e.clone(),a=n.clone(),l=a.clone().sub(r),c=i.clone(),h=Nh(l.x,l.z),u=Nh(i.x,i.z)-h,d=Nh(A0(u),Cf(u)),p=B2(l),m=B2(c),x=l.length(),g=c.length(),f=r.distanceTo(o),_=A0(.5*M8(d)),y=Uh(0,Af(1.34-Uh(p,m),.21,f*.007+.128*_)),v=Uh(0,Af(s-Uh(x,g),5,f*.125+Af(x,g)*.115*_)),M=new F;return(S,E,T)=>{if(S<=0){T.copy(r),E.copy(a);return}if(S>=1){T.copy(o),E.copy(o).add(c);return}let b=w8(S),w=4*b*(1-b),A=h+d*b,C=p+(m-p)*b+y*w,R=x+(g-x)*b+v*w,P=Cf(C)*R;M.set(A0(A)*P,A0(C)*R,Cf(A)*P),T.lerpVectors(r,o,b),E.copy(T).add(M)}}function H2(n){return new he({uniforms:{brightness:{value:.019},density:{value:n.density},atmosphere:{value:n.color}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`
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
  }`})}function G2(n,t){n(-10.144,rr.y,0,.002,1.938,6.65,new rt(-1,0,0),t)}var T8=new rt("#76ffd8"),Rf=new rt("#ae7aff"),W2=new rt("#ffac44"),E8=new rt("#ffd171");function X2(n){let t=n.final.output,e=Math.max(1e-10,...t.map(Math.abs)),i=gf(n);return{state:t.map((s,r)=>({d:r,y:is(r),value:s,energy:Math.abs(s)/e})),tiles:Eh(n),ports:n.ranking.map(({logit:s,p:r},o)=>({xz:ss(o,n.ranking,n.heightScale),port:Bi(o,n.ranking.length),top:or+i*s,logit:s,weight:Math.abs(s)*i/.322,p:r,fraction:r/n.ranking[0].p}))}}var os=new F;function q2({step:n,phase:t},e,i,s=0){if(n.source||n.section!=="Output")return 0;let r=s>0,o=ri-(r?.148*s:0),a=0;function l(y,v,M,S,E,T,b,w,A,C,R,P,I){if(!C)return;let L=Math.sqrt(C),U=P*L*(1-.79*S)**2;i[a++]=y,i[a++]=v,i[a++]=M,i[a++]=-8,i[a++]=I*(1-.39*S)*(.57+.43*L),i[a++]=E,i[a++]=A,i[a++]=R.r*U,i[a++]=R.g*U,i[a++]=R.b*U,i[a++]=T,i[a++]=b,i[a++]=w}let{state:c,tiles:h,ports:u}=e,d=n.label==="Final norm",p=n.label==="Logits",m=p&&t<.66,x=m?t/.66:p?(t-.66)/.34:t,g=Math.max(0,Math.min(1,12*x,12*(1-x))),f=r?na:0,_=r?s:1;for(let y=0;y<tn;y++){let v=y/(tn-1),M=x-v*(m?.076:.146);if(M<0)break;if(d)for(let{d:S,y:E,value:T,energy:b}of c)l(o,f+E*_,(3.17+.282*b)*(1-2*M)*_,v,M,-1,S,4,T,b,T<0?Rf:T8,1.28*g,.589);else if(m)for(let{rank:S,d:E,y:T,z:b,fraction:w,value:A}of h){let C=r?or:-2.47,R=.73*g*(1-.91*M*M);l(o,f+(T+(C-T)*M)*_,b*_,v,M,S,E,5,A,w,A<0?Rf:W2,R,.344)}else if(p||n.label==="Sampling")for(let S=0;S<u.length;S++){let{xz:E,port:T,top:b,logit:w,weight:A,p:C,fraction:R}=u[S];p?(r?os.set(o,f+_*(or+(b-or)*M),T*_):Ih(E,T,M,os),l(os.x,os.y,os.z,v,M,S,-1,6,w,A,w<0?Rf:W2,1.61*g,.643)):(r?os.set(o,f-2.52*_,(T+.136*(2*M-1))*_):os.set(E.x+.375,Ph+E.height*M,E.z),l(os.x,os.y,os.z,v,M,S,-1,7,C,R,E8,1.57*g,.777))}}if(a>i.length)throw new Error("Output pulse capacity exceeded");return a/_n}function Y2(n){return/SwiftShader|llvmpipe|softpipe/i.test(n)?"software":/^(Apple GPU|Generic GPU|WebKit WebGL|WebGL)$/i.test(n)?"generic":"hardware"}function K2(n){let t=n.getParameter(n.RENDERER);if(t&&t!=="WebKit WebGL")return Y2(t);let e=n.getExtension("WEBGL_debug_renderer_info");return e?Y2(n.getParameter(e.UNMASKED_RENDERER_WEBGL)):"hardware"}function Z2(){let n=null,t=0,e=0,i=0,s=0,r=1/0,o=()=>{t=e=i=s=0,r=1/0};return(a,l)=>{let c=n===null?0:a-n;if(n=l?a:null,!l||c<3||c>500)return o(),!1;if(s=Math.max(s,c),r=Math.min(r,c),i+=c,t++,c>23&&e++,t<12)return!1;let h=i/t>20.5&&e>=4&&(s>39||s-r>6);return o(),h}}var eo=(...n)=>new F(...n);function ai(n,t,e=0,i=0){return(s,r=eo())=>(r.copy(n).lerp(t,s),r.y+=e*4*s*(1-s),i&&(r.z+=i*Math.sin(s*Math.PI)),r)}var j2=n=>n/(1+Math.exp(-n));function Kn(n,t,e,i,s,r=0,o){return{b:n.b,d:n.d,value:t,tint:new rt(n.tint),point:e,start:i,end:s,kind:r,active:n.active,key:n.key,caption:o??n.caption,energy:Math.sqrt(Math.tanh(Math.abs(t)))}}function J2(n,t,e){let i=n.routing.length>1,s=[];if(i){let r=n.expert,o=n.routing[r];for(let a of[0,1]){let l=ai(eo(ar(t,r),3.59,3.322),eo(ar(t,a),.984,3.322),0,.19);s.push(Kn({b:a,d:r,tint:"#ffc15f",active:!0,key:-1},o,l,0,.167,3,"Expert "+(r+1)+" \xB7 "+(100*o).toFixed(2)+"%"))}}for(let r of e){let{x:o,base:a,tip:l,z:c,w:h,b:u}=r,d=(x,g=eo())=>{let f=(u<2?x:1-x)*1.1;return g.set(o-.96*h*Math.min(1,Math.max(0,11-10*f)),a+(l-a)*Math.min(f,1),c)},[p,m]=u<2?[i?.167:0,.332]:u===2?[.519,.7]:[.822,1];s.push(Kn(r,r.value,d,p,m))}for(let r of[1,-1]){let o=e.filter(x=>x.active&&x.side===r),a=r>0?3.285:-2.787,l=o.map(x=>eo(x.x,a,x.z));o.forEach((x,g)=>{let f=eo(x.x,x.tip,x.z);s.push(Kn(x,x.value,g<2?ai(f,l[g]):ai(l[g],f),g<2?.332:g===2?.493:.786,g<2?.389:g===2?.519:.822,1))});let[c,h,u,d]=o,p=u.value*n.downWeights[d.d][u.d]*n.routing[n.expert],m="N"+(u.d+1)+" \u2192 C"+(d.d+1)+" \xB7 ";s.push(Kn(c,j2(c.value),ai(l[0],l[2],r>0?.423:-.104),.389,.493,2,"SiLU \xB7 "+j2(c.value).toFixed(4))),s.push(Kn(h,h.value,ai(l[1],l[2],r>0?.161:-.045),.389,.493,2)),s.push(Kn(u,p,ai(l[2],l[3],r>0?.35:-.11),.57,.786,2,m+p.toFixed(4)))}return s}var Oh=eo();function $2(n,t,e,i){let{step:s,phase:r}=n;if(s.source&&!i||s.section!=="Feed-forward"||s.skip>=s.tokens.length)return 0;let o=0,a=s.source?i:t;for(let{start:l,end:c,b:h,d:u,kind:d,value:p,point:m,tint:x,energy:g,active:f}of a[s.layer]){let _=(r-l)/(c-l);if(_<0||_>=1||g===0)continue;let y=d!==0||f,v=y?.196:.145;for(let M=0;M<tn;M++){let S=M/(tn-1),E=_-S*v;if(E<0)break;m(E,Oh);let T=Math.min(1,_*10,(1-_)*10),b=(y?1.37:.638)*g*T*(1-.81*S)**2;e[o++]=Oh.x,e[o++]=Oh.y,e[o++]=Oh.z,e[o++]=-8,e[o++]=(y?.78:.425)*(1-.345*S)*(.63+.37*g),e[o++]=E,e[o++]=p,e[o++]=x.r*b,e[o++]=x.g*b,e[o++]=x.b*b,e[o++]=h,e[o++]=u,e[o++]=d}}if(o>e.length)throw new Error("Feed-forward pulse capacity exceeded");return o/_n}function t3(){return new he({vertexShader:`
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
 }`})}var Q2=Array.from({length:Vi},(n,t)=>{let e=(t-.5)*Math.PI*2/Vi;return[Math.cos(e),Math.sin(e)]});function zh(n,t,e){let i=[],s=[],r=[],o=[],a=[],l=[],c=[];for(let{x:u,y:d,z:p,h:m,w:x,depth:g,side:f,strength:_,tint:y,value:v,active:M}of n){let S=new rt(y),E=[],T=i.length/3,b=d-.5*m,w=d+.5*m,A=(R,P,I,L,U,k)=>{i.push(u+x*R,d+m*I*.5,p+P*g),a.push(S.r,S.g,S.b),o.push(_,v<0?1:0,+M,k),r.push(...L),s.push(...U)},C=l.length;for(let R=0;R<=Vi;R++){let[P,I]=Q2[R%Vi],L=new F(P/x,0,I/g).normalize().toArray();for(let k of[-1,1])A(P,I,k,L,[R,k===f?m:0],m);if(R===Vi)break;let U=T+2*R;if(l.push(U,U+1,U+2,U+2,U+1,U+3),e){let k=Ah[R][0]/x,B=Ah[R][1]/g;E.push([k,B,xf-.063*Math.hypot(k,B)])}}for(let R of[-1,1]){let P=i.length/3;for(let[I,L]of Q2)A(I,L,R,[0,R,0],[I,L],-1);for(let I=1;I<Vi-1;I++)R>0?l.push(P,P+I+1,P+I):l.push(P,P+I,P+I+1)}e&&c.push({x:u,z:p,bottom:b,top:w,end:E,start:C,bounds:new Me(new F(u-x,b,p-g),new F(u+x,w,p+g))})}let h=new ge;for(let[u,d,p]of[["position",i,3],["normal",r,3],["charge",o,4],["pigment",a,3],["uv",s,2]])h.setAttribute(u,new ee(d,p));if(h.setIndex(l),e){let u=h.index.setUsage(es),d=u.array;e.push((p,m)=>{let x=0;for(let{start:g,end:f,x:_,z:y,top:v,bottom:M,bounds:S}of c){if(!p.intersectsBox(S))continue;let E=g;for(let[b,w,A]of f){if((m.x-_)*b+(m.z-y)*w>=A)for(let C=0;C<6;C++)d[x++]=l[E+C];E+=6}let T=(Vi-2)*3;if(m.y<M+.064)for(let b=0;b<T;b++)d[x++]=l[E+b];if(m.y>v-.064)for(let b=0;b<T;b++)d[x++]=l[E+T+b]}h.setDrawRange(0,x),x&&(u.clearUpdateRanges(),u.addUpdateRange(0,x),u.needsUpdate=!0)})}return new xe(h,t)}function e3(n,t,e,{all:i=[],pipes:s,box:r,led:o,plaque:a,zone:l,glow:c,path:h,seed:u}){for(let[d,{rows:p}]of n.layers.entries()){let m=p.length-1,x=p[m],g=jm(x,d,m);i.push(...g);let f="#14243e",_="#2e4063";Hi.forEach(([,y,v],M)=>{let S=ar(d,M);for(let T of[-1,1])r(S,T>0?.764:-.488,0,.563,T>0?.342:.136,6.45,_),o(S,T>0?.637:-.456,0,.584,.032,6.51,v);let E=M===2?"SiLU\xD7U":y.toUpperCase();r(S,.832,3.28,.634,.303,.145,f),a(E,v,S,.832,3.354,.619,.202),c(S,1.36,1.69,2.77,v),c(S,-1.26,-1.63,2.31,v),l("Feed-forward",d,S,.832,3.3,.634,.3,.16,0,m,y)});for(let y of g){let{x:v,y:M,z:S,h:E,side:T,depth:b,w,base:A,strength:C,tint:R,key:P,caption:I,active:L}=y;l("Feed-forward",d,v,M,S,2*w,E,2*b,0,m,I,-1,P,U=>ia(y,U)),(L||C>.34)&&u(v-w,A,S,-9,E*T,.29+.17*C,R)}s[d]=J2(x,d,g);for(let{kind:y,point:v,tint:M,key:S,caption:E,b:T}of s[d]){if(!y)continue;let b={section:"Feed-forward",l:d,head:0,token:m,key:S,caption:E},w=[0,1,16,18][y];if(h(v,w,[0,.032,.027,.024][y],M,null,b),y===1){let A=v(T<2?1:0);o(A.x,A.y,A.z,.145,.113,.144,M)}}x.routing.length>1&&x.routing.forEach((y,v)=>{let M=ar(d,v),S=3.39,E=v===x.expert,T=E?"#ffc15f":"#667196",b=.21+1.55*y,w=3.62+b*.5;r(M,w,S,.57,b,.47,_),o(M,w,S+.245,.43,b,.016,T),o(M,w+b*.5,S,.5,.068,.43,T),a("E"+(v+1),T,M,3.492,3.63,.51,.23),r(M,3.49,S,.57,.245,.469,f),l("Feed-forward",d,M,w,S,.587,b+.078,.49,0,m,"Expert "+(v+1)+(E?" \xB7 routed":"")+" \xB7 "+(y*100).toFixed(2)+"%")}),l("Feed-forward",d,ar(d,1.5),0,0,2.672,1.1,6.51,0,m,x.routing.length===1?"SwiGLU":"Expert "+(x.expert+1))}return zh(i,t,e)}function n3(n,t){let e=[],i=[],s=[],r=[],o=new de,a=new F,l=new rt,c=n.geometry.attributes,h=[];for(let x=0;x<c.position.count;x+=3)h.push(new F().fromBufferAttribute(c.normal,x));let u=h[0].dot(a.fromBufferAttribute(c.position,0));for(let x=0;x<t;x++){n.getMatrixAt(x,o),n.getColorAt(x,l);let g=new Me;for(let f=0;f<c.position.count;f++)a.fromBufferAttribute(c.position,f).applyMatrix4(o),e.push(a.x,a.y,a.z),g.expandByPoint(a),s.push(...h[Math.floor(f/3)].toArray()),i.push(l.r,l.g,l.b);r.push({bounds:g,center:new F().setFromMatrixPosition(o)})}function d(x,g,f){let _=x.length/3;x.push(...e),g.push(...i);let y=new Float32Array(x.length);y.set(s,3*_);for(let v=0;v<e.length/3;v++)f.push(_+v);return{normalData:y,clip:(v,M,S,E)=>m(v,M,S,E,_)}}let p=new F;function m(x,g,f,_,y){for(let{center:v,bounds:M}of r){if(x.intersectsBox(M)){p.subVectors(g,v);for(let S=0;S<h.length;S++){if(p.dot(h[S])<u-.085)continue;let E=y+3*S;f[_++]=E,f[_++]=E+1,f[_++]=E+2}}y+=c.position.count}return _}return{append:d}}var Pf="#101d36",If="#3a5478";function i3(n,{box:t,led:e,path:i,seed:s,zone:r}){let o=["#1da8ed","#3fe7ff","#a8ffef","#20ecc4"],a=M2(n).map(h=>({...h,section:"Residual",key:h.channel,head:0,caption:h.name+" add \xB7 C"+(h.channel+1)+" \xB7 \u0394 "+h.update.toFixed(4)})),c={segments:Array.from({length:169},(h,u)=>{let d=-12+24*u/168,p=a.find(m=>m.at>=d)??a.at(-1);return{...p,caption:"Skip to "+p.name+" \xB7 C"+(p.channel+1)}})};for(let h of[-1,1]){for(let[u,d]of o.entries()){i(m=>new F(...Sf(m,u,h)),168,u===2?.051:.034,new rt(d).multiplyScalar(u===2?.85:.73),null,c);for(let m=0;m<6;m++){let x=(m+.05*u+.3*h)/6;for(let g=0;g<=7;g++)s(x,u,h,4,g/7,.126,d)}}for(let{l:u,token:d,kind:p,at:m,channel:x,caption:g,rms:f,color:_}of a){let v=Sf((m+12)/24,1.5,h)[2],M=v+h*.2,S=n.encoder&&p!=="mlp"?.344:.448,E=h*3.32,T=p==="cross"?1:-1,b=.237+T*.554;t(m-.56,b,h*2.98,.25,.174,.865,Pf),t(m-.56,b,E,.287,.226,.217,If),e(m-.56,b,E+h*.115,.162,.059,.024,_),i(w=>{let A=w*w*(3-2*w);return new F(m-.56*(1-A),b-T*.18*w*w*w,E+(v-E)*(2*w-w*w))},12,.064,_,null,{section:"Residual",l:u,token:d,caption:g,head:0,key:x}),s(m,h,v,-6,T,.86,_),t(m,.237,v,S,.798,.358,Pf);for(let w of[-1,1])t(m,.237+w*.351,v,S+.052,.118,.457,If),e(m,.237+w*.351,M+h*.033,S*.81,.036,.018,_);t(m,.237,M,S-.01,.47,.052,If),t(m,.237,M+h*.036,S-.05,.398,.035,Pf);for(let[w,A]of[[.235,.05],[.05,.264]])e(m,.237,M+h*.062,w,A,.011,_);s(m,.237,M+h*.076,-5,f,0,_),r("Residual",u,m,.237,M,S+.04,.8,.39,0,d,g,-1,x)}}}function s3(){return new he({vertexShader:`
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
 }`})}function r3(n,t,e,i,s,r){let o=Math.min(1.65,e)*(i==="Performance"?.8:1),a=Math.max(1,n*t),l=i==="Cinematic"?8294400:i==="Performance"?11e5:s?161e4:27e5,c=Math.floor(r/1.55)/Math.max(1,n,t);return Math.min(o,Math.sqrt(l/a),c)}function o3(){let n=0,t=0,e=0,i=0,s=1,r=1;function o(){n=t=e=0}function a(c){return o(),i=0,r=s=c,r}function l(c,h,u){return!h||c<3||c>500?(i>=105&&(r=Math.min(s,r+(u?.045:.095)),i=0),o(),r):(n++,e=u&&c>=48?e+1:0,c>22?(t+=c>40?2:1,i=Math.max(0,i-20)):i++,(n>=21||e>=6)&&(t>=4&&(r=Math.max(u?.435:.57,r*(t>=9?.82:.9)),i=0),o()),r)}return{observe:l,reset:a}}function a3(n){let t=n.index.setUsage(es),e=t.array,i=e.slice(),s=n.getAttribute("position"),r=new F,o=new F,a=new F,l=[];for(let c=0;c<i.length;){let h=c+3;for(;h<i.length&&i[h]===i[c];)h+=3;let u=new Me;for(let m=c;m<h;m++)u.expandByPoint(a.fromBufferAttribute(s,i[m]));r.fromBufferAttribute(s,i[c]),o.fromBufferAttribute(s,i[c+1]).sub(r),a.fromBufferAttribute(s,i[c+2]).sub(r);let d=o.clone().cross(a).normalize(),p=d.dot(r)-.16;l.push({bounds:u,center:u.getCenter(new F),normal:d,offset:p,i:c,j:h}),c=h}return(c,h)=>{let u=0;for(let d of l)if(!(d.normal.dot(h)<d.offset-87e-5*h.distanceToSquared(d.center)||!c.intersectsBox(d.bounds)))for(let p=d.i;p<d.j;p++)e[u++]=i[p];n.setDrawRange(0,u),u&&(t.clearUpdateRanges(),t.addUpdateRange(0,u),t.needsUpdate=!0)}}function c3(){let n=new he({vertexShader:`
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
  }`}),t,e,i,s,r;function o(){t=[],e=[],i=[],s=[],r=[]}function a(h,u,d=0,p=0,m=1){let x=new rt(u).toArray(),g=[[-.191,-.134],[-.191,.134],[-.132,.193],[.132,.193],[.191,.134],[.191,-.134],[.132,-.193],[-.132,-.193]];function f(_,y){let v=2.92+_,M=3.45+_,S=.627+_*(2-Math.SQRT2);return[[v,M-S],[v-S,M],[-v+S,M],[-v,M-S],[-v,-M+S],[-v+S,-M],[v-S,-M],[v,-M+S]][y%8]}for(let _=0;_<8;_++){let[y,v]=f(0,_),[M,S]=f(0,_+1),E=Math.hypot(M-y,S-v),T=(S-v)/E,b=-(M-y)/E;for(let w=0;w<g.length;w++){let A=g[w],C=g[(w+1)%g.length],R=C[0]-A[0],P=C[1]-A[1],I=Math.hypot(R,P),L=w%2?3:w===2?1:w===6?2:0,U=t.length/3;for(let[k,[B,V]]of[[0,A],[1,A],[1,C],[0,C]]){let[q,st]=f(V,_+k);t.push(h+B*m,d+q*m,p+st*m),e.push(-P/I,T*R/I,b*R/I),i.push(...x),s.push(E*m*k,(L===0?V:B)*m,E*m,L)}r.push(U,U+1,U+2,U,U+2,U+3)}}}function l(h,u,d){let p=new F().subVectors(h[1],h[0]).cross(new F().subVectors(h[2],h[0])).normalize(),m=t.length/3;for(let x=0;x<h.length;x++){let g=h[x];t.push(g.x,g.y,g.z),e.push(p.x,p.y,p.z),i.push(d.r,d.g,d.b),s.push(...u[x]),x>=2&&r.push(m,m+x-1,m+x)}}function c(h){let u=new ge;u.setIndex(r);for(let[d,p]of[["position",t],["normal",e],["paint",i],["engraving",s]])u.setAttribute(d,new ee(p,d==="engraving"?4:3));return h&&h.push(a3(u)),new xe(u,n)}return{begin:o,add:a,finish:c,facet:l}}function l3(n,t,e){for(let{rack:i,stage:s,color:r}of n){let{center:[o,a,l],rows:c,cols:h}=i,u=.38*h,d=.36*c,p=Math.sign(l),m=a-d/2,x=a+d/2,g="#102036",f="#293f61",_=new rt(r).multiplyScalar(.45);for(let v=0;v<=c;v++)t(o,m+v*.36,l,u,.032,.284,g);for(let v of[-1,1]){let M=o+v*(u*.5+.027);t(M,a,l,.058,d+.11,.225,f),e(M,a,l-p*.123,.018,d,.025,_),e(M,a,l+p*.123,.018,d,.025,_)}if(t(o,m-.075,l,u+.16,.115,.29,f),t(o,x+.05,l,u+.12,.062,.26,g),e(o,x+.085,l,u*.67,.016,.083,_),s===4||s===7||s===2)for(let v of[-1,1]){let M=o+v*u*.34;t(M,(m-3.1)*.5,l,.118,m+3.1,.14,g),e(M,(m-3.1)*.5,l+.079,.034,m+3.1,.018,_),t(M,-3.07,l+.22,.205,.263,.69,f)}else if(s===3||s===6){let v=s===3?2.23:-1.74;t(o,(m+v)/2,l,.21,m-v,.22,g),t(o,v,l-.234,.24,.261,.646,f)}else if(s===1)for(let v of[-1,1])t(o+.29*v,m-.137,l,.08,.164,.09,f);else m>-2.92?(t(o,(m-3.02)/2,l,.24,m+3.02,.17,f),t(o,-3.05,l-.26,.46,.19,.67,g)):t(o,x+.09,l-.28,u*.8,.18,.87,f)}}function h3(){return new he({vertexColors:!0,vertexShader:`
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
    }`})}function u3(){return new he({vertexShader:`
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
  }`})}function d3(){return new he({transparent:!0,depthWrite:!1,blending:ni,vertexShader:`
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
  `})}function f3(n){let t=new he({uniforms:{twin:{value:0},horizon:{value:n.background}},vertexShader:"varying vec3 pos; void main(){vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`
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
 }`}),e=new xe(new mi(154,154),t);e.rotation.x=-Math.PI*.5,e.position.y=-4.43,e.renderOrder=4,n.add(e);function i(s){t.uniforms.twin.value=+!!s.encoder}return i.plane=e,i}var p3=(...n)=>new F(...n),m3=6,Bh=168,g3={"scaled-dot-product-mha":"Scaled dot|product",mla:"MLA",yoco:"YOCO",csa:"CSA",dsa:"DSA",hca:"HCA",nca:"NCA","infini-attention":"Infini|Attention","hyper-connections":"Hyper|Connections","looped-recurrent-depth":"Recurrent|Depth","mixture-of-depths":"Mixture of|Depths","early-exit":"Early exit","pre-post-ln":"Pre-LN|Post-LN","yarn-ntk":"NTK / YaRN","shaw-relative":"Shaw|Relative","radix-attention":"Radix|Attention","striped-attention":"Striped|ZigZag","nemotron-hybrid":"Nemotron|Hybrid","qwen3-next-stack":"Qwen3-Next|Qwen3.5","stochastic-depth":"Stochastic|depth","peri-ln":"Peri-LN",ul2:"UL2",griffin:"Griffin|Hawk","mamba2-ssd":"Mamba-2|SSD",hgrn2:"HGRN|HGRN2","sparsemax-entmax":"Sparsemax|\u03B1-Entmax","contention-aware-on-device-llm-inference-with-quality-predicted-kv-cache-compres":"On-device|contention","sliding-window":"Sliding|window","multiplicative-attention":"Luong","additive-attention":"Bahdanau","cross-attention":"Cross|attention","learned-absolute-position":"Learned|positions","decoder-only":"Decoder|only","encoder-decoder":"Encoder|Decoder","encoder-only":"Encoder|only","sinusoidal-position":"Sinusoidal","cross-attention-adapter":"Cross-attn|adapter",residual:"Residual","grad-clipping":"Gradient|clipping",sinusoidal:"Sinusoidal",layernorm:"LayerNorm",rmsnorm:"RMSNorm",rope:"RoPE","switch-moe":"Switch|MoE"};function A8(n){let t=n.slug||n.id;if(n.family==="positional"&&["alibi","rope","fire","nope","longrope","sinusoidal","sinusoidal-position"].includes(t))return[{alibi:"ALiBi",rope:"RoPE",fire:"FIRE",nope:"NoPE",longrope:"LongRoPE"}[t]||"Sinusoidal",n.slug?"Technique":"Attention"];if(g3[t])return g3[t].split("|");let e=n.name.split(/ (?=—|–|\()/)[0].trim();if(e.length<=13)return[e];if(!e.includes(" ")&&e.length<=23){let a=e.search(/[a-z0-9][A-Z]/)+1;if(a>=4&&Math.max(a,e.length-a)<=13)return[e.slice(0,a),e.slice(a)]}let i=e.split(/\s+/),s=1/0,r;for(let a=1;a<i.length;a++){let l=i.slice(0,a).join(" "),c=i.slice(a).join(" ");Math.max(l.length,c.length)<s&&(r=[l,c],s=Math.max(l.length,c.length))}if(s<=13)return r;let o=t.replaceAll("-"," ");return o.length<12?[o]:s<=19?r:[e.slice(0,11)+"\u2026"]}function C8(n,t,e,i,s){let r=t%m3*Bh,o=Math.floor(t/m3)*Bh;n.save(),n.translate(r,o);let a=n.createLinearGradient(9,0,91,160);a.addColorStop(0,"#223953"),a.addColorStop(.52,"#0c192b"),a.addColorStop(1,"#0b1424"),n.fillStyle=a,n.fillRect(0,0,Bh,Bh),n.lineWidth=2,n.strokeStyle="#466180",n.beginPath(),n.roundRect(6,6,156,156,10),n.stroke(),n.fillStyle=i,n.beginPath(),n.roundRect(12,14,5,29,2),n.fill(),n.font="600 20px monospace",n.textAlign="left",n.textBaseline="middle",n.fillText(String(s).padStart(2,"0"),24,29),n.fillStyle="#9fb7d3",n.font="500 17px monospace",n.textAlign="right",n.fillText(String(e.raw.year),149,29),n.fillStyle="#0a1525",n.beginPath(),n.roundRect(11,52,146,104,7),n.fill(),n.textAlign="center",n.fillStyle="#bfd1ea";let l=A8(e.raw),c=Math.max(...l.map(u=>u.length)),h=Math.min(30,Math.max(16,241/c));n.font="600 "+h+"px Arial,sans-serif",l.forEach((u,d)=>n.fillText(u,84,104+(d-(l.length-1)/2)*31,134)),n.restore()}function x3(n,t,e,i){let s,r,o,a,l,c=!1,h,u,d,p=1,m=new Map,x=new Map;for(let[b,w]of n.entries()){let A=w.stage+"/"+w.bank;m.has(A)||m.set(A,[]);let C={entry:w,index:b,slot:m.get(A).length,number:w.index+1,key:A};m.get(A).push(C),x.set(w,C)}function g(){let b=document.createElement("canvas");b.width=b.height=1024,a=b.getContext("2d"),l=new Nr(b),l.anisotropy=4,l.colorSpace=Nn,s=new js(new wn,new Br({color:16777215,specular:5137015,shininess:31,transparent:!0}),140),s.renderOrder=1,s.frustumCulled=!1,e.add(s),o=new he({uniforms:{map:{value:l},tone:{value:new rt},chosen:{value:-1},hover:{value:-1},weight:{value:1}},transparent:!0,depthWrite:!0,vertexShader:`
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
   }`})}function f({rack:{center:b,rows:w,cols:A}},C){let R=.38*A,P=.36*w;s.count=0;function I(B,V,q,st,G,tt,it){let W=s.count++;s.setMatrixAt(W,new de().makeScale(st,G,tt).setPosition(b[0]+B*p,b[1]+V,b[2]+q*p)),s.setColorAt(W,new rt(it))}let L="#253853",U="#0c1a2e",k="#546d87";I(0,0,.07,R+.086,P+.086,.21,U);for(let B of[-1,1]){I(.5*B*(R+.052),0,.09,.047,P+.091,.19,L),I(.5*B*(R+.066),0,.191,.011,P+.009,.009,C),I(0,.5*B*(P+.056),.07,R+.045,.038,.22,L);for(let V of[-1,1])I(V*(.5*R-.061),B*(.5*P+.027),.11,.146,.063,.162,k),I(V*(.5*R-.061),B*(.5*P+.027),.198,.09,.021,.01,U),I(V*(.5*R-.061),B*(.5*P+.027),.206,.044,.01,.01,C);for(let V=0;V<w;V++){let q=(V-(w-1)*.5)*.36;I(B*(R*.5+.045),q,.16,.062,.224,.098,L);for(let st=-2;st<=2;st++)I(B*(R*.5+.046),q+st*.038,.21,.049,.017,.006,U)}for(let V=0;V<A;V++)I(.38*(V-(A-1)*.5),B*(P*.5+.031),.19,.088,.012,.014,V%2===0?C:k)}s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0}let _=null,y=0;function v(b){r||g(),h=b;let w=m.get(x.get(b).key);if(w!==d){d=w,r&&(e.remove(r),r.geometry.dispose());let A=t[b.stage][2];o.uniforms.tone.value.set(A),a.fillStyle="#0b1727",a.fillRect(0,0,1024,1024),p=b.point[2]<0?-1:1,f(b,A);let C=[],R=[],P=[],I=[];for(let U of d){let{entry:k,slot:B,number:V}=U;C8(a,B,k,A,V);let[q,st,G]=k.point;for(let[tt,it]of[[0,0],[1,0],[1,1],[0,1]])C.push(q+p*(tt-.5)*.366,st+(it-.5)*.348,G+p*.19),R.push(B),P.push(tt,it);for(let tt of[0,1,2,0,2,3])I.push(B*4+tt)}let L=new ge;L.setAttribute("position",new ee(C,3)),L.setAttribute("uv",new ee(P,2)),L.setAttribute("slot",new ee(R,1)),L.setIndex(I),l.needsUpdate=!0,r=new xe(L,o),r.renderOrder=2,e.add(r)}o.uniforms.chosen.value=x.get(b).slot,M(u),i.refresh()}function M(b){if(u=b,!d)return;let w=x.get(b),A=w&&d[w.slot]===w?w.slot:-1;o.uniforms.hover.value!==A&&(o.uniforms.hover.value=A,i.refresh())}function S(b,w=!1){let A=w||matchMedia("(prefers-reduced-motion: reduce)").matches;if(!b&&y===0&&!_)return;let C=b&&d===m.get(x.get(b).key);if(b&&(A||C||!c)){if(v(b),_=null,A||C&&y===1){y=1;return}_={from:0,to:1,start:performance.now()}}else r&&(_={from:y,to:0,start:performance.now(),next:b,duration:A?1:230})}function E(b,w){if(!r)return;if(_){let P=_e.smoothstep(w-_.start,0,_.duration||310);if(y=_e.lerp(_.from,_.to,P),P>=1){let I=_.next;_=null,I&&(v(I),_={from:0,to:1,start:w})}i.refresh()}let A=b.position.distanceTo(p3(...h.point))/Math.max(1,innerHeight/1480),C=(b.position.z-h.point[2])*p,R=y*(1-_e.smoothstep(A,8.5,11.6))*_e.smoothstep(C,.18,1);return o.uniforms.weight.value=R,c=R>.2,r.visible=s.visible=R>.001,s.material.opacity=R,i.reading(h.point[2],R),c&&u&&x.get(u).key===x.get(h).key}function T(b){if(!c||Math.abs(b.direction.z)<1e-5)return;let w=(h.point[2]+.19*p-b.origin.z)/b.direction.z;if(w<0)return;let A=b.at(w,p3());for(let C of d){let[R,P]=C.entry.point;if(Math.abs(A.x-R)<.191&&Math.abs(A.y-P)<.181)return{entry:C.index}}}return{pick:T,tick:E,show:S,mark:M,delay(b){_&&(_.start+=b)}}}var no="#ffd890",oa="#ff668e",C0="#101d36",yi="#324964",Vh="#96accc",Hh="#060f20",R8=["#4df0db","#74caff","#c797ff","#ff82bc"],lr=(n,t)=>new rt(n).multiplyScalar(t),y3=n=>(100*n).toFixed(n>.99999?0:2)+"%";function v3(n,t,e,i,s){let r=Math.floor((s.x-1)/4)===t?(s.x-1)%4:0,o=Sm(n,t,r,s.y,s.z),{blades:a,selected:l,row:c,width:h,expWidth:u}=o,d=a[l],p=R8[r],{dial:m,ring:x,box:g,beam:f}=e,_=(b,w,A,C,R,P,I=!0)=>{P-R>1e-9&&x(0,0,A,b,w,C,I,R,P)},y=(b,w,A,C)=>m(0,0,w,b,A,C);y(3.57,-.27,.39,yi),y(3.585,-.048,.117,C0),y(3.542,.07,.108,yi),y(3.49,.147,.102,Hh);for(let[b,w,A,C]of[[3.548,-.465,.022,p],[3.56,.017,.012,no],[3.495,.134,.028,p],[3.453,.203,.029,yi],[2.976,.21,.021,Vh],[2.417,.215,.018,yi],[1.834,.222,.012,p]])x(0,0,w,b,A,C,!0);let v=96;for(let b=0;b<v;b++){let w=b*sr/v,A=ii(3.575,w,-.142);g(A.x,A.y,A.z,.125,.115,.46,b%8?yi:Vh,!1,w);let C=ii(3.593,w,.101);g(C.x,C.y,C.z,.071,.056,.026,b%8?lr(p,.26):p,!0,w)}y(1.812,.236,.203,C0),y(1.758,.374,.127,yi),y(1.301,.447,.232,Hh),y(1.192,.581,.084,C0),x(0,0,.567,1.258,.031,p,!0),x(0,0,.63,1.143,.016,yi,!0);for(let b=0;b<100;b++){let w=sr*b/100,A=ii(1.781,w,.436);g(A.x,A.y,A.z,b%5===0?.081:.036,.013,.016,b%5===0?Vh:yi,!0,w)}c.value.forEach((b,w)=>{let A=ii(1.275,d0(w),.576);g(A.x,A.y,A.z,.144,.181,.057,yi,!1,d0(w)),g(A.x,A.y,.613,.08,.113,.033,lr(b<0?oa:"#72fadb",.31+.94*Math.tanh(Math.abs(b))),!0,d0(w))});for(let b of a){let w=l===b.k,A=b.mask?oa:w?no:p,C=b.u,R=C-h*.5,P=C+h*.5;_(3.418,1.516,.219,w?yi:C0,R,P,!1),_(3.379,.044,.249,lr(A,w?1:.38),R,P),_(3.028,.024,.249,lr(A,w?.9:.26),R,P);for(let k of[R,P])f(ii(1.906,k,.232),ii(3.42,k,.232),.024,w?no:yi,w);let I=ii(3.205,C,.271);i("K"+(b.k+1),w?no:b.mask?oa:"#eefbff",I.x,I.y,I.z,.742,.288);let L=b.expStart;if(_(2.272,.222,.257,Hh,L,L+u),_(2.246,.163,.269,lr(A,.14),L,L+u),_(2.246,.163,.276,A,L,b.expEnd),b.mask){let k=ii(2.17,C,.289);for(let B of[-.76,.76])g(k.x,k.y,k.z,.37,.052,.048,oa,!0,C+B)}for(let k of b.products){let B=ii(2.682,k.a,.258),V=k.v<0?oa:"#72fadb";g(B.x,B.y,.257,.437,.179,.058,yi,!1,k.a),g(B.x,B.y,.286+k.depth*.5,.364,.164,k.depth,C0,!1,k.a),g(B.x,B.y,.291+k.depth,.315,.148,.015,lr(V,.21+k.depth*2.4),!0,k.a);let q=ii(2.831,k.a);g(q.x,q.y,.287+.5*k.depth,.021,.134,k.depth,lr(V,.55),!0,k.a)}let U=lr(w?no:p,b.k%2?.44:.94);_(1.727,.373,Cs,w?no:U,b.stop,b.start),b.weight>.007&&f(ii(1.353,b.start,Cs+.009),ii(1.73,b.start,Cs+.009),.021,Hh)}let M="H"+(r+1)+"  \xB7  Q"+(c.q+1);i(M,p,0,.702,.638,1.31,.219),i("K"+(l+1),no,0,.367,.639,.782,.275),i(d.mask?"MASK":y3(d.weight),d.mask?oa:"#f4ffff",0,-.026,.639,1.811,.315),i("\u03A3 EXP",Vh,0,-.421,.639,1.03,.197),i(c.sum.toFixed(4),p,0,-.728,.639,1.27,.23);let S=new F,E=new On(new F(0,0,1),-Mm),T=new On(new F(0,0,1),-Cs);return e.zones.push({resolve(b){if(!b.intersectPlane(T,S)||Math.hypot(S.x,S.y)>1.765&&!b.intersectPlane(E,S))return;let w=wm(o,S);if(w<0)return;let A=a[w];return{section:"Attention",l:t,token:c.q,key:w,head:r,caption:"Q"+(c.q+1)+" \u2192 K"+(w+1)+" \xB7 "+(A.mask?A.mask+" \xB7 \u2212\u221E":y3(A.weight)+" \xB7 exp "+A.exp.toFixed(5))}}}),o}var Lf=n=>4.79-n*.218,Df=(n,t)=>.08+(n?.36*t:0),kf=(n,t)=>.072+.385*Math.abs(n)/Math.sqrt(3)*t,Gh=.862,io=new F,P8=new rt("#ffda8d"),_3=new rt("#77cdf8"),b3=new rt("#ff699a"),M3=({d:n})=>n<8?-1:1;function S3(n,t,e,i=new F){let{p:s,energy:r}=t,o=n.y0+.756,a=n.center+M3(t)*(n.span*.5-.031),l=c=>s.z+n.pitch*.49*(1.54*r*c-.77);if(e<.25)return i.set(zi-.012,s.y,l(e*4));if(e<.52){let c=(e-.25)/.27;return i.set(zi-.012,s.y+(o-s.y)*c,l(1)+(a-l(1))*c)}return i.set(zi-.012+2.752*(e-.52)/.48,o,a)}function I8(n,t,e,i=new F){S3(n,t,1,i);let s=(n.y0?3.068:0)+(t.d%8-3.5)*.094;return i.x+=(-9.6-i.x)*e,i.y+=(s-i.y)*e+.29*Math.sin(Math.PI*e),i.z+=(n.center+M3(t)*.047-i.z)*e,i}function Ff({step:n,phase:t},e,i,s=0){let r=n.section==="Input";if(!e||!!n.source!=!!e.source||!r&&n.section!=="Position")return 0;let{slots:o,selection:a,offsets:l}=e,c=o.length,h=Math.min(1,6/c/.9),u=o[a.t]?a.t:c-1,d=Math.max(0,a.d),p=0;function m(g,f,_,y,v,M,S,E,T,b){i[p++]=io.x,i[p++]=io.y,i[p++]=io.z,i[p++]=-8,i[p++]=b*(.62+.38*E)*(1-.39*S),i[p++]=M,i[p++]=y;let w=T*E*(1-.83*S)**2;i[p++]=w*v.r,i[p++]=w*v.g,i[p++]=w*v.b,i[p++]=g,i[p++]=f,i[p++]=_}let x=Math.max(0,Math.min(1,t*16,(1-t)*16));if(s&&!r){if(u<n.skip)return 0;let g=[o[u].cells[d].value,l[u][d],n.values[u][d]];for(let f=0;f<3;f++){let _=g[f],y=_<0?b3:f===0?o[u].cells[d].paint:f===1?_3:P8,v=f===2?(t-.5)*2:t*2;if(!(v<0||v>=1||_===0))for(let M=0;M<tn;M++){let S=M/(tn-1),E=v-S*.38;if(E<0)break;io.set(-13-1.812*s,Gh+.219*s,((f-1)*2.064+_*.288*E)*s),m(u,d,10+f,_,y,E,S,Math.sqrt(Math.tanh(Math.abs(_))),Math.min(1,v*10,(1-v)*10)*1.37,.58)}}}else for(let g=n.skip;g<c;g++){let f=o[g];for(let _ of f.cells){let y=n.values[g][_.d];if(!y)continue;let v=Math.sqrt(Math.tanh(Math.abs(y))),M=r?_.paint:y<0?b3:_3,S=_.d%8*.011,E=1.077*t-S;if(E<0||E>=1)continue;let T=s&&u===g&&d===_.d,b=Math.min(x,E*17,(1-E)*17)*(T?2.18:s?.8:r?.636:.443);for(let w=0;w<tn;w++){let A=w/(tn-1),C=E-.094*A;if(C<0)break;if(s){let R=Df(g===u,h)+.029+kf(y,h)+.038,P=y<0?-1:1;io.set(-13-s*R,Gh+Lf(_.d)*s,s*(f.center+.89*Math.min(.94,6/c)*.352*C*P))}else r?S3(f,_,C,io):I8(f,_,C,io);m(g,_.d,r?8:9,y,M,C,A,v,b,T?.571:.388)}}}if(p>i.length)throw new Error("Embedding pulse capacity exceeded");return p/_n}var R0=(...n)=>new F(...n),vi="#233853",so="#112138",Uf="#6283a7",P0="#ffcb76",ro="#5debe3",L8="#ff84a9",Wh=["#54ffe2","#62bdff","#bc8aff","#ff75af"],Nf=(n,t)=>new rt(n).multiplyScalar(t),w3=(n,t=10)=>Array.from(n).length>t?Array.from(n).slice(0,t-1).join("")+"\u2026":n,Xh=n=>(100*n).toFixed(1)+"%";function T3(n,t,e,i,s,r,o,a){let{hit:l,box:c,ring:h,dial:u,beam:d,strand:p}=e,m=Wi(n,a,t,s,r,o),{h:x,q:g,k:f,queries:_,keys:y,weights:v}=m,M=y.length,S=Wh[x],T=innerWidth/innerHeight<.76?2.78:0,b=k=>3.94+T-(1.13+T/3)*k,w=(k,B,V)=>({section:a?"Cross-attention":"Encoder",l:t,token:a?g:n.tokens.length-1,head:B,key:{query:g,key:k},caption:V}),A=-3,C=3.05,R=Math.min(1.12+T/5,(4.55+T)/M),P=k=>2.245+T*.5+R*((M-1)/2-k);for(let k of[-1,1]){let B=k*3.03;c(B,-.26,0,2.39,.42,1.63,vi),c(B,-.48,0,2.06,.12,1.44,so);for(let V of[-.83,.83])c(B+V,-2.92,.05,.26,4.92+T,.54,so),c(B+V,-2.92,.33,.083,4.8,.036,k<0?ro:S,!0);c(B,2.36+T*.5,-.726,1.98,4.75+T,.167,so);for(let V=0;V<7;V++){let q=(V-3)*.222;c(B+q,2.36+T*.5,-.627,.051,4.72+T,.034,vi),V%2===0&&c(B+q,2.36+T*.5,-.603,.018,4.71+T,.021,Nf(k<0?ro:S,.136),!0)}for(let V of[-1,1]){c(B+V,2.38+T*.5,-.4,.16,5.07+T,.52,Uf),c(B+V,2.36+T*.5,-.13,.035,5.05+T,.018,k<0?ro:S,!0);for(let q=0;q<9;q++)c(B+V,.03+q*(.597+T/8),-.099,.185,.061,.121,vi)}c(B,4.92+T,-.12,2.2,.44,.98,so),c(B,5.16+T,-.12,2.26,.038,1.02,k<0?ro:S,!0)}i(a?"MEMORY":"SOURCE",ro,A,4.92+T,.39,1.97,.38),i("Q"+(g+1)+" "+w3(_[g]),S,C,4.92+T,.39,1.97,.38),c(.02,-.228,-.29,4.14,.3,.7,vi);for(let k of[-1,1])d(R0(0,-.27,-.39),R0(1.91*k,.42,-.39),.12,Uf,!1);c(0,-.21,.258,3.63,.555,.413,so),i("Q"+(g+1)+" \xB7 K"+(f+1)+"    "+Xh(v[f]),P0,0,-.21,.47,3.39,.459),c(0,.112,.285,3.44,.041,.153,vi),c(-1.72*(1-v[f]),.119,.291,3.44*v[f],.061,.17,P0,!0);let I=(k,B=x)=>w(k,B,"H"+(B+1)+" \xB7 Q"+(g+1)+" \u2192 K"+(k+1)+" \xB7 "+y[k]+" \xB7 "+Xh(v[k])),L=k=>R0(-1.86,P(k),.41),U=k=>R0(1.913,b(k),.34);for(let k=0;k<M;k++){let B=P(k),V=f===k,q=V?P0:ro,st=v[k],G=V?.44:.307;c(A,B,-.035,2.053,R*.882,.63,vi),c(A,B,G-.11,2,R*.82,.225,so);let tt=M>9?"K"+(k+1)+" "+Xh(st):w3(y[k],12);i(tt,V?P0:"#dcefff",A,M>9?B:B+R*.14,G+.018,1.908,Math.min(M>9?.353:.389,R*(M>9?.78:.418))),M<=9&&(i(Xh(st),q,A-.5,B-R*.206,G+.018,.86,Math.min(.253,R*.258)),c(A+.445,B-R*.21,G,.868,.054,.034,vi),c(A+.011+st*.434,B-R*.21,G+.027,Math.max(.012,st*.868),.059,.037,q,!0)),c(-1.899,B,.26,.29,Math.min(.32,R*.48),.31,vi),c(-1.855,B,.425,.18,Math.min(.16,R*.305),.04,q,!0),l(-3.01,B,2.34,R*.94,I(k),G,.54)}for(let k=0;k<4;k++){let B=Wi(n,a,t,g,k),V=k===x,q=b(k),st=Wh[k],G=V?.586:.362;c(C,q,-.06,2.06,1.042,.703,vi),c(C,q,G-.117,2.048,.973,.25,so),c(4.039,q,G,.039,.958,.045,st,!0),u(2.475,q,G,.371,.093,vi),h(2.475,q,G+.056,.338,V?.068:.032,st,!0),h(2.475,q,G+.057,.404,.014,Uf,!0),i("H"+(k+1),st,2.475,q,G+.063,.448,.263),c(1.933,q,.222,.329,.382,.335,vi),c(1.893,q,.402,.19,.237,.09,st,!0);for(let[tt,it]of B.value.entries()){let W=3.039+tt*.234,$=.393*Math.tanh(it);c(W,q,G+.02,.183,.848,.051,vi),c(W,q+$/2,G+.051,.149,Math.max(.02,Math.abs($)),.039,it<0?L8:ro,!0),c(W,q,G+.079,.184,.013,.026,"#c4e4ff",!0)}l(3.01,q,2.25,1.083,w(k===x?f:B.best,k,"Head "+(k+1)+" \xB7 "+_[g]),G,.59)}for(let k of[0,1,2,3]){let{weights:B,best:V}=Wi(n,a,t,g,k),q=k===x;for(let[st,G]of B.entries()){if(!q&&st!==V)continue;let tt=q&&st===f,it=L(st),W=U(k),$=[],ft=q?tt?P0:Nf(Wh[k],.38+.62*Math.sqrt(G)):Nf(Wh[k],.157),mt=q?.023+.115*Math.sqrt(G):.026;for(let Tt=0;Tt<=26;Tt++){let yt=Tt/26,$t=yt*yt*(3-2*yt),z=Math.sin(Math.PI*yt),Zt=R0(it.x+(W.x-it.x)*yt,(1-$t)*it.y+$t*W.y+z*(.68+.46*G),(1-yt)*it.z+yt*W.z+z*(q?.59+.96*G:-1.51));if(q&&Tt&&Tt<26){let At=Math.max(.082,mt*1.07);l(Zt.x,Zt.y,At+.16,At+.2,I(st),Zt.z,At+.145)}$.push(Zt)}if(p($,mt,ft,q?.37+.34*G:.27,st*.641+k*.273),tt)for(let Tt of[6,12,18]){let yt=$[Tt];c(yt.x,yt.y,yt.z,.152,.152,.152,"#fff6d8",!0,.785)}}}}var oo=(...n)=>new F(...n),Of="#71beff",qh="#56f5d6",E3="#ff87b2",Yh="#ffd591",I0="#0a1931",ao="#263d5a",Kh="#577399",co="#ecffff",Zh=(n,t)=>new rt(n).multiplyScalar(t);function A3(n,t,{box:e,hit:i,packet:s,strand:r},o,a,l){let{tokens:c,embeddings:h,offsets:u,input:d}=n,p=c.length,m=Math.min(.94,6/p),x=m*.89,g=Math.min(1,m/.9),f=p*m,_=A=>(A-(p-1)/2)*m,y=Lf,v=l>=0?l:0,M=h[a][v],S=u[a][v],E=d[a][v],T=A=>Array.from(c[A]).slice(0,13).join(""),b=(A,C)=>({l:0,head:0,section:"Input",token:A,key:C,caption:"E"+(A+1)+" \xB7 C"+(C+1)+" \xB7 "+c[A]+" \xB7 "+h[A][C].toFixed(5)}),w=-f*.5;e(0,.02,.06,Math.max(2.85,f+.64),.214,1.78,I0);for(let A=0;A<p;A++){let C=_(A),R=a===A,P=R?qh:Of,I=Df(R,g),L=R?1:.59;e(C,2.61,I-.24,x,5.07,.41,ao),e(C,3.1,I-.012,x*.94,3.71,.083,I0),e(C,1.05,I-.125,x+.02,.325,.66,ao),e(C,.35,I-.19,x+.02,.33,.51,ao),e(C,1.04,I+.212,x*.77,.047,.043,P,!0),s(oo(C,.05,I+.098),oo(C,1.04,I+.098),P,.58,.22*A,.51);for(let k of[-1,1])e(C+k*x*.464,3.08,I+.024,.026,3.76,.092,Kh),e(C+k*x*.464,3.08,I+.084,.015,3.72,.028,Zh(P,L*.37),!0);e(C,5.183,I-.02,x+.043,.404,.68,R?Kh:ao),e(C,5.395,I-.018,x*.87,.02,.55,Zh(P,L),!0);let U=m<.61?String(A+1).padStart(2,"0"):T(A);o(U,R?qh:co,C,5.181,I+.327,x*.99,.267),i(C,5.182,x,.42,b(A,v),I,.674);for(let k=0;k<16;k++){let B=h[A][k],V=Math.abs(B)/Math.sqrt(3),q=v===k&&R,st=B<0?E3:qh,G=kf(B,g),tt=q?.168:.133,it=I+.029+G,W=y(k);if(e(C,W,I+.029+G*.5,x*.786,tt,G,q?Kh:ao),e(C,W,it+.007,x*.783,tt*.85,.028,Zh(st,L*(.058+.42*V)),!0),e(C+x*.185*Math.sign(B),W,it+.023,x*.312,tt*.4,.012,q?co:Zh(st,L*(.38+.58*V)),!0),i(C,W,x*.96,.218,b(A,k),I+.029+G*.5,G+.03),q){for(let mt of[-1,1])e(C,W+mt*.098,it,x*.89,.021,.054,Yh,!0);let $=oo(C,W,it+.03),ft=oo(C+x*.483,W,1.37);r([$,ft,oo(C+x*.483,1.061,1.37),oo(-2.04,.91,1.37),oo(-2.04,.66,1.39)],.02,Yh,.68)}}}for(let A=0;A<16;A++){let C=w-.201;e(C,y(A),.134,.333,.196,.447,I0),o(String(A+1).padStart(2,"0"),A===v?Yh:Of,C,y(A),.362,.286,.183),i(C,y(A),.324,.216,b(a,A),.134,.448)}e(0,.416,1.41,6.31,.66,.473,I0),e(0,.07,1.45,6.35,.039,.416,Kh);for(let[A,[C,R,P]]of[["E",M,qh],["P",S,Of],["IN",E,Yh]].entries()){let I=(A-1)*2.064;e(I,.434,1.65,1.82,.56,.18,ao),o(C+" "+R.toFixed(4),P,I,.458,1.746,1.71,.339),e(I,.219,1.75,1.76,.048,.03,I0);let L=R*.288;Math.abs(L)>1e-5&&e(I+L*.5,.219,1.782,Math.abs(L),.037,.021,R<0?E3:P,!0),e(I,.219,1.798,.018,.081,.016,co,!0),i(I,.43,1.85,.53,b(a,v),1.662,.237)}for(let A of[-1,1]){let C=A*1.036;e(C,.435,1.716,.151,.031,.031,co,!0),A===-1?e(C,.435,1.716,.029,.146,.031,co,!0):e(C,.357,1.716,.151,.031,.031,co,!0)}e(0,.91,1.57,2,.26,.169,ao),o("C"+(v+1)+" / "+T(a),co,0,.909,1.667,1.92,.217)}var jh=(...n)=>new F(...n),zf="#233b61",C3="#0a162c",D8="#69b7ff",k8="#bf90ff",R3="#ffbb61";function P3(n,t,e,i,s,{box:r,hit:o,strand:a},l,c,h){let{cache:u,rows:d}=n.layers[t],p=u[i],m=!!p.latent,x=m?1:n.groups,g=M=>m?0:d[i].heads[M].group,f=M=>h*((M+.5)/4-.5),_=M=>h*((M+.5)/x-.5),y=-1.553;r(y+.172,-1.548,0,.254,1.516,h+.1,C3);for(let M of[-1,1])r(y+.08,-1.536,M*(h/2+.021),.146,1.51,.052,zf),r(y,-1.54,M*(h/2+.021),.027,1.16,.013,"#35516f",!0);for(let M=0;M<4;M++){let S=f(M),E=g(M),T=!s||M===e,b=T?c[M]:"#435472",w=_(E);r(y,-1.035,S,.15,.286,.64,zf),l("H"+(M+1),b,y-.077,-1.035,S,.54,.22,"left"),o(y,-1.032,.21,.29,{section:"Attention",l:t,token:i,head:M,caption:"H"+(M+1)+" \xB7 "+(m?"Latent KV":"KV "+(E+1))},S,.68);let A=w+(S-w)*.225;a([jh(y-.044,-1.739,A),jh(y-.044,-1.606,A),jh(y-.044,-1.321,S),jh(y-.044,-1.156,S)],.02,b,T?.71:0,M*.14),r(y-.045,-1.184,S,.04,.064,.145,b,!0)}let v=h/x;for(let M=0;M<x;M++){let S=_(M),E=v-.083,T=!s||g(e)===M,b=g(e)===M?e:d[i].heads.findIndex(P=>P.group===M),w=m?"LATENT":x===1?"SHARED KV":"KV "+(M+1),A=m?"Latent KV":w;r(y,-1.997,S,.174,.618,E,zf),r(y-.088,-2.084,S,.016,.336,E-.061,C3),l(w,T?m?R3:"#ceeffe":"#778ca8",y-.091,-1.843,S,Math.min(E-.038,2.48),.228,"left"),(m?[p.latent]:[p.K[M],p.V[M]]).forEach((P,I)=>P.forEach((L,U)=>{let k=m?R3:I===0?D8:k8,B=new rt(k).multiplyScalar((T?1:.26)*(.102+.84*Math.abs(Math.tanh(L)))),V=S+(U-1.5)*.218*E,q=m?-2.102:-2.018-.133*I;r(y-.101,q,V,.024,m?.21:.094,.187*E,B,!0)})),o(y-.014,-2.01,.218,.636,{section:"KV cache",l:t,head:b,token:i,caption:A+" \xB7 "+n.tokens[i]+" \xB7 "+(m?4:8)+" channels"},S,E)}}var hr=(...n)=>new F(...n),Jh="#0c1932",aa="#233b61",F8="#4d628b",L0="#ffd18b",D0=["#50f6e3","#66bcff","#c894ff","#ff84bd"],I3=n=>-1.08+.72*n;function L3(n,t,e,i,s){let{box:r,hit:o,beam:a,packet:l}=e,{rows:c,cache:h}=n.layers[t],u=c.length,d=innerWidth/innerHeight<.76,{pitch:p,len:m,span:x,size:g,center:f,panelX:_,mid:y}=lh(u,d),v=Math.floor((s.x-1)/4)===t,M=v?(s.x-1)%4:0,S=v&&s.y>=0&&s.y<u?s.y:u-1,E=v&&s.z>=0?s.z:-1,T=D0[M],b=c[S].heads[M].group;for(let R=0;R<4;R++){let P=I3(R),I=!v||R===M,L=I?D0[R]:F8;r(P,-.29,0,.645,.31,m,aa),r(P,-.135,0,.612,.063,m,Jh),r(P-.302,-.118,0,.024,.019,m,L,!0),I&&l(hr(P-.302,-.089,-m/2),hr(P-.302,-.089,m/2),L,.43,.21*R,.42),r(P,-.309,m*.5+.017,.691,.44,.115,Jh),r(P,-.31,m*.5+.08,.432,.092,.027,L,!0),o(P,-.31,.66,.51,{section:"Attention",l:t,token:S,head:R,caption:"Inspect H"+(R+1)},m*.5,.28);for(let U=0;U<u;U++){let k=(U-(u-1)/2)*p,B=R===M&&(S===U||E===U),V=Math.min(.355,p*.779);r(P,-.079,k,.426,.079,V,aa),r(P,-.027,k,.312,.036,.67*V,B?L0:L,!0),r(P,0,k,.193,.093,.19,B?"#e4ffff":L,!0),o(P,-.041,.43,.31,{section:"Attention",l:t,token:U,head:R,caption:"H"+(R+1)+" \xB7 "+n.tokens[U]},k,V)}}let w=-1.536;r(w+.049,-.432,0,.168,.862,m+.12,Jh);for(let R=0;R<u;R++){let P=(R-(u-1)/2)*p,I=u===1?1.76:p*.969,L=S===R||E===R,U=Array.from(n.tokens[R]),k=u>10?String(R+1):U.length>12?U.slice(0,11).join("")+"\u2026":n.tokens[R];i(k,L?L0:"#d9eaff",w-.044,-.116,P,I,Math.min(.245,I*.55),"left"),[h[R].Q[M],h[R].K[b],h[R].V[b]].forEach((V,q)=>{V.forEach((st,G)=>{let tt=-.327-q*.193,it=P+I*(G-1.5)*.213,W=.24+.74*Math.abs(Math.tanh(st)),$=new rt(D0[q]).multiplyScalar(W);r(w-.052,tt,it,.043,.117,.164*I,$,!0)})}),o(w,-.412,.176,.886,{section:"Attention",l:t,token:R,head:M,caption:"Q"+(R+1)+" \xB7 "+n.tokens[R]+(h[R].latent?" \xB7 Latent \u2192 H"+(M+1):" \xB7 KV "+(b+1))},P,I)}for(let R=0;R<3;R++)i(["Q","K","V"][R],D0[R],w-.066,-.327-R*.193,-m*.5-.188,.261,.191,"left");P3(n,t,M,E>=0?E:S,v,e,i,D0,x);let A=g/u;for(let R of[-1,1]){let P=f+R*(g*.5+.046);r(_+.09,y,P,.316,g+.176,.075,aa),r(_-.071,y,P,.022,g+.112,.019,T,!0)}r(_+.161,y,f,.214,g+.105,g+.095,Jh),r(_,y+g*.5+.214,f,.201,.421,g+.246,aa),o(_,y+g*.5+.214,.21,.45,{section:"Attention",l:t,token:S,head:M,maskSwitch:!0,caption:"Switch to "+(n.cfg.mask==="Causal"?"Window 4":"Causal")},f,g+.246);let C="H"+(M+1)+"   "+n.cfg.mask.toUpperCase()+"  \u21C4";if(i(C,T,_-.111,y+g*.5+.208,f,g+.112,.283,"left"),i(u<=5?"SOFTMAX  %":"P = SOFTMAX",L0,_-.085,y-g*.5-.193,f,g,.25,"left"),d)for(let R of[-1,1]){let P=f+R*g*.395;a(hr(_+.018,y+g*.5,P),hr(-1.4,-2.26,P),.091,aa,!1)}else a(hr(_,y-.77,f-g*.5),hr(I3(1),-.296,m*.5),.047,aa,!1);c.forEach(({heads:R},P)=>R[M].weights.forEach((I,L)=>{let U=y+((u-1)*.5-P)*A,k=f+(L-(u-1)*.5)*A,B=P===S&&L===E,V=.078+.81*I,q=B?L0:I?new rt(T).multiplyScalar(V):"#71304e",st=.04+Math.min(.234,A)*I;if(r(_-st*.5,U,k,st,.84*A,.84*A,q,!0),I&&u<=5){let tt=I<5e-4?"<.1":(100*I).toFixed(I>.9995?0:1);i(tt,B?L0:"#ebffff",_-st-.006,U,k,Math.min(1.56,A*.755),Math.min(.64,A*.367),"left")}if(!I&&u<=9){let tt=A*.21;a(hr(_-st-.009,U-tt,k-tt),hr(_-st-.009,U+tt,k+tt),A*.049,"#d57c99")}let G="Q"+(P+1)+" \u2192 K"+(L+1)+" \xB7 "+(I?(I*100).toFixed(2)+"%":"Masked");o(_-st/2,U,st+.058,A,{section:"Attention",l:t,token:P,key:L,head:M,caption:G},k,A)}))}var ci=(...n)=>new F(...n),k0="#5cf5ce",$h="#6bd8ff",U8="#ffbb67",N8="#ff7eaf",O8="#bc8aff",F0="#0f213c",lo="#344c70";function D3(n,t,{box:e,beam:i,packet:s,strand:r,hit:o},a,l,c){let h=n.layers[t].rows[l],u=t?n.layers[t-1].rows[l].output:n.input[l],d=Math.max(0,c),p=[[-3.95,"INPUT",u,$h],[h.cross?-1.73:-.93,"SELF",h.selfResidual,U8,h.attention],...h.cross?[[.69,"CROSS",h.residual,N8,h.cross.update]]:[],[3.21,"MLP",h.output,O8,h.down]],m=1.33/Math.max(...p.flatMap(f=>f[2].map(Math.abs)),.01),x=2.39,g=f=>x+m*f;e(0,.25,0,9.09,.39,4.51,F0),e(0,.457,-.032,9.01,.036,4.36,lo);for(let f of[-1,1])e(0,.54,f*2.163,9.12,.181,.115,F0),e(0,.632,f*2.163,9.12,.019,.044,$h,!0),i(ci(f*4,.23,-1.9),ci(f*2,1.15,-2.97),.157,lo,!1);for(let f=0;f<16;f++){let _=f===d,y=(f-7.5)*.546,v=1.97-f*.262,M=_?k0:$h,S="Channel "+(f+1)+" \xB7 "+u[f].toFixed(3)+" \u2192 "+h.output[f].toFixed(3),E={l:t,token:l,head:0,section:"Residual",key:f,caption:S};e(y,.421,2.394,.504,.562,.42,_?k0:lo,_),a(String(f+1).padStart(2,"0"),M,y,.42,2.612,.475,.32),o(y,.421,.537,.69,E,2.39,.54),e(0,.487,v,8.77,.021,.024,F0);for(let w of[-1,1]){let A=w===1?h.output[f]:u[f],C=w*4.48,R=g(A);e(C,(R+.49)/2,v,.134,R-.45,.219,F0),e(C,R,v,.196,.099,.211,M,!0),e(C-.08,(R+.58)/2,v,.022,R-.58,.035,_?k0:lo,!0),o(C,R-.062,.239,.351,E,v,.237)}for(let w of[-1,1]){let A=w*4.472;e(A,x,v,.138,.022,.19,lo,!0)}let T=[ci(-4.47,g(u[f]),v)];p.forEach(([w,A,C,R,P],I)=>{let L=g(C[f]),U=ci(w,L,v),k=T.at(-1),B=w-k.x,V=new ws(k,k.clone().add(ci(B*.43,0,0)),U.clone().sub(ci(B*.43,0,0)),U);if(T.push(...V.getPoints(Math.max(2,Math.round(B*3.5))).slice(1)),e(w,L,v,_?.159:.094,_?.159:.094,_?.166:.101,_?"#ffffff":new rt(R).multiplyScalar(.44),!0),o(w,L,.216,.205,E,v,.19),_&&P){let q=ci(w-1.47,g(p[I-1][2][f]),v-.84);i(q,ci(q.x,.54,q.z),.057,lo,!1),e(q.x,.62,q.z,.18,.083,.19,R,!0);let st=new ws(q,q.clone().add(ci(.55,0,.11)),U.clone().sub(ci(.45,0,.14)),U);r(st.getPoints(15),.062,R,.81,f*.371),e(q.x,q.y,q.z,.167,.219,.148,R,!0)}});for(let w=1;w<=4;w++)T.push(ci(3.21+w*1.25/4,g(h.output[f]),v));let b=new rt(k0).lerp(new rt($h),f/15);r(T,_?.072:.029,_?k0:b.multiplyScalar(.39),.19+f%4*.017,f*.439),_&&T.forEach((w,A)=>{A%2===0&&o(w.x,w.y,.24,.188,E,w.z,.19)})}p.forEach(([f,_,y,v,M],S)=>{let E=p.length===4?(S-1.5)*2.24:(S-1)*2.94,T=g(y[d]),b=1.97-d*.262,w=ci(E,4.12,-1.98);e(E,4.461,-2.034,2.149,1.044,.203,F0),e(E,4.968,-1.911,2.1,.035,.088,v,!0),e(E,2.22,-2.227,.091,3.99,.125,lo);let A=M?(M[d]>=0?"+":"")+M[d].toFixed(4):"CH "+(d+1);a(_+" "+A,v,E,4.672,-1.922,2.014,.272),a(y[d].toFixed(4),"#effdff",E,4.262,-1.922,1.86,.382);let C=ci(f,T,b);i(w,C,.013,v),s(w,C,v,.42,S*.21,.387)})}var ur=(...n)=>new F(...n),Qh="#6ec7ff",tu="#ff86ae",ca="#ffbb6a",eu="#49ffd0",nu="#152343",ho="#283a5f";function k3(n,t,{box:e,hit:i,beam:s,packet:r},o){let a=n.lesson,{current:l,next:c,target:h,steps:u}=a,d=Math.max(...l,...c),p=4.31,m={section:"Training",l:2,token:n.tokens.length-1,head:0},x=f=>(f*100).toFixed(2)+"%";e(0,-.028,.225,9,.11,4.75,nu);for(let f of[-1,1])e(0,.205,f*2.046,8.98,.019,.024,tu,!0),e(f*p,.18,-.12,.37,.28,4.29,ho),e(f*p,2.31,-1.908,.224,4.47,.41,nu),e(f*p,2.31,-1.678,.062,4.38,.037,tu,!0),s(ur(f*p,4.53,-1.89),ur(f*p,.29,1.71),.106,ho,!1),s(ur(f*p,4.58,-1.795),ur(f*p,.28,1.81),.03,Qh);e(0,4.56,-1.89,8.94,1.1,.43,nu),e(0,4.09,-1.642,8.86,.03,.021,ho),e(0,4.97,-1.648,8.86,.024,.028,tu,!0),o("STEP "+u+" / "+a.method,tu,-2.74,4.661,-1.654,2.78,.33),o("\u03B7 "+a.rate+"   T 1",ca,-2.74,4.282,-1.654,2.32,.243),o("LOSS  "+a.before.toFixed(4)+" \u2192 "+a.after.toFixed(4),"#fdf0fe",1.48,4.68,-1.645,5.65,.37);let g=n.vocab[h];o(g+"   "+x(l[h])+" \u2192 "+x(c[h]),eu,1.48,4.315,-1.644,5.14,.294);for(let f=0;f<19;f++){let _=f===h,y=(f-9)*.426;e(y,.421,-.355,.396,.886,2.65,_?"#364973":ho),e(y,.379,1.66,.398,.092,1.78,_?ca:ho,_,new Cn().setFromAxisAngle(ur(1,0,0),Math.PI/6)),o(n.vocab[f],_?ca:"#c6dcf1",y,.434,1.69,1.718,.338,"ramp"),i(y,.433,.405,.9,{...m,key:f,caption:n.vocab[f]+" \xB7 "+x(l[f])+" \u2192 "+x(c[f])},1.682,1.45);let v=[];for(let[b,w]of[l[f],c[f]].entries()){let A=b?-1.24:.628,C=2.788*w/d,R=new rt(b?eu:Qh).multiplyScalar(_?1.2:.615),P=_?.361:.311;e(y,.904+C/2,A,P,.105+C,.41,nu),e(y,.904+C/2,A+.215,P*.48,C+.021,.018,R,!0),e(y-P*.5-.01,.904+C/2,A,.018,C+.028,.09,R,!0),e(y,.958+C,A,P+.046,.054,.461,_?"#ffffff":R,!0),(_||w>.6*d)&&r(ur(y,.887,A+.23),ur(y,.992+C,A+.23),R,.69,f*.75,.337),v.push(ur(y,1.007+C,A)),i(y,.904+C/2,.389,C+.323,{...m,key:f,caption:n.vocab[f]+" \xB7 "+x(l[f])+" \u2192 "+x(c[f])},A,.61)}let[M,S]=v,E=_?ca:c[f]>=l[f]?eu:Qh,T=new rt(E).multiplyScalar(_?.86:.16);s(M,S,_?.043:.016,T),(_||f%2===0)&&r(M,S,E,.423,f*.231,_?.638:.259),e(y,.035,2.436,.38,.065,.125,_?ca:ho,_),i(y,.44,.407,.622,{...m,key:f,caption:n.vocab[f]+" \xB7 "+x(l[f])+" \u2192 "+x(c[f])},1.982,.35)}e(0,-.089,2.513,6.72,.323,.187,ho),o("NOW",Qh,-2.611,-.087,2.619,1.08,.29),o("TARGET   "+g,ca,-.121,-.087,2.619,3.69,.296),o("STEP +1",eu,2.453,-.087,2.619,1.648,.282)}var as=(...n)=>new F(...n),Bf="#0f1d38",dr="#243653",U0="#435878",cs="#60d5ff",la="#70f4ca",O0="#ffbc65",Vf="#ff7395",z8={Sign:Vf,Exponent:O0,Fraction:cs,Integer:la},N0=Math.PI*2;function ha(n,t){return t===0?"Sign":n.precision.startsWith("INT")?"Integer":t<=(n.bits===32?8:4)?"Exponent":"Fraction"}function F3(n,t,{box:e,beam:i,hit:s,dial:r,ring:o,packet:a},l,c,h,u){let d=n.layers[t],{store:p}=d,{reference:m,packet:x,errors:g,d:f,binary:_,raw:y,name:v}=ph(d,c,h),M={section:"Quantization",l:t,token:c,head:0},S=-1.95,E=2.68;e(-.04,.1,-.12,8.96,.27,1.94,dr),e(-.04,.173,.864,8.87,.032,.018,cs,!0);for(let L of[-3.78,-.1,1.7,3.86])i(as(L,.08,-.54),as(L*.4,1,-2.58),.21,dr,!1),i(as(L,.08,-.39),as(L*.4,1.13,-2.58),.04,cs);r(S,E,-.54,2.57,.68,dr),r(S,E,-.13,2.47,.31,Bf),o(S,E,.039,2.416,.022,cs,!0),o(S,E,.049,2.33,.067,dr),o(S,E,.05,1.63,.064,U0),o(S,E,.055,1.108,.015,cs,!0);let T=p.bits===4?_:"0x"+y.toString(16).toUpperCase().padStart(p.bits/4,"0");l(v+" / "+p.precision,la,S,E+.543,.084,1.74,.273),l(T,"#f0feff",S,E+.195,.091,1.978,.379),l(m[f].toFixed(5),cs,S,E-.181,.091,1.82,.242),l(x.values[f].toFixed(5),O0,S,E-.47,.091,1.72,.242),l("\u0394 "+g[f].toExponential(1),Vf,S,E-.751,.091,1.451,.204);for(let L=0;L<64;L++){let U=N0*L/64;e(S+2.324*Math.sin(U),E+2.324*Math.cos(U),.065,.017,L%8?.048:.12,.015,L%8?U0:cs,!0,-U)}for(let L=0;L<p.bits;L++){let U=N0*L/p.bits,k=Math.sin(U),B=Math.cos(U),V=Math.min(.61,10.41/p.bits),q=S+1.93*k,st=E+1.93*B,G=Number(_[L]),tt=z8[ha(p,L)],it=u===L,W=(G?.447:.133)+(it?.29:0);e(q,st,.051+W*.5,V,.624,W,it?U0:dr,!1,-U),e(q,st,.054+W,V*.81,.486,.034,G?tt:new rt(tt).multiplyScalar(.075),!0,-U),e(S+2.21*k,E+2.21*B,W+.08,V*.94,.051,.028,it?"#ffffff":tt,!0,-U),(it||G)&&a(as(q,st,.041),as(q,st,W+.16),tt,.68,L*.646,.34);let $=N0*(.25-(L+.5)/p.bits);o(S,E,.073,1.55,.104,tt,!0,$+.021,$+N0/p.bits-.021),it&&(o(S,E,.092,1.413,.05,"#ffffff",!0,$+.015,$+N0/p.bits-.015),i(as(S+k*1.06,E+B*1.06,.11),as(q,st,W+.197),.033,"#ffffff"));let ft=Math.min(.66,11.3/p.bits);s(q,st,ft,ft,{...M,key:{scalar:f,bit:L},caption:ha(p,L)+" bit "+(p.bits-1-L)+" \xB7 "+G},.05+W/2,W+.176)}let b=Math.max(.001,...m.map(Math.abs),...x.values.map(Math.abs)),w=n.cfg.attention==="MLA",A=w?1:2,C=p.width/A,R=Math.min(.91,4.21/C),P=L=>1.72+L*1.85+(w?.944:0),I=2.43;e(2.66,2.69,-.336,3.89,4.98,.811,Bf);for(let L=0;L<A;L++){let U=P(L);e(U,I,.096,1.78,4.52,.17,dr),e(U,I,.209,1.66,4.38,.11,Bf),l(w?"LATENT":L?"VALUE":"KEY",L?O0:cs,U,4.926,.22,1.73,.31);for(let k=0;k<C;k++){let B=L*C+k,V=B===f,q=I+((C-1)/2-k)*R,st=V?.735:.422;if(e(U,q,(st+.2)/2,1.65,R*.95,st-.2,V?U0:dr),V){e(U,q+R*.432,st+.034,1.64,.026,.044,la,!0),e(U,q-R*.432,st+.034,1.64,.026,.044,la,!0);let it=as(U-.82,q,st+.13),W=as(.73,q,st+.13);i(it,W,.03,la),a(it,W,la,.64,0,.37)}[m[B],x.values[B]].forEach((it,W)=>{let $=.036+1.33*Math.abs(it)/b,ft=q+(W?-.185:.185)*R;e(U-.749,ft,st+.057,.077,R*.249,.066,it<0?Vf:U0,it<0),e(U-.642+$/2,ft,st+.056,$,R*.28,.091,W?O0:cs,!0)});let tt=(w?"Latent":L?"Value":"Key")+" "+(k+1);s(U,q,1.66,R,{...M,key:{scalar:B,bit:-1},caption:tt+" \xB7 "+m[B].toFixed(4)+" \u2192 "+x.values[B].toFixed(4)},(st+.2)/2,st+.012)}}for(let L of[.72,4.59])e(L,2.72,.204,.106,4.96,.68,dr),e(L,2.72,.55,.03,4.89,.026,cs,!0);l(p.stride+" B / TOKEN",O0,2.645,.216,.926,2.93,.231)}var Ls=(...n)=>new F(...n),iu="#0d1c39",uo="#243b61",Hf="#060e22",su="#547597",z0="#5ed9ff",B8="#ce8aff",B0="#6cffd6",U3="#ffbe7a",N3=["#50f6e3","#66bcff","#c894ff","#ff84bd"];function O3(n,t,{box:e,beam:i,packet:s,hit:r},o,a,l){let{cache:c,store:h}=n.layers[t],u=!!c[0].latent,d=u?1:n.groups,p=P=>Math.floor(P*d/4),m=P=>.65+(P-(d-1)*.5)*x,x=d===4?1.56:d===2?2.39:3.07,g=m(0)-x/2,f=m(d-1)+x/2,_=h.pageSize*h.pages.length,y=n.cfg.layout==="Paged",v=.101,M=Math.min(.648,(3.88-v*(h.pages.length-1))/_),S=M*_+(h.pages.length-1)*v,E=.47+(3.88-S)*.5,T=E+S,b=f-g+1.67,w=.65-.72,A=T+.33;e(w,(T+E)/2,-.71,b,S+.44,.35,iu);for(let P of[-1,1]){let I=w+P*b*.5;e(I,T*.5,-.05,.156,T+.35,1.78,uo),e(I,T*.5,.848,.041,T+.33,.027,z0,!0),e(I,.05,-.084,.47,.125,2.06,uo),e(I,.08,.95,.36,.04,.028,z0,!0),i(Ls(I,1,-1),Ls(I*.31,1,-2.42),.105,uo,!1),s(Ls(I,1,-1),Ls(I*.31,1,-2.42),z0)}for(let P of[E-.106,T+.14])e(w,P,-.02,b,.22,1.65,uo),e(w,P,.812,b-.14,.024,.026,su,!0);for(let P=0;P<4;P++){let I=(P-1.5)*1.74+.38,L=N3[P],U=p(P),k=m(U),B=Ls(k,A-.04,.23),V=Ls(I,5.5,-.26);e(V.x,V.y,V.z,1.25,.55,.57,uo),e(V.x,V.y-.223,V.z+.297,1.14,.036,.026,L,!0),o("HEAD "+(P+1),L,V.x,V.y,V.z+.29,1.17,.32);let q=l<0||P===l,st=new rt(L).multiplyScalar(q?.86:.29);B.x+=((P+.5)%(4/d)-2/d)*.14,i(B,V,.073,Hf,!1);let G=Ls(0,0,.046);B.add(G),V.add(G),i(B,V,.037,st),q&&s(B,V,L,.52,.13*P),r(V.x,V.y,1.28,.55,{section:"KV cache",token:a,head:P,l:t,caption:"Head "+(P+1)+" \xB7 "+(u?"latent":"group "+(U+1))},V.z,.57)}let C=l<0?-1:p(l);for(let P=0;P<d;P++){let I=m(P),L=u?"LATENT \xB7 4":"K"+(P+1)+" / V"+(P+1);e(I,A,.24,x-.03,.53,.89,iu),o(L,P===C?B0:z0,I,A,.699,x-.08,.28),e(I,A+.23,.695,x-.16,.035,.02,P===C?B0:su,!0)}for(let P=0;P<h.pages.length;P++){let I=h.pageSize*M,L=T-P*(I+v)-I*.5,U=N3[P];e(w,L,-.458,b-.06,I,.077,Hf),y&&(e(w,L+I*.5+.022,.824,b-.14,.035,.032,U,!0),o("P"+(P+1),U,f+.55,L,.959,.47,.282),e(f+.498,L,.81,.73,.38,.27,uo));for(let k=0;k<h.pageSize;k++){let B=P*h.pageSize+k,V=L+((h.pageSize-1)/2-k)*M,q=B<h.count,st=(B+1).toString().padStart(2,"0")+"  "+(q?Array.from(n.tokens[B]).slice(0,12).join("")+(Array.from(n.tokens[B]).length>12?"\u2026":""):"FREE");o(st,q?B===a?B0:"#bccfed":su,g-.72,V,.86,1.33,Math.min(.31,M*.93));for(let G=0;G<d;G++){let tt=m(G),it=B===a&&(C<0||C===G),W=h.bits===32?1:h.bits===8?.72:.54,$=q?.62+(it?.26:0)+W*.076:.12;if(e(tt,V,$-W*.5,x-.052,M*.9,W,q?uo:iu),e(tt,V,$+.022,x-.133,M*.767,.041,Hf),!q){e(tt,V,$+.055,x-.32,.026,.022,su);continue}let ft=u?c[B].latent:[...c[B].K[G],...c[B].V[G]],mt=(x-.27)/(ft.length+(u?0:.53));if(ft.forEach((yt,$t)=>{let z=$t-(ft.length-1)*.5,Zt=tt+(z+(u?0:Math.sign(z)*.265))*mt,At=Math.abs(Math.tanh(yt)),Dt=new rt(u?U3:$t<4?z0:B8).multiplyScalar((it?1:.73)*(.133+At));e(Zt,V,$+.069,mt*.755,M*.535,.079,Dt,!0)}),it){for(let yt of[-1,1])e(tt,V+M*yt*.417,$+.092,x-.108,.023,.031,B0,!0);s(Ls(tt-x/2+.09,V-M*.417,$+.12),Ls(tt+x/2-.09,V-M*.417,$+.12),B0,.45,0,.44)}let Tt="Token "+(B+1)+" \xB7 "+(u?"latent":"KV "+(G+1))+" \xB7 "+h.stride+" B / token";r(tt,V,x-.026,M,{section:"KV cache",l:t,head:G*(4/d),token:B,caption:Tt+" \xB7 "+n.tokens[B]},$-W*.5,W+.23)}}}let R=n.cfg.attention+"   "+n.cfg.precision+"   "+h.count+"/"+_+"   "+h.bytes+" B";e(w,E-.31,.733,b-.19,.44,.294,iu),o(R,U3,w,E-.306,.887,Math.min(4.4,b-.36),.334)}function z3(n,t,e){if(!n.length)return[];let i=Math.ceil(n.length/3),s=-1/0,r,o,a,l;for(let c=1;c<=i;c++){let h=Math.floor(t/c),u=Math.floor(e/Math.ceil(i/c)),d=Math.max(5,Math.floor(.081*Math.min(h,u))),p=h-2*d,m=u-2*d;if(p<22||m<22)continue;let x=0;for(let g of n)x+=Math.log(Math.min(m/g.height,p/g.width));x>s&&(s=x,r=c,o=h,a=u,l=d)}if(!r)throw new Error("Label atlas is full");return n.map(({width:c,height:h},u)=>{let d=Math.floor(u/3),p=Math.min((o-2*l)/c,(a-2*l)/h);return{x:Math.floor(o*(d%r+.5)),y:Math.floor(a*(Math.floor(d/r)+.5)),width:c*p,height:h*p,channel:u%3,pad:l}})}function ru(n=1024){let t=document.createElement("canvas");t.width=1024,t.height=n;let e=t.getContext("2d"),i=document.createElement("canvas"),s=i.getContext("2d");i.width=i.height=1;let r=new Nr(t);r.anisotropy=4;let o=new he({uniforms:{letters:{value:r},pixelRatio:{value:new Ut},base:{value:new rt("#081422")}},vertexShader:`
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
    `}),a=[],l=[],c=[],h=[],u=null,d,p=new Map;function m(){c=[],a=[],l=[],h=[],p.clear()}function x(_,y,v,M,S,E,T,b="front"){_=String(_);let w=JSON.stringify([_,E,T]),A=p.get(w);A===void 0&&(p.set(w,A=c.length),c.push({text:_,width:E,height:T}));let C=new rt(y);for(let[R,P]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let I=E*R/2,L=T*P/2;if(b==="up")a.push(v+I,M,S-L);else if(b==="summit"){let U=.515*I-.636*L,k=-.857*I-.382*L;a.push(v+U,M+.671*L,S+k)}else b==="ramp"?a.push(v-L,M+I*.5,S-I*Math.sqrt(.75)):b==="left"?a.push(v,M+L,S+I):a.push(v+I,M+L,S);l.push(C.r,C.g,C.b),h.push(A,R,P)}}function g(){e.globalCompositeOperation="source-over",e.fillStyle="#000",e.fillRect(0,0,t.width,t.height),e.globalCompositeOperation="lighter";let _=M=>2*Math.ceil(M/2),y=Math.max(1,...d.map(M=>_(M.width))),v=Math.max(1,...d.map(M=>_(M.height)));i.width<y&&(i.width=y),i.height<v&&(i.height=v),s.textAlign="center",s.textBaseline="middle";for(let[M,{x:S,y:E,width:T,height:b,channel:w}]of d.entries()){let A=_(T),C=_(b),{text:R}=c[M],P=Math.max(1,Math.floor(b*.76)),I=k=>{s.font="600 "+k+"px monospace";let B=s.measureText(R);return{w:Math.max(B.width,B.actualBoundingBoxLeft+B.actualBoundingBoxRight,1),h:Math.max(B.actualBoundingBoxAscent+B.actualBoundingBoxDescent,1),x:.5*(B.actualBoundingBoxLeft-B.actualBoundingBoxRight),y:.5*(B.actualBoundingBoxAscent-B.actualBoundingBoxDescent)}},L=P,U=I(L);for(;L>1&&(U.w>T*.95||U.h>b*.92);)L=Math.max(1,Math.min(L-1,Math.floor(L*Math.min(T*.95/U.w,b*.92/U.h)))),U=I(L);s.globalCompositeOperation="source-over",s.clearRect(0,0,A,C),s.fillStyle="#fff",s.fillText(R,A*.5+U.x,C*.5+U.y),s.globalCompositeOperation="source-in",s.fillStyle=["#ff0000","#00ff00","#0000ff"][w],s.fillRect(0,0,A,C),e.drawImage(i,0,0,A,C,S-A*.5,E-C*.5,A,C)}r.needsUpdate=!0}function f(){let _=JSON.stringify(c);_!==u&&(d=z3(c,t.width,t.height),g(),u=_);let y=[],v=[],M=[];for(let b=0;b<h.length;b+=3){let{x:w,y:A,width:C,height:R,channel:P,pad:I}=d[h[b]];y.push((w+h[b+1]*C*.5)/t.width,1-(A-h[b+2]*R*.5)/t.height),v.push(h[b+1]*.5,h[b+2]*.5),M.push(+(P===0),+(P===1),+(P===2),I)}let S=new ge;S.setAttribute("position",new ee(a,3)),S.setAttribute("uv",new ee(y,2)),S.setAttribute("tile",new ee(M,4)),S.setAttribute("localFace",new ee(v,2)),S.setAttribute("ink",new ee(l,3));let E=new xe(S,o),T=new We;return E.onBeforeRender=b=>{b.getCurrentViewport(T),o.uniforms.pixelRatio.value.set(T.z/innerWidth,T.w/innerHeight)},E}return{begin:m,plaque:x,finish:f}}function Gf(n,t){let e=n.routing[n.expert],i=n.downWeights[t],s=0,r=0,o=0;return{terms:i.map((l,c)=>{let h=l*n.product[c]*e;return h>0?s+=h:r+=h,o=Math.max(o,Math.abs(h)),h}),plus:s,minus:r,route:e,peak:o,net:n.down[t]}}function B3(n,t){let e=n.down.map((r,o)=>Gf(n,o)),i=Math.max(1e-12,...e.flatMap(r=>[r.plus,-r.minus])),s=[];for(let[r,{terms:o,plus:a,minus:l}]of e.entries())for(let c of[-1,1]){let h=c>0?a:l;if(!h)continue;let u=c>0?Math.max(...o):Math.min(...o),d=o.indexOf(u),p=Math.abs(h)*2.54/i;s.push({channel:r,neuron:d,x:t+c*.527,y:.564+p*.5,z:(r-7.5)*.35,h:p,side:c,sum:h})}return s}var ua=(...n)=>new F(...n),ls="#25345c",Wf="#101e36",V3="#a4bfe3",V0="#46f7d4",Ds=Hi.map(([,,n])=>n);function H3(n,t,{box:e,hit:i,beam:s,packet:r,cylinder:o},a,l,c,h){let u=n.layers[t].rows[l],d=Math.max(0,c),p=h<0?_h(u,c):h,m=[];Hi.forEach(([,_],y)=>{let v=(y-1.5)*1.71,M=Ds[y],S=y===3?d:p;e(v,.21,0,1.57,.44,6.25,ls),e(v,.38,0,1.47,.22,6.15,Wf),e(v,.052,0,1.5,.04,6.3,M,!0);for(let E of[-1,1]){let T=v+E*.713;e(T,.45,0,.09,.22,6.08,ls),e(T,.564,0,.024,.014,6.06,M,!0);for(let b=0;b<16;b++)e(T,.565,(b-7.5)*.35,.084,.02,.024,b%4?M:V3,!0)}e(v,.39,3.109,1.62,.63,.144,ls),a(_.toUpperCase(),M,v,.41,3.184,1.58,.4);for(let E of Jm(u,y,S)){let{x:T,z:b,w,d:A,tip:C,base:R,active:P,strength:I,caption:L}=E,U=y===3?32+A:{neuron:A,index:d},k={section:"Feed-forward",l:t,head:0,token:l,key:U,caption:L};if(o(E,k),P){m.push(ua(T,C,b)),e(T,C+.07,b,.112,.135,.125,M,!0),i(T,C+.07,.112,.135,k,b,.125);for(let B of[-1,1]){let V=T+B*(w+.017);e(V,R+.035,b,.042,.096,.285,M,!0)}}(P||I>.46)&&r(ua(T-w,R,b),ua(T-w,C,b),M,.32+.19*I,A*.614,.27)}});for(let _ of B3(u,1.5*1.71)){let{channel:y,neuron:v,x:M,y:S,z:E,h:T,sum:b,side:w}=_,A=w>0?V0:"#ff4777",C={neuron:v,index:y},R=(w>0?"Positive":"Negative")+" \xB7 C"+(y+1)+" \xB7 "+b.toFixed(4)+" \xB7 N"+(v+1);e(M,S,E,.116,T,.177,ls),e(M,S,E,.075,T,.19,new rt(A).multiplyScalar(.66),!0),e(M,S+T*.5,E,.142,.045,.211,A,!0),i(M,S,.143,T+.05,{section:"Feed-forward",l:t,head:0,token:l,key:C,caption:R},E,.213)}let x=3.97;for(let _ of[-1,1]){let y=2.56*_;for(let v=0;v<4;v++){let M=(v-1.5)*.676,S=Ds[v];e(M,-1.16,y,.18,2.36,.2,ls),e(M,-1.16,y+_*.102,.033,2.36,.01,S,!0),e(M,-.22,y,.31,.45,.34,Wf),e(M,-.439,y,.34,.046,.35,S,!0)}e(0,-.016,y,5.8,.14,.46,ls)}let g=m.map((_,y)=>{let v=ua(_.x,x,_.z);s(_,v,.029,Ds[y]),y===0||y===1?r(_,v,Ds[y],.65,0):r(v,_,Ds[y],.65,-.65);let M={section:"Feed-forward",l:t,token:l,head:0,key:{neuron:p,index:d},caption:Hi[y][1]+" "+((y===3?d:p)+1)+" \xB7 "+u[Hi[y][0]][y===3?d:p].toFixed(4)};return e(v.x,v.y-.055,v.z,.246,.165,.221,ls),e(v.x,v.y-.027,v.z,.251,.067,.226,Ds[y],!0),e(v.x,v.y+.062,v.z,.117,.11,.12,"#ecfaff",!0),i(v.x,v.y,.264,.274,M,v.z,.24),v}),f=(_,y,v,M)=>{r(_,y,v,.6,-.34,.5,M);let S=new zr(_,_.clone().lerp(y,.5).add(ua(0,M,0)),y),E=_;for(let T=1;T<=20;T++){let b=S.getPoint(T/20);s(E,b,.028,v),E=b}};f(g[0],g[2],Ds[0],1.55),f(g[1],g[2],Ds[1],.47),f(g[2],g[3],Ds[3],1.12),u.routing.length>1&&u.routing.forEach((y,v)=>{let M=(v-1.5)*1.72,S=-3.16,E=u.expert===v,T="E"+(v+1)+" "+(y*100).toFixed(1)+"%",b=E?V0:V3;if(e(M,2.36,S,.056,4.04,.07,ls),e(M,4.48,S,1.61,1.25,.34,Wf),e(M,4.48-.42,S+.18,1.45,.123,.06,ls),e(M-1.45*(1-y)/2,4.48-.42,S+.22,y*1.45,.12,.04,b,!0),e(M,4.48+.573,S,1.61,.044,.41,E?V0:ls,E),a(T,b,M,4.48+.11,S+.178,1.52,.41),E){let w=ua(M,4.0200000000000005,S+.17);for(let A of[g[0],g[1]])s(w,A,.021,V0),r(w,A,V0,.62)}i(M,4.48,1.6,1.24,{section:"Feed-forward",l:t,token:l,head:0,caption:"Expert "+(v+1)+(E?" \xB7 routed":"")+" \xB7 "+(y*100).toFixed(2)+"%"},S,.42)})}var da="#25395b",W3="#101d34",H0="#456180",fa="#57f5cf",Xf="#ca9efe",G3="#5edaff",V8="#ff8cba",G0=Math.PI*2,_i=(...n)=>new F(...n);function H8(n){let t=[],e=[[],[]],i=[[],[]],s=[[],[]],r=[[],[]],o=[],a=[],l=new de,c=new Cn,h=_i(),u=_i(),d=new le,p=_i(0,0,1),m=new wn;function x(T,b,w,A,C,R,P,I,L=!1,U=0){let k=Number(L);l.compose(_i(b,w,A),U?.isQuaternion?U:c.setFromAxisAngle(p,U),_i(C,R,P)),d.getNormalMatrix(l);let B=new rt(I),V=T.attributes,q=T.index?.array,st=e[k].length/3;for(let G=0;G<(q?.length??V.position.count);G++)i[k].push(st+(q?q[G]:G));for(let G=0;G<V.position.count;G++)h.fromBufferAttribute(V.position,G).applyMatrix4(l),L||u.fromBufferAttribute(V.normal,G).applyNormalMatrix(d),e[k].push(h.x,h.y,h.z),L||r[k].push(u.x,u.y,u.z),s[k].push(B.r,B.g,B.b)}let g=(...T)=>x(m,...T),f=(T,b,w,A,C,R,P=!1,I=0,L=G0)=>{let U=Math.max(4,Math.ceil(84*(L-I)/G0)),k=new Xa(A-C,A,U,1,I,L-I);x(k,T,b,w,1,1,1,R,P),k.dispose()},_=(T,b,w,A,C,R)=>{let P=new Ha(A*.96,A,C,64);P.rotateX(Math.PI*.5),x(P,T,b,w,1,1,1,R),P.dispose()},y=_i(0,1,0);function v(T,b,w,A,C=!0){let R=b.clone().sub(T),P=R.length();P<1e-5||g((T.x+b.x)/2,(T.y+b.y)/2,(T.z+b.z)/2,w,P,w,A,C,c.setFromUnitVectors(y,R.normalize()))}function M(T,b,w,A=.8,C=0,R=.48,P=0){a.push([...T.toArray(),P?8:7,P||R,A,C,...new rt(w).toArray(),...b.toArray()])}function S(T,b,w,A=.31,C=0){let R=T.length-1,P=new rt(w).toArray();for(let I=0;I<R;I++){let L=T[I],U=T[I+1];v(L,U,b,w),A&&a.push([...L.toArray(),9,R,A,C-I/R,...P,...U.toArray()])}}return{box:g,beam:v,strand:S,packet:M,packets:a,dial:_,ring:f,hit:(T,b,w,A,C,R=0,P=.7)=>o.push({box:new Me().setFromCenterAndSize(_i(T,b,R),_i(w,A,P)),data:C}),zones:o,cylinder(T,b){t.push(T),o.push({cell:T,data:b})},finish(T,b){t.length&&T.add(zh(t,n)),m.dispose(),e.forEach((w,A)=>{let C=new ge;C.setAttribute("position",new ee(w,3)),C.setAttribute("color",new ee(s[A],3)),C.setIndex(i[A]),r[A].length&&C.setAttribute("normal",new ee(r[A],3)),T.add(new xe(C,b[A]))})}}}function G8(n,{box:t,dial:e,ring:i,hit:s},r){let o=n.tokens.length;n.tokens.forEach((a,l)=>{let{x:c,y:h,r:u,pitch:d}=b0(o,l),p=n.cfg.position==="RoPE"?fa:n.cfg.position==="None"?H0:G3;t(c,h*.5,-.07,.094,h,.13,da),t(c+.03,h*.5,.008,.025,h,.022,p,!0),e(c,h,.01,u,.18,W3),i(c,h,.105,u*.96,u*.095,da),i(c,h,.115,u*.932,.019,p,!0),i(c,h,.119,u*.825,.016,H0,!0);for(let f=0;f<24;f++){let _=f*G0/24,y=u*.777;t(c+y*Math.cos(_),h+y*Math.sin(_),.123,u*(f%6?.043:.128),.012,.012,f%6?H0:G3,!0,_)}if(n.cfg.position!=="Sinusoidal"){let f=n.cfg.position==="RoPE";si(4,l).forEach((y,v)=>{let M=f?y:0,S=f?v?Xf:fa:H0,E=ff(u,v);i(c,h,.133+v*.04,E,.016,H0),M!==0&&i(c,h,.14+v*.04,E,.025,S,!0,0,M%G0);let T=E*Math.cos(M),b=E*Math.sin(M);t(c+T/2,h+b/2,.157+v*.04,E,.021,.018,S,!0,M),i(c+T,h+b,.173+v*.04,.048,.047,S,!0)})}else n.offsets[l].forEach((f,_)=>{let y=_*G0/16,v=pf(u,f);t(c+Math.cos(y)*v/2,h+Math.sin(y)*v/2,.16,v,.032,.02,f<0?V8:fa,!0,y)});e(c,h,.22,.037,.07,da);let x=Array.from(a).slice(0,14).join("");r(l+1+" / "+x,p,c,h-u-.123,.129,d*.94,.21);let g=n.cfg.position==="RoPE"?" \xB7 "+si(4,l).join(" / ")+" rad":" \xB7 "+n.cfg.position;s(c,h-.109,d*.94,u*2+.25,{section:"Position",l:0,token:l,head:0,caption:a+g})})}function W8(n,t,{box:e,hit:i},s,r,o){let a=t?n.layers[t-1].rows[r].output:n.input[r],{pre:l}=n.layers[t].cache[r],h=1.44/Math.max(1,...a.map(Math.abs),...l.output.map(Math.abs));e(0,1.88,-.095,6.9,3.72,.25,W3);for(let d=0;d<9;d++)e(0,1.87+.36*(d-4),.04,6.57,.01,.012,d===4?"#929aba":"#26314d",!0);for(let d=0;d<16;d++){let p=(d-7.5)*.403;d===o&&(e(p,1.87,.061,.39,3.07,.018,"#283148",!0),e(p,.29,.129,.39,.045,.03,"#ffcc80",!0));for(let[m,x]of[a[d],l.output[d]].entries()){let g=h*x,f=p+(m?.077:-.077),_=m?fa:Xf;e(f,1.87+g/2,.112,.127,Math.max(.016,Math.abs(g)),.127,da),e(f,1.87+g/2,.185,.092,Math.max(.015,Math.abs(g)),.013,new rt(_).multiplyScalar(.61),!0),e(f,1.87+g,.16,.14,.026,.135,_,!0)}i(p,1.87,.395,3.45,{section:"Normalization",l:t,token:r,head:0,key:d,caption:"Channel "+(d+1)+" \xB7 "+a[d].toFixed(3)+" \u2192 "+l.output[d].toFixed(3)})}for(let d of[-1,1])e(d*3.44,1.87,0,.12,3.88,.41,da),e(d*3.44,1.87,.211,.034,3.84,.022,fa,!0),e(0,1.87+d*1.86,0,6.88,.117,.44,da);let u=n.cfg.norm==="LayerNorm";u&&e(0,1.87+l.mean*h,.27,6.4,.023,.03,"#ffbd60",!0),s("IN",Xf,-2.18,3.52,.17,.89,.23),s(n.cfg.norm,fa,-.75,3.52,.17,1.76,.23),s(u?"MEAN "+l.mean.toFixed(3):"RMS "+l.rms.toFixed(3),"#ffcc79",1.85,3.52,.17,2.34,.23)}function X3(n,t,e,i,s,r,o){let a=[new Ya({metalness:.56,roughness:.415,vertexColors:!0}),new Ji({vertexColors:!0})],l=null,c={query:-1,h:0,key:-1},h,u,d=[],p,m=0,x=0,g=0,f,_=-1,y=-1,v=-1,M=2.99;function S(){u&&(l=null,n.remove(u),t.packets(),u.traverse(C=>C.geometry?.dispose()),u=null,d=[])}function E(C){g=C,u.userData.instrument===4?(u.position.y=.62+s.getComponent(x),u.scale.set(1,Math.max(1e-4,C),1),u.visible=C>.012):u.scale.setScalar(Math.max(1e-4,C)),e.set(u.position.x,C,u.userData.instrument),t.refresh()}function T(){if(S(),![1,2,3,4,5,6,7,9,10,11,12,13,14].includes(m))return;if((m===11||m===12)&&!p.encoder){m=0,f=null,e.set(0,0,0);return}u=new Di,u.userData.instrument=m,u.userData.narrow=innerWidth/innerHeight<.76,u.rotation.y=m>=4?0:-Math.PI/2,m===14?(u.rotation.y=-Math.PI/2,u.position.set(u0(x),h0,0)):m===13?(u.rotation.y=-Math.PI/2,u.position.set(ri,na,0),u.add(o.build(p,!0))):m>=11?(u.position.set(-7.94+7*x,8.35,m===11?-11:-5.77),u.rotation.y=-Math.PI/2):m===1?u.position.set(-13,Gh,0):m===4?u.position.set(-7.97+x*7,3.74,0):m===6?u.position.set(-7.9+7*x,-3.45,7.63):m===9?u.position.set(2.65,-3.75,7.45):m===10?u.position.set(-3.5+7*x,-3.75,7.45):m===5?u.position.set(-8+7*x,-3.75,7.45):u.position.set(m===2?v0:(m===7?-4.7:-9.6)+x*7,m===7?5.86:m===2?_0:M,0);let C=H8(r);if(h??=ru(512),h.begin(),m===14)l=v3(p,x,C,h.plaque,i);else if(m===13)Ym(p,C,h.plaque);else if(m>=11)T3(p,x,C,h.plaque,c.query,c.h,c.key,m===12);else if(m===4)L3(p,x,C,h.plaque,i);else if(m===2)G8(p,C,h.plaque);else{let R={1:A3,3:W8,5:O3,6:D3,7:H3,9:k3,10:F3}[m];R(p,x,C,h.plaque,p.tokens[_]?_:p.tokens.length-1,y,v)}C.finish(u,a),C.packets.length&&t.packets(C.packets,u),u.add(h.finish()),n.add(u),d=C.zones,E(g)}function b(C,R=0,P=!1){[1,2,3,4,5,6,7,9,10,11,12,13,14].includes(C)||(C=0);let I=innerWidth/innerHeight<.76,L=m!==C||x!==R||(C===4||C>=11)&&u?.userData.narrow!==I;if(!C&&!u)return;m=C,C&&(x=R),C&&L&&(g=0,T());let U=C?1:0;P||matchMedia("(prefers-reduced-motion: reduce)").matches?(f=null,E(U),C||S()):f={from:g,to:U,start:performance.now()}}function w(C){if(!f)return;let R=_e.smoothstep(C-f.start,0,u.userData.instrument===4?1100:860);E(_e.lerp(f.from,f.to,R)),R>=1&&(f=null,m||S())}function A(C){if(!m||!u||g<.25)return;u.updateMatrixWorld();let R=C.clone().applyMatrix4(u.matrixWorld.clone().invert()),P=_i(),I=null,L=1/0;for(let U of d){if(U.resolve){let B=U.resolve(R);if(!B)return;let V=new Me(_i(-3.645,-3.645,-.47),_i(3.645,3.645,.67));return{...B,dial:!0,box:V.applyMatrix4(u.matrixWorld)}}let k=U.cell?ia(U.cell,R):R.intersectBox(U.box,P)?P.distanceTo(R.origin):1/0;k<L&&(I=m===2?{...U.data,dial:!0,box:U.box.clone().applyMatrix4(u.matrixWorld)}:U.data,L=k)}return I}return{set:b,animate:w,pick:A,subject(){if(!m||!u)return;let C=[];for(let{geometry:R}of u.children){if(!R?.attributes.position.count)continue;R.boundingBox||R.computeBoundingBox();let{min:P,max:I}=R.boundingBox;for(let L of[P.x,I.x])for(let U of[P.y,I.y])for(let k of[P.z,I.z])C.push(_i(L,U,k).applyQuaternion(u.quaternion).add(u.position))}return C},delay(C){f&&(f.start+=C)},source(C,R,P){C===c.query&&R===c.h&&P===c.key||(c={query:C,h:R,key:P},m>=11&&T())},previewScore(C){l&&(l.preview=C)},score:()=>m===14?l:null,edge(){(m===4||m===14)&&T()},channel(C=-1,R=-1,P=-1){_===C&&y===R&&v===P||(v=P,_=C,y=R,(m===1||m>=3&&m!==4&&m<11)&&T())},load(C){p=C,m&&T()}}}function q3(n,t,e){let i=n.index.setUsage(es),s=i.array.slice(),r=i.array;return(o,a)=>{let l=0;for(let c of t){let{bounds:h,offset:u,plane:d}=c;if(!o.intersectsBox(h))continue;let{min:p,max:m}=h;for(let x=0;x<3;x++){if(d>=0&&x!==d)continue;let g=x===0?"x":x===1?"y":"z",f=u+(d<0?x*12:0),_=a[g]>m[g]?f:a[g]<p[g]?f+6:-1;if(Math.min(Math.abs(a[g]-p[g]),Math.abs(a[g]-m[g]))<.085){for(let y=0;y<12;y++)r[l++]=s[f+y];continue}if(!(_<0))for(let y=0;y<6;y++)r[l++]=s[_+y]}}e&&(l=e(o,a,r,l)),n.setDrawRange(0,l),l&&(i.clearUpdateRanges(),i.addUpdateRange(0,l),i.needsUpdate=!0)}}function Y3(n,t,e,i,s){let r=n.index.setUsage(es),o=r.array.slice();r.array=o;let a=new Me;return(l,c,h)=>{s.value=h;let u=l.planes[5],d=u.normal,p=0;for(let m of t){if(!i(m.data))continue;if(a.copy(m.bounds),m.bank>=0){let g=e.getComponent(m.bank);a.max.y+=g,m.data?.stem||(a.min.y+=g)}if(!l.intersectsBox(a))continue;let x=m.range;if(m.options.length){let{min:g,max:f}=a,_=u.constant+d.x*(d.x>0?g.x:f.x)+d.y*(d.y>0?g.y:f.y)+d.z*(d.z>0?g.z:f.z);for(let y of m.options){if(y.limit>_*h)break;x=y.indices}}o.set(x,p),p+=x.length}n.setDrawRange(0,p),p&&(r.clearUpdateRanges(),r.addUpdateRange(0,p),r.needsUpdate=!0)}}function K3(n,{V:t,box:e,led:i,base:s,arch:r,glow:o,path:a,plaque:l,seed:c,zone:h,facadeGlass:u}){let d="#ffb44a",p="#ffdb83",m="#191e34",{ranking:x}=n;s(14.04,4.45,d),r(11.98,d);let g=Ph;x.forEach(({token:f,p:_},y)=>{let v=Bi(y,x.length),{height:M,x:S,z:E}=ss(y,x,n.heightScale),T=g+M,b=_/x[0].p,w=new rt(p).multiplyScalar(.55+.45*Math.sqrt(b));h("Output",2,S,(T-2.5)/2,E,.85,T+3.24,1.06,0,n.tokens.length-1,f+" \xB7 "+(_>0&&_<5e-5?"<0.01":(_*100).toFixed(2))+"%",y);let A=new rt(d).multiplyScalar(.58);e(S,-2.645,E,.83,.43,1.075,m),i(S,-2.46,E,.89,.026,1.085,A),e(S,-2.405,E,.806,.07,.982,"#45516e"),M>1e-4&&e(S,g+M/2,E,.702,M,.89,new rt(b,y/19,0),u);for(let C of[-1,1])i(S+.425,-2.63,E+C*.36,.01,.125,.035,w),i(S+C*.35,T+.068,E,.023,.035,.884,w);e(S,T+.038,E,.79,.079,1.01,"#574857"),e(S,T+.092,E,.724,.067,.909,"#141c30"),i(S,T+.087,E,.748,.016,.967,w),l(f,"#fff0d1",S+.037,T+.249,E+.011,.98,.34,"summit"),o(S,T+.16,E,y<3?1.82:.58,d),c(S+.375,g,E,2,M,.28+.11*b,p),a(C=>Ih({x:S,z:E},v,C,t()),8,.013+.033*b,w)})}function Z3(n){let t=new Ut(-1,-1),e=new he({side:Yn,uniforms:{selection:{value:n},activeTile:{value:t}},vertexShader:`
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
      }`}),i;function s(o,a=!1){let l=[],c=[],h=[],u=[];i=o.layers.map(p=>p.rows),a||i.forEach((p,m)=>{let x=1.47/p.length;p.forEach(({heads:g},f)=>g[0].weights.forEach((_,y)=>{let v=-9.6+7*m+1.84+x*(y-(p.length-1)/2),M=2.01-x*(f-(p.length-1)/2),S=l.length/3;for(let[E,T]of[[-1,-1],[1,-1],[1,1],[-1,1]])l.push(v+E*.405*x,M+T*.405*x,3.55),c.push(f,y,m),h.push(...g.map(b=>b.weights[y]));u.push(S,S+1,S+2,S,S+2,S+3)}))});for(let{rank:p,d:m,value:x,y:g,z:f,fraction:_,threshold:y}of Eh(o)){let v=l.length/3;for(let[M,S]of[[-1,-1],[1,-1],[1,1],[-1,1]])a?l.push(f+M*.132,g+S*.132,.061):l.push(ri,g+S*.132,f+M*.132),c.push(m,p,-1),h.push(Math.sign(x)*_,y,M,S);u.push(v,v+1,v+2,v,v+2,v+3)}let d=new ge;for(let[p,m,x]of[["position",l,3],["cell",c,3],["weights",h,4]])d.setAttribute(p,new ee(m,x));return d.setIndex(u),new xe(d,e)}function r(o,a){let l=i[o],c=Math.floor((n.x-1)/4)===o?(n.x-1)%4:0,h=m=>Math.max(0,Math.min(l.length-1,Math.floor((.5+m/1.47)*l.length))),u=h(a.x-(-9.6+7*o+1.84)),d=h(2.01-a.y),p=l[d].heads[c].weights[u];return{section:"Attention",l:o,head:c,token:d,key:u,caption:"Q"+(d+1)+" \u2192 K"+(u+1)+" \xB7 "+(p?(p*100).toFixed(2)+"%":"Masked")}}return{build:s,cellAt:r,mark:(o,a)=>t.set(o,a)}}var ou=[.0025,.005,.0075,.01,.015,.02,.03,.04,.06,.08],X8=ou.map(n=>n*n);function j3(n,t,e,i,s){if(e-t<2)return[];let r=new Uint8Array(e-t),o=n[t].clone(),a=o.clone(),l=0;function c(d,p,m){a.subVectors(n[d],p);let x=m>0?Math.max(0,Math.min(1,a.dot(o)/m)):0;return a.addScaledVector(o,-x)}function h(d,p,m){if(p-d<=1)return;let x=n[d],g=o.subVectors(n[p],x).lengthSq(),f=-1,_;for(let v=d+1;v<p;v++){let M=c(v,x,g).lengthSq();M>f&&(f=M,_=v)}let y=0;for(;y<m&&f>X8[y];)y++;r[_-t]=y,l|=1<<y,h(d,_,y),h(_,p,y)}h(t,e,ou.length);let u=[];for(let d=0;d<ou.length;d++){if(!(l&1<<d))continue;let p=ou[d],m=[],x=t;for(let g=t+1;g<=e;g++){if(g<e&&r[g-t]<=d)continue;let f=i+2*x,_=i+2*g;if(m.push(f,f+1,_,_,f+1,_+1),g>x+1){let y=n[x],v=o.subVectors(n[g],y).lengthSq();for(let M=x+1;M<g;M++)r[M-t]===d&&s(M,c(M,y,v),p)}x=g}u.push({limit:p,indices:new Uint32Array(m)})}return u}function J3(n,t,e,i){let s={value:0},r=new he({defines:i?{CURVE_DETAIL:1}:{},side:Yn,uniforms:{rowScope:e,tolerance:s,selection:{value:n},rise:{value:t}},vertexShader:`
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
      }`}),o=[],a=[],l=[],c=[],h=[],u=[],d=[];function p(E){if(!E)return!0;let{l:T,head:b,token:w,stem:A}=E,C=Math.floor((n.x-1)/4)===T;if(C&&n.x!==T*4+b+1)return!1;if(A)return!0;let R=C&&n.y>=0?n.y:e.value;return R<0||w===R}let m=[],x=[],g=new F;function f(E,T,b,w,A=null,C=null){let R=Array.from({length:T+1},(V,q)=>E(q/T));if(C){let V=new Me().setFromPoints(R).expandByScalar(1.4);a.push({points:R,width:b,bounds:V,bridge:C})}let P=new rt(w),I=l.length/3,L=(V,q,st)=>{let G=(I+2*V)*4;for(let tt of[G,G+4])x[tt]=q.x,x[tt+1]=q.y,x[tt+2]=q.z,x[tt+3]=st};if(i)for(let V=0;V<R.length;V++)x.push(0,0,0,0,0,0,0,0);let U=T>=64?12:T>=20?10:T,k=d.length;for(let V=0;V<T;V+=U){let q=Math.min(T,V+U);m.push({options:i?j3(R,V,q,I,L):[],bounds:new Me().setFromPoints(R.slice(V,q+1)).expandByScalar(.18),bank:A?.l??-1,data:A,offset:k+V*6,count:(q-V)*6})}let B=A?A.l*4+A.head+1:0;A&&!A.stem&&o.push({data:A,points:R,width:b,id:B});for(let V=0;V<=T;V++){let q=l.length/3,st=R[V];g.subVectors(R[Math.min(V+1,T)],R[Math.max(0,V-1)]).normalize();for(let G of[-1,1])l.push(st.x,st.y,st.z),c.push(g.x,g.y,g.z),u.push(b*G,A?.stem?-B:B,A?.token??-1,A?.stem?V/T:A?.key??-1),h.push(P.r,P.g,P.b);V&&d.push(q-2,q-1,q,q,q-1,q+1)}}function _(E){let T=new ge;for(let[b,w,A]of[["position",l,3],["axis",c,3],["hue",h,3],["edge",u,4]])T.setAttribute(b,new ee(w,A));if(T.setIndex(d),E){for(let b of m)b.range=T.index.array.subarray(b.offset,b.offset+b.count);T.setAttribute("chord",new ee(x,4)),E.push(Y3(T,m,t,p,s))}return m=[],x=[],T.computeBoundingSphere(),T.boundingSphere.radius+=4,l=[],c=[],h=[],u=[],d=[],new xe(T,r)}let y=new F,v=new F;function M(E,T,b,w,A){let C=null;for(let{points:R,width:P,id:I,data:L}of o)if(!(L.l!==A||!p(L)))for(let U=1;U<R.length;U++){let k=E.distanceSqToSegment(R[U-1],R[U],y),B=v.subVectors(y,E.origin).dot(E.direction);B>T&&B<b&&B<w&&k<(P*.55+B*3.2/innerHeight)**2&&(C={...L,d:B},w=B)}return C}function S(E,T,b,w){let A=null,C=1/0,R=null;for(let{points:P,bounds:I,width:L,bridge:U}of a)if(E.intersectsBox(I)){if(U.peak){let k=.025281-E.distanceSqToPoint(U.peak);if(k>=0){let B=v.subVectors(U.peak,E.origin).dot(E.direction)-Math.sqrt(k);B>=T&&B<b&&B<w&&(R=U,w=B)}}if(!R)for(let k=1;k<P.length;k++){let B=E.distanceSqToSegment(P[k-1],P[k],y),V=v.subVectors(y,E.origin).dot(E.direction);if(V<T||V>b||V>w+.05)continue;let q=L*.5+V*2.1/innerHeight;if(B>q*q)continue;let st=B/(V*V);st>=C||(A=U.segments?U.segments[k]:U,C=st)}}return R??A}return{crossHit:S,visible:p,begin(){o=[],a=[]},path:f,finish:_,intersect:M,line(E,T,b,w){f(A=>A===0?E:T,1,b,w)}}}var X0=n=>Math.min(.713,4.05/n),q0=(n,t)=>-11+(n-(t-1)/2)*Math.min(.86,5/t),Y0=2.399;function $3({encoder:n,tokens:t}){let e=n.tokens.length,i=Sh(n,s=>q0(s,e),Y0,X0(e));return i.forEach(({cells:s},r)=>{for(let o of s)o.caption="Source "+(r+1)+" \xB7 "+o.caption,o.section="Source input",o.key={query:r,channel:o.d},o.token=t.length-1}),i}var Yf=new rt("#ffc066"),q8=new rt("#ff507d"),ks=11.3,Mi=7.011,bi=.857,pa=1.056,Kf=.308,K0=n=>6.425-Kf*n,Fs=(...n)=>new F(...n),au=(n,...t)=>new Me().setFromCenterAndSize(n,Fs(...t)),qf=[[-1,-1],[1,-1],[1,1],[-1,1]];function Q3({encoder:n,tokens:t}){let e=n.tokens.length,i=X0(e),s=Math.max(...n.context.flat().map(Math.abs),1e-10);return n.context.map((r,o)=>{let a=q0(o,e),l=n.tokens[o],c=t.length-1,h="Memory "+(o+1)+" \xB7 "+l,u={section:"Cross-attention",head:0,l:0,token:c,caption:h,key:{query:c,key:o}},d=r.map((f,_)=>{let y=ks+(Math.floor(_/4)-1.5)*.381,v=(_%4-1.5)*.213*i,M=Fs(y,Mi,a+v);return{...u,p:M,value:f,d:_,energy:Math.abs(f)/s,tint:f<0?q8:Yf,box:au(M,.377,.01,.211*i),caption:h+" \xB7 C"+(_+1)+" \xB7 "+f.toFixed(5),key:{...u.key,channel:_}}}),p=[-1,1].map(f=>d.map(_=>({..._,box:au(Fs(ks,K0(_.d),a+f*.5*i),1.42,Kf,.008)}))),m=au(Fs(ks,.5*(pa+Mi),a),2*bi,Mi-pa,i);function x(f){let _=f.x-ks,y=(f.z-a)/i;if(f.y>=Mi-1e-5){let v=Math.floor(_/.381+2),M=Math.floor(y/.213+2);if(v>=0&&v<4&&M>=0&&M<4)return d[4*v+M]}if(Math.abs(y)>.4999&&Math.abs(_)<.71){let v=Math.round((K0(0)-f.y)/Kf);if(v>=0&&v<16)return p[y>0?1:0][v]}return u}let g={box:au(Fs(ks,Mi,a),2*bi,1e-5,Math.min(.86,5/e)),resolve:x,caption:h};return{z:a,depth:i,cells:d,box:m,rim:g,resolve:x,caption:h}})}function tg({cells:n,z:t,depth:e},i){let s=ks,r=e*.5-.008,o=Math.min(.094,r*.48),a=[[bi,r-o],[bi-o,r],[-bi+o,r],[-bi,r-o],[-bi,-r+o],[-bi+o,-r],[bi-o,-r],[bi,-r+o]];for(let l=0;l<8;l++){let c=a[l],h=a[(l+1)%8],u=[[c,pa],[c,Mi-.008],[h,Mi-.008],[h,pa]],d=Math.hypot(c[0]-h[0],c[1]-h[1]);i(u.map(([[p,m],x])=>Fs(s+p,x,t+m)),u.map(([p,m])=>[p===c?0:d,m,d,9]),Yf)}for(let l of[pa,Mi-.008]){let c=l===pa?a:a.slice().reverse();i(c.map(([h,u])=>Fs(s+h,l,t+u)),c.map(([h,u])=>[u,h,r,6]),Yf)}for(let l of n){let c=qf.map(([h,u])=>[h,u,l.energy,7]);i(qf.map(([h,u])=>Fs(l.p.x+.18*h,Mi,l.p.z-.1*e*u)),c,l.tint);for(let h of[-1,1])i(qf.map(([u,d])=>Fs(s+h*.71*u,K0(l.d)+.154*d,t+h*e*.5)),c,l.tint)}}var Zf=n=>n.reduce((t,e,i)=>Math.abs(e)>Math.abs(n[t])?i:t,0),fr=(n,t)=>-9.6+n*7+3.655+t*.424;function eg(n,t,e){let i=[],r=n.downWeights.map(c=>c.map((h,u)=>h*n.product[u]*n.routing[n.expert])),o=r.map(Zf),a=Zf(r.map((c,h)=>c[o[h]])),l=o[a];for(let c of[2,3]){let h=c===3,u=h?n.down:n.product,d=Math.max(...u.map(Math.abs),1e-10);u.forEach((p,m)=>{let x=fr(t,h?4:m%4),g=-11+(h?m-7.5:Math.floor(m/4)-3.5)*(h?.326:.652),f=1.524,_=Math.abs(p)/d,y=.52+2.25*_,v={query:e,neuron:h?o[m]:m,index:h?m:Zf(r.map(M=>M[m]))};i.push({l:t,b:c,d:m,x,y:f+y*.5,z:g,base:f,h:y,tip:f+y,side:1,w:.194,depth:h?.151:.284,strength:_,value:p,key:v,tint:h?"#ffae66":"#46efc1",active:m===(h?a:l),caption:"Source "+(e+1)+(h?" \xB7 Down ":" \xB7 SiLU \xD7 Up ")+(m+1)+" \xB7 "+p.toFixed(4)})})}return i}var pr=(...n)=>new F(...n),ng=n=>pr(n.x,n.tip,n.z),cu=n=>pr(n.x,4.58,n.z);function jf(n,t){return ai(cu(n),cu(t),.195)}var Jf=n=>.15+1.29*n;function ig(n,t,e){let i=[],[s,r]=e.filter(l=>l.active),o=n.routing.length>1;if(o){let l=n.expert,c=fr(t,l),h=n.routing[l];i.push(Kn({b:4,d:l,active:!0,tint:"#ffc066"},h,ai(pr(c,1.433+Jf(h),-8.12),pr(c,1.433,-8.12)),0,.12,3))}for(let l of e){let{x:c,z:h,base:u,tip:d,d:p}=l,m=l.b===2,x=h+.974*l.depth,g=pr(c,u+.28,x);if(m)for(let _ of[0,1]){let y=c+(_?1:-1)*.159,v=pr(y,u+.025,h+.245),M=pr(y,u+.188,h+.245),[S,,E]=Hi[_],T=n[S][p],b={b:_,tint:E,d:p,active:l.active};i.push(Kn(b,T,ai(v,M),o?.12:0,.225)),i.push(Kn(b,_?T:T/(1+Math.exp(-T)),ai(M,g,0,.039),.225,.367,4))}let f=(_,y=pr())=>{let v=(m?_:1-_)*1.25;return y.set(c,g.y+(d-g.y)*Math.min(1,v),h+(x-h)*Math.min(1,5-4*v))};i.push(Kn(l,l.value,f,m?.367:.836,m?.555:1))}let a=s.value*n.downWeights[r.d][s.d]*n.routing[n.expert];return i.push(Kn(s,s.value,ai(ng(s),cu(s)),.555,.613,1)),i.push(Kn(s,a,jf(s,r),.613,.78,2)),i.push(Kn(r,r.value,ai(cu(r),ng(r)),.78,.836,1)),i}var Z0="#223958",hu="#294966",ma="#0a172c",In="#46f7dd",sg="#8ccaff",li="#ffc066",Xi=(n,t)=>new rt(n).multiplyScalar(t),Y8=(n,t)=>Xi(t,.12+.78*Math.abs(Math.tanh(n))),$f=n=>n.indexOf(Math.max(...n));function rg(n,{V:t,chambers:e,boxes:i,sourcePipes:s,frames:r,orb:o,glass:a,box:l,led:c,glow:h,line:u,path:d,plaque:p,zone:m,seed:x,register:g,colors:f}){let{encoder:_}=n,y=_.tokens.length,v=C=>q0(C,y),M=X0(y),S=n.tokens.length-1,E=(C,R,P,I)=>u(t(...C),t(...R),P,I);function T(C,R,P){l(C,.58,-11,R,.51,6.85,ma),l(C,.91,-11,R-.24,.175,6.656,Z0),l(C,.254,-11,R-.48,.168,6.285,hu);for(let I of[-1,1]){let L=-11+3.44*I;c(C,.423,L,R-.054,.044,.048,Xi(P,.54)),c(C,.844,L-.107*I,R-.26,.028,.048,P);for(let U of[-1,1]){let k=C+R*.351*U,B=-11+2.663*I;l(k,-2.04,B,R*.19,4.5,.963,ma),l(k,-.352,B,R*.233,.854,1.3,Z0),l(k,-4.089,B,R*.25,.634,1.4,hu),c(k,-.716,B,R*.241,.052,1.32,Xi(P,.4)),c(k,-3.899,B,R*.253,.062,1.41,Xi(P,.4));for(let V of[-1,1])c(k+V*R*.062,-2.372,B+I*.49,.033,2.28,.025,Xi(P,.26))}for(let U=0;U<4;U++)c(C+(U-1.5)*R*.2,1.009,L-I*.35,R*.165,.019,.063,Xi(P,.42))}}function b(C,R){r.add(C,R,3.602,-11,.891),l(C,3.602,-11,.032,4.96,5.9,R,a);for(let P of[-1,1])h(C,5.93,-11+P*2.78,1.63,R)}T(-12.847,3.64,In),T(11.31,2.405,li),b(-10.696,In),b(10.18,li);let w=$3(n),A=Q3(n);for(let C=0;C<y;C++){let R=v(C),P=_.tokens[C],I=Array.from(P).slice(0,14).join("");wh(w[C],r.facet),i.push(w[C]),p(I,In,-13,Y0+.728,R,2.2,M-.121,"up"),h(-13,Y0+.878,R,1.49,In,v(1)-v(0),y),tg(A[C],r.facet),i.push(A[C].rim,A[C]),l(-13,1.467,R,2.834,.27,M,Z0),c(-13,1.63,R,2.722,.035,.65*M,Xi(In,.62)),h(11.3,7.022,R,1.091,li,v(1)-v(0),y);let L=[t(-12.579,3.068,R)];for(let U=0;U<3;U++){let k=-9.6+7*U;L.push(t(k+3.3,3.068,R),t(k+3.397,1.278,R),t(k+5.609,1.278,R),t(k+5.73,3.068,R))}L.push(t(10.421,3.068,R));for(let U=1;U<L.length;U++)u(L[U-1],L[U],.034,In);for(let U=0;U<9;U++)x(0,3.098,R,-4,0,.119+.006*U,U%2?In:sg);m("Encoder",0,-13,Y0,R,2.738,1.458,M,0,S,"Source "+(C+1)+" \xB7 "+P,-1,{query:C,key:$f(_.layers[0].rows[C].heads[0].weights)})}p("SOURCE",In,-12.844,.631,-7.56,2.92,.348),p("MEMORY",li,11.31,.631,-7.56,2.116,.339);for(let C of[-1,1])for(let R=0;R<3;R++){let P=3.266+R*.126,I=R===1?"#d1fff4":In;d(L=>t(-10.2+21*L,P+.11*Math.sin(12*Math.PI*L),-11+C*(2.67+.81*Math.sin(6*Math.PI*L)**2)),144,R===1?.052:.031,I);for(let L=0;L<11;L++)x(0,P,C,-3,0,.123+R*.011,I)}return _.layers.forEach(({rows:C},R)=>{let P=-9.6+7*R;T(P+2.91,6.7,In),b(P,In),b(P+3.25,sg),p("ENCODER 0"+(R+1),In,P+2.91,.63,-7.56,3.8,.358);let I=C.at(-1);l(P+1.58,2.495,-11,2.666,.639,5.92,ma),l(P+1.58,2.164,-11,2.79,.136,6.026,Z0),c(P+1.58,2.064,-11,2.74,.052,5.92,In);for(let G=0;G<4;G++){let tt=P+.626+G*.645,it=f[G];l(tt,2.935,-11,.61,.267,6,hu),c(tt,3.074,-11,.526,.044,5.94,Xi(it,.48));for(let $=0;$<y;$++){let ft=v($);c(tt,3.156,ft,.286,.118,M*.485,it),c(tt,3.201,ft,.126,.103,M*.314,"#ceffff")}for(let $=0;$<4;$++)c(tt,2.739-$*.136,-8.015,.542,.087,.053,Y8(I.heads[G].value[$],it));for(let $ of y===1?[0]:[0,y-1])C[$].heads[G].weights.forEach((mt,Tt)=>{let yt=v(Tt),$t=v($),z=.38+Math.sqrt(mt)*.7,Zt=Xi(it,z),At=xm(tt,yt,$t);g("encoder",R,G,$,Tt,mt,it,At),d(At,20,.019+.115*mt,Zt),x(tt,3.226,yt,-1,$t,.42+.35*mt,Zt)});h(tt,3.55,-11,3.42,it);let W=G%2?y-1:0;m("Encoder",R,tt,4.411,-11,.639,4.41,6.14,G,S,"Encoder "+(R+1)+" \xB7 H"+(G+1),-1,{query:W,key:$f(C[W].heads[G].weights)})}let L=eg(I,R,y-1);e.push(...L),s[R]=ig(I,R,L);let U=fr(R,2);l(U,1.213,-11,2.117,.426,5.57,Z0),c(U,1.203,-8.206,2.03,.052,.039,In);for(let G=0;G<5;G++){let tt=fr(R,G);l(tt,1.475,-11,.399,.098,5.25,ma),c(tt,1.449,-11,.405,.024,5.28,G===4?li:In)}for(let G of L){let{x:tt,y:it,z:W,h:$,w:ft,depth:mt,base:Tt,active:yt,strength:$t,key:z,caption:Zt,tint:At}=G;m("Encoder MLP",R,tt,it,W,2*ft,$,2*mt,0,S,Zt,-1,z,Dt=>ia(G,Dt)),(yt||$t>.28)&&x(tt-ft,Tt,W,-9,$,.29+$t*.16,At)}let[k,B]=L.filter(G=>G.active),V=I.product[k.d]*I.downWeights[B.d][k.d]*I.routing[I.expert],q={section:"Encoder MLP",l:R,head:0,token:S,key:k.key,caption:"N"+(k.d+1)+" \u2192 C"+(B.d+1)+" \xB7 "+V.toFixed(4)};for(let G of[k,B]){let tt=4.58-G.tip;c(G.x,G.tip+.5*tt,G.z,.048,tt,.048,G.tint),c(G.x,4.58,G.z,.149,.125,.135,G.tint),h(G.x,G.tip,G.z,1.74,G.tint)}d(jf(k,B),18,.036,li,null,q);for(let G=0;G<4;G++){let tt=fr(R,G),it=I.routing[G];if(I.routing.length===1){G===1&&p("SiLU \xD7 Up",In,U-.212,1.332,-8.192,1.535,.183);continue}let W=Jf(it),$=1.433+W*.5,ft=I.expert===G?li:"#688aa4";l(tt,$,-8.24,.36,W,.173,ma),c(tt,$,-8.143,.274,W,.027,ft),c(tt,$+W*.5,-8.24,.365,.059,.176,ft),p("E"+(G+1),ft,tt,1.333,-8.192,.394,.167),m("Encoder MLP",R,tt,$,-8.222,.365,W+.061,.213,0,S,"Expert "+(G+1)+(I.expert===G?" \xB7 routed":"")+" \xB7 "+(100*it).toFixed(2)+"%",-1,k.key)}p("\u2193",li,fr(R,4),1.334,-8.192,.32,.17),n.layers[R].rows.at(-1).cross.heads.forEach(({weights:G},tt)=>{let it=P+.52+tt*.77,W=f[tt];l(it,2.731,-7.1,.668,2.51,.62,ma),l(it,2.92,-7.1,.611,1.684,.67,hu),c(it,3,-6.749,.316,1.58,.05,W),c(it,4.011,-7.1,.639,.064,.599,li),x(11.29,4.069,-7.1,-2,it,.229+.018*tt,li);let $=$f(G),ft=mt=>"Cross "+(R+1)+" \xB7 H"+(tt+1)+" \u2192 K"+(mt+1);m("Cross-attention",R,it,2.77,-7.1,.69,2.63,.67,tt,S,ft($),-1,{query:S,key:$}),G.forEach((mt,Tt)=>{let yt=(Tt-(y-1)/2)*.61/y;x(it,4.09,-7.1,5,mt,.28+.47*mt,W,0,yt);let $t=ym(it,yt,mt);g("cross",R,tt,S,Tt,mt,W,$t);let z=Tt===$?$t(15/24):null;z&&(o(z.x,z.y,z.z,.159,Xi(W,1.64)),h(z.x,z.y,z.z,1.64,W)),d($t,24,.021+.094*mt,Xi(W,.48+.69*Math.sqrt(mt)),null,{section:"Cross-attention",peak:z,l:R,head:tt,token:S,caption:ft(Tt)+" \xB7 "+(mt*100).toFixed(2)+"%",key:{query:S,key:Tt}})})}),p("CROSS",li,P+1.638,1.78,-6.706,2.582,.337)}),E([11.3,4.069,-7.93],[11.3,4.069,-7.1],.086,li),E([11.3,4.069,-7.1],[-9.15,4.069,-7.1],.067,li),{source:!0,slots:w,selection:{t:-1,d:0},offsets:_.offsets,storage:A}}var uu=new F,fo=(n,t,e)=>n+(t-n)*e,og=ks-bi-.031;function K8(n,t,e,i,s=new F){let r=K0(t.d),o=n.depth*.5+.012,a=n.z+e*o,l=ks-e*.71*.77,c=l+e*.71*1.54*t.energy;if(i<.2){let h=i/.2;return s.set(og,fo(3.068,r,h),fo(n.z,a,h))}if(i<.34)return s.set(fo(og,l,(i-.2)/.14),r,a);if(i<.56)return s.set(fo(l,c,(i-.34)/.22),r,a);if(i<.85){let h=(i-.56)/.29;return s.set(fo(c,t.p.x,h),fo(r,Mi+.025,h),a)}return s.set(t.p.x,Mi+.025,fo(a,t.p.z,(i-.85)/.15))}function ag({step:n,phase:t},e,i){if(!n.source||!n.memory||t<=0||t>=1)return 0;let s=e.storage,r=0;for(let o=0;o<s.length;o++){let a=s[o];for(let l of a.cells){let c=n.values[o][l.d];if(!c)continue;let h=t*1.063-l.d%4*.021;if(h<=0||h>=1)continue;let u=Math.min(1,h*14,(1-h)*14)*Math.sqrt(l.energy);for(let d=-1;d<=1;d+=2)for(let p=0;p<tn;p++){let m=p/(tn-1),x=h-.07*m;if(x<0)break;K8(a,l,d,x,uu);let g=u*(1-.85*m)**2*(x<.2?.42:.85);i[r++]=uu.x,i[r++]=uu.y,i[r++]=uu.z,i[r++]=-8,i[r++]=(.24+.168*Math.sqrt(l.energy))*(1-.5*m),i[r++]=x,i[r++]=c,i[r++]=g*l.tint.r,i[r++]=g*l.tint.g,i[r++]=g*l.tint.b,i[r++]=o,i[r++]=l.d,i[r++]=d<0?15:16}}}if(r>i.length)throw new Error("Source memory pulse capacity exceeded");return r/_n}function cg(n,t){let e=new Float32Array(_n*vm*tn),i=new za(e,_n).setUsage(Cd),s=new ge;for(let[o,a,l]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])s.setAttribute(o,new Ba(i,a,l));let r=new fi(s,t);return r.frustumCulled=!1,r.visible=!1,n.add(r),(o,a,l)=>{let c=0;if(o){let{section:h,transfer:u}=o.step,d=u==="self"&&l.z===14?a.score():null;d&&d.row.layer===o.step.layer?c=tf(o,d,e,l.y):u?c=a.write(o,e):o.step.memory?c=ag(o,a.source,e):h==="Output"?c=q2(o,a.readout,e,l.z===13?l.y:0):h==="Input"||h==="Position"?c=o.step.source?Ff(o,a.source,e):Ff(o,a.entry,e,l.z===1?l.y:0):c=$2(o,a.pipes,e,a.sourcePipes),(h==="KV cache"||h==="Position"&&l.z!==1)&&(c=Gm(o,a.entry,e,c,l.z===2?l.y:0))}else if(l.z===14){let h=a.score();h?.preview>0&&(c=tf({step:{layer:h.row.layer,transfer:"self",skip:0},phase:h.preview},h,e,l.y))}r.visible=c>0,c&&(s.setDrawRange(0,c),i.clearUpdateRanges(),i.addUpdateRange(0,c*_n),i.needsUpdate=!0)}}function lg(n,t){let e=new Set,i=new Set,s=new Set;for(let r of t){for(let o of r.textures)s.add(o);s.add(r.depthTexture)}for(let r of n)r.traverse(o=>{if(o.isInstancedMesh&&e.add(o),o.geometry&&e.add(o.geometry),!o.material)return;let a=Array.isArray(o.material)?o.material:[o.material];for(let l of a)if(!e.has(l)){e.add(l);for(let c of Object.values(l))c?.isTexture&&i.add(c);for(let c of Object.values(l.uniforms??{}))c.value?.isTexture&&i.add(c.value)}});for(let r of e)r.dispose();for(let r of i)s.has(r)||r.dispose();for(let r of t)r.dispose()}function Z8(n,t,e){return e.position.copy(n.position),e.position.y=t*2-n.position.y,e.quaternion.copy(n.quaternion),e.quaternion.x*=-1,e.quaternion.z*=-1,e.projectionMatrix.copy(n.projectionMatrix),e.projectionMatrix.elements[9]*=-1,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld(),e}function hg(n,t){let e=new vn(1,1),i=new yn,s={horizon:{value:n.background},groundY:{value:t.position.y}},r=new de,o=new F,a=new Ut;Object.assign(s,{reflected:{value:null},mirrorView:{value:r},mirrorEye:{value:o},mirrorPixel:{value:a},strength:{value:0}});let l=!1;function c(){l=!1,s.reflected.value=null}function h(u,d,p,m,x,g,f,_){let y=t.position.y;s.strength.value=0;let v=g*_e.smoothstep(d.position.y-y,.12,1.5);if(!(v<=1e-4)){if(!f){Z8(d,y,i),e.setSize(Math.ceil(m/5),Math.ceil(x/8)),p(e.height,!0,i),t.visible=!1;try{u.setRenderTarget(e),u.render(n,i)}finally{t.visible=!0}_&&u.getContext().flush(),l=!0,r.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o.copy(d.position),a.set(1/m,1/x),s.reflected.value=e.texture}l&&(s.strength.value=v)}}return{uniforms:s,reset:c,render:h,target:e}}var ug=`
void main(){
 vec3 amount=vec3(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec3 c=texture2D(source,v+vec2(float(i),float(j))*pixel*2.).rgb;
  amount+=c*smoothstep(.155,.86,max(max(c.r,c.g),c.b));
 }
 gl_FragColor=vec4(amount/9.,1.);
}`,dg=`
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
}`,fg=`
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
}`;function Qf(n,t){return t?4.027+1.249*_e.smoothstep(n,-12.5,-8)+2.33*_e.smoothstep(n,7.5,9.15):.076+1.058*(1-_e.smoothstep(n,-10.93,-9.57))}var j0=new F;function Si(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;j0.copy(t),j0[i]=0,j0.normalize();let c=.5*o/(o+a),h=1-j0.angleTo(n)/l;return Math.sign(j0[e])===1?h*c:a/(o+a)+c+c*(1-h)}var du=class n extends wn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,x=new F,g=.5/o;for(let f=0,_=0;f<u.length;f+=3,_+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/m)){case 0:x.set(1,0,0),p[_+0]=Si(x,c,"z","y",r,i),p[_+1]=1-Si(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),p[_+0]=1-Si(x,c,"z","y",r,i),p[_+1]=1-Si(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),p[_+0]=1-Si(x,c,"x","z",r,t),p[_+1]=Si(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),p[_+0]=1-Si(x,c,"x","z",r,t),p[_+1]=1-Si(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),p[_+0]=1-Si(x,c,"x","y",r,t),p[_+1]=1-Si(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),p[_+0]=Si(x,c,"x","y",r,t),p[_+1]=1-Si(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function pg(n,t){let e=new du(1.66,.46,.58,1,.045),i=new $a;i.index=e.index;for(let S of["position","normal","uv"])i.setAttribute(S,e.getAttribute(S));let s=["lane","first","second","third","fourth"].map(S=>{let E=new Fr(new Float32Array(64),4);return E.setUsage(es),i.setAttribute(S,E),E}),r=document.createElement("canvas");r.width=512,r.height=2048;let o=r.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(r.width*r.height),l=new Vo(a,512,2048,Zo);l.minFilter=Qi,l.magFilter=ti,l.generateMipmaps=!0,l.anisotropy=4;let c=new he({uniforms:{...t,words:{value:l},height:{value:0},launch:{value:new We},fade:{value:1},burst:{value:1},follow:{value:0},ghost:{value:1}},depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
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
   }`}),h=new xe(i,c);h.frustumCulled=!1,h.visible=!1,h.renderOrder=2,n.add(h);let u,d,p,m=new Me,x=new F,g=new F,f=new F;function _(S){let E=S.source?Math.min(.86,5/S.tokens.length):Math.min(.94,6/S.tokens.length),T=Math.min(.641,.825*E);return{pitch:E,width:T}}function y(S){if(!h.visible||c.uniforms.fade.value<.2||p.guided)return;if(p.sample)return m.setFromCenterAndSize(p.pose,f.set(1.66,.46,.641)),S.intersectBox(m,x)?{receipt:!0,caption:p.step.tokens[0]+" \xB7 Inspect sample"}:void 0;let{step:E,x:T}=p,{pitch:b,width:w}=_(E),A=Qf(T,E.source),C=(E.source?-11:0)-b*.5*(E.tokens.length-1),R=1/0,P;f.set(1.66,.46,w);for(let I=E.focus;I<E.focus+E.values.length;I++){if(I<E.skip||(g.set(T,A,C+b*I),m.setFromCenterAndSize(g,f),!S.intersectBox(m,x)))continue;let L=S.origin.distanceTo(x);L>=R||S.origin.distanceTo(g)<.45||(R=L,P={packet:p,token:I,caption:E.tokens[I]+" \xB7 "+E.label})}return P}function v(S){o.fillStyle="black",o.fillRect(0,0,512,2048),o.textAlign="center",o.textBaseline="middle",o.fillStyle="white";for(let[T,b]of S.entries()){let w=Array.from(b).slice(0,14).join(""),A=_(u).width,C=Math.min(448/1.66,124/A),R=Math.floor(.61*A*C);do o.font="600 "+R--+"px monospace";while(o.measureText(w).width>1.442*C&&R>10);o.fillText(w,256,128*T+64)}let E=o.getImageData(0,0,r.width,r.height).data;for(let T=0;T<a.length;T++)a[T]=E[T*4];l.needsUpdate=!0,d=S}function M(S){p=S;let E=S?.step;if(h.visible=!!E?.values.length,!h.visible)return;if(E!==u){u=E,E.tokens!==d&&v(E.tokens);let b=d.length,{pitch:w,width:A}=_(E),C=0;E.values.forEach((R,P)=>{let I=E.focus+P;if(!(I<E.skip)){s[0].setXYZW(C,w*(I-.5*(b-1)),A,I,+(I===b-1));for(let L=0;L<4;L++)s[L+1].setXYZW(C,...R.slice(4*L,4*L+4));C++}}),i.instanceCount=C;for(let R of s)R.needsUpdate=!0}let T=c.uniforms;S.sample||(T.height.value=Qf(S.x,S.step.source)),S.sample?T.launch.value.set(S.pose.x,S.pose.y,S.pose.z,1):T.launch.value.setScalar(0),T.fade.value=S.sample?S.fade:1-_e.smoothstep(S.x,12.38,13.42),T.burst.value=1-S.phase,T.ghost.value=S.guided?0:1,T.follow.value=S.follow?1:0}return{carry:M,pick:y}}function mg(n,t,e,i,s,r,o,a,l){let c=new vn(1,1,{depthTexture:new Or(1,1,ts)}),h=new vn(1,1,{depthBuffer:!1}),u=new vn(1,1,{depthBuffer:!1}),d=new vn(1,1,{depthBuffer:!1}),p=new vn(1,1,{depthBuffer:!1}),m=hg(t,l.plane),x={...m.uniforms,twin:{value:0},district:{value:new F},districtSize:{value:new F},reading:{value:new Ut},held:{value:d.texture},blend:{value:1},source:{value:c.texture},rowScope:o,focal:{value:a},rise:{value:r},selection:{value:s},depthMap:{value:c.depthTexture},bloom:{value:h.texture},atmosphere:{value:u.texture},focus:{value:35},pixel:{value:new Ut},clock:{value:0},sweep:{value:-60},inPass:{value:0},fillKV:{value:new F},addressing:{value:new F},projecting:{value:-1},addAt:{value:-100},plane:{value:0},eye:{value:e.matrixWorld},projectInv:{value:e.projectionMatrixInverse},still:{value:d.texture},resolution:{value:new Ut}},g=new mi(2,2);function f(K){return new xe(g,new he({uniforms:x,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 v;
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
if(focal.z==14.)local=smoothstep(7.85,8.08,p.y)*(1.-smoothstep(.75,.93,abs(p.x-focal.x)));
if(focal.z==13.)local=smoothstep(5.17,5.53,p.y)*(1.-smoothstep(.36,.71,abs(p.x-focal.x)))*(1.-smoothstep(3.8,4.,abs(p.z)));
return factor*(1.-focal.y*(1.-local)*.95);}
 ${K}`}))}let _=f(ug),y=f(dg),v=f(fg);v.frustumCulled=!1;let M=` if(sweep>-40.){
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
`,S=f(`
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
 ${M}
 gl_FragColor=vec4(c,1.);
 }`);S.frustumCulled=_.frustumCulled=y.frustumCulled=!1;let E=f(`
 uniform sampler2D held;
 uniform float blend;
 void main(){
 vec3 c=texture2D(still,v).rgb;
 if(blend<1.)c=mix(texture2D(held,v).rgb,c,blend);
 ${M}
 gl_FragColor=vec4(c,1.);
 }`);E.frustumCulled=!1;let T=new kr,{carry:b,pick:w}=pg(T,x),A=f2(T,x),C=new ge,R=new he({uniforms:x,transparent:!0,depthWrite:!1,depthTest:!1,blending:ni,vertexShader:`${S2}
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
 }`}),P,I=cg(T,R),L=new fi(C,R);L.frustumCulled=!1,T.add(L);let U=!0,k=!1,B=0,V=!1,q=1/0,st=1,G=!0,tt=0,it=o3(),W=new de,$=new de;function ft(K,Y){K.dispose();for(let[lt,Lt,Vt]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])K.setAttribute(lt,new ee(Y.flatMap(O=>O.slice(Vt,Vt+Lt)),Lt))}let mt;function Tt(K,Y){if(mt&&(T.remove(mt),mt.geometry.dispose(),mt=null),!K?.length)return;let lt=new ge;ft(lt,K),mt=new fi(lt,R),mt.matrixAutoUpdate=!1,mt.frustumCulled=!1,mt.matrix=Y.matrix,T.add(mt)}function yt(K,Y,lt,Lt,Vt){P=Vt,x.addressing.value.set(Ch(Lt).pitch,Y,Math.max(1,Lt.width/8)),m.reset(),x.twin.value=lt?1:0,q=42e4-Math.max(0,Y-8)*14500,ft(C,K),U=!0}let $t=new Ut,z=!0,Zt=0,At=0;function Dt(K,Y,lt){if(lt){let Lt=x.sweep.value;x.sweep.value=-50,p.setSize(c.width,c.height),n.setRenderTarget(p),n.render(S,e),n.setRenderTarget(null),x.sweep.value=Lt,x.held.value=p.texture,Zt=210,At=K}Zt>0&&(Zt=Y?0:Math.max(0,Zt-Math.min(34,K-At)),At=K,x.blend.value=1-_e.smoothstep(Zt,0,210),Zt||(x.held.value=d.texture,p.setSize(1,1)))}function Rt(K,Y,lt,Lt,Vt,O,D,Z,nt){b(A(Z)??D),x.inPass.value=D?1:0,I(D,P,a);let dt=!$.equals(e.projectionMatrix);for(let Ht=0;Ht<16&&!dt;Ht++)dt=Math.abs(W.elements[Ht]-e.matrixWorld.elements[Ht])>1e-10;dt&&($.copy(e.projectionMatrix),W.copy(e.matrixWorld)),G&&(st=it.observe(K-tt,dt&&V&&!nt&&!k&&!document.hidden,O)),tt=K,k?(B=0,k=!1):dt&&(B=K+160);let ot=z&&nt&&O&&K<B&&st<.8&&!D&&!Z;ot&&(B=0),n.getSize($t);let Yt=$t.x*$t.y*Vt*Vt,bt=nt&&G&&O?Math.max(st,.58):st,Xt=G&&bt<.62?Math.min(bt,Math.max(.38,Math.sqrt(q/Yt))):bt;for(let Ht=ot?2:1;Ht>0;Ht--){let xt=Ht===2||K<B,Ct=xt&&st<.8,ne=ot&&!xt,Pt=Ct&&G&&O&&Yt>56e4;Dt(K,!ne&&(dt||U),ne||V&&!xt&&st<.8&&!dt&&!U);let It=Pt?Vt*Xt:Vt;n.getPixelRatio()!==It&&(n.setPixelRatio(It),U=!0);let te=n.getDrawingBufferSize(x.resolution.value),X=Y==null?-50:-14+Y*28;if(x.sweep.value=X,x.plane.value=lt,D&&x.fillKV.value.set(M0(D,0),M0(D,1),M0(D,2)),x.projecting.value=D?.step.section==="KV cache"?D.step.layer:-1,x.addAt.value=D&&!D.step.source&&D.step.section==="Residual"?D.step.x:-100,dt||U||xt!==V||Ct&&Y!=null){let vt=xt?Pt?1:Xt:Math.max(1,Math.min(1.55,Math.sqrt(26e5/(te.x*te.y)))),Et=Math.ceil(te.x*vt),Gt=Math.ceil(te.y*vt);c.setSize(Et,Gt),d.setSize(Pt?1:Math.min(Et,te.x),Pt?1:Math.min(Gt,te.y)),h.setSize(Math.ceil(Et/6),Math.ceil(Gt/6)),x.pixel.value.set(1/Et,1/Gt),x.focus.value=e.position.distanceTo(i.target);let Mt=Math.max(a.y,Math.min(1,r.x+r.y+r.z),x.reading.value.y);m.render(n,e,Lt,Et,Gt,1-Mt,Ct,O),Lt(Gt,Ct),n.setRenderTarget(c),n.render(t,e),n.setRenderTarget(h),n.render(_,e),u.setSize(h.width,h.height),n.setRenderTarget(u),n.render(v,e),Pt||(n.setRenderTarget(d),n.render(Ct?S:y,e)),n.setRenderTarget(null),U=!1,V=xt}if(Ct&&!Pt&&(x.sweep.value=-50),x.clock.value=(D?.elapsed??K)*.001,O&&!xt&&X<=-40&&x.blend.value===1&&d.width===te.x&&d.height===te.y){let vt=n.getContext();n.clear(!0,!1,!1),n.setRenderTarget(d),vt.bindFramebuffer(vt.DRAW_FRAMEBUFFER,null),vt.blitFramebuffer(0,0,te.x,te.y,0,0,te.x,te.y,vt.COLOR_BUFFER_BIT,vt.NEAREST),n.setRenderTarget(null)}else n.render(Pt?S:E,e);x.sweep.value=X,n.autoClear=!1,n.render(T,e),n.autoClear=!0,ne&&Dt(K,!0,!1),Ct&&O&&z&&(z=!1,n.getContext().flush())}}return{pick:w,load:yt,packets:Tt,render:Rt,release(){lg([t,T,_,v,y,S,E],[c,h,u,d,p,m.target])},restore(){z=!0,m.reset(),x.held.value=d.texture,x.blend.value=1,Zt=B=tt=0,V=!1,U=!0,p.setSize(1,1)},refresh(K=!1){K&&(k=!0),U=!0},locate(K){K?(x.district.value.set(K.x,K.y,K.z),x.districtSize.value.set(...K.size)):x.districtSize.value.setScalar(0),U=!0},reading(K,Y){x.reading.value.set(K,Y)},quality(K,Y=!0){G=Y,st=it.reset(K),U=!0}}}var gg={type:"change"},ep={type:"start"},yg={type:"end"},fu=new Ms,xg=new On,j8=Math.cos(70*_e.DEG2RAD),mn=new F,Zn=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},tp=1e-6,pu=class extends t0{constructor(t,e=null){super(t,e),this.state=Ge.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:er.ROTATE,MIDDLE:er.DOLLY,RIGHT:er.PAN},this.touches={ONE:nr.ROTATE,TWO:nr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Cn,this._lastTargetPosition=new F,this._quat=new Cn().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fi,this._sphericalDelta=new Fi,this._scale=1,this._panOffset=new F,this._rotateStart=new Ut,this._rotateEnd=new Ut,this._rotateDelta=new Ut,this._panStart=new Ut,this._panEnd=new Ut,this._panDelta=new Ut,this._dollyStart=new Ut,this._dollyEnd=new Ut,this._dollyDelta=new Ut,this._dollyDirection=new F,this._mouse=new Ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$8.bind(this),this._onPointerDown=J8.bind(this),this._onPointerUp=Q8.bind(this),this._onContextMenu=o7.bind(this),this._onMouseWheel=n7.bind(this),this._onKeyDown=i7.bind(this),this._onTouchStart=s7.bind(this),this._onTouchMove=r7.bind(this),this._onMouseDown=t7.bind(this),this._onMouseMove=e7.bind(this),this._interceptControlDown=a7.bind(this),this._interceptControlUp=c7.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gg),this.update(),this.state=Ge.NONE}update(t=null){let e=this.object.position;mn.copy(e).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Zn:i>Math.PI&&(i-=Zn),s<-Math.PI?s+=Zn:s>Math.PI&&(s-=Zn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),e.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=mn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(fu.origin.copy(this.object.position),fu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fu.direction))<j8?this.object.lookAt(this.target):(xg.setFromNormalAndCoplanarPoint(this.object.up,this.target),fu.intersectPlane(xg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>tp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>tp||this._lastTargetPosition.distanceToSquared(this.target)>tp?(this.dispatchEvent(gg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Zn/60*this.autoRotateSpeed*t:Zn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){mn.setFromMatrixColumn(e,0),mn.multiplyScalar(-t),this._panOffset.add(mn)}_panUp(t,e){this.screenSpacePanning===!0?mn.setFromMatrixColumn(e,1):(mn.setFromMatrixColumn(e,0),mn.crossVectors(this.object.up,mn)),mn.multiplyScalar(t),this._panOffset.add(mn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;mn.copy(s).sub(this.target);let r=mn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function J8(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function $8(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Q8(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yg),this.state=Ge.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function t7(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case er.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ge.DOLLY;break;case er.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ge.ROTATE}break;case er.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(ep)}function e7(n){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function n7(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(n.preventDefault(),this.dispatchEvent(ep),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(yg))}function i7(n){this.enabled!==!1&&this._handleKeyDown(n)}function s7(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case nr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ge.TOUCH_ROTATE;break;case nr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case nr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ge.TOUCH_DOLLY_PAN;break;case nr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(ep)}function r7(n){switch(this._trackPointer(n),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ge.NONE}}function o7(n){this.enabled!==!1&&n.preventDefault()}function a7(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function c7(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Bt=(...n)=>new F(...n),wi=["#50f6e3","#66bcff","#c894ff","#ff84bd"],{sin:np,cos:BE,PI:l7}=Math;function vg(n){let t=new ah({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"}),e=K2(t.getContext()),i=e!=="hardware",s=e==="software",r=Z2(),o=new de,a=0,l=new kr,c=new yn(42,1,.09,180);l.background=new rt("#040813"),l.fog=new Oa("#061024",.013);let h=new pu(c,n);h.enableDamping=!0,h.dampingFactor=.13,h.minDistance=.65,h.maxDistance=139,h.zoomToCursor=!0;let u=new Wo(13036287,2.15);u.position.set(-6,14,5);let d=new Wo(9796351,2.6);d.position.set(4,2,-7),l.add(u,d,new ja(10141695,4531830,1.65));let p=new ge,m=[];for(let ht=0;ht<5400;ht++)m.push(...Bt(Math.random()-.5,Math.random()-.5,Math.random()-.5).setLength(24+Math.random()*56).toArray());p.setAttribute("position",new ee(m,3)),l.add(new fi(p,d3()));let x=f3(l),g,f=!1,_="Auto",y=0,v=0,M=0,S=0,E;function T(){let ht=innerWidth,Jt=innerHeight;if(y===0&&v===0){c.clearViewOffset();return}let oe=ht<=760,ye=ht>=1210?172:0,Ae=400+ht*.02,He=ht-Ae-ye,Se=oe?.82:Math.max(.4,Math.min(.92,He/(ht*.63))),Ce=Jt<=528&&ht>=450,Ye=Ce?Math.min(10,.02*Jt):Math.min(54,.075*Jt),cn=Ce?.044:Jt<760?.095:.071,ue=_e.lerp(1,Se,y)-cn*v,we=oe?0:(Ae-ye)*.5,ln=oe?.25*Jt:0;c.setViewOffset(ht*ue,Jt*ue,(ue-1)*ht/2+we*y,(ue-1)*Jt/2+ln*y+Ye*v,ht,Jt)}function b(ht,Jt,oe=!1,ye=!1){let Ae=Number(ye&&!ht);if((+ht!==S||Ae!==M)&&(S=+ht,M=Ae,E={from:y,play:v,start:Jt}),!E)return;let He=oe||matchMedia("(prefers-reduced-motion: reduce)").matches,Se=He?1:_e.smoothstep(Jt-E.start,0,550);He&&!f&&!Ae&&!E.play&&mt.refresh(!0),y=_e.lerp(E.from,S,Se),v=_e.lerp(E.play,M,Se),T(),Se>=1&&(E=null)}function w(){return r3(innerWidth,innerHeight,devicePixelRatio,_,s,t.capabilities.maxTextureSize)}function A(){let ht=innerWidth,Jt=innerHeight;c.aspect=ht/Jt,T(),t.setPixelRatio(w()),t.setSize(ht,Jt,!1)}A();function C(ht=Bt(),Jt,oe=!1){Jt??=Bt(...T0(innerWidth,innerHeight).offset);let ye=c.position.clone(),Ae=h.target.clone();h.enableDamping=!1,h.update(),h.enableDamping=!0,c.position.copy(ye),h.target.copy(Ae),c.lookAt(Ae),g={start:performance.now(),sample:V2(ye,Ae,ht,Jt,h.maxDistance)},(oe||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(c.position.copy(ht).add(Jt),h.target.copy(ht),f=!0,g=null,h.update())}h.addEventListener("start",()=>g=null),C(Bt(...T0(innerWidth,innerHeight).target),null,!0);let R=new wn,P=new mi(2,2),I=h3(),L=s3(),U=c3(),k=t3(),B=u3(),V=new Ji,q=new he({uniforms:{haze:{value:l.fog.color},density:{value:l.fog.density}},vertexColors:!0,vertexShader:`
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
     void main(){gl_FragColor=vec4(mix(haze,radiance,exp(-distanceFog*distanceFog)),1.);}`}),st=H2(l.fog),G=new mi,tt=new he({transparent:!0,depthWrite:!1,blending:ni,vertexShader:`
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
    `,fragmentShader:"varying vec2 v;varying vec3 tint;void main(){float a=max(0.,1.-2.*length(v));gl_FragColor=vec4(tint,a*a*a*.36);}"}),it=new F,W=new F(0,-1,-1),$={value:-1},ft=new F,mt=mg(t,l,c,h,W,it,$,ft,x),Tt=Z3(W),yt=X3(l,mt,ft,W,it,k,Tt);mt.quality(s?.58:1);let $t,z=J3(W,it,$,i),{path:Zt,line:At}=z,Dt=ru(),Rt=Dt.plaque,K=[],Y=[],lt,Lt=-1,Vt=new Js,O=new de,D=[];function Z(ht,Jt,oe=c){if(D.length){Vt.setFromProjectionMatrix(O.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse));for(let ye of D)ye(Vt,oe.position,Jt?.32*2/(ht*oe.projectionMatrix.elements[5]):0)}}let nt=new Ur(new Ga(new wn(1,1,1)),new Ss({color:"#fffdee"}));nt.visible=!1;let dt=new Ho(new ge().setAttribute("position",new Sn(new Float32Array(102),3)),new Ss({color:"#fff1ae"}));dt.frustumCulled=!1,dt.visible=!1;let ot=new Ur(nt.geometry,new Ss({color:"#6dffe0"}));ot.visible=!1,ot.scale.set(.086,.245,.268);let Yt=-1;l.add(nt,dt,ot);function bt(ht=-1,Jt=-1){let oe=!!Y[ht];if(ht=oe?ht:-1,oe||(Jt=-1),!(ht===Lt&&Yt===Jt)){if(Yt=Jt,Tt.mark(ht,Jt),ot.visible=Jt>=0,Lt=ht,oe){let{x:ye,z:Ae,height:He}=ss(ht,Y,lt),Se=Bi(ht,Y.length);ot.visible&&ot.position.set(ri,is(Jt),Se);let Ce=dt.geometry.getAttribute("position"),Ye=12.057;Ce.setXYZ(0,Ye,2.35,Se),Ce.setXYZ(1,Ye,2.35,Se-.145),Ce.setXYZ(2,Ye,-2.35,Se-.145),Ce.setXYZ(3,Ye,-2.35,Se+.145),Ce.setXYZ(4,Ye,2.35,Se+.145);let cn=Bt(Ye,2.35,Se),ue=Bt(ye,He-2.37+.45,Ae),we=Math.max(cn.y,ue.y)+1,ln=new ws(cn,Bt(Ye+.2,we,Se),Bt(ye,we,Ae),ue);for(let Ue=0;Ue<=28;Ue++){let Ke=ln.getPoint(Ue/28);Ce.setXYZ(Ue+5,Ke.x,Ke.y,Ke.z)}Ce.needsUpdate=!0,nt.position.set(ye,-2.16+He*.5,Ae),nt.scale.set(.93,He+.6,1.13)}(oe||nt.visible)&&mt.refresh(),nt.visible=dt.visible=oe}}let Xt=new Ur(nt.geometry,new Ss({color:"#fff5aa"}));Xt.visible=!1,l.add(Xt);let Ht=[],xt={t:-1,d:-1};function Ct(ht=-1,Jt=-1){let oe=Ht[ht],ye=oe?.cells[Jt];!ye&&!Xt.visible||(Xt.visible=!!ye,ye&&(Xt.position.copy(ye.p),Xt.scale.set(.009,.132,oe.pitch)),mt.refresh())}function ne(ht){x(ht),K=[],D=[],Y=ht.ranking,lt=ht.heightScale,bt(),Dt.begin(),U.begin(),z.begin();let Jt=[],oe=_m(z.visible,W,it),ye=3299394;function Ae(){return ye=Math.imul(ye,1664525)+1013904223>>>0,ye/4294967296}function He(ut,ct,kt,wt,gt,jt,Kt,ce=0,qt=-1,Ot=-1){Jt.push([ut,ct,kt,wt,gt,jt,Ae(),...new rt(Kt).toArray(),ce,qt,Ot])}for(let ut=0;ut<580;ut++)He(Ae()*38-19,Ae()*10-5,Ae()*12-6,3,0,.08,wi[ut%4]);let Se=(ut,ct,kt,wt,gt,jt,Kt,ce,qt=0,Ot=ht.tokens.length-1,Ft="",se=-1,re=-1,De=null)=>{K.push({contact:De,box:new Me().setFromCenterAndSize(Bt(kt,wt,gt),Bt(jt,Kt,ce)),section:ut,l:ct,head:qt,token:Ot,caption:Ft,rank:se,key:re})};$t&&(l.remove($t),$t.traverse(ut=>{ut.isInstancedMesh?ut.dispose():ut.isMesh&&ut.geometry.dispose()})),$t=new Di,l.add($t);let Ce=new Map,Ye=new un;function cn(ut,ct,kt,wt,gt,jt,Kt,ce,qt,Ot){Ye.position.set(kt,wt,gt),Ye.scale.set(jt,Kt,ce),Ye.rotation.set(0,0,0),Ot&&Ye.quaternion.copy(Ot),Ye.updateMatrix();let Ft=ut.uuid+ct.uuid;Ce.has(Ft)||Ce.set(Ft,{geo:ut,mat:ct,items:[]}),Ce.get(Ft).items.push([Ye.matrix.clone(),new rt(qt)])}let ue=(ut,ct,kt,wt,gt,jt,Kt,ce=I)=>cn(R,ce,ut,ct,kt,wt,gt,jt,Kt),we=(...ut)=>ue(...ut,V),ln=(ut,ct,kt,wt,gt,jt=wt,Kt=1)=>cn(G,tt,ut,ct,kt,wt,jt,1/Kt,gt),Ue=(ut,ct,kt,wt,gt)=>cn(P,B,ut,ct,kt,wt,wt,wt,gt),Ke="#233653",Wn="#0d192f",on=wi[0],Xn=wi[1],N=wi[2],j="#ffbd62",et=ht.tokens.length,Q=ut=>ea(ut,et);for(let ut=0;ut<200;ut++)He(0,.29*np(ut),Q(ut%et),0,0,.11+.006*(ut%9),ut%3?on:"#ffffff");l3(Et,ue,we);function J(ut,ct){U.add(ut,ct);for(let kt of[-1,1])ln(ut,2.51,kt*3.26,1.94,ct);ue(ut,0,0,.03,5.6,6.8,ct,st)}function St(ut,ct,kt){ue(ut,-3.12,0,ct,.42,7.65,Wn),ue(ut,-3.39,0,ct*.93,.19,7.35,Ke);for(let gt of[-1,1])we(ut,-3.09,3.84*gt,ct,.042,.04,kt),we(ut+gt*ct/2,-3.1,0,.046,.056,7.6,kt);let wt=new rt(kt).multiplyScalar(.47);for(let gt=0;gt<7;gt++){let jt=(gt-3)*1.035;ue(ut,-2.89,jt,ct*.95,.072,.997,Ke);for(let Kt of[-1,1])ue(ut+ct*.435*Kt,-2.851,jt,.065,.026,.794,Wn),we(ut+ct*.435*Kt,-2.832,jt,.034,.013,.44,wt)}for(let gt of[-1,1]){ue(ut+ct*.5*gt,-3.11,0,.11,.34,7.3,Ke),we(ut+ct*.5*gt+.061*gt,-3.12,0,.014,.04,7.24,kt);for(let jt of[-1,1]){let Kt=ut+gt*ct*.343,ce=jt*2.92;ue(Kt,-3.88,ce,ct*.22,1,1.1,Wn),ue(Kt,-4.28,ce,ct*.26,.29,1.41,Ke),ue(Kt,-3.72,ce,ct*.247,.145,1.26,Ke),we(Kt,-4.12,ce,ct*.249,.05,1.33,wt);for(let qt=0;qt<4;qt++)we(Kt+(qt-1.5)*ct*.034,-3.949,ce+jt*.56,.064,.179,.021,wt)}}}i3(ht,{box:ue,led:we,path:Zt,seed:He,zone:Se}),St(-12.6,4.4,on),J(-10.75,on),ue(-12.99,-2.62,0,3.08,.43,6.65,Wn),ue(-12.99,-2.41,0,2.96,.16,6.4,Ke),ue(-12.99,-.934,0,2.93,.16,6.48,Ke),we(-12.99,-1.03,0,2.92,.037,6.44,on);for(let ut of[-1,1]){ue(-12.99,-1.68,ut*3.04,2.8,1.46,.31,Wn);for(let ct=0;ct<7;ct++)we(-14.4,-2.11+ct*.132,ut*3.04,.02,.046,.265,on)}Ht=Sh(ht,Q),oe.entry={slots:Ht,selection:xt,position:ht.cfg.position,offsets:ht.offsets},Ht.forEach((ut,ct)=>{ue(-12.98,-1.72,Q(ct),2.57,1.17,Math.min(.68,4.81/et),Wn),we(-14.28,-1.72,Q(ct),.05,.89,Math.min(.072,1/et),on),we(-12.99,-.77,Q(ct),2.54,.08,Math.min(.49,4.21/et),on);let kt=ut.span;wh(ut,U.facet),K.push(ut),Se("Input",0,-13,0,Q(ct),2.738,1.526,kt,0,ct,ht.tokens[ct]),Rt(Array.from(ht.tokens[ct]).slice(0,14).join(""),on,-13,.726,Q(ct),2.174,kt-.134,"up"),ln(-13,.85,Q(ct),1.85,on,Q(1)-Q(0),et);for(let wt=0;wt<5;wt++){let gt=(wt-2)*.12;we(-.7,gt,Q(ct)+.06*np(wt),25,.018,.018,[on,Xn,"#ffffff",N,Xn][wt])}}),Vm(ht,{path:Zt,box:ue,led:we,orb:Ue,zone:Se,glow:ln}),ht.layers.forEach(({rows:ut,cache:ct,store:kt},wt)=>{let gt=-9.6+wt*7;St(gt+2.9,6.62,Xn),Rt("0"+(wt+1)+" / "+ht.cfg.attention,Xn,gt+1.4,-3.11,3.88,2.43,.34),Rt(ht.cfg.norm,on,gt-.24,2.92,0,2.2,.24,"left"),Rt("KV \xB7 "+ht.cfg.precision,Xn,gt+1.74,-1.685,4.49,1.92,.25),Rt("MASK",on,gt+1.84,2.99,3.57,1.5,.3),Rt(ht.cfg.mlp,N,gt+4.88,-3.11,3.88,2.4,.34),J(gt,ht.cfg.norm==="RMSNorm"?Xn:on),Se("Normalization",wt,gt,0,0,.4,6.2,7.1),Se("Normalization",wt,gt+3.42,0,0,.4,6.2,7.1),Se("Residual",wt,gt+1.7,0,0,2.94,.82,6.3),Se("Attention",wt,gt+1.7,-2.38,0,2.94,.88,6.3,0,et-1,"KV cache"),Se("Attention",wt,gt+1.87,1.98,3.55,1.55,1.55,.14,0,et-1,"Mask");for(let qt=0;qt<4;qt++){let Ot=gt+.55+qt*.72;Se("Attention",wt,Ot,3.43,0,.7,5.92,6.3,qt,et-1,"Head "+(qt+1))}J(gt+3.42,N);for(let qt=0;qt<3;qt++){let Ot=[ct.at(-1).Q,ct.at(-1).K,ct.at(-1).V][qt],Ft=-.57-qt*.36;Ot.forEach((se,re)=>{let De=gt+.8+re*.64;ue(De,Ft,0,.55,.28,6.4,Ke),se.forEach((Qe,me)=>we(De-.18+me*.12,Ft,3.22,.095,.2,.04,new rt(wi[re]).multiplyScalar(.5+.4*Math.tanh(Qe))))})}let jt=ct[0].latent?1:ht.groups,{depth:Kt,pitch:ce}=Ch(kt);for(let qt=0;qt<jt;qt++){let Ot=gt+1.7+.64*(qt-(jt-1)/2),Ft=3.67+Kt+(kt.pages.length>1?.15:0);for(let se of[-1,1])ue(Ot+se*.283,-2.47,3.67+Kt*.5,.038,1.31,Kt+.06,Ke),He(Ot+se*.237,-2.97,Ft+.062,-7,ce,wt,on)}ue(gt+1.7,-2.3,3.57,2.88,1.58,.11,Wn);for(let qt of[-1,1])we(gt+1.7+qt*1.42,-2.32,4.12,.04,1.6,.05,Xn);for(let qt=0;qt<3;qt++)Rt(["Q","K","V"][qt],wi[qt],gt+.29,-.57-qt*.36,3.36,.32,.28);ut.forEach((qt,Ot)=>{qt.heads.forEach(({weights:Ft},se)=>{let re=gt+.55+se*.72,De=wi[se];Ue(re,.62,Q(Ot),.087,De),Zt(Qe=>Bt(re,.62+.005*Qe,Q(Ot)),1,.032,new rt(De).multiplyScalar(.43),{l:wt,head:se,stem:!0}),He(re,.62,Q(Ot),6,0,.33,De,1+wt*4+se,Ot),Ft.forEach((Qe,me)=>{if(!Qe)return;let sn=gm(re,Q(me),Q(Ot));oe.register("self",wt,se,Ot,me,Qe,De,sn);let Re=new rt(De).multiplyScalar(.13+1.37*Qe);Ot!==me&&He(re,.62,Q(me),1,Q(Ot),.4+Qe*.52,De,1+wt*4+se,Ot,me);let Te=Ot===me?16:et>9?14:28;Zt(Ot===me?sn:Fe=>sn(Fe+.075*np(2*l7*Fe)),Te,.019+.074*Qe,Re,{section:"Attention",l:wt,head:se,token:Ot,key:me,caption:"Head "+(se+1)+" \xB7 "+ht.tokens[Ot]+" \u2192 "+ht.tokens[me]+" \xB7 "+(Qe*100).toFixed(2)+"%"})})});for(let Ft=0;Ft<(ht.cfg.attention==="MLA"?1:ht.groups);Ft++){let se=ct[Ot].latent||ct[Ot].K[Ft],re=gt+1.7+.64*(Ft-(jt-1)/2),De=Math.floor(Ot/kt.pageSize),Qe=3.67+Kt/2+De%2*.15,me=-2.97+Ot*ce,sn=Qe+Kt/2+.012;ue(re,me,Qe,.51,ce*.82,Kt,Ke);let Re=(Te,Ze,Fe,Ne)=>we(re+Te,me,sn,Ze,ce*.593,.023,new rt(Ne).multiplyScalar(.178+.87*Math.tanh(Math.hypot(...Fe)/2)));ct[Ot].latent?Re(0,.411,se,j):(Re(-.109,.19,se,"#50d3ff"),Re(.109,.19,ct[Ot].V[Ft],"#c787ff")),Ot<ht.reuse&&we(re,me,sn+.017,.023,ce*.706,.018,on),Se("KV cache",wt,re,me,sn,.507,ce*.994,.053,ct[Ot].latent?0:Ft*4/ht.groups,Ot,(ct[Ot].latent?"Latent":"KV "+(Ft+1))+" \xB7 T"+(Ot+1)+" \xB7 P"+(De+1)+(Ot<ht.reuse?" \xB7 Reused":"")),ht.cfg.layout==="Paged"&&Ot%4===0&&we(re,me-ce*.51,Qe,.56,.028,Kt+.04,wi[De]),ue(re,-2.38,Q(Ot),.53,Kt,Math.min(.78,4.9/et),Wn),se.forEach((Te,Ze)=>we(re-.27,-2.38+(Ze-1.5)*Kt*.22,Q(Ot),.03,.055,Math.min(.65,4.2/et),new rt(Xn).multiplyScalar(.6+.35*Math.tanh(Te))))}});for(let qt=0;qt<4;qt++)ln(gt+.55+qt*.72,1,0,5,wi[qt])});let Nt=[];ht.encoder&&(oe.source=rg(ht,{register:oe.register,sourcePipes:oe.sourcePipes=[],boxes:K,chambers:Nt,V:Bt,frames:U,orb:Ue,glass:st,box:ue,led:we,glow:ln,line:At,path:Zt,plaque:Rt,zone:Se,seed:He,colors:wi})),$t.add(e3(ht,k,i?D:null,{pipes:oe.pipes,all:Nt,V:Bt,box:ue,led:we,plaque:Rt,zone:Se,glow:ln,path:Zt,seed:He})),oe.score=yt.score,oe.readout=X2(ht),K.push(Xm(ht)),K3(ht,{V:Bt,box:ue,led:we,base:St,arch:J,glow:ln,path:Zt,plaque:Rt,seed:He,zone:Se,facadeGlass:L}),G2(ue,st);for(let{geo:ut,mat:ct,items:kt}of Ce.values()){if(i&&(ct===I||ct===V)){let gt=new ge,jt=[],Kt=[],ce=[],qt=[],Ot=[],Ft=[],se=Bt(),re=Bt(),De=new le;for(let[me,sn]of kt){let Re=Kt.length/3;if(De.getNormalMatrix(me),ut===R){let Te=me.elements,Ze=new Me().setFromCenterAndSize(Bt(Te[12],Te[13],Te[14]),Bt(Te[0],Te[5],Te[10]));jt.push({bounds:Ze,offset:Ft.length,plane:-1})}if(ct===V&&ut===R){let Te=[me.elements[0],me.elements[5],me.elements[10]],Ze=Math.min(...Te);if(Ze<=.06){let Fe=Te.indexOf(Ze)*8;jt.at(-1).plane=Fe/8;for(let Ne=Fe;Ne<Fe+8;Ne++)Kt.push(...se.fromBufferAttribute(ut.attributes.position,Ne).applyMatrix4(me).toArray()),Ot.push(sn.r,sn.g,sn.b);for(let Ne=0;Ne<12;Ne++)Ft.push(ut.index.array[Fe*1.5+Ne]-Fe+Re);continue}}for(let Te=0;Te<ut.attributes.position.count;Te++){if(se.fromBufferAttribute(ut.attributes.position,Te),ct===I){let Ze=me.elements,Fe=Ze[0],Ne=Ze[5],Vs=Ze[10];Te<8?qt.push(se.z*Vs,se.y*Ne,Vs*.5,Ne*.5):Te<16?qt.push(se.x*Fe,se.z*Vs,Fe*.5,Vs*.5):qt.push(se.x*Fe,se.y*Ne,Fe*.5,Ne*.5)}Kt.push(...se.applyMatrix4(me).toArray()),Ot.push(sn.r,sn.g,sn.b),ct===I&&ce.push(...re.fromBufferAttribute(ut.attributes.normal,Te).applyNormalMatrix(De).toArray())}if(ut.index)for(let Te of ut.index.array)Ft.push(Te+Re)}let Qe=ct===V?vt.append(Kt,Ot,Ft):null;Ft.length&&gt.setIndex(Ft);for(let[me,sn,Re]of[["position",Kt,3],["normal",Qe?.normalData??ce,3],["section",qt,4],["color",Ot,3]])sn.length&&gt.setAttribute(me,new ee(sn,Re));jt.length&&D.push(q3(gt,jt,Qe?.clip)),$t.add(new xe(gt,ct===V?q:I));continue}let wt=new js(ut,ct,kt.length);kt.forEach(([gt,jt],Kt)=>{wt.setMatrixAt(Kt,gt),wt.setColorAt(Kt,jt)}),ct===st&&(wt.renderOrder=3),$t.add(wt)}$t.add(Dt.finish(),U.finish(i?D:null),z.finish(i?D:null),Tt.build(ht)),mt.load(Jt,ht.tokens.length,ht.encoder,ht.layers[0].store,oe),yt.load(ht)}let Pt=new Qa,It=new js(new Go(.122),new Br({emissive:528937,shininess:16,specular:1316642}),256),te=new xe(new Go(.235),new Ji({color:16777215,wireframe:!0}));te.visible=!1;let X,vt,Et=[];function Gt(ht,Jt){X=x3(ht,Jt,l,mt);let oe=new Set;ht.forEach(({point:ye,stage:Ae,bank:He,rack:Se},Ce)=>{let[Ye,cn,ue]=ye,we=Jt[Ae][2];It.setMatrixAt(Ce,new de().makeTranslation(Ye,cn,ue)),It.setColorAt(Ce,new rt(we).multiplyScalar(.58));let ln=Ae+"/"+He;oe.has(ln)||(Et.push({rack:Se,stage:Ae,color:we}),oe.add(ln))}),i?vt=n3(It,ht.length):l.add(It),l.add(te)}function Mt(ht,Jt){c.updateMatrixWorld(),Pt.setFromCamera({x:ht/innerWidth*2-1,y:1-Jt/innerHeight*2},c);let oe=mt.pick(Pt.ray);if(oe)return oe;let ye=yt.pick(Pt.ray);if(ye)return ye;let Ae=X.pick(Pt.ray);if(Ae)return Ae;let He=Pt.ray.direction.dot(c.getWorldDirection(Bt()));Pt.near=c.near/He,Pt.far=c.far/He;let Se=Pt.intersectObject(It,!1)[0];if(Se)return{entry:Se.instanceId};let Ce=1/0,Ye=null,cn=Bt(),ue=[0,1,2].map(Ue=>{let Ke=Pt.ray.clone();return Ke.origin.y-=it.getComponent(Ue),Ke}),we=new Set;for(let Ue of K){let Ke=Ue.caption.startsWith("Head "),Wn=Ke?ue[Ue.l]:Pt.ray;if(!Wn.intersectBox(Ue.box,cn))continue;let on=Ue.contact?Ue.contact(Wn):cn.distanceTo(Wn.origin);if(!(on<Pt.near||on>Pt.far)){if(Ke){if(Math.floor((W.x-1)/4)===Ue.l&&W.x!==Ue.l*4+Ue.head+1)continue;we.add(Ue.l)}if(on<Ce){let Xn=Ue.resolve?Ue.resolve(cn):Ue.caption==="Mask"?Tt.cellAt(Ue.l,cn):Ue;if(!Xn)continue;Ce=on,Ye=Xn}}}let ln=Ye?.caption.startsWith("Head ")?1/0:Ce;for(let Ue of we){let Ke=z.intersect(ue[Ue],Pt.near,Pt.far,ln,Ue);Ke&&(Ye=Ke,ln=Ke.d)}return z.crossHit(Pt.ray,Pt.near,Pt.far,ln)??Ye}let pt;function Qt(ht){ht!==pt&&mt.refresh(),pt=ht,X.mark(ht),ht&&te.position.set(...ht.point)}let ie;function Ve(ht=-1,Jt=!1){let oe=Bt();ht>=0&&oe.setComponent(ht,c0(innerWidth/innerHeight<.76)),Jt||matchMedia("(prefers-reduced-motion: reduce)").matches?(ie=null,it.copy(oe),mt.refresh()):oe.equals(ie?.destination||it)||(ie={start:performance.now(),from:it.clone(),destination:oe})}function Le(ht,Jt,oe,ye,Ae){if(ie){let Ce=_e.smoothstep(ht-ie.start,0,1100);it.lerpVectors(ie.from,ie.destination,Ce),mt.refresh(),Ce>=1&&(ie=null)}if(g){let Ce=(ht-g.start)/1200;g.sample(Ce,c.position,h.target),Ce>=1&&(g=null)}if(h.update(),c.updateMatrixWorld(),i&&!s){o.equals(c.matrixWorld)||(a=ht+160);let Ce=ht<a&&_==="Auto"&&!document.hidden;o.copy(c.matrixWorld),r(ht,Ce&&!f)&&(s=!0,mt.quality(.58))}let He=Math.hypot(c.position.y,c.position.z);st.uniforms.brightness.value=.019+.054*_e.smoothstep(He,1,9),yt.animate(ht);let Se=X.tick(c,ht);te.visible=!!pt&&!Se,mt.render(ht,Jt,oe,Z,w(),s,ye,Ae,f),f=!1}return{interrupt(){g=null},scope(ht){$.value!==ht&&($.value=ht,mt.refresh())},locate:x2(l,mt),gates:yt.set,subject:yt.subject,selectSource:yt.source,previewScore:yt.previewScore,selectChannel(ht=-1,Jt=-1,oe=-1){xt.t=ht,xt.d=Jt,yt.channel(ht,Jt,oe)},cell:Ct,expand:Ve,selectEdge(ht=-1,Jt=-1,oe=-1,ye=-1){let Ae=ht<0||Jt<0?0:ht*4+Jt+1;W.x===Ae&&W.y===oe&&W.z===ye||(W.set(Ae,oe,ye),yt.edge(),mt.refresh())},compose:b,outline:bt,install:Gt,dock(ht,Jt){X.show(ht,Jt)},pick:Mt,highlight:Qt,frame:Le,build:ne,fly:C,resize(){A(),mt.refresh(matchMedia("(prefers-reduced-motion: reduce)").matches)},camera:c,controls:h,renderer:t,release:mt.release,delayView(ht){for(let Jt of[g,ie,E])Jt&&(Jt.start+=ht);yt.delay(ht),X.delay(ht)},recover(){mt.restore(),A()},quality(ht){_=ht,mt.quality(ht==="Cinematic"?1:ht==="Performance"?.54:s?.58:1,ht==="Auto"),A()}}}function _g(n,t){let e=new Set,i=0,s=[],r=0,o=(f,_,y)=>Math.min(y,Math.max(_,f)),a=f=>f.target.matches("input,select,textarea");function l(f,_){let y=h.querySelector("#packetLane");if(!y||h.hidden)return!1;_&&y.options.length>1&&(y.selectedIndex=o(y.selectedIndex+_,0,y.options.length-1),y.dispatchEvent(new Event("change")));let v=[...h.querySelectorAll("#flowCells button")],M=v.findIndex(E=>E.getAttribute("aria-pressed")==="true"),S=v[o(M+f,0,v.length-1)];if(S){f&&S.click(),S.focus({preventScroll:!0});let E=S.getBoundingClientRect();(E.top<h.querySelector(".row").getBoundingClientRect().bottom||E.bottom>h.getBoundingClientRect().bottom)&&S.scrollIntoView({block:"center",behavior:"instant"})}return!0}addEventListener("keydown",f=>{if(f.target.closest("dialog")||a(f)||f.metaKey||f.altKey||f.ctrlKey||f.defaultPrevented)return;let _=f.key.toLowerCase();if(_==="m"&&!f.repeat){f.preventDefault(),t.map();return}if(t.board()?.key(f.key)){f.preventDefault();return}if(_.startsWith("arrow")&&f.target.closest("#signal")&&l(+(_==="arrowright")-+(_==="arrowleft"),+(_==="arrowdown")-+(_==="arrowup"))){f.preventDefault();return}(_.startsWith("arrow")||"wasdqe".split("").includes(_))&&(f.preventDefault(),e.add(_)),!f.repeat&&(_==="home"&&t.home(),_==="i"&&t.inspect(),_==="t"&&t.tour(),(_==="["||_==="]")&&t.step(_==="["?-1:1))}),addEventListener("keyup",f=>e.delete(f.key.toLowerCase())),addEventListener("blur",()=>e.clear());let c=document.querySelector("#mini"),h=document.querySelector("aside"),u=document.querySelector("#cursor");c.onclick=f=>{if(!f.detail)return t.map();let _=c.querySelector("svg").getBoundingClientRect(),y=o((f.clientX-_.left)/_.width,0,1),v=o((f.clientY-_.top)/_.height,0,1),M=c.classList.contains("pair"),S=M?v<.37?"encoder":v<.6?"cross":null:null;t.jump(y*32-16,(M?v*2-1:v)*10-5,S)};let{camera:d,controls:p}=n,m=new Fi,x=document.getElementById("snapshot");function g(f){if(x.open){e.clear();let P=navigator.getGamepads?.()?.find(Boolean)?.buttons.map(L=>L.pressed)??[];P[1]&&!s[1]&&x.close(),P[0]&&!s[0]&&document.activeElement?.click();let I=Number(P[13]&&!s[13])-Number(P[12]&&!s[12]);if(I){let L=[...x.querySelectorAll("button,input:not(:disabled)")];L[(L.indexOf(document.activeElement)+L.length+I)%L.length]?.focus()}s=P,i=f;return}let _=Math.min(.05,(f-i)/1e3);i=f;let y=navigator.getGamepads?.()?.find(Boolean),v=P=>Math.abs(y?.axes[P])>.18?y.axes[P]:0,M=P=>Number(e.has(P)),S=M("d")-M("a")+v(0),E=M("w")-M("s")-v(1),T=M("e")-M("q")+(y?.buttons[7]?.value||0)-(y?.buttons[6]?.value||0),b=M("arrowright")-M("arrowleft")+v(2),w=M("arrowdown")-M("arrowup")+v(3);if(y){let P=y.buttons.map(L=>L.pressed),I=L=>P[L]&&!s[L];if(I(8))t.focus();else if(I(2))t.map();else if(I(9))t.home();else if(t.board())t.board().pad(I);else if(!h.hidden&&h.querySelector("#matches")){if(I(1)&&t.close(),I(12)||I(13)||I(0)){let L=Array.from(h.querySelectorAll(".result")),U=L.indexOf(document.activeElement),k=I(0)?Math.max(U,0):U<0?0:o(U+(I(12)?-1:1),0,L.length-1);I(0)?L[k]?.click():L[k]?.focus()}}else{if(h.hidden){let L=Number(I(15))-Number(I(14)),U=Number(I(12))-Number(I(13));(L||U)&&t.tile(L,U)}if(!h.hidden){if(h.querySelector("#packetLane")){let L=Number(I(15))-Number(I(14)),U=Number(I(13))-Number(I(12));(L||U)&&l(L,U)}else h.scrollTop+=((P[13]?1:0)-(P[12]?1:0))*_*415;h.querySelector(".neighbors")&&(I(14)||I(15))&&t.step(I(14)?-1:1)}if(I(0)){let L=h.hidden?null:h.querySelector("#source-record");L?(L.open=!L.open,L.open&&L.scrollIntoView({block:"center"})):!h.hidden&&h.querySelector("#resumeSignal")?h.querySelector("#resumeSignal").click():t.inspect()}I(1)&&t.close(),I(3)&&t.tour(),(I(4)||I(5))&&t.step(I(4)?-1:1)}s=P}else s=[];if(S||E||T||b||w){n.interrupt();let P=Bt(S,T,-E).applyQuaternion(d.quaternion).multiplyScalar(_*7);p.target.add(P),d.position.add(P),(b||w)&&(m.setFromVector3(d.position.clone().sub(p.target)),m.theta-=b*_*1.55,m.phi=o(m.phi+w*_*1.55,.025,Math.PI-.025),d.position.setFromSpherical(m).add(p.target)),p.update()}let A=!!(S||E||T||b||w);if(document.body.classList.contains("riding")||!h.hidden)return A;let C=p.target;r=Math.atan2(d.position.x-C.x,d.position.z-C.z)*180/Math.PI;let R="translate("+o(80+C.x*5,3,157)+" "+o(c.classList.contains("pair")?37.5+C.z*(25/11):25+C.z*5,3,47)+") rotate("+-r+")";return u.getAttribute("transform")!==R&&u.setAttribute("transform",R),A}return g}function bg(n,t="Forward pass"){let{cfg:e,tokens:i,ranking:s,layers:r,encoder:o}=n,a=o?w0(n,!0):[],l=w0(n),c=[...a,...l],h=[],u=0;function d(m,x,g,f,_,y,v){let M=c.slice(u,u+f);u+=f;let S=c[u];h.push({stage:m,title:x,caption:g,block:_,view:y,key:v,operations:M,next:S?.source===M.at(-1).source?S:null})}let p=m=>(100*m).toFixed(2)+"%";if(o){d(0,"Encode the source",o.tokens.length+" source tokens enter a bidirectional stack. Each token gets a 16-channel embedding. The decoder will read the encoded sequence after its own self-attention.",2,void 0,"source");for(let m=0;m<3;m++){let x=o.tokens.length-1,g=Wi(n,!1,m,0,0,x),f=x===0?"There is only one source token, so it gets all the weight.":"The first query can read later tokens. In H1, source key "+(x+1)+" receives "+p(g.weights[x])+" of its attention.";d(0,"Encoder block "+(m+1),f+(m===2?" The final norm prepares the source memory.":" The weighted values feed the residual path and the gated MLP."),m===2?9:8,m+1,"encoder",x)}}d(1,"From words to vectors",(i.length===1?"One token enters.":i.length+" tokens enter in parallel.")+" Each lane carries a 16-channel embedding. "+(e.checkpoint==="Trained"?"This decoder learned from 76 short sentences.":"The decoder starts from seeded weights."),1),d(2,e.position,e.position==="RoPE"?"The input stays unchanged. Each attention block rotates query and key pairs so their dot products can depend on relative position.":e.position==="None"?"No position signal is added. The causal mask still limits each query to its prefix.":"Each channel adds a sinusoid to its embedding. Pairs of channels share a frequency, with a quarter turn between them.",1);for(let m=0;m<3;m++){let x=m+1,g=r[m].rows.at(-1),f=r[m].cache.at(-1).pre,_=g.heads[0],y=_.weights.indexOf(Math.max(..._.weights));if(d(3,e.norm+" gate",e.norm==="LayerNorm"?"The last token has mean "+f.mean.toFixed(3)+" and variance "+f.variance.toFixed(3)+". Center its channels and divide by \u221A(variance + \u03B5).":"The last token has RMS "+f.rms.toFixed(3)+". Scale each token by 1 / \u221A(mean square + \u03B5). The skip path keeps the original vector.",1,x),d(5,"Inside the KV vault",(e.attention==="MLA"?"A four-channel latent reconstructs each head\u2019s key and value.":e.attention+" stores "+n.groups+" key\u2013value "+(n.groups===1?"pair":"pairs")+" per token.")+" This block allocates "+r[m].store.bytes+" bytes in "+e.precision+". The next token can reuse these records.",1,x),d(4,"Four attention heads","Divide the dot products by \u221A4, mask "+(e.mask==="Causal"?"future positions":"future positions and keys outside the last four positions")+", then apply softmax. H1\u2019s strongest weight for the last query is "+p(_.weights[y])+" at K"+(y+1)+".",2,x,void 0,y),d(6,"Add the attention update","Project the four concatenated head outputs and add the result to the incoming stream. For the final token, channel 1 becomes "+g.selfResidual[0].toFixed(3)+".",1,x),o){let v=Wi(n,!0,m,-1,0);d(4,"Cross-attention","The decoder reads the source memory. In H1 the final query gives source key "+(v.k+1)+" a weight of "+p(v.weights[v.k])+". Add the projected value mixture to the stream.",3,x,"cross",v.k)}d(7,e.mlp==="MoE"?"Route to expert "+(g.expert+1):"Expand and gate","Normalize again. Expand 16 channels to 32. Multiply SiLU(gate) by up, project down to 16"+(e.mlp==="MoE"?", scale by the selected router probability":"")+" and add the residual.",3,x)}if(d(8,"Predict the next token","Normalize the last state and project to logits. Softmax at temperature "+e.temperature.toFixed(2)+" gives \u201C"+s[0].token+"\u201D "+p(s[0].p)+". Finish to sample from all 19 words.",3),u!==c.length)throw new Error("Forward pass and tour disagree");return t==="Attention"?h.filter(m=>[2,3,4,5,6].includes(m.stage)&&(!m.block||m.block===1)):t==="Generation"?h.filter(m=>[1,5,7,8].includes(m.stage)&&(!m.block||m.block===3)):h}function ga(n,t){let e=n.operations,i=Math.min(.999999,Math.max(0,t))*e.length,s=Math.floor(i),r=e[s],o=e[s+1]||n.next||r,a=i-s;return{step:r,phase:a,guided:!0,x:r.x+a*(o.x-r.x)}}function Mg({model:n,fly:t,reset:e,release:i,complete:s,openTensor:r,closeTensor:o}){let a=P=>document.getElementById(P),l=typeof SpeechSynthesisUtterance=="function"&&window.speechSynthesis,c=[],h=0,u=0,d=0,p=!1,m=!1,x,g,f,_=0;function y(){!m||!l||(l.cancel(),l.paused&&l.resume())}function v(){if(!m||!l)return;l.cancel();let P=new SpeechSynthesisUtterance(c[h].title+". "+c[h].caption);P.lang="en-US",l.speak(P)}function M(){if(!c.length)return;let P=performance.now();if(g)return R(!0);p?(u=P-_,p=!1,m&&l.paused?l.resume():v()):(p=!0,m&&l.speaking&&l.pause()),a("pause").textContent=p?"Play":"Pause"}function S(P){if(P>=c.length){let L=c.at(-1).stage===8;E(),L&&s();return}y(),h=Math.max(0,P);let I=c[h];a("story").textContent=I.caption,a("storytitle").textContent=I.title,a("counter").textContent=h+1+" / "+c.length+(I.block?" \xB7 Block "+I.block:""),a("back").disabled=!h,a("next").textContent=h===c.length-1?"Finish":"Next \u2192",d=Math.max(6800,I.caption.split(" ").length*375),u=performance.now(),_=0,b(ga(I,0).step),t(I),p||v()}function E(){c.length&&(y(),g&&C(),c=[],f=null,x=null,a("narrator").hidden=!0,a("tour").textContent="Start tour",i())}function T(){e(),c=bg(n(),a("route").value),f=c.flatMap(P=>P.operations),p=matchMedia("(prefers-reduced-motion: reduce)").matches,a("pause").textContent=p?"Play":"Pause",a("narrator").hidden=!1,a("tour").textContent="End tour",S(0)}function b(P){if(x===P)return;x=P;let L=P.values.at(-1)||(P.label==="Logits"?n().logits:n().probabilities);a("operation").textContent=P.label.split(" \xB7 ").slice(P.source?1:0).join(" \xB7 ").replace(/^Block \d · /,""),a("operation").title=P.label;let U=a("traceValues");U.replaceChildren();for(let k of L){let B=document.createElement("i");B.style.backgroundColor=k<0?"#ff558e":"#50f9d7",B.style.opacity=.26+.74*Math.abs(Math.tanh(k)),B.style.height=(.38+.62*Math.abs(Math.tanh(k)))*100+"%",U.append(B)}}function w(){if(c.length){if(g)return R(!0);p||M(),a("narrator").inert=!0,g=r(A,()=>R(!0)),t(c[h]),g(ga(c[h],_/d),f,n())}}function A(P){let I=ga(c[h],_/d).step,L=f[f.indexOf(I)+P];if(!L)return;let U=c.findIndex(V=>V.operations.includes(L));U!==h&&S(U);let k=c[h].operations;_=(k.indexOf(L)+.35)*d/k.length;let B=ga(c[h],_/d);b(B.step),g(B,f,n())}function C(){g=null,o(),a("narrator").inert=!1}function R(P=!1){g&&(C(),t(c[h]),P&&M(),a("pause").focus({preventScroll:!0}))}return a("tourActivity").onclick=w,a("route").onchange=T,a("tour").hidden=!1,a("tour").onclick=()=>c.length?E():T(),a("back").onclick=()=>S(h-1),a("next").onclick=()=>S(h+1),a("pause").onclick=M,a("voice").hidden=!l,a("voice").onclick=()=>{m&&y(),m=!m,a("voice").setAttribute("aria-pressed",m),m&&v()},{end:E,pause:M,paused:()=>p,active:()=>c.length>0,reading:()=>!!g,inspect:w,back:R,step:P=>g?A(P):S(h+P),refocus(){t(c[h]),g?.highlight?.()},delay(P){c.length&&!p&&(u+=P)},tick(P){if(!c.length||(P-u>=d&&!p&&(!m||!l?.speaking)&&S(h+1),!c.length))return null;p||(_=Math.max(0,Math.min(d,P-u)));let I=_/d,L=ga(c[h],I);b(L.step);let U="scaleX("+I+")";return a("stopProgress").style.transform!==U&&(a("stopProgress").style.transform=U),L}}}var h7=n=>n===-1/0?"\u2212\u221E":n===0?"0":Math.abs(n)<1e-4?n.toExponential(2):n.toFixed(5),mr=n=>'<span data-n="'+n+'" title="'+n+'">'+h7(n)+"</span>";function ip(n,t,e,i,s,r){let o=ta(n,t,e,i,r),a=o.terms[s]||o.terms[o.best],l="Q"+(o.q+1)+" \xD7 K"+(a.k+1),c=(u,d)=>'<div class="score-strip"><b>'+u+"</b>"+d.map(mr).join("")+"</div>",h=o.terms.map(u=>{let d="K"+(u.k+1),p=d+" \xB7 "+(u.mask||"exp = "+u.exp+" \xB7 weight = "+u.weight);return'<button type="button" data-key="'+u.k+'" aria-pressed="'+(u===a)+'" aria-label="'+p+'" title="'+p+'" style="--strength:'+100*u.exp+'%" class="'+(u.mask?"disabled-key":"")+'">'+d+"</button>"}).join("");return'<dt id="weightLabel">Softmax \xB7 H'+(e+1)+" \xB7 "+l+'</dt><dd id="scoreNote">'+c("Q\xB7K",a.products)+'<div class="scale-step">Sum '+mr(a.dot)+" \xF7 \u221A"+o.Q.length+" = "+mr(a.raw)+"</div>"+(a.mask?'<div class="mask-step">'+a.mask+" \xB7 score becomes \u2212\u221E</div>":"")+'<div class="scale-step">Subtract max '+mr(o.max)+" \u2192 "+mr(a.shift)+'</div><div class="exp-keys">'+h+'</div><div class="exp-caption">Select a key. Fill shows exp(score \u2212 max). Rose marks the mask.</div><div class="scale-step">exp '+mr(a.exp)+" \xF7 sum "+mr(o.sum)+"<br>Weight "+mr(a.weight)+" \xB7 "+(a.weight*100).toFixed(3)+"%</div>"+c("V",a.V)+c("wV",a.contribution)+c("\u03A3 wV",o.value)+"</dd>"}function Sg(n,t,e,i,s){let r=y0(n.cfg.position);if(!r)return"";let{theta:o,sin:a,cos:l}=df(r*2,e,s),c=M=>M.toFixed(6),h=Array.from({length:r},(M,S)=>"<option"+(S===s?" selected":"")+">Pair "+(S+1)+" \xB7 Channels "+(S*2+1)+" and "+(S*2+2)+"</option>").join(""),u=(M,S,E)=>'<dd title="'+E.join(" ")+'"><b>'+M+"</b> "+S+"</dd>",d=s*2,p=M=>M.slice(d,d+2),m=M=>M.map(c).join("  \xB7  "),x='<dd><select id="pairPlane" aria-label="Position pair">'+h+'</select></dd><dd id="phaseValue" title="'+o+'">\u03B8 = '+e+" / 10000<sup>"+d+"/"+r*2+"</sup> = "+c(o)+" rad</dd>"+u("cos \u03B8 / sin \u03B8",m([l,a]),[l,a]);if(r===8){let M=p(n.embeddings[e]),S=p(n.offsets[e]),E=p(n.input[e]);return x+u("Input pair",m(M),M)+u("Add sin \u03B8 and cos \u03B8",m(S),S)+u("Block input",m(E),E)}let g=n.layers[t],f=g.rows[e].heads[i],_=f.group,y=g.cache[e];x+="<dd>Each pair rotates from (a, b) to (a cos \u03B8 \u2212 b sin \u03B8, a sin \u03B8 + b cos \u03B8). Values stay unchanged by RoPE.</dd>";let v=(M,S,E)=>{let[T,b]=p(S),w=[T*l-b*a,T*a+b*l],A=p(E).map((C,R)=>C-w[R]);return u(M,m([T,b])+" \u2192 "+m(w),[T,b,...w])+(M[0]==="K"&&!y.latent?u("Cache error",m(A),A):"")};return x+=v("Query H"+(i+1),y.q0[i],y.Q[i])+v("Key G"+(_+1),y.k0[_],y.K[_]),y.latent&&(x+="<dd>In this MLA example the cache stores the latent vector. Key reconstruction and rotation happen after the read.</dd>"),x}var wg=n=>n.toFixed(4),sp=n=>(n>0?"+":"")+wg(n);function Tg(n,t,e,i=!1){let{plus:s,minus:r,net:o,peak:a,terms:l}=Gf(n,t),c=50/Math.max(1e-12,s,-r),h=l.map((u,d)=>{let p="Neuron "+(d+1)+" \xB7 "+u,m=Math.abs(u)/Math.max(a,1e-12);return'<button type="button" title="'+p+'" aria-label="'+p+'" aria-pressed="'+(e===d)+'" class="'+(u<0?"negative":"positive")+'" style="--column:'+m+'"><i></i><span>'+(d+1)+"</span></button>"}).join("");return"<dt>32 contributions to C"+(t+1)+'</dt><dd id="summation"><div class="balance"><i style="width:'+-r*c+'%"></i><i style="width:'+s*c+'%"></i></div><div class="balanceValues"><span title="'+r+'">'+sp(r)+'</span><strong title="'+o+'">Net '+wg(o)+'</strong><span title="'+s+'">'+sp(s)+'</span></div><div class="weights32" role="group" aria-label="Select a routed term">'+h+'</div><output title="'+l[e]+'">N'+(e+1)+" \u2192 C"+(t+1)+" &nbsp; "+sp(l[e])+"</output><p>"+(i?"Select a neuron to trace its routed term. The rose and mint bars show the negative and positive totals. The cylinders show the last source token.":"Rose rails sum negative terms. Mint rails sum positive ones. Tap either rail to trace its largest term by magnitude.")+"</p></dd>"}var fe=n=>n===-1/0?"\u2212\u221E":n.toFixed(4);function Wt(n,t,e=-1){return"<dt>"+n+'</dt><dd class="tensor">'+t.map((i,s)=>"<span "+(e===s?'class="term" ':"")+'title="['+s+"] "+i+'" style="background:rgba('+(i>=0?"52,220,194":"229,112,168")+","+(.08+.36*Math.abs(Math.tanh(i)))+')">'+fe(i)+"</span>").join("")+"</dd>"}function po(n,t){return"<dt>"+n+"</dt><dd>\u03BC "+fe(t.mean)+" \xB7 \u03C3\xB2 "+fe(t.variance)+" \xB7 RMS "+fe(t.rms)+"</dd>"+Wt("Normalized",t.output)}function Eg(n,t,e=0,i=n.tokens.length-1,s=0,r="Attention",o=-1,a=()=>{},l=()=>{},c=()=>{},h=()=>{},u=()=>{}){let d="Encoder MLP",p="Source input",m=G=>G===d||G===p;r===p&&!n.encoder&&(r="Input",o=o?.channel??0),r===d&&!n.encoder&&(r="Feed-forward");let x=G=>G==="Feed-forward"||G===d,g=["Input","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Quantization","Training",...n.encoder?[p,"Encoder",d,"Cross-attention"]:[]];t("Tensor inspector",'<div class="pickers"><select id="layer" aria-label="Block"></select><select id="token" aria-label="Token"></select><select id="head" aria-label="Head"></select></div><select id="section" aria-label="Operation"></select><select id="sourceToken" aria-label="Source token" hidden></select><select id="originKey" aria-label="Source key" hidden></select><select id="candidate" aria-label="Predicted token" hidden></select><select id="scalar" hidden aria-label="Stored scalar"></select><select id="neuron" hidden aria-label="Hidden neuron"></select><select id="channel" hidden aria-label="Residual channel"></select><dl id="data"></dl><small>'+n.cfg.checkpoint+" decoder \xB7 \u03B5 = 0.00001 \xB7 hover a value for full precision.</small>");let f=(G,tt,it)=>{let W=document.getElementById(G);return tt.forEach($=>W.add(new Option($))),W.selectedIndex=it,W.onchange=()=>{o=-1,st()},W},_=f("layer",["Block 1","Block 2","Block 3"],e),y=f("token",n.tokens.map((G,tt)=>tt+1+" \xB7 "+G),i),v=f("head",["Head 1","Head 2","Head 3","Head 4"],s),M=f("section",g,Math.max(0,g.indexOf(r))),S=n.encoder?.tokens||[],E=S.length-1,T=G=>S[G]!==void 0?G:E,b=f("originKey",S.map((G,tt)=>"Key "+(tt+1)+" \xB7 "+G),T(o?.key)),w=f("sourceToken",(n.encoder?.tokens||[]).map((G,tt)=>"Source "+(tt+1)+" \xB7 "+G),T(r==="Encoder"||m(r)?o?.query:o?.key)),A=r==="Cross-attention"?o?.channel??0:0;["Encoder","Cross-attention"].includes(r)&&(o=-1);let C=f("candidate",n.ranking.map(G=>G.token+" \xB7 "+(100*G.p).toFixed(3)+"%"),r==="Output"?Math.max(0,o?.rank??o):0),R=n.layers[0].store.width,P=r==="Quantization"?o:null,I=f("scalar",["Largest absolute error",...Array.from({length:R},(G,tt)=>n.cfg.attention==="MLA"?"Latent "+(tt+1):(tt<R/2?"Key ":"Value ")+(tt%(R/2)+1))],Math.min(R,(P?.scalar??-1)+1)),L=P?.bit??-1;r==="Quantization"&&(o=-1);let U=x(r),k=U?o?.index??(o>=32?o-32:0):0,B=f("neuron",Array.from({length:32},(G,tt)=>"Neuron "+(tt+1)),U?o?.neuron??(o>=0&&o<32?o:_h(r===d?n.encoder.layers[e].rows[w.selectedIndex]:n.layers[e].rows[i],o>=32?k:-1)):0),V=f("channel",Array.from({length:16},(G,tt)=>"Channel "+(tt+1)),["Input","Normalization","Residual"].includes(r)?Math.max(0,o):r==="Output"||r===p?o?.channel??0:r==="Cross-attention"?A:k);(["Output","Input","Normalization","Residual",p].includes(r)||U)&&(o=-1);let q=o?.rotor??0;function st(){C.hidden=M.value!=="Output",l(M.value==="Output"?C.selectedIndex:-1,V.selectedIndex),_.disabled=["Output","Training"].includes(M.value),_.disabled&&(_.selectedIndex=2,y.selectedIndex=n.tokens.length-1),b.hidden=M.value!=="Encoder",w.setAttribute("aria-label",M.value==="Encoder"?"Encoder query":m(M.value)?"Source token":"Source key"),w.hidden=![p,"Encoder",d,"Cross-attention"].includes(M.value),y.hidden=v.hidden=m(M.value),y.disabled=M.value==="Encoder"||m(M.value)||_.disabled,v.disabled=!["Attention","Position","KV cache","Cross-attention","Encoder"].includes(M.value);let G=y.selectedIndex,tt=v.selectedIndex,it=_.selectedIndex;I.hidden=M.value!=="Quantization",B.hidden=!x(M.value),V.hidden=B.hidden&&!["Input","Normalization","Residual","Output",p,"Cross-attention"].includes(M.value),M.value==="Quantization"?(L>=n.layers[it].store.bits&&(L=-1),c(it,G,I.selectedIndex-1,L,M.value)):M.value==="KV cache"?c(it,G,tt,-1,M.value):V.hidden?c():c(it,G,V.selectedIndex,B.hidden?-1:B.selectedIndex,M.value);let{cache:W,rows:$}=n.layers[it],ft=$[G],{pre:mt,Q:Tt}=W[G],yt=ft.heads[tt],$t=it?n.layers[it-1].rows[G].output:n.input[G],z=n.cfg.norm,Zt=()=>{if(W[G].latent)return"One latent vector is shared by H1, H2, H3 and H4. Each head reconstructs its own key and value.";let K=ft.heads.flatMap((Y,lt)=>Y.group===yt.group?["H"+(lt+1)]:[]);return"Head "+(tt+1)+" reads KV group "+(yt.group+1)+(K.length===1?" exclusively":", shared by "+K.join(" + "))+"."},At="";switch(M.value){case"Encoder":case"Cross-attention":{let K=M.value==="Cross-attention",Y=K?G:w.selectedIndex,lt=K?w.selectedIndex:b.selectedIndex,Lt=Wi(n,K,it,Y,tt,lt),Vt=Lt.weights[lt],O=Lt.scores[lt],D=Lt.weights.reduce((Z,nt)=>Z+nt,0);if(u(K,it,Y,tt,lt),At='<dt id="sourceRead">H'+(tt+1)+" \xB7 Q"+(Y+1)+" \u2192 K"+(lt+1)+" \xB7 "+(100*Vt).toFixed(3)+"%</dt><dd>"+(K?"A target query reads every source position. This projection uses four KV heads.":n.cfg.attention==="MLA"?"Each source query can read earlier and later positions. All four heads reconstruct keys and values from the shared latent.":"Each source query can read earlier and later positions. KV group "+(Lt.group+1)+" of "+n.encoder.groups+".")+" The highlighted beam carries the chosen key\u2019s weight. Faint lines mark the strongest key at each other head. The four bars show the signed value mixture, with mint above zero and pink below.</dd>"+Wt(K?"Decoder Q":"Source query",Lt.Q)+Wt("Encoder K",Lt.K)+Wt("Encoder V",Lt.V)+Wt("Products / \u221A4",Lt.scaled)+Wt("QK\u1D40 / \u221A4",Lt.scores,lt)+"<dt>Score = "+fe(O)+" \xB7 softmax sum = "+fe(D)+"</dt>"+Wt(K?"Weights over source":"Bidirectional weights",Lt.weights,lt)+Wt("Weighted V from K"+(lt+1),Lt.contribution)+Wt("Value mixture",Lt.value)+ip(n,it,tt,Y,lt,M.value),K){let Z=V.selectedIndex,nt=n.encoder.layers.at(-1).rows[lt].output,dt=Jr(nt,z),ot=z==="LayerNorm",Yt=ot?dt.mean:0,bt=Math.sqrt((ot?dt.variance:dt.rms**2)+1e-5);At="<dt>Memory K"+(lt+1)+" \xB7 "+z+" \xB7 C"+(Z+1)+'</dt><dd id="memoryEquation">('+fe(nt[Z])+" \u2212 "+fe(Yt)+") / "+fe(bt)+" = "+fe(dt.output[Z])+"</dd><dd>Each gold or rose strip stores one signed channel after the last encoder block. The roof repeats the 16 channels in a grid. The decoder projects this vector into keys and values.</dd>"+At,At+=Wt("Source memory at K"+(lt+1),n.encoder.context[lt],Z)+Wt("Last encoder output",nt,Z)+po("Final source "+z,dt)+po(z+" before cross-attention",ft.cross.pre)+Wt("Cross update",ft.cross.update)+Wt("Residual",ft.residual)}else{let Z=n.encoder.layers[it],nt=Z.rows[Y];At+=Wt("Source embedding",n.encoder.embeddings[Y])+Wt("Position offset",n.encoder.offsets[Y])+Wt("Encoder input",n.encoder.input[Y])+po(z+" before source attention",Z.cache[Y].pre)+Wt("After attention",nt.residual)+po(z+" before source MLP",nt.post)+Wt("SiLU(gate) \u2299 up",nt.product)+Wt("MLP update",nt.down)+Wt("Block output",nt.output)+Wt("Final source memory",n.encoder.context[Y])}break}case"Position":{At="<dt>"+n.cfg.position+" \xB7 position "+G+"</dt>",At+=Sg(n,it,G,tt,q),n.cfg.position==="RoPE"?At+="<dd>Each hand shows the angle of one query and key pair. Mint is the first pair, violet the second. Values use zero-based positions and radians. During Q \xB7 KV cache the moving lights sweep out those angles. The fixed hands show the endpoints.</dd>"+Wt("Pair angles \xB7 radians",si(4,G))+Wt("Q before rotation",W[G].q0[tt])+Wt("Q after rotation",Tt[tt])+Wt("K before rotation",W[G].k0[yt.group])+Wt(W[G].latent?"K after reconstruction and rotation":"K after storage",W[G].K[yt.group]):At+="<dd>"+(n.cfg.position==="None"?"No sinusoidal offsets or rotations are applied.":"Each spoke shows one of sixteen sine and cosine offsets. Mint is positive and rose is negative. Follow the lights during the Position step.")+"</dd>"+Wt("Token embedding",n.embeddings[G])+Wt("Position offset",n.offsets[G])+Wt("Embedding + offset",n.input[G]);break}case p:case"Input":{let K=M.value===p,Y=K?n.encoder:n,lt=K?w.selectedIndex:y.selectedIndex,Lt=it?Y.layers[it-1].rows[lt].output:Y.input[lt],Vt=V.selectedIndex,O=Math.max(0,Y.tokenCount-Y.tokens.length),D=Y.embeddings[lt][Vt],Z=Y.offsets[lt][Vt];At="<dt>"+(Y.tokenCount?(K?"Source ":"Token ")+(O+lt+1)+" of "+Y.tokenCount+(O?" \xB7 "+O+" earlier tokens omitted":""):"Empty prompt \xB7 \u2205 placeholder")+"</dt><dd>Position "+lt+" \xB7 Channel "+(Vt+1)+'</dd><dd id="lookup">E '+D.toFixed(6)+" + P ("+Z.toFixed(6)+") = "+Y.input[lt][Vt].toFixed(6)+"</dd><dd>"+(Y.cfg.position==="Sinusoidal"?"The sinusoidal position vector is added before the first block.":Y.cfg.position==="RoPE"?"RoPE rotates queries and keys inside attention. The input offset is zero.":"Position is disabled. The input offset is zero.")+"</dd>"+Wt("Token embedding E",Y.embeddings[lt],Vt)+Wt("Position offset P",Y.offsets[lt],Vt)+Wt("Embedding input \xB7 "+Y.cfg.position,Y.input[lt],Vt)+Wt("Block input",Lt,Vt)+"<dt>Reading the columns</dt><dd>One column per token. Longer bars show larger embedding magnitudes. Mint is positive and rose is negative. The first channel is at the top.</dd><dd>This demo groups consecutive letters and digits, splits punctuation into separate tokens and ignores spaces. It keeps the last 16 tokens. Known inputs ignore case. "+(Y.cfg.checkpoint==="Trained"?"The decoder learned 20 word vectors. Unseen tokens keep a fixed initial vector for each spelling.":"The demo uses a fixed initial vector for each spelling.")+"</dd>";break}case"Normalization":{let K=V.selectedIndex,Y=z==="LayerNorm"?mt.mean:0,lt=Math.sqrt((z==="LayerNorm"?mt.variance:mt.rms*mt.rms)+1e-5);At="<dt>"+z+" \xB7 channel "+(K+1)+"</dt><dd id='normEquation'>("+fe($t[K])+" \u2212 "+fe(Y)+") / "+fe(lt)+" = "+fe(mt.output[K])+"</dd><dd>Violet shows the input and mint shows the result. The orange line marks the mean for LayerNorm. Values are rounded for display.</dd>"+Wt("Pre-attention input",$t)+po("Pre-attention \xB7 "+z,mt)+po("Pre-MLP \xB7 "+z,ft.post);break}case"Training":At=k2(n,Wt);break;case"Quantization":{let K=n.layers[it],{store:Y}=K,{d:lt,binary:Lt,raw:Vt,packet:O,pageByte:D,name:Z,maximum:nt,rmse:dt,errors:ot,reference:Yt}=ph(K,G,I.selectedIndex-1),bt=xt=>xt.toPrecision(7),Xt=L<0?"Choose a bit to trace it.":ha(Y,L)+" \xB7 bit "+(Y.bits-1-L)+" = "+Lt[L],Ht=lt%2?"upper":"lower";At="<dt>"+(Y.precision==="FP8"?"FP8 \xB7 E4M3FN":Y.precision)+" \xB7 "+Z+'</dt><dd id="quantEquation">Before storage '+bt(Yt[lt])+"<br>"+(Y.header?(Y.precision==="FP8"?fh(O.codes[lt]):O.codes[lt])+" \xD7 "+bt(O.scale)+" = ":"Stored ")+bt(O.values[lt])+"<br>Signed error "+bt(ot[lt])+'</dd><dd id="bits" data-bit="'+L+'">'+[...Lt].map((xt,Ct)=>'<button data-kind="'+ha(Y,Ct)+'" aria-pressed="'+(L===Ct)+'" aria-label="'+ha(Y,Ct)+" bit "+(Y.bits-1-Ct)+" equals "+xt+'">'+xt+"</button>").join("")+'</dd><dd id="bitDetail">'+Xt+"<br>Page "+(1+Math.floor(G/Y.pageSize))+" \xB7 byte offset "+D+(Y.bits===4?" \xB7 "+Ht+" half of 0x"+Vt.toString(16).padStart(2,"0"):Y.bits===32?" \xB7 little-endian storage":"")+"</dd><dd>Largest error "+bt(nt)+" \xB7 RMS error "+bt(dt)+" over "+Yt.length+" stored values.</dd><dd>Blue shows the original magnitude and amber the stored magnitude. Rose lamps mark negative values. Read the dial clockwise from the top. Rose is the sign, gold the exponent, blue the fraction and mint the remaining integer bits. A raised light is a one.</dd>"+Wt("Before storage",Yt,lt)+Wt("After storage",O.values,lt)+Wt("Signed errors",ot,lt);break}case"KV cache":{let K=n.layers[it].store,Y=f0(K,G);At="<dt>"+n.cfg.layout+" \xB7 "+n.cfg.precision+"</dt><dd>Page "+(1+Math.floor(G/K.pageSize))+" of "+K.pages.length+" \xB7 slot "+(G%K.pageSize+1)+" of "+K.pageSize+"<br>"+K.bytes+" bytes in this block \xB7 "+n.reuse+" prefix tokens reused</dd><dd id='occupancy'>"+K.count+" / "+K.pageSize*K.pages.length+" slots \xB7 "+K.count*K.stride+" B used \xB7 "+(K.bytes-K.count*K.stride)+" B padding</dd><dd>"+Zt()+(W[G].latent?" Amber lamps show the latent channels.":" Blue lamps show keys and violet lamps show values.")+" Each lamp gets brighter with magnitude.</dd>",K.header&&(At+="<dt>Per-token scale</dt><dd>"+Y.scale+"</dd>"+Wt(K.precision==="FP8"?"E4M3FN \xB7 unsigned bytes":"Signed codes",Y.codes)),At+=Wt(W[G].latent?"Latent KV":"All keys, then values",Y.values)+Wt("Head key",W[G].K[yt.group])+Wt("Head value",W[G].V[yt.group]);break}case"Attention":{let K=yt.group;At="<dt>"+n.cfg.attention+" \xB7 "+n.cfg.mask+(W[G].latent?" \xB7 H"+(tt+1)+" reconstruction":" \xB7 KV group "+(K+1))+"</dt><dd>"+Zt()+"</dd><dd>"+n.reuse+" cached prefix tokens reused</dd>"+(n.cfg.position==="RoPE"?Wt("Q before RoPE",W[G].q0[tt])+Wt("K before RoPE",W[G].k0[K])+Wt("Rotation angles \xB7 radians",si(4,G)):"")+Wt("Q \xB7 query",Tt[tt])+Wt("K \xB7 this token",W[G].K[K])+Wt("V \xB7 this token",W[G].V[K])+(W[G].latent?Wt("Latent KV",W[G].latent):"")+Wt("QK\u1D40 / \u221A4",W.map(Y=>Pn(Tt[tt],Y.K[K])/2))+Wt("After mask",yt.scores)+Wt("Softmax weights",yt.weights)+Wt("\u03A3 weight \xD7 V",yt.value)+Wt("Concatenate heads \xB7 project",ft.attention)+ip(n,it,tt,G,o,M.value);break}case"Residual":{let K=V.selectedIndex,Y=(lt,Lt,Vt)=>fe(lt[K])+" + ("+fe(Lt[K])+") = "+fe(Vt[K]);At="<dt>Channel "+(K+1)+' \xB7 residual additions</dt><dd id="residualEquation">Self \xB7 '+Y($t,ft.attention,ft.selfResidual)+(ft.cross?"<br>Cross \xB7 "+Y(ft.selfResidual,ft.cross.update,ft.residual):"")+"<br>MLP \xB7 "+Y(ft.residual,ft.down,ft.output)+"</dd><dd>Each strand carries one channel. Height at a junction gives its value on a shared scale. Amber, rose and violet show the attention, cross-attention and feed-forward updates.</dd>"+Wt("x",$t,K)+Wt("Attention",ft.attention,K)+Wt("x + self-attention",ft.selfResidual,K)+(ft.cross?Wt("Cross update",ft.cross.update,K)+Wt("r after cross-attention",ft.residual,K):"")+Wt("MLP",ft.down,K)+Wt("y = r + MLP",ft.output,K);break}case d:case"Feed-forward":{let K=M.value===d?n.encoder.layers[it].rows[w.selectedIndex]:$[G],Y=B.selectedIndex,lt=V.selectedIndex,Lt=K.downWeights[lt],Vt=Lt.map((Z,nt)=>Z*K.product[nt]),O=K.gate[Y],D=O/(1+Math.exp(-O));At="<dt>"+n.cfg.mlp+" \xB7 neuron "+(Y+1)+" \u2192 channel "+(lt+1)+'</dt><dd id="mlpEquation">SiLU('+fe(O)+") = "+fe(D)+"<br>"+fe(D)+" \xD7 "+fe(K.up[Y])+" = "+fe(K.product[Y])+"<br>\xD7 W\u2193 = "+fe(K.product[Y])+" \xD7 "+fe(Lt[Y])+" = "+fe(Vt[Y])+'<br><span id="routedTerm" title="'+Vt[Y]*K.routing[K.expert]+'">N'+(Y+1)+" \u2192 C"+(lt+1)+" \xB7 "+fe(Vt[Y])+" \xD7 "+fe(K.routing[K.expert])+" = "+fe(Vt[Y]*K.routing[K.expert])+"</span><br>\u03A3\u2083\u2082 \xD7 route = "+fe(Pn(Lt,K.product))+" \xD7 "+fe(K.routing[K.expert])+" = "+fe(K.down[lt])+"</dd><dd>One routed term feeds the selected channel. The last line sums all 32 terms with the same route weight. Height scales by the peak magnitude of each bank. A rose ring at the base and cap marks a negative value.</dd>"+Tg(K,lt,Y,M.value===d)+(K.routing.length>1?Wt("Router \xB7 expert "+(K.expert+1),K.routing,K.expert):"")+Wt("Gate",K.gate,Y)+Wt("Up",K.up,Y)+Wt("SiLU(gate) \u2299 up",K.product,Y)+Wt("Down row \xB7 weights",Lt,Y)+Wt("Terms before routing",Vt,Y)+Wt("Down \xB7 weighted output",K.down,lt);break}case"Output":{let K=V.selectedIndex,{item:Y,weights:lt,products:Lt,state:Vt,shifted:O,total:D,numerator:Z,max:nt}=Ps(n,C.selectedIndex);At="<dt>Unembedding \xB7 "+Y.token+"</dt><dd id='logit'>Logit "+fe(Y.logit)+" \xB7 T "+n.cfg.temperature.toFixed(2)+" \xB7 softmax(logits / T) \u2192 "+(100*Y.p).toFixed(3)+"%</dd><dt>Channel "+(K+1)+' \xB7 weight \xD7 state</dt><dd id="projectionFactor" title="'+lt[K]+" \xD7 "+Vt[K]+" = "+Lt[K]+'">'+fe(lt[K])+" \xD7 "+fe(Vt[K])+" = "+fe(Lt[K])+"</dd>"+Wt("W \xD7 final state \xB7 16 terms",Lt,K)+'<dd>Sum the 16 terms to get this logit. On the projection wall, each column is a word. Channel one is at the bottom. Gold adds and violet subtracts. Ring length shows magnitude relative to the largest of all 304 products.</dd><dt>Stable softmax</dt><dd id="posterior" title="'+Z+" / "+D+" = "+Y.p+'">Logit / T \u2212 max = '+fe(Y.logit/n.cfg.temperature)+" \u2212 ("+fe(nt)+") = "+fe(O)+"<br>exp("+fe(O)+") / \u03A3 exp = "+fe(Z)+" / "+fe(D)+"<br>p = "+Y.p.toPrecision(7)+"</dd><dt>Probability tower \xB7 rank "+(C.selectedIndex+1)+"</dt><dd>The line connects this word to its projection column. Above the plinth, height is proportional to "+(n.heightScale==="Linear"?"p, the sampling probability.":"\u221Ap, the square root of the sampling probability. This makes small values easier to see.")+" The tallest word sets the scale. The sampler always uses p.</dd>"+po("Final token \xB7 "+z,n.final)+Wt("Unembedding row",lt,K)+"<dt>Vocabulary \xB7 logit \xB7 probability</dt>"+n.ranking.map((dt,ot)=>'<button class="prob" aria-pressed="'+(ot===C.selectedIndex)+'" style="--p:'+dt.p*100/n.ranking[0].p+'%"><b>'+dt.token+"</b><span>"+fe(dt.logit)+"</span><span>"+(100*dt.p).toFixed(3)+"%</span></button>").join("");break}}M.value==="Attention"?a(it,tt,G,o):a();let Dt=document.getElementById("data");Dt.innerHTML=At,Dt.querySelectorAll("#scoreNote button").forEach((K,Y)=>{K.onclick=()=>{M.value==="Encoder"?b.selectedIndex=Y:M.value==="Cross-attention"?w.selectedIndex=Y:o=Y;let lt=Dt.closest("aside"),Lt=K.getBoundingClientRect().top;st();let Vt=Dt.querySelectorAll("#scoreNote button")[Y];lt.scrollTop+=Vt.getBoundingClientRect().top-Lt,Vt.focus({preventScroll:!0})}});let Rt=Dt.querySelector("#pairPlane");if(Rt&&(Rt.onchange=()=>{q=Rt.selectedIndex,st(),document.getElementById("pairPlane").focus({preventScroll:!0})}),M.value==="Output"){let K=Dt.querySelector(".tensor");K.id="logitTerms",Array.from(K.children).forEach((Y,lt)=>{let Lt=document.createElement("button");Lt.type="button",Lt.setAttribute("aria-label","Channel "+(lt+1)+" \xB7 "+Y.title.split(" ")[1]),Lt.setAttribute("aria-pressed",String(lt===V.selectedIndex)),Y.replaceWith(Lt),Lt.append(Y),Lt.onclick=()=>{let Vt=Lt.getBoundingClientRect().top;V.selectedIndex=lt,st();let O=Dt.querySelector("#logitTerms").children[lt];Dt.closest("aside").scrollTop+=O.getBoundingClientRect().top-Vt,O.focus({preventScroll:!0})}})}if(x(M.value)){let K=()=>Dt.querySelectorAll(".weights32 button");K().forEach((Y,lt)=>Y.onclick=()=>{let Lt=Dt.closest("aside"),Vt=Y.getBoundingClientRect().top;B.selectedIndex=lt,st();let O=K()[lt];Lt.scrollTop+=O.getBoundingClientRect().top-Vt,O.focus({preventScroll:!0})})}if(M.value==="Training"&&kh(document.getElementById("trainingControls"),n,K=>{let Y=document.activeElement?.id;h(K),st(),Y&&document.getElementById(Y)?.focus({preventScroll:!0})},!0),M.value==="Quantization"&&Dt.querySelectorAll("#bits button").forEach((K,Y)=>K.onclick=()=>{L=Y,st(),Dt.querySelectorAll("#bits button")[Y].focus({preventScroll:!0})}),M.value==="Output"&&Dt.querySelectorAll(".prob").forEach((K,Y)=>K.onclick=()=>{C.selectedIndex=Y,st(),C.closest("aside").scrollTop=0}),M.value==="Attention"){let K=document.createElement("div");if(K.className="heat",K.style.setProperty("--n",$.length),$.forEach((Y,lt)=>Y.heads[tt].weights.forEach((Lt,Vt)=>{let O=document.createElement("button");O.style.background=Lt?"rgba(83,242,216,"+(.12+Lt*.88)+")":"#472838",O.title="Query "+(lt+1)+" \u2192 key "+(Vt+1)+" \xB7 "+Lt,O.setAttribute("aria-label",O.title),O.onclick=()=>{y.selectedIndex=lt,o=Vt,st()},lt===G&&(O.style.outline="1px solid white"),lt===G&&Vt===o&&O.classList.add("chosen"),K.append(O)})),Dt.insertAdjacentHTML("afterbegin",'<dt>Queries \u2193 \xB7 keys \u2192</dt><dd id="edge">Select a square. Rose means masked.</dd>'),Dt.firstChild.after(K),o>=0){let Y=document.getElementById("edge"),lt=W[o],Lt=Pn(Tt[tt],lt.K[yt.group])/2;Y.textContent="Q"+(G+1)+" \u201C"+n.tokens[G]+"\u201D \u2192 K"+(o+1)+" \u201C"+n.tokens[o]+"\u201D \xB7 "+fe(Lt)+(yt.weights[o]===0?" \xB7 masked to \u2212\u221E":"")+" \xB7 "+(100*yt.weights[o]).toFixed(3)+"%",Y.insertAdjacentHTML("afterend",Wt("Selected key",lt.K[yt.group])+Wt("V \xD7 attention weight",lt.V[yt.group].map(Vt=>Vt*yt.weights[o])))}}}st()}var H=n=>document.querySelector(n),u7={search:"M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",settings:"M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M7 4h4v4H7zM13 10h4v4h-4zM9 16h4v4H9z",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",home:"M3 10 12 2l9 8v11h-6v-7H9v7H3Z",terminal:"M4 6l6 6-6 6m9 0h7",loop:"M4 11V6h16l-4-4m4 11v5H4l4 4",play:"M6 3v18l14-9Z"};function Fg(){document.querySelectorAll("i[data-icon]").forEach(n=>n.outerHTML='<svg viewBox="0 0 24 24"><path d="'+u7[n.dataset.icon]+'"/></svg>')}Fg();var jn=[["Overview",-1.6,"#64f7dc"],["Embedding",-13,"#62efd6"],["Position",-10.8,"#54d6f7"],["Normalization",-9.6,"#66bcff"],["Attention",-8,"#82a0ff"],["KV cache",-8,"#6699ee"],["Residual",-.9,"#a89bff"],["Feed-forward",2.2,"#ce91ff"],["Output",13.5,"#ffc778"],["Training",2.65,"#ff94ab"],["Quantization",10.5,"#ffb986"]],Ai=await C2(n=>{H("#boot").firstChild.textContent="Loading stations \xB7 "+n+" of 256\u2026 "}).catch(n=>{throw H("#boot").firstChild.textContent="The station library is incomplete. ",H("#retryScene").hidden=!1,n});H("#boot").firstChild.textContent="Starting WebGL\u2026 ";function d7(){try{return vg(H("#world"))}catch(n){throw H("#boot").firstChild.textContent="WebGL 2 is unavailable. Enable acceleration or ",n}}var Pe,up=D2(),Be={...xh},_t=d7(),zs=H("#prompt"),dp=a2(zs),Ln=O2(_t),yr=$m({flight:fp,pause:()=>nn.review.active()?nn.review.toggle():Ee.active()?Ee.pause():pe!==null&&Os()}),_r=8e3,bn=null,Ag="Auto",Us="Auto";function Ti(){Ln.end(),document.body.classList.remove("riding"),H("#ride").setAttribute("aria-pressed","false")}function fp(){if(H("#tip").hidden=!0,Ln.active()){Ti(),ke(0);return}an(),_t.dock(null),Pu(),_r=16500,dn=-1,H("#headbar").hidden=!0,Xe=!1,nn.load(null),_t.gates(0),H("#gatebar").hidden=!0,_t.expand(),_t.selectEdge(),_t.cell(),Ln.begin(),document.body.classList.add("riding"),H("#ride").setAttribute("aria-pressed","true")}H("#ride").onclick=fp;H("#rowScope").onchange=Gg;for(let n of["mask","attention"]){let t=H("#deck-"+n);t.onchange=()=>{Be[n]=t.value,Mn(),H("#phase").textContent=t.value+" active"}}var at,pe=null,ae=0,Je=!1,Xe=!1,Tn=null,gn=-1,xa=!1,go="",Dn,Cg,Rg,qi,Jn;function Su(){at===Cg&&Rg===at.ranking&&Dn.duration===_r||(Cg=at,Rg=at.ranking,Dn=T2(at,_r))}function Ug(n,t=qi){pe===null||!t||!Dn.steps.includes(t.step)||(bn===null&&Os(),Lu(t.elapsed),Pe&&an(),Jn=Mf(Fn,pp,Os,n),Jn(t,Dn.steps,at))}var wu=1;function op(n){return pe===null?0:Math.max(0,((bn??n)-pe)*wu)}function f7(n){if(!Number.isFinite(n)||n<.1||n>2)return;let t=bn??xo??performance.now();pe!==null&&(pe=t-op(t)/n),wu=n}function pp(n){if(pe===null||Gn)return;bn===null&&Os(),Su();let t=Dn.steps.indexOf(qi?.step);Lu(Dn.seek(Math.max(0,t)+n)),Jn&&Jn(qi,Dn.steps,at)}var Ng=Qm(f7,pp);H("#readout").onclick=()=>Ug();var en=null,Gn=!1;function Bs(){en=null,Gn=!1,H("#phase").disabled=!0,H("#phase").title=""}function Og(){en&&(Gn&&bn===null&&Os(),p2(en,Fn,Gn?()=>{an(),bn!==null&&Os()}:null))}H("#phase").onclick=Og;function zg(n=performance.now(),t=!1){let e=vh(at),i=e.token;en={...e,started:n,elapsed:0,count:at.tokenCount,loop:t,heightScale:at.heightScale,temperature:at.cfg.temperature,cfg:{...at.cfg}},H("#phase").disabled=!1,H("#phase").title="Inspect the random draw",zs.value=(go?go+" ":"")+i,dp.settle();let s=e.p;H("#phase").textContent="Sampled \u201C"+i+"\u201D \xB7 "+(100*s).toFixed(2)+"%",H("#readout").textContent=at.ranking.slice(0,3).map(r=>r.token+" "+(100*r.p).toFixed(1)+"%").join("   \xB7   "),H("#readout").hidden=!1}var ap;zs.addEventListener("input",Bg);zs.addEventListener("compositionend",Bg);function Bg(n){Bs(),pe!==null&&Ki(),Ee.active()&&Ee.end(),clearTimeout(ap),n.isComposing||(ap=setTimeout(()=>Mn(at),220)),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input"}_t.install(Ai,jn);function Vg(){if(!H("#bytes"))return;let n=at.layers[0].store;H("#bytes").textContent=n.bytes*3+" bytes allocated across 3 decoder self-attention KV stores \xB7 "+n.pages.length+" "+(n.pages.length===1?"page":"pages")+" per block \xB7 "+n.stride+" bytes per token per block. Includes padding and scales. Inspector copies excluded."}function mp(){let n=H("#leaders");n.replaceChildren(),at.ranking.slice(0,3).forEach(({token:t,p:e},i)=>{let s=document.createElement("button");s.textContent=t+" "+(100*e).toFixed(1)+"%",s.onmouseenter=()=>_t.outline(i),s.onmouseleave=()=>{H("aside").hidden&&_t.outline()},s.onclick=()=>br(at,Fn,2,at.tokens.length-1,0,"Output",i),n.append(s)}),H("#degree").textContent=Be.temperature.toFixed(2)}H("#heightScale").onchange=n=>{at.heightScale=n.target.value,en&&(en={...en,heightScale:at.heightScale}),_t.build(at)};var Q0=0;H("#temperature").oninput=n=>{en&&(Gn&&Ki(),Bs(),H("#phase").textContent="Temperature changed",H("#readout").hidden=!0),Be.temperature=Number(n.target.value),at.cfg.temperature=Be.temperature,Object.assign(at,g0(at,Be.temperature)),mp(),cancelAnimationFrame(Q0),Q0=requestAnimationFrame(()=>{Q0=0,_t.build(at)})};function Mn(n,t=!1){clearTimeout(ap);let e=zs.value.trim();if(!at||t&&at.reuse||e!==go||JSON.stringify(Be)!==JSON.stringify(at.cfg)){Bs(),go=e,cancelAnimationFrame(Q0),Q0=0;let s=at?.tokens.length;if(at=up.attach(yh(go,Be,n)),at.heightScale=H("#heightScale").value,_t.build(at),Je&&Yi.load(at),Xe&&nn.load(at,$e),gn>=0&&s!==at.tokens.length&&(gn=Math.min(gn,at.tokens.length-1),!Ns&&!Ln.active()&&Xg(!1)),Tn&&!Ns&&!Ln.active()&&s!==at.tokens.length&&Eu(!1),dn>=0&&s!==at.tokens.length&&!Ns){let r=ds;ke(4,!1,Bt(-8+dn*7,0,0)),vo(r)}}Hg(),mp(),H("#sourceNav").hidden=!at.encoder;let i=H("#mini");i.classList.toggle("pair",!!at.encoder),i.setAttribute("aria-label",at.encoder?"Minimap. Encoder above, cross-attention between stacks and decoder below. Enter opens the flight map.":"Minimap. Choose a location in the decoder. Enter opens the flight map."),Vg(),Cu(),!H("aside").hidden&&H("#compare")&&Jg(),!H("aside").hidden&&H("#layer")&&br(at,Fn,H("#layer").selectedIndex,Math.min(at.tokens.length-1,H("#token").selectedIndex),H("#head").selectedIndex,H("#section").value,["Encoder","Cross-attention"].includes(H("#section").value)&&kn?{query:kn.q,key:kn.k,channel:H("#channel").selectedIndex}:H("#section").value==="Output"?{rank:H("#candidate").selectedIndex,channel:H("#channel").selectedIndex}:["Feed-forward","Encoder MLP","Source input"].includes(H("#section").value)?{query:H("#sourceToken").selectedIndex,channel:H("#channel").selectedIndex,index:H("#channel").selectedIndex,neuron:H("#neuron").selectedIndex}:H("#section").value==="Quantization"?{scalar:H("#scalar").selectedIndex-1,bit:Number(H("#bits")?.dataset.bit??-1)}:["Input","Normalization","Residual"].includes(H("#section").value)?H("#channel").selectedIndex:-1),nc()}function cp(){return Us==="Last query"||Us==="Auto"&&at.tokens.length>8}function Hg(){for(let n of["mask","attention"])H("#deck-"+n).value=at.cfg[n];_t.scope(cp()?at.tokens.length-1:-1),H("#rowScope").value=cp()?"Last query":"All queries",H("#rowScope").title=Us==="Auto"?"Auto shows the last query above eight tokens":Us,H("#beamScope")&&(H("#beamScope").value=Us),nc()}function Gg(n){Us=n.target.value,Hg()}function nc(){if(qe&&at.encoder){H("#meta").textContent="Block "+($e+1)+" / "+at.encoder.tokens.length+" source \xB7 "+at.tokens.length+" target";return}let n=at.tokens.length,t=jn[ae][0],e=n===1?" token":" tokens";H("#meta").textContent=dn>=0||Xe?"Block "+((Xe?$e:dn)+1)+" / "+at.cfg.attention+" \xB7 "+n+e:ae?([3,5,6,7,10].includes(ae)?"Block "+($e+1):"Decoder")+" / "+t+" \xB7 "+n+e:at.encoder?"3 + 3 blocks \xB7 "+at.encoder.tokens.length+" source \xB7 "+n+" target":"3 layers \xB7 4 heads \xB7 "+n+" tokens \xB7 "+Ai.length+" entries",cp()&&(dn>=0||!ae)&&(H("#meta").textContent+=" \xB7 Q"+n),at.lesson.steps>0&&(H("#meta").textContent+=" \xB7 "+at.lesson.steps+" SGD")}var Ns=!1;function us(n=!0){H("#tip").hidden=!0,n!==Ns&&(Ns=n,document.body.classList.toggle("free-camera",n))}var dn=-1,ds=-1;function vo(n){ds=n,_t.selectEdge(dn,n),H("#headbar").querySelectorAll("button:not(#scoreEnter)").forEach((t,e)=>t.setAttribute("aria-pressed",String(e-1===n)))}for(let n=-1;n<4;n++){let t=document.createElement("button");t.textContent=n<0?"All":"H"+(n+1),t.style.setProperty("--tone",wi[n]||"#d4e3fa"),t.setAttribute("aria-label",n<0?"All heads":"Isolate head "+(n+1)),t.onclick=()=>vo(n===ds?-1:n),H("#headbar").append(t)}var gp=(n,t,e,i)=>{br(at,Fn,n,e,t,"Attention",i),H("#scoreNote")?.scrollIntoView({block:"center",behavior:"instant"})},nn=Lm(_t.selectEdge,n=>{let t=$e,e=n?Math.max(0,ds):nn.state().head;ke(4,!1,Bt(-8+t*7,.5,0),null,n?"scores":null),n?nn.choose(e,-1,-1):vo(e),history.pushState(null,"","#flight/"+(n?"scores":"4")+"/"+(t+1))},gp,_t.previewScore);function br(n,t,e,i,s,r,o=-1){Eg(n,t,e,i,s,r,o,(a,l,c,h)=>{if(Xe){if(a==null)return;a!==$e&&(ke(4,!1,Bt(-8+a*7,.5,0),null,"scores"),history.replaceState(null,"","#flight/scores/"+(a+1))),nn.choose(l,c,h)}else a==null?_t.selectEdge(dn,ds):(dn>=0&&dn!==a&&(ke(4,!1,Bt(-8+a*7,5.43,0)),history.replaceState(null,"","#flight/4/"+(a+1))),_t.selectEdge(a,l,c,h))},(a,l)=>Je?Yi.match(a,l):_t.outline(a,l),(a,l,c,h,u)=>{if(u&&u!==(ae===1?"Input":jn[ae][0])){_t.selectChannel();return}a!=null&&[3,5,6,7,10].includes(ae)&&$e!==a&&(ke(ae,!1,Bt(-9.6+a*7,0,0)),history.replaceState(null,"","#flight/"+ae+"/"+(a+1))),ae===1&&u==="Input"?ya(l,c):_t.selectChannel(l,c,h)},Au,(a,l,c,h,u)=>{if(!n.encoder||!qe)return;let d=a?"cross":"encoder";(qe!==d||l!==$e)&&Ei(d,!1,l,!0),yo(c,h,u)})}var $e=0,qe=null,kn=null,Mr=-1,Sr=0;function Tu(){return at.tokens[Mr]?Mr:at.tokens.length-1}function Wg(){return Wm(innerWidth,innerHeight,at.tokens.length,gn)}function Xg(n){let{position:t,offset:e}=Wg();_t.fly(t,e,n)}function bu(n){if(Pe||Ee.active()||pe!==null)return;let t=Math.max(-1,Math.min(at.tokens.length-1,n));ke(2,!1,null,null,t),history.replaceState(null,"",t<0?"#flight/2":"#flight/2/dial?view=1&q="+(1+t)+"&position="+Be.position)}function p7(n){let t=document.createElement("select");t.id="dialToken",t.setAttribute("aria-label","Focus position dial"),t.add(new Option("All dials")),at.tokens.forEach((e,i)=>t.add(new Option(1+i+" \xB7 "+e))),t.selectedIndex=1+gn,t.onchange=()=>bu(t.selectedIndex-1),n.append(t)}function qg(){return Om(innerWidth,innerHeight,at.tokens.length,Tu(),Tn==="zoom")}function Eu(n){let{position:t,offset:e}=qg();_t.fly(t,e,n)}function Yg(n){Pe||Ee.active()||(pe!==null&&Ki(),ke(1,!1,null,null,n),history.pushState(null,"","#flight/1"+(n?"/"+n:"")))}function ya(n,t){Mr=n<at.tokens.length?n:-1,Sr=t;let e=Tu();if(_t.selectChannel(e,t),Tn&&_t.cell(e,t),H("#lane")){H("#lane").selectedIndex=e,H("#component").selectedIndex=t;let i=s=>s.toFixed(4);H("#sum").textContent="E "+i(at.embeddings[e][t])+" + P ("+i(at.offsets[e][t])+") = "+i(at.input[e][t])}}function m7(n){function t(l,c,h){let u=document.createElement("select");return u.id=l,u.setAttribute("aria-label",c),h.forEach(d=>u.add(new Option(d))),n.append(u),u}let e=t("inputView","Embedding view",["Bars","Tokens","Zoom"]),i=[null,"tokens","zoom"];e.selectedIndex=i.indexOf(Tn),e.onchange=()=>Yg(i[e.selectedIndex]);let s=t("lane","Input token",at.tokens.map((l,c)=>c+1+" \xB7 "+l)),r=t("component","Embedding channel",Array.from({length:16},(l,c)=>"Ch "+(c+1))),o=document.createElement("output");o.id="sum",n.append(o),s.onchange=r.onchange=()=>{ya(s.selectedIndex,r.selectedIndex),Tn==="zoom"&&(us(!1),Eu(!1))},ya(Mr,Sr);let a=t("embeddingMode","Position encoding",["RoPE","Sinusoidal","None"]);a.value=at.cfg.position,a.onchange=()=>{Be.position=a.value,Mn(),H("#phase").textContent="Embedding \xB7 "+Be.position}}function Au(n){pe!==null&&Ki(),zs.value.trim()!==go&&Mn();let t=at.lesson;Bs(),up.change(at,n),_t.build(at),mp(),nc(),Cu(),H("#readout").hidden=!0,H("#phase").textContent=n==="step"?"Loss "+t.before.toFixed(3)+" \u2192 "+at.lesson.before.toFixed(3):n==="reset"?Be.checkpoint+" weights restored":"Target \u201C"+at.vocab[at.lesson.target]+"\u201D \xB7 "+at.lesson.method}function Cu(){let n={1:["position","RoPE","Sinusoidal","None"],2:["position","RoPE","Sinusoidal","None"],3:["norm","RMSNorm","LayerNorm"],5:["layout","Dense","Paged"],7:["mlp","SwiGLU","MoE"],10:["precision","FP32","FP8","INT8","INT4"]},t=H("#gatebar");if(qe&&at.encoder&&!Pe){t.hidden=!1,E7(t);return}let e=n[ae];if(ae===9&&!Pe){t.hidden=!1,kh(t,at,Au);return}if(t.hidden=!e||!!Pe,t.hidden)return;t.replaceChildren(),ae===1&&m7(t);let[i,...s]=e;if(ae===5)for(let[r,o,a]of[["attention","KV grouping",["MHA","GQA","MQA","MLA"]],["precision","KV precision",["FP32","FP8","INT8","INT4"]]]){let l=document.createElement("select");l.id="vault-"+r,l.setAttribute("aria-label",o),a.forEach(c=>l.add(new Option(c))),l.value=at.cfg[r],l.onchange=()=>{Be[r]=l.value,Mn(),H("#phase").textContent=Be[r]+" active"},t.append(l)}for(let r of s){let o=document.createElement("button");o.type="button",o.textContent=r,o.setAttribute("aria-pressed",String(at.cfg[i]===r)),o.onclick=()=>{Be[i]=r,Mn(),H("#readout").hidden=!0,H("#phase").textContent=r==="None"?"Position disabled":r+" active",t.querySelectorAll("button").forEach(a=>a.setAttribute("aria-pressed",String(a.textContent===r)))},t.append(o)}ae===2&&p7(t)}var g7=[null,[-7,8,6],[-7,3,8],[-7,4,10],[-10,3.05,5.65],[-2,1,7],[-3,4,9],[-5,7,9],[13.75,6.2,10.5],[-2,1,8],[-2,1,6]],Mu=null,J0,Yi=Km({fly:({target:n,offset:t},e)=>{us(!1),_t.fly(Bt(...n),Bt(...t),e)},inspect:n=>br(at,Fn,2,at.tokens.length-1,0,"Output",n),outline:_t.outline});function ke(n,t=!1,e=null,i=null,s=null){_t.cell(),Tn=n===1&&!Pe&&(s==="zoom"||s==="tokens")?s:null,document.body.classList.toggle("token-view",!!Tn),Je=n===8&&s==="logits",Xe=n===4&&!Pe&&s==="scores",gn=n===2&&!Pe&&Number.isInteger(s)?Math.max(-1,Math.min(s,at.tokens.length-1)):-1,qe=Je||Tn||Xe||n===2?null:s,H("#projector").hidden=H("#focusTerm").hidden=!Je,document.body.classList.toggle("projecting",Je);let r=H("#project");r.title=Je?"Show probability skyline":"Inspect the projection wall",r.textContent=Je?"Skyline":"Logits",qe||(kn=null),Ti(),ae=n,Pe||_t.dock(null,t),n!==1&&(Mr>=0||Sr!==0)&&(Mr=-1,Sr=0,_t.selectChannel()),us(!1),_t.outline(),H("#prediction").hidden=n!==8||!!Pe;let o=n===4&&!Xe&&!Pe&&(e?.z??0)>-4,a=Math.max(0,Math.min(2,Math.floor(((e?.x??jn[n][1])+10)/7)));dn=o?a:-1,H("#headbar").hidden=dn<0,Xe||vo(-1),nn.load(Xe?at:null,a),_t.expand(dn,t),$e=a;let l=!Tn&&!Pe&&[1,2,3,5,6,7,9,10].includes(n);if(_t.gates(Xe?14:Je?13:qe?qe==="cross"?12:11:l||o?n:0,a,t),l&&n===1){let u=innerWidth/innerHeight;e=Bt(-13.48,2.82,0),i=(u<.76?Bt(-11.8,1.64,.92):Bt(-12.56,2.46,3.76)).multiplyScalar(Math.max(1,1.03/u,Math.min(1.41,720/innerHeight)))}else if(l&&n===6)e=Bt(-7.9+7*a,-1.35,7.63),i=Bt(-4.5,6.9,14.3).multiplyScalar(Math.max(1,1.02*innerHeight/innerWidth,Math.min(1.3,720/innerHeight)));else if(l&&n===9)e=Bt(2.65,-2.15,7.45),i=Bt(-2.62,8.17,15.12).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,732/innerHeight)));else if(l&&n===10)e=Bt(-3.5+a*7,-1.34,7.94),i=Bt(-3.55,4.52,12.44).multiplyScalar(Math.max(1,1.1*innerHeight/innerWidth,Math.min(1.36,720/innerHeight)));else if(l&&n===5)e=Bt(-8+a*7,-1.33,7.54),i=Bt(-3.28,1.68,13.64).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,714/innerHeight)));else if(l&&n===7)e=Bt(-4.7+a*7,5.86+1.37,0),i=Bt(-3.25,9.25,14.05).multiplyScalar(Math.max(1,.94*innerHeight/innerWidth));else if(l){let u=n===2?-10.75:-9.6+a*7,d=innerWidth/innerHeight;e=Bt(u,n===3?4.78:at.tokens.length>6?4.74:4.02,0),i=d<.8?Bt(-10,1.5,.9).multiplyScalar(1.15/d):Bt(-9.65,2.27,3.48).multiplyScalar(Math.max(1,.99/d))}if(Cu(),Xe&&({position:e,offset:i}=Tm(a,innerWidth,innerHeight)),o&&({position:e,offset:i}=bm(at.tokens.length,a,innerWidth,innerHeight),pe===null&&(H("#readout").hidden=!0)),Yi.load(Je?at:null),Tn&&({position:e,offset:i}=qg()),gn>=0&&({position:e,offset:i}=Wg()),n===8&&!e){let u=Je?Yi.pose():l2(innerWidth,innerHeight);e=Bt(...u.target),i=Bt(...u.offset)}!n&&at.encoder&&!e&&({position:e,offset:i}=Rh(innerWidth,innerHeight)),!n&&!e&&(e=Bt(...T0(innerWidth,innerHeight).target)),H("#browse").textContent=xi[n]+" \xB7 "+Ai.filter(u=>u.stage===n).length+" \u2197";let[c,h]=jn[n];if(document.body.classList.toggle("detail-view",!!n),H("#crumb").textContent=Xe?"Softmax":Je?"Unembedding":n?c:at.encoder?"Encoder\u2013decoder":"Decoder stack",nc(),x7.select(n),e??=Bt(h,n===5?-2:n>=9?-3.6:n===4?5.43:n===8?1:-.25,n>=9?4:n===5||n===6?3.55:0),i??=n?Bt(...g7[n]).multiplyScalar(innerWidth<700?1.5:1):null,Mu){J0={position:e,offset:i};let u=h2(_t,at,Mu,i,Ee.reading());u&&({position:e,offset:i}=u)}_t.fly(e,i,t)}var x7=yp(H("#map"),H("#hud"),jn,Ai,Zi);function Kg(n){us(),Ti(),_t.interrupt();let t=_t.controls.target;_t.camera.position.sub(t).multiplyScalar(n).add(t),_t.controls.update()}var hs=null,lp;function Ru(n=!0){if(hs&&(hs.end(),hs=null,document.body.classList.remove("mapping"),H("#crumb").setAttribute("aria-expanded","false"),n)){let t=qe?qe==="cross"?12:11:[1,2,3,4,5,6,7,9,10].includes(ae)?ae:0;Xe&&nn.load(at,$e),_t.gates(Tn?0:Xe?14:Je?13:t,$e),_t.expand(dn),_t.fly(lp.target,lp.offset),H("#crumb").focus({preventScroll:!0})}}function Zg(){if(hs){an();return}Pe&&(an(),ke(ae,!0)),Fn("Flight map","");let n=_t.controls.target.clone();lp={target:n,offset:_t.camera.position.clone().sub(n)},document.body.classList.add("mapping"),H("#crumb").setAttribute("aria-expanded","true"),_t.gates(0),_t.expand(-1),_t.selectEdge(),hs=y2({stages:jn,entries:Ai,world:_t,block:$e,current:qe??ae,dual:!!at.encoder,leave:an,library:Iu,visit(t){Ru(!1),location.hash!==t&&history.pushState(null,"",t),ic()}})}H("#crumb").onclick=Zg;function Fn(n,t,e=!1,i=!1){yr.toggle(!1),nn.review.freeze(),Ru(),Jn=null,_t.selectChannel(),_t.outline(),Xe||_t.selectEdge(dn,ds),e||Ti(),i||Ee.end(),H("aside").hidden=!1,H("#heading").textContent=n,H("#content").innerHTML=t,H("aside").scrollTop=0}function an(){Ru(),Jn=null,_t.highlight(null),ae===1&&!Pe?ya(Mr,Sr):_t.selectChannel(),_t.outline(),Xe?nn.load(at,$e):_t.selectEdge(dn,ds),Ee.end(),H("aside").hidden=!0,Je&&Yi.refresh(),Pe&&(Pe=null,_t.highlight(null),history.replaceState(null,"","#flight/"+ae))}function jg(){Ee.reading()?Ee.back():an()}H("#close").onclick=jg;H("#home").onclick=()=>Zi(0);H("#sourceNav").onclick=()=>Ei(qe==="encoder"?"cross":"encoder",!1,qe?$e:1);H("#plus").onclick=()=>Kg(.77);H("#minus").onclick=()=>Kg(1.3);H("#help").onclick=()=>Fn("Flight controls","Fly through follows a token lane for a full pass. R starts a ride. Pause or drag the colored timeline to inspect a stage. The arrows step by operation. Set a playback speed between 0.1\xD7 and 2\xD7. Select a moving token or Values to freeze the current vector. Use brackets to step through the math. Drag the scene to take control and orbit. Right-drag or use two fingers to pan. Click a diamond for its full record, or the machinery to inspect tensors.<p>M opens the flight map. Use arrows to choose a destination or its records. Brackets select the block. Gamepad X opens the map. Select with the D-pad and A.</p><p>WASD flies. Q and E move down and up. Arrow keys orbit. Brackets switch stages. Home resets. Press / to search, T for a tour, I to inspect or Esc to close. At Embedding, switch between Bars, Tokens and Zoom. Use Z to toggle between the token row and a single token. At Position, select a token for a close-up of its dial or press Z. Gamepad left and right switch tokens. Up or down returns to all dials. At Attention, choose Scores (\u03A3) to inspect softmax. The outer bars show the four signed products. The fill shows exp(score \u2212 max). The inner ring divides one turn by probability. Press P to replay or pause the selected row. Drag the slider to examine a stage. Use the D-pad to select the query and key. At Output, Logits opens the projection wall. Choose a word and channel or use the D-pad. Press Z to zoom on the term or fit the wall.</p><p>H hides the controls. Press H again or use the corner button to bring them back. In this view F toggles fullscreen on supported browsers. On a gamepad use View or Select.</p><p>Gamepad sticks fly and orbit. Triggers change elevation. Bumpers change stages. A inspects, B closes, Y tours and Start resets.</p> Scroll or pinch to zoom. Select a stage to fly there. Run a prompt to sample a token. The loop button enables autoregression.<p>Select Compare weights at Output to switch between initial and trained predictions. Select Sampled to explore the random draw.</p><p>Toy decoder \xB7 16 channels \xB7 16-token context \xB7 word and punctuation tokens.</p>");function Jg(){let n=up.attach(yh(go,{...Be,checkpoint:Be.checkpoint==="Trained"?"Initial":"Trained"}));u2(Fn,at,n,{change(t){Be.checkpoint=t,Mn(),H("#phase").textContent=t+" weights"},example(t){zs.value=t,dp.settle(),Mn(),H("#phase").textContent=Be.checkpoint+" weights"},inspect(t){br(at,Fn,2,at.tokens.length-1,0,"Output",t)},highlight:_t.outline})}function $g(){pe!==null&&Ki(),Bs(),H("#readout").hidden=!0,H("#phase").textContent=Be.checkpoint+" weights",Zi(8),Mn(),Jg()}H("#contrast").onclick=$g;H("#project").onclick=()=>{Je?Zi(8):(an(),ke(8,!1,null,null,"logits"),history.pushState(null,"","#flight/8/logits"))};H("#settings").onclick=()=>{Fn("Model settings",'<button id="compareLink">Compare initial and trained weights \u2197</button>'+Object.entries(Qr).map(([n,t])=>"<label>"+(n==="layout"?"KV LAYOUT":n==="precision"?"KV PRECISION":n.toUpperCase())+'<select id="'+n+'">'+t.map(e=>"<option "+(e===Be[n]?"selected":"")+">"+e+"</option>").join("")+"</select></label>").join("")+'<label>ATTENTION BEAMS<select id="beamScope"><option>Auto</option><option>All queries</option><option>Last query</option></select></label><label>RENDERING<select id="quality"><option>Auto</option><option>Performance</option><option>Cinematic</option></select></label><div id="sourceForm" hidden><label>Source<input id="sourceText" maxlength="180" aria-label="Source sequence"></label><button id="applySource">Encode source</button><button id="bridge">Cross-attention</button></div><p id="bytes"></p><button id="vault">View KV cache \u2197</button><p>Trained uses 76 short sentences. Initial uses the starting weights. Extra projections for encoder, cross-attention, MLA and MoE keep their initial values. Training updates the output matrix separately for each checkpoint in this tab. The last 16 tokens are used. MLA demonstrates low-rank KV projection. MoE uses top-1 routing. Auto shows the last query\u2019s beams above eight tokens. The mask and inspector keep every query.</p>'),H("#compareLink").onclick=$g,H("#beamScope").value=Us,H("#beamScope").onchange=Gg,H("#quality").value=Ag,H("#quality").onchange=n=>_t.quality(Ag=n.target.value),H("#sourceForm").hidden=!at.encoder,H("#sourceText").value=Be.source,H("#applySource").onclick=()=>{Be.source=H("#sourceText").value,Mn(),Ei("encoder")},H("#bridge").onclick=()=>Ei("cross"),H("#vault").onclick=()=>Zi(5),Vg(),document.querySelectorAll("#content select:not(#quality, #beamScope)").forEach(n=>n.onchange=()=>{if(Be[n.id]=n.value,n.id==="architecture"){H("#sourceForm").hidden=Be.architecture==="Decoder",Ki(),Mn(),ke(0),history.replaceState(null,"",at.encoder?"#flight/dual":"#flight/0");return}pe!==null?Pu():(Mn(),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input")})};H("#loop").onclick=()=>{H("#loop").setAttribute("aria-pressed",String(xa=!xa))};function Pu(n){nn.review.clear(),(Jn||!H("aside").hidden&&(H("#sampleDetail")||H("#compare")))&&an(),Bs(),qi=null,H("#readout").disabled=!1,H("#readout").title="Pause and inspect the active tensor",Ee.end(),_r=8e3,bn=null,Mn(n||at),H("#readout").hidden=!1,H("#readout").textContent=at.tokens.join("  \xB7  "),pe=performance.now(),H("#scrub").hidden=!1,H("#hold").hidden=!1,H("#hold").textContent="\u2161",H("#run").textContent="Stop"}function Ki(){(Jn||!H("aside").hidden&&(H("#sampleDetail")||H("#compare")))&&an(),Gn&&(Gn=!1,en.elapsed=to,en.started=performance.now()-to,H("#readout").hidden=!0),qi=null,H("#readout").disabled=!0,H("#readout").title="",Ti(),bn=null,pe=null,H("#scrub").hidden=!0,H("#hold").hidden=!0,H("#run").innerHTML='<i data-icon="play"></i>Run',Fg()}H("form").onsubmit=n=>{n.preventDefault(),pe===null?Pu():(Ki(),Bs(),H("#readout").hidden=!0,H("#phase").textContent="Stopped")};function y7(n,t,e){let i=n.label.includes("Weighted values")||n.label.includes("Q \xB7 ")?Math.floor(e/4):0;if(qe){let s=qe==="encoder"&&!n.source?0:t;yo(s,i,-1)}else if(ae===4){let s=at.layers[n.layer].rows[t].heads[i];_t.selectEdge(n.layer,i,t,s.weights.indexOf(Math.max(...s.weights)))}else ae===8?_t.outline(n.values.length?-1:at.ranking.findIndex(s=>s.token===at.vocab[e])):[1,3,5,6,7].includes(ae)&&_t.selectChannel(t,ae===5?i:e)}var Ee=Mg({model:()=>at,reset(){an(),Ki(),Mn(void 0,!0),Bs(),H("#phase").textContent="\u25CF  Ready for input"},openTensor(n,t){let e=Mf((i,s)=>Fn("Tour tensor",s,!0,!0),n,t,void 0,y7);return H("#resumeSignal").textContent="\u25B6 Resume tour",H("#resumeSignal").focus({preventScroll:!0}),e},closeTensor(){_t.selectChannel(),_t.outline(),H("aside").hidden=!0,H("#content").replaceChildren()},fly(n){Mu=n;let{stage:t,block:e,view:i,key:s}=n,r=(e??1)-1;if(i==="encoder"||i==="cross")kn=null,Ei(i,!1,r,!0),yo(i==="encoder"?0:-1,0,s);else{if(i==="source"){let o=innerWidth/innerHeight<.76;ke(0,!1,Bt(-1,3,-11),o?Bt(-43,29,4):Bt(-21,23,26)),H("#crumb").textContent="Encoder"}else ke(t,!1,e?Bt(-9.6+7*r,1,0):null);t===4&&(vo(0),_t.selectEdge(r,0,at.tokens.length-1,s)),history.replaceState(null,"","#flight/"+(i==="source"?"dual":t)+(e?"/"+e:""))}H("#meta").textContent=(i==="source"||i==="encoder"?"Encoder / ":"Decoder / ")+(e?"Block "+e+" / ":"")+(i==="cross"?"Cross-attention":i==="encoder"?"Self-attention":i==="source"?"Input":jn[t][0]),Mu=null},release(){J0&&!Ns&&_t.fly(J0.position,J0.offset),J0=null,nc()},complete(){zg()}});function v7(n){if(Jn||pe!==null&&!Gn){pp(n);return}if(Pe&&H(".neighbors")){let t=H(".neighbors").querySelectorAll("a");history.pushState(null,"",t[n<0?0:1].hash),ic();return}Ee.active()?Ee.step(n):Zi((ae+n+jn.length)%jn.length)}function _7(n,t,e){an();let i=Math.min(2,Math.max(0,Math.floor((n+10)/7)));if(at.encoder&&e){Ei(e,!1,i);return}let s=n<-11?1:n<-10?2:n>11?8:n+9.6-7*i<3.4?t>3?5:4:7;ke(s,!1,Bt(n,s===5?-1.8:.3,t),Bt(-4,5,11)),history.pushState(null,"","#flight/"+s+"/"+(i+1))}var b7=_g(_t,{home:()=>Zi(0),inspect:()=>H("#inspect").click(),close:()=>yr.active()?yr.toggle(!1):jg(),focus:()=>yr.toggle(),tour:()=>H("#tour").click(),step:v7,map:Zg,board:()=>hs,tile:(n,t)=>{if(Xe)nn.step(n,t);else if(Je)Yi.step(n,t);else if(ae===2&&!Pe&&!Ee.active()&&pe===null){let e=at.tokens.length;n?bu(gn<0?n>0?0:e-1:(gn+n+e)%e):t&&bu(gn<0?e-1:-1)}else if(ae===1&&!Pe&&!Ee.active()&&pe===null){let e=Math.max(0,Math.min(at.tokens.length-1,Tu()+n));ya(e,(Sr-t+16)%16),Tn==="zoom"&&n&&(us(!1),Eu(!1))}},jump:_7});H("#phase").textContent="\u25CF  Ready for input";window.onresize=()=>{if(_t.resize(),H("#tip").hidden=!0,hs)hs.view();else if(Ee.active())Ee.refocus();else{if(Ln.active()||Ns)return;if(Pe)e4(Pe);else if(at.encoder&&qe)Ei(qe,!1,$e,!0,!1);else if(Xe)ke(4,!1,Bt(-8+$e*7,.5,0),null,"scores");else if(dn>=0){let n=ds;ke(4,!1,Bt(-8+dn*7,5.43,0)),vo(n)}else[3,5,6,7,10].includes(ae)?ke(ae,!1,Bt(-9.6+$e*7,0,0)):Je?ke(8,!1,null,null,"logits"):Tn?ke(1,!1,null,null,Tn):gn>=0?ke(2,!1,null,null,gn):ke(ae)}};var mu=!1,gu=!1,Pg=0,mo=null,xu=0;function Qg(){mo=null,xu=0,H("#fps").textContent=""}document.addEventListener("visibilitychange",Qg);var M7=H("#progress div"),yu=H("#scrub"),Ig=H("#labels"),xo=null,vr=null,rp=0,$0=!1;function vu(n){n=Math.max(n,vr);let t=n-vr;return pe!==null&&bn===null&&(pe+=Math.min(t,Math.max(0,n-pe))),en&&!Gn&&(en.started+=Math.min(t,Math.max(0,n-en.started))),Ee.delay(t),nn.review.freeze(),_t.delayView(t),vr=n,n}var t4=H("#world");t4.addEventListener("webglcontextlost",n=>{n.preventDefault(),xo===null&&(xo=vr??performance.now(),vr=xo,_t.release(),H("#boot").firstChild.textContent="Restoring the 3D view\u2026 ",H("#boot").hidden=!1,Qg())});t4.addEventListener("webglcontextrestored",()=>{xo!==null&&(vu(performance.now()),_t.recover(),$0=!0,xo=null,mu=gu=!1)});var S7=c2(_t.camera,n=>{n==="decoder"?Zi(4):Ei(n)}),Lg=-1;function hp(n){if(xo!==null){requestAnimationFrame(hp);return}$0?n=vu(n):rp>0&&(n=Math.max(n,vr),n-vr>100&&vu(n-100),rp--),b7(n)&&(us(),Ti());let t=Ee.tick(n),e=t?(t.x+14)/28:null,i=t?.step.source;Gn?(en.elapsed=op(n),xa?en.elapsed>=to&&Pu(at):Ki()):en&&(en.elapsed=Math.max(0,n-en.started)),pe!==null&&Su();let s=pe===null?0:Dn.prefill,r=op(n);if(Ln.active()?Ln.update(r,_r,s,at.encoder?.tokens.length):document.body.classList.contains("riding")&&Ti(),pe!==null&&!Gn){if(t=Dn.trace(r),t.follow=Ln.active(),Ng(Dn,t.step),i=t.step.source,e=(t.x+14)/28,(qi?.step!==t.step||H("#phase").textContent!==t.step.label)&&(H("#phase").textContent=t.step.label,H("#readout").toggleAttribute("data-writing",t.step.section==="KV cache"),H("#readout").textContent=t.step.readout),t.step.section==="KV cache"){let h=t2(t,at);H("#readout").textContent!==h&&(H("#readout").textContent=h)}if(Xe&&t.step.transfer==="self"&&t.step.layer===$e){let{head:h,query:u}=nn.state(),d="H"+(h+1)+" \xB7 Q"+(u+1)+" \xB7 "+(u<t.step.skip?"Cached query":uh(t.phase));H("#readout").textContent!==d&&(H("#readout").textContent=d)}qi=t,Jn&&Jn(t,Dn.steps,at),t.done&&(t=null,zg(n,xa),Ln.active()&&(Ti(),Zi(xa?0:8)),xa?(Gn=!0,e=null,pe=n,qi=null,H("#scrub").hidden=!0,H("#readout").disabled=!0,H("#readout").title="",H("#readout").textContent="Returning \u201C"+en.token+"\u201D to the input"):Ki())}let o=Gn?1-en.elapsed/to:pe!==null?Math.max(0,r/(_r+s)):e,a=Math.min(1,Math.max(0,o??0));if(a!==Lg&&(Lg=a,M7.style.transform="scaleX("+a+")",pe!==null)){let h=Math.min(999,Math.round(a*1e3));(bn!==null||yu.matches(":hover,:focus")||Math.abs(h-yu.valueAsNumber)>=10)&&(yu.value=h)}nn.review.tick(n,Xe&&!Ee.active()&&pe===null),yr.status(pe!==null||Ee.active()||nn.review.active(),nn.review.active()?nn.review.paused():Ee.active()?Ee.paused():bn!==null,Ln.active()),_t.compose(!H("aside").hidden&&!Pe&&!Ee.reading(),n,!1,pe!==null&&!yr.active()&&!Ln.active()&&!Ns&&!hs&&!Pe),_t.frame(n,e,i?-11:0,t,en);let l=!yr.active()&&!Pe&&(!en||en.elapsed>3700)&&!Ee.active()&&pe===null&&H("aside").hidden&&ae===0&&!qe;S7(l&&!!at.encoder&&!Ns&&!hs);let c=l&&!at.encoder;if(Ig.hidden===c&&(Ig.hidden=!c),c&&R7(),!Pe&&pe===null&&H("aside").hidden&&!Ee.active()&&n-Pg>125){Pg=n;let{x:h,y:u,z:d}=_t.camera.position,p=Ai.find(({point:[m,x,g]})=>(h-m)**2+(u-x)**2+(d-g)**2<.055);p&&(location.hash="node/"+p.id)}if(!mu&&gu?(H("#boot").hidden=!0,$0||(H("#fps").title="First frame \xB7 "+Math.round(performance.now())+" ms after navigation"),$0&&(n=vu(performance.now()),rp=4),$0=!1,mu=!0):gu||(gu=!0),vr=n,mu&&!document.hidden){let h=performance.now();if(mo===null)mo=h;else if(h>mo&&(xu++,h-mo>=1200)){let u=xu*1e3/(h-mo);H("#fps").textContent=(u<1?"<1":Math.round(u))+" FPS",mo=h,xu=0}}requestAnimationFrame(hp)}var{open:w7,search:Iu}=P2(Ai,jn,{close:an,panel:Fn,highlight:_t.highlight});function e4(n,t=!1){let e=I2(n,innerWidth,innerHeight);_t.dock(n,t),_t.fly(Bt(...e.target),Bt(...e.offset),t),_t.highlight(n)}var T7={"encoder-decoder":["architecture","Encoder\u2013decoder"],"decoder-only":["architecture","Decoder"],"cross-attention":["architecture","Encoder\u2013decoder"],"scaled-dot-product-mha":["attention","MHA"],gqa:["attention","GQA"],mqa:["attention","MQA"],mla:["attention","MLA"],"sliding-window":["mask","Window 4"],rope:["position","RoPE"],nope:["position","None"],sinusoidal:["position","Sinusoidal"],"sinusoidal-position":["position","Sinusoidal"],rmsnorm:["norm","RMSNorm"],layernorm:["norm","LayerNorm"],swiglu:["mlp","SwiGLU"],fp8:["precision","FP8"],"grad-clipping":["training","Clip 1.0"],"label-smoothing":["training","Smooth 0.1"],"switch-moe":["mlp","MoE"],pagedattention:["layout","Paged"]};function n4(n,t=!1){_t.compose(!1,performance.now(),t),Pe=n,ke(n.stage,t),e4(n,t);let{raw:e}=n;w7(n);let i=document.createElement("button");i.type="button",i.className="shareNode",i.textContent="Share view",i.onclick=i4.open,H("#nodeActions").append(i);let s=T7[e.slug||e.id];if(s){let[r,o]=s,a=document.createElement("button");a.className="primary try",a.textContent="Try "+o,a.onclick=()=>{if(r==="training"){Zi(9),Au({method:o});return}Be[r]=o,Mn(),r==="architecture"&&e.id==="cross-attention"?Ei("cross"):(history.pushState(null,"",Ef(n)),ic()),H("#phase").textContent=o+" active"},H("#nodeActions").append(a)}}function Zi(n){an(),ke(n);let t="#flight/"+(!n&&at.encoder?"dual":n);location.hash!==t&&history.pushState(null,"",t)}function yo(n,t,e){let s=Wi(at,qe==="cross",$e,n,t,e);kn=s,_t.selectSource(s.q,s.h,s.k),H("#sourceLane")&&(H("#sourceLane").selectedIndex=s.q,H("#sourceHead").selectedIndex=s.h,H("#sourceLayer").selectedIndex=$e,H("#sourceKey").selectedIndex=s.k)}function E7(n){n.replaceChildren();let t=qe==="cross";function e(l,c,h){let u=document.createElement("select");return u.id=l,u.setAttribute("aria-label",c),h.forEach(d=>u.add(new Option(d))),n.append(u),u}let i=e("sourceLayer","Attention block",["Block 1","Block 2","Block 3"]),s=e("sourceHead","Attention head",["H1","H2","H3","H4"]),r=l=>(c,h)=>l+(h+1)+" \xB7 "+c,o=e("sourceLane",t?"Target query":"Source query",(t?at:at.encoder).tokens.map(r("Q"))),a=e("sourceKey","Source key",at.encoder.tokens.map(r("K")));i.onchange=()=>Ei(qe,!1,i.selectedIndex),s.onchange=o.onchange=()=>yo(o.selectedIndex,s.selectedIndex,-1),a.onchange=()=>yo(o.selectedIndex,s.selectedIndex,a.selectedIndex),yo(kn?.q??-1,kn?.h??0,kn?.k??-1)}function Ei(n,t=!1,e=1,i=!1,s=!0){i||an(),qe!==n&&(kn=null);let r=n==="encoder",o=innerWidth/innerHeight<.76,a=Math.max(1,1.219*innerHeight/innerWidth,Math.min(1.36,720/innerHeight));ke(r?0:4,t,Bt(-7.94+7*e,o?11.97:innerHeight<410?9.48:10.05,r?-11:-5.77),(o?Bt(-11.7,1.68,1.48):Bt(-12.99,2.5,3.28)).multiplyScalar(a),n),document.body.classList.add("detail-view"),H("#crumb").textContent=r?"Encoder":"Cross-attention",s&&history.replaceState(null,"","#flight/"+n+"/"+(e+1))}var i4=o2(()=>{let n=_t.camera.position.clone().sub(_t.controls.target);return{title:Pe?.raw.name??H("#crumb").textContent,cfg:{...Be},scope:Us,scale:H("#heightScale").value,record:Pe?.id,stage:ae,entrance:Tn,projected:Je,...Je?Yi.link():{},layer:$e,bridge:qe,head:kn?.h??ds,query:ae===2?gn:kn?.q??Mr,key:kn?.k,scoring:Xe,...Xe?nn.state():{},component:Sr,text:zs.value,angle:[..._t.controls.target.toArray(),...n.toArray()]}});function ic(n=!1){let t=location.hash,e=r2(t),[i,s,r]=t.slice(1).split("?")[0].split("/");if(H("#snapshot").open&&i4.close(),Ru(!1),Jn&&an(),Ee.end(),Pe=null,_t.highlight(null),H("aside").hidden=!0,e?(pe!==null&&Ki(),qe=kn=null,Bs(),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input",H("#temperature").value=e.cfg.temperature,H("#heightScale").value=e.scale,Object.assign(Be,e.cfg),Us=e.scope,e.text!==null&&(zs.value=e.text,dp.settle()),at&&at.heightScale!==e.scale&&(at=null),Mn(void 0,!0)):at||Mn(),A7(i,s,r,!!e||n,!!e),!!e&&(Pe||(qe?yo(e.query,Math.max(0,e.head),e.key):Xe?nn.load(at,$e,e):Je?Yi.remember(e):ae===4?vo(e.head):ae===2&&gn>=0&&e.query>=0&&e.query!==gn?(gn=Math.min(e.query,at.tokens.length-1),Xg(!0),Cu()):ae===1&&(ya(e.query,e.component),Tn==="zoom"&&Eu(!0))),e.angle)){let[o,a,l,c,h,u]=e.angle;_t.fly(Bt(o,a,l),Bt(c,h,u),!0),us()}}function A7(n,t,e,i,s){if(n==="flight"&&t==="1"&&["tokens","zoom"].includes(e))return ke(1,i,null,null,e);if(n==="flight"&&t==="2"&&e==="dial")return ke(2,i,null,null,at.tokens.length-1);if(n==="flight"&&t==="scores"){let o=[1,2,3].includes(+e)?+e-1:0;return ke(4,i,Bt(-8+o*7,.5,0),null,"scores")}if(n==="flight"&&t==="8"&&e==="logits")return ke(8,i,null,null,"logits");if(n==="flight"&&["encoder","cross","dual"].includes(t)){at.encoder||(Be.architecture="Encoder\u2013decoder",Mn()),t==="dual"?ke(0,i):Ei(t,i,[1,2,3].includes(+e)?+e-1:1,!1,!s);return}let r=n==="node"&&Ai.find(o=>o.id===t);if(r)n4(r,i);else if(n==="flight"&&[3,4,5,6,7,10].includes(+t)&&[1,2,3].includes(+e)){let o={3:-9.6,4:-8,5:-8,6:-7.6,7:-4.7,10:-3.5}[+t]+7*(e-1);ke(+t,i,Bt(o,+t==5?-2:.5,+t==5?3.6:0))}else ke(n==="flight"&&jn[+t]?+t:0,i)}window.onhashchange=()=>ic();H("#search").hidden=!1;H("#search").onclick=()=>Iu();H("#browse").onclick=()=>Iu(ae);var gr,tc,xr,_u=!1,ec=new Set,wr=H("#world"),Dg=n2(H("#tip"),_t.camera);wr.addEventListener("pointerdown",n=>{if(tc=null,ec.add(n.pointerId),_u=ec.size>1,gr=[n.clientX,n.clientY],_u||n.button!==0){_u&&us(),Ln.active()&&Ti(),xr=null;return}let t=pe!==null&&_t.pick(n.clientX,n.clientY);xr=t?.packet?t:null});wr.addEventListener("wheel",()=>{us(),Ln.active()&&Ti()},{passive:!0});wr.addEventListener("pointercancel",n=>{ec.delete(n.pointerId),xr=null});wr.addEventListener("pointerup",n=>{ec.delete(n.pointerId),!(_u||n.button!==0)&&(!gr||Math.hypot(n.clientX-gr[0],n.clientY-gr[1])>6||(tc={x:n.clientX,y:n.clientY}))});wr.addEventListener("click",()=>{if(!tc)return;let{x:n,y:t}=tc;tc=null;let e=xr&&Dn?.steps.includes(xr.packet.step)?xr:_t.pick(n,t),i=Ai[e?.entry];if(H("#tip").hidden=!0,xr=null,e?.maskSwitch){an();let s=H("#deck-mask");s.value=Be.mask==="Causal"?"Window 4":"Causal",s.dispatchEvent(new Event("change"));return}if(e?.receipt){Og();return}if(e?.packet){Ug(e.token,e.packet);return}if(e&&!i){if(an(),Xe&&e.section==="Attention")return gp(e.l,e.head,e.token,e.key);e.section==="Training"&&Au({target:e.key}),["Encoder","Cross-attention"].includes(e.section)&&!qe&&Ei(e.section==="Encoder"?"encoder":"cross",!1,e.l),br(at,Fn,e.l,Math.min(at.tokens.length-1,e.token),e.head,e.caption==="KV cache"?"KV cache":e.section,e.section==="Output"?e.key?.rank!=null?e.key:e.rank:e.key);return}i&&(location.hash==="#node/"+i.id?n4(i):location.hash="node/"+i.id)});wr.addEventListener("pointermove",n=>{ec.has(n.pointerId)&&gr&&Math.hypot(n.clientX-gr[0],n.clientY-gr[1])>6&&(us(),gr=null,xr=null,Ln.active()&&Ti());let t=!n.buttons&&_t.pick(n.clientX,n.clientY),e=Ai[t?.entry];if(_t.highlight(e||Pe),H("aside").hidden&&(Je&&(t?.rank??-1)<0?Yi.highlight():_t.outline(t?.rank,t?.key?.channel)),wr.style.cursor=t?"pointer":"",t){let i=t.receipt||t.maskSwitch?t.caption:t.section==="Output"?t.caption+" \xB7 logit "+at.ranking[t.rank].logit.toFixed(3):t.packet?t.caption+" \xB7 Freeze":e?e.raw.name:t.section==="Residual"&&t.caption?t.caption+" \xB7 B"+(t.l+1):(t.caption||t.section)+" \xB7 Inspect "+(t.section==="Input"||t.section==="Position"?"token "+(t.token+1):"block "+(t.l+1));Dg(n,i,t.section==="Output"&&ae===8,t.box,t.dial)}else Dg(n,null)});wr.onpointerleave=()=>{H("aside").hidden&&(Je?Yi.highlight():_t.outline()),H("#tip").hidden=!0,_t.highlight(Pe)};window.addEventListener("keydown",n=>{if(!(H("#snapshot").open||yr.key(n))){if(Xe&&pe===null&&!Ee.active()&&H("aside").hidden&&!n.target.matches("input,select,textarea")&&!n.ctrlKey&&!n.altKey&&!n.metaKey&&(n.key.toLowerCase()==="p"||n.key===" "&&nn.review.active()&&!n.target.matches("button,a"))){n.repeat||nn.review.toggle(),n.preventDefault();return}if(n.key.toLowerCase()==="z"&&(Je||[1,2].includes(ae)&&!Pe&&pe===null)&&!Ee.active()&&H("aside").hidden&&!n.target.matches("input,select,textarea")&&!n.ctrlKey&&!n.metaKey&&!n.altKey){n.repeat||(Je?H("#focusTerm").click():ae===2?bu(gn<0?at.tokens.length-1:-1):Yg(Tn==="zoom"?"tokens":"zoom"));return}if(n.key==="Escape"){if(Ee.reading()){Ee.back();return}if(Jn){an();return}Ln.active()&&(Ti(),ke(0)),an();return}n.target.matches("input,select,textarea")||(n.key.toLowerCase()==="r"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.repeat&&fp(),n.key===" "&&Ee.active()&&!n.target.matches("button,a")&&(n.preventDefault(),Ee.pause()),n.key===" "&&pe!==null&&!n.target.matches("button,a")&&(n.preventDefault(),Os()),n.key==="/"&&(n.preventDefault(),Iu()))}});H("#inspect").onclick=()=>{if(Ee.active())return Ee.inspect();if(an(),Xe){let{head:n,query:t,key:e}=nn.state();return gp($e,n,t,e)}if(qe&&kn){let{cross:n,q:t,k:e,h:i}=kn;br(at,Fn,$e,n?t:at.tokens.length-1,i,n?"Cross-attention":"Encoder",{query:t,key:e});return}br(at,Fn,[3,5,6,7,10].includes(ae)?$e:dn>=0?dn:Math.max(0,Math.min(2,Math.floor((_t.controls.target.x+10)/7))),ae===1?Tu():gn>=0?gn:at.tokens.length-1,Math.max(0,ds),ae===1?"Input":ae===5?"KV cache":ae?jn[ae][0]:"Attention",ae===1?Sr:Je?Yi.selected():-1)};var C7=[[1,"Tokens",-13.21,2.5,-1.5],[4,"Attention",-8,6,-3.4],[7,"Feed-forward",2.25,5.3,-2.3],[8,"Logits",13,5.9,-2.6]].map(([n,t,e,i,s])=>{let r=document.createElement("button");return r.textContent=t,r.style.setProperty("--tone",jn[n][2]),r.onclick=()=>Zi(n),H("#labels").append(r),{b:r,anchor:Bt(e,i,s)}}),xp=Ai.filter(n=>n.point[1]>1).map(n=>Bt(...n.point));for(let n=-10.75;n<12;n+=.6)xp.push(Bt(n,3.24,-3.6));for(let n=12;n<=16;n+=.5)xp.push(Bt(n,4.98,-2.46));var kg="";function R7(){if(innerWidth<940||innerHeight<660||ae||Ee.active())return;let n=_t.camera.position,t=n.toArray().concat(_t.controls.target.toArray(),innerWidth,innerHeight).join("/");if(kg===t)return;kg=t;let e=0,i=["#map","#hud","#camera","#mini"].map(r=>H(r).getBoundingClientRect()),s=xp.map(r=>r.clone().project(_t.camera));for(let{b:r,anchor:o}of C7){let a=o.clone().project(_t.camera),l=(1+a.x)*innerWidth*.5,c=(1-a.y)*innerHeight*.5;for(let u of s){let d=Math.abs(l-(1+u.x)*innerWidth*.5),p=Math.max(0,d-72);c=Math.min(c,(1-u.y)*innerHeight*.5+4+.043*p*p)}let h=l;for(let u of i)u.right>h-76&&u.left<h+76&&u.top<c-22&&u.bottom>c-63&&u.right+76-h<64&&(h=u.right+76);r.style.setProperty("--shift",l-h+"px"),r.hidden=i.some(u=>u.right>h-76&&u.left<h+76&&u.top<c-22&&u.bottom>c-63)||h<e+128||h<188||h>innerWidth-115||c<146||c>innerHeight*.62||n.y<6||n.z<16||n.x>1||_t.controls.target.length()>6,r.hidden||(r.style.transform="translate3d("+Math.round(h-58)+"px,"+Math.round(c-57)+"px,0)",e=h)}}ic(!0);H("#boot").firstChild.textContent="Rendering "+Ai.length+" stations\u2026 ";requestAnimationFrame(hp);function Lu(n){pe=bn-n/wu,Su(),qi=Dn.trace(n),Ng(Dn,qi.step);let{prefill:t}=Dn;yu.value=Math.min(999,Math.round(1e3*n/(_r+t)))}function Os(){let n=performance.now();bn===null?(bn=n,Gn?pe=bn-en.elapsed/wu:Lu(qi?.elapsed??0),H("#hold").textContent="\u25B6"):((Jn||!H("aside").hidden&&(H("#sampleDetail")||H("#compare")))&&an(),pe+=n-bn,bn=null,H("#hold").textContent="\u2161")}H("#hold").onclick=Os;H("#scrub").oninput=n=>{if(pe===null||Gn)return;let t=n.target.valueAsNumber;bn===null&&Os(),Su();let{prefill:e}=Dn;Lu((_r+e)*t/1e3)};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
