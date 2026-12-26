var l5=["M2 7 12 2 22 7 12 12ZM2 12 12 17 22 12M2 17 12 22 22 17","M3 5h5v14H3zM11 5h4v14h-4zM18 5h3v14h-3zM5.5 9v4","M2 12C5 12 5 4 8 4S12 20 16 20S19 12 22 12M5 12h1m2 0h1m6 0h1m2 0h1","M3 8h18M3 16h18M6 4v16M12 6v12M18 3v18","M3 19C3 0 12 0 12 19C12 2 21 2 21 19M3 19C4 6 20 6 21 19M2 20h2m7 0h2m7 0h2","M4 6a8 3.4 0 1 0 16 0a8 3.4 0 1 0-16 0v12c0 4.4 16 4.4 16 0V6M4 12c0 4.4 16 4.4 16 0","M2 15h4c4 0 3-9 7-9h7m-4-4 4 4-4 4M6 15h6m5-4v8m-4-4h8","M3 10 9 5M3 14l6 5m6 0 6-5M15 5l6 5M3 10v4M21 10v4M10 3v18m4-18v18","M3 20h18M5 16V9m5 7V4m5 12v-6m5 6v-3","M3 4v16h18M6 6l5 7 4-3 5 6","M2 20h6v-6h6V8h6V3M3 11V5h6"];function e1(n,t,e,i,s){let r=matchMedia("(max-width: 900px), (max-height: 680px)");n.setAttribute("aria-label","Districts");let o=document.createElement("div");o.id="districtCue",o.setAttribute("role","status"),o.hidden=!0,t.append(o);let a=e.map((p,_)=>i.filter(y=>y.stage===_).length),l=e.map(([p,,_],y)=>{let v=document.createElement("button");return v.style.setProperty("--c",_),v.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+l5[y]+'"/></svg><span>'+p+"</span>",v.title=p,v.setAttribute("aria-label",p),v.onclick=()=>s(y),n.append(v),v}),c=-1,h=null,f=!1;function u(p){if(p===c||(l[c]?.classList.remove("proposed"),c=p,o.hidden=p<0,p<0))return;let[_,,y]=e[p];l[p].classList.add("proposed"),o.style.setProperty("--c",y);let v=document.createElement("small");v.textContent=a[p],v.setAttribute("aria-label",a[p]+" entries"),o.replaceChildren(_,v)}function d(p){return l.indexOf(p.target.closest("button"))}function m(){h&&(f=!0),h=null,u(-1)}function g(p){m(),l.forEach((_,y)=>{_.classList.toggle("active",y===p),y===p?_.setAttribute("aria-current","location"):_.removeAttribute("aria-current")})}function x(p){if(!h||p.pointerId!==h.id)return;let{centres:_,across:y,rect:v}=h,b=p.clientX,S=p.clientY;if(b<v.left-14||b>v.right+14||S<v.top-14||S>v.bottom+14)return u(-1);let T=y?b:S,E=0;for(let M=1;M<_.length;M++)Math.abs(_[M]-T)<Math.abs(_[E]-T)&&(E=M);u(E)}n.addEventListener("pointerdown",p=>{if(f=!1,!r.matches||!p.isPrimary||p.button!==0)return;let _=d(p);if(_<0)return;let y=n.getBoundingClientRect(),v=y.width>y.height,b=l.map(S=>{let{x:T,y:E,width:M,height:w}=S.getBoundingClientRect();return v?T+.5*M:E+.5*w});h={id:p.pointerId,rect:y,across:v,centres:b},l[_].setPointerCapture(p.pointerId),u(_)}),n.addEventListener("pointermove",x),n.addEventListener("pointerup",p=>{if(!h||p.pointerId!==h.id)return;x(p);let _=c;h=null,u(-1),f=!0,_>=0&&s(_)}),n.addEventListener("click",p=>{f&&p.detail>0&&(p.preventDefault(),p.stopImmediatePropagation()),f=!1},!0);for(let p of["pointercancel","lostpointercapture"])n.addEventListener(p,_=>{_.pointerId===h?.id&&m()});n.addEventListener("pointerover",p=>{r.matches&&!h&&p.pointerType==="mouse"&&u(d(p))}),n.addEventListener("pointerleave",()=>{h||u(-1)}),n.addEventListener("focusin",p=>{r.matches&&!h&&p.target.matches(":focus-visible")&&u(d(p))}),n.addEventListener("focusout",()=>{h||u(-1)}),window.addEventListener("pointerdown",p=>{h&&p.pointerId!==h.id&&m()},!0),window.addEventListener("keydown",p=>{p.key==="Escape"&&m()});for(let p of["resize","blur"])window.addEventListener(p,m);return{select:g}}var xr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},yr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},D1=0,Xd=1,k1=2;var qd=1,F1=2,ds=3,Os=0,Wn=1,ti=2,Ws=0,jr=1,ci=2,Yd=3,Kd=4,Ul=5,ur=100,N1=101,U1=102,z1=103,O1=104,B1=200,w0=201,V1=202,H1=203,rl=204,Jr=205,G1=206,W1=207,X1=208,q1=209,Y1=210,K1=211,Z1=212,j1=213,J1=214,zl=0,Ol=1,Bl=2,$r=3,Vl=4,Hl=5,Gl=6,Wl=7,Xl=0,$1=1,Q1=2,Xs=0,tm=1,em=2,nm=3,im=4,sm=5,rm=6,om=7;var Zd=300,co=301,lo=302,ql=303,Yl=304,T0=306,ol=1e3,hr=1001,al=1002,$n=1003,am=1004;var E0=1005;var oi=1006,Kl=1007;var fs=1008;var Wi=1009,jd=1010,Jd=1011,pa=1012,Zl=1013,ps=1014,Xi=1015,ma=1016,jl=1017,Jl=1018,ga=1020,$d=35902,Qd=35899,tf=1021,ef=1022,Mi=1023,sa=1026,xa=1027,ya=1028,$l=1029,nf=1030,Ql=1031;var th=1033,A0=33776,C0=33777,R0=33778,P0=33779,eh=35840,nh=35841,ih=35842,sh=35843,rh=36196,oh=37492,ah=37496,ch=37808,lh=37809,hh=37810,uh=37811,dh=37812,fh=37813,ph=37814,mh=37815,gh=37816,xh=37817,yh=37818,vh=37819,_h=37820,bh=37821,Mh=36492,Sh=36494,wh=36495,Th=36283,Eh=36284,Ah=36285,Ch=36286;var t0=2300,cl=2301,sl=2302,Nd=2400,Ud=2401,zd=2402;var cm=3200,lm=3201;var sf=0,hm=1,qs="",Vn="srgb",Qr="srgb-linear",e0="linear",Be="srgb";var Zr=7680;var Od=519,um=512,dm=513,fm=514,rf=515,pm=516,mm=517,gm=518,xm=519,ll=35044,Xn=35048,of=35040;var af="300 es",Bi=2e3,n0=2001;var ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],n1=1234567,na=Math.PI/180,ra=180/Math.PI;function Us(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function Me(n,t,e){return Math.max(t,Math.min(e,n))}function cf(n,t){return(n%t+t)%t}function h5(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function u5(n,t,e){return n!==t?(e-n)/(t-n):0}function Ja(n,t,e){return(1-e)*n+e*t}function d5(n,t,e,i){return Ja(n,t,1-Math.exp(-e*i))}function f5(n,t=1){return t-Math.abs(cf(n,t*2)-t)}function p5(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function m5(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function g5(n,t){return n+Math.floor(Math.random()*(t-n+1))}function x5(n,t){return n+Math.random()*(t-n)}function y5(n){return n*(.5-Math.random())}function v5(n){n!==void 0&&(n1=n);let t=n1+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _5(n){return n*na}function b5(n){return n*ra}function M5(n){return(n&n-1)===0&&n!==0}function S5(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function w5(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function T5(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Oe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Se={DEG2RAD:na,RAD2DEG:ra,generateUUID:Us,clamp:Me,euclideanModulo:cf,mapLinear:h5,inverseLerp:u5,lerp:Ja,damp:d5,pingpong:f5,smoothstep:p5,smootherstep:m5,randInt:g5,randFloat:x5,randFloatSpread:y5,seededRandom:v5,degToRad:_5,radToDeg:b5,isPowerOfTwo:M5,ceilPowerOfTwo:S5,floorPowerOfTwo:w5,setQuaternionFromProperEuler:T5,normalize:Oe,denormalize:Oi},kt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=g;return}if(f!==g||l!==u||c!==d||h!==m){let x=1-a,p=l*u+c*d+h*m+f*g,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),S=Math.atan2(b,p*_);x=Math.sin(x*S)/b,a=Math.sin(a*S)/b}let v=a*_;if(l=l*x+u*v,c=c*x+d*v,h=h*x+m*v,f=f*x+g*v,x===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-a*d,t[e+2]=c*m+h*d+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(i1.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(i1.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ld.copy(this).projectOnVector(t),this.sub(ld)}reflect(t){return this.sub(ld.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ld=new N,i1=new Dn,de=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],g=s[0],x=s[3],p=s[6],_=s[1],y=s[4],v=s[7],b=s[2],S=s[5],T=s[8];return r[0]=o*g+a*_+l*b,r[3]=o*x+a*y+l*S,r[6]=o*p+a*v+l*T,r[1]=c*g+h*_+f*b,r[4]=c*x+h*y+f*S,r[7]=c*p+h*v+f*T,r[2]=u*g+d*_+m*b,r[5]=u*x+d*y+m*S,r[8]=u*p+d*v+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=e*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=f*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hd.makeScale(t,e)),this}rotate(t){return this.premultiply(hd.makeRotation(-t)),this}translate(t,e){return this.premultiply(hd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hd=new de;function lf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function i0(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ym(){let n=i0("canvas");return n.style.display="block",n}var s1={};function oa(n){n in s1||(s1[n]=!0,console.warn(n))}function vm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var r1=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),o1=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E5(){let n={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(s.r=ia(s.r),s.g=ia(s.g),s.b=ia(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qs?e0:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return oa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return oa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qr]:{primaries:t,whitePoint:i,transfer:e0,toXYZ:r1,fromXYZ:o1,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:t,whitePoint:i,transfer:Be,toXYZ:r1,fromXYZ:o1,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),n}var De=E5();function zs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Go,hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Go===void 0&&(Go=i0("canvas")),Go.width=t.width,Go.height=t.height;let s=Go.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Go}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=i0("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zs(e[i]/255)*255):e[i]=zs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},A5=0,aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:A5++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ud(s[o].image)):r.push(ud(s[o]))}else r=ud(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ud(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var C5=0,dd=new N,Gn=class n extends ls{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=hr,s=hr,r=oi,o=fs,a=Mi,l=Wi,c=n.DEFAULT_ANISOTROPY,h=qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C5++}),this.uuid=Us(),this.name="",this.source=new aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(dd).x}get height(){return this.source.getSize(dd).y}get depth(){return this.source.getSize(dd).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ol:t.x=t.x-Math.floor(t.x);break;case hr:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ol:t.y=t.y-Math.floor(t.y);break;case hr:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Zd;Gn.DEFAULT_ANISOTROPY=1;var Ve=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,b=(p+1)/2,S=(h+u)/4,T=(f+g)/4,E=(m+x)/4;return y>v&&y>b?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=T/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=E/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=T/r,s=E/r),this.set(i,s,r,e),this}let _=Math.sqrt((x-m)*(x-m)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(f-g)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends ls{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Gn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new aa(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends ul{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},s0=class extends Gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends Gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ue=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ic.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ic.copy(i.boundingBox)),Ic.applyMatrix4(t.matrixWorld),this.union(Ic)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wa),Lc.subVectors(this.max,Wa),Wo.subVectors(t.a,Wa),Xo.subVectors(t.b,Wa),qo.subVectors(t.c,Wa),sr.subVectors(Xo,Wo),rr.subVectors(qo,Xo),Xr.subVectors(Wo,qo);let e=[0,-sr.z,sr.y,0,-rr.z,rr.y,0,-Xr.z,Xr.y,sr.z,0,-sr.x,rr.z,0,-rr.x,Xr.z,0,-Xr.x,-sr.y,sr.x,0,-rr.y,rr.x,0,-Xr.y,Xr.x,0];return!fd(e,Wo,Xo,qo,Lc)||(e=[1,0,0,0,1,0,0,0,1],!fd(e,Wo,Xo,qo,Lc))?!1:(Dc.crossVectors(sr,rr),e=[Dc.x,Dc.y,Dc.z],fd(e,Wo,Xo,qo,Lc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Is=[new N,new N,new N,new N,new N,new N,new N,new N],Ni=new N,Ic=new ue,Wo=new N,Xo=new N,qo=new N,sr=new N,rr=new N,Xr=new N,Wa=new N,Lc=new N,Dc=new N,qr=new N;function fd(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){qr.fromArray(n,r);let a=s.x*Math.abs(qr.x)+s.y*Math.abs(qr.y)+s.z*Math.abs(qr.z),l=t.dot(qr),c=e.dot(qr),h=i.dot(qr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var R5=new ue,Xa=new N,pd=new N,Qn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):R5.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xa.subVectors(t,this.center);let e=Xa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Xa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xa.copy(t.center).add(pd)),this.expandByPoint(Xa.copy(t.center).sub(pd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ls=new N,md=new N,kc=new N,or=new N,gd=new N,Fc=new N,xd=new N,Bs=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ls.copy(this.origin).addScaledVector(this.direction,e),Ls.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){md.copy(t).add(e).multiplyScalar(.5),kc.copy(e).sub(t).normalize(),or.copy(this.origin).sub(md);let r=t.distanceTo(e)*.5,o=-this.direction.dot(kc),a=or.dot(this.direction),l=-or.dot(kc),c=or.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let g=1/h;f*=g,u*=g,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(md).addScaledVector(kc,u),d}intersectSphere(t,e){Ls.subVectors(t.center,this.origin);let i=Ls.dot(this.direction),s=Ls.dot(Ls)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ls)!==null}intersectTriangle(t,e,i,s,r){gd.subVectors(e,t),Fc.subVectors(i,t),xd.crossVectors(gd,Fc);let o=this.direction.dot(xd),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;or.subVectors(this.origin,t);let l=a*this.direction.dot(Fc.crossVectors(or,Fc));if(l<0)return null;let c=a*this.direction.dot(gd.cross(or));if(c<0||l+c>o)return null;let h=-a*or.dot(xd);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,m,g,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,m,g,x)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Yo.setFromMatrixColumn(t,0).length(),r=1/Yo.setFromMatrixColumn(t,1).length(),o=1/Yo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=a*h,g=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,g=c*f;e[0]=u+g*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,g=c*f;e[0]=u-g*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=a*h,g=a*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=g-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-g*f}else if(t.order==="XZY"){let u=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(P5,t,I5)}lookAt(t,e,i){let s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),ar.crossVectors(i,si),ar.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),ar.crossVectors(i,si)),ar.normalize(),Nc.crossVectors(si,ar),s[0]=ar.x,s[4]=Nc.x,s[8]=si.x,s[1]=ar.y,s[5]=Nc.y,s[9]=si.y,s[2]=ar.z,s[6]=Nc.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],g=i[6],x=i[10],p=i[14],_=i[3],y=i[7],v=i[11],b=i[15],S=s[0],T=s[4],E=s[8],M=s[12],w=s[1],A=s[5],R=s[9],C=s[13],P=s[2],I=s[6],D=s[10],O=s[14],k=s[3],z=s[7],H=s[11],q=s[15];return r[0]=o*S+a*w+l*P+c*k,r[4]=o*T+a*A+l*I+c*z,r[8]=o*E+a*R+l*D+c*H,r[12]=o*M+a*C+l*O+c*q,r[1]=h*S+f*w+u*P+d*k,r[5]=h*T+f*A+u*I+d*z,r[9]=h*E+f*R+u*D+d*H,r[13]=h*M+f*C+u*O+d*q,r[2]=m*S+g*w+x*P+p*k,r[6]=m*T+g*A+x*I+p*z,r[10]=m*E+g*R+x*D+p*H,r[14]=m*M+g*C+x*O+p*q,r[3]=_*S+y*w+v*P+b*k,r[7]=_*T+y*A+v*I+b*z,r[11]=_*E+y*R+v*D+b*H,r[15]=_*M+y*C+v*O+b*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*d-i*l*d)+g*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+x*(+e*c*f-e*a*d-r*o*f+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*f+e*a*u+s*o*f-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],g=t[13],x=t[14],p=t[15],_=f*x*c-g*u*c+g*l*d-a*x*d-f*l*p+a*u*p,y=m*u*c-h*x*c-m*l*d+o*x*d+h*l*p-o*u*p,v=h*g*c-m*f*c+m*a*d-o*g*d-h*a*p+o*f*p,b=m*f*l-h*g*l-m*a*u+o*g*u+h*a*x-o*f*x,S=e*_+i*y+s*v+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=_*T,t[1]=(g*u*r-f*x*r-g*s*d+i*x*d+f*s*p-i*u*p)*T,t[2]=(a*x*r-g*l*r+g*s*c-i*x*c-a*s*p+i*l*p)*T,t[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*d-i*l*d)*T,t[4]=y*T,t[5]=(h*x*r-m*u*r+m*s*d-e*x*d-h*s*p+e*u*p)*T,t[6]=(m*l*r-o*x*r-m*s*c+e*x*c+o*s*p-e*l*p)*T,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*T,t[8]=v*T,t[9]=(m*f*r-h*g*r-m*i*d+e*g*d+h*i*p-e*f*p)*T,t[10]=(o*g*r-m*a*r+m*i*c-e*g*c-o*i*p+e*a*p)*T,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*d-e*a*d)*T,t[12]=b*T,t[13]=(h*g*s-m*f*s+m*i*u-e*g*u-h*i*x+e*f*x)*T,t[14]=(m*a*s-o*g*s-m*i*l+e*g*l+o*i*x-e*a*x)*T,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*u+e*a*u)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,g=o*h,x=o*f,p=a*f,_=l*c,y=l*h,v=l*f,b=i.x,S=i.y,T=i.z;return s[0]=(1-(g+p))*b,s[1]=(d+v)*b,s[2]=(m-y)*b,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(u+p))*S,s[6]=(x+_)*S,s[7]=0,s[8]=(m+y)*T,s[9]=(x-_)*T,s[10]=(1-(u+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Yo.set(s[0],s[1],s[2]).length(),o=Yo.set(s[4],s[5],s[6]).length(),a=Yo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ui.copy(this);let c=1/r,h=1/o,f=1/a;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=f,Ui.elements[9]*=f,Ui.elements[10]*=f,e.setFromRotationMatrix(Ui),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Bi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),m,g;if(l)m=r/(o-r),g=o*r/(o-r);else if(a===Bi)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===n0)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Bi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),m,g;if(l)m=1/(o-r),g=o/(o-r);else if(a===Bi)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===n0)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Yo=new N,Ui=new me,P5=new N(0,0,0),I5=new N(1,1,1),ar=new N,Nc=new N,si=new N,a1=new me,c1=new Dn,Hi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Me(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return a1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(a1,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return c1.setFromEuler(this),this.setFromQuaternion(c1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},L5=0,l1=new N,Ko=new Dn,Ds=new me,Uc=new N,qa=new N,D5=new N,k5=new Dn,h1=new N(1,0,0),u1=new N(0,1,0),d1=new N(0,0,1),f1={type:"added"},F5={type:"removed"},Zo={type:"childadded",child:null},yd={type:"childremoved",child:null},mn=class n extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L5++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Hi,i=new Dn,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new de}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ko.setFromAxisAngle(t,e),this.quaternion.multiply(Ko),this}rotateOnWorldAxis(t,e){return Ko.setFromAxisAngle(t,e),this.quaternion.premultiply(Ko),this}rotateX(t){return this.rotateOnAxis(h1,t)}rotateY(t){return this.rotateOnAxis(u1,t)}rotateZ(t){return this.rotateOnAxis(d1,t)}translateOnAxis(t,e){return l1.copy(t).applyQuaternion(this.quaternion),this.position.add(l1.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(h1,t)}translateY(t){return this.translateOnAxis(u1,t)}translateZ(t){return this.translateOnAxis(d1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ds.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Uc.copy(t):Uc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ds.lookAt(qa,Uc,this.up):Ds.lookAt(Uc,qa,this.up),this.quaternion.setFromRotationMatrix(Ds),s&&(Ds.extractRotation(s.matrixWorld),Ko.setFromRotationMatrix(Ds),this.quaternion.premultiply(Ko.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(f1),Zo.child=t,this.dispatchEvent(Zo),Zo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(F5),yd.child=t,this.dispatchEvent(yd),yd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(f1),Zo.child=t,this.dispatchEvent(Zo),Zo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,t,D5),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,k5,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};mn.DEFAULT_UP=new N(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=new N,ks=new N,vd=new N,Fs=new N,jo=new N,Jo=new N,p1=new N,_d=new N,bd=new N,Md=new N,Sd=new Ve,wd=new Ve,Td=new Ve,Ns=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),zi.subVectors(t,e),s.cross(zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){zi.subVectors(s,e),ks.subVectors(i,e),vd.subVectors(t,e);let o=zi.dot(zi),a=zi.dot(ks),l=zi.dot(vd),c=ks.dot(ks),h=ks.dot(vd),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Fs)===null?!1:Fs.x>=0&&Fs.y>=0&&Fs.x+Fs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fs.x),l.addScaledVector(o,Fs.y),l.addScaledVector(a,Fs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Sd.setScalar(0),wd.setScalar(0),Td.setScalar(0),Sd.fromBufferAttribute(t,e),wd.fromBufferAttribute(t,i),Td.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Sd,r.x),o.addScaledVector(wd,r.y),o.addScaledVector(Td,r.z),o}static isFrontFacing(t,e,i,s){return zi.subVectors(i,e),ks.subVectors(t,e),zi.cross(ks).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),ks.subVectors(this.a,this.b),zi.cross(ks).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;jo.subVectors(s,i),Jo.subVectors(r,i),_d.subVectors(t,i);let l=jo.dot(_d),c=Jo.dot(_d);if(l<=0&&c<=0)return e.copy(i);bd.subVectors(t,s);let h=jo.dot(bd),f=Jo.dot(bd);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(jo,o);Md.subVectors(t,r);let d=jo.dot(Md),m=Jo.dot(Md);if(m>=0&&d<=m)return e.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Jo,a);let x=h*m-d*f;if(x<=0&&f-h>=0&&d-m>=0)return p1.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(p1,a);let p=1/(x+g+u);return o=g*p,a=u*p,e.copy(i).addScaledVector(jo,o).addScaledVector(Jo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},zc={h:0,s:0,l:0};function Ed(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=i,De.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=De.workingColorSpace){if(t=cf(t,1),e=Me(e,0,1),i=Me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ed(o,r,t+1/3),this.g=Ed(o,r,t),this.b=Ed(o,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=Vn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Vn){let i=_m[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}copyLinearToSRGB(t){return this.r=ia(t.r),this.g=ia(t.g),this.b=ia(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Vn){return De.workingToColorSpace(Ln.copy(this),t),Math.round(Me(Ln.r*255,0,255))*65536+Math.round(Me(Ln.g*255,0,255))*256+Math.round(Me(Ln.b*255,0,255))}getHexString(t=Vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Ln.copy(this),e);let i=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Vn){De.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,i=Ln.g,s=Ln.b;return t!==Vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(cr),this.setHSL(cr.h+t,cr.s+e,cr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(cr),t.getHSL(zc);let i=Ja(cr.h,zc.h,e),s=Ja(cr.s,zc.s,e),r=Ja(cr.l,zc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new rt;rt.NAMES=_m;var N5=0,hs=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N5++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=jr,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=Jr,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zr,this.stencilZFail=Zr,this.stencilZPass=Zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==jr&&(i.blending=this.blending),this.side!==Os&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rl&&(i.blendSrc=this.blendSrc),this.blendDst!==Jr&&(i.blendDst=this.blendDst),this.blendEquation!==ur&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Od&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},us=class extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var fn=new N,Oc=new kt,U5=0,An=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U5++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ll,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Oc.fromBufferAttribute(this,e),Oc.applyMatrix3(t),this.setXY(e,Oc.x,Oc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Oe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ll&&(t.usage=this.usage),t}};var to=class extends An{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var r0=class extends An{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends An{constructor(t,e,i){super(new Float32Array(t),e,i)}},z5=0,yi=new me,Ad=new mn,$o=new N,ri=new ue,Ya=new ue,wn=new N,ve=class n extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z5++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lf(t)?r0:to)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new de().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,i){return yi.makeTranslation(t,e,i),this.applyMatrix4(yi),this}scale(t,e,i){return yi.makeScale(t,e,i),this.applyMatrix4(yi),this}lookAt(t){return Ad.lookAt(t),Ad.updateMatrix(),this.applyMatrix4(Ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($o).negate(),this.translate($o.x,$o.y,$o.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ue);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ya.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(ri.min,Ya.min),ri.expandByPoint(wn),wn.addVectors(ri.max,Ya.max),ri.expandByPoint(wn)):(ri.expandByPoint(Ya.min),ri.expandByPoint(Ya.max))}ri.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(wn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wn.fromBufferAttribute(a,c),l&&($o.fromBufferAttribute(t,c),wn.add($o)),s=Math.max(s,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new N,l[E]=new N;let c=new N,h=new N,f=new N,u=new kt,d=new kt,m=new kt,g=new N,x=new N;function p(E,M,w){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,w),u.fromBufferAttribute(r,E),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,w),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(A),x.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(A),a[E].add(g),a[M].add(g),a[w].add(g),l[E].add(x),l[M].add(x),l[w].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,M=_.length;E<M;++E){let w=_[E],A=w.start,R=w.count;for(let C=A,P=A+R;C<P;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new N,v=new N,b=new N,S=new N;function T(E){b.fromBufferAttribute(s,E),S.copy(b);let M=a[E];y.copy(M),y.sub(b.multiplyScalar(b.dot(M))).normalize(),v.crossVectors(S,M);let A=v.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,A)}for(let E=0,M=_.length;E<M;++E){let w=_[E],A=w.start,R=w.count;for(let C=A,P=A+R;C<P;C+=3)T(t.getX(C+0)),T(t.getX(C+1)),T(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),g=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new An(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},m1=new me,Yr=new Bs,Bc=new Qn,g1=new N,Vc=new N,Hc=new N,Gc=new N,Cd=new N,Wc=new N,x1=new N,Xc=new N,_e=class extends mn{constructor(t=new ve,e=new us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Wc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Cd.fromBufferAttribute(f,t),o?Wc.addScaledVector(Cd,h):Wc.addScaledVector(Cd.sub(e),h))}e.add(Wc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bc.copy(i.boundingSphere),Bc.applyMatrix4(r),Yr.copy(t.ray).recast(t.near),!(Bc.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(Bc,g1)===null||Yr.origin.distanceToSquared(g1)>(t.far-t.near)**2))&&(m1.copy(r).invert(),Yr.copy(t.ray).applyMatrix4(m1),!(i.boundingBox!==null&&Yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=u.length;m<g;m++){let x=u[m],p=o[x.materialIndex],_=Math.max(x.start,d.start),y=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let v=_,b=y;v<b;v+=3){let S=a.getX(v),T=a.getX(v+1),E=a.getX(v+2);s=qc(this,p,t,i,c,h,f,S,T,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let _=a.getX(x),y=a.getX(x+1),v=a.getX(x+2);s=qc(this,o,t,i,c,h,f,_,y,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,g=u.length;m<g;m++){let x=u[m],p=o[x.materialIndex],_=Math.max(x.start,d.start),y=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let v=_,b=y;v<b;v+=3){let S=v,T=v+1,E=v+2;s=qc(this,p,t,i,c,h,f,S,T,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let _=x,y=x+1,v=x+2;s=qc(this,o,t,i,c,h,f,_,y,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function O5(n,t,e,i,s,r,o,a){let l;if(t.side===Wn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Os,a),l===null)return null;Xc.copy(a),Xc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Xc);return c<e.near||c>e.far?null:{distance:c,point:Xc.clone(),object:n}}function qc(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Vc),n.getVertexPosition(l,Hc),n.getVertexPosition(c,Gc);let h=O5(n,t,e,i,Vc,Hc,Gc,x1);if(h){let f=new N;Ns.getBarycoord(x1,Vc,Hc,Gc,f),s&&(h.uv=Ns.getInterpolatedAttribute(s,a,l,c,f,new kt)),r&&(h.uv1=Ns.getInterpolatedAttribute(r,a,l,c,f,new kt)),o&&(h.normal=Ns.getInterpolatedAttribute(o,a,l,c,f,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};Ns.getNormal(Vc,Hc,Gc,u.normal),h.face=u,h.barycoord=f}return h}var Cn=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function m(g,x,p,_,y,v,b,S,T,E,M){let w=v/T,A=b/E,R=v/2,C=b/2,P=S/2,I=T+1,D=E+1,O=0,k=0,z=new N;for(let H=0;H<D;H++){let q=H*A-C;for(let it=0;it<I;it++){let ht=it*w-R;z[g]=ht*_,z[x]=q*y,z[p]=P,c.push(z.x,z.y,z.z),z[g]=0,z[x]=0,z[p]=S>0?1:-1,h.push(z.x,z.y,z.z),f.push(it/T),f.push(1-H/E),O+=1}}for(let H=0;H<E;H++)for(let q=0;q<T;q++){let it=u+q+I*H,ht=u+q+I*(H+1),$=u+(q+1)+I*(H+1),ot=u+(q+1)+I*H;l.push(it,ht,ot),l.push(ht,$,ot),k+=6}a.addGroup(d,k,M),d+=k,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ho(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function kn(n){let t={};for(let e=0;e<n.length;e++){let i=ho(n[e]);for(let s in i)t[s]=i[s]}return t}function B5(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var bm={clone:ho,merge:kn},V5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pe=class extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V5,this.fragmentShader=H5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ho(t.uniforms),this.uniformsGroups=B5(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},o0=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},lr=new N,y1=new kt,v1=new kt,pn=class extends o0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(lr.x,lr.y).multiplyScalar(-t/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-t/lr.z)}getViewSize(t,e){return this.getViewBounds(t,y1,v1),e.subVectors(v1,y1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(na*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qo=-90,ta=1,fl=class extends mn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Qo,ta,t,e);s.layers=this.layers,this.add(s);let r=new pn(Qo,ta,t,e);r.layers=this.layers,this.add(r);let o=new pn(Qo,ta,t,e);o.layers=this.layers,this.add(o);let a=new pn(Qo,ta,t,e);a.layers=this.layers,this.add(a);let l=new pn(Qo,ta,t,e);l.layers=this.layers,this.add(l);let c=new pn(Qo,ta,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===n0)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},a0=class extends Gn{constructor(t=[],e=co,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pl=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new a0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new pe({name:"CubemapFromEquirect",uniforms:ho(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:Ws});r.uniforms.tEquirect.value=e;let o=new _e(s,r),a=e.minFilter;return e.minFilter===fs&&(e.minFilter=oi),new fl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Vi=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},G5={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,i),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G5)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Vi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},c0=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new rt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var eo=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},l0=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ll,this.updateRanges=[],this.version=0,this.uuid=Us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Us()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Us()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new N,h0=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Oe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Oi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Oi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Oi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Oi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ha=class extends Gn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=$n,h=$n,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class extends An{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ea=new me,_1=new me,Yc=[],b1=new ue,W5=new me,Ka=new _e,Za=new Qn,dr=class extends _e{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,W5)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ue),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ea),b1.copy(t.boundingBox).applyMatrix4(ea),this.boundingBox.union(b1)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ea),Za.copy(t.boundingSphere).applyMatrix4(ea),this.boundingSphere.union(Za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(i),t.ray.intersectsSphere(Za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ea),_1.multiplyMatrices(i,ea),Ka.matrixWorld=_1,Ka.raycast(t,Yc);for(let o=0,a=Yc.length;o<a;o++){let l=Yc[o];l.instanceId=r,l.object=this,e.push(l)}Yc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ha(new Float32Array(s*this.count),s,this.count,ya,Xi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rd=new N,X5=new N,q5=new de,Hn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Rd.subVectors(i,e).cross(X5.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Rd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||q5.getNormalMatrix(t),s=this.coplanarPoint(Rd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kr=new Qn,Y5=new kt(.5,.5),Kc=new N,fr=class{constructor(t=new Hn,e=new Hn,i=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],_=r[12],y=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,p-m,b-_).normalize(),s[1].setComponents(c+o,d+h,p+m,b+_).normalize(),s[2].setComponents(c+a,d+f,p+g,b+y).normalize(),s[3].setComponents(c-a,d-f,p-g,b-y).normalize(),i)s[4].setComponents(l,u,x,v).normalize(),s[5].setComponents(c-l,d-u,p-x,b-v).normalize();else if(s[4].setComponents(c-l,d-u,p-x,b-v).normalize(),e===Bi)s[5].setComponents(c+l,d+u,p+x,b+v).normalize();else if(e===n0)s[5].setComponents(l,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(t){Kr.center.set(0,0,0);let e=Y5.distanceTo(t.center);return Kr.radius=.7071067811865476+e,Kr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Kc.x=s.normal.x>0?t.max.x:t.min.x,Kc.y=s.normal.y>0?t.max.y:t.min.y,Kc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Kc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hs=class extends hs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ml=new N,gl=new N,M1=new me,ja=new Bs,Zc=new Qn,Pd=new N,S1=new N,ua=class extends mn{constructor(t=new ve,e=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ml.fromBufferAttribute(e,s-1),gl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ml.distanceTo(gl);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zc.copy(i.boundingSphere),Zc.applyMatrix4(s),Zc.radius+=r,t.ray.intersectsSphere(Zc)===!1)return;M1.copy(s).invert(),ja.copy(t.ray).applyMatrix4(M1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=c){let p=h.getX(g),_=h.getX(g+1),y=jc(this,t,ja,l,p,_,g);y&&e.push(y)}if(this.isLineLoop){let g=h.getX(m-1),x=h.getX(d),p=jc(this,t,ja,l,g,x,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=c){let p=jc(this,t,ja,l,g,g+1,g);p&&e.push(p)}if(this.isLineLoop){let g=jc(this,t,ja,l,m-1,d,m-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(ml.fromBufferAttribute(a,s),gl.fromBufferAttribute(a,r),e.distanceSqToSegment(ml,gl,Pd,S1)>i)return;Pd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Pd);if(!(c<t.near||c>t.far))return{distance:c,point:S1.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var w1=new N,T1=new N,no=class extends ua{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)w1.fromBufferAttribute(e,s),T1.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+w1.distanceTo(T1);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xl=class extends hs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},E1=new me,Bd=new Bs,Jc=new Qn,$c=new N,vi=class extends mn{constructor(t=new ve,e=new xl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jc.copy(i.boundingSphere),Jc.applyMatrix4(s),Jc.radius+=r,t.ray.intersectsSphere(Jc)===!1)return;E1.copy(s).invert(),Bd.copy(t.ray).applyMatrix4(E1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,g=d;m<g;m++){let x=c.getX(m);$c.fromBufferAttribute(f,x),A1($c,x,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,g=d;m<g;m++)$c.fromBufferAttribute(f,m),A1($c,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function A1(n,t,e,i,s,r,o){let a=Bd.distanceSqToPoint(n);if(a<e){let l=new N;Bd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var io=class extends Gn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},so=class extends Gn{constructor(t,e,i=ps,s,r,o,a=$n,l=$n,c,h=sa,f=1){if(h!==sa&&h!==xa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new aa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},u0=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var d0=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,g=[],x=i/2,p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(d,2));function _(){let v=new N,b=new N,S=0,T=(e-t)/i;for(let E=0;E<=r;E++){let M=[],w=E/r,A=w*(e-t)+t;for(let R=0;R<=s;R++){let C=R/s,P=C*l+a,I=Math.sin(P),D=Math.cos(P);b.x=A*I,b.y=-w*i+x,b.z=A*D,f.push(b.x,b.y,b.z),v.set(I,T,D).normalize(),u.push(v.x,v.y,v.z),d.push(C,1-w),M.push(m++)}g.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){let w=g[M][E],A=g[M+1][E],R=g[M+1][E+1],C=g[M][E+1];(t>0||M!==0)&&(h.push(w,A,C),S+=3),(e>0||M!==r-1)&&(h.push(A,R,C),S+=3)}c.addGroup(p,S,0),p+=S}function y(v){let b=m,S=new kt,T=new N,E=0,M=v===!0?t:e,w=v===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,x*w,0),u.push(0,w,0),d.push(.5,.5),m++;let A=m;for(let R=0;R<=s;R++){let P=R/s*l+a,I=Math.cos(P),D=Math.sin(P);T.x=M*D,T.y=x*w,T.z=M*I,f.push(T.x,T.y,T.z),u.push(0,w,0),S.x=I*.5+.5,S.y=D*.5*w+.5,d.push(S.x,S.y),m++}for(let R=0;R<s;R++){let C=b+R,P=A+R;v===!0?h.push(P,P+1,C):h.push(P+1,P,C),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var yl=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new N,v=new N,b=new N;for(let S=0;S<e.length;S+=3)d(e[S+0],y),d(e[S+1],v),d(e[S+2],b),l(y,v,b,_)}function l(_,y,v,b){let S=b+1,T=[];for(let E=0;E<=S;E++){T[E]=[];let M=_.clone().lerp(v,E/S),w=y.clone().lerp(v,E/S),A=S-E;for(let R=0;R<=A;R++)R===0&&E===S?T[E][R]=M:T[E][R]=M.clone().lerp(w,R/A)}for(let E=0;E<S;E++)for(let M=0;M<2*(S-E)-1;M++){let w=Math.floor(M/2);M%2===0?(u(T[E][w+1]),u(T[E+1][w]),u(T[E][w])):(u(T[E][w+1]),u(T[E+1][w+1]),u(T[E+1][w]))}}function c(_){let y=new N;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new N;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=x(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(v,1-b)}m(),f()}function f(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],b=o[_+4],S=Math.max(y,v,b),T=Math.min(y,v,b);S>.9&&T<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){let _=new N,y=new N,v=new N,b=new N,S=new kt,T=new kt,E=new kt;for(let M=0,w=0;M<r.length;M+=9,w+=6){_.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),S.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),b.copy(_).add(y).add(v).divideScalar(3);let A=x(b);g(S,w+0,_,A),g(T,w+2,y,A),g(E,w+4,v,A)}}function g(_,y,v,b){b<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=b/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Qc=new N,tl=new N,Id=new N,el=new Ns,f0=class extends ve{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(na*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u={},d=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:g,b:x,c:p}=el;if(g.fromBufferAttribute(a,c[0]),x.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),el.getNormal(Id),f[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=f[_],b=f[y],S=el[h[_]],T=el[h[y]],E=`${v}_${b}`,M=`${b}_${v}`;M in u&&u[M]?(Id.dot(u[M].normal)<=r&&(d.push(S.x,S.y,S.z),d.push(T.x,T.y,T.z)),u[M]=null):E in u||(u[E]={index0:c[_],index1:c[y],normal:Id.clone()})}}for(let m in u)if(u[m]){let{index0:g,index1:x}=u[m];Qc.fromBufferAttribute(a,g),tl.fromBufferAttribute(a,x),d.push(Qc.x,Qc.y,Qc.z),d.push(tl.x,tl.y,tl.z)}this.setAttribute("position",new ne(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},_i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new kt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],o=[],a=new N,l=new me;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Me(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Me(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},p0=class extends _i{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new kt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vl=class extends p0{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uf(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var nl=new N,Ld=new uf,Dd=new uf,kd=new uf,pr=class extends _i{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(nl.subVectors(s[0],s[1]).add(s[0]),c=nl);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(nl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=nl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Ld.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,g,x),Dd.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,g,x),kd.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(Ld.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Dd.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),kd.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Ld.calc(l),Dd.calc(l),kd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function C1(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function K5(n,t){let e=1-n;return e*e*t}function Z5(n,t){return 2*(1-n)*n*t}function j5(n,t){return n*n*t}function $a(n,t,e,i){return K5(n,t)+Z5(n,e)+j5(n,i)}function J5(n,t){let e=1-n;return e*e*e*t}function $5(n,t){let e=1-n;return 3*e*e*n*t}function Q5(n,t){return 3*(1-n)*n*n*t}function tx(n,t){return n*n*n*t}function Qa(n,t,e,i,s){return J5(n,t)+$5(n,e)+Q5(n,i)+tx(n,s)}var _l=class extends _i{constructor(t=new kt,e=new kt,i=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new kt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Qa(t,s.x,r.x,o.x,a.x),Qa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gs=class extends _i{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Qa(t,s.x,r.x,o.x,a.x),Qa(t,s.y,r.y,o.y,a.y),Qa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bl=class extends _i{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends _i{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends _i{constructor(t=new kt,e=new kt,i=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new kt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set($a(t,s.x,r.x,o.x),$a(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends _i{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set($a(t,s.x,r.x,o.x),$a(t,s.y,r.y,o.y),$a(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(C1(a,l.x,c.x,h.x,f.x),C1(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new kt().fromArray(s))}return this}},ex=Object.freeze({__proto__:null,ArcCurve:vl,CatmullRomCurve3:pr,CubicBezierCurve:_l,CubicBezierCurve3:Gs,EllipseCurve:p0,LineCurve:bl,LineCurve3:Ml,QuadraticBezierCurve:Sl,QuadraticBezierCurve3:ro,SplineCurve:wl});var da=class n extends yl{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},bi=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let _=p*u-o;for(let y=0;y<c;y++){let v=y*f-r;m.push(v,-_,0),g.push(0,0,1),x.push(y/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+c*p,v=_+c*(p+1),b=_+1+c*(p+1),S=_+1+c*p;d.push(y,v,S),d.push(v,b,S)}this.setIndex(d),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(g,3)),this.setAttribute("uv",new ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},m0=class n extends ve{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new N,m=new kt;for(let g=0;g<=s;g++){for(let x=0;x<=i;x++){let p=r+x/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let g=0;g<s;g++){let x=g*(i+1);for(let p=0;p<i;p++){let _=p+x,y=_,v=_+i+1,b=_+i+2,S=_+1;a.push(y,v,S),a.push(v,b,S)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var g0=class n extends ve{constructor(t=new ro(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new kt,h=new N,f=[],u=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(d,2));function g(){for(let y=0;y<e;y++)x(y);x(r===!1?e:0),_(),p()}function x(y){h=t.getPointAt(y/e,h);let v=o.normals[y],b=o.binormals[y];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,E=Math.sin(T),M=-Math.cos(T);l.x=M*v.x+E*b.x,l.y=M*v.y+E*b.y,l.z=M*v.z+E*b.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let b=(s+1)*(y-1)+(v-1),S=(s+1)*y+(v-1),T=(s+1)*y+v,E=(s+1)*(y-1)+v;m.push(b,S,E),m.push(S,T,E)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ex[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var oo=class extends hs{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new rt(16777215),this.specular=new rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sf,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Tl=class extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},El=class extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function il(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function nx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ao=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Al=class extends ao{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nd,endingEnd:Nd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ud:r=t,a=2*e-i;break;case zd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ud:o=t,l=2*i-e;break;case zd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),g=m*m,x=g*m,p=-u*x+2*u*g-u*m,_=(1+u)*x+(-1.5-2*u)*g+(-.5+u)*m+1,y=(-1-d)*x+(1.5+d)*g+.5*m,v=d*x-d*g;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+_*o[c+b]+y*o[l+b]+v*o[f+b];return r}},Cl=class extends ao{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Rl=class extends ao{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=il(e,this.TimeBufferType),this.values=il(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:il(t.times,Array),values:il(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case t0:e=this.InterpolantFactoryMethodDiscrete;break;case cl:e=this.InterpolantFactoryMethodLinear;break;case sl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return t0;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return sl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&nx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let g=e[f+m];if(g!==e[u+m]||g!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=cl;var mr=class extends ai{constructor(t,e,i){super(t,e,i)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=t0;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};Pl.prototype.ValueTypeName="color";var Il=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};Il.prototype.ValueTypeName="number";var Ll=class extends ao{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},x0=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};x0.prototype.ValueTypeName="quaternion";x0.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends ai{constructor(t,e,i){super(t,e,i)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=t0;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};Dl.prototype.ValueTypeName="vector";var kl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Mm=new kl,Fl=class{constructor(t){this.manager=t!==void 0?t:Mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var y0=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},v0=class extends y0{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Fd=new me,R1=new N,P1=new N,Vd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=Wi,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;R1.setFromMatrixPosition(t.matrixWorld),e.position.copy(R1),P1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(P1),e.updateMatrixWorld(),Fd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fd,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _0=class extends o0{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hd=class extends Vd{constructor(){super(new _0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fa=class extends y0{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Hd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var b0=class extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Nl=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var df="\\[\\]\\.:\\/",ix=new RegExp("["+df+"]","g"),ff="[^"+df+"]",sx="[^"+df.replace("\\.","")+"]",rx=/((?:WC+[\/:])*)/.source.replace("WC",ff),ox=/(WCOD+)?/.source.replace("WCOD",sx),ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ff),cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ff),lx=new RegExp("^"+rx+ox+ax+cx+"$"),hx=["material","materials","bones","map"],Gd=class{constructor(t,e,i){let s=i||rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},rn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ix,"")}static parseTrackName(t){let e=lx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);hx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=Gd;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G9=new Float32Array(1);var I1=new me,M0=class{constructor(t,e,i=0,s=1/0){this.ray=new Bs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return I1.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(I1),this}intersectObject(t,e=!0,i=[]){return Wd(t,this,i,e),i.sort(L1),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Wd(t[s],this,i,e);return i.sort(L1),i}};function L1(n,t){return n.distance-t.distance}function Wd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Wd(r[o],t,e,!0)}}var Gi=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Me(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var S0=class extends ls{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function pf(n,t,e,i){let s=ux(i);switch(e){case tf:return n*t;case ya:return n*t/s.components*s.byteLength;case $l:return n*t/s.components*s.byteLength;case nf:return n*t*2/s.components*s.byteLength;case Ql:return n*t*2/s.components*s.byteLength;case ef:return n*t*3/s.components*s.byteLength;case Mi:return n*t*4/s.components*s.byteLength;case th:return n*t*4/s.components*s.byteLength;case A0:case C0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case R0:case P0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nh:case sh:return Math.max(n,16)*Math.max(t,8)/4;case eh:case ih:return Math.max(n,8)*Math.max(t,8)/2;case rh:case oh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ah:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case hh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case uh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case fh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ph:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case mh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case gh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case xh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case _h:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Mh:case Sh:case wh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Th:case Eh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ah:case Ch:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ux(n){switch(n){case Wi:case jd:return{byteLength:1,components:1};case pa:case Jd:case ma:return{byteLength:2,components:1};case jl:case Jl:return{byteLength:2,components:4};case ps:case Zl:case Xi:return{byteLength:4,components:1};case $d:case Qd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function fx(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],g=f[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let g=f[d];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_x=`#ifdef USE_AOMAP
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
#endif`,bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,Sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ex=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,Cx=`#ifdef USE_BUMPMAP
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ux=`#define PI 3.141592653589793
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
} // validated`,zx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ox=`vec3 transformedNormal = objectNormal;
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
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t6=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e6=`#ifdef USE_GRADIENTMAP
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
}`,n6=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i6=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s6=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r6=`uniform bool receiveShadow;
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
#endif`,o6=`#ifdef USE_ENVMAP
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
#endif`,a6=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c6=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l6=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h6=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u6=`PhysicalMaterial material;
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
#endif`,d6=`struct PhysicalMaterial {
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
}`,f6=`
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
#endif`,p6=`#if defined( RE_IndirectDiffuse )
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
#endif`,m6=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g6=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x6=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y6=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v6=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_6=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b6=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M6=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S6=`#if defined( USE_POINTS_UV )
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
#endif`,w6=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T6=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E6=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A6=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C6=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R6=`#ifdef USE_MORPHTARGETS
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
#endif`,P6=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I6=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L6=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D6=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k6=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F6=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N6=`#ifdef USE_NORMALMAP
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
#endif`,U6=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z6=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O6=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B6=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V6=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H6=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G6=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W6=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X6=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q6=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y6=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K6=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z6=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j6=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J6=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$6=`float getShadowMask() {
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
}`,Q6=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ty=`#ifdef USE_SKINNING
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
#endif`,ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ay=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,py=`uniform sampler2D t2D;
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`#include <common>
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
}`,_y=`#if DEPTH_PACKING == 3200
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
}`,by=`#define DISTANCE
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
}`,My=`#define DISTANCE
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`uniform float scale;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Ay=`#include <common>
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Ry=`#define LAMBERT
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
}`,Py=`#define LAMBERT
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
}`,Iy=`#define MATCAP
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
}`,Ly=`#define MATCAP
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
}`,Dy=`#define NORMAL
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
}`,ky=`#define NORMAL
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
}`,Fy=`#define PHONG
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
}`,Ny=`#define PHONG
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
}`,Uy=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,Oy=`#define TOON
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
}`,By=`#define TOON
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
}`,Vy=`uniform float size;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Gy=`#include <common>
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
}`,Wy=`uniform vec3 color;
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
}`,Xy=`uniform float rotation;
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
}`,qy=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:xx,alphatest_fragment:yx,alphatest_pars_fragment:vx,aomap_fragment:_x,aomap_pars_fragment:bx,batching_pars_vertex:Mx,batching_vertex:Sx,begin_vertex:wx,beginnormal_vertex:Tx,bsdfs:Ex,iridescence_fragment:Ax,bumpmap_pars_fragment:Cx,clipping_planes_fragment:Rx,clipping_planes_pars_fragment:Px,clipping_planes_pars_vertex:Ix,clipping_planes_vertex:Lx,color_fragment:Dx,color_pars_fragment:kx,color_pars_vertex:Fx,color_vertex:Nx,common:Ux,cube_uv_reflection_fragment:zx,defaultnormal_vertex:Ox,displacementmap_pars_vertex:Bx,displacementmap_vertex:Vx,emissivemap_fragment:Hx,emissivemap_pars_fragment:Gx,colorspace_fragment:Wx,colorspace_pars_fragment:Xx,envmap_fragment:qx,envmap_common_pars_fragment:Yx,envmap_pars_fragment:Kx,envmap_pars_vertex:Zx,envmap_physical_pars_fragment:o6,envmap_vertex:jx,fog_vertex:Jx,fog_pars_vertex:$x,fog_fragment:Qx,fog_pars_fragment:t6,gradientmap_pars_fragment:e6,lightmap_pars_fragment:n6,lights_lambert_fragment:i6,lights_lambert_pars_fragment:s6,lights_pars_begin:r6,lights_toon_fragment:a6,lights_toon_pars_fragment:c6,lights_phong_fragment:l6,lights_phong_pars_fragment:h6,lights_physical_fragment:u6,lights_physical_pars_fragment:d6,lights_fragment_begin:f6,lights_fragment_maps:p6,lights_fragment_end:m6,logdepthbuf_fragment:g6,logdepthbuf_pars_fragment:x6,logdepthbuf_pars_vertex:y6,logdepthbuf_vertex:v6,map_fragment:_6,map_pars_fragment:b6,map_particle_fragment:M6,map_particle_pars_fragment:S6,metalnessmap_fragment:w6,metalnessmap_pars_fragment:T6,morphinstance_vertex:E6,morphcolor_vertex:A6,morphnormal_vertex:C6,morphtarget_pars_vertex:R6,morphtarget_vertex:P6,normal_fragment_begin:I6,normal_fragment_maps:L6,normal_pars_fragment:D6,normal_pars_vertex:k6,normal_vertex:F6,normalmap_pars_fragment:N6,clearcoat_normal_fragment_begin:U6,clearcoat_normal_fragment_maps:z6,clearcoat_pars_fragment:O6,iridescence_pars_fragment:B6,opaque_fragment:V6,packing:H6,premultiplied_alpha_fragment:G6,project_vertex:W6,dithering_fragment:X6,dithering_pars_fragment:q6,roughnessmap_fragment:Y6,roughnessmap_pars_fragment:K6,shadowmap_pars_fragment:Z6,shadowmap_pars_vertex:j6,shadowmap_vertex:J6,shadowmask_pars_fragment:$6,skinbase_vertex:Q6,skinning_pars_vertex:ty,skinning_vertex:ey,skinnormal_vertex:ny,specularmap_fragment:iy,specularmap_pars_fragment:sy,tonemapping_fragment:ry,tonemapping_pars_fragment:oy,transmission_fragment:ay,transmission_pars_fragment:cy,uv_pars_fragment:ly,uv_pars_vertex:hy,uv_vertex:uy,worldpos_vertex:dy,background_vert:fy,background_frag:py,backgroundCube_vert:my,backgroundCube_frag:gy,cube_vert:xy,cube_frag:yy,depth_vert:vy,depth_frag:_y,distanceRGBA_vert:by,distanceRGBA_frag:My,equirect_vert:Sy,equirect_frag:wy,linedashed_vert:Ty,linedashed_frag:Ey,meshbasic_vert:Ay,meshbasic_frag:Cy,meshlambert_vert:Ry,meshlambert_frag:Py,meshmatcap_vert:Iy,meshmatcap_frag:Ly,meshnormal_vert:Dy,meshnormal_frag:ky,meshphong_vert:Fy,meshphong_frag:Ny,meshphysical_vert:Uy,meshphysical_frag:zy,meshtoon_vert:Oy,meshtoon_frag:By,points_vert:Vy,points_frag:Hy,shadow_vert:Gy,shadow_frag:Wy,sprite_vert:Xy,sprite_frag:qy},zt={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ms={basic:{uniforms:kn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:kn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new rt(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:kn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:kn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:kn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new rt(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:kn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:kn([zt.points,zt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:kn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:kn([zt.common,zt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:kn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:kn([zt.sprite,zt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:kn([zt.common,zt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:kn([zt.lights,zt.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};ms.physical={uniforms:kn([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Rh={r:0,b:0,g:0},uo=new Hi,Yy=new me;function Ky(n,t,e,i,s,r,o){let a=new rt(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function g(y){let v=!1,b=m(y);b===null?p(a,l):b&&b.isColor&&(p(b,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,v){let b=m(v);b&&(b.isCubeTexture||b.mapping===T0)?(h===void 0&&(h=new _e(new Cn(1,1,1),new pe({name:"BackgroundCubeMaterial",uniforms:ho(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),uo.copy(v.backgroundRotation),uo.x*=-1,uo.y*=-1,uo.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(uo.y*=-1,uo.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yy.makeRotationFromEuler(uo)),h.material.toneMapped=De.getTransfer(b.colorSpace)!==Be,(f!==b||u!==b.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=b,u=b.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new _e(new bi(2,2),new pe({name:"BackgroundMaterial",uniforms:ho(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=De.getTransfer(b.colorSpace)!==Be,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||u!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=b,u=b.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(Rh,hf(n)),i.buffers.color.setClear(Rh.r,Rh.g,Rh.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:g,addToRenderList:x,dispose:_}}function Zy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(w,A,R,C,P){let I=!1,D=f(C,R,A);r!==D&&(r=D,c(r.object)),I=d(w,C,R,P),I&&m(w,C,R,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,v(w,A,R,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function f(w,A,R){let C=R.wireframe===!0,P=i[w.id];P===void 0&&(P={},i[w.id]=P);let I=P[A.id];I===void 0&&(I={},P[A.id]=I);let D=I[C];return D===void 0&&(D=u(l()),I[C]=D),D}function u(w){let A=[],R=[],C=[];for(let P=0;P<e;P++)A[P]=0,R[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:C,object:w,attributes:{},index:null}}function d(w,A,R,C){let P=r.attributes,I=A.attributes,D=0,O=R.getAttributes();for(let k in O)if(O[k].location>=0){let H=P[k],q=I[k];if(q===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),H===void 0||H.attribute!==q||q&&H.data!==q.data)return!0;D++}return r.attributesNum!==D||r.index!==C}function m(w,A,R,C){let P={},I=A.attributes,D=0,O=R.getAttributes();for(let k in O)if(O[k].location>=0){let H=I[k];H===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(H=w.instanceColor));let q={};q.attribute=H,H&&H.data&&(q.data=H.data),P[k]=q,D++}r.attributes=P,r.attributesNum=D,r.index=C}function g(){let w=r.newAttributes;for(let A=0,R=w.length;A<R;A++)w[A]=0}function x(w){p(w,0)}function p(w,A){let R=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;R[w]=1,C[w]===0&&(n.enableVertexAttribArray(w),C[w]=1),P[w]!==A&&(n.vertexAttribDivisor(w,A),P[w]=A)}function _(){let w=r.newAttributes,A=r.enabledAttributes;for(let R=0,C=A.length;R<C;R++)A[R]!==w[R]&&(n.disableVertexAttribArray(R),A[R]=0)}function y(w,A,R,C,P,I,D){D===!0?n.vertexAttribIPointer(w,A,R,P,I):n.vertexAttribPointer(w,A,R,C,P,I)}function v(w,A,R,C){g();let P=C.attributes,I=R.getAttributes(),D=A.defaultAttributeValues;for(let O in I){let k=I[O];if(k.location>=0){let z=P[O];if(z===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),z!==void 0){let H=z.normalized,q=z.itemSize,it=t.get(z);if(it===void 0)continue;let ht=it.buffer,$=it.type,ot=it.bytesPerElement,X=$===n.INT||$===n.UNSIGNED_INT||z.gpuType===Zl;if(z.isInterleavedBufferAttribute){let G=z.data,tt=G.stride,gt=z.offset;if(G.isInstancedInterleavedBuffer){for(let lt=0;lt<k.locationSize;lt++)p(k.location+lt,G.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let lt=0;lt<k.locationSize;lt++)x(k.location+lt);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let lt=0;lt<k.locationSize;lt++)y(k.location+lt,q/k.locationSize,$,H,tt*ot,(gt+q/k.locationSize*lt)*ot,X)}else{if(z.isInstancedBufferAttribute){for(let G=0;G<k.locationSize;G++)p(k.location+G,z.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let G=0;G<k.locationSize;G++)x(k.location+G);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let G=0;G<k.locationSize;G++)y(k.location+G,q/k.locationSize,$,H,q*ot,q/k.locationSize*G*ot,X)}}else if(D!==void 0){let H=D[O];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(k.location,H);break;case 3:n.vertexAttrib3fv(k.location,H);break;case 4:n.vertexAttrib4fv(k.location,H);break;default:n.vertexAttrib1fv(k.location,H)}}}}_()}function b(){E();for(let w in i){let A=i[w];for(let R in A){let C=A[R];for(let P in C)h(C[P].object),delete C[P];delete A[R]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let A=i[w.id];for(let R in A){let C=A[R];for(let P in C)h(C[P].object),delete C[P];delete A[R]}delete i[w.id]}function T(w){for(let A in i){let R=i[A];if(R[w.id]===void 0)continue;let C=R[w.id];for(let P in C)h(C[P].object),delete C[P];delete R[w.id]}}function E(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function jy(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=h[g]*u[g];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Mi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===ma&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Wi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Xi&&!E)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:S}}function $y(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Hn,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,g=f.clipIntersection,x=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let _=r?0:i,y=_*4,v=p.clippingState||null;l.value=v,v=h(m,u,y,d);for(let b=0;b!==y;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,m){let g=f!==null?f.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let p=d+g*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let y=0,v=d;y!==g;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(x,v),x[v+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function Qy(n){let t=new WeakMap;function e(o,a){return a===ql?o.mapping=co:a===Yl&&(o.mapping=lo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ql||a===Yl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new pl(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var _a=4,Sm=[.125,.215,.35,.446,.526,.582],mo=20,mf=new _0,wm=new rt,gf=null,xf=0,yf=0,vf=!1,po=(1+Math.sqrt(5))/2,va=1/po,Tm=[new N(-po,va,0),new N(po,va,0),new N(-va,0,po),new N(va,0,po),new N(0,po,-va),new N(0,po,va),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],tv=new N,Lh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=tv}=r;gf=this._renderer.getRenderTarget(),xf=this._renderer.getActiveCubeFace(),yf=this._renderer.getActiveMipmapLevel(),vf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gf,xf,yf),this._renderer.xr.enabled=vf,t.scissorTest=!1,Ph(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===co||t.mapping===lo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gf=this._renderer.getRenderTarget(),xf=this._renderer.getActiveCubeFace(),yf=this._renderer.getActiveMipmapLevel(),vf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:ma,format:Mi,colorSpace:Qr,depthBuffer:!1},s=Em(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Em(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ev(r)),this._blurMaterial=nv(r,t,e)}return s}_compileMaterial(t){let e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,mf)}_sceneToCubeUV(t,e,i,s,r){let l=new pn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(wm),f.toneMapping=Xs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let g=new us({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),x=new _e(new Cn,g),p=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,p=!0):(g.color.copy(wm),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let b=this._cubeSize;Ph(s,v*b,y>2?b:0,b,b),f.setRenderTarget(s),p&&f.render(x,l),f.render(t,l)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===co||t.mapping===lo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Am());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ph(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,mf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tm[(s-r-1)%Tm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new _e(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*mo-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):mo;x>mo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${mo}`);let p=[],_=0;for(let T=0;T<mo;++T){let E=T/g,M=Math.exp(-E*E/2);p.push(M),T===0?_+=M:T<x&&(_+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;u.envMap.value=t.texture,u.samples.value=x,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-i;let v=this._sizeLods[s],b=3*v*(s>y-_a?s-y+_a:0),S=4*(this._cubeSize-v);Ph(e,b,S,3*v,2*v),l.setRenderTarget(e),l.render(f,mf)}};function ev(n){let t=[],e=[],i=[],s=n,r=n-_a+1+Sm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-_a?l=Sm[o-n+_a-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,g=3,x=2,p=1,_=new Float32Array(g*m*d),y=new Float32Array(x*m*d),v=new Float32Array(p*m*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,E=S>2?0:-1,M=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];_.set(M,g*m*S),y.set(u,x*m*S);let w=[S,S,S,S,S,S];v.set(w,p*m*S)}let b=new ve;b.setAttribute("position",new An(_,g)),b.setAttribute("uv",new An(y,x)),b.setAttribute("faceIndex",new An(v,p)),t.push(b),s>_a&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Em(n,t,e){let i=new Tn(n,t,e);return i.texture.mapping=T0,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ph(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function nv(n,t,e){let i=new Float32Array(mo),s=new N(0,1,0);return new pe({name:"SphericalGaussianBlur",defines:{n:mo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rf(),fragmentShader:`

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
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function Am(){return new pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rf(),fragmentShader:`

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
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function Cm(){return new pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function Rf(){return`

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
	`}function iv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ql||l===Yl,h=l===co||l===lo;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Lh(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Lh(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function sv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&oa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function rv(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,m=f.attributes.position,g=0;if(d!==null){let _=d.array;g=d.version;for(let y=0,v=_.length;y<v;y+=3){let b=_[y+0],S=_[y+1],T=_[y+2];u.push(b,S,S,T,T,b)}}else if(m!==void 0){let _=m.array;g=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let b=y+0,S=y+1,T=y+2;u.push(b,S,S,T,T,b)}}else return;let x=new(lf(u)?r0:to)(u,1);x.version=g;let p=r.get(f);p&&t.remove(p),r.set(f,x)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function ov(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*o,m),e.update(d,i,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];e.update(x,i,1)}function f(u,d,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,g,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*g[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function av(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function cv(n,t,e){let i=new WeakMap,s=new Ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let M=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let v=a.attributes.position.count*y,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*b*4*f),T=new s0(S,v,b,f);T.type=Xi,T.needsUpdate=!0;let E=y*4;for(let w=0;w<f;w++){let A=x[w],R=p[w],C=_[w],P=v*b*4*w;for(let I=0;I<A.count;I++){let D=I*E;d===!0&&(s.fromBufferAttribute(A,I),S[P+D+0]=s.x,S[P+D+1]=s.y,S[P+D+2]=s.z,S[P+D+3]=0),m===!0&&(s.fromBufferAttribute(R,I),S[P+D+4]=s.x,S[P+D+5]=s.y,S[P+D+6]=s.z,S[P+D+7]=0),g===!0&&(s.fromBufferAttribute(C,I),S[P+D+8]=s.x,S[P+D+9]=s.y,S[P+D+10]=s.z,S[P+D+11]=C.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new kt(v,b)},i.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function lv(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ym=new Gn,Rm=new so(1,1),Km=new s0,Zm=new dl,jm=new a0,Pm=[],Im=[],Lm=new Float32Array(16),Dm=new Float32Array(9),km=new Float32Array(4);function Ma(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pm[s];if(r===void 0&&(r=new Float32Array(s),Pm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function _n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function kh(n,t){let e=Im[t];e===void 0&&(e=new Int32Array(t),Im[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function hv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2fv(this.addr,t),_n(e,t)}}function dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;n.uniform3fv(this.addr,t),_n(e,t)}}function fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4fv(this.addr,t),_n(e,t)}}function pv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;km.set(i),n.uniformMatrix2fv(this.addr,!1,km),_n(e,i)}}function mv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;Dm.set(i),n.uniformMatrix3fv(this.addr,!1,Dm),_n(e,i)}}function gv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;Lm.set(i),n.uniformMatrix4fv(this.addr,!1,Lm),_n(e,i)}}function xv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2iv(this.addr,t),_n(e,t)}}function vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3iv(this.addr,t),_n(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4iv(this.addr,t),_n(e,t)}}function bv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2uiv(this.addr,t),_n(e,t)}}function Sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3uiv(this.addr,t),_n(e,t)}}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4uiv(this.addr,t),_n(e,t)}}function Tv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Rm.compareFunction=rf,r=Rm):r=Ym,e.setTexture2D(t||r,s)}function Ev(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zm,s)}function Av(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||jm,s)}function Cv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Km,s)}function Rv(n){switch(n){case 5126:return hv;case 35664:return uv;case 35665:return dv;case 35666:return fv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return yv;case 35668:case 35672:return vv;case 35669:case 35673:return _v;case 5125:return bv;case 36294:return Mv;case 36295:return Sv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Cv}}function Pv(n,t){n.uniform1fv(this.addr,t)}function Iv(n,t){let e=Ma(t,this.size,2);n.uniform2fv(this.addr,e)}function Lv(n,t){let e=Ma(t,this.size,3);n.uniform3fv(this.addr,e)}function Dv(n,t){let e=Ma(t,this.size,4);n.uniform4fv(this.addr,e)}function kv(n,t){let e=Ma(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Fv(n,t){let e=Ma(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Nv(n,t){let e=Ma(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Uv(n,t){n.uniform1iv(this.addr,t)}function zv(n,t){n.uniform2iv(this.addr,t)}function Ov(n,t){n.uniform3iv(this.addr,t)}function Bv(n,t){n.uniform4iv(this.addr,t)}function Vv(n,t){n.uniform1uiv(this.addr,t)}function Hv(n,t){n.uniform2uiv(this.addr,t)}function Gv(n,t){n.uniform3uiv(this.addr,t)}function Wv(n,t){n.uniform4uiv(this.addr,t)}function Xv(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ym,r[o])}function qv(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zm,r[o])}function Yv(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||jm,r[o])}function Kv(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Km,r[o])}function Zv(n){switch(n){case 5126:return Pv;case 35664:return Iv;case 35665:return Lv;case 35666:return Dv;case 35674:return kv;case 35675:return Fv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return zv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return Vv;case 36294:return Hv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Kv}}var bf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Rv(e.type)}},Mf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zv(e.type)}},Sf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},_f=/(\w+)(\])?(\[|\.)?/g;function Fm(n,t){n.seq.push(t),n.map[t.id]=t}function jv(n,t,e){let i=n.name,s=i.length;for(_f.lastIndex=0;;){let r=_f.exec(i),o=_f.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fm(e,c===void 0?new bf(a,n,t):new Mf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Sf(a),Fm(e,f)),e=f}}}var ba=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);jv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Nm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Jv=37297,$v=0;function Qv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Um=new de;function t8(n){De._getMatrix(Um,De.workingColorSpace,n);let t=`mat3( ${Um.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(n)){case e0:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Qv(n.getShaderSource(t),a)}else return r}function e8(n,t){let e=t8(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function n8(n,t){let e;switch(t){case tm:e="Linear";break;case em:e="Reinhard";break;case nm:e="Cineon";break;case im:e="ACESFilmic";break;case rm:e="AgX";break;case om:e="Neutral";break;case sm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ih=new N;function i8(){De.getLuminanceCoefficients(Ih);let n=Ih.x.toFixed(4),t=Ih.y.toFixed(4),e=Ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s8(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(I0).join(`
`)}function r8(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function o8(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function I0(n){return n!==""}function Om(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a8=/^[ \t]*#include +<([\w\d./]+)>/gm;function wf(n){return n.replace(a8,l8)}var c8=new Map;function l8(n,t){let e=we[t];if(e===void 0){let i=c8.get(t);if(i!==void 0)e=we[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return wf(e)}var h8=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vm(n){return n.replace(h8,u8)}function u8(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function d8(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===F1?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ds&&(t="SHADOWMAP_TYPE_VSM"),t}function f8(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case co:case lo:t="ENVMAP_TYPE_CUBE";break;case T0:t="ENVMAP_TYPE_CUBE_UV";break}return t}function p8(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===lo&&(t="ENVMAP_MODE_REFRACTION"),t}function m8(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xl:t="ENVMAP_BLENDING_MULTIPLY";break;case $1:t="ENVMAP_BLENDING_MIX";break;case Q1:t="ENVMAP_BLENDING_ADD";break}return t}function g8(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function x8(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=d8(e),c=f8(e),h=p8(e),f=m8(e),u=g8(e),d=s8(e),m=r8(r),g=s.createProgram(),x,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(I0).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(I0).join(`
`),p.length>0&&(p+=`
`)):(x=[Hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(I0).join(`
`),p=[Hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xs?"#define TONE_MAPPING":"",e.toneMapping!==Xs?we.tonemapping_pars_fragment:"",e.toneMapping!==Xs?n8("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,e8("linearToOutputTexel",e.outputColorSpace),i8(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(I0).join(`
`)),o=wf(o),o=Om(o,e),o=Bm(o,e),a=wf(a),a=Om(a,e),a=Bm(a,e),o=Vm(o),a=Vm(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+x+o,v=_+p+a,b=Nm(s,s.VERTEX_SHADER,y),S=Nm(s,s.FRAGMENT_SHADER,v);s.attachShader(g,b),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(A){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",C=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(S)||"",I=R.trim(),D=C.trim(),O=P.trim(),k=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,S);else{let H=zm(s,b,"vertex"),q=zm(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+H+`
`+q)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||O==="")&&(z=!1);z&&(A.diagnostics={runnable:k,programLog:I,vertexShader:{log:D,prefix:x},fragmentShader:{log:O,prefix:p}})}s.deleteShader(b),s.deleteShader(S),E=new ba(s,g),M=o8(s,g)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,Jv)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$v++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var y8=0,Tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ef(t),e.set(t,i)),i}},Ef=class{constructor(t){this.id=y8++,this.code=t,this.usedTimes=0}};function v8(n,t,e,i,s,r,o){let a=new ca,l=new Tf,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function x(M,w,A,R,C){let P=R.fog,I=C.geometry,D=M.isMeshStandardMaterial?R.environment:null,O=(M.isMeshStandardMaterial?e:t).get(M.envMap||D),k=O&&O.mapping===T0?O.image.height:null,z=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let H=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,q=H!==void 0?H.length:0,it=0;I.morphAttributes.position!==void 0&&(it=1),I.morphAttributes.normal!==void 0&&(it=2),I.morphAttributes.color!==void 0&&(it=3);let ht,$,ot,X;if(z){let ge=ms[z];ht=ge.vertexShader,$=ge.fragmentShader}else ht=M.vertexShader,$=M.fragmentShader,l.update(M),ot=l.getVertexShaderID(M),X=l.getFragmentShaderID(M);let G=n.getRenderTarget(),tt=n.state.buffers.depth.getReversed(),gt=C.isInstancedMesh===!0,lt=C.isBatchedMesh===!0,Dt=!!M.map,It=!!M.matcap,B=!!O,Jt=!!M.aoMap,Ct=!!M.lightMap,Tt=!!M.bumpMap,Et=!!M.normalMap,ie=!!M.displacementMap,vt=!!M.emissiveMap,Vt=!!M.metalnessMap,Re=!!M.roughnessMap,j=M.anisotropy>0,F=M.clearcoat>0,L=M.dispersion>0,W=M.iridescence>0,J=M.sheen>0,st=M.transmission>0,Q=j&&!!M.anisotropyMap,wt=F&&!!M.clearcoatMap,ft=F&&!!M.clearcoatNormalMap,Pt=F&&!!M.clearcoatRoughnessMap,Ht=W&&!!M.iridescenceMap,pt=W&&!!M.iridescenceThicknessMap,_t=J&&!!M.sheenColorMap,Zt=J&&!!M.sheenRoughnessMap,Yt=!!M.specularMap,At=!!M.specularColorMap,oe=!!M.specularIntensityMap,K=st&&!!M.transmissionMap,bt=st&&!!M.thicknessMap,Rt=!!M.gradientMap,qt=!!M.alphaMap,mt=M.alphaTest>0,ut=!!M.alphaHash,Gt=!!M.extensions,te=Xs;M.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(te=n.toneMapping);let Ie={shaderID:z,shaderType:M.type,shaderName:M.name,vertexShader:ht,fragmentShader:$,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:lt,batchingColor:lt&&C._colorsTexture!==null,instancing:gt,instancingColor:gt&&C.instanceColor!==null,instancingMorph:gt&&C.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Qr,alphaToCoverage:!!M.alphaToCoverage,map:Dt,matcap:It,envMap:B,envMapMode:B&&O.mapping,envMapCubeUVHeight:k,aoMap:Jt,lightMap:Ct,bumpMap:Tt,normalMap:Et,displacementMap:u&&ie,emissiveMap:vt,normalMapObjectSpace:Et&&M.normalMapType===hm,normalMapTangentSpace:Et&&M.normalMapType===sf,metalnessMap:Vt,roughnessMap:Re,anisotropy:j,anisotropyMap:Q,clearcoat:F,clearcoatMap:wt,clearcoatNormalMap:ft,clearcoatRoughnessMap:Pt,dispersion:L,iridescence:W,iridescenceMap:Ht,iridescenceThicknessMap:pt,sheen:J,sheenColorMap:_t,sheenRoughnessMap:Zt,specularMap:Yt,specularColorMap:At,specularIntensityMap:oe,transmission:st,transmissionMap:K,thicknessMap:bt,gradientMap:Rt,opaque:M.transparent===!1&&M.blending===jr&&M.alphaToCoverage===!1,alphaMap:qt,alphaTest:mt,alphaHash:ut,combine:M.combine,mapUv:Dt&&g(M.map.channel),aoMapUv:Jt&&g(M.aoMap.channel),lightMapUv:Ct&&g(M.lightMap.channel),bumpMapUv:Tt&&g(M.bumpMap.channel),normalMapUv:Et&&g(M.normalMap.channel),displacementMapUv:ie&&g(M.displacementMap.channel),emissiveMapUv:vt&&g(M.emissiveMap.channel),metalnessMapUv:Vt&&g(M.metalnessMap.channel),roughnessMapUv:Re&&g(M.roughnessMap.channel),anisotropyMapUv:Q&&g(M.anisotropyMap.channel),clearcoatMapUv:wt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:ft&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&g(M.sheenRoughnessMap.channel),specularMapUv:Yt&&g(M.specularMap.channel),specularColorMapUv:At&&g(M.specularColorMap.channel),specularIntensityMapUv:oe&&g(M.specularIntensityMap.channel),transmissionMapUv:K&&g(M.transmissionMap.channel),thicknessMapUv:bt&&g(M.thicknessMap.channel),alphaMapUv:qt&&g(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Et||j),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Dt||qt),fog:!!P,useFog:M.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:tt,skinning:C.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:it,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:Dt&&M.map.isVideoTexture===!0&&De.getTransfer(M.map.colorSpace)===Be,decodeVideoTextureEmissive:vt&&M.emissiveMap.isVideoTexture===!0&&De.getTransfer(M.emissiveMap.colorSpace)===Be,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ti,flipSided:M.side===Wn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Gt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&M.extensions.multiDraw===!0||lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)w.push(A),w.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(_(w,M),y(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function y(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let w=m[M.type],A;if(w){let R=ms[w];A=bm.clone(R.uniforms)}else A=M.uniforms;return A}function b(M,w){let A;for(let R=0,C=h.length;R<C;R++){let P=h[R];if(P.cacheKey===w){A=P,++A.usedTimes;break}}return A===void 0&&(A=new x8(n,w,M,r),h.push(A)),A}function S(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function E(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:E}}function _8(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function b8(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Gm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,d,m,g,x){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:g,group:x},n[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=g,p.group=x),t++,p}function a(f,u,d,m,g,x){let p=o(f,u,d,m,g,x);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,m,g,x){let p=o(f,u,d,m,g,x);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||b8),i.length>1&&i.sort(u||Gm),s.length>1&&s.sort(u||Gm)}function h(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function M8(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Wm,n.set(i,[o])):s>=r.length?(o=new Wm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function S8(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new rt};break;case"SpotLight":e={position:new N,direction:new N,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":e={color:new rt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function w8(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var T8=0;function E8(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function A8(n){let t=new S8,e=w8(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new me,o=new me;function a(c){let h=0,f=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,_=0,y=0,v=0,b=0,S=0,T=0;c.sort(E8);for(let M=0,w=c.length;M<w;M++){let A=c[M],R=A.color,C=A.intensity,P=A.distance,I=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=R.r*C,f+=R.g*C,u+=R.b*C;else if(A.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(A.sh.coefficients[D],C);T++}else if(A.isDirectionalLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let O=A.shadow,k=e.get(A);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=I,i.directionalShadowMatrix[d]=A.shadow.matrix,_++}i.directional[d]=D,d++}else if(A.isSpotLight){let D=t.get(A);D.position.setFromMatrixPosition(A.matrixWorld),D.color.copy(R).multiplyScalar(C),D.distance=P,D.coneCos=Math.cos(A.angle),D.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),D.decay=A.decay,i.spot[g]=D;let O=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,O.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[g]=O.matrix,A.castShadow){let k=e.get(A);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.spotShadow[g]=k,i.spotShadowMap[g]=I,v++}g++}else if(A.isRectAreaLight){let D=t.get(A);D.color.copy(R).multiplyScalar(C),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),i.rectArea[x]=D,x++}else if(A.isPointLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),D.distance=A.distance,D.decay=A.decay,A.castShadow){let O=A.shadow,k=e.get(A);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=A.shadow.matrix,y++}i.point[m]=D,m++}else if(A.isHemisphereLight){let D=t.get(A);D.skyColor.copy(A.color).multiplyScalar(C),D.groundColor.copy(A.groundColor).multiplyScalar(C),i.hemi[p]=D,p++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let E=i.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==g||E.rectAreaLength!==x||E.hemiLength!==p||E.numDirectionalShadows!==_||E.numPointShadows!==y||E.numSpotShadows!==v||E.numSpotMaps!==b||E.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=x,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+b-S,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,E.directionalLength=d,E.pointLength=m,E.spotLength=g,E.rectAreaLength=x,E.hemiLength=p,E.numDirectionalShadows=_,E.numPointShadows=y,E.numSpotShadows=v,E.numSpotMaps=b,E.numLightProbes=T,i.version=T8++)}function l(c,h){let f=0,u=0,d=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),f++}else if(y.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),d++}else if(y.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(x),u++}else if(y.isHemisphereLight){let v=i.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function Xm(n){let t=new A8(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function C8(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xm(n),t.set(s,[a])):r>=o.length?(a=new Xm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var R8=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P8=`uniform sampler2D shadow_pass;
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
}`;function I8(n,t,e){let i=new fr,s=new kt,r=new kt,o=new Ve,a=new Tl({depthPacking:lm}),l=new El,c={},h=e.maxTextureSize,f={[Os]:Wn,[Wn]:Os,[ti]:ti},u=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:R8,fragmentShader:P8}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new _e(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qd;let p=this.type;this.render=function(S,T,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;let M=n.getRenderTarget(),w=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ws),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=p!==ds&&this.type===ds,P=p===ds&&this.type!==ds;for(let I=0,D=S.length;I<D;I++){let O=S[I],k=O.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let z=k.getFrameExtents();if(s.multiply(z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,k.mapSize.y=r.y)),k.map===null||C===!0||P===!0){let q=this.type!==ds?{minFilter:$n,magFilter:$n}:{};k.map!==null&&k.map.dispose(),k.map=new Tn(s.x,s.y,q),k.map.texture.name=O.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let H=k.getViewportCount();for(let q=0;q<H;q++){let it=k.getViewport(q);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),R.viewport(o),k.updateMatrices(O,q),i=k.getFrustum(),v(T,E,k.camera,O,this.type)}k.isPointLightShadow!==!0&&this.type===ds&&_(k,E),k.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(M,w,A)};function _(S,T){let E=t.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Tn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,E,u,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,E,d,g,null)}function y(S,T,E,M){let w=null,A=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)w=A;else if(w=E.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let R=w.uuid,C=T.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let I=P[C];I===void 0&&(I=w.clone(),P[C]=I,T.addEventListener("dispose",b)),w=I}if(w.visible=T.visible,w.wireframe=T.wireframe,M===ds?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:f[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=n.properties.get(w);R.light=E}return w}function v(S,T,E,M,w){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===ds)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let C=t.update(S),P=S.material;if(Array.isArray(P)){let I=C.groups;for(let D=0,O=I.length;D<O;D++){let k=I[D],z=P[k.materialIndex];if(z&&z.visible){let H=y(S,z,M,w);S.onBeforeShadow(n,S,T,E,C,H,k),n.renderBufferDirect(E,null,C,H,S,k),S.onAfterShadow(n,S,T,E,C,H,k)}}}else if(P.visible){let I=y(S,P,M,w);S.onBeforeShadow(n,S,T,E,C,I,null),n.renderBufferDirect(E,null,C,I,S,null),S.onAfterShadow(n,S,T,E,C,I,null)}}let R=S.children;for(let C=0,P=R.length;C<P;C++)v(R[C],T,E,M,w)}function b(S){S.target.removeEventListener("dispose",b);for(let E in c){let M=c[E],w=S.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var L8={[zl]:Ol,[Bl]:Gl,[Vl]:Wl,[$r]:Hl,[Ol]:zl,[Gl]:Bl,[Wl]:Vl,[Hl]:$r};function D8(n,t){function e(){let K=!1,bt=new Ve,Rt=null,qt=new Ve(0,0,0,0);return{setMask:function(mt){Rt!==mt&&!K&&(n.colorMask(mt,mt,mt,mt),Rt=mt)},setLocked:function(mt){K=mt},setClear:function(mt,ut,Gt,te,Ie){Ie===!0&&(mt*=te,ut*=te,Gt*=te),bt.set(mt,ut,Gt,te),qt.equals(bt)===!1&&(n.clearColor(mt,ut,Gt,te),qt.copy(bt))},reset:function(){K=!1,Rt=null,qt.set(-1,0,0,0)}}}function i(){let K=!1,bt=!1,Rt=null,qt=null,mt=null;return{setReversed:function(ut){if(bt!==ut){let Gt=t.get("EXT_clip_control");ut?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),bt=ut;let te=mt;mt=null,this.setClear(te)}},getReversed:function(){return bt},setTest:function(ut){ut?G(n.DEPTH_TEST):tt(n.DEPTH_TEST)},setMask:function(ut){Rt!==ut&&!K&&(n.depthMask(ut),Rt=ut)},setFunc:function(ut){if(bt&&(ut=L8[ut]),qt!==ut){switch(ut){case zl:n.depthFunc(n.NEVER);break;case Ol:n.depthFunc(n.ALWAYS);break;case Bl:n.depthFunc(n.LESS);break;case $r:n.depthFunc(n.LEQUAL);break;case Vl:n.depthFunc(n.EQUAL);break;case Hl:n.depthFunc(n.GEQUAL);break;case Gl:n.depthFunc(n.GREATER);break;case Wl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}qt=ut}},setLocked:function(ut){K=ut},setClear:function(ut){mt!==ut&&(bt&&(ut=1-ut),n.clearDepth(ut),mt=ut)},reset:function(){K=!1,Rt=null,qt=null,mt=null,bt=!1}}}function s(){let K=!1,bt=null,Rt=null,qt=null,mt=null,ut=null,Gt=null,te=null,Ie=null;return{setTest:function(ge){K||(ge?G(n.STENCIL_TEST):tt(n.STENCIL_TEST))},setMask:function(ge){bt!==ge&&!K&&(n.stencilMask(ge),bt=ge)},setFunc:function(ge,Jn,en){(Rt!==ge||qt!==Jn||mt!==en)&&(n.stencilFunc(ge,Jn,en),Rt=ge,qt=Jn,mt=en)},setOp:function(ge,Jn,en){(ut!==ge||Gt!==Jn||te!==en)&&(n.stencilOp(ge,Jn,en),ut=ge,Gt=Jn,te=en)},setLocked:function(ge){K=ge},setClear:function(ge){Ie!==ge&&(n.clearStencil(ge),Ie=ge)},reset:function(){K=!1,bt=null,Rt=null,qt=null,mt=null,ut=null,Gt=null,te=null,Ie=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,g=!1,x=null,p=null,_=null,y=null,v=null,b=null,S=null,T=new rt(0,0,0),E=0,M=!1,w=null,A=null,R=null,C=null,P=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,O=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=O>=2);let z=null,H={},q=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),ht=new Ve().fromArray(q),$=new Ve().fromArray(it);function ot(K,bt,Rt,qt){let mt=new Uint8Array(4),ut=n.createTexture();n.bindTexture(K,ut),n.texParameteri(K,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(K,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Gt=0;Gt<Rt;Gt++)K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?n.texImage3D(bt,0,n.RGBA,1,1,qt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(bt+Gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return ut}let X={};X[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(n.DEPTH_TEST),o.setFunc($r),Tt(!1),Et(Xd),G(n.CULL_FACE),Jt(Ws);function G(K){h[K]!==!0&&(n.enable(K),h[K]=!0)}function tt(K){h[K]!==!1&&(n.disable(K),h[K]=!1)}function gt(K,bt){return f[K]!==bt?(n.bindFramebuffer(K,bt),f[K]=bt,K===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=bt),K===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=bt),!0):!1}function lt(K,bt){let Rt=d,qt=!1;if(K){Rt=u.get(bt),Rt===void 0&&(Rt=[],u.set(bt,Rt));let mt=K.textures;if(Rt.length!==mt.length||Rt[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Gt=mt.length;ut<Gt;ut++)Rt[ut]=n.COLOR_ATTACHMENT0+ut;Rt.length=mt.length,qt=!0}}else Rt[0]!==n.BACK&&(Rt[0]=n.BACK,qt=!0);qt&&n.drawBuffers(Rt)}function Dt(K){return m!==K?(n.useProgram(K),m=K,!0):!1}let It={[ur]:n.FUNC_ADD,[N1]:n.FUNC_SUBTRACT,[U1]:n.FUNC_REVERSE_SUBTRACT};It[z1]=n.MIN,It[O1]=n.MAX;let B={[B1]:n.ZERO,[w0]:n.ONE,[V1]:n.SRC_COLOR,[rl]:n.SRC_ALPHA,[Y1]:n.SRC_ALPHA_SATURATE,[X1]:n.DST_COLOR,[G1]:n.DST_ALPHA,[H1]:n.ONE_MINUS_SRC_COLOR,[Jr]:n.ONE_MINUS_SRC_ALPHA,[q1]:n.ONE_MINUS_DST_COLOR,[W1]:n.ONE_MINUS_DST_ALPHA,[K1]:n.CONSTANT_COLOR,[Z1]:n.ONE_MINUS_CONSTANT_COLOR,[j1]:n.CONSTANT_ALPHA,[J1]:n.ONE_MINUS_CONSTANT_ALPHA};function Jt(K,bt,Rt,qt,mt,ut,Gt,te,Ie,ge){if(K===Ws){g===!0&&(tt(n.BLEND),g=!1);return}if(g===!1&&(G(n.BLEND),g=!0),K!==Ul){if(K!==x||ge!==M){if((p!==ur||v!==ur)&&(n.blendEquation(n.FUNC_ADD),p=ur,v=ur),ge)switch(K){case jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ci:n.blendFunc(n.ONE,n.ONE);break;case Yd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ci:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}_=null,y=null,b=null,S=null,T.set(0,0,0),E=0,x=K,M=ge}return}mt=mt||bt,ut=ut||Rt,Gt=Gt||qt,(bt!==p||mt!==v)&&(n.blendEquationSeparate(It[bt],It[mt]),p=bt,v=mt),(Rt!==_||qt!==y||ut!==b||Gt!==S)&&(n.blendFuncSeparate(B[Rt],B[qt],B[ut],B[Gt]),_=Rt,y=qt,b=ut,S=Gt),(te.equals(T)===!1||Ie!==E)&&(n.blendColor(te.r,te.g,te.b,Ie),T.copy(te),E=Ie),x=K,M=!1}function Ct(K,bt){K.side===ti?tt(n.CULL_FACE):G(n.CULL_FACE);let Rt=K.side===Wn;bt&&(Rt=!Rt),Tt(Rt),K.blending===jr&&K.transparent===!1?Jt(Ws):Jt(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let qt=K.stencilWrite;a.setTest(qt),qt&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),vt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(K){w!==K&&(K?n.frontFace(n.CW):n.frontFace(n.CCW),w=K)}function Et(K){K!==D1?(G(n.CULL_FACE),K!==A&&(K===Xd?n.cullFace(n.BACK):K===k1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):tt(n.CULL_FACE),A=K}function ie(K){K!==R&&(D&&n.lineWidth(K),R=K)}function vt(K,bt,Rt){K?(G(n.POLYGON_OFFSET_FILL),(C!==bt||P!==Rt)&&(n.polygonOffset(bt,Rt),C=bt,P=Rt)):tt(n.POLYGON_OFFSET_FILL)}function Vt(K){K?G(n.SCISSOR_TEST):tt(n.SCISSOR_TEST)}function Re(K){K===void 0&&(K=n.TEXTURE0+I-1),z!==K&&(n.activeTexture(K),z=K)}function j(K,bt,Rt){Rt===void 0&&(z===null?Rt=n.TEXTURE0+I-1:Rt=z);let qt=H[Rt];qt===void 0&&(qt={type:void 0,texture:void 0},H[Rt]=qt),(qt.type!==K||qt.texture!==bt)&&(z!==Rt&&(n.activeTexture(Rt),z=Rt),n.bindTexture(K,bt||X[K]),qt.type=K,qt.texture=bt)}function F(){let K=H[z];K!==void 0&&K.type!==void 0&&(n.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function L(){try{n.compressedTexImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function J(){try{n.texSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function st(){try{n.texSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function wt(){try{n.compressedTexSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ft(){try{n.texStorage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Pt(){try{n.texStorage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ht(){try{n.texImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function pt(){try{n.texImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function _t(K){ht.equals(K)===!1&&(n.scissor(K.x,K.y,K.z,K.w),ht.copy(K))}function Zt(K){$.equals(K)===!1&&(n.viewport(K.x,K.y,K.z,K.w),$.copy(K))}function Yt(K,bt){let Rt=c.get(bt);Rt===void 0&&(Rt=new WeakMap,c.set(bt,Rt));let qt=Rt.get(K);qt===void 0&&(qt=n.getUniformBlockIndex(bt,K.name),Rt.set(K,qt))}function At(K,bt){let qt=c.get(bt).get(K);l.get(bt)!==qt&&(n.uniformBlockBinding(bt,qt,K.__bindingPointIndex),l.set(bt,qt))}function oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,H={},f={},u=new WeakMap,d=[],m=null,g=!1,x=null,p=null,_=null,y=null,v=null,b=null,S=null,T=new rt(0,0,0),E=0,M=!1,w=null,A=null,R=null,C=null,P=null,ht.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:tt,bindFramebuffer:gt,drawBuffers:lt,useProgram:Dt,setBlending:Jt,setMaterial:Ct,setFlipSided:Tt,setCullFace:Et,setLineWidth:ie,setPolygonOffset:vt,setScissorTest:Vt,activeTexture:Re,bindTexture:j,unbindTexture:F,compressedTexImage2D:L,compressedTexImage3D:W,texImage2D:Ht,texImage3D:pt,updateUBOMapping:Yt,uniformBlockBinding:At,texStorage2D:ft,texStorage3D:Pt,texSubImage2D:J,texSubImage3D:st,compressedTexSubImage2D:Q,compressedTexSubImage3D:wt,scissor:_t,viewport:Zt,reset:oe}}function k8(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,L){return d?new OffscreenCanvas(F,L):i0("canvas")}function g(F,L,W){let J=1,st=j(F);if((st.width>W||st.height>W)&&(J=W/Math.max(st.width,st.height)),J<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Q=Math.floor(J*st.width),wt=Math.floor(J*st.height);f===void 0&&(f=m(Q,wt));let ft=L?m(Q,wt):f;return ft.width=Q,ft.height=wt,ft.getContext("2d").drawImage(F,0,0,Q,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Q+"x"+wt+")."),ft}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),F;return F}function x(F){return F.generateMipmaps}function p(F){n.generateMipmap(F)}function _(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(F,L,W,J,st=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Q=L;if(L===n.RED&&(W===n.FLOAT&&(Q=n.R32F),W===n.HALF_FLOAT&&(Q=n.R16F),W===n.UNSIGNED_BYTE&&(Q=n.R8)),L===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.R8UI),W===n.UNSIGNED_SHORT&&(Q=n.R16UI),W===n.UNSIGNED_INT&&(Q=n.R32UI),W===n.BYTE&&(Q=n.R8I),W===n.SHORT&&(Q=n.R16I),W===n.INT&&(Q=n.R32I)),L===n.RG&&(W===n.FLOAT&&(Q=n.RG32F),W===n.HALF_FLOAT&&(Q=n.RG16F),W===n.UNSIGNED_BYTE&&(Q=n.RG8)),L===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RG8UI),W===n.UNSIGNED_SHORT&&(Q=n.RG16UI),W===n.UNSIGNED_INT&&(Q=n.RG32UI),W===n.BYTE&&(Q=n.RG8I),W===n.SHORT&&(Q=n.RG16I),W===n.INT&&(Q=n.RG32I)),L===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),W===n.UNSIGNED_INT&&(Q=n.RGB32UI),W===n.BYTE&&(Q=n.RGB8I),W===n.SHORT&&(Q=n.RGB16I),W===n.INT&&(Q=n.RGB32I)),L===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),W===n.UNSIGNED_INT&&(Q=n.RGBA32UI),W===n.BYTE&&(Q=n.RGBA8I),W===n.SHORT&&(Q=n.RGBA16I),W===n.INT&&(Q=n.RGBA32I)),L===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),L===n.RGBA){let wt=st?e0:De.getTransfer(J);W===n.FLOAT&&(Q=n.RGBA32F),W===n.HALF_FLOAT&&(Q=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Q=wt===Be?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(F,L){let W;return F?L===null||L===ps||L===ga?W=n.DEPTH24_STENCIL8:L===Xi?W=n.DEPTH32F_STENCIL8:L===pa&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ps||L===ga?W=n.DEPTH_COMPONENT24:L===Xi?W=n.DEPTH_COMPONENT32F:L===pa&&(W=n.DEPTH_COMPONENT16),W}function b(F,L){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==$n&&F.minFilter!==oi?Math.log2(Math.max(L.width,L.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?L.mipmaps.length:1}function S(F){let L=F.target;L.removeEventListener("dispose",S),E(L),L.isVideoTexture&&h.delete(L)}function T(F){let L=F.target;L.removeEventListener("dispose",T),w(L)}function E(F){let L=i.get(F);if(L.__webglInit===void 0)return;let W=F.source,J=u.get(W);if(J){let st=J[L.__cacheKey];st.usedTimes--,st.usedTimes===0&&M(F),Object.keys(J).length===0&&u.delete(W)}i.remove(F)}function M(F){let L=i.get(F);n.deleteTexture(L.__webglTexture);let W=F.source,J=u.get(W);delete J[L.__cacheKey],o.memory.textures--}function w(F){let L=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(L.__webglFramebuffer[J]))for(let st=0;st<L.__webglFramebuffer[J].length;st++)n.deleteFramebuffer(L.__webglFramebuffer[J][st]);else n.deleteFramebuffer(L.__webglFramebuffer[J]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[J])}else{if(Array.isArray(L.__webglFramebuffer))for(let J=0;J<L.__webglFramebuffer.length;J++)n.deleteFramebuffer(L.__webglFramebuffer[J]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let J=0;J<L.__webglColorRenderbuffer.length;J++)L.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[J]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let W=F.textures;for(let J=0,st=W.length;J<st;J++){let Q=i.get(W[J]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(W[J])}i.remove(F)}let A=0;function R(){A=0}function C(){let F=A;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),A+=1,F}function P(F){let L=[];return L.push(F.wrapS),L.push(F.wrapT),L.push(F.wrapR||0),L.push(F.magFilter),L.push(F.minFilter),L.push(F.anisotropy),L.push(F.internalFormat),L.push(F.format),L.push(F.type),L.push(F.generateMipmaps),L.push(F.premultiplyAlpha),L.push(F.flipY),L.push(F.unpackAlignment),L.push(F.colorSpace),L.join()}function I(F,L){let W=i.get(F);if(F.isVideoTexture&&Vt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&W.__version!==F.version){let J=F.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(W,F,L);return}}else F.isExternalTexture&&(W.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+L)}function D(F,L){let W=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&W.__version!==F.version){X(W,F,L);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+L)}function O(F,L){let W=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&W.__version!==F.version){X(W,F,L);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+L)}function k(F,L){let W=i.get(F);if(F.version>0&&W.__version!==F.version){G(W,F,L);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+L)}let z={[ol]:n.REPEAT,[hr]:n.CLAMP_TO_EDGE,[al]:n.MIRRORED_REPEAT},H={[$n]:n.NEAREST,[am]:n.NEAREST_MIPMAP_NEAREST,[E0]:n.NEAREST_MIPMAP_LINEAR,[oi]:n.LINEAR,[Kl]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},q={[um]:n.NEVER,[xm]:n.ALWAYS,[dm]:n.LESS,[rf]:n.LEQUAL,[fm]:n.EQUAL,[gm]:n.GEQUAL,[pm]:n.GREATER,[mm]:n.NOTEQUAL};function it(F,L){if(L.type===Xi&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===oi||L.magFilter===Kl||L.magFilter===E0||L.magFilter===fs||L.minFilter===oi||L.minFilter===Kl||L.minFilter===E0||L.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,z[L.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,z[L.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,z[L.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,H[L.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,H[L.minFilter]),L.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,q[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===$n||L.minFilter!==E0&&L.minFilter!==fs||L.type===Xi&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function ht(F,L){let W=!1;F.__webglInit===void 0&&(F.__webglInit=!0,L.addEventListener("dispose",S));let J=L.source,st=u.get(J);st===void 0&&(st={},u.set(J,st));let Q=P(L);if(Q!==F.__cacheKey){st[Q]===void 0&&(st[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),st[Q].usedTimes++;let wt=st[F.__cacheKey];wt!==void 0&&(st[F.__cacheKey].usedTimes--,wt.usedTimes===0&&M(L)),F.__cacheKey=Q,F.__webglTexture=st[Q].texture}return W}function $(F,L,W){return Math.floor(Math.floor(F/W)/L)}function ot(F,L,W,J){let Q=F.updateRanges;if(Q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,W,J,L.data);else{Q.sort((pt,_t)=>pt.start-_t.start);let wt=0;for(let pt=1;pt<Q.length;pt++){let _t=Q[wt],Zt=Q[pt],Yt=_t.start+_t.count,At=$(Zt.start,L.width,4),oe=$(_t.start,L.width,4);Zt.start<=Yt+1&&At===oe&&$(Zt.start+Zt.count-1,L.width,4)===At?_t.count=Math.max(_t.count,Zt.start+Zt.count-_t.start):(++wt,Q[wt]=Zt)}Q.length=wt+1;let ft=n.getParameter(n.UNPACK_ROW_LENGTH),Pt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ht=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let pt=0,_t=Q.length;pt<_t;pt++){let Zt=Q[pt],Yt=Math.floor(Zt.start/4),At=Math.ceil(Zt.count/4),oe=Yt%L.width,K=Math.floor(Yt/L.width),bt=At,Rt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),n.pixelStorei(n.UNPACK_SKIP_ROWS,K),e.texSubImage2D(n.TEXTURE_2D,0,oe,K,bt,Rt,W,J,L.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ft),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ht)}}function X(F,L,W){let J=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(J=n.TEXTURE_3D);let st=ht(F,L),Q=L.source;e.bindTexture(J,F.__webglTexture,n.TEXTURE0+W);let wt=i.get(Q);if(Q.version!==wt.__version||st===!0){e.activeTexture(n.TEXTURE0+W);let ft=De.getPrimaries(De.workingColorSpace),Pt=L.colorSpace===qs?null:De.getPrimaries(L.colorSpace),Ht=L.colorSpace===qs||ft===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let pt=g(L.image,!1,s.maxTextureSize);pt=Re(L,pt);let _t=r.convert(L.format,L.colorSpace),Zt=r.convert(L.type),Yt=y(L.internalFormat,_t,Zt,L.colorSpace,L.isVideoTexture);it(J,L);let At,oe=L.mipmaps,K=L.isVideoTexture!==!0,bt=wt.__version===void 0||st===!0,Rt=Q.dataReady,qt=b(L,pt);if(L.isDepthTexture)Yt=v(L.format===xa,L.type),bt&&(K?e.texStorage2D(n.TEXTURE_2D,1,Yt,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,Yt,pt.width,pt.height,0,_t,Zt,null));else if(L.isDataTexture)if(oe.length>0){K&&bt&&e.texStorage2D(n.TEXTURE_2D,qt,Yt,oe[0].width,oe[0].height);for(let mt=0,ut=oe.length;mt<ut;mt++)At=oe[mt],K?Rt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,At.width,At.height,_t,Zt,At.data):e.texImage2D(n.TEXTURE_2D,mt,Yt,At.width,At.height,0,_t,Zt,At.data);L.generateMipmaps=!1}else K?(bt&&e.texStorage2D(n.TEXTURE_2D,qt,Yt,pt.width,pt.height),Rt&&ot(L,pt,_t,Zt)):e.texImage2D(n.TEXTURE_2D,0,Yt,pt.width,pt.height,0,_t,Zt,pt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){K&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,Yt,oe[0].width,oe[0].height,pt.depth);for(let mt=0,ut=oe.length;mt<ut;mt++)if(At=oe[mt],L.format!==Mi)if(_t!==null)if(K){if(Rt)if(L.layerUpdates.size>0){let Gt=pf(At.width,At.height,L.format,L.type);for(let te of L.layerUpdates){let Ie=At.data.subarray(te*Gt/At.data.BYTES_PER_ELEMENT,(te+1)*Gt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,te,At.width,At.height,1,_t,Ie)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,At.width,At.height,pt.depth,_t,At.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,Yt,At.width,At.height,pt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?Rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,At.width,At.height,pt.depth,_t,Zt,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,Yt,At.width,At.height,pt.depth,0,_t,Zt,At.data)}else{K&&bt&&e.texStorage2D(n.TEXTURE_2D,qt,Yt,oe[0].width,oe[0].height);for(let mt=0,ut=oe.length;mt<ut;mt++)At=oe[mt],L.format!==Mi?_t!==null?K?Rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,At.width,At.height,_t,At.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,Yt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?Rt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,At.width,At.height,_t,Zt,At.data):e.texImage2D(n.TEXTURE_2D,mt,Yt,At.width,At.height,0,_t,Zt,At.data)}else if(L.isDataArrayTexture)if(K){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,Yt,pt.width,pt.height,pt.depth),Rt)if(L.layerUpdates.size>0){let mt=pf(pt.width,pt.height,L.format,L.type);for(let ut of L.layerUpdates){let Gt=pt.data.subarray(ut*mt/pt.data.BYTES_PER_ELEMENT,(ut+1)*mt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,pt.width,pt.height,1,_t,Zt,Gt)}L.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,_t,Zt,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Yt,pt.width,pt.height,pt.depth,0,_t,Zt,pt.data);else if(L.isData3DTexture)K?(bt&&e.texStorage3D(n.TEXTURE_3D,qt,Yt,pt.width,pt.height,pt.depth),Rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,_t,Zt,pt.data)):e.texImage3D(n.TEXTURE_3D,0,Yt,pt.width,pt.height,pt.depth,0,_t,Zt,pt.data);else if(L.isFramebufferTexture){if(bt)if(K)e.texStorage2D(n.TEXTURE_2D,qt,Yt,pt.width,pt.height);else{let mt=pt.width,ut=pt.height;for(let Gt=0;Gt<qt;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,Yt,mt,ut,0,_t,Zt,null),mt>>=1,ut>>=1}}else if(oe.length>0){if(K&&bt){let mt=j(oe[0]);e.texStorage2D(n.TEXTURE_2D,qt,Yt,mt.width,mt.height)}for(let mt=0,ut=oe.length;mt<ut;mt++)At=oe[mt],K?Rt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,_t,Zt,At):e.texImage2D(n.TEXTURE_2D,mt,Yt,_t,Zt,At);L.generateMipmaps=!1}else if(K){if(bt){let mt=j(pt);e.texStorage2D(n.TEXTURE_2D,qt,Yt,mt.width,mt.height)}Rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Zt,pt)}else e.texImage2D(n.TEXTURE_2D,0,Yt,_t,Zt,pt);x(L)&&p(J),wt.__version=Q.version,L.onUpdate&&L.onUpdate(L)}F.__version=L.version}function G(F,L,W){if(L.image.length!==6)return;let J=ht(F,L),st=L.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+W);let Q=i.get(st);if(st.version!==Q.__version||J===!0){e.activeTexture(n.TEXTURE0+W);let wt=De.getPrimaries(De.workingColorSpace),ft=L.colorSpace===qs?null:De.getPrimaries(L.colorSpace),Pt=L.colorSpace===qs||wt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Ht=L.isCompressedTexture||L.image[0].isCompressedTexture,pt=L.image[0]&&L.image[0].isDataTexture,_t=[];for(let ut=0;ut<6;ut++)!Ht&&!pt?_t[ut]=g(L.image[ut],!0,s.maxCubemapSize):_t[ut]=pt?L.image[ut].image:L.image[ut],_t[ut]=Re(L,_t[ut]);let Zt=_t[0],Yt=r.convert(L.format,L.colorSpace),At=r.convert(L.type),oe=y(L.internalFormat,Yt,At,L.colorSpace),K=L.isVideoTexture!==!0,bt=Q.__version===void 0||J===!0,Rt=st.dataReady,qt=b(L,Zt);it(n.TEXTURE_CUBE_MAP,L);let mt;if(Ht){K&&bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,oe,Zt.width,Zt.height);for(let ut=0;ut<6;ut++){mt=_t[ut].mipmaps;for(let Gt=0;Gt<mt.length;Gt++){let te=mt[Gt];L.format!==Mi?Yt!==null?K?Rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,0,0,te.width,te.height,Yt,te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,oe,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,0,0,te.width,te.height,Yt,At,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,oe,te.width,te.height,0,Yt,At,te.data)}}}else{if(mt=L.mipmaps,K&&bt){mt.length>0&&qt++;let ut=j(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,oe,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(pt){K?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,_t[ut].width,_t[ut].height,Yt,At,_t[ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,oe,_t[ut].width,_t[ut].height,0,Yt,At,_t[ut].data);for(let Gt=0;Gt<mt.length;Gt++){let Ie=mt[Gt].image[ut].image;K?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,0,0,Ie.width,Ie.height,Yt,At,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,oe,Ie.width,Ie.height,0,Yt,At,Ie.data)}}else{K?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Yt,At,_t[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,oe,Yt,At,_t[ut]);for(let Gt=0;Gt<mt.length;Gt++){let te=mt[Gt];K?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,0,0,Yt,At,te.image[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,oe,Yt,At,te.image[ut])}}}x(L)&&p(n.TEXTURE_CUBE_MAP),Q.__version=st.version,L.onUpdate&&L.onUpdate(L)}F.__version=L.version}function tt(F,L,W,J,st,Q){let wt=r.convert(W.format,W.colorSpace),ft=r.convert(W.type),Pt=y(W.internalFormat,wt,ft,W.colorSpace),Ht=i.get(L),pt=i.get(W);if(pt.__renderTarget=L,!Ht.__hasExternalTextures){let _t=Math.max(1,L.width>>Q),Zt=Math.max(1,L.height>>Q);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,Q,Pt,_t,Zt,L.depth,0,wt,ft,null):e.texImage2D(st,Q,Pt,_t,Zt,0,wt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),vt(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,st,pt.__webglTexture,0,ie(L)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,st,pt.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(F,L,W){if(n.bindRenderbuffer(n.RENDERBUFFER,F),L.depthBuffer){let J=L.depthTexture,st=J&&J.isDepthTexture?J.type:null,Q=v(L.stencilBuffer,st),wt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=ie(L);vt(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,Q,L.width,L.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,Q,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Q,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,F)}else{let J=L.textures;for(let st=0;st<J.length;st++){let Q=J[st],wt=r.convert(Q.format,Q.colorSpace),ft=r.convert(Q.type),Pt=y(Q.internalFormat,wt,ft,Q.colorSpace),Ht=ie(L);W&&vt(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,Pt,L.width,L.height):vt(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht,Pt,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function lt(F,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(L.depthTexture);J.__renderTarget=L,(!J.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),I(L.depthTexture,0);let st=J.__webglTexture,Q=ie(L);if(L.depthTexture.format===sa)vt(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(L.depthTexture.format===xa)vt(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Dt(F){let L=i.get(F),W=F.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==F.depthTexture){let J=F.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),J){let st=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,J.removeEventListener("dispose",st)};J.addEventListener("dispose",st),L.__depthDisposeCallback=st}L.__boundDepthTexture=J}if(F.depthTexture&&!L.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let J=F.texture.mipmaps;J&&J.length>0?lt(L.__webglFramebuffer[0],F):lt(L.__webglFramebuffer,F)}else if(W){L.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[J]),L.__webglDepthbuffer[J]===void 0)L.__webglDepthbuffer[J]=n.createRenderbuffer(),gt(L.__webglDepthbuffer[J],F,!1);else{let st=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=L.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,Q)}}else{let J=F.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),gt(L.__webglDepthbuffer,F,!1);else{let st=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,Q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function It(F,L,W){let J=i.get(F);L!==void 0&&tt(J.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Dt(F)}function B(F){let L=F.texture,W=i.get(F),J=i.get(L);F.addEventListener("dispose",T);let st=F.textures,Q=F.isWebGLCubeRenderTarget===!0,wt=st.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=L.version,o.memory.textures++),Q){W.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(L.mipmaps&&L.mipmaps.length>0){W.__webglFramebuffer[ft]=[];for(let Pt=0;Pt<L.mipmaps.length;Pt++)W.__webglFramebuffer[ft][Pt]=n.createFramebuffer()}else W.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){W.__webglFramebuffer=[];for(let ft=0;ft<L.mipmaps.length;ft++)W.__webglFramebuffer[ft]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(wt)for(let ft=0,Pt=st.length;ft<Pt;ft++){let Ht=i.get(st[ft]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&vt(F)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ft=0;ft<st.length;ft++){let Pt=st[ft];W.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ft]);let Ht=r.convert(Pt.format,Pt.colorSpace),pt=r.convert(Pt.type),_t=y(Pt.internalFormat,Ht,pt,Pt.colorSpace,F.isXRRenderTarget===!0),Zt=ie(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,_t,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,W.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),gt(W.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),it(n.TEXTURE_CUBE_MAP,L);for(let ft=0;ft<6;ft++)if(L.mipmaps&&L.mipmaps.length>0)for(let Pt=0;Pt<L.mipmaps.length;Pt++)tt(W.__webglFramebuffer[ft][Pt],F,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Pt);else tt(W.__webglFramebuffer[ft],F,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);x(L)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ft=0,Pt=st.length;ft<Pt;ft++){let Ht=st[ft],pt=i.get(Ht),_t=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(_t=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,pt.__webglTexture),it(_t,Ht),tt(W.__webglFramebuffer,F,Ht,n.COLOR_ATTACHMENT0+ft,_t,0),x(Ht)&&p(_t)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ft=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,J.__webglTexture),it(ft,L),L.mipmaps&&L.mipmaps.length>0)for(let Pt=0;Pt<L.mipmaps.length;Pt++)tt(W.__webglFramebuffer[Pt],F,L,n.COLOR_ATTACHMENT0,ft,Pt);else tt(W.__webglFramebuffer,F,L,n.COLOR_ATTACHMENT0,ft,0);x(L)&&p(ft),e.unbindTexture()}F.depthBuffer&&Dt(F)}function Jt(F){let L=F.textures;for(let W=0,J=L.length;W<J;W++){let st=L[W];if(x(st)){let Q=_(F),wt=i.get(st).__webglTexture;e.bindTexture(Q,wt),p(Q),e.unbindTexture()}}}let Ct=[],Tt=[];function Et(F){if(F.samples>0){if(vt(F)===!1){let L=F.textures,W=F.width,J=F.height,st=n.COLOR_BUFFER_BIT,Q=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(F),ft=L.length>1;if(ft)for(let Ht=0;Ht<L.length;Ht++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let Pt=F.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ht=0;Ht<L.length;Ht++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Ht]);let pt=i.get(L[Ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pt,0)}n.blitFramebuffer(0,0,W,J,0,0,W,J,st,n.NEAREST),l===!0&&(Ct.length=0,Tt.length=0,Ct.push(n.COLOR_ATTACHMENT0+Ht),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Ct.push(Q),Tt.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Tt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let Ht=0;Ht<L.length;Ht++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Ht]);let pt=i.get(L[Ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let L=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function ie(F){return Math.min(s.maxSamples,F.samples)}function vt(F){let L=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Vt(F){let L=o.render.frame;h.get(F)!==L&&(h.set(F,L),F.update())}function Re(F,L){let W=F.colorSpace,J=F.format,st=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||W!==Qr&&W!==qs&&(De.getTransfer(W)===Be?(J!==Mi||st!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),L}function j(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=I,this.setTexture2DArray=D,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=It,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=vt}function F8(n,t){function e(i,s=qs){let r,o=De.getTransfer(s);if(i===Wi)return n.UNSIGNED_BYTE;if(i===jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$d)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jd)return n.BYTE;if(i===Jd)return n.SHORT;if(i===pa)return n.UNSIGNED_SHORT;if(i===Zl)return n.INT;if(i===ps)return n.UNSIGNED_INT;if(i===Xi)return n.FLOAT;if(i===ma)return n.HALF_FLOAT;if(i===tf)return n.ALPHA;if(i===ef)return n.RGB;if(i===Mi)return n.RGBA;if(i===sa)return n.DEPTH_COMPONENT;if(i===xa)return n.DEPTH_STENCIL;if(i===ya)return n.RED;if(i===$l)return n.RED_INTEGER;if(i===nf)return n.RG;if(i===Ql)return n.RG_INTEGER;if(i===th)return n.RGBA_INTEGER;if(i===A0||i===C0||i===R0||i===P0)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===A0)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===C0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===R0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===P0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===A0)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===C0)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===R0)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===P0)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eh||i===nh||i===ih||i===sh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rh||i===oh||i===ah)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rh||i===oh)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ah)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ch||i===lh||i===hh||i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===xh||i===yh||i===vh||i===_h||i===bh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ch)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ph)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_h)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mh||i===Sh||i===wh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Mh)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Th||i===Eh||i===Ah||i===Ch)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Th)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ah)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ga?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var N8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U8=`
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

}`,Af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new u0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pe({vertexShader:N8,fragmentShader:U8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cf=class extends ls{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,g=typeof XRWebGLBinding<"u",x=new Af,p={},_=e.getContextAttributes(),y=null,v=null,b=[],S=[],T=new kt,E=null,M=new pn;M.viewport=new Ve;let w=new pn;w.viewport=new Ve;let A=[M,w],R=new Nl,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let G=b[X];return G===void 0&&(G=new la,b[X]=G),G.getTargetRaySpace()},this.getControllerGrip=function(X){let G=b[X];return G===void 0&&(G=new la,b[X]=G),G.getGripSpace()},this.getHand=function(X){let G=b[X];return G===void 0&&(G=new la,b[X]=G),G.getHandSpace()};function I(X){let G=S.indexOf(X.inputSource);if(G===-1)return;let tt=b[G];tt!==void 0&&(tt.update(X.inputSource,X.frame,c||o),tt.dispatchEvent({type:X.type,data:X.inputSource}))}function D(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",O);for(let X=0;X<b.length;X++){let G=S[X];G!==null&&(S[X]=null,b[X].disconnect(G))}C=null,P=null,x.reset();for(let X in p)delete p[X];t.setRenderTarget(y),d=null,u=null,f=null,s=null,v=null,ot.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",D),s.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,gt=null,lt=null;_.depth&&(lt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=_.stencil?xa:sa,gt=_.stencil?ga:ps);let Dt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Tn(u.textureWidth,u.textureHeight,{format:Mi,type:Wi,depthTexture:new so(u.textureWidth,u.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Tn(d.framebufferWidth,d.framebufferHeight,{format:Mi,type:Wi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(X){for(let G=0;G<X.removed.length;G++){let tt=X.removed[G],gt=S.indexOf(tt);gt>=0&&(S[gt]=null,b[gt].disconnect(tt))}for(let G=0;G<X.added.length;G++){let tt=X.added[G],gt=S.indexOf(tt);if(gt===-1){for(let Dt=0;Dt<b.length;Dt++)if(Dt>=S.length){S.push(tt),gt=Dt;break}else if(S[Dt]===null){S[Dt]=tt,gt=Dt;break}if(gt===-1)break}let lt=b[gt];lt&&lt.connect(tt)}}let k=new N,z=new N;function H(X,G,tt){k.setFromMatrixPosition(G.matrixWorld),z.setFromMatrixPosition(tt.matrixWorld);let gt=k.distanceTo(z),lt=G.projectionMatrix.elements,Dt=tt.projectionMatrix.elements,It=lt[14]/(lt[10]-1),B=lt[14]/(lt[10]+1),Jt=(lt[9]+1)/lt[5],Ct=(lt[9]-1)/lt[5],Tt=(lt[8]-1)/lt[0],Et=(Dt[8]+1)/Dt[0],ie=It*Tt,vt=It*Et,Vt=gt/(-Tt+Et),Re=Vt*-Tt;if(G.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Re),X.translateZ(Vt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),lt[10]===-1)X.projectionMatrix.copy(G.projectionMatrix),X.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let j=It+Vt,F=B+Vt,L=ie-Re,W=vt+(gt-Re),J=Jt*B/F*j,st=Ct*B/F*j;X.projectionMatrix.makePerspective(L,W,J,st,j,F),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function q(X,G){G===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(G.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let G=X.near,tt=X.far;x.texture!==null&&(x.depthNear>0&&(G=x.depthNear),x.depthFar>0&&(tt=x.depthFar)),R.near=w.near=M.near=G,R.far=w.far=M.far=tt,(C!==R.near||P!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,P=R.far),R.layers.mask=X.layers.mask|6,M.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;let gt=X.parent,lt=R.cameras;q(R,gt);for(let Dt=0;Dt<lt.length;Dt++)q(lt[Dt],gt);lt.length===2?H(R,M,w):R.projectionMatrix.copy(M.projectionMatrix),it(X,R,gt)};function it(X,G,tt){tt===null?X.matrix.copy(G.matrixWorld):(X.matrix.copy(tt.matrixWorld),X.matrix.invert(),X.matrix.multiply(G.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(G.projectionMatrix),X.projectionMatrixInverse.copy(G.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ra*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(X){return p[X]};let ht=null;function $(X,G){if(h=G.getViewerPose(c||o),m=G,h!==null){let tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let gt=!1;tt.length!==R.cameras.length&&(R.cameras.length=0,gt=!0);for(let B=0;B<tt.length;B++){let Jt=tt[B],Ct=null;if(d!==null)Ct=d.getViewport(Jt);else{let Et=f.getViewSubImage(u,Jt);Ct=Et.viewport,B===0&&(t.setRenderTargetTextures(v,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(v))}let Tt=A[B];Tt===void 0&&(Tt=new pn,Tt.layers.enable(B),Tt.viewport=new Ve,A[B]=Tt),Tt.matrix.fromArray(Jt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(Jt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),B===0&&(R.matrix.copy(Tt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),gt===!0&&R.cameras.push(Tt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let B=f.getDepthInformation(tt[0]);B&&B.isValid&&B.texture&&x.init(B,s.renderState)}if(lt&&lt.includes("camera-access")&&g){t.state.unbindTexture(),f=i.getBinding();for(let B=0;B<tt.length;B++){let Jt=tt[B].camera;if(Jt){let Ct=p[Jt];Ct||(Ct=new u0,p[Jt]=Ct);let Tt=f.getCameraImage(Jt);Ct.sourceTexture=Tt}}}}for(let tt=0;tt<b.length;tt++){let gt=S[tt],lt=b[tt];gt!==null&&lt!==void 0&&lt.update(gt,G,c||o)}ht&&ht(X,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),m=null}let ot=new qm;ot.setAnimationLoop($),this.setAnimationLoop=function(X){ht=X},this.dispose=function(){}}},fo=new Hi,z8=new me;function O8(n,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,hf(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),f(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),u(x,p),p.isMeshPhysicalMaterial&&d(x,p,v)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,_,y):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Wn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Wn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(x.envMap.value=y,fo.copy(v),fo.x*=-1,fo.y*=-1,fo.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(fo.y*=-1,fo.z*=-1),x.envMapRotation.value.setFromMatrix4(z8.makeRotationFromEuler(fo)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,_,y){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=y*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function u(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,_){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let _=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function B8(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(m(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",x));let b=y.program;i.updateUBOMapping(_,b);let S=t.render.frame;r[_.id]!==S&&(u(_),r[_.id]=S)}function h(_){let y=f();_.__bindingPointIndex=y;let v=n.createBuffer(),b=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let y=s[_.id],v=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,T=v.length;S<T;S++){let E=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,w=E.length;M<w;M++){let A=E[M];if(d(A,S,M,b)===!0){let R=A.__offset,C=Array.isArray(A.value)?A.value:[A.value],P=0;for(let I=0;I<C.length;I++){let D=C[I],O=g(D);typeof D=="number"||typeof D=="boolean"?(A.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,R+P,A.__data)):D.isMatrix3?(A.__data[0]=D.elements[0],A.__data[1]=D.elements[1],A.__data[2]=D.elements[2],A.__data[3]=0,A.__data[4]=D.elements[3],A.__data[5]=D.elements[4],A.__data[6]=D.elements[5],A.__data[7]=0,A.__data[8]=D.elements[6],A.__data[9]=D.elements[7],A.__data[10]=D.elements[8],A.__data[11]=0):(D.toArray(A.__data,P),P+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,v,b){let S=_.value,T=y+"_"+v;if(b[T]===void 0)return typeof S=="number"||typeof S=="boolean"?b[T]=S:b[T]=S.clone(),!0;{let E=b[T];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return b[T]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function m(_){let y=_.uniforms,v=0,b=16;for(let T=0,E=y.length;T<E;T++){let M=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,A=M.length;w<A;w++){let R=M[w],C=Array.isArray(R.value)?R.value:[R.value];for(let P=0,I=C.length;P<I;P++){let D=C[P],O=g(D),k=v%b,z=k%O.boundary,H=k+z;v+=z,H!==0&&b-H<O.storage&&(v+=b-H),R.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=O.storage}}}let S=v%b;return S>0&&(v+=b-S),_.__size=v,_.__cache={},this}function g(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function x(_){let y=_.target;y.removeEventListener("dispose",x);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Dh=class{constructor(t={}){let{canvas:e=ym(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=Vn;let S=0,T=0,E=null,M=-1,w=null,A=new Ve,R=new Ve,C=null,P=new rt(0),I=0,D=e.width,O=e.height,k=1,z=null,H=null,q=new Ve(0,0,D,O),it=new Ve(0,0,D,O),ht=!1,$=new fr,ot=!1,X=!1,G=new me,tt=new N,gt=new Ve,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function It(){return E===null?k:1}let B=i;function Jt(U,Z){return e.getContext(U,Z)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),B===null){let Z="webgl2";if(B=Jt(Z,U),B===null)throw Jt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Ct,Tt,Et,ie,vt,Vt,Re,j,F,L,W,J,st,Q,wt,ft,Pt,Ht,pt,_t,Zt,Yt,At,oe;function K(){Ct=new sv(B),Ct.init(),Yt=new F8(B,Ct),Tt=new Jy(B,Ct,t,Yt),Et=new D8(B,Ct),Tt.reversedDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),ie=new av(B),vt=new _8,Vt=new k8(B,Ct,Et,vt,Tt,Yt,ie),Re=new Qy(v),j=new iv(v),F=new fx(B),At=new Zy(B,F),L=new rv(B,F,ie,At),W=new lv(B,L,F,ie),pt=new cv(B,Tt,Vt),ft=new $y(vt),J=new v8(v,Re,j,Ct,Tt,At,ft),st=new O8(v,vt),Q=new M8,wt=new C8(Ct),Ht=new Ky(v,Re,j,Et,W,d,l),Pt=new I8(v,W,Tt),oe=new B8(B,ie,Tt,Et),_t=new jy(B,Ct,ie),Zt=new ov(B,Ct,ie),ie.programs=J.programs,v.capabilities=Tt,v.extensions=Ct,v.properties=vt,v.renderLists=Q,v.shadowMap=Pt,v.state=Et,v.info=ie}K();let bt=new Cf(v,B);this.xr=bt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let U=Ct.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Ct.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(U){U!==void 0&&(k=U,this.setSize(D,O,!1))},this.getSize=function(U){return U.set(D,O)},this.setSize=function(U,Z,et=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=U,O=Z,e.width=Math.floor(U*k),e.height=Math.floor(Z*k),et===!0&&(e.style.width=U+"px",e.style.height=Z+"px"),this.setViewport(0,0,U,Z)},this.getDrawingBufferSize=function(U){return U.set(D*k,O*k).floor()},this.setDrawingBufferSize=function(U,Z,et){D=U,O=Z,k=et,e.width=Math.floor(U*et),e.height=Math.floor(Z*et),this.setViewport(0,0,U,Z)},this.getCurrentViewport=function(U){return U.copy(A)},this.getViewport=function(U){return U.copy(q)},this.setViewport=function(U,Z,et,nt){U.isVector4?q.set(U.x,U.y,U.z,U.w):q.set(U,Z,et,nt),Et.viewport(A.copy(q).multiplyScalar(k).round())},this.getScissor=function(U){return U.copy(it)},this.setScissor=function(U,Z,et,nt){U.isVector4?it.set(U.x,U.y,U.z,U.w):it.set(U,Z,et,nt),Et.scissor(R.copy(it).multiplyScalar(k).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(U){Et.setScissorTest(ht=U)},this.setOpaqueSort=function(U){z=U},this.setTransparentSort=function(U){H=U},this.getClearColor=function(U){return U.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(U=!0,Z=!0,et=!0){let nt=0;if(U){let Y=!1;if(E!==null){let xt=E.texture.format;Y=xt===th||xt===Ql||xt===$l}if(Y){let xt=E.texture.type,St=xt===Wi||xt===ps||xt===pa||xt===ga||xt===jl||xt===Jl,Ft=Ht.getClearColor(),Wt=Ht.getClearAlpha(),se=Ft.r,$t=Ft.g,Ut=Ft.b;St?(m[0]=se,m[1]=$t,m[2]=Ut,m[3]=Wt,B.clearBufferuiv(B.COLOR,0,m)):(g[0]=se,g[1]=$t,g[2]=Ut,g[3]=Wt,B.clearBufferiv(B.COLOR,0,g))}else nt|=B.COLOR_BUFFER_BIT}Z&&(nt|=B.DEPTH_BUFFER_BIT),et&&(nt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Ht.dispose(),Q.dispose(),wt.dispose(),vt.dispose(),Re.dispose(),j.dispose(),W.dispose(),At.dispose(),oe.dispose(),J.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",en),bt.removeEventListener("sessionend",cs),Sn.stop()};function Rt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let U=ie.autoReset,Z=Pt.enabled,et=Pt.autoUpdate,nt=Pt.needsUpdate,Y=Pt.type;K(),ie.autoReset=U,Pt.enabled=Z,Pt.autoUpdate=et,Pt.needsUpdate=nt,Pt.type=Y}function mt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ut(U){let Z=U.target;Z.removeEventListener("dispose",ut),Gt(Z)}function Gt(U){te(U),vt.remove(U)}function te(U){let Z=vt.get(U).programs;Z!==void 0&&(Z.forEach(function(et){J.releaseProgram(et)}),U.isShaderMaterial&&J.releaseShaderCache(U))}this.renderBufferDirect=function(U,Z,et,nt,Y,xt){Z===null&&(Z=lt);let St=Y.isMesh&&Y.matrixWorld.determinant()<0,Ft=Ge(U,Z,et,nt,Y);Et.setMaterial(nt,St);let Wt=et.index,se=1;if(nt.wireframe===!0){if(Wt=L.getWireframeAttribute(et),Wt===void 0)return;se=2}let $t=et.drawRange,Ut=et.attributes.position,ye=$t.start*se,Fe=($t.start+$t.count)*se;xt!==null&&(ye=Math.max(ye,xt.start*se),Fe=Math.min(Fe,(xt.start+xt.count)*se)),Wt!==null?(ye=Math.max(ye,0),Fe=Math.min(Fe,Wt.count)):Ut!=null&&(ye=Math.max(ye,0),Fe=Math.min(Fe,Ut.count));let nn=Fe-ye;if(nn<0||nn===1/0)return;At.setup(Y,nt,Ft,et,Wt);let We,Mt=_t;if(Wt!==null&&(We=F.get(Wt),Mt=Zt,Mt.setIndex(We)),Y.isMesh)nt.wireframe===!0?(Et.setLineWidth(nt.wireframeLinewidth*It()),Mt.setMode(B.LINES)):Mt.setMode(B.TRIANGLES);else if(Y.isLine){let dt=nt.linewidth;dt===void 0&&(dt=1),Et.setLineWidth(dt*It()),Y.isLineSegments?Mt.setMode(B.LINES):Y.isLineLoop?Mt.setMode(B.LINE_LOOP):Mt.setMode(B.LINE_STRIP)}else Y.isPoints?Mt.setMode(B.POINTS):Y.isSprite&&Mt.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)oa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Ct.get("WEBGL_multi_draw"))Mt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let dt=Y._multiDrawStarts,ce=Y._multiDrawCounts,Lt=Y._multiDrawCount,Kt=Wt?F.get(Wt).bytesPerElement:1,Pe=vt.get(nt).currentProgram.getUniforms();for(let le=0;le<Lt;le++)Pe.setValue(B,"_gl_DrawID",le),Mt.render(dt[le]/Kt,ce[le])}else if(Y.isInstancedMesh)Mt.renderInstances(ye,nn,Y.count);else if(et.isInstancedBufferGeometry){let dt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,ce=Math.min(et.instanceCount,dt);Mt.renderInstances(ye,nn,ce)}else Mt.render(ye,nn)};function Ie(U,Z,et){U.transparent===!0&&U.side===ti&&U.forceSinglePass===!1?(U.side=Wn,U.needsUpdate=!0,ee(U,Z,et),U.side=Os,U.needsUpdate=!0,ee(U,Z,et),U.side=ti):ee(U,Z,et)}this.compile=function(U,Z,et=null){et===null&&(et=U),p=wt.get(et),p.init(Z),y.push(p),et.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),U!==et&&U.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let nt=new Set;return U.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xt=Y.material;if(xt)if(Array.isArray(xt))for(let St=0;St<xt.length;St++){let Ft=xt[St];Ie(Ft,et,Y),nt.add(Ft)}else Ie(xt,et,Y),nt.add(xt)}),p=y.pop(),nt},this.compileAsync=function(U,Z,et=null){let nt=this.compile(U,Z,et);return new Promise(Y=>{function xt(){if(nt.forEach(function(St){vt.get(St).currentProgram.isReady()&&nt.delete(St)}),nt.size===0){Y(U);return}setTimeout(xt,10)}Ct.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let ge=null;function Jn(U){ge&&ge(U)}function en(){Sn.stop()}function cs(){Sn.start()}let Sn=new qm;Sn.setAnimationLoop(Jn),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(U){ge=U,bt.setAnimationLoop(U),U===null?Sn.stop():Sn.start()},bt.addEventListener("sessionstart",en),bt.addEventListener("sessionend",cs),this.render=function(U,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(Z),Z=bt.getCamera()),U.isScene===!0&&U.onBeforeRender(v,U,Z,E),p=wt.get(U,y.length),p.init(Z),y.push(p),G.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$.setFromProjectionMatrix(G,Bi,Z.reversedDepth),X=this.localClippingEnabled,ot=ft.init(this.clippingPlanes,X),x=Q.get(U,_.length),x.init(),_.push(x),bt.enabled===!0&&bt.isPresenting===!0){let xt=v.xr.getDepthSensingMesh();xt!==null&&dn(xt,Z,-1/0,v.sortObjects)}dn(U,Z,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(z,H),Dt=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,Dt&&Ht.addToRenderList(x,U),this.info.render.frame++,ot===!0&&ft.beginShadows();let et=p.state.shadowsArray;Pt.render(et,U,Z),ot===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=x.opaque,Y=x.transmissive;if(p.setupLights(),Z.isArrayCamera){let xt=Z.cameras;if(Y.length>0)for(let St=0,Ft=xt.length;St<Ft;St++){let Wt=xt[St];Ho(nt,Y,U,Wt)}Dt&&Ht.render(U);for(let St=0,Ft=xt.length;St<Ft;St++){let Wt=xt[St];ki(x,U,Wt,Wt.viewport)}}else Y.length>0&&Ho(nt,Y,U,Z),Dt&&Ht.render(U),ki(x,U,Z);E!==null&&T===0&&(Vt.updateMultisampleRenderTarget(E),Vt.updateRenderTargetMipmap(E)),U.isScene===!0&&U.onAfterRender(v,U,Z),At.resetDefaultState(),M=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],ot===!0&&ft.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function dn(U,Z,et,nt){if(U.visible===!1)return;if(U.layers.test(Z.layers)){if(U.isGroup)et=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(Z);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||$.intersectsSprite(U)){nt&&gt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(G);let St=W.update(U),Ft=U.material;Ft.visible&&x.push(U,St,Ft,et,gt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||$.intersectsObject(U))){let St=W.update(U),Ft=U.material;if(nt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),gt.copy(U.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),gt.copy(St.boundingSphere.center)),gt.applyMatrix4(U.matrixWorld).applyMatrix4(G)),Array.isArray(Ft)){let Wt=St.groups;for(let se=0,$t=Wt.length;se<$t;se++){let Ut=Wt[se],ye=Ft[Ut.materialIndex];ye&&ye.visible&&x.push(U,St,ye,et,gt.z,Ut)}}else Ft.visible&&x.push(U,St,Ft,et,gt.z,null)}}let xt=U.children;for(let St=0,Ft=xt.length;St<Ft;St++)dn(xt[St],Z,et,nt)}function ki(U,Z,et,nt){let Y=U.opaque,xt=U.transmissive,St=U.transparent;p.setupLightsView(et),ot===!0&&ft.setGlobalState(v.clippingPlanes,et),nt&&Et.viewport(A.copy(nt)),Y.length>0&&ct(Y,Z,et),xt.length>0&&ct(xt,Z,et),St.length>0&&ct(St,Z,et),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Ho(U,Z,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new Tn(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float")?ma:Wi,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));let xt=p.state.transmissionRenderTarget[nt.id],St=nt.viewport||A;xt.setSize(St.z*v.transmissionResolutionScale,St.w*v.transmissionResolutionScale);let Ft=v.getRenderTarget(),Wt=v.getActiveCubeFace(),se=v.getActiveMipmapLevel();v.setRenderTarget(xt),v.getClearColor(P),I=v.getClearAlpha(),I<1&&v.setClearColor(16777215,.5),v.clear(),Dt&&Ht.render(et);let $t=v.toneMapping;v.toneMapping=Xs;let Ut=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),ot===!0&&ft.setGlobalState(v.clippingPlanes,nt),ct(U,et,nt),Vt.updateMultisampleRenderTarget(xt),Vt.updateRenderTargetMipmap(xt),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Fe=0,nn=Z.length;Fe<nn;Fe++){let We=Z[Fe],Mt=We.object,dt=We.geometry,ce=We.material,Lt=We.group;if(ce.side===ti&&Mt.layers.test(nt.layers)){let Kt=ce.side;ce.side=Wn,ce.needsUpdate=!0,Qt(Mt,et,nt,dt,ce,Lt),ce.side=Kt,ce.needsUpdate=!0,ye=!0}}ye===!0&&(Vt.updateMultisampleRenderTarget(xt),Vt.updateRenderTargetMipmap(xt))}v.setRenderTarget(Ft,Wt,se),v.setClearColor(P,I),Ut!==void 0&&(nt.viewport=Ut),v.toneMapping=$t}function ct(U,Z,et){let nt=Z.isScene===!0?Z.overrideMaterial:null;for(let Y=0,xt=U.length;Y<xt;Y++){let St=U[Y],Ft=St.object,Wt=St.geometry,se=St.group,$t=St.material;$t.allowOverride===!0&&nt!==null&&($t=nt),Ft.layers.test(et.layers)&&Qt(Ft,Z,et,Wt,$t,se)}}function Qt(U,Z,et,nt,Y,xt){U.onBeforeRender(v,Z,et,nt,Y,xt),U.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Y.onBeforeRender(v,Z,et,nt,U,xt),Y.transparent===!0&&Y.side===ti&&Y.forceSinglePass===!1?(Y.side=Wn,Y.needsUpdate=!0,v.renderBufferDirect(et,Z,nt,Y,U,xt),Y.side=Os,Y.needsUpdate=!0,v.renderBufferDirect(et,Z,nt,Y,U,xt),Y.side=ti):v.renderBufferDirect(et,Z,nt,Y,U,xt),U.onAfterRender(v,Z,et,nt,Y,xt)}function ee(U,Z,et){Z.isScene!==!0&&(Z=lt);let nt=vt.get(U),Y=p.state.lights,xt=p.state.shadowsArray,St=Y.state.version,Ft=J.getParameters(U,Y.state,xt,Z,et),Wt=J.getProgramCacheKey(Ft),se=nt.programs;nt.environment=U.isMeshStandardMaterial?Z.environment:null,nt.fog=Z.fog,nt.envMap=(U.isMeshStandardMaterial?j:Re).get(U.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&U.envMap===null?Z.environmentRotation:U.envMapRotation,se===void 0&&(U.addEventListener("dispose",ut),se=new Map,nt.programs=se);let $t=se.get(Wt);if($t!==void 0){if(nt.currentProgram===$t&&nt.lightsStateVersion===St)return Le(U,Ft),$t}else Ft.uniforms=J.getUniforms(U),U.onBeforeCompile(Ft,v),$t=J.acquireProgram(Ft,Wt),se.set(Wt,$t),nt.uniforms=Ft.uniforms;let Ut=nt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Ut.clippingPlanes=ft.uniform),Le(U,Ft),nt.needsLights=ze(U),nt.lightsStateVersion=St,nt.needsLights&&(Ut.ambientLightColor.value=Y.state.ambient,Ut.lightProbe.value=Y.state.probe,Ut.directionalLights.value=Y.state.directional,Ut.directionalLightShadows.value=Y.state.directionalShadow,Ut.spotLights.value=Y.state.spot,Ut.spotLightShadows.value=Y.state.spotShadow,Ut.rectAreaLights.value=Y.state.rectArea,Ut.ltc_1.value=Y.state.rectAreaLTC1,Ut.ltc_2.value=Y.state.rectAreaLTC2,Ut.pointLights.value=Y.state.point,Ut.pointLightShadows.value=Y.state.pointShadow,Ut.hemisphereLights.value=Y.state.hemi,Ut.directionalShadowMap.value=Y.state.directionalShadowMap,Ut.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ut.spotShadowMap.value=Y.state.spotShadowMap,Ut.spotLightMatrix.value=Y.state.spotLightMatrix,Ut.spotLightMap.value=Y.state.spotLightMap,Ut.pointShadowMap.value=Y.state.pointShadowMap,Ut.pointShadowMatrix.value=Y.state.pointShadowMatrix),nt.currentProgram=$t,nt.uniformsList=null,$t}function xe(U){if(U.uniformsList===null){let Z=U.currentProgram.getUniforms();U.uniformsList=ba.seqWithValue(Z.seq,U.uniforms)}return U.uniformsList}function Le(U,Z){let et=vt.get(U);et.outputColorSpace=Z.outputColorSpace,et.batching=Z.batching,et.batchingColor=Z.batchingColor,et.instancing=Z.instancing,et.instancingColor=Z.instancingColor,et.instancingMorph=Z.instancingMorph,et.skinning=Z.skinning,et.morphTargets=Z.morphTargets,et.morphNormals=Z.morphNormals,et.morphColors=Z.morphColors,et.morphTargetsCount=Z.morphTargetsCount,et.numClippingPlanes=Z.numClippingPlanes,et.numIntersection=Z.numClipIntersection,et.vertexAlphas=Z.vertexAlphas,et.vertexTangents=Z.vertexTangents,et.toneMapping=Z.toneMapping}function Ge(U,Z,et,nt,Y){Z.isScene!==!0&&(Z=lt),Vt.resetTextureUnits();let xt=Z.fog,St=nt.isMeshStandardMaterial?Z.environment:null,Ft=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Qr,Wt=(nt.isMeshStandardMaterial?j:Re).get(nt.envMap||St),se=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,$t=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ut=!!et.morphAttributes.position,ye=!!et.morphAttributes.normal,Fe=!!et.morphAttributes.color,nn=Xs;nt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(nn=v.toneMapping);let We=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Mt=We!==void 0?We.length:0,dt=vt.get(nt),ce=p.state.lights;if(ot===!0&&(X===!0||U!==w)){let re=U===w&&nt.id===M;ft.setState(nt,U,re)}let Lt=!1;nt.version===dt.__version?(dt.needsLights&&dt.lightsStateVersion!==ce.state.version||dt.outputColorSpace!==Ft||Y.isBatchedMesh&&dt.batching===!1||!Y.isBatchedMesh&&dt.batching===!0||Y.isBatchedMesh&&dt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&dt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&dt.instancing===!1||!Y.isInstancedMesh&&dt.instancing===!0||Y.isSkinnedMesh&&dt.skinning===!1||!Y.isSkinnedMesh&&dt.skinning===!0||Y.isInstancedMesh&&dt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&dt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&dt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&dt.instancingMorph===!1&&Y.morphTexture!==null||dt.envMap!==Wt||nt.fog===!0&&dt.fog!==xt||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==ft.numPlanes||dt.numIntersection!==ft.numIntersection)||dt.vertexAlphas!==se||dt.vertexTangents!==$t||dt.morphTargets!==Ut||dt.morphNormals!==ye||dt.morphColors!==Fe||dt.toneMapping!==nn||dt.morphTargetsCount!==Mt)&&(Lt=!0):(Lt=!0,dt.__version=nt.version);let Kt=dt.currentProgram;Lt===!0&&(Kt=ee(nt,Z,Y));let Pe=!1,le=!1,Ue=!1,Nt=Kt.getUniforms(),Xt=dt.uniforms;if(Et.useProgram(Kt.program)&&(Pe=!0,le=!0,Ue=!0),nt.id!==M&&(M=nt.id,le=!0),Pe||w!==U){Et.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Nt.setValue(B,"projectionMatrix",U.projectionMatrix),Nt.setValue(B,"viewMatrix",U.matrixWorldInverse);let Ce=Nt.map.cameraPosition;Ce!==void 0&&Ce.setValue(B,tt.setFromMatrixPosition(U.matrixWorld)),Tt.logarithmicDepthBuffer&&Nt.setValue(B,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Nt.setValue(B,"isOrthographic",U.isOrthographicCamera===!0),w!==U&&(w=U,le=!0,Ue=!0)}if(Y.isSkinnedMesh){Nt.setOptional(B,Y,"bindMatrix"),Nt.setOptional(B,Y,"bindMatrixInverse");let re=Y.skeleton;re&&(re.boneTexture===null&&re.computeBoneTexture(),Nt.setValue(B,"boneTexture",re.boneTexture,Vt))}Y.isBatchedMesh&&(Nt.setOptional(B,Y,"batchingTexture"),Nt.setValue(B,"batchingTexture",Y._matricesTexture,Vt),Nt.setOptional(B,Y,"batchingIdTexture"),Nt.setValue(B,"batchingIdTexture",Y._indirectTexture,Vt),Nt.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Nt.setValue(B,"batchingColorTexture",Y._colorsTexture,Vt));let fe=et.morphAttributes;if((fe.position!==void 0||fe.normal!==void 0||fe.color!==void 0)&&pt.update(Y,et,Kt),(le||dt.receiveShadow!==Y.receiveShadow)&&(dt.receiveShadow=Y.receiveShadow,Nt.setValue(B,"receiveShadow",Y.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(Xt.envMap.value=Wt,Xt.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&Z.environment!==null&&(Xt.envMapIntensity.value=Z.environmentIntensity),le&&(Nt.setValue(B,"toneMappingExposure",v.toneMappingExposure),dt.needsLights&&Ae(Xt,Ue),xt&&nt.fog===!0&&st.refreshFogUniforms(Xt,xt),st.refreshMaterialUniforms(Xt,nt,k,O,p.state.transmissionRenderTarget[U.id]),ba.upload(B,xe(dt),Xt,Vt)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(ba.upload(B,xe(dt),Xt,Vt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Nt.setValue(B,"center",Y.center),Nt.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Nt.setValue(B,"normalMatrix",Y.normalMatrix),Nt.setValue(B,"modelMatrix",Y.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let re=nt.uniformsGroups;for(let Ce=0,an=re.length;Ce<an;Ce++){let sn=re[Ce];oe.update(sn,Kt),oe.bind(sn,Kt)}}return Kt}function Ae(U,Z){U.ambientLightColor.needsUpdate=Z,U.lightProbe.needsUpdate=Z,U.directionalLights.needsUpdate=Z,U.directionalLightShadows.needsUpdate=Z,U.pointLights.needsUpdate=Z,U.pointLightShadows.needsUpdate=Z,U.spotLights.needsUpdate=Z,U.spotLightShadows.needsUpdate=Z,U.rectAreaLights.needsUpdate=Z,U.hemisphereLights.needsUpdate=Z}function ze(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(U,Z,et){let nt=vt.get(U);nt.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),vt.get(U.texture).__webglTexture=Z,vt.get(U.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:et,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,Z){let et=vt.get(U);et.__webglFramebuffer=Z,et.__useDefaultFramebuffer=Z===void 0};let Ne=B.createFramebuffer();this.setRenderTarget=function(U,Z=0,et=0){E=U,S=Z,T=et;let nt=!0,Y=null,xt=!1,St=!1;if(U){let Wt=vt.get(U);if(Wt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(B.FRAMEBUFFER,null),nt=!1;else if(Wt.__webglFramebuffer===void 0)Vt.setupRenderTarget(U);else if(Wt.__hasExternalTextures)Vt.rebindTextures(U,vt.get(U.texture).__webglTexture,vt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Ut=U.depthTexture;if(Wt.__boundDepthTexture!==Ut){if(Ut!==null&&vt.has(Ut)&&(U.width!==Ut.image.width||U.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(U)}}let se=U.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(St=!0);let $t=vt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray($t[Z])?Y=$t[Z][et]:Y=$t[Z],xt=!0):U.samples>0&&Vt.useMultisampledRTT(U)===!1?Y=vt.get(U).__webglMultisampledFramebuffer:Array.isArray($t)?Y=$t[et]:Y=$t,A.copy(U.viewport),R.copy(U.scissor),C=U.scissorTest}else A.copy(q).multiplyScalar(k).floor(),R.copy(it).multiplyScalar(k).floor(),C=ht;if(et!==0&&(Y=Ne),Et.bindFramebuffer(B.FRAMEBUFFER,Y)&&nt&&Et.drawBuffers(U,Y),Et.viewport(A),Et.scissor(R),Et.setScissorTest(C),xt){let Wt=vt.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Wt.__webglTexture,et)}else if(St){let Wt=Z;for(let se=0;se<U.textures.length;se++){let $t=vt.get(U.textures[se]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+se,$t.__webglTexture,et,Wt)}}else if(U!==null&&et!==0){let Wt=vt.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Wt.__webglTexture,et)}M=-1},this.readRenderTargetPixels=function(U,Z,et,nt,Y,xt,St,Ft=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=vt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&St!==void 0&&(Wt=Wt[St]),Wt){Et.bindFramebuffer(B.FRAMEBUFFER,Wt);try{let se=U.textures[Ft],$t=se.format,Ut=se.type;if(!Tt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=U.width-nt&&et>=0&&et<=U.height-Y&&(U.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ft),B.readPixels(Z,et,nt,Y,Yt.convert($t),Yt.convert(Ut),xt))}finally{let se=E!==null?vt.get(E).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(U,Z,et,nt,Y,xt,St,Ft=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=vt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&St!==void 0&&(Wt=Wt[St]),Wt)if(Z>=0&&Z<=U.width-nt&&et>=0&&et<=U.height-Y){Et.bindFramebuffer(B.FRAMEBUFFER,Wt);let se=U.textures[Ft],$t=se.format,Ut=se.type;if(!Tt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ye),B.bufferData(B.PIXEL_PACK_BUFFER,xt.byteLength,B.STREAM_READ),U.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ft),B.readPixels(Z,et,nt,Y,Yt.convert($t),Yt.convert(Ut),0);let Fe=E!==null?vt.get(E).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,Fe);let nn=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await vm(B,nn,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ye),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xt),B.deleteBuffer(ye),B.deleteSync(nn),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,Z=null,et=0){let nt=Math.pow(2,-et),Y=Math.floor(U.image.width*nt),xt=Math.floor(U.image.height*nt),St=Z!==null?Z.x:0,Ft=Z!==null?Z.y:0;Vt.setTexture2D(U,0),B.copyTexSubImage2D(B.TEXTURE_2D,et,0,0,St,Ft,Y,xt),Et.unbindTexture()};let un=B.createFramebuffer(),ae=B.createFramebuffer();this.copyTextureToTexture=function(U,Z,et=null,nt=null,Y=0,xt=null){xt===null&&(Y!==0?(oa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=Y,Y=0):xt=0);let St,Ft,Wt,se,$t,Ut,ye,Fe,nn,We=U.isCompressedTexture?U.mipmaps[xt]:U.image;if(et!==null)St=et.max.x-et.min.x,Ft=et.max.y-et.min.y,Wt=et.isBox3?et.max.z-et.min.z:1,se=et.min.x,$t=et.min.y,Ut=et.isBox3?et.min.z:0;else{let fe=Math.pow(2,-Y);St=Math.floor(We.width*fe),Ft=Math.floor(We.height*fe),U.isDataArrayTexture?Wt=We.depth:U.isData3DTexture?Wt=Math.floor(We.depth*fe):Wt=1,se=0,$t=0,Ut=0}nt!==null?(ye=nt.x,Fe=nt.y,nn=nt.z):(ye=0,Fe=0,nn=0);let Mt=Yt.convert(Z.format),dt=Yt.convert(Z.type),ce;Z.isData3DTexture?(Vt.setTexture3D(Z,0),ce=B.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Vt.setTexture2DArray(Z,0),ce=B.TEXTURE_2D_ARRAY):(Vt.setTexture2D(Z,0),ce=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Z.unpackAlignment);let Lt=B.getParameter(B.UNPACK_ROW_LENGTH),Kt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Pe=B.getParameter(B.UNPACK_SKIP_PIXELS),le=B.getParameter(B.UNPACK_SKIP_ROWS),Ue=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,We.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,We.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,se),B.pixelStorei(B.UNPACK_SKIP_ROWS,$t),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ut);let Nt=U.isDataArrayTexture||U.isData3DTexture,Xt=Z.isDataArrayTexture||Z.isData3DTexture;if(U.isDepthTexture){let fe=vt.get(U),re=vt.get(Z),Ce=vt.get(fe.__renderTarget),an=vt.get(re.__renderTarget);Et.bindFramebuffer(B.READ_FRAMEBUFFER,Ce.__webglFramebuffer),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let sn=0;sn<Wt;sn++)Nt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vt.get(U).__webglTexture,Y,Ut+sn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vt.get(Z).__webglTexture,xt,nn+sn)),B.blitFramebuffer(se,$t,St,Ft,ye,Fe,St,Ft,B.DEPTH_BUFFER_BIT,B.NEAREST);Et.bindFramebuffer(B.READ_FRAMEBUFFER,null),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||U.isRenderTargetTexture||vt.has(U)){let fe=vt.get(U),re=vt.get(Z);Et.bindFramebuffer(B.READ_FRAMEBUFFER,un),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,ae);for(let Ce=0;Ce<Wt;Ce++)Nt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,fe.__webglTexture,Y,Ut+Ce):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fe.__webglTexture,Y),Xt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,re.__webglTexture,xt,nn+Ce):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,re.__webglTexture,xt),Y!==0?B.blitFramebuffer(se,$t,St,Ft,ye,Fe,St,Ft,B.COLOR_BUFFER_BIT,B.NEAREST):Xt?B.copyTexSubImage3D(ce,xt,ye,Fe,nn+Ce,se,$t,St,Ft):B.copyTexSubImage2D(ce,xt,ye,Fe,se,$t,St,Ft);Et.bindFramebuffer(B.READ_FRAMEBUFFER,null),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Xt?U.isDataTexture||U.isData3DTexture?B.texSubImage3D(ce,xt,ye,Fe,nn,St,Ft,Wt,Mt,dt,We.data):Z.isCompressedArrayTexture?B.compressedTexSubImage3D(ce,xt,ye,Fe,nn,St,Ft,Wt,Mt,We.data):B.texSubImage3D(ce,xt,ye,Fe,nn,St,Ft,Wt,Mt,dt,We):U.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xt,ye,Fe,St,Ft,Mt,dt,We.data):U.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xt,ye,Fe,We.width,We.height,Mt,We.data):B.texSubImage2D(B.TEXTURE_2D,xt,ye,Fe,St,Ft,Mt,dt,We);B.pixelStorei(B.UNPACK_ROW_LENGTH,Lt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Kt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Pe),B.pixelStorei(B.UNPACK_SKIP_ROWS,le),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ue),xt===0&&Z.generateMipmaps&&B.generateMipmap(ce),Et.unbindTexture()},this.initRenderTarget=function(U){vt.get(U).__webglFramebuffer===void 0&&Vt.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Vt.setTextureCube(U,0):U.isData3DTexture?Vt.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Vt.setTexture2DArray(U,0):Vt.setTexture2D(U,0),Et.unbindTexture()},this.resetState=function(){S=0,T=0,E=null,Et.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var vr=(...n)=>new N(...n),go=(n,t=!1)=>n?t?13.42:9.43:5.64;function _r(n,t){let e=Math.min(.94,6/n),i=Math.max(n*e,2),s=t?Math.min(2.94,2.22+.095*n):n>9?2.74:2.36,r=go(t),o=t?.816:i*.5+s*.5+.53,a=t?-2.63:-.37,l=t?-s*.5-2.89:1.64,c=Math.max(4.08,Math.min(5.4,i));return{pitch:e,len:i,size:s,rise:r,center:o,panelX:a,mid:l,span:c}}function L0(n,t){let{pitch:e,len:i,size:s,center:r,panelX:o,mid:a,span:l}=_r(n,t),c=[];function h(u,d,m,g,x,p){for(let _ of[u,d])for(let y of[m,g])for(let v of[x,p])c.push(vr(_,y,v))}h(-1.62,1.47,-.884,.111,-i*.5-.32,i*.5+.11),h(-1.7,-1.28,-2.33,-.82,-l*.5-.09,l*.5+.09),h(o-.29,o+.29,a-s*.5-.35,a+s*.5+.47,r-s*.5-.15,r+s*.5+.15);let f=e*(n-1);for(let u=0;u<=16;u++){let d=u/16,m=(n===1?.46:1.5+.75*f)*Math.sin(d*Math.PI)+.072;for(let g of[-1.21,1.23])c.push(vr(g,m,f*(d-.5)))}return c}function Fh(n,t,e,i){let s=e/i<.76,{rise:r}=_r(n,s),o=vr(-7.97+7*t,.62+r,0),a=(s?vr(-14.22,3.84,4.18):vr(-11.9,3.75,5.9)).normalize(),l=i<=460?60:i<=600?e<=560?135:78:s?.12*i+99:e<1e3?152:93,c=i-(i<=460?124:i<=600?153:e<761?.02*i+168:.04*i+172),h=e>850&&i>680?174:46,f=e-(e>760?77:47);return qi(o,L0(n,s),a,e,i,{left:h,rightEdge:f,top:l,bottom:c},8.9)}function qi(n,t,e,i,s,{left:r,rightEdge:o,top:a,bottom:l},c){let h=vr().crossVectors(vr(0,1,0),e).normalize(),f=vr().crossVectors(e,h),u=.5*s/Math.tan(21*Math.PI/180);function d(p,_,y){let v=_/u,b=y/u,S=-1/0,T=1/0;for(let E of t){let M=E.dot(p),w=E.dot(e);S=Math.max(S,M+b*w),T=Math.min(T,M+v*w)}return{d:(S-T)/(b-v),shift:E=>(S+T-(b+v)*E)*.5}}let m=d(h,r-i*.5,o-i*.5),g=d(f,s*.5-l,s*.5-a),x=Math.max(c,m.d,g.d);return n.addScaledVector(h,m.shift(x)).addScaledVector(f,g.shift(x)),{position:n,offset:e.multiplyScalar(x)}}function Jm(n,t,e,i){let s=e/i<.76,{panelX:r,mid:o,center:a,size:l}=_r(n,s),c=new N(-7.97+t*7+r,.62+go(s,!0)+o,a),h=[];for(let x of[-.29,.29])for(let p of[-.5*l-.44,.5*l+.41])for(let _ of[-.5*l-.4,.5*l+.12])h.push(new N(x,p,_));let f=e>850&&i>680?Math.max(174,132+.0245*e):Math.max(42,33+.0245*e),u=e-(e>760?Math.max(77,43+.03*e):Math.max(47,36+.02*e)),d,m;return i<=460?(d=e<450?88:64,m=i-130,e<450?(f=105,i<350&&(u=e-85)):e<780&&(f=e<=660?Math.min(.2*e,105)+Math.max(54,.09*e)+11:226,u=e-162)):i<=600?(m=i-166,d=e<=560?174:e<=665?163:88):(m=i-(e<761?.02*i+168:.04*i+172),e<=760?d=Math.max(.12*i+102,200):e>=930&&e>i+310?d=90:d=.13*i+115),{box:new ue().setFromPoints(h).translate(c),...qi(c,h,new N(-1,.036,.041).normalize(),e,i,{left:f,rightEdge:u,top:d,bottom:m},2.7)}}function $m(n,t){return n===0?"":n===1?"100":t?n<.01?"<1":n>.99?">99":String(Math.round(n*100)):n<.001?"<.1":n>.999?">99.9":(n*100).toFixed(1)}var V8=[[],[["Look around","Drag to orbit. Pinch or scroll to zoom. Pan with two fingers or the right mouse button."],["Find a place","Tap the location name to open the flight map. Its list buttons open records by district. Tap a diamond on the machine to read its record."],["Run a prompt","Edit the text below the scene. Run samples one token. Turn on the loop to feed each sample back."],["Follow the pass","Fly through tracks the tokens. Drag to take over. Change speed from 0.1\xD7 to 2\xD7. Scrub to pause and use the arrows to step."],["Read values","Tap a moving token or Values to freeze its tensor. Tap a cell for full precision. Resume picks up from that operation."],["Inspect a sample","After a pass, tap Sampled to see which interval caught the random draw. Compare weights at Output switches between trained and initial predictions."],["Show the scene","Use Hide controls in the header. The corner button brings the controls back."]],[["W A S D","Fly forward, left, back and right"],["Q  E","Descend or ascend"],["Arrows","Orbit the machine"],["Home","Return to the overview"],["R","Follow the token flight"],["Space","Pause or resume a pass or tour"],["[  ]","Step through districts, operations or tour stops"],["M","Open the flight map. Arrows select a district and brackets switch blocks."],["/","Search the entire atlas"],["T","Start or end a tour"],["I","Inspect the current tensor"],["Z","Zoom in on a token, position dial, attention matrix or logit. At Normalization, cycle gates."],["P","Play or pause a softmax row at Attention \u2192 Scores"],["H  F","Hide or restore controls. F toggles fullscreen in the clear view."],["?","Toggle this guide"],["Esc","Close the current view"]],[["Sticks","Fly with the left stick. Orbit with the right."],["Triggers","Descend or ascend"],["X","Open the flight map. Choose a destination with the D-pad."],["A  B","Select or inspect with A. Go back with B."],["Y","Start or end a tour"],["Bumpers","Step through districts, blocks on the map or tour stops"],["D-pad","Move between tokens and channels. On Scores, choose a query and key. On Logits, choose a word and channel."],["Stick press","Open this guide from Overview. At Normalization, cycle gates. At Attention, zoom in on the matrix."],["View","Hide or restore controls with View or Select"],["Start","Return to the overview"]]],Pf=["Explore","Touch","Keys","Pad"];function Qm(n,{model:t,block:e,total:i,stages:s,visit:r,back:o,held:a}){let l=n.closest("aside"),c=document.createElement("div");c.id="guideModes",c.setAttribute("role","group"),c.setAttribute("aria-label","Guide sections");let h=document.createElement("div");h.id="guidePage",n.append(c,h);let f=(y,v,b)=>{let S=document.createElement(v);return S.textContent=b,y.append(S),S},u=(y,v,b)=>{let S=f(y,"button",v);return S.type="button",S.onclick=b,S};function d(y,v,b,S){let T=u(h,"",()=>r(y));T.dataset.flight=y,T.style.setProperty("--ink",s[v][2]),f(T,"strong",b),f(T,"span",S)}function m(){let{cfg:y,encoder:v}=t,b=e+1,S=t.tokens.length;a&&d("resume",0,"Resume playback","Continue from the paused operation."),d("ride",0,"Fly through the machine","Follow the "+S+(S===1?" token":" tokens")+" in your prompt to the next prediction."),d("tour",0,"Take the narrated tour","Visit all "+(v?25:18)+" stops. Turn on voice or follow the captions."),d("atlas",0,"Search "+i+" records","Find a topic and fly to its station."),f(h,"h3","Try a calculation \xB7 Block "+b),d("1/zoom",1,"Read an embedding","Choose Bars, Tokens or Zoom. Tap a channel to see its value."),d("2/dial",2,"Examine position",y.position==="None"?"Compare tokens with position disabled.":"Select a token to see its "+y.position+" angles."),d("3/"+b,3,"Compare the gates","Switch the input to "+y.norm+" before self-attention"+(v?", cross-attention":"")+" or the MLP."),d("scores/"+b,4,"Replay a softmax row","The four signed products feed each score. Scrub to see exp(score \u2212 max) and the inner ring of probabilities."),d("5/"+b,5,"Open the KV cache","Read a stored key or value. This block uses "+t.layers[e].store.bytes+" bytes in "+y.precision+"."),v&&d("cross/"+b,4,"Read from the encoder","Select a query to see which source keys it uses."),d("6/"+b,6,"Follow a residual","Choose a channel and check the skip value, update and sum."),d("7/"+b,7,"Trace a neuron","Tap a rose or mint rail to find a large contribution to the output."),d("8/logits",8,"Build a logit","Choose a word and channel. The 16 signed products in its column sum to the logit."),d("8",8,"Compare predictions","Change temperature and watch the probability skyline."),d("9",9,"Train the output layer","Pick a target and preview the change in loss before taking a step."),d("10/"+b,10,"Inspect quantization","Compare a stored scalar with its uncompressed value."),f(h,"p","The demo uses 16 channels and the last 16 tokens. It splits words and punctuation.")}let g=0,x=Pf.map((y,v)=>{let b=u(c,y,()=>p(v));return b.dataset.mode=v,b.setAttribute("aria-controls",h.id),b.setAttribute("aria-label",["Explore","Touch and mouse","Keyboard","Gamepad"][v]),b});function p(y){if(g=y,x.forEach((v,b)=>v.setAttribute("aria-pressed",String(y===b))),h.replaceChildren(),!y)m();else{let v=f(h,"dl","");v.className=y===1?"pointerGuide":"shortcutGuide";for(let[b,S]of V8[y])f(v,"dt",b),f(v,"dd",S)}l.scrollTop=0,x[y].focus({preventScroll:!0})}p(0);function _(y){if(y==="ArrowRight"||y==="ArrowLeft")return p((g+(y==="ArrowRight"?1:-1)+Pf.length)%Pf.length),!0;if(y!=="ArrowUp"&&y!=="ArrowDown")return!1;let v=y==="ArrowUp"?-1:1;if(g)return l.scrollBy(0,v*Math.max(48,(l.clientHeight-105)*.76)),!0;let b=[x[0],...h.querySelectorAll("button")],S=Math.max(0,b.indexOf(document.activeElement)),T=b[Math.max(0,Math.min(b.length-1,S+v))];return T.focus({preventScroll:!0}),T===x[0]?l.scrollTop=0:T.scrollIntoView({block:"nearest"}),!0}return{key:_,pad(y){if(y(1))return o();if(y(0))return n.querySelector("button:focus")?.click();for(let[v,b]of["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].entries())y(v+12)&&_(b)}}}var gs=["Before self-attention","Before feed-forward","Before cross-attention"],xs=(n,t=0)=>-9.6+7*n+[0,3.42,2.805][t];function ys(n,t,e,i=0){let s=n.layers[t],r=s.rows[e]?e:n.tokens.length-1,o=s.rows[r];i===2&&!o.cross&&(i=0),i!==1&&i!==2&&(i=0);let a=i===1?o.residual:i===2?o.selfResidual:t?n.layers[t-1].rows[r].output:n.input[r],l=i===1?o.post:i===2?o.cross.pre:s.cache[r].pre,c=n.cfg.norm==="LayerNorm",h=c?l.mean:0,f=a.reduce((d,m)=>d+m*m,0)/a.length,u=Math.sqrt((c?l.variance:f)+1e-5);return{site:i,token:r,name:gs[i],input:a,stat:l,center:h,ms:f,divisor:u}}var xo=5.88;function t2(n,t,e){let i=new N(xs(n),xo+1.87,0),s=[];for(let d of[-.292,.28])for(let m of[-1.972,1.972])for(let g of[-3.545,3.545])s.push(new N(d,m,g));let r=t/e<.8,o=t>=532&&e>=318&&e<=460,a=(r?new N(-1,.076,.078):new N(-1,.188,.314)).normalize(),l=t>=855&&e>618,c=o?Math.max(176,t*.097+118):l?180:46,h=o?t-161:t-(t>760?78:48),f=o?t>750?87:65:e<=600?129:t<=760?195:t<1024?175:117,u=e-(o?101:e<=460?144:e<=600?174:e*.04+175);return qi(i,s,a,t,e,{left:c,rightEdge:h,top:Math.min(u-84,f),bottom:u},10.43)}function e2(n){let t=-1,e=0,i=0,s,r,o,a,l=()=>t<0?o-1:t;function c(f=t,u=e,d=i){t=Math.max(-1,Math.min(f,o-1)),e=Math.max(0,Math.min(u,15)),i=a.includes(d)?d:0,s.value=String(i),r.selectedIndex=t+1,r.title=r.selectedOptions[0].textContent,s.title=gs[i],n(l(),e,i)}function h(f,u){a=u.encoder?[0,2,1]:[0,1],o=u.tokens.length,s=document.createElement("select"),s.id="normPlace",s.setAttribute("aria-label","Normalize before");for(let d of a)s.add(new Option(["Self","MLP","Cross"][d],d));s.onchange=()=>c(t,e,Number(s.value)),r=document.createElement("select"),r.id="gateToken",r.setAttribute("aria-label","Normalize token"),r.add(new Option("Last \xB7 "+u.tokens.at(-1))),u.tokens.forEach((d,m)=>r.add(new Option(m+1+" \xB7 "+d))),r.onchange=()=>c(r.selectedIndex-1),f.append(s,r),c()}return{mount:h,choose:c,match(f,u,d){c(t===-1&&f===l()?-1:f,u,d)},reset(){t=-1,e=i=0},link:()=>({query:t,component:e,site:i}),inspect:()=>({row:l(),key:{channel:e,site:i}}),step(f,u,d=!1){let m=d?a[(a.indexOf(i)+1)%a.length]:i;c(u?(l()-u+o)%o:t,(e+f+16)%16,m)}}}var n2=40;function i2(n,t,e){let i=t===e,s=i?.46:1.5+Math.abs(e-t)*.75;return(r,o=new N)=>{let a=Math.sin(Math.PI*r);return o.set(n+(i?.14*Math.sin(2*Math.PI*r):.08*a),.62+s*a,t+(e-t)*r)}}function s2(n,t,e){let i=.71+.57*Math.abs(e-t);return(s,r=new N)=>r.set(n+.13*Math.sin(2*Math.PI*s),3.226+i*Math.sin(Math.PI*s),t+(e-t)*s)}function r2(n,t,e){let i=5.04+.61*e;return(s,r=new N)=>r.set(n+t*(1-s),4.09-3.39*s+i*Math.sin(s**1.7*Math.PI),-7.1+4.4*s)}var Ze=7,gn=13,o2=1088/2;function a2(n,t,e){let i={self:[[],[],[]],encoder:[[],[],[]],cross:[[],[],[]]},s=new N,r=new Map;function o(l,c,h,f,u,d,m,g){r.has(m)||r.set(m,new rt(m)),i[l][c].push({l:c,head:h,token:f,key:u,weight:d,tint:r.get(m),point:g})}function a(l,c){let{step:h,phase:f}=l,u=h.transfer;if(!u)return 0;let d=u==="self",m=d?e.getComponent(h.layer):0,g=Math.max(1,h.tokens.length-1),x=0;for(let p of i[u][h.layer]){let{l:_,head:y,token:v,key:b,weight:S,tint:T,point:E}=p;if(v<h.skip||S<=0||d&&(!n(p)||t.x===_*4+y+1&&t.z>=0&&t.z!==b))continue;let M=1.2*f-.11*v/g-.03*y,w=Math.sqrt(S);for(let A=0;A<Ze;A++){let R=A/(Ze-1),C=M-R*.105;if(C<0||C>=1.042)continue;E(Math.min(1,C),s);let P=Se.smoothstep(C,0,.036)*(1-Se.smoothstep(C,1,1.042)),I=(.11+1.56*w)*P*(1-.9*R)**2,D=(.53+.56*w)*(1-.45*R);c[x++]=s.x,c[x++]=s.y+m,c[x++]=s.z,c[x++]=-8,c[x++]=D,c[x++]=C,c[x++]=S,c[x++]=T.r*I,c[x++]=T.g*I,c[x++]=T.b*I,c[x++]=y,c[x++]=v,c[x++]=b}}if(x>c.length)throw new Error("Attention pulse capacity exceeded");return x/gn}return{register:o,write:a,pipes:[]}}function Sa(n,t,e,i=-1,s="Attention"){let r=s==="Encoder",o=s==="Cross-attention",a=r?n.encoder:n,{rows:l,cache:c,memory:h}=a.layers[t],f=l[i]?i:l.length-1,u=l[f],d=(o?u.cross:u).heads[e],m=o?d.q:c[f].Q[e],g=o?e:d.group,{scores:x,weights:p,value:_}=d,y=Math.max(...x),v=x.map(E=>Math.exp(E-y)),b=v.reduce((E,M)=>E+M,0),S=p.indexOf(Math.max(...p)),T=(o?h:c).map((E,M)=>{let w=E.K[g],A=E.V[g],R=m.map((H,q)=>H*w[q]),C=R.reduce((H,q)=>H+q,0),P=C/Math.sqrt(m.length),I=x[M],D=p[M],O=I===-1/0?M>f?"Future key":"Outside window":"",k=I-y,z=A.map(H=>D*H);return{k:M,K:w,V:A,products:R,dot:C,raw:P,mask:O,score:I,shift:k,exp:v[M],weight:D,contribution:z}});return{layer:t,h:e,q:f,group:g,Q:m,value:_,max:y,sum:b,best:S,terms:T}}var D0=(...n)=>new N(...n),br=Math.PI*2,Nh=Math.PI*.5,k0=11.74,F0=n=>-7.97+7*n,li=(n,t,e=0)=>D0(n*Math.cos(t),n*Math.sin(t),e),H8=(n,t,e,i)=>D0(F0(n)-i,k0+e,t),Ys=.451,c2=.301;function l2(n,t,e=0,i=-1,s=-1){let r=Sa(n,t,e,i),o=r.terms[s]?s:r.best,a=br/r.terms.length,l=Math.max(1e-10,...r.terms.flatMap(d=>d.products.map(Math.abs))),c=Nh,h=Math.min(a*.945,1.23),f=Math.min(h*.91,.815),u=r.terms.map(d=>{let m=Nh-a*d.k,g=c-d.weight*br,x=d.products.map((y,v)=>{let b=m-(v-1.5)*Math.min(.109,a*.209);return{v:y,a:b,depth:.032+.315*Math.abs(y)/l}}),p=m-.5*f,_={...d,u:m,start:c,stop:g,products:x,expStart:p,expEnd:p+d.exp*f};return c=g,_});return{row:r,selected:o,step:a,blades:u,width:h,expWidth:f}}function h2({blades:n,step:t,selected:e},i){let s=Math.hypot(i.x,i.y);if(s>3.64)return-1;if(s<1.29)return e;let r=Math.atan2(i.y,i.x),o=(Nh-r+br)%br;if(s<1.765){let a=n.findIndex(l=>o<Nh-l.stop&&l.weight>0);return a<0?n.findLast(l=>l.weight>0).k:a}return Math.floor(o/t+.5)%n.length}function u2(n,t,e){let i=H8(n,0,0,0),s=t/e<.78,r=e<=460,o=(s?D0(-1,.096,.104):D0(-1,.156,.279)).normalize(),a=[];for(let u=0;u<64;u++)for(let d of[-.58,.74]){let m=u*br/64;a.push(D0(-d,3.78*Math.sin(m),3.78*Math.cos(m)))}let l=t>850&&e>680?174:47,c=t-(t>760?77:47),h=r?61:e<=600?t<=560?125:79:s?.11*e+98:t<1e3?152:96,f=e-(e>560?49:20)-(r?121:e<=600?151:t<761?.02*e+168:.04*e+170);return qi(i,a,o,t,e,{left:l,rightEdge:c,top:h,bottom:f},8.9)}var m2=new rt("#ff6889"),G8=new rt("#62ffdb"),d2=new rt("#e7faff"),If=new rt("#ffcd75"),Yi=(n,t,e)=>n+(t-n)*e,f2=n=>n<0?m2:G8,p2=(n,t)=>n+Math.atan2(Math.sin(t-n),Math.cos(t-n)),N0=n=>-(.5+(1.5-n)*.128)*Math.PI;function Uh(n){return n<.27?"Four Q \xD7 K products":n<.35?"Divide by \u221A4 \xB7 apply mask":n<.56?"exp(score \u2212 max)":n<.69?"Sum over keys":n<.87?"Divide by the sum":"Weight \xD7 V"}function Lf({step:n,phase:t},e,i,s=1){if(!e||n.transfer!=="self"||e.row.layer!==n.layer||e.row.q<n.skip||t<=0||t>=1||s<=0)return 0;let{row:r,selected:o}=e,a=F0(r.layer),l=0,c=Math.min(1,t*23,(1-t)*23);for(let h of e.blades){let d=function(m,g,x,p,_,y,v,b){i[l++]=a-x*s,i[l++]=k0+m*Math.sin(g)*s,i[l++]=m*Math.cos(g)*s,i[l++]=-8;let S=Math.sqrt(Math.tanh(Math.abs(y)));i[l++]=(.264+.259*S)*(f?1.23:1)*(1-.4*_),i[l++]=p,i[l++]=y;let T=u*(.19+.91*S)*(1-.83*_)**2;i[l++]=T*v.r,i[l++]=T*v.g,i[l++]=T*v.b,i[l++]=h.k,i[l++]=r.h,i[l++]=b},f=h.k===o,u=s*c*(f?1.64:.923);for(let m=0;m<Ze;m++){let g=m/(Ze-1),x=t-.047*g;if(x<0)break;if(x<.27){let p=Math.min(1,x/.155),_=Math.max(0,(x-.155)/.115);for(let y=0;y<4;y++){let v=h.products[y],b=Yi(.325+v.depth,.341,_)+.132*Math.sin(Math.PI*_);d(2.836-.307*p-.185*_,Yi(v.a,h.u,_),b,x,g,v.v,f2(v.v),20+y)}}else if(x<.35){let p=(x-.27)/.08;d(Yi(2.344,2.17,p),Yi(h.u,h.mask?h.u:h.expStart,p),.341,x,g,h.raw,h.mask?m2:d2,24)}else if(!h.mask)if(x<.56)d(2.17,Yi(h.expStart,h.expEnd,(x-.35)/.21),.341,x,g,h.exp,If,25);else if(x<.69){let p=(x-.56)/.13,_=Yi(h.expEnd,p2(h.expEnd,h.start),p),y=Yi(.341,Ys+.038,p)+.429*Math.sin(Math.PI*p);d(Yi(2.17,1.54,p),_,y,x,g,h.exp,If,25)}else if(x<.87)d(1.54,Yi(h.start,h.stop,(x-.69)/.18),Ys+.038,x,g,h.weight,f?If:d2,26);else{let p=(x-.87)/.13;for(let _=0;_<4;_++){let y=h.contribution[_],v=Yi(h.stop,p2(h.stop,N0(_)),p);d(1.54-.265*p,v,Yi(Ys+.038,.633,p)+.318*Math.sin(Math.PI*p),x,g,y,f2(y),27+_)}}}}if(l>i.length)throw new Error("Score trace capacity exceeded");return l/gn}var Df=n=>document.getElementById(n),Ks=n=>n!==0&&Math.abs(n)<1e-4?n.toExponential(1):n.toFixed(4);function g2(n,t,e){return e<.27?"\u03A3 Q \xD7 K = "+Ks(t.dot):e<.35?Ks(t.dot)+" \xF7 \u221A4 = "+Ks(t.raw):t.mask?t.mask+" \xB7 \u2212\u221E \u2192 0%":e<.56?"exp("+Ks(t.shift)+") = "+Ks(t.exp):e<.69?"Sum of exp = "+Ks(n.sum):e<.87?Ks(t.exp)+" \xF7 "+Ks(n.sum)+" = "+(100*t.weight).toFixed(2)+"%":"Weight \xD7 V\u2081 = "+Ks(t.contribution[0])}function x2(n){let t=Df("scorePlay"),e=Df("scoreStep"),i=Df("scoreRead"),s=9e3,r,o,a,l=null,c=null,h,f=-1,u=()=>c!==null,d=()=>l===null;function m(){let v=u()?d()?"Resume score calculation":"Pause score calculation":"Play score calculation";t.title=v+" \xB7 P",t.setAttribute("aria-label",v),t.classList.toggle("running",!d()),e.hidden=!u()}function g(){u()&&(l=c=null,i.textContent=a,i.title="exp(score \u2212 maximum) \xF7 sum = probability",e.value=0,n(null),m())}function x(v,b,S){(h!==v||r?.layer!==b.layer||r.q!==b.q||r.h!==b.h||o.k!==S.k)&&g(),r=b,o=S,h=v,a=g2(r,o,.76),i.textContent=a,i.classList.toggle("blocked",!!o.mask),i.title="exp(score \u2212 maximum) \xF7 sum = probability",f=-1,u()&&p()}function p(){let v=c/s;n(v);let b=Uh(v);f!==b&&(f=b,i.title=b,i.textContent=g2(r,o,v),e.setAttribute("aria-valuetext",b+" \xB7 "+i.textContent)),e.value=Math.round(c)}function _(){d()||(l=null,m())}function y(){if(r){if(!d())return _();(!u()||c>=s)&&(c=0,f=-1),l=performance.now()-c,p(),m()}}return t.onclick=()=>{y(),t.blur()},e.oninput=()=>{l=null,c=e.valueAsNumber,p(),m()},document.addEventListener("visibilitychange",()=>{document.hidden&&_()}),m(),{set:x,freeze:_,clear:g,toggle:y,active:u,paused:d,tick(v,b){if(u()){if(!b||!d()&&(c=Math.max(0,v-l),c>=s))return g();p()}}}}var yo=n=>document.getElementById(n);function y2(n,t,e,i){let s=x2(i),r=null,o=0,a=0,l=-1,c=-1,h=yo("scorebar"),f=yo("scoreQuery"),u=yo("scoreKey"),d=yo("scoreHead"),m=document.createElement("button");m.id="scoreEnter",m.title="Explore softmax scores",m.setAttribute("aria-label",m.title),m.innerHTML="<span>Scores</span><b aria-hidden='true'>\u03A3</b>",m.onclick=()=>t(!0),yo("headbar").append(m),yo("scoreReturn").onclick=()=>t(!1),yo("inspectScore").onclick=()=>e(o,a,l,c);function g(p,_,y=-1){if(!r)return;let v=Sa(r,o,Math.max(0,p),_);a=v.h,l=v.q,c=v.terms[y]?y:v.best,d.selectedIndex=a,f.selectedIndex=l,u.selectedIndex=c,f.title="Q"+(l+1)+" \xB7 "+r.tokens[l],u.title="K"+(c+1)+" \xB7 "+r.tokens[c],s.set(r,v,v.terms[c]),n(o,a,l,c)}d.onchange=()=>g(d.selectedIndex,l,c),f.onchange=()=>g(a,f.selectedIndex,c),u.onchange=()=>g(a,l,u.selectedIndex);function x(p,_,y){if(h.hidden=!p,!p){s.clear(),r=null;return}if(p!==r)for(let[v,b]of[[f,"Q"],[u,"K"]])v.replaceChildren(),p.tokens.forEach((S,T)=>v.add(new Option(b+(T+1)+" \xB7 "+S)));r=p,o=_,y?g(y.head,y.query,y.key):g(a,l,c)}return{load:x,review:s,choose:g,step(p,_){if(!r)return;let y=r.tokens.length;g(a,(l-_+y)%y,(c+p+y)%y)},state:()=>({head:a,query:l,key:c})}}var zh={Causal:{width:1/0},"Window 4":{width:4},"Window 2":{width:2},"Window 8":{width:8},"Sink + 2":{width:2,anchor:!0},"Sink + 4":{width:4,anchor:!0}},v2=Object.keys(zh);function Ki(n){return Object.hasOwn(zh,n)?zh[n]:zh.Causal}function _2(n,t,e){return e<=t&&(t-e<n.width||n.anchor===!0&&e===0)}function vo(n,t,e){return!!(n.anchor&&e===0&&t>=n.width)}function b2(n){let{width:t,anchor:e}=Ki(n);return Number.isFinite(t)?"future positions and keys outside the last "+{2:"two",4:"four",8:"eight"}[t]+" positions"+(e?", keeping K1 as a sink":""):"future positions"}function Bh(n){let t=n&128?-1:1,e=n>>3&15,i=n&7;if(e===15&&i===7)return NaN;let s=e===0?i*2**-9:(1+i/8)*2**(e-7);return t*s}var Oh=Array.from({length:127},(n,t)=>Bh(t));function W8(n){if(Number.isNaN(n))return 127;let t=n<0||Object.is(n,-0)?128:0,e=Math.abs(n),i=0,s=126;if(e>=Oh[s])return t|s;for(;s-i>1;){let o=i+s>>1;e<Oh[o]?s=o:i=o}let r=(Oh[s]+Oh[i])*.5;return t|(e>r||e===r&&i%2?s:i)}function M2(n,t,e,i){let s=e.precision,r={FP32:32,FP8:8,INT8:8,INT4:4}[s],o=r===32?0:4,a=r*t/8+o,l=e.layout==="Paged"?4:n,c=Array.from({length:Math.ceil(n/l)},(h,f)=>{let u=i?.pages[f];if(u&&l===i.pageSize&&(f+1)*l<=i.count)return u;let d=new Uint8Array(l*a);return u&&d.set(u.subarray(0,d.length)),d});return{count:n,width:t,stride:a,bits:r,precision:s,header:o,pageSize:l,pages:c,bytes:c.length*l*a}}function kf(n,t){let e=n.pages[Math.floor(t/n.pageSize)];return new DataView(e.buffer,t%n.pageSize*n.stride,n.stride)}function S2(n,t,e){let i=kf(n,t),{bits:s}=n;if(s===32){e.forEach((l,c)=>i.setFloat32(c*4,l,!0));return}let r=n.precision==="FP8",o=r?448:2**(s-1)-1,a=Math.fround(Math.max(...e.map(Math.abs))/o)||1;i.setFloat32(0,a,!0),e.forEach((l,c)=>{if(r){i.setUint8(4+c,W8(l/a));return}let h=Math.max(-o,Math.min(o,Math.round(l/a)));if(s===8)i.setInt8(4+c,h);else{let f=4+Math.floor(c/2);i.setUint8(f,c%2?i.getUint8(f)&15|(h&15)<<4:h&15)}})}function U0(n,t){let e=kf(n,t),{bits:i,width:s}=n,r=i===32?1:e.getFloat32(0,!0);if(n.precision==="FP8"){let a=Array.from({length:s},(l,c)=>e.getUint8(4+c));return{scale:r,codes:a,values:a.map(l=>Bh(l)*r)}}let o=Array.from({length:s},(a,l)=>{if(i===32)return e.getFloat32(l*4,!0);if(i===8)return e.getInt8(4+l);let c=e.getUint8(4+Math.floor(l/2))>>4*(l%2)&15;return c>=8?c-16:c});return{scale:r,codes:o,values:o.map(a=>a*r)}}function Vh(n,t,e=-1){let{store:i,cache:s}=n,{header:r,bits:o}=i,a=U0(i,t),l=s[t].payload,c=l.map((b,S)=>a.values[S]-b),h=Math.max(...c.map(Math.abs)),f=Math.sqrt(c.reduce((b,S)=>b+S*S,0)/l.length),u=e>=0&&e<l.length?e:c.findIndex(b=>Math.abs(b)===h),d=r+Math.floor(u*o/8),m=kf(i,t),g=o===32?m.getUint32(d,!0):m.getUint8(d),p=(o===4?g>>4*(u%2)&15:g).toString(2).padStart(o,"0"),y=(s[t].latent?"Latent":u<l.length/2?"K":"V")+" "+(1+u%(s[t].latent?l.length:l.length/2)),v=t%i.pageSize*i.stride+d;return{packet:a,reference:l,errors:c,rmse:f,maximum:h,d:u,binary:p,raw:g,pageByte:v,name:y}}var w2=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space"],z0=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space","intelligence"],O0={parameters:8304,steps:360,batch:24,smoothing:.06,train:{sentences:76,targets:502,initial:{nll:3.4335336471873563,correct:14},trained:{nll:.4134227856651758,correct:412}},heldout:{sentences:8,targets:53,initial:{nll:3.4137823109956105,correct:0},trained:{nll:1.1742842985463529,correct:31}}},Ff={embed:[[1.4816387,1.0516322,-.088953,-.1055399,.8751349,-1.0434721,.6389305,-.2696727,1.6018732,-.3338444,1.172513,.3070819,.5121118,-.2544241,-.9141603,-1.2850385],[1.2574951,.4144777,-1.6755176,-1.3632311,-1.1019977,-.1299057,-1.5517114,-.057777,-.4608615,.6662968,.2041702,1.7655039,-.4104195,.5721078,1.7139566,.9034566],[-.2740367,-1.0469138,.6296391,1.0761231,1.4257665,.5851483,.7602259,1.031106,-1.1008029,1.3578238,1.0252071,.4746633,1.5285731,-1.511814,-1.1659319,-.6344916],[1.3665089,1.0930386,1.2218383,-1.2098194,-.5507822,-.7538205,-.2655476,.4001207,1.1598476,-1.3212904,-1.2848571,-.1562932,.8365398,1.2181413,.0387857,-.7220967],[.9321784,-.1220118,-1.624363,-.9357034,.4766717,.7197446,-.7373363,1.6246165,1.4105727,1.5733164,1.3677575,-.2099875,1.2442349,.0698614,.2895611,-1.0791838],[1.3697634,-1.5599383,.9051297,-1.1843497,-1.6341589,-1.2925183,.0054818,1.2131264,-1.5452824,1.514996,.9152549,.6781398,-.5073745,1.4403748,1.740967,1.0399139],[-1.0863051,.1859136,1.4421733,-1.4005218,.2180083,-.7147058,1.2104857,-1.051115,.9269998,-.1512618,-.35074,.7647527,.4126283,-1.3802045,-1.5011886,.5284612],[.9788448,.371297,1.3845298,-.3848499,.9288109,-1.1654912,.7438305,-1.2642905,-1.4400582,.5753879,-.2379372,1.1733892,1.2363594,-.4794426,1.6236408,-1.0089744],[-.7615453,-1.0704078,.2661759,-1.3056906,.1842394,-1.119637,.4196887,.6056001,-1.454944,.0549651,.4257743,1.6586925,-1.0914699,.0977107,-.9948928,.575984],[.7322228,-.7434107,.4215909,-.529413,-.4375668,1.2761967,.8947033,-1.2605204,-.8897985,-1.0924063,1.5807631,.6264744,.1166653,.5364954,-.5630983,-.0774003],[1.3101116,.6504685,.2682183,-1.1117977,-.1793078,.735519,.9077438,-1.0125209,-.7094179,-1.3240229,1.5690925,-1.4169001,.465242,.5681492,-1.0424024,-.3211529],[.9073127,-.7724109,-1.5584749,.664272,.1603172,-1.5813709,1.1536933,.2448727,-.6862199,.8286369,.382579,-1.0553897,1.0139745,.7986514,.8241251,-.029357],[-.478174,-.1655951,.3837212,-1.7003839,1.5926204,-.5683333,1.3535053,-.9512512,-.5392389,1.3421555,-1.5259448,-.3576371,-1.4921702,1.8329004,.8829633,-.9316499],[.0950436,-1.4173418,.999107,-.4262335,.6966917,1.5154774,-.5498408,-.9497058,-1.4885199,1.4299985,-.9679557,.2166563,-.6231105,-.5949037,-.2765631,.106712],[1.5917514,-1.6137175,.600861,-.4297147,.8191659,1.0369067,.7112789,-.5650201,-.2619027,.4871388,-.4745641,-.6997035,.255962,-.0680012,-1.2757034,.2308275],[.2260912,.325811,1.1450808,-1.4778534,1.5289478,.6990147,-1.2856324,-.6831766,-.5238062,-1.3362059,-1.4708751,-.2184634,-1.4531837,-.9227451,-1.4010521,-1.4090124],[.2875926,-.4317671,.6025816,-1.3954754,-1.3636091,1.3289374,1.6335514,.3444242,-1.0107897,1.3525846,-.5891554,1.0994612,.4220666,-1.4151845,.6791939,.8390175],[.5926502,-1.373551,-.7608367,1.5455652,-.192115,1.152617,-.4240801,-1.5203285,1.2559734,-.5717011,.1539162,.1930363,.7122208,.7741081,-1.4721123,-.7279076],[.4127128,-1.6204567,-1.4631646,.7422924,1.3094713,.7680278,.3542781,-1.5629212,-1.430056,.4176622,1.6688104,-.6273064,-1.5973567,1.4658144,1.3671354,.6751945],[-1.1003456,1.5812294,.4311046,1.0025043,-1.1728423,-1.2563693,.3989523,-1.2257531,.7384461,1.052082,.4764629,-.3385083,-.7709598,1.655373,-.5898081,-.006118]],unembed:[[.8350968,-.0847847,.6331995,-.3610059,-.3231993,-.184428,.2234513,-.2033748,-.2555785,-.2749073,-.3844467,.4096866,.3848878,.2406602,-.2683526,.5597575],[.682494,.6942809,-.5125576,-.2205316,.217952,-.3134006,-.167555,-.2106494,.2481926,.0159518,-.1280711,-.3305067,.0411899,-.4175118,.4221673,-.600311],[.5103277,.1366533,-.5428401,.1454886,.3189175,.369039,.4151073,.6250988,-.3175678,.2526223,-.6922238,-.3941785,.3899048,.4922637,.1188233,-.2990945],[-.1005249,.4439308,.0455462,-.0993788,.7125607,.2166247,-.0074082,-.1653154,-.3698766,.1275653,.4458093,-.0960442,.3547916,-.2776827,.596191,.4256987],[-.3641767,.7553516,.6885951,.4907921,.4462284,.4511011,.4659937,-.1245938,.1966098,.0128166,-.5180827,-.4628225,-.3457336,.3378679,-.1426523,-.0535264],[.4465524,.1276193,.4013253,-.3704044,.0054907,.1370293,.1799953,.2636197,.6523801,-.7105284,.6548272,.0569034,-.6435372,-.683357,-.17949,-.6100671],[.5008995,-.5757768,-.5421467,-.0498347,-.3891805,.087463,-.6275354,-.0098468,.2997028,-.2580363,.2613348,.0824198,.3921906,.386812,.2249466,-.1615983],[-.0104451,-.0340685,-.3398156,.5537422,-.6393664,-.012077,.6337961,-.1683618,.0979235,.2014717,-.470372,.725414,-.1655836,-.3351408,-.1334547,.0522519],[.2580199,.1184473,.4518516,.0573402,.2997808,-.4031125,.4497129,-.1156424,-.7466507,.4012905,.6060377,.51385,.189818,.2320521,-.5805376,.2705933],[-.4929385,.345301,-.3409927,-.3985554,.3326731,-.56057,-.2768299,-.0684255,.1345617,.5974541,-.2411376,-.0050864,.1172551,-.5523597,-.6679586,-.1931097],[-.3370857,.1417474,.3601646,-.5907148,-.126563,.5739321,-.1310725,.5277491,.303466,.2977389,.0226173,.6151113,.2015571,.5325346,.1522156,-.5092135],[.2397402,.081113,-.1163959,-.1708984,-.6361269,.3497116,.2709063,-.6169979,.0926773,.2183211,.3825437,-.6270346,-.4078713,-.6306463,-.0101821,.5564394],[-.634557,.470335,-.2469728,.5148011,-.3968858,.1858024,-.3139571,-.1327776,-.265602,-.333956,-.3556977,.2875316,.2252174,-.0297998,-.0917207,-.182051],[.4677147,.4893213,.0092436,.1019331,.0283566,.530783,-.3856156,-.7500077,.3694591,.3871175,-.5985194,-.067409,-.105945,.1109704,-.0171767,.1353727],[-.2604411,.3005458,.2371743,.6020106,-.6452711,-.5766949,-.1053134,-.3425286,.2786857,-.3803073,.0228081,.4280169,-.2422654,-.3882512,.4098942,.4206526],[-.0830259,-.3016787,.2882566,-.2979622,.163809,-.404983,.4797237,-.2530744,-.4655103,-.3761971,-.4915653,.0984351,-.5141784,.6223966,.1758858,-.5413508],[-.6386414,-.4785582,-.5470857,.3495983,.448192,-.4348483,.2646394,-.2172925,.612735,.0140009,.4242769,-.5952765,-.1955498,.3545058,-.1640992,.190142],[.1777389,-.3771177,.2904846,.7824867,-.3728851,-.22798,.5436245,.4870267,-.2835495,.3090652,.2765775,-.4034926,.3861798,-.1748706,-.0883106,-.6155712],[-.4153667,-.4900448,.3435644,-.5118881,.0107971,.2798936,.2888024,-.0594295,-.3493699,-.7015925,.018614,-.3240776,.2665643,-.104544,-.915514,.0020193]],"0/Q":[[.2924556,-.0882871,.2859115,.4797325,.0990261,-.1398823,.3286018,.1074009,-.5744484,.160228,.2420924,-.3865549,.2253023,-.3057154,.1041184,.4181924],[-.1676682,-.3437998,-.0750495,.5820274,-.3345333,.4214519,-.2087758,-.0530754,-.067659,-.1662206,.2846477,-.1116804,.3190777,-.3181411,-.3018957,-.110273],[-.1834033,-.3911299,-.2045771,-.2333348,.4455071,.0470202,.2837511,.0516832,-.3484426,.240427,.3801878,.2240229,.047792,-.3420283,.0710427,.1588376],[-.0022719,-.0875723,-.172757,.2778912,.1039316,.4419091,.2312665,-.0542423,-.3271545,-.0073735,-.1957706,.3128576,-.4105258,.0711588,.002709,.1983819],[-.3847207,-.2279622,-.1471014,-.2726242,.3782435,.2621875,.3029917,-.2364557,-.0939678,-.1783042,.0957118,-.4544546,-.0098503,-.1682244,-.2077794,-.0553879],[-.2871235,-.3244183,-.3317665,-.1646424,.0320248,.3107369,-.3414706,-.3215996,-.2273065,.1491905,.1891909,-.1622837,-.2028933,-.0931132,-.3329976,.1709719],[-.4298692,-.3467346,.0621557,-.3441395,-.5063599,.4467686,-.0984862,.2286055,-.137482,.361287,.4032836,.0552653,-.0818319,.574319,-.0928575,.2564007],[.3117316,-.0741164,-.0035378,-.143948,-.1585743,.0692755,-.2260858,-.2000218,.2008944,-.3298348,-.0430026,-.0021175,-.1855094,-.1083478,.2312889,-.0213711],[-.1140448,-.454862,.2938289,-.2085123,-.4385271,-.1932857,-.2410347,.221341,.1903588,.1810416,.4748807,-.3906806,-.0711766,.3352563,-.1713947,.3516439],[-.0207407,-.2250458,-.0768465,.2153984,-.1403276,-.0373066,-.2297766,.2103027,.2268657,.3005939,.4952524,-.1154244,-.1406729,.1312815,.2358257,-.1198167],[.2086612,-.1897106,-.0841156,.1858634,-.3204669,-.0642821,-.0486673,-.311924,-.2582181,-.3325194,.356751,.0033761,-.2003247,.0761318,-.0445783,-.3412811],[.1715783,.3308288,-.3808034,.2386778,.1865427,-.1990383,.3777868,.3558949,-.2374071,.194788,.1588669,-.0622012,-.1473649,.2831499,.3295494,-.0103878],[.367013,.2590043,-.1060801,-.2025534,-.2573654,-.1245247,-.0366843,-.5098797,-.3295622,-.1839528,.3973656,-.2272883,-.5220507,.0137054,-.1198249,-.0734648],[.1027206,-.3413366,-.3855555,-.3552734,.5019028,-.2397,-.2067182,4302e-7,.036352,-.1355222,.3568365,-.1983082,.4596526,.1061447,.125019,.0913459],[.0539103,-.205341,-.2137503,.0637052,-.2205356,-.3936453,-.0850795,.0170642,-.1195396,-.2174671,.4551589,-.0522967,-.3024821,-.3079077,-.3780734,-.288056],[.261777,-.4081918,-.195037,-.2892633,-.1968427,-.4352774,.1257154,.0445151,.1926043,-.1847732,.4429813,-.2111227,.0130484,.1432305,-.3303973,.0214926]],"0/K":[[.0623909,.1436659,-.4334257,.501762,.0460515,-.2806773,.2641828,.3075803,-.1970754,.0140733,-.3233965,-.211549,-.1896844,.1639811,.1293558,.1005368],[.0798367,-.1110959,.4406185,.0184196,-.2258487,-.3623016,-.1281524,.1961895,-.2364159,-.4429702,-.0278901,-.0939559,-.1754374,.5594955,.1283748,.3777783],[.114959,-.0689208,-.0016356,.3895628,.1632968,.2561799,-.435841,-.1216863,-.3139123,.1796719,-.1760155,.0837029,-.090804,-.0295841,.2983139,-.022335],[-.0266534,.1556484,-.1568876,.4636309,.2361061,-.3823265,-.2515916,.4293242,-.4282903,-.1707378,-.1451651,.0799563,.0024694,.1161382,-.351772,-.2876669],[.2510331,.0662977,.1154699,-.3686435,.3447753,-.0703743,-.2826684,-.1925762,.0416857,-.2867572,-.0979959,-.0835991,-.2409634,-.393923,.0812626,-.4304582],[-.0883463,-.1436703,.0815724,.2115875,-.2664638,-.5688619,2921e-7,-.0583007,-.1130356,.0138303,-.1196415,.0587775,-.3540489,-.3646842,-.0985222,.3225497],[-.1290125,-.0112346,-.2510326,.2618565,.2645945,-.1417679,.1697997,-.1323401,-.0671642,.2658839,-.4938808,-.0181617,-.2712606,-.2248039,.0735967,.062096],[.0462622,.2175003,-.1462072,.1106366,.0627736,.4005702,.1577618,.0493083,.1530656,.2091104,.2361045,.0556488,.0538868,-.1779521,-.2155905,.3263779],[-.2320753,-.0673551,-.1130018,-.1905345,.2237619,.1357327,.0689584,.4367164,.3004372,.2663209,.1105579,-.1492294,-.1320827,-.0159828,-.022148,.0841357],[.0104902,-.1012242,.4350909,-.2194299,.1584671,.3326471,-.2108357,-.0473105,.019509,.1091373,-.0248447,.0236684,.4342446,-.3359136,-.2605895,.3930604],[-.2633627,.1896755,.2619028,-.0241343,.4003438,.3993538,.1332896,.2367866,.006189,.3037024,-.3421067,-.1598035,-.2458224,.1348108,-.039264,.139231],[.098815,-.3454538,.4851793,.3641286,-.3107716,.0386931,-.1899446,-.426068,-.2551778,-.2302378,.113334,-.1938877,.0211838,.4063911,-.0900558,.2761182],[-.1579727,-.4162887,.4566603,-.2767485,.4571658,-.3939295,.2281627,.0339097,-.3377678,.0409217,.0366802,-.0456849,-.4675054,.3253118,.0052171,-.1637051],[-.0109211,-.1691369,-.0457257,.0183199,-.1366945,.1193807,-.1218842,-.439104,-.0362282,.5246211,-.1077446,-.0179766,-.0435752,-.0320074,-.2171416,.4792516],[.2607884,.1371476,-.1259638,-.1941494,-.4451676,-.0878633,.0950724,-.1987506,.1829549,-.3610105,-.2815748,-.1862088,-.4015189,-.1054923,-.2518906,.3494708],[.0512858,-.0723609,-.2402404,.0425725,.0277836,-.3250679,.4274834,.1687598,.3535085,.1608897,-.3311424,-.1991477,.1680859,.1061259,.0251464,.3644959]],"0/V":[[.2773757,.1540836,-.0122001,-.3070711,.3391027,.1721257,.2217989,-.2314887,-.1197075,-.4077513,-.3430616,-.2252474,-.1395506,.2076714,.2639532,.490551],[-.3457317,.0181347,-.3467425,-.3313219,-.3025486,.3783001,.258732,-.2050224,.182483,.1032111,.1118814,-.0450774,.0290834,.0657069,-.1324205,.2158683],[-.2219694,.0485142,.0362781,-.2061042,-.3204305,-.2123543,-.1645163,-.2852857,.0676444,.1375307,-.1626616,.3147651,-.1415811,-.0144238,.0969158,.1593993],[.3383783,.3398006,.2160711,.2958355,-.4600242,.3988448,.1032307,.2968842,.0915755,.1841459,-.3047823,.158687,-.542483,.2725492,.2885705,-.2437426],[-.2650955,.0618526,.404955,-.3431583,-.3208431,-.3033533,.3166692,.291728,.2195686,.1984196,-.2821013,-.1401775,-.2603928,-.3173189,.1865139,-.0728924],[-.2355306,-.0016756,-.0224582,.0045105,.2352735,.1635971,.132293,.5138649,.1781224,-.4105465,.2458584,.0493368,-.3012775,.343173,-.1626352,.2455765],[.4509727,.1291349,-.2258341,.3765147,-.1341549,.1583599,-.2443507,.0521372,.2094054,.3059925,-.1329517,.2238157,-.3119954,-.3061351,-.0912562,.240272],[.1729607,-.2890503,-.3772508,-.0266209,.0938017,.1370362,-.1932107,-.1473053,-.3227503,-.2262765,-.1508974,.0282065,-.3653332,-.1756426,.30253,-.2913256],[-.0436457,-.0386106,.043622,-.1214566,-.3089314,-.2021713,-.1901091,-.143022,-.2958754,-.1150401,-.1994368,-.0960063,-.2294241,-.0474705,.2200284,-.3765954],[-.1829524,-.0631921,-.2484958,.2468212,-.0552067,-.1880609,.2275024,.2493851,.1866462,-.03793,.2373684,.0793587,.3487194,-.3739623,-.2712936,.2931003],[.1218368,.2944873,.4027159,.2006263,.087213,-.2453049,-.4039535,.2316555,.3604677,.2715795,-.2563689,-.0330617,-.2682464,.1319557,-.3871842,.1522951],[.1189696,-.1346244,.0677797,.3696809,-.1511434,-.1362405,.3519994,.3242439,.1972123,.2071887,.0319973,-.0105729,-.2659803,.414974,-.4191754,-.3828297],[.2023675,-.3548555,.4664669,-.138379,-.2855477,.1684721,.0042974,.2287114,.0036356,.2751032,-.1474894,-.1192668,.3426219,-.2995044,.1869771,.1684287],[-.1821505,-.045529,.2255682,-.1859695,-.3427661,-.3008228,.1834199,-.003735,.3349608,.1006088,.3216321,.2094366,.1689873,-.2932276,-.4546815,.3775222],[-.0959716,.3928678,.0044238,.0109494,.0406023,.1596478,.326513,-.2563633,-.3614797,-.3438209,-.1284796,.0581777,-.3849365,-.171141,.3473172,-.3611037],[.2121048,.3347978,.4211123,-.214659,.2942345,-.3889559,.0817243,.1581493,-.1200185,-.2160591,.29781,-.0831061,-.1811775,.0050979,-.1989439,.3581168]],"0/O":[[-.3869755,.1468399,.099025,.358043,.0733519,.3334874,.0786227,.0151127,.2957125,-.1052181,-.0821827,-.1359162,-.2834199,-.1760852,-2064e-7,.348633],[.2529203,.2652115,.2760062,-.269221,-.3624239,-.2874467,-.0823431,.005804,-.3598299,-.3095435,-.1613033,.1243442,-.4103655,.248176,.0590334,.3908159],[.2025942,-.3505713,-.0030547,.1634631,.1669041,-.1193551,-.0269588,.1977815,.0420659,-.3999287,.0689435,.1501454,-.1063735,-.3049943,-.1172532,-.3217343],[-.2079577,-.2527573,-.3989609,-.3955651,-.2625398,-.1253029,-.2476512,-.2950652,.2053563,-.0126806,.4876228,-.1152384,.0307151,-.206923,.1940878,-.2827015],[.3794963,.0532153,-.1853354,.3122333,.3422123,.0636281,.3964872,.1744273,-.096237,.0113225,.0187357,-.4085033,1337e-7,.2472135,.2810119,.3289791],[-.2738121,-.0443245,-.0556869,.004076,.2115516,.1076668,-.0261889,-.0410436,-.0786721,-.1225446,-.2400374,.1346571,.1652292,-.0802284,.0985052,.096787],[.2636385,-.2070082,-.1051413,.0726479,-.0882832,-.2499159,-.0946545,-.029944,.1735934,-.2423023,-.1271357,.216315,.351883,-.1501734,-.3880215,-.113153],[-.1025496,-.1252895,.0039223,.3732399,-.471618,.1521857,.0982496,.2793997,.0168387,-.3102483,-.261329,.0298162,-.0306573,-.2248017,.1909457,.0535813],[-.1855835,.1214039,.040665,-.2282336,-.3330794,.4901942,.3915276,-.0702069,-.3145326,-.1892549,.2633743,.3375414,-.179626,.2035668,.2198411,-.127107],[.2350461,-.331865,.3520837,-.2704463,.1657932,.0809131,.2741969,-.2487075,.1820181,-.2499241,-.190316,.0280338,.0878913,.4369742,.0805663,-.3429083],[-.4768669,.3500507,-.0189996,.0180789,.2960085,.3453464,.2115355,.2069927,.2718536,.2521016,-.0613542,-.3695595,-.3146452,-.0063902,.2613934,-.0636465],[-.0123393,.0119696,.1825708,.1062919,-.1017598,-.3353125,.3805333,-.3437718,.333657,.2990542,-.3091048,.1363957,.0309186,.348197,.2209844,.3872392],[-.1330656,-.4022067,.0241158,.2029037,.225312,-.36505,.0425106,-.3213685,-.0229212,.1915435,-.2173873,-.2982602,-.2441512,-.1017336,.1430731,-.3111991],[.3461295,-.3850314,.1219366,-.0083334,-.1986821,.0500609,.2365486,-.2120101,.2504845,.0435104,-.0437923,-.1904307,-.2767193,.3103549,.0089747,-.2091184],[.30931,.126928,-.2004977,-.209772,-.36331,.1444749,-.2714362,.0627879,.2929805,-.1182237,.2020191,.0686045,-.4917308,.2308559,.2452405,-.0697562],[.2997395,-.1074279,.0510484,-.3801156,.3474939,-.4235259,-.3272818,-.0798214,-.0216516,.4142075,.0310418,.316762,-.12997,.4511997,-.1400975,.0391042]],"0/gate0":[[-.0523433,-.2350021,-.2064933,-.0284857,-.2428851,-.3844186,.0674227,.0027782,.2955552,.2426371,-.1165684,.1226617,-.3292609,-.146975,.3392899,.2662607],[-.3708432,.1516161,-.2894319,.4074011,.2947047,-.0817173,-.1072782,-.0589967,-.0342897,-.1300531,.2068515,.1268665,-.3742829,.2684194,-.2428982,.3913006],[-.0818774,-.3060703,.4406194,.3469791,-.0752423,.1130607,-.4283417,.2435179,-.3407792,-.1756507,.0548137,-.2722372,-.3601798,.2079021,.1551397,.0498238],[-.303594,-.3982211,-.2118455,-.1598316,-.0176879,.0665168,-.0123687,.3962429,-.2354733,-.0628074,.0045829,.1799921,-.2685437,.2445118,.2485582,.2885835],[.2597565,-.3163727,.0182881,-.0424292,-.2842421,.244847,-.0920141,-.3618947,-.2846721,.476996,-.169594,-.1052694,-.4662253,-.1027789,-.088228,-.0269163],[-.2591975,-.0584044,.1636771,-.0230117,-.3092763,.4173901,-.1937386,.0351706,.3083234,-.3221684,.3834868,.1089633,-.1900962,-.0420304,-.3498427,.3606935],[.2606812,.2777946,-.4154539,-.2866479,-.0506411,-.2343811,-.0957836,-.3073943,.0785059,.3572203,-.04886,-.0031589,.3527474,-.0743794,-.0082897,-.4213986],[-.1488902,-.4824534,.3430633,-.2966465,-.2235111,-.390939,-.0327732,.3497477,.2017563,-.2765207,.1123011,-.3746359,-.1032503,.230339,.1476049,-.2819735],[.3418659,.3344087,.2672457,-.153545,.1330062,-.2502688,-.3687302,.0683709,.2054496,.0779691,-.2090472,.3028631,.0080744,.2025286,-.1561406,-.1450207],[-.0655296,-.4470968,-.1071958,-.3412495,-.1497519,-.5341044,.2037051,.1249038,-.0605708,-.3183661,.2314729,-.3191686,-.0663815,-.1141786,-.481999,.1714818],[.4479431,.5178575,.2106008,-.3131679,.3578986,-.0190777,-.3537788,-.2901839,.4992229,-.1928277,.2660632,.4718654,-.4060114,-.3733949,.2298926,.3609046],[.3941899,-.1506202,.4180063,.0263739,.2784824,-.3023744,-.3236616,.0866147,-.4376337,-.1320113,.032265,.4074471,-.160208,-.1438804,-.0040106,.2427789],[.0737896,-.3171896,.1263274,-.1958406,-.0295011,-.4062316,.1745224,-.3621603,-.275592,-.2049677,-.5317159,.2337633,.2501153,.0899736,-.0428408,.1035246],[-.3629831,-.3336521,-.3067164,-.0792351,-.055265,-.0157848,-.1213229,.416321,.2511573,.2647093,.0725671,.2904911,.0042373,-.2853402,-.2030546,-.450233],[.1735615,-.0253299,-.2992404,-.2893038,-9879e-7,-.2021473,-.0120843,-.1237663,-.2650655,.2822094,.2875387,.168103,.1692568,-.2523335,.1516784,.1493285],[.243254,.323657,-.0755754,-.0537259,.0976245,-.3117285,-.3056439,-.0329677,.4301677,-.0461309,-.3661034,-.0295408,-.1337114,.0597863,.1430465,.1707177],[.2416983,.108949,-.1858859,-.0099849,.2831884,.2216837,.0310746,-.4546333,.111096,.1195103,-.1728497,-.4385693,-.2504332,-.0849224,-.093954,.4465747],[.1554287,-.0561384,.268633,-.2095818,.230186,.3552291,.0420026,-.2679808,.0660869,.204215,.263001,.036948,.2538574,-.3699657,-.4262455,-.2984927],[.2567335,.3729796,-.2135323,-.032394,-.3912158,-.2393615,-.2248398,.0399529,.2915051,-.3548208,-.048212,-.1654966,.2106876,.080282,-.2204942,.2095306],[-.1148907,-.3546161,.321717,-.0818895,-.1918572,-.256194,.2089483,-.1574021,.4076686,-.4137022,-.1122177,-.3504333,-.1132836,.1224712,-.0435805,.2614001],[-.0500282,-.0859848,.4323399,-.0127279,-.1236584,-.3810337,-.2319778,.387808,.2329773,-.077627,-.1591781,.0880809,.0540904,.2635775,.5779793,.188664],[-.2394854,.2127287,.09048,-.2984762,-.3783453,-.2091289,-.2506743,.3327295,.3598381,.2220968,.0322249,-.3584798,.0754907,.2831295,-.3324674,.243196],[.1737961,.1890279,.1450981,.3272375,-.1698404,-.1113182,.1892735,.4372511,.4180773,.4194673,.0810111,.0705978,.0375108,.0487708,-.2195373,.0137172],[-.3125814,-.1724015,.4027862,-.4364642,.2177693,-.3164803,-.1908061,-.2009888,-.029481,-.1559711,-.2922705,-.400234,-.3358673,.1842349,-.0864221,-.3086969],[.3529145,.1355706,.2813224,.2535682,-.3269173,-.3529399,.0537608,.3434378,.2500678,.0508227,.4543409,-.0729779,.2904792,.3787822,-.2721078,-.170164],[.224303,-.1443133,.406808,-.2758648,-.2094948,.3243801,-.0122631,.096545,.3264918,.1653011,.2175985,-.1662024,-.1854015,.1078813,.3764041,-.3338482],[.1037646,-.0909865,.0150342,.1123543,.1467904,.368846,-.3411699,.0766344,-.0594715,-.0239336,.0497429,.0827786,.2428107,-.0836149,-.1612527,.2132644],[.4061311,.2980117,.1884546,.1200728,-.2480327,.1035716,-.0415159,-.1756229,.1751905,.3186126,.4083539,-.183632,-.0216586,.3658862,.3555154,-.2003211],[-.3847486,-.4494583,.3816021,.3689579,-.2505206,-.1384148,.3987807,.4603063,.1285118,.2796715,.032724,-.1427253,.0277241,.1708716,-.2400394,-.3513158],[.1878418,.3736698,.0590392,-.2959705,.1260848,-.1019521,.0673161,-.1053288,.4034034,-.3282683,-.3942537,-.2704871,-.1380793,-.0159631,.2656284,-.3167456],[-.030045,-.0686634,-.2357017,.1296718,-.316892,.0442372,.0281014,-.0769582,.1221788,.2746296,-.1806107,.123677,-.0855973,.2774206,.2310299,-.054372],[-.364981,-.1894691,.3070463,-618e-6,.3940486,-.2449076,.1693939,-.2569748,-.1451952,.1829119,.1067443,-.3205869,-.1843501,-.0734091,.3640059,-.4941657]],"0/up0":[[.1479152,.0706501,.314574,.180437,.0016262,.431059,.1229602,-.3649017,-.2366672,-.1594027,-.2621334,-.0846811,-.209628,-.1744965,-.1591472,-.4044942],[.0453183,-.0272922,.2405036,.3162063,-.2321067,-.0837254,.1860326,-.1232847,.3070423,-.0185358,-.1177712,-.3666503,-.1496496,.3204582,-.1002291,-.4724751],[.0511999,.0168062,.438993,.1766916,-.263766,.0424401,-.0553475,.1666651,-.3411681,.2113641,.1667261,.3022228,.0970263,-.4073806,.2620802,-.3555847],[-.0714845,.2999258,-.0481124,.2790105,.0234077,-.0979689,.00916,-.282402,-.0492864,.2961972,.2071678,-.4259503,.3833076,.2136919,.0608857,-.211999],[.3783745,-.2253814,-.2786296,.327234,-.1485369,-.2039107,-.0501123,-.3875007,.31544,-.3990196,-.0334157,-.0707085,.265803,.4181063,.1471501,.3563225],[-.1566338,.4600044,-.2462885,.2213797,.334111,-.311884,.1465338,.2591369,-.0615907,-.3733358,.1565827,.2610659,-.0439877,.1094569,-.3444707,.4386658],[-.0123758,-.3382703,.05972,-.2334557,-.2751918,-.083811,-.4376329,-.0504427,.449024,-.3010789,-.1266056,.0127317,-.2166771,.0952532,-.0919924,.0318571],[.3232393,.3587127,.1991483,.1365788,-.2203925,.3128254,.0303988,.0316679,-.1338505,-.2619644,-.2513374,.3751376,-.3074089,.2072539,.5406294,.3003373],[-.0365269,.2129645,-.2593967,.1520909,.5390895,.4743557,.0812822,.166777,.1383258,.2116726,.1470504,-.317081,-.3819458,.115722,-.3563823,.3672258],[.4452989,.1995488,-.1288805,.3580368,.116071,.4142692,.1372385,.0918441,.3311575,.1938926,-.2625622,-.0095304,.1063811,.1774881,.1297787,-.4569911],[-.0522368,.0340415,.1171138,-.1673721,-.2358005,.1967671,-.3417004,-.4300862,-.0822444,.2009706,-.3799735,.0406409,-.1937028,-.3132949,.0987056,.0274273],[.1940671,-.4120804,-.3945579,-.1926499,.242326,-.088195,.0856485,.1412248,.3074114,-.1356556,.2484732,-.1758363,-.1433826,.0897813,-.2713993,.2216881],[.3803239,.4074095,.0154891,-.1347327,.0950006,-.3698811,-.1949059,-.4327654,-.228533,-.4601851,.4093742,-.1120827,.066817,.2172436,-.1596034,-.1611067],[.3009931,.2666723,.3005355,.0321144,.1378116,-.3044949,-.357097,.1541325,-.3291853,-.335693,-.1395415,-.5684416,-.1377901,-.2541557,.0039723,-.017978],[-.2742011,.1845387,.2376418,-.0475918,-.2287086,.1755015,-.2626616,-.0279239,-.2549822,-.2010249,.0889084,.1848735,.3048685,.0795347,-.0411627,-.2045967],[.1493811,.1081482,.2150772,.23994,.5296744,.2656989,-.1129499,-.4314711,.323974,.1725984,.2894421,-.0235047,.5057668,-.3852617,-.2585203,.1822045],[-.1665139,-.0408662,-.2195863,.3316373,.3015229,.2910719,.2515174,-.3569942,.0829136,-.0059788,-.2031627,.5229901,-.0481398,-.4826201,-.0530315,-.207791],[-.050016,.4708833,.0587255,-.3513863,.2595862,.3207164,.2531612,.2417004,.3645086,-.2904846,.2721233,.3872361,-.0429467,.2042427,.3053978,-.1352696],[.3011462,.2445567,.0575067,-.2390858,-.2461607,.240961,-.2613808,.0145047,-.2063883,-.2254026,-.2821058,-.036595,.1046646,-.1269647,.3765799,-.0300128],[-.197597,-.4558145,.2459701,.4291114,.1384354,.2242163,.0975623,.3264458,.2824967,-.2071351,.4312464,-.0239556,.4003879,-.2966589,.2422144,.4053257],[.2131355,.1216561,.1190898,-.1797216,.1284216,-.4833042,.0268078,-.0775503,-.1915369,.3898106,.0198437,.3816562,-.2181694,-.4196997,-.3225745,-.2752537],[-.1660252,-.0028379,.0571206,.1916722,.4015485,-.1641114,-.0136853,-.2382672,-.2138547,-.1705707,-.431644,.1553366,.2648893,.142705,-.0501052,-.1241974],[-.0671722,.0457062,.5194566,.1355009,.0258754,-.0915293,-.3775746,-.2192438,.2779336,.2101633,-.0982676,-.2090207,.219986,.4188558,.0260396,-.0734661],[-.4725496,-.3322529,.0677018,.1065549,-.1337258,.3201381,.3307169,.1668687,-.4213204,.4631973,-.3582006,-.3927426,-.0456948,.2710115,-.1492924,-.1434935],[.1568814,.0042075,-.0649425,-.0728652,-.1327816,.0700185,-.1147559,.1447774,-.0647465,-.1109004,.189812,-.3736163,.3144928,-.0132998,.2184446,.5323106],[-.0663945,-.0159453,-.0024279,-.0421486,-.2777606,.2973321,-.041088,.0921332,-.0743299,.4040547,.029109,.2938996,.0939288,.2856125,-.4424568,-.3971282],[.3240102,.1055046,-.2195131,.4221815,-.3825191,.0985866,.028374,-.008068,-.0526693,-.3230818,.2146096,.1309311,-.0625961,.3029071,-.0121536,-.0987093],[-.1564032,-.334286,.1687805,.0589546,-.375986,.025594,.3697309,.4378989,.3247118,-.277742,-.0380372,.3572971,.3622919,-.4215004,-.1606907,-.3214808],[.2729919,.405071,-.0359444,-.294916,.5447737,-.0398086,.0243765,.2113738,-.3216585,.1102572,-.0657394,.3025143,.3276794,-.3009361,-.6334779,.0568101],[-.1342547,-.3784678,-.268737,-.0058911,.0337632,.3787968,.2716245,.4147537,-.1384606,.1414719,-.5341732,-.3685335,-.1308686,-.2692252,-.0031426,-.319194],[.2127149,-.3356674,.3318387,-.1727013,.0139183,.0206767,.309627,-.0740003,.0828028,.3338132,-.1524595,.3771494,-.4329162,.1475405,-.2264637,-.4877347],[-.3584111,.2944488,.1009955,-.4275393,.2655542,.2490038,-.281847,-.352392,.0267426,-.1295266,.3383555,-.1256984,.1606715,.3380038,.020628,.3228739]],"0/down0":[[.4005736,.1793748,.1196753,-.0728555,-.0440365,.1498712,-.2948261,-.117099,-.0343604,.3162589,.1327971,.1925897,-.2986838,-.2627028,.1811593,-.0970003,-.1011277,-.1341665,-.203946,.1259384,.1028397,-.1470377,.1291152,.1492919,.166547,.0285739,-.0448445,.1415294,.1279646,-.0285225,.0741241,.1776166],[.2746465,-.0991689,-.1648081,.0971844,-.2485239,-.2642868,-.0316456,.3089702,-.2758318,.1124538,.1476816,.226843,.1527162,-.1129281,-.0050061,-.2577878,-.0762879,.0323787,-.0345041,-.2011071,.0818029,-.0788268,-.2556643,.2597742,.2631639,-.131978,-.0771009,.2832122,.2836851,-.0269357,-.1096033,.2966247],[-.3354016,.2149432,.001121,.1405146,.2947116,.0878677,-.1655355,.0974059,.1496508,.2738316,.1093105,-.0345259,-.0234095,-.2865977,-.1360844,-.1997297,-.2441396,.0513595,-.1036546,.0543605,-.2177082,-.1279729,-.1044956,-.1438191,.1520068,-.098526,-.1210449,-.1613937,.21401,-.0217487,-.0192211,.3066266],[.0535048,-.175036,.365224,.1875885,-.1991476,.2131426,-.044326,.1516944,-.1114612,-.3032439,.3250116,-.0594443,-.2361831,.1922374,-.0979091,.2399729,.208577,-.1474973,.1624703,-.2752082,-.2708072,-.2099065,-.0949089,-.0756702,.0299836,-.0681525,-.0903822,.1843416,-.0119259,-.2759594,.1064438,-.0233354],[-.0153267,-.0287584,-.4073409,-.1450605,.2631878,.1983354,.1234133,-.2323771,-.0966929,-.0571078,-.1683181,.1012793,-.2291831,.034823,.1511904,-.2719414,-.0861963,-.4277639,-.1132576,.2278681,.0983816,-.2140449,.1716596,.317423,-.0178708,-.0773979,.0535492,-.0373191,.0182756,-.2932702,.2749002,.0047335],[-.0988866,.1899571,.2109446,-.1445885,.087096,.1320339,-.0551456,-.1101986,.018218,.1281076,.2711452,-.2056214,.1701423,-.1160317,-.0740098,-.2947106,-.1216187,-.0165103,.3437493,-.2846672,-.0224392,-.3611716,.1076628,.385826,.1979827,.0678859,-.1901297,.1960646,-.0333053,.1129482,.2468368,-.1319939],[.0075584,.3021467,-.0329466,.2633864,-.2239983,-.0883416,.2568866,.1147361,-.1446853,.283233,.153578,.2483153,.2845587,.0153536,.0165844,.133762,.3322127,-.1649865,-.3481379,-.0379156,.2580238,-.1173193,-.0052734,.1622238,.0707182,.1408958,-.0727709,.1989128,.1995548,.0825931,-.1042068,-.0452591],[-.3834176,.0340516,.1175397,.1270363,.1736074,-.2051732,.1626554,-.0109711,-.2315126,.0980188,.2180709,-.0298902,-.1064593,.2456924,-.2394414,-.214677,.0493146,-.1922207,-.1754653,.3156525,.2034459,.1226526,-.1137678,-.3114017,-.0544406,.1622462,.2261758,-.3833468,.184618,-.1962515,.1299068,-.025186],[-.0659577,.0423287,.282109,-.1752855,-.3348852,-.2450369,.0201827,.068632,.0573233,-.1144082,-.057797,-.072933,-.1252426,.1094287,-.2215373,.3278907,.1117435,.0617459,-.2034123,.1902675,.2450202,.042509,-.2570956,.3185871,.1547274,.3334165,.0881513,-.0802667,-.099206,.073556,.0999473,.2782162],[.2069881,.2562329,-.0085062,-.2710663,.1203472,.126183,-.0456056,-.063117,-.1431788,-.3478233,-.2018617,.3459705,.2885404,.3046505,-.0919521,.0353514,-.2080131,-.1035397,.1115034,-.0515561,-.2566252,.1317147,.3055352,.2723402,-.1196959,-.1686271,.0831063,-.2924416,.0161535,.0859519,.2970346,.0299783],[.1272677,.3109942,.2018161,-.0172402,.2004252,-.1115957,.1067335,-.113331,.0598588,.0248195,.3461955,-.1811274,-.2555083,.0048837,-.0403013,-.2285876,-.0272173,.2403077,.0152174,-.2427588,-.1835202,-.0681572,.0672256,-.248524,.2897702,-.1364629,-.1453428,-.0210125,-.2595287,-.0479727,.0245347,-.0625827],[-.0221084,-.133018,-.029287,.0555045,-.1077679,.1239221,.0358918,-.2502932,.1435408,.0747278,.4342918,.02384,-.1713909,.2615253,.0959084,-.2173379,-.0560857,-.2298468,-.1295715,-.1819046,-.1654217,.2289827,-.2051887,.3745837,.1590119,.1807832,.0191435,-.1600519,.1735867,.262601,-.2287956,-.1490067],[.1530989,.1032943,-.2006667,.2125092,.1697516,.1141541,.1398064,-.0972557,.0667393,.0159524,.0315232,-.2090902,-.2520537,.136972,-.0170067,-.0177667,.0258581,-.123965,-.010129,.0055358,.4250723,-.0281667,-.0139283,.0361929,.1022223,-.1543721,.2734799,-.013061,-.0580915,.1985959,.1026933,.1016146],[-.0632126,-.0539735,.0916539,.2436961,.1665521,-.1284119,.2574491,.1922624,-.2811297,.1341391,-.0904152,-.1661751,.1619925,.2720617,.2659344,-.2854586,.36153,-.1614264,-.01213,-.2809645,.0968923,.0289067,.1337298,.0642551,-.3480679,.0521463,-.1405635,.147929,.3198388,.0612055,-.374602,.2117836],[-.174584,.0442711,-.1845874,-.1586573,-.423702,.2748835,.268481,-.0390529,-.2332698,.0941677,-.0327922,.2640809,-.2635703,.1104829,-.0814546,-.2633482,.0419181,-.3100879,.0162223,.1775913,-.0882643,-.1331143,.0998831,-.0053225,.2323547,.1031847,.1428122,-.1733964,.1147743,.2820208,-.1347295,.0024041],[.0707046,-.18952,-.0059615,-.1363797,-.1718903,-.1590804,-.1795933,.2706189,-.3729258,-.2980977,.211481,-.0438714,.1738778,-.1776464,-.0877705,-.148803,-.0864326,.0423877,.1441145,-.0405702,.0050921,.1984322,-.0384032,-.1364248,-.1677762,-.2441096,-.1240996,.1315208,-.0440954,.0696815,-.1674213,.1098364]],"1/Q":[[.2385868,-.346027,-.3155711,-.1419386,.3084947,.1373444,.3898615,-.4228196,.2309028,.2722726,.0071777,.1228823,.1584801,-.2779331,.2233752,.0118696],[.2783968,-.2042167,-.0333741,.0334201,.1320465,-.1937511,.4659956,-.0246255,-.108376,.0496639,-.2668577,-.4003896,.0850664,-.0554828,-.0199941,.1209365],[.3405921,.538503,-.3107788,.2983756,-.0222698,.2814712,.0804983,-.6218222,.246139,.2478667,.3120214,.3876522,.0179435,-.2401243,-.2297723,-.0185861],[.0946913,.2344026,.1505595,.1783788,.3022728,-.0019023,-.0330049,.3084993,-.1102694,.5138183,.117497,-.152859,-.117162,.4085312,.1175092,.0968508],[.2390557,-.2094823,.150278,-.2043535,.475289,.194241,-.1221623,.0545854,-.4694746,-.3398517,.2045097,-.1325342,-.0077518,-.0388839,-.0336349,-.2631013],[.3153351,-.3009371,-.2683076,.4784868,-.1672839,-.4725212,.3393494,-.2572271,-.1534196,.3420284,-.3269182,-.3791116,-.0889639,.0899417,-.175581,.0944265],[.1860545,-.1690027,.1547919,.0242474,.0049553,-.1621927,.1533241,-.2959632,-.387604,.362273,.5502044,.2502253,-.0737957,.4374852,-.4702321,.0866925],[-.1411189,.3339084,-.2550243,-.2702316,-.0024399,-.372108,-.5194219,-.2299213,-.4554735,.021318,.1072191,-.1068037,-.2941312,-.1887751,.1182501,.1422196],[-.3178734,.3475908,-.4380968,.0642345,.419338,-.232299,.0943718,-.5119658,.1120785,.2695865,.2345695,-.0808687,-.1260476,.3649834,.1863993,.0247568],[.1389346,-.2809523,.1875946,-.2542255,.3300332,.2886006,.1193316,.3682311,-.4125422,-.204344,-.1818498,.0671502,.571866,.1430495,.0031153,.4574732],[.2881388,-.4775903,-.0369376,-.1855748,-.171122,.3911513,.0168578,.2610875,-.2947665,-.2319752,.3956702,.2140726,-.1882062,-.0207445,.4965121,.2989745],[.0787857,-.3021044,-.1578901,.1405276,.4168131,.3396811,.0296186,.4073382,.0896259,-.2686975,.4335242,-.3035662,-.0246988,-.3505945,.4238438,.0358468],[-.1961135,.2176742,.1060696,-.0023464,-.5779913,.0173219,.2554764,.0179066,.191902,-.1473182,.4932628,-.0444667,-.4099557,.0469883,.2900171,.0255907],[.5185376,-.2858451,-.6149405,.1649132,.1097826,.0090333,.2355033,.0831744,.0980334,.1604327,-.1968524,-.0753174,.1250884,.4359699,-.1935161,.2291959],[-.2529849,-.1936522,.4003236,-.2371889,.3112031,-.1485816,.0377802,.4562774,-.3879243,-.0524834,.5199011,-.0434106,-.0917892,-.3489396,.2311608,.2269588],[.2126539,.2485825,.4318119,-.4120549,-.0642001,.2041285,-.0708609,.0511025,-.4071263,.0496039,-.1529407,.2905793,-.0067961,.1153422,-.2621391,-.0628921]],"1/K":[[-.2157288,-.0752878,.0675184,-.1852664,-.1526985,.0715873,-.1285953,-.1164851,.1467443,.0660295,-.2646794,.1865703,-.3096171,.3470769,.4206377,-.2353763],[.2450572,-.0211544,.5458275,-.4067762,.4403357,.2323688,.1360764,.4598265,-.304639,-.2252818,.147712,-.3245548,-.2621487,-.1296848,.4476102,-.3710144],[-.2119828,.1208444,-.2220945,.1532993,-.4760034,-.446266,-.2390335,.1068963,-.2677424,-.0163676,-.2955885,-.0148961,-.2531911,.1445949,-.1382156,-.3783393],[-.318526,-.3846327,.2718145,.3570397,.5453339,.1067863,.2446236,.3554679,.200284,.0521364,.014139,-.0314416,.0356218,.1995938,-.4025185,-.4754204],[.0439946,-.1449828,-.2218735,-.2352474,.1612068,.3758209,.2469123,.1520873,-.5194222,-.2749292,-.1965274,.2734914,-.1292851,-.2837929,.0928444,.3797569],[.0552154,.0132078,-.0886978,-.0968809,-.0294169,-.2794679,.1160747,.1364992,-.2024693,.0425756,.5132239,.050606,.3721318,-.1557738,.33038,-.1736568],[.2712139,-.0500928,.4019194,-.1011854,-.0727993,-.0480187,.1063941,.5132564,-.1395711,.4863685,-.212385,.1044256,-.2576066,-.377049,-.1629342,-.1892003],[.0217015,-.183947,-.2381636,-.1729202,-.0036558,-.0664186,.0869548,.1511909,-.3233255,.2999491,.4061667,-.449397,.0238339,.2036558,-.1529329,.1616299],[.3153297,-.3474086,.1019496,.0915131,.3233979,-.4030734,.3496536,-.1130713,-.0499005,.2608569,-.2412303,.25697,-.3004263,.106529,.4174956,-.0285284],[.3194505,.0532173,.5203177,.3163536,-.1030026,-.3603778,.338979,-.283318,-.0863235,.5262723,.2740874,-.1102968,.1154392,.0448726,.1313732,-.4119606],[.1230291,.3167183,.2487552,-.0596342,-.0190182,-.5288133,.183979,-.0461568,-.0412164,-.6245296,-.4173149,.0650441,-.1082396,.1241764,-.3555922,-.3055412],[-.1727506,.095668,-.0999001,.2283558,-.3616107,-.49249,-.2286638,-.3392598,.1760371,-.0266005,-.3045788,-.283108,.1077026,-.2909018,.0015106,.2611543],[-.5114906,.433225,-.2611305,.2027779,.5935734,-.0995071,-.5210562,.3778152,.2865043,.0407839,-.20668,.2869828,-.4804335,.4087038,.4402521,.371792],[-.4091323,.120421,-.1488644,-.0849162,.5160291,.3971537,.2389017,-.4356688,-.0426564,-.1846085,.2911135,.1383746,-.0672679,.0217194,-.0331386,-.2408453],[-.3043444,.3148164,-.1008428,-.4992158,-.0564361,.0921152,.0048614,.2298286,-.0264502,-.2613608,-.1011342,-.1750428,-.482355,-.2201924,.3094486,.1226454],[-.0763381,.4608591,.2541735,-.2513752,.0798021,.2525668,.0332201,.4060016,-.0495048,-.347269,-.2011731,.5647607,.154415,.1572546,.2297186,.1982066]],"1/V":[[-.0705694,.155216,.0699487,-.2141501,.3317525,.4383196,.2972557,.1989157,-.1733176,-.423743,.2704657,.2723354,-.2064363,.2407153,.4478974,.1204038],[.0263453,.0681913,-.3003223,.2097606,-.0495729,-.4146485,-.1191027,-.0993956,.1929785,.3696815,.5275641,-.0607802,-.248162,-.3282723,.2570475,-.4039875],[.1671399,.1568146,-.0282728,.1922205,.2698624,.0487934,-.2026981,.109906,.0321341,.24561,-.2463491,.4611316,-.0212752,-.0874299,-.3133959,-.1879578],[-.0762327,.0231398,-.0591111,.2887867,-.4177309,-.0213274,-.0806927,.2795594,-.319159,.3194224,-.2615213,-.0952132,-.3532142,.3435236,.2557851,-.2514816],[.1287361,.0258401,-.1285909,-.0557975,-.2787309,-.2268303,-.1853672,-.2480919,.0872911,.1216851,-.2952539,.3968391,-.1458917,-.3372282,.3523669,-.2069662],[.0480127,.1310097,.1558798,-.3554969,-.1177828,.4047871,-.1625029,-.4234555,.0271828,-.1626389,-.3452399,.077534,.4946763,-.1779989,.1074924,-.2986299],[.0228127,.0413363,-.2457827,.1196421,.1621496,-.4271316,-.1933972,.4257352,.2427098,.4157455,-.0977765,.2291024,-.3499347,-.2257399,.5230011,.0440966],[.084243,.2281439,.1921469,-.2855327,.2238002,-.2484013,.4141387,-.0615924,.2465058,.0957234,.1687573,-.1660325,-.2308938,.0651611,-.4079908,-.3537755],[-.2569625,-.0807345,.2535792,-.131303,-.3117538,.0637958,.0544414,.2859347,.2488027,-.1035086,-.2814051,.3125878,-.2744378,-.0866951,.4318096,.217145],[.2885911,-.1119417,-.209351,.0957248,.3641231,.1724617,-.179964,.2507673,.1390568,-.0463648,-.380046,.0825426,.1430079,-.0023438,.1138954,-.4054671],[-.3027382,.1527314,.1179356,.0518279,.4271199,-.0889074,-.4310007,-.2514148,.3415609,-.369406,-.1666823,.1913552,-.2155851,.1157657,-.0387324,.0055715],[.1191847,-.2795922,-.328016,.0175572,-.1484783,.4123397,-.0923565,-.2985694,-.1838175,.4693401,.3781067,-.3476857,-.1840075,-.1340545,-.21698,.4650321],[-.089929,-.4170108,-.1108742,.0792172,-.2904042,.3949296,.2670652,-.1899659,-.104082,.2107967,-.3114201,.3171052,.3454565,-.421436,.4502707,-.172052],[.3047263,.0245911,.1277301,.3811151,.0926922,.040179,-.3534026,.1660767,.3766168,.3358234,-.4184401,.0352816,-.1411821,-.043613,-.0758908,-.329152],[-.4348572,.222615,-.1567679,-.1360578,-.3558507,-.3579307,.4769438,.1365763,.3549842,-.159915,-.2598213,-.1480678,-.4048876,-.2650065,.1370888,.1865169],[.2736016,-.0956102,-.1547091,-.2021434,.346883,.2141533,-.2323475,.2376931,.2736492,-.0147811,-.294232,.3696355,-.0376246,.2752786,-.1423707,.1798079]],"1/O":[[.1303873,.2348656,.2999706,-.465547,-.0186864,-.2100973,.2421375,.4018502,.1317787,-.1478935,-.1469662,.1096066,-.2284938,-.1933283,.4340843,.0547729],[-.2842051,.2268376,.3219163,.2381489,.0547848,-.0163179,.3533299,.1468246,-.1445195,-.1990105,-.0110507,-.0133605,.3096395,-.2797406,.4828257,-.2628851],[-.0227138,-.3126575,-.1636573,.0227796,-.2867106,.209386,-.2168906,-.403329,-.1449502,-.2536896,.1164806,.2843336,-.0366309,-.1840225,.373366,.1232131],[-.3101635,.3398537,-.0665922,.5013005,-.3330398,.2115612,.2151998,.0095155,-.1810709,.0910255,-.4172491,.4448507,-.0439752,-.2054643,.4291522,-.3884713],[.3912167,.4174414,-.1127616,-.1963486,-.1314811,-.2787638,-.0828271,-.342332,.4562185,.1429129,-.4107401,-.0795846,.2987933,.434874,-.1795821,-.1031729],[.2380124,.1366169,.2951297,.178589,-.2298003,-.1396873,-.083699,-.330243,.0103184,-.2034686,.0367852,.1526024,.2482918,-.0513539,-.2338109,-.1124365],[.189331,.1025767,-.140493,-.057164,.1076977,.0630727,-.3086492,.114885,-.3908233,-.1173917,.2810219,.1446415,-.432065,.2436968,-.2991567,.0904406],[-.1806984,.4119636,-.2984964,.1043523,.1956828,-.0326748,.2809196,-.3283496,-.0308298,.2316193,-.1860988,-.0620984,.2904125,-.2481723,-.277811,.0769699],[.2282914,-.4858419,.2913252,-.0784651,.0056089,.3336779,-.3492702,.0055901,-.0763492,.5737562,-.0361279,.2471737,.2336802,.0747079,-.2638805,-.1096288],[.2081847,.348841,.3341834,-.1600467,.1426171,-.1907936,.4716021,.2517693,.2188181,.3453664,.1492364,-.2697715,.2413703,-.2943655,-.3859996,-.1207334],[.0182663,-.4445718,.4171815,.4520505,-.1149984,.2427606,-.465582,-.2774858,.1090553,-.3144871,.0349049,-.3019296,.3488821,.6639775,.4100649,.130046],[.1630708,-.1900454,-.3253102,-.1249414,-.0868348,-.4364988,.1636929,.0096702,.0347282,.12533,.2207596,-.3407535,.1375554,.3084524,.3904136,-.3372513],[.1916037,.1917683,.1562833,-.0768426,.3721718,.0064919,.4613014,-.2486467,-.1535198,-.1819732,.2403494,-.2399181,-.0874005,.2379231,-.0965521,-.2811494],[-.3440432,.069984,-.2988715,.2608844,-.2187353,-.0239564,.2389348,.0136089,-.2323958,.0838662,-.3011039,.2063619,.3929688,-.0495302,.0359347,-.1724764],[-.2750672,-.2536877,.2100324,-.2775425,.2655436,.0400457,-.0138165,.2919807,.3549657,-.4761758,.0216876,.40757,.1015794,.3422577,-.0523843,.2208483],[.4807116,-.2240014,.3764912,-.0633973,.187958,.2635151,-.3044264,.3265619,.1570351,-.0349584,-.3173056,-.1471434,.1057688,-.1245319,-.2064785,-.115626]],"1/gate0":[[.0168555,.3050334,-.2632429,-.0612299,-.3292961,-.1052823,-.4558333,.028768,-.4800869,.3759698,.3888068,.4424762,-.1804159,.2152483,.0301912,-.1136924],[.0974197,.093582,-.1812608,.2982922,.0219281,-.2942992,-.3307257,.2877479,-.34441,-.3984425,-.2334317,.3640443,.0872113,.0420428,.3677219,.2725757],[.3561667,-.2452374,-.088044,.479835,-.1825054,.350547,.2900591,-.1479278,-.0176173,-.097935,-.1075439,-.0523637,.1238176,-.4409315,.5820584,.0275689],[.0912057,-.3469402,.1986641,-.4843366,-.1040249,.0132852,.2734606,.4487029,.0600699,-.0426908,-.1864243,.4507963,.07993,-.1972223,-.2059749,-.2996609],[-.0652237,.502009,-.1721666,-.4705832,.3852712,-.1059636,.2437003,.1855327,-.0370356,.6171618,-.0261145,.131749,-.3107983,.1489418,-.1365916,-.2929638],[-.3546884,.0351353,-.0697691,-.110258,.2309804,.204934,-.3759064,-.1549617,.1711577,.5194228,.0983221,.2610682,-.1840312,-.4306513,-.107828,.0815264],[-.4120641,.1336897,.1762063,.0946739,.2913143,.5356245,-.104697,-.0704825,.1370541,.1778757,.3293568,.0960843,-.4619855,-.3366493,.1030134,-.0982824],[-.0468971,-.1218063,-.0337396,.2752228,.4597655,.1823117,.481777,.3599982,-.0982938,.2762979,-.2738665,.3477586,-.0524078,.4416105,.0501549,-.1767869],[-.3389159,.267409,-.0471422,.4301219,.1149258,-.1894583,.2091394,.2299939,-.2705267,-.5088654,.0401495,-.0464142,-.4724037,-.266336,.0234639,-.0516201],[-.0082104,.1580788,.4318464,.0346208,.0591438,.1214491,-.3866955,.3895109,-.2366676,.233055,-.1141741,-.1645109,-.2603877,-.1527153,-.4586472,.3568167],[-.0222914,-.0812445,.0489585,.3634019,-.52638,-.1560516,-.018975,.2770679,.0269979,.351519,.0327412,-.2242421,.3560608,-.2181214,.0929822,.3126016],[-.4823694,-.2540474,.3734089,.2625093,-.0369183,-.1949173,.1596187,.2700536,.483974,.0788592,.1835461,-.2837372,.0782304,-.218458,.2429143,-.4340078],[.1577134,.1059172,.3808267,-.3267971,.551369,-.2227301,-.5393379,.3930474,-.2173961,.0885469,-.1677513,.373268,-.4839088,.2840901,.312542,.3325231],[-.3656206,-.0281851,.0897661,-.3190687,.2958499,.0812205,.3593476,.2440075,-.0147121,.3682087,-.2913754,.3255581,-.0983836,.1667506,-.1694879,.2693845],[.3759939,-.2135157,.2014256,-5371e-7,.1344575,.2258235,.2647511,.3687448,-.1462808,.4321944,-.2580543,.4572139,.0532636,.0538375,.3828446,-.0737462],[-.3303899,.1877307,.0591396,-.2956065,-.2435861,.1957563,.4630015,-.250955,-.2328099,.3318043,-.468758,-.2124574,.3517845,.1412909,.3966206,-.1280249],[-.0245909,-.1816238,.3004414,.2007349,.531588,-.0561004,.3957476,-.0163996,.1890161,.4285606,-.0929624,.0108829,.5390369,-.3051948,-.059787,.2588129],[.1194801,.0740282,.22132,-.287715,-.0598496,.2894751,-.1544796,-.0061801,.1142233,.2321596,.2944586,.0446588,-.0516748,-.4770441,-.4194348,-.2649351],[-.0523372,-.0939074,.0904548,-.4561109,.0130426,.3989707,-.2586348,.2964817,.3993028,-.022751,-.2923166,.30441,-.4906653,.050675,-.0696826,.6522119],[-.4743634,.4308461,.4738362,.1198524,-.3829772,.0579078,.1177953,.3065889,-.4456997,.3563443,.0511259,-.2795901,-.1256787,-.037402,.2949748,.2708429],[.1284011,-.4973199,.4359347,-.0630201,-.3657955,-.0477545,.3672679,-.2520629,.4583227,.3003985,.1376225,-.4024775,-.3619484,-.270558,.3390323,-.3371404],[.4965491,-.322391,-.0638847,.0844801,-.2517458,.2509422,.4551134,-.3172072,-.4483486,.4689863,.0423706,.3724901,-.1242627,.218805,.431982,-.0337234],[-.0081196,.1202085,143e-7,-.1963269,-.2853505,-.3315008,.3097833,-.1647492,.2010554,.1215508,.185177,-.0328957,-.2224083,.5642051,-.3109616,-.2224893],[-.2598936,-.1013419,.2793734,-.1363483,-.1202386,-.04585,.2599307,.1233657,.0937191,-.1070709,.2206757,.4139816,-.0461958,.0910931,-.0302759,.5594646],[.1400174,.4215124,.3059837,-.44517,.2206967,-.070152,-.0363871,-.0842869,.147785,.009085,.0904093,.1416203,.1265312,.1962698,-.0843325,.2275343],[-.028917,-.0962975,.2840394,.4978713,-.3024097,-.3355392,.2066198,.3579769,-.3256048,.3247922,-.3760143,-.0673243,-.0404793,.0867189,-.0194987,-.1897014],[.3828856,-.1543233,-.1303651,.2707495,-.1949798,.0350543,.4220715,.2449137,-.2501179,.2302533,-.0019302,.2768446,-.4918633,.1647823,-.0073897,.5269399],[.4599223,-.0686709,.0963168,-.0159962,-.1455115,-.3975735,-.2492801,-.1267698,-.003935,-.0758087,-.1692104,.2608223,.3159892,-.3409322,-.1678993,-.2418408],[.1187319,.0857076,.1746237,.2872315,.1624123,-.0241188,-.083587,.4740589,.325997,-.1222619,-.0356212,.258848,.4965369,.2766149,-.2352266,.2605109],[-.0921687,-.0502924,.1750803,.4194969,.3171578,-.2635011,.2917921,-.1297511,-.2615289,.1876004,-.1577644,.4532157,.0868743,.2250617,-.22926,-.0513037],[.2663204,.2796575,.1473044,-.3715773,.2227648,.1317534,.1046044,-.2786291,-.0534387,-.0117365,.2117429,.5023324,-.3243163,.1382748,-.1403017,.2864543],[.2839889,.1566755,.4736958,.2417658,-.1685343,-.0074772,.0021009,-.1552128,.1372384,-.354599,-.0698822,.2242632,.2914406,.2508955,-.0315242,.3928899]],"1/up0":[[.1485511,.1006389,-.0940865,.3138517,.3770858,-.4915451,.1832383,-.0923082,.3667203,.2800635,.0704368,-.3366262,.0483121,.3378294,-.0551067,-.1906541],[.0769022,-.4217281,.2952793,.0475153,-.1627701,-.1905055,.4328506,-.536675,-.2404492,.1282973,-.1260682,.1300855,-.0044427,-.2425897,-.3313411,.5153735],[.3440501,-.1214189,.3720972,-.0928995,-.2231413,-.3241325,.1023701,.1699186,-.067959,-.1052866,-.3353177,-.2559243,.4022947,.0818247,-.2779901,-.2913067],[.2755746,-.1213132,-.0830428,.309271,.2730967,.2045106,-.3142488,-.2811155,-.3092811,-.2677648,-.1873413,.0746627,-.415796,-.1915701,.0407349,.4672693],[.275111,.3355917,.1106972,.493896,-.2081181,.0593466,-.4912473,.1294124,-.4507537,-.2408593,.3514151,.1915446,-.2150639,-.04266,-.1122594,-.4709701],[-.4805058,-.4244932,-.1943827,-.1403587,-.1222852,-.3584974,-.0476355,.1939408,-.1114826,.2765367,-.0251606,.287892,.0214084,.0998073,.0213959,.3236608],[-.0494287,.1529508,-.360639,.1114193,-.2726747,-.3818101,.4780012,.3971631,-.3630582,.3588676,-.0188319,-.168212,.2880463,.2420639,-.31707,.3749187],[-.1844019,.173692,.1731094,.1565304,-.1578967,-.128069,-.0580472,.3125774,-.3472032,.2035978,-.3315197,.4638465,.1919009,.1955565,-.3398534,.2760163],[-.2293428,-.0819191,.2065206,.2083683,-.2401359,-.1633203,-.275402,-.4708777,-.2286108,-.0319084,.1553957,-.0775922,-.1172501,-.4132759,.0101382,.4943293],[.1837463,.003725,.1074665,.0040354,.1587669,.2241664,.1874319,.3101053,-.3162317,.2779737,-.2100972,.0997422,-.0512728,-.087263,-.4300083,-.0139295],[-.3119474,.1705252,.2346111,-.2853756,.1558663,.3223425,.0728515,-.3784414,-.1969644,.3549215,-.2539709,-.2021182,.4129127,-.1600098,-.2367657,.2548429],[.1712686,-.3326605,-.0114079,.2369794,.2881885,.1913593,-.0595617,-.0062486,-.1426769,.3260264,-.3033443,.0993367,-.1638927,-.2664516,-.4065633,-.3948942],[.3594393,.0937509,.2019674,-.3473186,.0713683,-.2125208,.0237646,.2160072,.2188717,-.1474612,.0226393,-.33623,.5734778,.0284568,-.2658509,-.4117042],[-.1204988,-.2020187,-.0845902,-.4455232,.3210994,.1947357,.2363045,.0101239,.3027602,-.2732322,-.3437473,.3450619,.2256015,.4176978,.5148498,-.1697197],[.4835625,.4336112,-.3607076,-.257417,-.4183111,-.2058648,-.1424994,.1028379,-.1399602,.1127535,.2898764,.226624,-.224236,.0558458,-.2681993,-.0773953],[-.382695,.0016072,.0272525,-.002775,.1388277,-.00134,.0094588,.4032465,-.2288591,-.2052092,.1351179,-.0390262,-.4285849,-.3876042,-.3563834,-.3508948],[.3554748,.267311,.0609574,-.3084756,-.5024297,-.2275495,-.3045706,.1329319,.020476,.1615757,.1108559,.2637445,.027705,-.0634101,.0102076,-.1371097],[-5933e-7,.2021293,.4010491,.0699251,.1398473,-.1523221,.032603,.3830916,-.0043155,-.1751252,-.0117358,-.1549055,.2986757,.1559364,.0789205,-.3139812],[-.4165448,-.3161077,.2924591,-.3476895,.353565,.0933581,-.2024724,.134888,-.4067047,-.0545922,.3077161,-.1895671,.3895245,-.4220733,-.1069186,-.0697052],[.2681545,.1367937,-.2196006,-.4144461,-.2872162,.3613294,-.3901352,-.1192097,-.0601826,.3357658,.2337474,-.33531,-.1707542,.1968499,-.3579354,.636921],[-.4067129,.2497148,.1594783,.039805,-.1221052,.5171262,.2391324,.4131144,.2413378,-.3284079,-.0529216,-.1528708,.0844145,.3768033,.4856787,-.3516389],[-.0068813,-.0537623,-.4521577,-.2036407,-.3500785,-.3309319,-.0142553,.0567743,-.4111433,.2615376,.3852665,-.1043503,.2021761,.1083837,.0148571,.114951],[.320345,.3989571,.1612724,.0174238,.1898774,.1257921,.204761,-.0778928,.3014085,-.2987951,.2924674,.0747407,.1942231,.4797788,-.3125277,-.4654058],[.059172,-.3684379,.3392527,-.0213894,.3800853,-.2291811,-.4426784,.4060072,-.1074444,.1800963,.3054253,-.488792,-.1735758,-.0323257,-.0170255,.2075552],[-.0327116,-.2968896,.0180818,.1059098,.0347764,.3717639,-.2183065,-.1007351,.2960705,.0620909,.1778669,-.3710095,-.0985894,.4588375,-.1341603,.3455005],[.1097722,.2483433,.2248063,.1830115,.0695246,-.1784521,.2378906,-.2791254,-.2063536,.3470386,.2172406,.38453,.2451338,-.3310173,.1332835,-.145523],[-.1134416,-.376113,.1076013,.3732638,.2605647,.487594,.195381,.1040128,-.1901833,.2140431,-.2920091,-.1146918,.2969824,-.0684574,-.059742,.4226086],[.3792437,.1332688,.0133061,.009985,-.0689209,-.4535752,-.3628166,.2151311,.0272557,.3567544,-.3694586,.4319914,.33841,-.2553224,-.3680371,-.240521],[-.2010576,.0439015,.3486536,.0814682,.074167,.3251581,.4265651,.2531596,-.4707451,.203657,-.1172762,-.2339107,.1722758,-.1097617,.308808,.2904698],[-.1391979,-.2378236,.3601103,-.0668206,-.007219,-.313052,.284036,.3269119,.153742,.2478438,.1674552,-.1306031,-.2646703,-.1706149,-.565818,.2913306],[-.013021,.5250329,.1480409,.1076944,.3608077,-.1718269,-.0431089,-.2813573,.0837328,.3952381,-.3710583,.0066501,-.2898189,-.1570656,.3018498,-.2211071],[-.0065592,.4190471,-.526781,.193478,.5310612,-.2574343,-.5409019,-.2842362,-.2885363,-.1907834,-.0958265,.1955998,-.1428788,-.2138119,-.183692,.4169538]],"1/down0":[[.4213153,-.1694789,.079702,-.151832,-.1508806,.3203231,.2693035,.2946013,-.0404422,-.1646002,.0716661,-.2570981,.2092659,.1602227,.0503478,.2530932,-.2336238,-.0824027,-.0954696,.0026811,-.4488275,-.2099169,.0128273,-.1657571,-.166261,.2631786,.369811,-.0556437,-.1558913,-.1666771,-.2204735,.039961],[-.2238787,-.2949439,.1733197,.2091786,-.1786563,.0949562,.2727645,-.2250326,-.0766508,.1449487,-.1973753,-.2312649,.0652693,-.0864543,.1200819,-.32883,.0777575,-.2675662,.0414667,.2684102,.0558125,-.3589867,-.0039268,.1538833,.0223067,.1456233,-.0097725,-.3152255,-.2564871,.2263426,.0408839,-.3025329],[-.0624824,.0327319,-.0218923,.0095809,.0285751,-.1065583,.375318,-.2358334,-.0903067,-.194056,.3614918,.2881977,.0487037,.0878288,-.2508693,-.2749673,-.4056037,.2552198,-.4246449,.2398896,-.0655919,.0274974,-.0474285,.1802554,-.1216428,-.0690642,-.0767913,-.1053213,.2560709,-.1939187,.0386719,.0627349],[.312346,-.1992078,-.263844,-.2121815,.1525183,.1473857,-.167679,-.1573856,-.2807831,-.0313876,-.0101104,-.0835834,.1258223,-.0035223,-.0374228,-.2222927,.4983516,-.0198844,.0188717,.0819078,.2382537,.0587651,-.195577,-.0155469,-.315604,-.3692623,.1508381,-.0704462,.0018923,-.0465246,.2382536,.3161947],[.1289009,.0404403,.1649201,.2394088,.117339,.0691792,-.0610549,.0508844,.0670434,.2827991,-.0312387,-.232832,-.0011467,.116485,.3430897,-.2174409,-.1333118,.0703503,.216139,.4060986,.3135405,.2207394,.2996514,.4324245,-.1402148,-.2279412,-.1260598,.1032027,.3256612,.0999807,.2001909,-.0720862],[-.1968781,-.0841705,.4539778,-.2265965,-.3797652,-.0120956,-.0804115,-.0099534,-.0964189,-.182713,-.0653563,.0479851,.0164665,.135905,.3247969,-.3581368,.0828945,-.3449395,.3112239,.11668,-.5029282,-.0244118,-.1464711,-.0117548,.1674889,-.2665714,-.4265811,-.3689323,.2207379,-.1516475,-.0028868,.129593],[.2018982,-.1579902,.2562799,.4522753,.3540127,-.0461241,-.2936239,.0645571,-.0552343,-.0439207,.3885391,.1661463,-.1456586,-.264954,-.2043912,.2995281,.2933457,.2055379,.1791427,.4668984,-.0043116,-.233216,-.1842559,.0738384,-.2097095,.2270553,-.1915454,.2526391,-.0461551,-.3161172,-.1579166,-.3065979],[-.1778989,-.396016,.0646721,.0315661,.2476583,.2764739,-.2164246,-.2384403,.027841,-.3250257,.2431461,.0480283,-.2803466,-.0912882,-.0635339,.1340747,.2528287,-.378156,-.1600343,.115368,-.3076587,.1494602,.3691272,.1873613,.1778853,.2086876,.1142576,.2208384,-.2371236,-.4646685,-.2773172,-.044111],[-.3452419,.111149,-.2178475,-.1255057,-.2211139,.1055208,-.1418537,-.1638436,.3078081,-.3362095,.1765789,.3052351,-.341143,-.0327245,-.1555921,.0421819,.1720738,.0971936,-.2678778,.0711592,.1172987,.1527687,-.2204888,.0134114,.0539051,.161679,-.0510989,.3414951,-.3110352,.2544188,.0031659,.1749721],[-.0889834,-.1601865,.2446731,.1692679,-.1717932,.024188,.1734811,.2455925,-.1582457,-.0370584,.2814146,-.0366023,-.2583517,-.3732768,.1535777,.2299988,.3720413,-.2468288,.027564,.3112671,.3011229,.1558827,.2767821,-.0755645,.2013415,-.2518584,-.1026549,.2539479,.0742576,-.0595541,.0078812,-.211278],[-.2309113,.3829112,-.0985361,.0331974,.2220736,-.2274003,-.2381753,.1907484,.0927859,.3572496,.1750471,.1537587,.3074738,-.2290973,.0031402,-.1063006,.2884016,.0187281,-.1606595,-.0108729,-.1359176,.3355268,-.143158,.1316396,-.1872003,.0494976,.0244462,.1458409,-.1742848,.1251164,-.0451163,.0123168],[-.2344793,-.1445075,-.1809769,.2936996,-.1453258,-.0189899,.0819186,.1230204,-.1361849,.3580365,-.1917531,-.1416914,.4377918,-.1155264,-.0440245,.2046867,-.079409,-.0337981,-.3916421,-.0196665,-.3203636,-.0543839,.0493283,-.3500028,.1435073,.0076306,-.2229737,.1607552,.2847312,.1606559,-.2425629,.1747927],[-.0662197,.1630006,-.0159119,-.1075784,.0787972,.0020243,.2181559,-.1804236,.2668765,.0878441,-.0912405,-.0930728,-.2716627,-.108838,.2679206,.3127958,-.3288854,-.1432843,-.0468808,.0249365,-.297043,.0904749,.2101982,.3350085,-.1971269,-.18243,-.1465562,.1076977,-.0404865,-.0808757,-.203063,.2011121],[.1315203,-.1124445,.3681794,-.2343351,.1406132,.1080694,-.0484678,-.25929,.1663306,.1772713,.0367485,-.0178617,.3226368,.3406081,.2238348,-.394185,.1646467,.0402383,-.0074542,-.0797721,.1813183,.3075705,-.0722575,.0322899,-.2181713,.4189218,.1601399,-.1443624,.0115394,.2206007,-.069787,.2286045],[.2897207,-.2668136,.1097858,-.2732626,.0451426,-.352483,.0620416,-.1160685,-.1106057,.0656327,.1023197,.017244,.1903754,.030549,-.1875899,.1871234,-.177819,.042376,.1403751,.1540331,.2794895,.1400949,-.1973289,-.2869919,-.2987213,-.3111146,.3322985,.1455372,.3010924,-.0517082,-.1376738,.2017443],[.3556134,.028763,-.2426756,.0221614,-.0971892,-.3471854,-.1614749,.2548561,.2852663,.1622919,-.0814024,.2417288,.2473783,-.1405349,.0470522,.1663873,.1184939,-.3623737,.0864354,-.3066877,-.0711928,-.362626,-.2229375,.1009724,-.422343,-.0472964,-.3114501,-.2709339,.4777043,.2817637,.3190455,-.1947514]],"2/Q":[[-.3070162,-.2823403,.094422,.1721035,.1763986,.236495,-.0492377,-.0749616,.1640487,-.295181,-.16381,.3111383,.1424191,-.413346,.1570082,-.2195545],[-.1173663,-.2562186,.2345685,-.2233683,-.0923604,.2927302,-.0144924,-.1378274,-.1176354,.2452538,.0145913,-.6504497,-.211466,.273685,-.3465171,.4100596],[.2995729,.3580684,.2025539,.1424811,.2192801,-.4790813,.2322654,-.0467942,.3498776,.1791701,.4262852,.5039717,-.1688691,-.3883965,.3651334,.4288277],[-.2918318,-.1730269,-.1770923,.0139167,.2355253,-.3500989,-.4006954,.4608317,-.6446849,-.2828345,.1123878,.4447125,-.3791396,-.42136,.2720429,.3710343],[-.1875231,.3989827,.5629672,.2352307,.2528124,-.2927267,.1995013,.2598111,.3877242,-.5347828,.0661558,.3951854,-.0805558,-.1935084,.2833886,.6203427],[-.3469964,-.1407274,-.372455,.0736049,.4303356,-.1165123,-.2415655,-.1147909,-.1156406,-.3306076,-.0210052,-.1329728,.4858237,-.5827113,.2725403,.552761],[-.0311382,-.3900093,-.0328234,-.0248064,.6366822,.2981231,.112651,.1652756,.4590311,-.4633022,.3070608,.3653642,-.0925728,-.2772798,.0423086,-.2367048],[-.0704723,-.0120644,.0601455,-.5368878,-.2047349,.3891756,.0691916,.0480039,.0994103,.2455686,.2663271,.3763146,-.3116414,.1969549,.4832841,.1533038],[.1979474,.3819068,.0596601,-.0186362,.4750765,.1256994,.4691344,-.2596027,-.5404162,.3131907,.1345842,.5684628,-.2210466,.2962117,.2129295,-.0247997],[-.161513,-.2216794,.1592539,-.6180622,.0306037,-.2628676,-.2804203,-.2025621,-.1110678,.0294248,.1963177,-.0793024,.297609,-.0791598,.3412195,.3375511],[-.3151356,-.0208283,-.2980275,-.0186387,-.4600551,-.3381357,-.1180398,-.2741095,-.4064157,-.3343687,.245666,.206151,-.0883778,.2173867,-.0307285,-.2492924],[-.097287,.3049434,-.3975957,.003511,.3122909,.0912987,-.3343497,-.4410369,-.430767,-.2249515,-.2500882,.1869725,-.0440466,.0963446,-.3297386,-.0677118],[.1445303,.0048182,-.2965664,.1796028,-.2224347,.2237655,-.41688,.3632024,-.1117806,-.1591268,.3207524,-.270829,-.2182409,-.0375811,.2075941,-.1993707],[-.0029555,-.0138465,-.3680531,-.2874335,-.1657699,.3838978,-.3012966,.4542127,-.1059961,.447708,.2303121,-.1080894,.047639,-.0791705,.0744479,.2624971],[.4157343,-.1319178,.1095655,-.4962112,-.0148729,-.0052745,-.2570303,-.0572811,-.4148036,.0370838,-.6385916,.2190393,-.0312321,-.2284203,-.1623126,-.1223336],[-.0014003,-.3699076,-.1227474,.2152395,-.0131746,-.0847675,.4210886,.283618,.1877524,.3185107,.0259314,.0646279,.0212171,-.319527,-.3150076,-.1566156]],"2/K":[[.3813264,-.2635333,.1791164,.1220118,-.0841369,.3455873,.1618523,.5776031,-.0849022,.0504029,-.4785059,-.1659189,-.1188585,.3025465,-.2527575,.2842757],[-.3383401,.093415,.3241586,.3520398,.0227904,.1648799,-.0723559,-.2372584,-.2192715,.0731168,-.3101654,.0412817,.5072777,.0441388,-.0903611,-.1710887],[.380636,.2323101,-.4485916,-.1755282,.1652011,-.0868169,.4408084,-.3123069,-.5758493,.0585121,-.2155883,.2223066,.01249,-.0541233,-.4378518,.0588921],[-.436722,.4724354,-.568156,.1280983,.3861632,-.2174994,-.1296212,-.3667525,-.3393452,.2838437,.2747417,.4355179,-.1965125,-.3249749,-.2915918,.3970747],[-.2798222,-.4132205,-.3276604,.2462282,-.0582168,-.5643836,.2225975,-.0472604,.2862981,-.3679401,-.3445512,-.0797058,-.2095347,-.5349677,.5732304,.1021662],[-.2016178,.0735639,-.1918949,-.4138697,-.2165876,.2858328,-.223262,.3077087,-.0566416,.5541485,-.424057,-.1774646,.0097949,.2808608,-.2289038,-.2023272],[.0865928,-.0794324,.122948,-.3476392,.0662354,.3038254,.2408899,-.1312109,-.2634197,.431392,-.3382168,.2355919,-.1814979,-.4279716,.4530233,.336606],[-.4152452,.3502343,-.0749787,-.5319661,-.097542,-.2541037,-.4165966,.2104913,.1514616,-.2208739,-.318771,.4246461,-.1396941,.4739907,-.0013175,.3171026],[-.2035523,.5141277,.4433386,.1443566,.3355582,-.1424549,-.2940314,.2059432,-.2876843,.2289202,-.3913349,-.3974059,-.4838172,.0979253,.2729026,-.0803119],[-.2072959,-.30307,-.55362,.1271179,.399412,-.2152899,-.0449114,.1128811,-.4054738,-.2048315,-.4122023,-.1810599,.0369813,.4466748,-.147714,-.119442],[-.127225,-.0373987,.0594635,.2184455,.2964552,-.1027091,.1814847,.0958174,-.0581716,-.3366303,-.3524444,.131893,-.2706796,.1321041,.0368383,.5958031],[-.1420666,-.2879935,.4875236,.0615501,-.2810374,.1321163,.2622629,-.115116,-.2566388,.3210333,-.3628008,.1706687,-.1461737,.1077141,.1897488,.1636697],[.2131801,.1187746,-.0118626,.0846234,.4058598,.2298068,.008789,-.1820232,.1542426,-.1364985,-.0606136,-.2460887,-.3922234,.3750145,.3265674,.0386383],[.1447959,-.1359386,-.0182074,.1989098,.0710862,-.2048905,-.1071852,-.1468823,.043015,.0551163,-.1052653,-.0443462,-.2867556,-.4887495,-.3383332,-.1898073],[-.2774607,.151314,-.4517982,.312836,-.5766934,.3862078,.2235163,-.474627,.0812318,-.3727325,-.3007313,-.1707342,-.5006136,-.251901,-.0746144,-.3194785],[-.2413368,-.01679,-.0805986,-.1258107,.2139385,-.177911,.0082299,.4165915,.2289107,-.1491297,-.0452224,-.2157916,.0370631,-.3443585,.2445275,.2135557]],"2/V":[[-.3721149,-.0442563,-.3448433,-.0419769,.3173263,-.2787216,-.3227792,-.1956614,.3470329,.3222408,.2993423,-.190004,-.0254817,.0102891,-.253232,-.0716778],[-.484861,.1401616,-.2220935,-.0309246,-.0257968,-.0894836,.3474311,.0119284,.1411578,-.2356634,-.1427873,-.0892891,-.397465,-.2577666,-.3415069,-.3011828],[-.0400674,-.1223202,-.1921338,.0419173,-.4241974,.1825031,-.1741436,-.367556,-.002081,.2704889,-.1035307,.3514149,-.2954339,.0521501,.303637,.4171531],[-.0441139,-.4988517,.3466254,-.0344272,-.2999435,-.1726566,-.3761457,.4443897,.1161569,-.1461257,.1299956,.3694311,-.3435369,-.184443,.3876484,-.3266645],[-.160456,-.3189887,.1178044,.1981147,.3777014,-.0146917,-.0302009,.1266138,-.2644727,.0412191,.40236,-.3609225,-.232716,-.1941372,-.3905099,-.4381307],[-.4159648,-.0481029,.1769828,.3137184,.2657882,-.1703322,.2325776,-.1648627,.1882219,.1325804,-.2489265,-.1131196,.127772,.0953352,-.3587491,-.1939494],[-.1293573,.2013345,.3556389,-.1690307,-.1368929,-.2665757,-.3326119,.0727426,.0464424,.5341596,-.2532931,.3039592,-.1641974,-.3900025,.0069805,-.4340353],[-.0235416,-.2818118,-.2248722,-.3470967,.2949238,.390604,.2848125,.0538964,-.1922359,.3338178,.0218175,.245123,-.4770689,.2599742,-.3222058,.4725465],[.0179957,-.3078175,-.4233533,.1035346,-.2743945,.2636175,.2271271,-.184338,-.0151442,-.3473124,-.306741,-.0758597,-.3063475,.0661814,-.1592641,.090813],[-.1398316,.0667421,-.0848109,-.1932747,.023187,-.5810851,.2139139,.2904013,.1979256,.3513645,-.0583111,.0922692,-.0828322,.1077204,-.3893965,-.1839644],[.4685351,.4607182,-.0657955,-.1729145,-.0616998,.1610876,.4974022,.0749767,.322216,-.3648237,-.2212603,.1835222,-.2469387,.2886157,-.1652919,-.4140128],[.0334303,.248253,-.0861748,.160065,-.251521,.0636179,-.1655119,-.0715931,.2270969,-.2268089,-.3581688,.2314631,-.2692485,-.0021752,-.330826,.2982664],[.3204274,.046046,.2623845,.3532584,-.106462,-.1167537,-.2391236,.0865931,.5184354,.1476467,-.231985,-.3494622,-.5246062,-.3725758,-.2283437,-.2262292],[-.1471173,-.0848336,.2980539,-.0940354,-.2194621,.1920384,.0994114,.1068177,.2607315,-.1681843,.0907429,.0584277,-.0081785,.2969554,.3839578,-.066909],[.1527258,.2617003,-.2089071,.3615499,.1508014,-.079267,.4271273,-.3535602,.2795791,-.1852958,-.2355968,-.0860614,-.649247,-.2187052,-.259554,-.0126892],[.0180312,.4197413,.2716289,.5486528,.2020613,-.2613484,.3027426,.3152597,-.1491005,.1683715,-.1900395,.1655203,-.1608014,-.2971442,-.0198683,.1036025]],"2/O":[[-.0894657,.0749108,-.262615,-.2076331,.0030967,-.0274117,-.4324053,-.0649329,-.2496418,-.3928289,-.3713868,-.4339462,-.1876919,-.1858616,.2872917,-.026492],[.0417674,.2580256,.2821645,-.0484953,-.2008133,.2799444,-.1824161,.0594587,-.3735637,.150297,.2489321,-.0157293,.0722175,.0982688,-.1227642,-.1819681],[-.3572151,-.1135219,-.372143,-.5379711,.0595226,-.4005828,-.2278161,.0292862,-.033065,-.2413126,.2691618,.2534034,-.1983838,-.137219,.2076964,.1208805],[-.2735652,-.1692878,.5201105,.0542743,-.3481809,-.0485984,.0140396,.2547418,.1837451,-.419223,-.0488305,.1232128,-.1864779,.113168,-.4961024,.3419144],[.189846,-.1666921,-.370469,.0418973,.1846777,.0748464,.2922282,-.1950693,-.034802,.2146598,.2048393,.3131503,-.2149495,-.2661423,-.137217,.315196],[.1143323,-.0532503,-.1058852,-.2542898,-.1188755,-.3279536,-.3960792,-.5412247,-.0359013,.447979,-.0061591,-.1657176,-.2549657,-.0239445,.1430904,.160511],[-.3122512,.1524619,-.1896789,-.1148217,-.1835571,.1126573,.380118,.2817882,.1147707,-.2129294,-.0371462,-.2048545,-.195667,-.3273154,-.1108773,.3288409],[-.3213599,.0485265,.3215004,-.2531278,-.4818087,-.5511515,-.4357658,-.1232484,-.1066713,.1671869,-.1487771,.1022393,-.2226405,-.4281219,.2279351,.3707087],[.3963387,.2456395,.1937569,.0715541,.2255462,.1419847,-.240363,.1891927,.1873736,.3281707,.1755141,.0450662,.0217293,-.3817658,-.0075989,.5266562],[.0667119,.0567655,.3015115,.1823737,.02655,-.3554123,-.3035673,.0390347,.3268091,.0130525,-.2486622,.3681227,.2986257,-.0019319,-.1148059,.1231871],[.3383117,-.1612426,-.3204027,-.1997584,.2642855,-.1392118,-.1513289,-.0012009,.061352,-.1493943,.208258,-.1057319,.0266177,-.0847601,-.1801877,.3015033],[-.4024518,.3925384,.1195378,.2251191,-.0539652,.3968215,-.0842266,.3357801,-.0924382,-.0360685,-.1743404,.1188408,.2349548,-.3641087,.2769361,.0022869],[.0488408,-.3588564,.4816633,-.1002926,.4979452,-.2449991,-.192685,.1442742,-.1911715,.2889118,-.5502989,-.3620876,.3027007,-.1690756,.2569424,-.0145786],[-.2659453,-.4975727,.2460637,-.0380269,-.3146995,-.2234719,.1895777,.3313209,-.0686065,.1776686,.1094573,-.2835505,.3015253,.299554,.1689291,-.0942913],[-.0519297,.3101563,-.3662413,-.1135553,.2914414,-.2856894,-.4695662,.1892067,.2794036,.4232891,.1313642,-.268345,-.0871581,-.1770422,-.4774136,.1515563],[.1596499,-.5356315,-.3502118,.2555985,.2741042,-.0350368,-.0123745,-.4259094,-.5178023,.1939453,.2909504,-.4131668,-.4573906,.2759134,-.0760291,-.0422917]],"2/gate0":[[-.0926484,-.1923041,-.2480567,-.3662238,-.2198616,.2847726,.1902183,.301996,-.3914617,-.1032972,.1149717,.5079775,.3943066,-.3608381,-.5305197,-.4564551],[-.1920627,.0980489,-.0800342,.1648176,-.4351093,.3830783,.441021,-.3852035,.3210063,.0539752,-.1282418,-.2473008,.4898201,-.045297,.1200628,.004877],[.3127938,-.2775077,-.493645,.4185892,-.5265723,-.4236659,-.4283025,.1968953,.0655864,.3691747,.3472415,.1966773,.3898373,-.1089041,-.1467097,-.0407107],[-.3906981,.0893448,.3746096,.4942404,-.479541,-.0965818,-.2339785,-.2098941,-.3017776,-.3315231,-.3151224,-.2391566,-.4396335,.1874896,.0545732,.1310635],[.4146144,.3901311,.3280656,.0998706,.1331256,-.5387507,.1134121,-.273803,.2931991,.5448428,.0290373,-.3242342,-.1751929,-.1155141,-.5046654,-.6262798],[-.5064402,.350095,.1694852,-.3060626,.4325583,.2100463,-.2093183,.0240072,-.2821145,.3829138,-.0559189,.3133982,-.4366045,-.4146246,-.320721,-.4334673],[.1522728,-.1537129,-.1493805,-.5441485,-.3710177,.3049342,.4110599,-.6786814,-.2414449,.0068247,.0571299,-.0680174,-.2336808,.5318077,.457455,-.1935221],[.3961261,.35841,-.4292811,-.3913601,.0166082,-.2428174,-.1933397,.3612873,-.3045828,.0152544,-.1766059,.0403182,-.2511391,-.1893454,.0730095,.2631133],[.0892351,-.3214447,.5269039,-.2504668,.1091876,-.215913,.2642057,-.1280073,-.1338197,-.0676891,.4037538,.3970499,.1763406,-.0892416,-.2230393,-.1121896],[.1645032,-.3652584,.0924322,.4629716,.0377957,-.4439788,-.0357226,-.320604,.4554711,-.478462,-.0300283,-.1383454,-.0201238,.3418421,-.7027029,-.3932532],[-.138378,-.3617493,-.12738,.0787505,-.295911,-.595365,-.0170611,-.4845093,-.2511891,.1111565,-.2992835,.3436334,.1656936,-.0362595,-.3681436,.3041268],[-.0516425,.5343891,.1192059,-.1763335,-.1473276,.4038067,-.0396874,-.079234,.5432042,-.1194492,.3688153,-.3495174,.3286953,.3908569,-.3966744,.0300303],[-.4257771,-.3236263,-.3951174,-.4564965,-.1297563,.2778959,-.1015645,.1083185,-.0695789,.3111093,.0464214,.4602326,-.070156,-.0198905,-.1133174,-.5364192],[.3683182,-.0180712,-.0921748,.6494717,.2911009,-.2469632,-.6146331,.1971527,.1845548,-.4046011,.0584235,.5108402,-.5242715,-.1061135,-.4149198,.0578494],[.3150825,.3166453,-.0572826,.2989027,.0784294,-.0304313,-.3927905,-.0703457,.3143717,.2308985,.1056243,-.3401961,-.0461345,-.0841603,-.6469652,-.1503804],[.2378519,.392551,-.3407071,.3774319,.2115929,-.1049356,.1318072,.3691665,.4554854,-.2624236,-.4054215,-.4446017,-.0671156,.0251417,-.1550136,.280843],[-.0960924,-.1931897,-.0516848,-.3873724,-.5528855,-.2711009,.4945738,.4307584,-.5398973,.3975345,.1237675,-.1802647,.3107368,.3013117,-.1498817,-.0704046],[.304968,-.0691681,.3664014,-.3493009,.0299477,.4316498,-.0934828,.3753819,.305292,.1302656,.2291369,-.4502568,.6515472,-.3245941,-.3179916,-.3678608],[-.4073397,-.4128463,.3335563,.4016227,-.2737857,.4077874,.1438656,-.1498757,.1827734,-.554321,.0426922,.2203991,-.1342355,-.3357562,.2342495,-.3894517],[.3123331,.2112615,-.5641402,.1723033,.031332,-.2065776,.1272722,-.3480445,-.1854997,.289143,.142293,-.4969889,.068338,.5503257,-.0444467,.01813],[.5850885,-.1880001,.3783391,.5599495,.5018678,-.258358,-.1085158,.269818,-.1311213,-.0193023,-.1718146,.2079365,.0539881,.0734711,.078964,-.0591486],[.131576,-.1367073,-.1620681,.2462839,-.4532371,-.3593113,.0715634,-.1915421,-.2069888,-.4164635,-.0559033,.3300419,-.4417734,-.380382,.3427594,-.4869434],[-.095409,.1381301,.4567353,-.0397219,-.145018,-.3868434,.4999909,-.2663882,-.1469577,-.1540038,-.4007899,.5172833,.5168496,-.1098167,.4319936,-.4371103],[.049445,-.1017435,.4790312,.3580308,.1373087,.5336934,.1176075,.3977215,.035111,-.391455,.2095123,.011897,.3328488,-.0429243,.1181316,-.132618],[.015371,-.4288684,.3045335,.1377632,-.0616208,-.2870604,-.1163923,-.4812952,.3414129,.1358981,.196864,.4065485,.1540367,.2920085,.2256248,-.3714749],[.0376097,-.4747151,.1761735,.1995455,-.1354763,-.09025,-.0742461,-.4692781,.1238446,-.2117292,-.2919966,.0471616,.0176848,-.2035846,.4615014,.1477689],[.0407173,.3526953,-.1160023,.005793,-.5604961,.3179635,-.1126805,-.5897856,-.273839,.6389226,.0300553,-.2019569,-.3486312,.1657297,-.2464762,.0885648],[.2259065,-6567e-7,.227578,-.0554603,-.318674,.0414951,-.4598168,.111105,-.2048719,.5134537,.1994176,.1639558,-.2616416,.277445,.2962287,-.278303],[-.4216047,.2802988,.0250417,.1684773,-.2759965,.1238403,-.1795792,.3684577,.2907944,-.4929589,.0135492,-.0719423,-.2279764,.3296069,.0218306,.3238329],[-.4993156,-.304073,.2592501,.3679221,.4552353,-.3455003,-.2046694,.0213894,-.2377705,-.126445,.0606199,-.32804,.4866804,.194308,.2468355,.2754516],[-.2480841,-.1606407,.0137436,.1346731,-.2692738,.1715542,.5387329,-.1940452,-.5563158,-.1907304,-.2427281,-.1302124,.2163953,.0974742,.5858925,-.0985397],[.2476406,-.2804929,-.2637171,-.0768293,.5219882,.194121,-.0458055,.3906236,.1034698,-.0389768,.4274161,-.2753112,.2382146,.4616052,.4915498,-.0876528]],"2/up0":[[.2083454,-.2282164,.3422563,.1489466,-.3062231,-.197332,.2190256,.0293645,.1918551,-.4645152,-.1819692,-.25793,.2370176,-.1928279,.2648386,.523567],[.1721633,-.0087395,-.3773446,-.2162085,-.2833612,.0527018,-.0619185,.1507634,.0684344,.2309811,.0501221,.3222625,-.4635503,-.4868642,-.4349644,.5588302],[.429838,-.3088289,.4929094,-.2672495,-.2052307,.5344196,.2373842,-.0037176,-.0811286,-.3690178,-.0252992,.2186459,.3793749,-.0385349,.1783026,-.2005515],[-.1063598,.2832984,-.2403023,.2754869,-.3324636,.4670443,.3098031,.0947858,-.4954024,.0334657,.2091763,-.2797806,-.0461967,.3999693,.117967,.4284262],[.1285443,.007059,-.4842705,.3066762,-.2805588,.244245,.0746305,.6020611,-.0013785,.0431477,-.2714738,.4449471,-.0175595,-.4296627,-.2135988,-.0652764],[.4310762,-.227715,-.1376519,.228553,-.3473264,-.32539,-.0897378,.3929363,-.0932053,.4444277,-.1248432,.5502886,.5907779,-.0829511,.3507651,.2713902],[.2028943,.0558958,.2202348,-.3748191,.6408773,.2532525,.1213082,-.0505524,.2017772,.0759805,.5071993,-.4912666,.1339512,-.3685763,.1423615,-.1835507],[.3557148,-.4389783,.2116277,-.2647776,.3409939,.085984,.2846708,-.2866982,-.5511052,-.170418,.2179174,.2564587,.5180803,.6910438,.3379764,-.1922541],[-.5057637,-.4140994,-.1803916,.3626791,.2354589,.3784666,-.2612315,-.239648,.1853817,-.2828169,-.1243967,.1191474,-.294273,-.3372186,.3462363,-.4633998],[.2003251,-.1584776,.3993886,.3581323,-.0896179,.1526729,.4926993,.3869845,-.0942894,.0015341,-.3261655,-.3015442,-.5435547,.6034236,-.0861439,.0300953],[.2239145,-.5165323,.0584016,-.3622855,-.139905,-.3248562,.2445828,.6153478,-.2675635,.1652654,.0971594,.1983513,.0577617,.3934866,.3975446,.165279],[.1138764,-.2783597,.5555281,-.0473025,-.3111724,.1060257,.2330748,.0393814,.0404737,-.3770486,-.0539911,.345269,-.6990181,.2460767,-.3240661,.1956569],[-.0427859,-.2278643,-.023667,.137155,.2968279,-.1797162,.131094,.1302736,-.2858223,.1296486,-.087761,-.5329368,-.2962508,-.4666051,-.5386671,-.3712419],[.3097399,.177901,-.563242,.1946434,-.4302371,-.342199,.1713282,.0043204,-.0252804,.6294338,-.3313255,-.0579899,.4048087,.4062572,-.0267969,-.2494391],[.0532469,-.2662594,-.1385995,-.2736761,.2680438,.0846191,-.1945556,.1442862,-.2730046,-.2075973,.15357,.5881633,-.0344827,.1962773,-.3087847,.1876945],[.1800933,-.0943454,-.0777508,.1263184,-.1061916,-.4070509,.3789635,.4099005,.3047625,.1684146,-.2723974,-.173809,-.3466026,-.2906909,-.4449969,-.4007119],[-.0400703,-.2250956,-.3716345,-.0249385,-.1317085,.0394093,.1582031,-.3480701,.0700823,-.3386887,.3680655,.0670229,.4883227,.4161688,-.3352478,-.3328855],[-.0489032,.1142103,-.4008039,-.5343679,-.1348923,.077321,-.3248108,.0747103,.3808951,-.055959,-.0934552,-.3669278,.0583318,.4452307,-.158537,-.4556858],[-.0512593,.1712196,-.4969862,-.6093284,-.2608683,-.0395972,-.0849619,.2230155,.0545439,-.1214494,.4877384,.254238,.09178,-.1054814,-.4869846,.0452581],[-.1435541,.1778848,-.1330471,-.1539806,-.3190446,.4105016,.246298,.1601529,.2064793,-.052871,.4034169,.1727905,-.0673229,.0356469,-.2776345,-.4713416],[-.1570103,-.2274476,.1434692,-.354652,-.0763391,.1218803,.4268754,-.4179727,-.1396325,.1463143,.0825188,.3928773,.5381228,.0072509,-.0717408,-.1860959],[.0674348,-.1230902,.2078765,.3572557,.007783,.2816751,-.3050915,-.5281321,-.3473143,-.0877413,.111999,-.3520179,-.0495522,.1435386,.1772249,.3153977],[-.5016136,-.2451913,-.1661591,-.0915667,.1872156,-.0307002,-.0126386,-.0914345,.4001814,.04209,-.2435657,-.1789631,-.6512251,-.374293,.1225667,.0693135],[-.1026272,-.3094637,.3406322,-.3582732,.1782477,-.2183793,.2144254,.1611611,.2061702,.5253812,-.4678075,.5123736,.165818,-.335679,-.0775415,-.2087951],[-.1982129,.3835625,.3658635,.1771556,.4134743,-.2884683,-.3738438,.011987,-.5682857,-.16072,.3594225,-.2305684,-.3307122,-.4195373,.4476801,.4334666],[-.0025875,.5703148,-.2101298,.19139,.0261669,.4392651,.4233295,.3818197,-.0420559,-.0542725,-.0434122,.3835808,.3449437,-.1507584,-.313923,.0670997],[.4020331,.3198742,-.0059405,.3020761,-.4765848,-.26041,.2707452,.1240322,-.7121089,-.3909322,-.1183045,-.2285783,-.2353112,.5396632,.3646653,.1176096],[.4326269,.5812755,.0880905,-.5008763,.507575,-.0520521,-.17337,.121765,-.3337127,-.2468876,.1188737,.4823656,-.0151964,.1564057,.1050332,.0971846],[.2166407,.3472884,-.5225362,-.2306978,.3477879,-.0953806,.355261,.1576973,-.1384482,-6548e-7,-.0146804,-.4123458,-.1511807,.2143057,.569292,-.1863516],[-.1883041,-.2747732,.4391852,-.401201,-.1707352,-.2991413,.0433139,.0981788,-.5242727,.3684827,-.1994674,.1541578,.1407484,.5754775,.0788017,-.2770056],[-.2676199,.1652897,.0886097,-.3615036,-.4438245,-.094109,.5282219,.4636076,.3034789,-.2897024,.2738048,-.113045,-.3993581,-.3226433,.4065824,.0054288],[.1395164,.3990564,.0385789,.0168961,-.4542142,.2088327,.2964294,-.4607608,.4017231,.1250064,.0796739,.1949572,.3741626,-.4903731,-.298507,-.0781851]],"2/down0":[[.423616,.254439,.2391138,-.4219473,-.2541576,-.3291362,-.1323271,.3123045,-.1092332,-.0684511,.2564032,-.1279896,-.1782075,-.3831336,-.2247715,.1190923,.1993781,-.2014165,.080563,-.0390356,.2360273,.1300001,-.2028957,.0351194,.3764596,.0148355,-.1231399,-.1584646,-.0728853,.3846603,.138641,.0649911],[-.19967,-.0832584,-.2617869,.1570947,.1373594,.2250966,.0082042,-.0117008,.0847315,-.3044306,-.2751795,-.1358896,1078e-7,-.0653689,-.2021561,.2843454,-.1179175,-.1886107,-.0146008,-.078695,-.0590969,.2651676,-.2397775,-.0771156,.2715309,.1092571,-.3356911,.0135193,.0648873,.0966819,.0772062,-.0067795],[-.4304327,-.1318689,-.3550033,.4155752,-.0628479,.2929352,-.0098509,.1156005,.0730961,-.2860836,.2817981,-.0410977,.0391151,-.4004999,.3078242,.0441569,.4330657,.3515721,-.1379922,.2137926,.3825192,.0877099,-.10478,-.0930608,.2574197,-.1351282,-.0416515,-.1972492,.2234413,.0166878,.1695468,-.0940424],[-.0479877,.187707,.4293239,.111894,-.3068513,-.2339168,.1673766,.1328694,-.109818,-.4612715,-.3654734,-.1703759,.1704845,.0354332,.3200606,-.3200855,-.1777943,-.0924985,.104478,-.0454986,-.1451892,-.0516371,.2392712,-.1768217,.224249,.2532872,-.2287713,-.2892925,.1290405,.0972936,.302565,-.3703554],[-.2104557,-.1174646,-.2962629,.0463163,.2349149,.2102432,-.4106614,.1389716,.4066227,-.1053956,.3388832,.2003074,-.1768992,-.2658797,.3270926,.2362057,-.2346961,-.3929838,-.0399379,-.1345495,.2657371,-.4186357,.0135039,-.1656982,-.2564046,.1032091,.3110936,.2364715,.1295021,-.2010669,.2870763,.1788888],[.1702308,-.0933326,.0771579,.1573528,-.2406113,-.0588594,.2521925,.4407689,.5803175,-.1981526,.1613785,.1919632,-.4215472,.2922037,.0575914,-.330363,.0349484,.3865688,.3912844,-.447876,.0261663,.1940003,-.209429,.384281,.0378337,.2614588,-.1027176,.0307095,-.1280871,-.1658405,.1650906,-.0925376],[.123859,.2308321,-.193703,.0965702,-.3347061,.2136442,.1829899,.0918027,.1521916,.1284942,-.1084937,-.6015493,.0911085,-.2459427,.11822,-.3441453,-.2074373,.2199624,-.1356311,.0240824,-.1274745,-.2483748,-.0504835,.1476649,.1173179,.240561,.4604207,.4175501,-.3006901,.3047128,-.1062262,-.2808622],[-.3693265,.094815,-.1258534,.0178639,.0721662,.1556649,-.0403149,.3817179,.1041715,-.1635435,-.2791016,.4673085,-.4345098,-.2768794,-.1166693,.1142495,-.2159851,-.182267,.2280022,-.3694186,.185742,.0507601,-.0498071,-.0153217,-.1217197,-.0801453,.3324041,.2982485,.0462057,-.1370372,-.1986629,-.3910769],[-.017559,-.238252,.4647485,.2281914,-.1199829,-.0481116,.2203457,.1410332,-.3648557,-.4815275,.3947561,.208131,-.1769796,-.179625,-.1925124,-.1560158,.3443318,-.0534308,.0779353,-.301947,-.1403355,.2198182,-.1792954,-.1076815,.1524927,.1062629,.1486738,.1384655,.1280913,-.1439284,-.0875164,.1140391],[-.4006634,-.2008864,.2259787,.0892332,.2201224,-.3583921,.0496582,-.2904729,.1783379,.3921111,.0197155,-.098798,.1046071,-.0986141,-.1805303,.24145,-.0795859,.1288176,.1213975,-.012132,-.0209392,-.1380035,-.026179,.0387689,.4566482,.3510069,-.072254,.3644638,.0316075,-.2491041,-.117542,-.2225955],[-.2366263,-.5131211,.2765166,-.0404287,.2370604,-.1235482,.1729278,-.3072309,-.2099029,-.0729666,-.2334159,-.1034738,.2704928,-.1228831,.0029258,.1618108,.035157,.1062015,-.1823881,.2742889,-.1010885,-.2274481,-.0875386,-.0111363,-.1462794,-.2881298,-.0993941,-.430651,.0211034,.3396743,-.2090931,.2660052],[-.3563573,.0991736,465e-7,.0016527,-.1368297,.1959577,.0880709,.0116502,-.4136413,.1763439,-.1732798,.4110588,-.0347718,.0339639,-.2530269,.0481565,.2298408,-.1554147,-.37396,.1786409,-.0433659,.4767908,-.0916177,-.2699901,.0412094,.0551486,.1873169,-.1205975,.1394276,.0985925,-.4478041,.1546782],[.0482311,.3531335,-.0860253,.0399183,-.0408823,-.4512693,-.0332562,.0431415,.1084186,.3078013,.0827756,.3635818,-.2791921,-.1408523,.1567512,.1229869,.0506156,-.4078231,-.2007492,-.1210243,-.16267,-.0416121,-.4136446,.4456779,.0449659,-.0370207,-.1171461,.0069155,-.0566369,-.0773162,.0219073,-.3695995],[.159149,-.0092976,.1767112,-.1840759,-.2192177,-.0901185,-.5107042,-.0497605,.0471501,-.1494212,-.0723952,.081772,-.3971245,-.2290736,.1946333,-.299384,.0516136,-.4187715,-.3203966,-.2032231,.3699462,-.0615345,-.1843409,.3607511,-.2764026,-.1636932,-.1839857,.4633114,.1915121,-.4023027,.1840253,.3137088],[-.2396701,.1203329,.1815245,-.2380164,-.3282935,-.2484586,-.4524097,.2775116,-.1589103,-.3269603,-.2183328,-.2491551,-.3839426,.1246278,-.2393307,.2552031,.3878753,-.0670265,.1067501,-.1772396,-.1874556,.163221,.3017542,-.1399076,.0189063,.1395502,-.2475511,-.0745038,-.5166146,-.4364203,-.0044473,.300426],[-.1748154,-.2612889,.0156307,-.4007582,-.234881,-.4859417,.1662256,.2049518,-.0210289,.2844864,.1219433,-.3873399,.1707247,-.1181237,-.1282222,-.1009409,.2796294,.150946,-.3440118,.2464305,.3627048,-.1196574,-.3752056,.3959261,.0035452,-.0957212,-.0404246,.1900701,.1922732,-.0838611,-.2351154,.2887697]]};var Uf=new Map;for(let[n,t]of Object.entries(Ff))if(n!=="embed"){if(!/^[0-2]\/[QKV]$/.test(n)){Uf.set(n,t);continue}for(let e=0;e<4;e++)Uf.set(n+e,t.slice(4*e,4*e+4))}var X8=n=>z0.indexOf(n.toLowerCase()),qn=(n,t)=>Array.from({length:n},(e,i)=>t(i)),Fn=(n,t)=>n.reduce((e,i,s)=>e+i*t[s],0),Hh=(n,t)=>n.map((e,i)=>e+t[i]);function bo(n){let t=Math.max(...n),e=n.map(s=>Math.exp(s-t)),i=e.reduce((s,r)=>s+r);return e.map(s=>s/i)}function q8(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}var Nf=new Map;function Gh(n,t,e,i){if(i?.checkpoint==="Trained"){let r=Uf.get(e);if(r?.length===t&&r[0].length===n.length)return r}let s=[e,n.length,t].join("/");if(!Nf.has(s)){let r=q8([...s].reduce((o,a)=>Math.imul(31,o)+a.charCodeAt(0),17));Nf.set(s,qn(t,()=>n.map(()=>(r()-.5)*Math.sqrt(12/n.length))))}return Nf.get(s)}function T2(n,t,e,i){return Gh(n,t,e,i).map(s=>Fn(s,n))}function _o(n,t){let e=n.reduce((o,a)=>o+a)/n.length,i=Fn(n,n)/n.length,s=i-e*e,r=t==="LayerNorm";return{mean:e,variance:s,rms:Math.sqrt(i),output:n.map(o=>(o-(r?e:0))/Math.sqrt((r?s:i)+1e-5))}}function hi(n,t){return qn(n/2,e=>t/1e4**(2*e/n))}function Y8(n,t){let e=hi(n.length,t);return n.map((i,s)=>{let r=e[Math.floor(s/2)];return i*Math.cos(r)+(s%2?1:-1)*n[s^1]*Math.sin(r)})}var Wh={checkpoint:"Trained",architecture:"Decoder",source:"A distant signal",attention:"MHA",position:"RoPE",norm:"RMSNorm",mlp:"SwiGLU",mask:"Causal",layout:"Dense",precision:"FP32",temperature:1};function zf(n,t=Wh){let e=X8(n);return e>=0&&t.checkpoint==="Trained"?Ff.embed[e].slice():T2([1],16,"token/"+(z0[e]??n))}function Xh(n,t={},e=null){let i={...Wh,...t},s=Ki(i.mask),r=n.match(/[\p{L}\p{N}]+|[^\s]/gu)||[],o=r.length?r.slice(-16):["\u2205"],a=r.length,l=w2.slice(),c=o.map(E=>zf(E,i)),h=o.map((E,M)=>{let w=hi(16,M);return qn(16,A=>i.position==="Sinusoidal"?Math.sin(w[Math.floor(A/2)]+A%2*Math.PI/2):0)}),f=c.map((E,M)=>Hh(E,h[M])),u=f,d=i.attention==="MLA",m={GQA:2,MQA:1}[i.attention]||4,g=i.architecture!=="Encoder"&&e&&JSON.stringify(e.cfg)===JSON.stringify(i)&&e.tokens.length===o.length-1&&e.tokens.every((E,M)=>o[M]===E)?e.tokens.length:0,x=i.architecture==="Encoder",p=i.architecture==="Encoder\u2013decoder"?g?e.encoder:Xh(i.source,{...i,architecture:"Encoder",mask:"Full",precision:"FP32",temperature:1,layout:"Dense"}):null,_=qn(3,E=>{let M=(x?"source/":"")+E+"/",w=(O,k,z)=>T2(O,k,M+z,i),A=(O,k)=>i.position==="RoPE"?Y8(O,k):O,R=e?.layers[E],C=M2(o.length,d?4:m*8,i,g?R.store:null),P=u.map((O,k)=>{let z=k<g?R.cache[k].pre:_o(O,i.norm),H=k<g?R.cache[k].q0:qn(4,X=>w(z.output,4,"Q"+X)),q=k<g&&!d?R.cache[k].k0:d?null:qn(m,X=>w(z.output,4,"K"+X)),it=R?.cache[k]?.payload;k>=g&&(it=d?w(z.output,4,"latent"):[...q.flatMap(X=>A(X,k)),...qn(m,X=>w(z.output,4,"V"+X)).flat()],S2(C,k,it));let{values:ht}=U0(C,k),$=d?ht:null,ot=d?qn(m,X=>w($,4,"K"+X)):q;return{pre:z,payload:it,latent:$,q0:H,k0:ot,Q:H.map(X=>A(X,k)),K:qn(m,X=>d?A(ot[X],k):ht.slice(X*4,X*4+4)),V:qn(m,X=>d?w($,4,"V"+X):ht.slice((m+X)*4,(m+X+1)*4))}}),I=p?g?R.memory:p.context.map(O=>({K:qn(4,k=>w(O,4,"crossK"+k)),V:qn(4,k=>w(O,4,"crossV"+k))})):null,D=P.map(({Q:O},k)=>{if(k<g){let It=R.rows[k];return{...It,heads:It.heads.map(B=>({...B,scores:[...B.scores,-1/0],weights:[...B.weights,0]}))}}let z=O.map((It,B)=>{let Jt=Math.floor(B*m/4),Ct=P.map(({K:ie},vt)=>!x&&!_2(s,k,vt)?-1/0:Fn(It,ie[Jt])/2),Tt=bo(Ct),Et=qn(4,ie=>Tt.reduce((vt,Vt,Re)=>vt+Vt*P[Re].V[Jt][ie],0));return{group:Jt,scores:Ct,weights:Tt,value:Et}}),H=w(z.flatMap(It=>It.value),16,"O"),q=Hh(u[k],H),it=q,ht=null;if(I){let It=_o(q,i.norm),B=qn(4,Ct=>{let Tt=w(It.output,4,"crossQ"+Ct),Et=I.map(Vt=>Fn(Tt,Vt.K[Ct])/2),ie=bo(Et),vt=qn(4,Vt=>ie.reduce((Re,j,F)=>Re+j*I[F].V[Ct][Vt],0));return{q:Tt,scores:Et,weights:ie,value:vt}}),Jt=w(B.flatMap(Ct=>Ct.value),16,"crossO");ht={pre:It,heads:B,update:Jt},it=Hh(q,Jt)}let $=_o(it,i.norm),ot=i.mlp==="MoE"?bo(w($.output,4,"router")):[1],X=ot.indexOf(Math.max(...ot)),G=w($.output,32,"gate"+X),tt=w($.output,32,"up"+X),gt=G.map((It,B)=>It/(1+Math.exp(-It))*tt[B]),lt=Gh(gt,16,M+"down"+X,i),Dt=lt.map(It=>Fn(It,gt)*ot[X]);return{heads:z,attention:H,selfResidual:q,cross:ht,residual:it,post:$,routing:ot,expert:X,gate:G,up:tt,product:gt,downWeights:lt,down:Dt,output:Hh(it,Dt)}});return u=D.map(O=>O.output),{cache:P,rows:D,store:C,memory:I}});if(x)return{tokens:o,tokenCount:a,embeddings:c,offsets:h,input:f,cfg:i,layers:_,groups:m,reuse:g,context:u.map(E=>_o(E,i.norm).output)};let y=_o(u.at(-1),i.norm),v=Gh(y.output,l.length,"unembed",i),b=v.map(E=>Fn(E,y.output)),{ranking:S,probabilities:T}=B0({vocab:l,logits:b},i.temperature);return{tokens:o,tokenCount:a,encoder:p,embeddings:c,offsets:h,vocab:l,cfg:i,input:f,layers:_,final:y,unembedding:v,logits:b,probabilities:T,ranking:S,groups:m,reuse:g}}function B0({vocab:n,logits:t},e=1){if(!(e>0&&Number.isFinite(e)))throw RangeError("Invalid temperature");let i=bo(t.map(r=>r/e)),s=n.map((r,o)=>({token:r,p:i[o],logit:t[o]})).sort((r,o)=>o.p-r.p);return{probabilities:i,ranking:s}}function qh(n,t=Math.random()){if(!Number.isFinite(t)||t<0||t>=1)throw RangeError("A draw must lie in [0, 1)");let e=n.ranking,i=0;for(let[s,r]of e.entries()){let o=s===e.length-1?1:Math.min(1,i+r.p);if(t<o)return{rank:s,...r,low:i,high:o,r:t,ranking:e};i=o}}function Yh(n,t=-1){let e=n.product.map((i,s)=>Math.abs(i*(n.downWeights[t]?.[s]??1)));return e.indexOf(Math.max(...e))}function E2(n,t,e,i,s){let r=n.layers[t].cache[e],o=i==="Latent",a=!!r.latent&&(i==="K"||i==="V"),l=a?r.latent:r.pre.output,c=Math.floor(s/4),h=s%4,f=(n.cfg.architecture==="Encoder"?"source/":"")+t+"/",u=Gh(l,4,f+(o?"latent":i+c),n.cfg),d=u[h].map((b,S)=>l[S]*b),m=d.reduce((b,S)=>b+S,0),g=(i==="Q"||i==="K")&&n.cfg.position==="RoPE",x=g?hi(4,e)[Math.floor(h/2)]:null,p=g?Fn(l,u[h^1]):null,_=g?m*Math.cos(x)+(h%2?1:-1)*p*Math.sin(x):m,y=o||!a&&i!=="Q",v=o?r.latent[h]:r[i][c][h];return{input:l,weights:u[h],terms:d,direct:m,angle:x,mate:p,before:_,value:v,group:c,d:h,reconstructed:a,storage:y?n.cfg.precision:null}}var K8=new rt("#3effdd"),Z8=new rt("#ff547f"),Zi=-14.37,Kh=.136,Zh=n=>Math.min(.65,4.8/n);function jh(n,t,e=0,i=Zh(n.tokens.length)){let s=i*.384,r=Math.max(1e-10,...n.embeddings.flat().map(Math.abs));return n.embeddings.map((o,a)=>{let l=t(a),c=(d,m)=>new N(Zi-.003,d+e,l+m),h=o.map((d,m)=>{let g=(3.5-m%8)*Kh,x=m<8?-1:1,p=c(g,x*.5*s);return{value:d,d:m,token:a,p,energy:Math.abs(d)/r,paint:d<0?Z8:K8,box:new ue().setFromCenterAndSize(p,new N(.006,.13,s*.96)),caption:n.tokens[a]+" \xB7 E"+(m+1)+" \xB7 "+d.toFixed(5),section:"Input",l:0,head:0,key:m}}),f=new ue().setFromCenterAndSize(c(0,0),new N(.006,8*Kh,2*s));function u(d){let m=Math.floor((4*Kh-(d.y-e))/Kh),g=d.z<l?0:8;return m<0||m>=8?null:h[m+g]}return{center:l,span:i,pitch:s,cells:h,box:f,caption:"",resolve:u,y0:e}})}function Jh(n,t){let{center:e,span:i,pitch:s,cells:r,y0:o=0}=n,a=i*.5,l=Math.min(a*.38,.094),c=new rt("#56e8d7"),h=(x,p,_)=>new N(x,p+o,_+e);function f(x,p){let _=.722-p,y=a-p,v=l-p*(2-Math.SQRT2);return[[_,y-v],[_-v,y],[-_+v,y],[-_,y-v],[-_,-y+v],[-_+v,-y],[_-v,-y],[_,-y+v]].map(([b,S])=>h(x,b,S))}let u=Math.min(.045,a*.16),m=[Zi,Zi+.073,-11.704,-11.63].map((x,p)=>f(x,p===0||p===3?u:0)),g=x=>[x.z-e,x.y-o];for(let x=0;x<3;x++){let p=m[x],_=m[x+1];for(let y=0;y<8;y++){let v=(y+1)%8,b=y%2===0||x!==1?8:y===1||y===5?5:4,S=[p[y],p[v],_[v],_[y]],T=S.map(E=>[E.x+13,b===4?E.z-e:E.y-o,a,b]);t(S,T,c)}}for(let x of[0,3]){let p=x===0?m[x].slice().reverse():m[x];t(p,p.map(_=>[...g(_),a,6]),c)}for(let{p:x,energy:p,paint:_}of r){let y=[[-1,-1],[-1,1],[1,1],[1,-1]];t(y.map(([v,b])=>new N(x.x,x.y+v*.061,x.z+b*s*.49)),y.map(([v,b])=>[b,v,p,7]),_)}}var V0=(...n)=>new N(...n);function wa(n,t){return(n-(t-1)/2)*Math.min(.94,6/t)}function Of(n,t){let e=t<625;return{left:n>850&&t>540?168:46,right:n-48,top:e?t<472?67:112:n<=760?192:118,bottom:t-(t<472?142:e?186:207)}}function A2(n,t,e,i,s=!1){let{left:r,right:o,top:a,bottom:l}=Of(n,t),c=s?wa(i,e):0,h=s?Zh(e)*.62:wa(e-1,e)+Zh(e)*.5,f=s?V0(-1,.079,.081):V0(-1,.728,.277);f.normalize();let u=V0(0,1,0).cross(f).normalize(),d=f.clone().cross(u),m=V0(s?Zi:-13,0,c),g=-1/0,x=[];for(let S of[Zi-.009,s?Zi+.09:-11.63])for(let T of[-.725,.725])for(let E of[-h,h]){let M=V0(S,T,E+c).sub(m),w=M.dot(f);g=Math.max(g,w),x.push([M.dot(u),M.dot(d),w])}let p=.5*t/Math.tan(21*Math.PI/180);function _(S,T,E){let M=Math.max(...x.map(A=>A[S]+A[2]*(E/p))),w=Math.min(...x.map(A=>A[S]+A[2]*(T/p)));return{min:(M-w)*p/Math.max(E-T,32),center:A=>(M+w-(T+E)*A/p)*.5}}let y=_(0,r-n/2,o-n/2),v=_(1,t/2-l,t/2-a),b=Math.max(g+.7,y.min,v.min)*(s?1.026:1.041);return{position:m.addScaledVector(u,y.center(b)).addScaledVector(d,v.center(b)),offset:f.multiplyScalar(b)}}var Mr={x:-10.904,y:1.812},Bf="#54ffd8",C2="#d09bff",R2=["#41e9fe","#69d4ff","#84b3ff","#bc9bff","#f392ec","#ff9eb2","#ffbe79","#faeb83"],H0=n=>n==="RoPE"?2:n==="Sinusoidal"?8:0,Hf=(n,t)=>t===2?n===0?.663:.351:.69-n*.079;function Gf(n,t,e){let i=hi(n,t)[e];return{theta:i,sin:Math.sin(i),cos:Math.cos(i)}}function Vf(n,t,e,i,s=1,r=new N){let o=Hf(e,n),{cos:a,sin:l}=Gf(2*n,t*s,e);return r.set(Mr.x+o*a,Mr.y+o*l,i)}function P2(n,{path:t,box:e,led:i,orb:s,zone:r,glow:o}){let a=n.cfg.position,l=n.tokens.length,c=H0(a),{x:h,y:f}=Mr,u=y=>wa(y,l),d=y=>new N(h,f,y),m="#19283f",g="#3b5b7e",x="#6f9abf",p=(y,v,b,S)=>{t(T=>new N(h+v*Math.cos(2*Math.PI*T),f+v*Math.sin(2*Math.PI*T),y),48,b,S)};e(h,f,0,.076,.076,6.78,m);for(let y of[-1,1])e(h,f,3.34*y,.56,.574,.354,m),e(h,f,3.163*y,.435,.436,.095,g),i(h,f,3.103*y,.312,.316,.045,c?Bf:x),p(y*3.134,.332,.029,x),p(y*3.191,.383,.016,g);let _=c===2?.08:.032;for(let y=0;y<l;y++){let v=d(u(y));if(s(h,f,u(y),c?.061:.087,c?x:g),c===2&&(p(u(y),.685,.013,g),p(u(y),.33,.01,m)),!c){r("Position",0,h,f,u(y),.242,.242,.23,0,y,n.tokens[y]+" \xB7 Position disabled");continue}for(let b=0;b<c;b++){let S=Vf(c,y,b,u(y)),T=c===2?b===0?Bf:C2:R2[b],E=new rt(T);if(s(S.x,S.y,S.z,_,T),c===2)t(P=>v.clone().lerp(S,P),1,.024,E.clone().multiplyScalar(.64)),o(S.x,S.y,S.z,.54,E);else{let P=Vf(c,y,b,u(y)).lerp(v,.105);t(I=>P.clone().lerp(S,I),1,.015,E.clone().multiplyScalar(.39))}let M=hi(2*c,y)[b],w=n.tokens[y]+" \xB7 Pair "+(b+1)+" \xB7 "+M.toFixed(5)+" rad",A=c===2?.103:.039,R=new Qn(S,A),C=new N;r("Position",0,S.x,S.y,S.z,2*A,2*A,2*A,0,y,w,-1,{rotor:b},P=>P.intersectSphere(R,C)?C.distanceTo(P.origin):1/0)}}if(!(l<2))for(let y=0;y<c;y++){let v=c===2?y===0?Bf:C2:R2[y],b=c===2?.95:y<2?.74:.48,S=Math.max(3,Math.ceil(hi(2*c,l-1)[y]*11/(l-1)))*(l-1);t(T=>Vf(c,(l-1)*T,y,u((l-1)*T)),S,c===2?.04:.019,new rt(v).multiplyScalar(b))}}var G0=-10.75,W0=2.99,I2=new rt("#54ffd8"),j8=new rt("#d09bff"),J8=new rt("#ff699a"),$8=new rt("#8cdfff");function X0(n,t){let e=n>6?Math.ceil(n/2):n,i=Math.min(2.01,6.96/e),s=i*.44,r=Math.floor(t/e),o=i*(t%e-(Math.min(e,n-r*e)-1)/2),a=.51+s+r*(i+.28);return{x:o,y:a,r:s,pitch:i}}var Wf=(n,t)=>n*(t?.39:.71),Xf=(n,t)=>n*(.43+.25*t);function L2({step:n,phase:t},e,i,s=0,r=0){let{slots:o,offsets:a,position:l}=e,c=H0(l),h=l==="RoPE";if(n.source||!c||t<=0||t>=1||n.section!==(h?"KV cache":"Position"))return s;let f=o.length,u=s*gn,d=r>0;for(let m=n.skip;m<f;m++){let g=h?(m+1-n.skip)/(f-n.skip):1,x=Math.min(1,t/g),p=Math.max(0,Math.min(1,x*10,(1-t)*10,1-(t-g)*10));if(!p)continue;let _=d?X0(f,m):null,y=!h&&d;for(let v=0;v<(y?16:c);v++){let b=y?a[m][v]:m/1e4**(v/c),S=y?v*Math.PI/8:b,T=y?b<0?J8:I2:h?v?j8:I2:$8,E=y?.38:Math.min(.31,1.32/(.2+S));for(let M=0;M<Ze;M++){let w=M/(Ze-1),A=x-w*E;if(A<0)break;let R=y?S:A*S,C=d?h?Wf(_.r,v):Xf(_.r,b)*A:Hf(v,c),P=C*Math.cos(R),I=C*Math.sin(R);d?(i[u++]=G0-(h?.193+v*.04:.182)*r,i[u++]=W0+(_.y+I)*r,i[u++]=(_.x+P)*r):(i[u++]=Mr.x+P,i[u++]=Mr.y+I,i[u++]=o[m].center);let D=h?.56:y?.29:.25,O=p*(1-.91*w)**2*(h?1.24:.57)*(d?r:1);i[u++]=-8,i[u++]=D*(1-.42*w),i[u++]=A,i[u++]=b,i[u++]=T.r*O,i[u++]=T.g*O,i[u++]=T.b*O,i[u++]=m,i[u++]=v,i[u++]=h?13:y?15:14}}}if(u>i.length)throw new Error("Position pulse capacity exceeded");return u/gn}function D2(n,t,e,i){let{x:s,y:r,r:o,pitch:a}=X0(e,i),{top:l,bottom:c,left:h,right:f}=Of(n,t),u=t*.5/Math.tan(21*Math.PI/180),d=Math.max(.53,u*Math.max(a*.99/Math.max(32,f-h),(2*o+.29)/Math.max(32,c-l))*1.055),m=(f+h-n)*d/(2*u),g=(c+l-t)*d/(2*u);return{position:new N(G0,W0+r-.112+g,s-m),offset:new N(-d-.26,0,0)}}var qf=.29,ui=12.02,$h=6.14,vs=n=>qf*(n-7.5),ji=(n,t)=>(n-(t-1)/2)*$h/t;function Zs(n,t){let e=n.ranking[t],i=n.unembedding[n.vocab.indexOf(e.token)],s=n.final.output,r=i.map((h,f)=>h*s[f]),o=n.logits.map(h=>h/n.cfg.temperature),a=Math.max(...o),l=o.reduce((h,f)=>h+Math.exp(f-a),0),c=e.logit/n.cfg.temperature-a;return{item:e,weights:i,state:s,products:r,max:a,total:l,shifted:c,numerator:Math.exp(c)}}function k2(n){let t=n.ranking.length,e=$h/t,i=16*qf,s=new ue().setFromCenterAndSize(new N(ui,0,0),new N(.028,i,$h)),r=n.ranking.map((o,a)=>{let{item:l,products:c}=Zs(n,a);return c.map((h,f)=>({section:"Output",l:2,head:0,token:n.tokens.length-1,rank:a,key:{rank:a,channel:f},box:new ue().setFromCenterAndSize(new N(ui,vs(f),ji(a,t)),new N(.026,.226,e*.82)),caption:l.token+" \xB7 C"+(f+1)+" \xB7 "+h.toFixed(5)}))});return{box:s,caption:"",resolve(o){let a=(o.z+$h*.5)/e,l=(o.y+i*.5)/qf,c=Math.floor(a),h=Math.floor(l);return Math.abs(a-c-.5)>.459||Math.abs(l-h-.5)>.459?null:r[c]?.[h]??null}}}function Qh(n){let t=n.ranking.length,e=n.ranking.map((s,r)=>Zs(n,r).products),i=Math.max(1e-12,...e.flat().map(Math.abs));return e.flatMap((s,r)=>s.map((o,a)=>{let l=Math.abs(o)/i;return{value:o,rank:r,d:a,y:vs(a),z:ji(r,t),fraction:l,threshold:Math.cos(Math.PI*l)}}))}var Ta=8.56,Sr=2.765,Yf=n=>.322/Math.max(1e-10,...n.logits.map(Math.abs));function F2(n,t,e=null){let i=n>900||t<=680&&n>600||t<=460,s=t<=680,r=n>850&&!s?162:52,o=n-(i?n*.08+(s?n<=600?157:188:212):52),a=s?n<601&&t>460?130:78:n<761?188:116,l=t-(i?s?119:154:s?205:242),c=Math.min(Math.max(132,o-r)/7.82,Math.max(91,l-a)/6.82);if(e){let f=Math.min(202,Math.max(96,Math.min((o-r)/1.78,(l-a)/1.48))),u=t/(2*Math.tan(21*Math.PI/180)*f);return{target:[ui-.061,Ta+vs(e.channel)+(a+l-t)/2/f,ji(e.rank,19)+(n-o-r)*.5/f],offset:[-u,.001,.001]}}let h=t/(2*Math.tan(21*Math.PI/180)*c);return{target:[ui,Ta+.21+((a+l)/2-t/2)/c,(n/2-(o+r)/2)/c],offset:[-h,h*.064,h*.108]}}function N2(n,t,e){let{box:i,hit:s}=t,r="#132039",o="#344264",a="#bfddff",l="#ffd38c",c="#bc91ff",h="#60ffdc",f="#fdab4e",u="#b281ff";i(0,.13,-.119,7.24,6.14,.228,r),i(0,0,.003,6.22,4.692,.041,"#0b1427");for(let x of[-1,1]){i(x*3.63,.13,-.078,.137,6.18,.298,o),i(x*3.648,.13,.077,.029,5.83,.021,l,!0),i(0,.13+x*3.07,-.053,7.43,.086,.288,o),i(0,.13+x*3.077,.098,7.03,.014,.013,l,!0);for(let p of[-2.71,2.97])i(x*3.55,p,.067,.16,.42,.125,o),i(x*3.55,p,.138,.086,.177,.016,f,!0)}let d=(x,p,_)=>({section:"Output",rank:x,key:{rank:x,channel:p},head:0,l:2,token:n.tokens.length-1,caption:_}),m=Yf(n);n.ranking.forEach((x,p)=>{let{products:_}=Zs(n,p),y=ji(p,n.ranking.length);for(let[M,w]of _.entries())s(y,vs(M),.305,.277,d(p,M,x.token+" \xB7 C"+(M+1)+" \xB7 "+w.toFixed(5)),.061,.048);let v=m*Math.abs(x.logit),b=x.logit>=0?f:u,S=Sr+Math.sign(x.logit)*v*.5;i(y,Sr,0,.296,.018,.09,a,!0),v>1e-4&&(i(y,S,.05,.177,v,.094,new rt(b).multiplyScalar(.67),!0),i(y,2*S-Sr,.061,.215,.034,.138,b,!0)),e(String(p+1),l,y,-2.522,.024,.258,.213);let T=_.map(Math.abs),E=d(p,T.indexOf(Math.max(...T)),x.token+" \xB7 Rank "+(p+1));s(y,2.767,.301,.676,E,.033,.23),s(y,-2.526,.305,.278,E,.016,.1)});let g=Math.max(...n.final.output.map(Math.abs),1e-10);n.final.output.forEach((x,p)=>{let _=vs(p);e(String(p+1),l,-3.334,_,.023,.258,.213);let y=Math.abs(x)*.282/g;y>1e-4&&i(3.17+y*.5,_,.044,y,.12,.051,x<0?c:h,!0),s(-3.335,_,.306,.278,d(0,p,n.ranking[0].token+" \xB7 C"+(p+1)),.017,.1),s(3.306,_,.361,.278,d(0,p,"C"+(p+1)+" \xB7 state "+x.toFixed(5)),.04,.13)}),e("C",a,-3.335,2.752,.024,.269,.237),e("h",h,3.335,2.752,.024,.269,.237),e("RANK",l,-3.33,-2.526,.023,.38,.201),e("LOGITS",l,-2.09,-2.782,.024,1.04,.231),e("+ ADD",l,0,-2.782,.024,.956,.231),e("\u2212 SUBTRACT",c,2.08,-2.782,.024,1.62,.231)}function U2({fly:n,outline:t,inspect:e}){let i=p=>document.getElementById(p),s=i("wallToken"),r=i("wallChannel"),o=i("focusTerm"),a=i("inspectTerm"),l=null,c=!1,h=()=>({rank:Math.max(0,s.selectedIndex),channel:Math.max(0,r.selectedIndex)});function f(){return F2(innerWidth,innerHeight,c?h():null)}function u(p=!1,_=!1){if(!l)return;let{rank:y,channel:v}=h(),{item:b,weights:S,state:T,products:E}=Zs(l,y),M=S[v].toPrecision(4)+" \xD7 "+T[v].toPrecision(4)+" = "+E[v].toPrecision(4);a.textContent=E[v].toFixed(4)+" \u2197",a.title=M,a.setAttribute("aria-label","Inspect "+b.token+", channel "+(v+1)+", "+M),o.textContent=c?"Fit wall":"Zoom",o.setAttribute("aria-pressed",String(c)),o.setAttribute("aria-label",c?"Fit the projection wall":"Zoom on the selected term"),o.title=o.getAttribute("aria-label")+" \xB7 Z",t(y,v),p&&n(f(),_)}function d(p,_,y=c,v=!1){l&&(s.selectedIndex=Math.min(l.ranking.length-1,Math.max(0,p)),r.selectedIndex=Math.min(15,Math.max(0,_)),u(y,v))}function m(p){if(!p){c=!1,l=null;return}let _=!l,y=h();if((p!==l||s.options[0]?.label!==g(0,p.ranking[0]))&&s.replaceChildren(...p.ranking.map((v,b)=>new Option(g(b,v),v.token))),l=p,_){let v=Zs(p,y.rank).products.map(Math.abs);y.channel=v.indexOf(Math.max(...v))}d(y.rank,y.channel,!1)}function g(p,_){return p+1+" \xB7 "+_.token}r.replaceChildren(...Array.from({length:16},(p,_)=>new Option("C"+(_+1),String(_))));let x=()=>u(c);return s.onchange=r.onchange=x,a.onclick=()=>e(h()),o.onclick=()=>{c=!c,u(!0)},{load:m,pose:f,highlight(){if(l){let p=h();t(p.rank,p.channel)}},selected:h,refresh:u,link(){return{wall:h(),zoom:c}},remember(p){!l||p.rank<0||(c=p.zoom,d(p.rank,p.component,!0,!0))},match(p,_){let y=h();p>=0&&_>=0&&(p!==y.rank||_!==y.channel)?d(p,_):u()},step(p,_){let y=h();d(y.rank+p,y.channel+_)}}}var $i=[["gate","Gate","#5eb4ff"],["up","Up","#ca80ff"],["product","SiLU \xD7 Up","#46efc1"],["down","Down","#ffae66"]],wr=(n,t)=>-9.6+7*n+3.87+.676*t;function z2(n,t){let e=t*8,i=t*16,s=-1;for(let r=i;r<16+t*16;r++){let o=Math.abs(n.downWeights[e][r]*n.product[r]);o>s&&(i=r,s=o)}return{index:i,out:e}}function O2(n,t,e){let i=[],s=[z2(n,0),z2(n,1)];return $i.forEach(([r,o,a],l)=>{let c=n[r],h=c.length/2,f=Math.max(...c.map(Math.abs),1e-10);c.forEach((u,d)=>{let m=d<h?0:1,g=1-2*m,x=Math.abs(u)/f,p=.37+x*1.79,_=wr(t,l),y=(d%h-(h-1)/2)*(6.4/h),v=g>0?.935:-.56,b=v+g*p,S=l===3?.251:.233,{index:T,out:E}=s[m],M=l===3?d===E:d===T;i.push({l:t,b:l,d,x:_,y:(v+b)*.5,z:y,h:p,base:v,tip:b,side:g,w:S,depth:l===3?.304:.17,strength:x,value:u,token:e,tint:a,active:M,caption:o+" "+(d+1)+" \xB7 "+u.toFixed(4),key:M?{neuron:T,index:E}:l===3?32+d:d})})}),i}var Ji=8,tu=Array.from({length:Ji},(n,t)=>{let e=t*2*Math.PI/Ji;return[Math.cos(e),Math.sin(e)]}),Kf=Math.cos(Math.PI/Ji);function Ea(n,{origin:t,direction:e}){let i=(t.x-n.x)/n.w,s=t.y-n.y,r=(t.z-n.z)/n.depth,o=e.x/n.w,a=e.z/n.depth,l=0,c=1/0;if(Math.abs(e.y)<1e-12){if(Math.abs(s)>.5*n.h)return 1/0}else{let h=-s/e.y,f=.5*n.h/Math.abs(e.y);l=Math.max(0,h-f),c=h+f}for(let[h,f]of tu){let u=Kf-h*i-f*r,d=h*o+f*a;if(Math.abs(d)<1e-12){if(u<0)return 1/0}else d>0?c=Math.min(c,u/d):l=Math.max(l,u/d);if(l>c)return 1/0}return l>0?l:1/0}function B2(n,t,e){let[i,s,r]=$i[t],o=n[i],a=Math.max(1e-10,...o.map(Math.abs)),l=(t-1.5)*1.71;return o.map((c,h)=>{let f=Math.abs(c)/a,u=.34+2.42*f,d=.52;return{b:t,d:h,value:c,tint:r,strength:f,h:u,base:d,x:t===3?l:l+(h<16?-.314:.314),z:(h%16-7.5)*.35,y:d+u*.5,tip:d+u,side:1,w:t===3?.394:.246,depth:.165,active:h===e,caption:s+" "+(h+1)+" \xB7 "+c.toFixed(4)}})}function V2({flight:n,pause:t}){let e=g=>document.getElementById(g),i=e("clearView"),s=e("focusTray"),r=e("showControls"),o=e("fillScreen"),a=e("playView"),l=document.fullscreenEnabled&&document.documentElement.requestFullscreen,c=!1;o.hidden=!l;let h=()=>!s.hidden;function f(g,x){g.title=x,g.setAttribute("aria-label",x)}function u(g=!h(),x=!1){g!==h()&&(g&&(!document.querySelector("aside").hidden||e("snapshot").open)||(document.body.classList.toggle("clear",g),s.hidden=!g,e("tip").hidden=!0,x?e("world").focus({preventScroll:!0}):document.activeElement?.blur(),g||(c&&document.fullscreenElement===document.documentElement&&document.exitFullscreen().catch(()=>{}),c=!1)))}function d(){!l||!h()||(document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().then(()=>c=!0).catch(()=>{o.hidden=!0}))}document.addEventListener("fullscreenchange",()=>{let g=!!document.fullscreenElement;g||(c=!1),o.setAttribute("aria-pressed",String(g)),f(o,g?"Leave fullscreen":"Fullscreen")}),o.onclick=d,i.onclick=g=>u(!0,!g.detail),r.onclick=g=>u(!1,!g.detail),a.onclick=()=>{t(),a.blur()},e("flyView").onclick=()=>{n(),e("flyView").blur()};function m(g,x,p){if(!h())return;a.hidden!==!g&&(a.hidden=!g),g&&a.classList.contains("resume")!==x&&(a.classList.toggle("resume",x),f(a,x?"Resume playback":"Pause playback"));let _=e("flyView");_.classList.contains("on")!==p&&(_.classList.toggle("on",p),f(_,p?"Leave flight":"Fly through"))}return{active:h,toggle:u,status:m,key(g){if(g.target.matches("input,select,textarea")||g.metaKey||g.altKey||g.ctrlKey)return!1;let x=g.key.toLowerCase();return x==="h"||h()&&x==="escape"?(g.repeat||u(!h(),!0),g.preventDefault(),!0):x==="f"&&h()&&l?(g.repeat||d(),g.preventDefault(),!0):!1}}}var Q8={Input:"#27ecd3",Position:"#66caff",Normalization:"#689eff",Attention:"#24ecdb",Encoder:"#589dff","KV cache":"#589dff","Cross-attention":"#fb83ad",Residual:"#f3af5f","Feed-forward":"#c895ff",Output:"#ffd775"};function H2(n,t){let e=u=>document.getElementById(u),i=e("stepBack"),s=e("stepAhead"),r=e("speed"),o=e("scrub");for(let u of[r,o])u.addEventListener("keydown",d=>{d.altKey||d.metaKey||d.ctrlKey||!["[","]"].includes(d.key)||(d.preventDefault(),t(d.key==="["?-1:1))});let a=e("steps"),l="http://www.w3.org/2000/svg";i.onclick=()=>t(-1),s.onclick=()=>t(1),r.onchange=()=>n(Number(r.value));let c,h;function f(u){c=u,h=null;let{steps:d,startAt:m,duration:g,prefill:x}=c,p=1e3/(g+x);a.replaceChildren();for(let[_,y]of d.entries()){let v=m(_)*p,b=m(_+1)*p-v,S=document.createElementNS(l,"rect");S.setAttribute("x",v),S.setAttribute("width",Math.max(1,b-Math.min(3,.14*b))),S.setAttribute("height",7),S.setAttribute("rx",1.8),S.setAttribute("fill",Q8[y.section]||"#9bfafa"),a.append(S)}}return function(u,d){if(u!==c&&f(u),h===d)return;let m=c.steps.indexOf(d);if(m<0)return;h&&a.children[c.steps.indexOf(h)].classList.remove("selected"),a.children[m].classList.add("selected"),h=d;let g=m+1+" of "+c.steps.length+" \xB7 "+d.label;o.title=g,o.setAttribute("aria-valuetext",g),i.disabled=m===0,i.title=i.disabled?"Start of pass":c.steps[m-1].label+" \xB7 [",s.disabled=m===c.steps.length-1,s.title=s.disabled?"End of pass":c.steps[m+1].label+" \xB7 ]"}}function q0(n,t){let{step:e,phase:i}=n,{tokens:s,skip:r,source:o,section:a}=e;return o?0:a==="KV cache"&&t===e.layer?r+(s.length-r)*Math.max(0,Math.min(1,i)):e.x>=-9.6+t*7+.79?s.length:r}function eu(n){let t=n.pageSize*n.pages.length;return{slots:t,depth:{32:.54,8:.31,4:.16}[n.bits],pitch:1.13/Math.max(6,t)}}function G2(n,t){let e=t.layers[n.step.layer].store,i=Math.floor(q0(n,n.step.layer));return i+"/"+t.tokens.length+" KV \xB7 "+t.reuse+" reused tokens \xB7 "+i*e.stride+"/"+e.bytes+" B"}function W2(n,t,e,i,s,r,o){let c=s-e-6,h=r-i-6;if(c<6||h<6)return null;let f=new Set([6,Math.floor(c)]),u=new Set([6,Math.floor(h)]),d=x=>f.add(Math.min(Math.floor(c),Math.max(6,Math.round(x)))),m=x=>u.add(Math.min(Math.floor(h),Math.max(6,Math.round(x))));for(let x of[0,.5,1])d(n-x*e),m(t-x*i);for(let x of o)d(Math.ceil(x.right+6)),d(Math.floor(x.left-e-6)),m(Math.ceil(x.bottom+6)),m(Math.floor(x.top-i-6));let g=(x,p,_)=>Math.max(0,p-x,x-p-_);for(let x of[40,19,8]){d(n+x),d(n-e-x),m(t+x),m(t-i-x);let p=null,_=1/0;for(let y of u){let v=o.filter(S=>y+i+6>S.top&&S.bottom+6>y),b=g(t,y,i);for(let S of f){if(v.some(R=>S+e+6>R.left&&R.right+6>S))continue;let T=g(n,S,e),E=T*T+b*b;if(E<x*x)continue;let M=S+e*.5-n,w=y+i*.5-t,A=E+.085*M*M+.035*w*w+Math.max(0,w)*1.5;A<_&&(p={left:S,top:y},_=A)}}if(p)return p}return null}function t7(n,t){if(!n)return null;let e=t.projectionMatrix.clone().multiply(t.matrixWorldInverse),{min:i,max:s}=n.clone().applyMatrix4(e);return i.z<-1||s.z>1?null:{left:innerWidth*(1+i.x)*.5,right:innerWidth*(1+s.x)*.5,top:innerHeight*(1-s.y)*.5,bottom:innerHeight*(1-i.y)*.5}}function X2(n,t){let e=!1,i,s,r,o;function a(){if(e=!1,n.hidden)return;let l=[];for(let d of document.querySelectorAll("header,#map,#hud,#camera,#mini,#narrator,#prediction,aside,footer,#gatebar,#headbar,#scorebar,#scoreRead,#scoreStep,#readout,#labels button,#twins button")){let m=d.getBoundingClientRect();m.width&&m.height&&getComputedStyle(d).visibility!=="hidden"&&l.push(m)}let c=n.getBoundingClientRect(),h=d=>W2(i,s,c.width,c.height,innerWidth,innerHeight,d),f=t7(r,t),u=f?h([...l,f])||!o&&h(l):h(l);n.style.visibility=u?"visible":"hidden",u&&(n.style.transform="translate3d("+u.left+"px,"+u.top+"px,0)")}return function(c,h,f,u,d=!1){if(!h){n.hidden=!0;return}n.textContent!==h&&(n.textContent=h),n.hidden=!1,n.toggleAttribute("data-tower",f),r=u,o=d,n.toggleAttribute("data-dial",o),i=c.clientX,s=c.clientY,e||(e=!0,requestAnimationFrame(a))}}var _s={checkpoint:["Trained","Initial"],architecture:["Decoder","Encoder\u2013decoder"],attention:["MHA","GQA","MQA","MLA"],position:["RoPE","Sinusoidal","None"],norm:["RMSNorm","LayerNorm"],mlp:["SwiGLU","MoE"],mask:v2,layout:["Dense","Paged"],precision:["FP32","FP8","INT8","INT4"]},q2=["self","mlp","cross"],e7=[3,4,5,6,7,10],Y2=["Auto","All queries","Last query"];function n7({record:n,stage:t,layer:e,bridge:i,cfg:s,projected:r,scoring:o,matrix:a,entrance:l,query:c}){return n?"node/"+n:t===1&&["tokens","zoom"].includes(l)?"flight/1/"+l:t===2&&c>=0?"flight/2/dial":a&&t===4?"flight/matrix/"+(e+1):o&&t===4?"flight/scores/"+(e+1):r&&t===8?"flight/8/logits":i?"flight/"+i+"/"+(e+1):t===0&&s.architecture===_s.architecture[1]?"flight/dual":"flight/"+t+(e7.includes(t)?"/"+(e+1):"")}function K2(n,t=!1,e=!1){let{stage:i,bridge:s,cfg:r,record:o,head:a,query:l,key:c,component:h,scope:f,scale:u}=n,d=new URLSearchParams([["view","1"]]);for(let[m,g]of Object.entries(_s))r[m]!==g[0]&&g.includes(r[m])&&d.set(m,r[m]);return r.temperature!==1&&d.set("temperature",r.temperature),u==="Linear"&&d.set("height","Linear"),f!=="Auto"&&Y2.includes(f)&&d.set("beams",f),o||(n.projected&&n.wall&&(d.set("rank",n.wall.rank+1),d.set("c",n.wall.channel+1),n.zoom&&d.set("zoom","1")),(s||i===4)&&a>=0&&d.set("h",a+1),(s||n.scoring||i===1||i===2)&&l>=0&&d.set("q",l+1),(s||n.scoring)&&c>=0&&d.set("k",c+1),i===3&&((n.site===1||n.site===2&&r.architecture===_s.architecture[1])&&d.set("site",q2[n.site]),l>=0&&d.set("q",l+1)),(i===1||i===3)&&h>=0&&d.set("c",h+1)),t&&(d.set("prompt",n.text),r.architecture===_s.architecture[1]&&d.set("source",r.source)),e&&n.angle&&d.set("pose",n.angle.map(m=>Number(m.toFixed(5))).join(",")),"#"+n7(n)+"?"+d.toString()}function i7(n){if(!n||n.length>115)return null;let t=n.split(",");if(t.length!==6||t.some(s=>!/^[-+]?\d+(\.\d+)?$/.test(s)))return null;let e=t.map(Number),i=Math.hypot(...e.slice(3));return e.some(s=>!Number.isFinite(s)||Math.abs(s)>300)||i<.64998||i>139.001?null:e}function Z2(n){let t=n.indexOf("?");if(t<0||n.length>16384)return null;let e=new URLSearchParams(n.slice(t+1));if(e.get("view")!=="1")return null;let i={};for(let[l,c]of Object.entries(_s)){let h=e.get(l);i[l]=c.includes(h)?h:c[0]}let s=Number(e.get("temperature"));i.temperature=Number.isFinite(s)&&s>=.25&&s<=2.5?Math.round(s*20)/20:1;function r(l,c){let h=Number(e.get(l));return Number.isInteger(h)&&h>0&&h<=c?h-1:-1}let o=e.get("prompt"),a=e.get("source");return a!==null&&a.length<=180&&i.architecture===_s.architecture[1]&&(i.source=a),{cfg:i,site:e.get("site")==="cross"&&i.architecture===_s.architecture[0]?0:Math.max(0,q2.indexOf(e.get("site"))),head:r("h",4),query:r("q",16),key:r("k",16),component:Math.max(0,r("c",16)),rank:r("rank",19),zoom:e.get("zoom")==="1",scope:Y2.includes(e.get("beams"))?e.get("beams"):"Auto",scale:e.get("height")==="Linear"?"Linear":"Root",angle:i7(e.get("pose")),text:o!==null&&o.length<=1024?o:null}}function j2(n){let t=u=>document.getElementById(u),e=t("snapshot"),i=t("snapshotUrl"),s=t("copyView"),r=t("withText"),o=t("withPose"),a=t("linkStatus"),l;function c(){let u=new URL(location.href);u.search="",u.hash=K2(l,r.checked,o.checked),i.value=u.href,s.textContent="Copy link",a.textContent=r.checked?"Anyone with this link can read the included text.":"No prompt or source text in this link."}r.onchange=c,o.onchange=c;function h(){e.close()}function f(){l=n(),o.checked=!1,o.disabled=!l.angle,r.checked=!1,r.disabled=l.text.length>1024,t("sourceNotice").textContent=r.disabled?"Prompt exceeds 1,024 characters":l.cfg.architecture==="Encoder\u2013decoder"?"Include prompt and source":"Include prompt",t("shareWhat").textContent=l.title,t("shareLimit").textContent="Includes the location and model settings. Playback and edits to the weights stay in this tab.",c(),e.showModal()}return t("share").onclick=f,t("exitShare").onclick=h,e.addEventListener("close",()=>{l=null,i.value="",r.checked=o.checked=!1}),e.addEventListener("click",u=>{if(u.target!==e)return;let d=e.getBoundingClientRect();(u.clientX<d.left||u.clientX>d.right||u.clientY<d.top||u.clientY>d.bottom)&&h()}),s.onclick=async()=>{let u=i.value;try{await navigator.clipboard.writeText(u),u===i.value&&(s.textContent="Copied")}catch{i.focus(),i.select(),a.textContent="Link selected. Copy it with the keyboard or the selection menu."}},i.onclick=()=>i.select(),{open:f,close:h}}function J2(n){let t=n.form,e=matchMedia("(max-width: 490px), (max-height: 460px) and (max-width: 720px)"),i=document.getElementById("loop"),s=n.closest("footer"),r=document.getElementById("fps"),o=document.getElementById("run"),a=()=>document.activeElement===n;function l(){if(!a())return;n.style.height="";let d=n.scrollHeight;d>n.clientHeight&&(n.style.height=Math.min(Math.max(66,innerHeight*.21),d)+"px")}function c(){e.matches?r.before(i):o.before(i),l()}function h(){n.style.height="",n.scrollTop=n.scrollHeight,n.scrollLeft=n.scrollWidth,n.classList.toggle("tail",n.scrollLeft>0||n.scrollTop>0)}e.addEventListener("change",c),c(),s.addEventListener("pointerdown",d=>{a()&&d.button===0&&d.target.closest("button")&&d.preventDefault()}),s.addEventListener("click",d=>{a()&&d.target.closest("button")&&n.blur()},!0),n.addEventListener("focus",l),n.addEventListener("input",l),n.addEventListener("blur",h),n.addEventListener("keydown",d=>{d.isComposing||d.keyCode===229||(d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),n.blur()),d.key==="Enter"&&!d.shiftKey&&(d.preventDefault(),n.blur(),t.requestSubmit()))});function f(){let d=window.visualViewport,m=d&&a()?Math.max(0,innerHeight-d.height-d.offsetTop):0;m>1?s.style.bottom=m+7+"px":s.style.removeProperty("bottom")}n.addEventListener("focus",f),n.addEventListener("blur",f),window.visualViewport?.addEventListener("resize",f),window.visualViewport?.addEventListener("scroll",f);let u=0;return new ResizeObserver(([d])=>{u!==d.contentRect.width&&(u=d.contentRect.width,a()?l():h())}).observe(t),{settle:h}}function Aa(n,t){let e=n/t<.94,i=Math.max(0,Math.min(1,(440-t)/120)),s=i*i*(3-2*i),r=(e?new N(-44,65,1.2):new N(-16.92+9.42*s,30+27.5*s,36)).normalize(),o=new N(-1,0,-5.2),a=[];function l(p,_,y,v,b,S){for(let T of[p,_])for(let E of[y,v])for(let M of[b,S])a.push(new N(T,E,M).sub(o))}l(-14.72,12.53,.34,7.05,-14.43,-7.51),l(-14.45,12.3,-4.41,.4,-14.03,-7.86),l(-9.41,7.75,1.1,8.35,-6.6,-4.13),l(-14.81,16.32,-4.41,3.25,-4.29,4.53),l(-11.85,10,3,6.4,-4.29,3.72),l(12.18,16.22,1.6,5.09,-3.16,3.16);let c=t>=461&&t<=740&&n<=760?t<=600?143:202:0,h=t<=460,f=c?c+22:e&&n>=840?.128*t+158:h?67:t<=620?132:n<840?Math.max(.12*t+151,193):n<1170?140:137,u=n<761?.02*t+104:.04*t+115,d=t-(h?96:u+(e&&t>620&&!c?54:0)),m=n>=1170?171:n>850?156:n<=600?32:58,g=n-(n<=760?43:Math.max(77,.03*n+45));return{envelope:a.map(p=>p.clone().add(o)),stripY:c,...qi(o,a,r,n,t,{left:m,rightEdge:g,top:f,bottom:d},32)}}function $2(n,t){let e=document.getElementById("twins"),i=Array.from(e.querySelectorAll("button"));for(let h of i)h.onclick=()=>t(h.dataset.route);let s,r,o,a,l;function c(){let h=innerWidth,f=innerHeight,u=o,d=E=>{let M=E.project(n);return{x:(.5+M.x*.5)*h,y:(.5-M.y*.5)*f}};function m(E,M,w,A){let R=E.offsetWidth,C=E.offsetHeight;if(M=Math.round(M-R*.5),w=Math.round(w-C*.5),M<3||M+R>h-3||w<3||w+C>f-3||g.some(P=>M+R+4>P.left&&M-4<P.right&&w+C+4>P.top&&w-4<P.bottom)){E.hidden=!0;return}E.style.transform="translate3d("+M+"px,"+w+"px,0)",E.dataset.dir=A,g.push({left:M,right:M+R,top:w,bottom:w+C})}let g=["header","#hud","#map","#camera","#mini","footer"].map(E=>document.querySelector(E).getBoundingClientRect()),x=g.length,[p,_,y]=i;for(let E of i)E.hidden=!1;let v=u.map(E=>d(E.clone())),b=Math.min(...v.map(E=>E.y)),S=Math.max(...v.map(E=>E.y));function T(E){let M=1/0,w=y.offsetWidth*.5+7;for(let A of v){Math.abs(A.x-E)<=w&&(M=Math.min(M,A.y));for(let R of v)if(!(A.x>=R.x))for(let C of[E-w,E+w])C>A.x&&C<R.x&&(M=Math.min(M,A.y+(R.y-A.y)*(C-A.x)/(R.x-A.x)))}return M}if(a){let E=a,M=Math.min(126,h/2-45);m(p,h*.5-M,E,"none"),m(y,h*.5,E,"none"),m(_,h*.5+M,E,"none")}else if(h/f<.94){let E=d(new N(-1,3.2,-11)).x,M=d(new N(-1,0,0)).x;m(p,E,b-25,"down"),m(_,M,b-25,"down"),m(y,(E+M)*.5,S+28,"up")}else{let E=d(new N(-14.3,2.67,-11)),M=d(new N(-14.4,.2,0)),w=Math.min(...v.map(C=>C.x)),A=d(new N(-1,7,-5));m(p,w-62,E.y,"right"),m(_,w-62,M.y,"right");let R=A.x-.072*h;if(m(y,R,T(R)-25,"down"),p.hidden&&_.hidden&&f>=650){p.hidden=_.hidden=!1;let C=Math.max(...v.map(P=>P.x));m(p,C+62,E.y,"left"),m(_,C+62,M.y,"left")}}if(y.hidden&&f<465){y.hidden=!1;let E=Math.max(...v.map(M=>M.x));m(y,E+73,.331*f,"left")}if(i.some(E=>E.hidden)&&f>620){let E=b-24,[,M,w,A,R]=g,C=O=>O.bottom>E-22&&O.top<E+22,P=Math.max(12,C(M)?M.right+8:0,C(w)?w.right+8:0),I=Math.min(h-12,C(A)?A.left-8:h,C(R)?R.left-8:h),D=(P+I)/2;if(I-P>=320){g.length=x;for(let O of i)O.hidden=!1;m(p,D-115,E,"none"),m(y,D,E,"none"),m(_,D+115,E,"none")}}}return h=>{if(!h){e.hidden||(e.hidden=!0);return}let f=innerWidth+"x"+innerHeight;if(f!==s){s=f,l=!0;let{position:d,offset:m,envelope:g,stripY:x}=Aa(innerWidth,innerHeight);r=d.add(m),o=g,a=x}let u=n.position.distanceToSquared(r)<1e-5;e.hidden===u&&(e.hidden=!u),u&&l&&(l=!1,c())}}function bs(n,t,e="Root"){let i=t[n].p/t[0].p;return{x:12.55+1.036*Math.floor(n/5),z:[0,1.36,-1.36,2.72,-2.72][n%5],height:7.1*(e==="Linear"?i:Math.sqrt(i))}}function Q2(n,t){let e=n/t<.76,i=e?Math.max(1.47,530/n):Math.max(1,770/t);return{target:[13.74,e?.09:.51,0],offset:[16.42,8.46,8.75].map(s=>s*i)}}var nu=-2.37;function iu({x:n,z:t},e,i,s){return s.set(12.025+(n-12.025)*i,-2.47+.33*Math.sin(Math.PI*i),e+(t-e)*i)}var Zf=(...n)=>new N(...n);function t3(n,t,e,i,s){let{stage:r,view:o,block:a}=e,l=innerWidth,c=innerHeight,h=l/c<.76,f=[];function u(T,E,M,w,A,R){for(let C of[T,E])for(let P of[M,w])for(let I of[A,R])f.push(Zf(C,P,I))}if(r===4&&!o){let T=Zf(-7.97+7*(a-1),.62+go(h),0);f=L0(t.tokens.length,h).map(E=>E.add(T))}else o==="source"?u(-14.2,12.1,0,8,-14,-8):r===8?t.ranking.forEach((T,E)=>{let{x:M,z:w,height:A}=bs(E,t.ranking,t.heightScale);u(M-.46,M+.46,-2.88,A-2,w-.57,w+.57)}):f=n.subject();if(!f?.length)return;let d=new ue().setFromPoints(f).getCenter(Zf());f.forEach(T=>T.sub(d));let m=document.getElementById("narrator").getBoundingClientRect(),g=m.left>l*.5,x=l>1100&&c>630,p=g?58:x?88:l>760?139:c<=630?69:150,_=g?c-14:m.top-14,y=g?14:x?180:l>760?57:20,v=g?m.left-16:l>760?l-74:l-20,b={left:y,rightEdge:v,top:Math.min(p,_-120),bottom:_};if(s){let T=l>600&&c<=630;l>760||T?(b.left=x?174:22,b.rightEdge=document.querySelector("aside").getBoundingClientRect().left-18,b.top=T?60:x?86:142,b.bottom=c-17):(b.left=15,b.rightEdge=l-15,b.top=60,b.bottom=c*.42-12)}let S=i.clone().normalize();return qi(d,f,S,l,c,b,r===8?13:6.8)}var Tr=n=>document.getElementById(n),s7=n=>(100*n).toFixed(2)+"%",Ca=O0.heldout,r7=`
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
<div id="benchmarks"><div><span>Mean loss</span><b>${Ca.initial.nll.toFixed(3)} \u2192 ${Ca.trained.nll.toFixed(3)}</b></div><div><span>Top choice correct</span><b>${Ca.initial.correct} \u2192 ${Ca.trained.correct} of ${Ca.targets}</b></div></div>
<p>The full decoder learned on ${O0.train.sentences} short sentences about machines, light, time and space. These results use ${Ca.sentences} separate sentences. Lower loss means the model assigned more probability to the correct next words, measured by mean negative log probability.</p>
<details><summary>Data and limitations</summary>
<p>This toy language has 20 known inputs and 19 possible outputs. \u201CIntelligence\u201D is input-only. Training ignores that target. Other inputs keep a fixed vector for each spelling.</p>
<p>During ${O0.steps} AdamW steps the decoder updated 8,304 parameters, including all three attention blocks, embeddings and output weights. The training loss used ${Math.round(100*O0.smoothing)}% label smoothing.</p>
<p>The scores above refer to the standard decoder with MHA, RoPE, RMSNorm, SwiGLU and temperature 1. Changing the settings reuses matching projections. Extra experts, routing, latent KV and the encoder and cross-attention blocks use their initial weights. You can train each output matrix further in this tab.</p>
</details></section>`;function e3(n,t,e,{change:i,example:s,inspect:r,highlight:o}){n("Compare weights",r7);let a=t.cfg.checkpoint==="Trained"?[e,t]:[t,e];for(let u of Tr("bases").children){let d=u.textContent;u.setAttribute("aria-pressed",String(t.cfg.checkpoint===d)),u.onclick=()=>i(d)}Tr("modelPrompt").textContent=t.tokens.join(" ");for(let u of Tr("examples").children)u.onclick=()=>s(u.textContent);let l=t.tokens.filter(u=>!z0.includes(u.toLowerCase())).length,c=(t.encoder?"Encoder\u2013decoder \xB7 ":"")+t.cfg.attention+" \xB7 T "+t.cfg.temperature.toFixed(2),h=a.map(u=>u.lesson.steps);Tr("basisInfo").textContent=c+(l?" \xB7 "+l+" unseen "+(l===1?"input":"inputs"):" \xB7 all inputs known")+(h.some(Boolean)?" \xB7 "+h.join(" / ")+" local updates":"");let f=t.vocab.map((u,d)=>({token:u,p:a.map(m=>m.probabilities[d]),peak:Math.max(...a.map(m=>m.probabilities[d]))})).sort((u,d)=>d.peak-u.peak);for(let{token:u,p:d}of f){let m=document.createElement("button");m.className="compareRow";let g=t.ranking.findIndex(x=>x.token===u);m.innerHTML="<span></span><span></span><span></span>",m.children[0].textContent=u,d.forEach((x,p)=>{let _=m.children[p+1];_.style.setProperty("--pct",100*x+"%"),_.textContent=s7(x),_.title=String(x)}),m.onmouseenter=()=>o(g),m.onmouseleave=()=>o(),m.onclick=()=>r(g),Tr("odds").append(m)}Tr("moreWords").onclick=()=>{let u=Tr("odds").classList.toggle("expanded");Tr("moreWords").textContent=u?"Top five \u2191":"All 19 words \u2193"}}var Ms=(...n)=>new N(...n),{smoothstep:jf}=Se,Mo=2450,n3=3700;function o7({ranking:n,rank:t,count:e,loop:i,heightScale:s}){let{x:r,z:o,height:a}=bs(t,n,s),l=Ms(r,a-1.916,o),c=Math.min(16,e+1),h=.5*(c-1)*Math.min(.94,6/c);return new pr(i?[l,Ms(r,a-1.02,o),Ms(13.48,5.38,3.61),Ms(6.88,6.77,4.4),Ms(-1.1,6.68,4.15),Ms(-8.2,5.65,4.08),Ms(-12.52,3.68,h+.48),Ms(-13,1.134,h)]:[l,Ms(r,a-1.17,o),Ms(r,a-.54,o)])}function i3(n,t){let e={depthMap:t.depthMap,resolution:t.resolution,head:{value:0},alpha:{value:0},clock:t.clock},i=(d,m)=>new pe({uniforms:e,depthTest:!1,depthWrite:!1,transparent:!0,blending:ci,vertexShader:d,fragmentShader:m}),s=i(`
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
  }`),o,a,l,c,h;function f(){l&&(n.remove(l,c),l.geometry.dispose(),c.geometry.dispose(),l=c=h=a=o=null)}function u(d){f(),o=d,a=o7(d),l=new _e(new g0(a,d.loop?112:8,.037,6),s);let m=new ve,g=[],x=[],p=d.loop?608:54;for(let _=0;_<p;_++)g.push(...a.getPointAt(_/p).toArray()),x.push(_/p,_*.61803399%1,_*.821955%1);m.setAttribute("position",new ne(g,3)),m.setAttribute("seed",new ne(x,3)),c=new vi(m,r),l.frustumCulled=c.frustumCulled=!1,n.add(l,c),h={source:!1,focus:0,skip:0,tokens:[d.token],values:[zf(d.token,d.cfg)]}}return d=>{if(!d||d.elapsed>(d.loop?Mo:n3))return f(),null;d!==o&&u(d);let m=d.elapsed/(d.loop?Mo:n3),g=jf(m,0,d.loop?1:.28),x=jf(m,0,.075)*(d.loop?1:1-jf(m,.77,1));return e.head.value=g,e.alpha.value=x,{step:h,sample:!0,pose:a.getPointAt(g),phase:m,fade:x}}}var Qi=n=>document.getElementById(n),Jf=n=>(100*n).toFixed(3)+"%";function s3(n,t,e){let{token:i,ranking:s,rank:r,r:o,low:a,high:l,temperature:c}=n;t("How the token was sampled",`
 <div id="sampleDetail">
 <div id="actualPick"></div>
 <p>Temperature <span id="usedTemperature"></span>. Each word occupies its share of the interval from zero to one. The random draw lands in exactly one band.</p>
 <div id="cdf"></div>
 <input type="range" min="0" step="any" max="0.9999999999999999" id="probe" aria-label="Explore a random draw"/>
 <output id="probeWord"></output>
 <p>Move the slider or select a row to test another draw. This leaves the generated text unchanged.</p>
 <div id="drawActions"><button id="originalDraw">Original draw</button><button id="resumeLoop" class="primary">\u25B6 Resume</button></div>
 <div id="bands"></div></div>`),Qi("actualPick").textContent="\u201C"+i+"\u201D \xB7 rank "+(r+1)+" \xB7 "+Jf(n.p),Qi("actualPick").title="Actual draw "+o+" in ["+a+", "+l+")",Qi("usedTemperature").textContent=String(c),Qi("resumeLoop").hidden=!e,e&&(Qi("resumeLoop").onclick=e);let h=Qi("cdf"),f=Qi("probe"),u=Qi("bands"),d=0;for(let[g,x]of s.entries()){let p=g===s.length-1?1:Math.min(1,d+x.p),_=d+(p-d)/2,y=document.createElement("span");y.style.width=x.p*100+"%",y.title=x.token+" \xB7 "+Jf(x.p),h.append(y);let v=document.createElement("button");v.title="["+d+", "+p+")",v.disabled=!(d<p),v.innerHTML="<span></span><span></span><span></span>",v.children[0].textContent=g+1+"  "+x.token,v.children[1].textContent=Jf(x.p),v.children[2].textContent="\u03A3 "+p.toFixed(6),v.onclick=()=>m(_),g===r&&v.classList.add("actual"),u.append(v),d=p}function m(g){f.value=g;let x=qh(n,g);Qi("probeWord").textContent="r = "+g.toFixed(7)+" \u2192 "+x.token+`
[`+x.low.toFixed(7)+", "+x.high.toFixed(7)+")",Qi("probeWord").title=g+" in ["+x.low+", "+x.high+")",h.style.setProperty("--at",g*100+"%"),[...h.children].forEach((p,_)=>{p.classList.toggle("chosen",_===x.rank),u.children[_].setAttribute("aria-pressed",String(_===x.rank))})}f.oninput=()=>m(Math.min(1-Number.EPSILON/2,f.valueAsNumber)),Qi("originalDraw").onclick=()=>m(o),m(o)}var $f=[3,4,5,6,7,10,"encoder","cross"],r3={1:[-12.89,.15,0,3.6,3.23,6.34],2:[-10.81,.38,0,.64,6.41,6.75],3:[-9.6,.48,0,.54,6.84,6.66],4:[-7.96,2.13,0,3.36,7.19,6.46],5:[-7.95,-2.24,2.5,3.43,2.54,2.83],6:[-6.4,.08,0,6.66,1.2,6.82],7:[-4.7,.03,0,2.96,8.34,6.48],8:[13.91,.67,0,4.16,7,6.88],9:[2.65,-3.1,4.08,4.88,1.94,1.46],10:[-3.5,-3.05,3.89,2.17,2.28,1.77],encoder:[-6.91,3.16,-11,6.51,5.72,6.39],cross:[-7.76,2.86,-5.3,3.22,5.83,5.42]};function a7(n,t){if(!r3[n])return null;let[e,i,s,...r]=r3[n];return{x:e+($f.includes(n)?7*t:0),y:i,z:s,size:r}}function a3(n,t){let e={tone:{value:new rt},dimensions:{value:new N}},i=new pe({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:ci,vertexShader:`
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
    }`}),s=new _e(new Cn,i);return s.renderOrder=8,s.visible=!1,n.add(s),(r,o)=>{s.visible=!!r,r&&(s.position.set(r.x,r.y,r.z),s.scale.set(...r.size),e.tone.value.set(o),e.dimensions.value.copy(s.scale)),t.locate(r)}}var o3=n=>document.querySelector(n);function c3({stages:n,world:t,entries:e,current:i,block:s,dual:r,leave:o,visit:a,library:l}){let c=o3("#content"),h=n.map(([b,S,T],E)=>({stage:E,name:b,tone:T,count:e.filter(M=>M.stage===E).length}));h.push({name:"Encoder",stage:"encoder",tone:"#65ffe5"},{name:"Cross-attention",stage:"cross",tone:"#ffcb76"});let f=document.createElement("div");f.id="destinations";let u=Math.max(0,h.findIndex(b=>b.stage===i)),d=0,m=[],g=[];f.innerHTML='<div class="blockSwitch"><span>Block</span><div></div></div>';let x=f.querySelector(".blockSwitch div");for(let b=0;b<3;b++){let S=document.createElement("button");S.textContent=String(b+1),S.setAttribute("aria-label","Block "+(b+1)),S.onclick=()=>p(b),g.push(S),x.append(S)}function p(b){s=(b+3)%3,g.forEach((S,T)=>S.setAttribute("aria-pressed",String(T===s))),m.forEach(([S],T)=>{let{stage:E}=h[T];S.href="#flight/"+(r&&E===0?"dual":E)+($f.includes(E)?"/"+(s+1):"")}),_(u,d)}function _(b,S,T=!1){u=b,d=Math.max(0,Math.min(S,m[b].length-1));let E=m[u][d],{stage:M,tone:w}=h[u];o3("#heading").textContent="Flight map \xB7 "+e.length,f.querySelector(".blockSwitch span").textContent=$f.includes(M)?"Block "+(s+1):"Block";for(let A of m)A[0].parentNode.classList.toggle("highlighted",A.includes(E));if(t.locate(a7(M,s),w),T){E.focus({preventScroll:!0});let A=c.closest("aside"),R=E.getBoundingClientRect(),C=A.getBoundingClientRect(),P=f.firstChild.getBoundingClientRect().bottom;R.top<P?A.scrollTop+=R.top-P-4:R.bottom>C.bottom-4&&(A.scrollTop+=R.bottom-C.bottom+8)}}function y(b,S){let T=(u+S+h.length)%h.length;_(T,Math.max(0,d+b),!0)}for(let[b,{name:S,stage:T,count:E,tone:M}]of h.entries()){if(T==="encoder"){let C=document.createElement("small");C.textContent="Encoder\u2013decoder",f.append(C)}let w=document.createElement("div");w.className="destination",w.style.setProperty("--tone",M);let A=document.createElement("a");A.textContent=S,A.setAttribute("aria-label","Fly to "+S),T===i&&A.setAttribute("aria-current","location"),A.dataset.place=T,A.onclick=C=>{C.ctrlKey||C.shiftKey||C.altKey||C.metaKey||(C.preventDefault(),a(A.hash))};let R=[A];if(E){let C=document.createElement("button");C.textContent=E,C.title="Browse "+E+" entries",C.setAttribute("aria-label","Browse "+E+" "+S+" entries"),C.onclick=()=>l(T),R.push(C)}R.forEach((C,P)=>{C.onfocus=()=>_(b,P),C.onpointerenter=I=>{I.pointerType!=="touch"&&_(b,P)},w.append(C)}),m.push(R),f.append(w)}c.replaceChildren(f),p(s);let v=()=>{let b=innerWidth/innerHeight,S=innerWidth<=760,T=(S?new N(-10,49,17):new N(-11,32,23)).multiplyScalar(S?Math.max(1,.66/b):Math.max(.91,1.67/b));r&&T.multiplyScalar(S?1.05:1.16),t.fly(new N(0,.22,r?-4.9:.61),T)};return v(),_(u,0,!0),{view:v,end(){t.locate(null),f.remove()},key(b){let S={ArrowDown:[0,1],ArrowUp:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]};if(S[b])return y(...S[b]),!0;if(b==="[")p(s-1);else if(b==="]")p(s+1);else return!1;return!0},pad(b){if(b(1)){o();return}(b(4)||b(5))&&p(s+(b(4)?-1:1)),(b(12)||b(13))&&y(0,b(12)?-1:1),(b(14)||b(15))&&y(b(14)?-1:1,0),b(0)&&m[u][d].click()}}}function ts(n,t,e,i,s,r=-1){let o=n.encoder,a=(t?n:o).tokens,l=o.tokens,c=a[i]===void 0?a.length-1:i,h=(t?n:o).layers[e],f=h.rows[c],u=(t?f.cross:f).heads[s],d=t?h.memory:h.cache,m=t?s:u.group,g=t?u.q:h.cache[c].Q[s],{weights:x,scores:p,value:_}=u,y=x.indexOf(Math.max(...x)),v=l[r]===void 0?y:r,b=d[v].K[m],S=d[v].V[m],T=g.map((M,w)=>M*b[w]/Math.sqrt(g.length)),E=S.map(M=>M*x[v]);return{queries:a,keys:l,q:c,h:s,k:v,group:m,Q:g,K:b,V:S,weights:x,scores:p,value:_,scaled:T,contribution:E,layer:e,cross:t,best:y}}var js=n=>Number(n.toPrecision(6)).toString(),l3=n=>document.getElementById(n),su=`<details id="dotTerms" hidden>
  <summary>Trace projection</summary>
  <div class="dotMath"></div>
  <table><thead><tr><th>i</th><th>Input</th><th>Weight</th><th>Product</th></tr></thead>
  <tbody></tbody></table>
  <output id="factor" hidden></output>
</details>`;function ru(n,t,e,i,s){let r=n.source?t.encoder:t,o=E2(r,n.layer,e,i,s),{d:a,group:l,angle:c,mate:h,direct:f,before:u,storage:d,value:m,input:g,weights:x,terms:p,reconstructed:_}=o,y=i==="Q"||_?"Head "+(l+1):i==="Latent"?"Latent":"KV group "+(l+1),v=l3("dotTerms"),b=i==="Latent"?y:y+" \xB7 "+i;v.querySelector("summary").textContent=b+" \xB7 C"+(s+1)+" \xB7 "+g.length+" products";let S=v.querySelector(".dotMath");S.replaceChildren();let T=A=>{let R=document.createElement("p");R.textContent=A,S.append(R)};T("Dot product of "+(_?"stored latent channels":"normalized inputs")+" and weight row "+(a+1)+" = "+js(f)),c!==null&&(T("RoPE \xB7 \u03B8 = "+js(c)+" rad at position "+e),T(js(f)+" \xD7 cos \u03B8 "+(a%2?"+":"\u2212")+" ("+js(h)+") \xD7 sin \u03B8 = "+js(u))),d&&T(d+" write and read \xB7 "+js(u)+" \u2192 "+js(m)+" \xB7 \u0394 "+js(m-u));let E=l3("factor");E.hidden=!0;let M=Math.max(1e-12,...p.map(Math.abs)),w=v.querySelector("tbody");w.replaceChildren();for(let[A,R]of p.entries()){let C=w.insertRow();for(let D of[A+1,g[A],x[A],R]){let O=C.insertCell();O.textContent=js(D),O.title=D,O.dataset.exact=D}let P=C.lastElementChild,I=document.createElement("button");I.textContent=P.textContent,I.style.setProperty("--bar",100*Math.abs(R)/M+"%"),I.style.setProperty("--ink",R<0?"#ff529443":"#32ffee32"),I.setAttribute("aria-label","Show full calculation for product "+(A+1)+", "+R),I.setAttribute("aria-pressed","false"),I.setAttribute("aria-controls","factor"),I.onclick=()=>{let D=I.getAttribute("aria-pressed")==="true";for(let k of w.querySelectorAll('[aria-pressed="true"]'))k.setAttribute("aria-pressed","false");if(E.hidden=D,D)return;I.setAttribute("aria-pressed","true"),E.textContent="i = "+(A+1)+" \xB7 "+g[A]+" \xD7 "+x[A]+" = "+R;let O=I.getBoundingClientRect().bottom+8-E.getBoundingClientRect().top;O>0&&(v.closest("aside").scrollTop+=O)},P.replaceChildren(I)}return i!=="Q"&&!_&&i!=="Latent"?l*4/r.groups:l}var di=n=>document.getElementById(n),c7=`<section id="signal">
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
${su}
<p id="stepDescription"></p>
</section>`;function l7(n,t){return n.section==="Position"&&t.position==="None"?"No positional offset or rotation is applied.":n.section==="Position"?t.position==="RoPE"?"The input is unchanged here. RoPE rotates paired channels of Q and K in each attention block.":"Each channel adds its sinusoidal offset to the embedding.":n.label.endsWith("Weighted values")?"Each row is one head\u2019s weighted sum of value vectors. Read the four rows together for the input to the output projection.":n.label.includes("Q \xB7 ")?"Four projected queries, one per row. Select K or V to inspect the vectors read by attention.":n.label.includes("Residual")?n.readout.split(" \xB7 ")[0]+" addition.":n.label.endsWith("Attention")||n.section==="Cross-attention"?"The output projection combines the four heads. This is the update before residual addition.":n.section==="Feed-forward"?"Sixteen channels after the down projection, before residual addition.":n.label==="Logits"?"Dot products with the rows of the output matrix, in vocabulary order.":n.label==="Sampling"?"Softmax of the logits divided by temperature, in vocabulary order. Sampling draws from this distribution.":n.label.endsWith("norm")||n.label.endsWith("Norm")?t.norm+" output.":n.label.endsWith("Embedding")?t.checkpoint==="Initial"?"Each distinct spelling has an initial embedding. Known words ignore case.":"The decoder learned 20 word embeddings. Unseen tokens use the initial vector for that spelling.":"Normalized encoder output for cross-attention."}function Qf(n,t,e,i,s=()=>{},r=0){n("Live tensor",c7,!0);let o=di("packetLane"),a=r,l;di("priorStep").onclick=()=>t(-1),di("nextStep").onclick=()=>t(1),di("resumeSignal").onclick=e;function c({step:h},f,u){if(h===l)return;let d=f.indexOf(h);l=h,di("stepName").textContent=d+1+" / "+f.length+" \xB7 "+h.label,di("priorStep").disabled=d===0,di("nextStep").disabled=d===f.length-1;let m=Math.max(h.focus,h.skip);i=i>=m&&i<h.tokens.length?i:h.tokens.length-1,o.replaceChildren();for(let T=m;T<h.tokens.length;T++)o.add(new Option(T+1+" \xB7 "+h.tokens[T],T));o.value=i,o.disabled=o.length<2;let g=!!h.values.length,x=di("flowCells");x.classList.toggle("vocabulary",!g);let p=h.source?u.encoder:u,_=h.label.includes("Q \xB7 "),y="Q",v=di("roles");v.hidden=di("dotTerms").hidden=!_,di("dotTerms").open=!1,v.replaceChildren();let b=(g?" Mint is nonnegative. Pink is negative.":"")+(h.skip&&h.values.length>1?" "+h.skip+" cached tokens skipped.":"");if(_)for(let T of["Q","K","V",...p.cfg.attention==="MLA"?["Latent"]:[]]){let E=document.createElement("button");E.textContent=T,E.title={Q:"Queries",K:"Keys",V:"Values",Latent:"Compressed latent channels"}[T],E.onclick=()=>{y=T,S()},v.append(E)}function S(){for(let A of v.children)A.setAttribute("aria-pressed",String(y===A.textContent));let T=_&&p.layers[h.layer].cache[i],E=y==="Q"?l7(h,u.cfg):y==="Latent"?"These four stored channels reconstruct all keys and values for this token.":{K:"Keys",V:"Values"}[y]+" as read by attention. "+(T.latent?"Each row is one reconstructed head.":"One row for each stored KV group.");di("stepDescription").textContent=E+b+(_?" Expand the products and select a bar for full precision.":"");let M=y==="Latent"?T.latent:y!=="Q"?T[y].flat():g?h.values[i-h.focus]:h.label==="Logits"?u.logits:u.probabilities;a>=M.length&&(a=0),x.replaceChildren();let w=A=>{a=A;for(let[P,I]of Array.from(x.children).entries())I.setAttribute("aria-pressed",String(P===A));di("datum").textContent=(g?"C"+(A+1):u.vocab[A])+" = "+M[A];let R=_?ru(h,u,i,y,A):null,C=R===null?A:4*R+A%4;c.highlight=()=>s(h,i,C),c.highlight()};for(let[A,R]of M.entries()){let C=document.createElement("button"),P=g?"C"+(A+1):u.vocab[A];C.title=P+" = "+R,C.setAttribute("aria-label",C.title),C.dataset.value=R,C.textContent=g?R.toFixed(3):P+" "+R.toFixed(3),C.style.setProperty("--fill",R<0?"255 64 138":"31 255 209"),C.style.setProperty("--energy",.05+.26*Math.abs(Math.tanh(R))),C.onclick=()=>w(A),x.append(C)}w(a)}o.onchange=()=>{i=+o.value,S()},S()}return c}var Y0={self:2.69,cross:3.15,mlp:6.22};function h3(n,t=n.tokens.length-1){let e=n.input[t],i=[];for(let[s,r]of n.layers.entries()){let a=function(l,c,h,f,u){let d=0;for(let g=1;g<f.length;g++)Math.abs(f[g])>Math.abs(f[d])&&(d=g);let m=Math.sqrt(f.reduce((g,x)=>g+x*x,0)/f.length);i.push({kind:l,l:s,token:t,name:c,color:h,channel:d,rms:m,at:-9.6+s*7+Y0[l],before:e[d],update:f[d],after:u[d]}),e=u},o=r.rows[t];a("self","Self","#ffbb67",o.attention,o.selfResidual),o.cross&&a("cross","Cross","#ff7eaf",o.cross.update,o.residual),a("mlp","MLP","#bc8aff",o.down,o.output)}return i}function tp(n,t,e){let i=-12+24*n,s=(i+10.395)*Math.PI/3.5,r=Math.min(1,Math.max(0,(12-Math.abs(i))/1.42)),o=r*r*(3-2*r);return[i,.038+t*.134+.158*o*Math.sin(2*s),e*(2.5+o*(1.58-.47*Math.cos(2*s)))]}var u3=`
vec3 bypassPoint(float t,float lane,float side) {
 float x=-12.+24.*t, angle=(x+10.395)*1.795195802;
 float envelope=smoothstep(0.,1.42,12.-abs(x));
 return vec3(x,.038+lane*.134+.158*envelope*sin(angle),side*(2.5+envelope*(1.58-.47*cos(angle))));
}`;var d3=n=>n.map(t=>(100*t).toFixed(1)+"%").join("  "),K0=(n,t)=>n==="LayerNorm"?"\u03BC "+t.mean.toFixed(4)+" \xB7 \u03C3\xB2 "+t.variance.toFixed(4):"RMS "+t.rms.toFixed(4);function f3(n,t,e){let i=t.source?n.encoder:n,{stat:s}=ys(i,t.layer,e,t.site);return["Self","MLP","Cross"][t.site]+" \xB7 T"+(e+1)+" \xB7 "+K0(n.cfg.norm,s)}function Z0(n,t=!1){let e=t?n.encoder:n,{tokens:i,embeddings:s,layers:r,cfg:o}=e,a=[],l=(h,f,u,d,m,g=0,x=0)=>{a.push({x:h,label:(t?"Encoder \xB7 ":"")+f,section:u,values:d,readout:m,layer:g,focus:x,source:t,tokens:i,skip:e.reuse})},c=i.join("  \xB7  ");l(-13,"Embedding","Input",s,c),l(-11.24,"Position","Position",e.input,o.position+" \xB7 "+c);for(let[h,{cache:f,rows:u,store:d}]of r.entries()){let m=-9.6+7*h,g=(y,v,...b)=>l(m+y,"Block "+(h+1)+" \xB7 "+v,...b,h),x=u.at(-1),p=o.norm,_=y=>u.map(v=>v[y]);g(0,p,"Normalization",f.map(y=>y.pre.output),K0(p,f.at(-1).pre)),a.at(-1).site=0,g(.79,t?"Q \xB7 K \xB7 V":"Q \xB7 KV cache",t?"Encoder":"KV cache",f.map(y=>y.Q.flat()),t?"4 queries \xB7 "+e.groups+" KV groups":o.precision+" \xB7 "+d.bytes+" B \xB7 "+e.reuse+" reused tokens"),g(1.26,"Weighted values","Attention",u.map(y=>y.heads.flatMap(v=>v.value)),"Head 1 \xB7 "+d3(x.heads[0].weights)),a.at(-1).transfer=t?"encoder":"self",g(1.72,"Attention","Attention",_("attention"),"Output projection \xB7 C1 "+x.attention[0].toFixed(4)),g(Y0.self,"Residual","Residual",_("selfResidual"),"After attention \xB7 C1 "+x.selfResidual[0].toFixed(4)),x.cross&&(g(2.805,p,"Normalization",u.map(y=>y.cross.pre.output),K0(p,x.cross.pre)),a.at(-1).site=2,g(2.92,"Cross-attention","Cross-attention",u.map(y=>y.cross.update),"Source \xB7 "+d3(x.cross.heads[0].weights)),a.at(-1).transfer="cross",g(Y0.cross,"Residual","Residual",_("residual"),"After cross-attention \xB7 C1 "+x.residual[0].toFixed(4))),g(3.42,p,"Normalization",u.map(y=>y.post.output),K0(p,x.post)),a.at(-1).site=1,g(4.88,"Feed-forward","Feed-forward",_("down"),o.mlp+" \xB7 16 \u2192 32 \u2192 16"+(x.routing.length>1?" \xB7 Expert "+(x.expert+1):"")),g(Y0.mlp,"Residual","Residual",_("output"),"After MLP \xB7 C1 "+x.output[0].toFixed(4))}if(t)l(11.3,"Source memory","Encoder",e.context,i.length+" normalized source vectors",2),a.at(-1).memory=!0;else{let h=e.ranking.slice(0,3).map(u=>u.token+" "+(100*u.p).toFixed(2)+"%").join(" \xB7 "),f=i.length-1;l(11.93,"Final norm","Output",[e.final.output],o.norm+" \xB7 "+K0(o.norm,e.final),2,f),l(13.46,"Logits","Output",[],h,2,f),l(14.87,"Sampling","Output",[],h,2,f)}return a}function u7(n,t){let e=n.length*Math.max(0,Math.min(1,t)),i=Math.min(n.length-1,Math.floor(e)),s=n[i],r=n[i+1]||s;return{step:s,x:s.x+(e-i)*(r.x-s.x),phase:e-i}}function p3(n,t){let e=t>8e3,i=n.encoder&&!n.reuse?e?t*30/27:3200:0,s=e?.17:0,r=e?4/30:0,o=e?18/30:1,a=Z0(n),l=i?Z0(n,!0):[],c=[...l,...a];function h(m){let g=m<i,x=g?(m/i-r)/o:((m-i)/t-s)/(1-s);return{...u7(g?l:a,x),elapsed:m,done:m>=i+t}}function f(m){return m<l.length?(r+m/l.length*o)*i:i+t*(s+(1-s)*(m-l.length)/a.length)}function u(m){return f(Math.min(c.length-1,Math.max(0,m))+.33)}function d(m){return m<=0?0:m>=c.length?t+i:m===l.length?i:f(m)}return{steps:c,trace:h,seek:u,startAt:d,prefill:i,duration:t}}var d7=[[-15.15,16.35,-4.32,-3.48,-4.13,4.13],[-14.35,-11.23,-2,.89,-3.14,3.18],[-11.76,9.66,-2.87,4.58,-4.22,-3.99],[-10.62,9.86,-3.68,3.54,3.9,4.64],[11.31,14.76,-3.77,3.84,-3.97,3.52],[11.7,16.12,3.2,5.1,-3.28,3.28],[-9.18,7.49,2.2,4.45,-2.93,2.93]],f7=d7.flatMap(([n,t,e,i,s,r])=>[n,t].flatMap(o=>[e,i].flatMap(a=>[s,r].map(l=>[o,a,l])))),p7=.5/Math.tan(21*Math.PI/180);function m3(n,t){let e=t*p7,i=t<=600,s=t<=740,r=(n*.5-(s?16:n*.0245+(n>850?139:36)))/e,o=(n*.5-(n<=760?n*.02+42:n*.03+52))/e,a=(t*.5-(i?131:s?184:n<=760?t*.12+99:t*.128+100))/e,l=(t*.5-(i?115:n<=760?124:160+t*.02))/e,c=Math.min(1,Math.max(0,(n/t-.433)/.467)),h=(12.2+49.45*c)*Math.PI/180,f=(45-22.71*c)*Math.PI/180,u=Math.cos(h),d=Math.sin(h),m=Math.cos(f),g=Math.sin(f),x=-1/0,p=1/0,_=-1/0,y=1/0;for(let[T,E,M]of f7){let w=u*T-d*M,A=d*T+u*M,R=g*w+m*E,C=m*w-g*E;x=Math.max(x,A-o*C),p=Math.min(p,A+r*C),_=Math.max(_,R-a*C),y=Math.min(y,R+l*C)}let v=Math.max((x-p)/(r+o),(_-y)/(a+l)),b=.5*(p+x+(r-o)*v),S=.5*(y+_+(l-a)*v);return{target:[d*b+u*g*S,m*S,u*b-d*g*S],offset:[-u*m*v,g*v,d*m*v]}}function So(n,t){let e=n/t;if(t>=461&&n>=240&&e<.84)return m3(n,t);let i=e<.9,s=i&&t<=460?Math.max(1,.51/e,.52+364/t):Math.max(.84,1.46/e,.56+295/t),r=[-1.6,.02,0],o=(i&&t<=460?[-39.5,24.14,3.06]:[-16.35,14.1,30.29]).map(f=>s*f);if(t<461||n<240||e>=1.16)return{target:r,offset:o};let a=m3(n,t),l=(e-.84)/.32,c=l*l*(3-2*l),h=(f,u)=>f.map((d,m)=>d+(u[m]-d)*c);return{target:h(a.target,r),offset:h(a.offset,o)}}var Si=["Architecture","Embedding","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Training","Quantization"];function g3(n,t){return n==="architectures"?0:n==="cache"?5:t.family==="positional"?2:n==="attention"?4:["fp8","gptq","awq"].includes(t.slug)?10:{"embeddings-tokenization":1,normalization:3,"residual-depth":6,activations:7,"ffn-moe":7,inference:8,training:9}[t.family]}var m7=[[-12.68,-2.5,4.13,6],[-12.68,-1.45,4.13,5],[-11.42,3.43,-4.04,7],[-9.57,3.26,3.95,4,3],[-8,3.74,-4.04,6,3],[-8,-3.68,4.42,8,3],[-6.18,-1.04,3.95,3,3],[-4.6,3.86,-4.04,6,3],[14,-1.49,4.07,5],[2.65,-3.68,4.42,5],[10.5,-3.82,4,3]],g7={attention:"attention",techniques:"techniques",cache:"kv-cache",architectures:"architectures"};function x7(n){let t=Si.map(()=>0),e=[...t];for(let[i,s]of Object.entries(n))for(let r of s)e[g3(i,r)]++;return Object.entries(n).flatMap(([i,s])=>s.map(r=>{let o=g3(i,r),a=i+"-"+(r.slug||r.id),[l,c,h,f,u=1]=m7[o],d=t[o]++,m=Math.ceil(e[o]/u),g=Math.floor(d/m),x=d%m,p=h<0?-1:1,_=Math.min(m,e[o]-m*g),y=Math.ceil(_/f),v=[l+7*g+p*(x%f-(f-1)/2)*.38,c+.36*(y-1-Math.floor(x/f)),h];return{id:a,stage:o,bank:g,point:v,index:d,total:e[o],banks:u,side:p,rack:{center:[l+7*g,c+.18*(y-1),h],cols:f,rows:y},raw:r,search:(Si[o]+" "+i+" "+Object.values(r).join(" ")).toLowerCase()}}))}var y7={attention:120,techniques:76,cache:48,architectures:12};async function v7(n,t){for(let e=0;e<2;e++){let i=new AbortController,s=setTimeout(()=>i.abort(),6e3);try{let r=await fetch("./data/"+t+".json",{signal:i.signal,cache:e?"reload":"default"});if(!r.ok)throw Error(t+" returned HTTP "+r.status);let o=await r.json();if(!Array.isArray(o)||o.length!==y7[n]||o.some(a=>!a?.name||!(a.slug||a.id))||new Set(o.map(a=>String(a.slug||a.id))).size!==o.length)throw Error("Incomplete "+t+" catalog");return o}catch(r){if(e)throw r}finally{clearTimeout(s)}await new Promise(r=>setTimeout(r,240))}}async function x3(n=()=>{}){let t=0,e=!1;n(0);let i=await Promise.all(Object.entries(g7).map(async([r,o])=>{let a=await v7(r,o);return t+=a.length,e||n(t),[r,a]})).catch(r=>{throw e=!0,r}),s=x7(Object.fromEntries(i));if(s.length!==256||new Set(s.map(r=>r.id)).size!==256)throw Error("Incomplete atlas");return s}var Ra=n=>document.querySelector(n),Yn=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),j0=n=>String(n).normalize("NFKD").toLowerCase().replace(/\p{M}+/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim(),np=n=>n.raw.slug||n.raw.id,ep=n=>({architectures:"Architecture",attention:"Attention",techniques:"Technique",cache:"KV cache"})[n.id.split("-")[0]],y3={formula:"Formula",composition:"Component ratio",complexity:"Time and memory",stateNote:"KV state",shrinks:"What shrinks",claim:"Reported result",claimX:"Reported multiplier",phase:"Phase",training:"Training requirements",tradeoff:"Tradeoff",risk:"Risks",adopters:"Adopters",usedIn:"Used in",impl:"Implementations",kernelNote:"Kernel notes",role:"Role",exactness:"Exactness",maturity:"Maturity",pattern:"Attention pattern",status:"Status",aliases:"Also known as",tags:"Explore tags",verification:"Source verification",verified:"Verified in the catalog",prominence:"Prominence",inPost:"Included in the original post"},ou=["#66e6db","#9daeff","#ffbd80","#f599be"];function _7(n){return'<div class="shares" aria-hidden="true">'+n.map((e,i)=>'<i style="flex:'+e.share+";background:"+ou[i%ou.length]+'"></i>').join("")+"</div>"+n.map((e,i)=>'<div class="portion" style="--c:'+ou[i%ou.length]+'"><span>'+Yn(e.label)+"</span><b>"+e.share+"</b></div>").join("")}function b7(n,t){return n==="composition"?_7(t):n==="formula"?'<code class="formula" role="math">'+Yn(t)+"</code>":n==="tags"||n==="aliases"?t.map(e=>'<button type="button" data-tag="'+Yn(e)+'">'+Yn(e)+"</button>").join(""):n==="claimX"?Yn(t)+"\xD7":typeof t=="boolean"?t?"Yes":"No":Yn(t)}function M7(n,t,e){if(!t)return 0;let{name:i,slug:s,terms:r,aliases:o,compact:a}=n;return s===t||i===t?500:o.includes(t)?450:a===t.replaceAll(" ","")?410:e.every(l=>r.includes(l))?(i.startsWith(t)?180:i.includes(t)?110:0)+(s.startsWith(t)?90:s.includes(t)?60:0)+(e.every(l=>i.includes(l))?35:0):-1}function S7(n,t){let e=n.raw,i=t.raw;return np(n)===np(t)?1e3:e.sourceUrl===i.sourceUrl?900:(e.tags||[]).filter(r=>i.tags?.includes(r)).length*16+(e.family===i.family?12:0)+(n.stage===t.stage?4:0)+(e.pattern&&e.pattern===i.pattern?5:0)}function ip(n){return"#flight/"+n.stage+(n.banks>1?"/"+(n.bank+1):"")}function v3(n,t,{panel:e,close:i,highlight:s}){let r=Si.map((f,u)=>n.filter(d=>d.stage===u)),o=n.map(f=>{let u=f.raw,d=j0(u.name);return{entry:f,name:d,compact:d.replaceAll(" ",""),slug:j0(np(f)),aliases:(u.aliases||[]).map(j0),terms:j0(f.search+" "+JSON.stringify(u.composition||[]))}}),a=new Map(n.map(f=>[f.id,f]));function l(f){let u=Si[f.stage]+(ep(f)===Si[f.stage]?"":" / "+ep(f));return'<a class="result" style="--c:'+t[f.stage][2]+'" href="#node/'+f.id+'">'+Yn(f.raw.name)+"<small>"+Yn(u)+" \xB7 "+Yn(f.raw.family)+" \xB7 "+f.raw.year+"</small></a>"}function c(f=-1,u=""){i(),e("Search atlas",'<input type="search" id="query" placeholder="Name, formula, family\u2026" aria-label="Search entries" autocomplete="off" aria-controls="matches"><select id="district" aria-label="District"><option value="-1">All districts</option>'+Si.map((p,_)=>'<option value="'+_+'">'+p+" \xB7 "+r[_].length+"</option>").join("")+'</select><p id="total" aria-live="polite"></p><div id="matches"></div>');let d=Ra("#query"),m=Ra("#district"),g=Ra("#matches");d.value=u,m.value=f;function x(){s(null);let p=j0(d.value),_=p.split(" "),y=o.filter(({entry:v})=>m.value==="-1"||v.stage===+m.value).map(v=>({e:v.entry,score:M7(v,p,_)})).filter(v=>v.score>=0).sort((v,b)=>b.score-v.score);g.innerHTML=y.map(({e:v})=>l(v)).join("")||'<p>No stations match these terms.</p><button id="resetFilter">Clear filters</button>',y.length||(Ra("#resetFilter").onclick=()=>c()),Ra("#total").textContent=y.length+" of "+n.length+" entries"}d.oninput=m.onchange=x,x(),d.focus(),u&&d.select(),d.onkeydown=p=>{p.key==="Enter"&&g.querySelector("a")?.click(),p.key==="ArrowDown"&&(p.preventDefault(),g.querySelector("a")?.focus())},g.onkeydown=p=>{if(!["ArrowDown","ArrowUp"].includes(p.key))return;p.preventDefault(),p.stopPropagation();let _=p.key==="ArrowDown"?p.target.nextElementSibling:p.target.previousElementSibling;_?_.focus():p.key==="ArrowUp"&&d.focus()},g.onfocusin=g.onpointerover=p=>{let _=p.target.closest("a");_&&s(a.get(_.hash.slice(6)))},g.onfocusout=g.onpointerleave=()=>s(null)}function h(f){let{raw:u,stage:d,bank:m,banks:g}=f,x=r[d],p=t[d][2],_=Si[d]+(g>1?" / Block "+(m+1):""),y=M=>"#node/"+x[(f.index+M+x.length)%x.length].id,v=ep(f),b=(v===Si[d]?"":v+" \xB7 ")+u.family+" \xB7 "+u.year,S='<div class="neighbors"><a href="'+y(-1)+'" aria-label="Previous station">\u2190</a><span>'+(f.index+1)+" / "+x.length+'</span><a href="'+y(1)+'" aria-label="Next station">\u2192</a><button id="nearby">Browse '+Si[d]+"</button></div>",T=Object.keys(y3).filter(M=>u[M]!=null&&String(u[M])!=="").map(M=>"<dt>"+y3[M]+'</dt><dd data-field="'+M+'">'+b7(M,u[M])+"</dd>").join(""),E=n.filter(M=>M!==f).map(M=>({other:M,score:S7(f,M)})).filter(M=>M.score>0).sort((M,w)=>w.score-M.score).slice(0,3);e(_,'<article class="entry" style="--tone:'+p+'">'+S+'<div class="stamp">'+Yn(b)+"</div><h2>"+Yn(u.name)+'</h2><p class="intro">'+Yn(u.mechanism||u.tagline)+'</p><div id="nodeActions"><a class="button" href="'+ip(f)+'">Fly to '+(d?t[d][0]:"stack")+" \u2197</a></div><dl>"+T+'</dl><a class="source" target="_blank" rel="noopener" href="'+Yn(u.sourceUrl)+'">'+Yn(u.sourceLabel)+' \u2197</a><h3>Related stations</h3><div id="related">'+E.map(({other:M})=>l(M)).join("")+'</div><details id="source-record"><summary>Original record</summary><pre>'+Yn(JSON.stringify(u))+"</pre></details></article>"),Ra("#nearby").onclick=()=>c(d);for(let M of document.querySelectorAll("[data-tag]"))M.onclick=()=>c(-1,M.dataset.tag)}return{open:h,search:c}}var Pa=(n,t)=>n>=480&&t<=500?Math.min(370,n*.57):0;function _3(n,t,e,i=0){let s=Pa(n,t),r=s||n>760,o=n<=760||t<=600,a=o?8:n>=1210?Math.max(176,.03*n+126):12,l=r?n*.98-(s||400)-9:n-8,c=o?60:Math.min(t*.26,198),h=r?o?t-8:t*.957-116:t*.42-7,f=new pn(42,n/t,.09,180),u=[];if(i){let{position:_,offset:y}=Fh(i,0,n,t),v=n/t<.76,b=new N(-7.97,.62+_r(i,v).rise,0);for(let S of L0(i,v))u.push(S.add(b));f.position.copy(_).add(y),f.lookAt(_)}else if(e){let{position:_,offset:y,envelope:v}=Aa(n,t);u.push(...v),f.position.copy(_).add(y),f.lookAt(_)}else{let{target:_,offset:y}=So(n,t);f.position.set(..._).add(new N(...y)),f.lookAt(..._);for(let[v,b,S,T,E,M]of[[-14.84,16.32,-4.43,1.42,-4.43,4.61],[-11.95,10.32,1.42,6.42,-4.36,4.06],[11.9,16.32,1.42,5.16,-3.3,3.3]])for(let w of[v,b])for(let A of[S,T])for(let R of[E,M])u.push(new N(w,A,R))}f.updateMatrixWorld();let d=1/0,m=-1/0,g=1/0,x=-1/0;for(let _ of u){let y=_.project(f),v=y.x*n/2,b=-y.y*t/2;d=Math.min(d,v),m=Math.max(m,v),g=Math.min(g,b),x=Math.max(x,b)}let p=Math.max(.1,Math.min(i?2.65:.95,(l-a)/(m-d),(h-c)/(x-g)));return{w:n,h:t,dual:e,tokens:i,scale:p,dx:(n-a-l+p*(d+m))/2,dy:(t-c-h+p*(g+x))/2}}function b3(n,t,e){let{point:i,side:s,rack:r}=n,o=Pa(t,e),a=!o&&t<=760,l=o||a?10:t>=1210?190:18,c=a?t-10:t*.98-(o?o+10:420),h=o||a?64:96,f=o?e-10:a?e*.42:e-(e<490?110:149),u=e/(2*Math.tan(21*Math.PI/180)),d=i[2]+s*.19,m=!!o||a||c-l<468||f-h<290,g=m?i:r.center,x=Math.min((c-l)/(.38*r.cols+.28),(f-h)/(.36*r.rows+.25)),p=m?Math.max(160,Math.min(278,e*.31)):Math.max(177,Math.min(290,x)),_=u/p,y=-.136+s*(i[0]-g[0])*.075,v=.102+(i[1]-g[1])*.06,[b,S,T,E]=[Math.sin(y),Math.cos(y),Math.sin(v),Math.cos(v)],M=(t-l-c)*.5/p,w=(h+f-e)*.5/p;return{target:[g[0]+s*(S*M-T*b*w),g[1]+E*w,d-s*(b*M+T*S*w)],offset:[s*b*E*_,T*_,s*S*E*_]}}function M3(n,t){let e=Math.max(...n);return e+Math.log(n.reduce((s,r)=>s+Math.exp(r-e),0))-Fn(n,t)}function w7(n,t,e=.1,i="SGD"){let s=n.final.output,r=i==="Smooth 0.1"?.1:0,o=n.vocab.map((g,x)=>r/n.vocab.length+(x===t?1-r:0)),a=bo(n.logits),l=a.map((g,x)=>g-o[x]),c=l.map(g=>s.map(x=>g*x)),h=Math.sqrt(c.reduce((g,x)=>g+Fn(x,x),0)),f=i==="Clip 1.0"&&h>1?1/h:1,u=n.unembedding.map((g,x)=>g.map((p,_)=>p-e*f*c[x][_])),d=u.map(g=>Fn(g,s)),m=bo(d);return{target:t,rate:e,method:i,labels:o,current:a,delta:l,gradient:c,magnitude:h,clip:f,weights:u,logits:d,next:m,before:M3(n.logits,o),after:M3(d,o)}}function S3(){let n=new Map,t=new WeakMap,e={target:5,method:"SGD",rate:.1};function i(r){t.has(r)||t.set(r,r.unembedding);let{weights:o,steps:a}=n.get(r.cfg.checkpoint)??{weights:null,steps:0};return r.unembedding=o??t.get(r),r.logits=r.unembedding.map(l=>Fn(l,r.final.output)),Object.assign(r,B0(r,r.cfg.temperature)),r.lesson={...w7(r,e.target,e.rate,e.method),steps:a},r}function s(r,o){return o==="step"?n.set(r.cfg.checkpoint,{weights:r.lesson.weights,steps:r.lesson.steps+1}):o==="reset"?n.delete(r.cfg.checkpoint):e={...e,...o},i(r)}return{attach:i,change:s}}function au(n,t,e,i=!1){let{lesson:s}=t;n.replaceChildren();let r=(a,l,c,h,f=u=>u)=>{let u=document.createElement("select");u.setAttribute("aria-label",a),u.id=(i?"learn-":"train-")+l,c.forEach((d,m)=>u.add(new Option(f(d),m))),u.selectedIndex=h,u.onchange=()=>e({[l]:l==="target"?u.selectedIndex:c[u.selectedIndex]}),n.append(u)};if(r("Target word","target",t.vocab,s.target,a=>"\u2192 "+a),i){let a=["SGD","Smooth 0.1","Clip 1.0"];r("Update rule","method",a,a.indexOf(s.method));let l=[.01,.05,.1,.2];r("Learning rate","rate",l,l.indexOf(s.rate),c=>"\u03B7 "+c)}let o=(a,l)=>{let c=document.createElement("button");c.type="button",c.id=(i?"learn-":"train-")+a,c.textContent=l,a==="step"&&(c.className="teach"),a==="reset"&&(c.disabled=s.steps===0),c.onclick=()=>e(a),n.append(c)};o("step","Train \xD71"),o("reset","Reset")}function w3(n,t){let{target:e,labels:i,current:s,next:r,gradient:o,delta:a,method:l,steps:c,before:h,after:f,clip:u,magnitude:d,rate:m,weights:g}=n.lesson,x=_=>_.toFixed(5),p=_=>(100*_).toFixed(3)+"%";return"<dt>Step "+c+" \xB7 target \u201C"+n.vocab[e]+'\u201D</dt><dd id="loss">Loss '+x(h)+" \u2192 "+x(f)+"<br>Probability "+p(s[e])+" \u2192 "+p(r[e])+'</dd><dd id="trainingControls"></dd><dd>This previews one update to the output matrix at temperature 1. Train \xD71 applies it to future predictions in this tab. Reset restores this checkpoint. Reload clears your updates to both checkpoints.</dd><dt>Target logit gradient</dt><dd>p \u2212 y = '+x(s[e])+" \u2212 "+x(i[e])+" = "+x(a[e])+"</dd><dt>Cross-entropy \xB7 \u2212\u03A3 y log p</dt><dd>"+(l==="Smooth 0.1"?"Mix the target with 10% uniform probability. ":"")+"\u2016\u2207W\u2016 = "+x(d)+(l==="Clip 1.0"?" \xB7 clip factor "+x(u):"")+"<br>W\u2032 = W \u2212 "+m+" \xD7 "+x(u)+" \xD7 \u2207W</dd>"+t("Label distribution",i,e)+t("Current softmax",s,e)+t("\u2202L / \u2202logits",a,e)+t("Hidden state",n.final.output)+t("\u2202L / \u2202W \xB7 target row",o[e])+t("Current weights",n.unembedding[e])+t("Weights after step",g[e])+t("Next softmax",r,e)}var cu=n=>new pr(n.map(t=>new N(...t)),!1,"catmullrom",.5),T3=cu([[-22,10,19],[-22,7,13],[-21,6,8],[-19,4.9,5],[-17.3,3.2,3.1],[-15.3,1.7,1.3],[-13.2,1.06,.3],[-11.42,.6,.17],[-10,.41,.16],[-8.3,.397,.14],[-6.6,.395,.08],[-4.85,.396,.06],[-3.1,.399,.1],[-1.5,.4,.18],[-.82,.39,.67],[-.84,.39,2.2],[-.88,.52,4.46],[-.68,1.42,6.8],[.26,3.08,8.36],[1.42,5,9.03],[3.14,7,8.82],[5.05,8,8.1],[7.32,8,7.9],[9.87,7.6,8.33],[12.6,7.2,9.59],[15.2,6.6,10],[17.5,6.27,9.83],[19,6,9]]),E3=cu([[-13,0,0],[-13,.05,0],[-13,.15,0],[-13,.3,0],[-12.8,.42,0],[-12,.44,0],[-10.4,.4,.1],[-8,.42,.14],[-6.1,.4,.14],[-4.4,.4,.18],[-3,.41,.18],[-1.7,.41,.21],[.13,.4,.15],[1.6,.4,.12],[2.3,.41,.15],[2.55,.43,.35],[2.36,.6,1],[2.15,.88,1.4],[2.17,1,1.6],[2.6,1.3,1.6],[3.9,1.38,1.38],[6,1.5,.73],[7.7,1.47,.36],[9.65,1.3,.15],[12,1.3,0],[13.6,1.32,0],[13.77,1.24,0],[13.8,1.18,0]]),T7=cu([[-29,23,8],[-26,19,3],[-23,14,-1.5],[-20,10,-4.6],[-18,8.7,-6.12],[-16.27,9.12,-6.41],[-14.4,9.65,-6.35],[-12.77,10.1,-6.11],[-11.36,10.67,-6.27],[-9.9,10.96,-6.82],[-8.46,10.86,-7.65],[-6.98,10.28,-8.34],[-5.76,9.62,-8.98],[-4.45,9.37,-9.66],[-2.87,9.14,-10.17],[-1.11,9.22,-10.01],[.67,9.54,-9.42],[2.56,10.27,-8.65],[4.52,11.25,-7.11],[6.78,12.03,-5.91],[9.28,12.18,-4.63],[11.71,11.52,-3.72],[13.46,11.28,-2.02],[14.1,11.67,.8],[12.2,14.3,5.6],[7.34,17,11.65],[.04,18.4,17.26],[-8.43,17.96,21.35],[-15.61,16.12,23.2],[-20.15,13.19,22.14],...T3.points.map(n=>n.toArray())]),E7=cu([[-9.6,2.7,-10],[-11.05,2.9,-10.5],[-12.2,3.12,-11],[-13.2,3.71,-11],[-12.7,4.07,-11],[-11.07,4.52,-11],[-9.17,4.91,-11],[-7.98,5.22,-11],[-6.8,5.25,-11],[-5.27,5.24,-11],[-3.66,5.25,-11],[-2.33,5.25,-11],[-1.23,5.26,-11],[-.26,5.26,-11],[1.05,5.26,-11],[2.8,5.28,-11],[4.27,5.29,-11],[5.29,5.31,-11],[6.21,5.36,-11],[7.66,5.82,-11],[9.36,6.87,-11],[10.76,7.29,-11],[11.23,7.37,-11],[10.51,6.73,-10.7],[7.7,5.16,-9.34],[4.35,3.97,-7.1],[.15,3.22,-5.4],[-4.56,2.42,-3.7],[-8.97,1.13,-1.77],[-12.12,.33,-.53],...E3.points.map(n=>n.toArray())]),A7=n=>n*n*(3-2*n);function A3(n,t,e,i,s,r,o){let a=Math.min(1,Math.max(0,t/(e+i))),l=A7(Math.min(1,t*6/e)),c=(i?E7:E3).getPoint(a),h=(i?T7:T3).getPoint(a);if(i){let f=30*t/i,u=Se.smoothstep(f,0,3.65)*(1-Se.smoothstep(f,22,26)),d=Math.hypot(.83,.5*(.641+(s-1)*Math.min(.86,5/s))),m=Se.clamp(1-2*(o<465?119:177)/o,.3,.7),g=Math.tan(21*Math.PI/180),x=Math.max((d+.61)/(g*r)+1.17,(d+.18)/(g*m)+.64),p=h.distanceTo(c),_=x-p,y=.5*(_+Math.hypot(_,.84));h.sub(c).setLength(p+y*u).add(c)}if(l<1){let f=new Gi().setFromVector3(n.eye.clone().sub(n.center)),u=new Gi().setFromVector3(h.clone().sub(c)),d=-Math.PI/4,m=2*Math.PI;f.theta+=m*Math.round((d-f.theta)/m),c.lerp(n.center,1-l),h.setFromSphericalCoords(Se.lerp(f.radius,u.radius,l),Se.lerp(f.phi,u.phi,l),Se.lerp(f.theta,u.theta,l)).add(c)}return{to:c,eye:h}}function C3(n){let t,{camera:e,controls:i}=n;function s(){n.interrupt(),i.enableDamping=!1,i.update(),i.enableDamping=!0,t={eye:e.position.clone(),center:i.target.clone()}}function r(a,l,c,h){if(!t)return;let{to:f,eye:u}=A3(t,a,l,c,h,e.aspect,innerHeight);i.target.copy(f),e.position.copy(u)}function o(){t=null}return{begin:s,update:r,end:o,active:()=>!!t}}var{atan2:hu,PI:R3,abs:C7,max:lu,min:sp,sin:J0,cos:rp,hypot:R7}=Math,P3=({x:n,y:t,z:e})=>hu(t,R7(n,e));function P7(n){if(n<=0)return 0;if(n>=1)return 1;let t=n>.5?1-n:n,e=t<1/3?.75*(t-J0(3*R3*t)/(3*R3)):1.5*t-.25;return n>.5?1-e:e}function I3(n,t,e,i,s){let r=t.clone(),o=e.clone(),a=n.clone(),l=a.clone().sub(r),c=i.clone(),h=hu(l.x,l.z),f=hu(i.x,i.z)-h,u=hu(J0(f),rp(f)),d=P3(l),m=P3(c),g=l.length(),x=c.length(),p=r.distanceTo(o),_=J0(.5*C7(u)),y=lu(0,sp(1.34-lu(d,m),.21,p*.007+.128*_)),v=lu(0,sp(s-lu(g,x),5,p*.125+sp(g,x)*.115*_)),b=new N;return(S,T,E)=>{if(S<=0){E.copy(r),T.copy(a);return}if(S>=1){E.copy(o),T.copy(o).add(c);return}let M=P7(S),w=4*M*(1-M),A=h+u*M,R=d+(m-d)*M+y*w,C=g+(x-g)*M+v*w,P=rp(R)*C;b.set(J0(A)*P,J0(R)*C,rp(A)*P),E.lerpVectors(r,o,M),T.copy(E).add(b)}}var op=.247,ap=.087;function L3(n){return(n<0?-1:1)*(.09+.91*Math.abs(Math.tanh(n)))}function D3(n,t,e,i,s,r){let o=new Qn(new N(n,.62,t),ap),a=new N,l={section:"Attention",caption:"",box:o.getBoundingBox(new ue),l:e,head:i,token:s,contact(c){return o.containsPoint(c.origin)||!c.intersectSphere(o,a)?1/0:a.distanceTo(c.origin)},resolve(){let c=(a.y-o.center.y)/o.radius,h=Math.min(3,Math.max(0,Math.floor(2-c/op)));return{...l,key:{band:h},caption:"H"+(i+1)+" \xB7 Q"+(s+1)+" \xB7 C"+(h+1)+" \xB7 "+r[h].toFixed(5)}}};return l}function k3(n,t,e){n.setDrawRange(0,e),e&&(t.clearUpdateRanges(),t.addUpdateRange(0,e),t.needsUpdate=!0)}function F3(n){let t=n.attributes.position.array,e=new to(t.length/3,1).setUsage(Xn);n.setIndex(e);let i=e.array;return(s,r)=>{let[o,a,l,c,h,f]=s.planes,u=0;for(let d=0;d<t.length;d+=3){let m=t[d],g=t[d+1],x=t[d+2],p=m*f.normal.x+g*f.normal.y+x*f.normal.z+f.constant;if(p<-.01)continue;let _=-(.013+r*(p+.12));o.normal.x*m+o.normal.y*g+o.normal.z*x+o.constant<_||a.normal.x*m+a.normal.y*g+a.normal.z*x+a.constant<_||l.normal.x*m+l.normal.y*g+l.normal.z*x+l.constant<_||c.normal.x*m+c.normal.y*g+c.normal.z*x+c.constant<_||h.normal.x*m+h.normal.y*g+h.normal.z*x+h.constant<-.01||(i[u++]=d/3)}k3(n,e,u)}}function N3(n,t,e,i){let s=n.index.setUsage(Xn),r=s.array.slice(),o=s.array,a=n.attributes.position,l=[],c=0,h=new N;for(let[f,u]of[[t*3,t],[e,i]])for(let d=0;d<f;d++){let m=new ue;for(let g=0;g<4*u;g++)m.expandByPoint(h.fromBufferAttribute(a,c*4+g));l.push({box:m.expandByScalar(.004),start:c*6,end:(c+u)*6}),c+=u}return f=>{let u=0,d=-1,m=0;for(let g of l)f.intersectsBox(g.box)&&(g.start!==m&&d>=0&&(o.set(r.subarray(d,m),u),u+=m-d,d=-1),d<0&&(d=g.start),m=g.end);d>=0&&(o.set(r.subarray(d,m),u),u+=m-d),k3(n,s,u)}}var I7=new rt("#ca98ff"),L7=new rt("#6cffe1"),Er=(...n)=>new N(...n),$0=Er();function U3(n,t){let{center:e,vertices:i,values:s,before:r,after:o,key:a}=n,l=i[1].clone().sub(i[0]).multiplyScalar(.21),c=i[3].clone().sub(i[0]).multiplyScalar(.3975),h=e.clone().sub(l).addScaledVector(t,.009),f=h.clone().addScaledVector(c,s[0][2]),u=e.clone().add(l).addScaledVector(t,.009),d=u.clone().addScaledVector(c,s[0][3]-12);return{a:h,b:f,c:u,d,before:r,after:o,channel:a.channel,arch:t.clone().multiplyScalar(.088)}}function z3(n,t,e,i){let{input:s,stat:r,site:o}=ys(n,t,e,i),a=1.44/Math.max(1,...s.map(Math.abs),...r.output.map(Math.abs)),l=s.map((c,h)=>{let f=(h-7.5)*.403,u=r.output[h],d=Er(-.24,1.87,f-.077),m=Er(-.24,1.87+c*a,f-.077),g=Er(-.24,1.87,f+.077),x=Er(-.24,1.87+u*a,f+.077);return{a:d,b:m,c:g,d:x,before:c,after:u,channel:h,arch:Er(-.38,0,0)}});return{layer:t,token:e,site:o,tracks:l,origin:Er(xs(t),xo,0),scale:a}}function D7({a:n,b:t,c:e,d:i,arch:s},r,o=Er()){if(r<=.28)return o.lerpVectors(n,t,r/.28);if(r>=.72)return o.lerpVectors(e,i,(r-.72)/.28);let a=(r-.28)/.44;return o.lerpVectors(t,e,a).addScaledVector(s,4*a*(1-a))}function O3({step:n,phase:t},e,i,s,r){if(n.section!=="Normalization"||t<=0||t>=1)return 0;let o=s>0&&!n.source&&i&&i.layer===n.layer&&i.site===n.site,a=o?i.tracks:e[n.layer][n.site],l=o?i.token:n.tokens.length-1;if(!a||l<n.skip)return 0;let c=0;for(let h of a){let f=h.channel,u=t*1.06-.004*f;if(u<=0||u>=1)continue;let d=Math.min(1,u*16,(1-u)*17)*(o?s:.744);for(let m=0;m<Ze;m++){let g=m/(Ze-1),x=u-g*.094;if(x<0)break;let p=x<.5;D7(h,x,$0),o&&$0.multiplyScalar(s).add(i.origin);let _=p?I7:L7,y=p?h.before:h.after,v=d*(.63+.72*Math.min(1,Math.abs(y)))*(1-.87*g)**2;r[c++]=$0.x,r[c++]=$0.y,r[c++]=$0.z,r[c++]=-8,r[c++]=(o?.54:.136)*(1-.4*g),r[c++]=x,r[c++]=y,r[c++]=_.r*v,r[c++]=_.g*v,r[c++]=_.b*v,r[c++]=l,r[c++]=f,r[c++]=p?21:22}}if(c>r.length)throw new Error("Normalization pulse capacity exceeded");return c/gn}var k7=new rt("#72e3ff"),wo={y:3.602,z:-11,scale:.891,mlp:3.25},cp=n=>({x:xs(n)+1.675,y:.112,z:-5.56,scale:.595}),Js=(...n)=>new N(...n);function F7(n,t,e,i=!1){let s=i?n.encoder:n,r=s.tokens.length-1,{input:o,stat:a}=ys(s,t,r,e),l=e===2&&!i,c=l?cp(t):i?wo:{y:0,z:0,scale:1},{y:h,z:f,scale:u}=c,d=l?"x":"z",m=.202*u,g=Math.max(1,...o.map(Math.abs),...a.output.map(Math.abs)),x=l?c.x:i&&e===1?xs(t)+wo.mlp:xs(t,e),p=(y,v,b)=>l?Js(b,v,-y):Js(y,v,b),_=[];for(let y of[-1,1,0]){let v=y===0,b=v?p(1,0,0):Js(0,1,0),S=v?Js(0,1,0):p(y,0,0),T=v?"y":l?"z":"x",E=b.clone().cross(S),M=p(y*.194*u,(v?3.116:2.92)*u,0).add(Js(x,h,f));for(let w of[-1,1]){let A=M.clone();A[d]+=w*1.955*u;let R=(v?.126:.129)*u,C=8*m,P=new ue().setFromCenterAndSize(A,l?v?Js(C,0,2*R):Js(C,2*R,0):v?Js(2*R,0,C):Js(0,2*R,C)),I=Array.from({length:8},(D,O)=>{let k=w<0?O:O+8,z=A.clone();z[d]+=m*(O-3.5);let H=o[k],q=a.output[k],it=[],ht=[];for(let[$,ot]of[[-1,-1],[1,-1],[1,1],[-1,1]])it.push(z.clone().addScaledVector(E,$*.5*m).addScaledVector(b,ot*R)),ht.push([$,ot,H/g,12+q/g]);return{center:z,vertices:it,values:ht,before:H,after:q,caption:(i?"Encoder \xB7 ":"")+gs[e]+" \xB7 C"+(k+1)+" \xB7 "+H.toFixed(4)+" \u2192 "+q.toFixed(4),section:i?"Encoder norm":"Normalization",token:i?n.tokens.length-1:r,l:t,head:0,key:i?{site:e,channel:k,query:r}:{site:e,channel:k}}});_.push({lamps:I,box:P,normal:S,caption:"",contact(D){return D.direction.dot(S)>=0?1/0:(A[T]-D.origin[T])/D.direction[T]},resolve(D){return I[Math.min(7,Math.max(0,Math.floor((D[d]-P.min[d])/m)))]}})}}return _}function uu(n,t,e,i,s=!1){let r=[[],[]];n.encoder&&!s&&r.push([]);for(let o of r.keys())for(let a of F7(n,t,o,s)){for(let l of a.lamps)e(l.vertices,l.values,k7),r[o].push(U3(l,a.normal));i.push(a)}return r}function B3(n){return new pe({uniforms:{brightness:{value:.019},density:{value:n.density},atmosphere:{value:n.color}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`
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
  }`})}function V3(n,t){n(-10.144,Mr.y,0,.002,1.938,6.65,new rt(-1,0,0),t)}var N7=new rt("#76ffd8"),lp=new rt("#ae7aff"),H3=new rt("#ffac44"),U7=new rt("#ffd171");function G3(n){let t=n.final.output,e=Math.max(1e-10,...t.map(Math.abs)),i=Yf(n);return{state:t.map((s,r)=>({d:r,y:vs(r),value:s,energy:Math.abs(s)/e})),tiles:Qh(n),ports:n.ranking.map(({logit:s,p:r},o)=>({xz:bs(o,n.ranking,n.heightScale),port:ji(o,n.ranking.length),top:Sr+i*s,logit:s,weight:Math.abs(s)*i/.322,p:r,fraction:r/n.ranking[0].p}))}}var Ss=new N;function W3({step:n,phase:t},e,i,s=0){if(n.source||n.section!=="Output")return 0;let r=s>0,o=ui-(r?.148*s:0),a=0;function l(y,v,b,S,T,E,M,w,A,R,C,P,I){if(!R)return;let D=Math.sqrt(R),O=P*D*(1-.79*S)**2;i[a++]=y,i[a++]=v,i[a++]=b,i[a++]=-8,i[a++]=I*(1-.39*S)*(.57+.43*D),i[a++]=T,i[a++]=A,i[a++]=C.r*O,i[a++]=C.g*O,i[a++]=C.b*O,i[a++]=E,i[a++]=M,i[a++]=w}let{state:c,tiles:h,ports:f}=e,u=n.label==="Final norm",d=n.label==="Logits",m=d&&t<.66,g=m?t/.66:d?(t-.66)/.34:t,x=Math.max(0,Math.min(1,12*g,12*(1-g))),p=r?Ta:0,_=r?s:1;for(let y=0;y<Ze;y++){let v=y/(Ze-1),b=g-v*(m?.076:.146);if(b<0)break;if(u)for(let{d:S,y:T,value:E,energy:M}of c)l(o,p+T*_,(3.17+.282*M)*(1-2*b)*_,v,b,-1,S,4,E,M,E<0?lp:N7,1.28*x,.589);else if(m)for(let{rank:S,d:T,y:E,z:M,fraction:w,value:A}of h){let R=r?Sr:-2.47,C=.73*x*(1-.91*b*b);l(o,p+(E+(R-E)*b)*_,M*_,v,b,S,T,5,A,w,A<0?lp:H3,C,.344)}else if(d||n.label==="Sampling")for(let S=0;S<f.length;S++){let{xz:T,port:E,top:M,logit:w,weight:A,p:R,fraction:C}=f[S];d?(r?Ss.set(o,p+_*(Sr+(M-Sr)*b),E*_):iu(T,E,b,Ss),l(Ss.x,Ss.y,Ss.z,v,b,S,-1,6,w,A,w<0?lp:H3,1.61*x,.643)):(r?Ss.set(o,p-2.52*_,(E+.136*(2*b-1))*_):Ss.set(T.x+.375,nu+T.height*b,T.z),l(Ss.x,Ss.y,Ss.z,v,b,S,-1,7,R,C,U7,1.57*x,.777))}}if(a>i.length)throw new Error("Output pulse capacity exceeded");return a/gn}function X3(n){return/SwiftShader|llvmpipe|softpipe/i.test(n)?"software":/^(Apple GPU|Generic GPU|WebKit WebGL|WebGL)$/i.test(n)?"generic":"hardware"}function q3(n){let t=n.getParameter(n.RENDERER);if(t&&t!=="WebKit WebGL")return X3(t);let e=n.getExtension("WEBGL_debug_renderer_info");return e?X3(n.getParameter(e.UNMASKED_RENDERER_WEBGL)):"hardware"}function Y3(){let n=null,t=0,e=0,i=0,s=0,r=1/0,o=()=>{t=e=i=s=0,r=1/0};return(a,l)=>{let c=n===null?0:a-n;if(n=l?a:null,!l||c<3||c>500)return o(),!1;if(s=Math.max(s,c),r=Math.min(r,c),i+=c,t++,c>23&&e++,t<12)return!1;let h=i/t>20.5&&e>=4&&(s>39||s-r>6);return o(),h}}var To=(...n)=>new N(...n);function fi(n,t,e=0,i=0){return(s,r=To())=>(r.copy(n).lerp(t,s),r.y+=e*4*s*(1-s),i&&(r.z+=i*Math.sin(s*Math.PI)),r)}var K3=n=>n/(1+Math.exp(-n));function ei(n,t,e,i,s,r=0,o){return{b:n.b,d:n.d,value:t,tint:new rt(n.tint),point:e,start:i,end:s,kind:r,active:n.active,key:n.key,caption:o??n.caption,energy:Math.sqrt(Math.tanh(Math.abs(t)))}}function Z3(n,t,e){let i=n.routing.length>1,s=[];if(i){let r=n.expert,o=n.routing[r];for(let a of[0,1]){let l=fi(To(wr(t,r),3.59,3.322),To(wr(t,a),.984,3.322),0,.19);s.push(ei({b:a,d:r,tint:"#ffc15f",active:!0,key:-1},o,l,0,.167,3,"Expert "+(r+1)+" \xB7 "+(100*o).toFixed(2)+"%"))}}for(let r of e){let{x:o,base:a,tip:l,z:c,w:h,b:f}=r,u=(g,x=To())=>{let p=(f<2?g:1-g)*1.1;return x.set(o-.96*h*Math.min(1,Math.max(0,11-10*p)),a+(l-a)*Math.min(p,1),c)},[d,m]=f<2?[i?.167:0,.332]:f===2?[.519,.7]:[.822,1];s.push(ei(r,r.value,u,d,m))}for(let r of[1,-1]){let o=e.filter(g=>g.active&&g.side===r),a=r>0?3.285:-2.787,l=o.map(g=>To(g.x,a,g.z));o.forEach((g,x)=>{let p=To(g.x,g.tip,g.z);s.push(ei(g,g.value,x<2?fi(p,l[x]):fi(l[x],p),x<2?.332:x===2?.493:.786,x<2?.389:x===2?.519:.822,1))});let[c,h,f,u]=o,d=f.value*n.downWeights[u.d][f.d]*n.routing[n.expert],m="N"+(f.d+1)+" \u2192 C"+(u.d+1)+" \xB7 ";s.push(ei(c,K3(c.value),fi(l[0],l[2],r>0?.423:-.104),.389,.493,2,"SiLU \xB7 "+K3(c.value).toFixed(4))),s.push(ei(h,h.value,fi(l[1],l[2],r>0?.161:-.045),.389,.493,2)),s.push(ei(f,d,fi(l[2],l[3],r>0?.35:-.11),.57,.786,2,m+d.toFixed(4)))}return s}var du=To();function j3(n,t,e,i){let{step:s,phase:r}=n;if(s.source&&!i||s.section!=="Feed-forward"||s.skip>=s.tokens.length)return 0;let o=0,a=s.source?i:t;for(let{start:l,end:c,b:h,d:f,kind:u,value:d,point:m,tint:g,energy:x,active:p}of a[s.layer]){let _=(r-l)/(c-l);if(_<0||_>=1||x===0)continue;let y=u!==0||p,v=y?.196:.145;for(let b=0;b<Ze;b++){let S=b/(Ze-1),T=_-S*v;if(T<0)break;m(T,du);let E=Math.min(1,_*10,(1-_)*10),M=(y?1.37:.638)*x*E*(1-.81*S)**2;e[o++]=du.x,e[o++]=du.y,e[o++]=du.z,e[o++]=-8,e[o++]=(y?.78:.425)*(1-.345*S)*(.63+.37*x),e[o++]=T,e[o++]=d,e[o++]=g.r*M,e[o++]=g.g*M,e[o++]=g.b*M,e[o++]=h,e[o++]=f,e[o++]=u}}if(o>e.length)throw new Error("Feed-forward pulse capacity exceeded");return o/gn}function $3(){return new pe({vertexShader:`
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
 }`})}var J3=Array.from({length:Ji},(n,t)=>{let e=(t-.5)*Math.PI*2/Ji;return[Math.cos(e),Math.sin(e)]});function fu(n,t,e){let i=[],s=[],r=[],o=[],a=[],l=[],c=[];for(let{x:f,y:u,z:d,h:m,w:g,depth:x,side:p,strength:_,tint:y,value:v,active:b}of n){let S=new rt(y),T=[],E=i.length/3,M=u-.5*m,w=u+.5*m,A=(C,P,I,D,O,k)=>{i.push(f+g*C,u+m*I*.5,d+P*x),a.push(S.r,S.g,S.b),o.push(_,v<0?1:0,+b,k),r.push(...D),s.push(...O)},R=l.length;for(let C=0;C<=Ji;C++){let[P,I]=J3[C%Ji],D=new N(P/g,0,I/x).normalize().toArray();for(let k of[-1,1])A(P,I,k,D,[C,k===p?m:0],m);if(C===Ji)break;let O=E+2*C;if(l.push(O,O+1,O+2,O+2,O+1,O+3),e){let k=tu[C][0]/g,z=tu[C][1]/x;T.push([k,z,Kf-.063*Math.hypot(k,z)])}}for(let C of[-1,1]){let P=i.length/3;for(let[I,D]of J3)A(I,D,C,[0,C,0],[I,D],-1);for(let I=1;I<Ji-1;I++)C>0?l.push(P,P+I+1,P+I):l.push(P,P+I,P+I+1)}e&&c.push({x:f,z:d,bottom:M,top:w,end:T,start:R,bounds:new ue(new N(f-g,M,d-x),new N(f+g,w,d+x))})}let h=new ve;for(let[f,u,d]of[["position",i,3],["normal",r,3],["charge",o,4],["pigment",a,3],["uv",s,2]])h.setAttribute(f,new ne(u,d));if(h.setIndex(l),e){let f=h.index.setUsage(Xn),u=f.array;e.push((d,m)=>{let g=0;for(let{start:x,end:p,x:_,z:y,top:v,bottom:b,bounds:S}of c){if(!d.intersectsBox(S))continue;let T=x;for(let[M,w,A]of p){if((m.x-_)*M+(m.z-y)*w>=A)for(let R=0;R<6;R++)u[g++]=l[T+R];T+=6}let E=(Ji-2)*3;if(m.y<b+.064)for(let M=0;M<E;M++)u[g++]=l[T+M];if(m.y>v-.064)for(let M=0;M<E;M++)u[g++]=l[T+E+M]}h.setDrawRange(0,g),g&&(f.clearUpdateRanges(),f.addUpdateRange(0,g),f.needsUpdate=!0)})}return new _e(h,t)}function Q3(n,t,e,{all:i=[],pipes:s,box:r,led:o,plaque:a,zone:l,glow:c,path:h,seed:f}){for(let[u,{rows:d}]of n.layers.entries()){let m=d.length-1,g=d[m],x=O2(g,u,m);i.push(...x);let p="#14243e",_="#2e4063";$i.forEach(([,y,v],b)=>{let S=wr(u,b);for(let E of[-1,1])r(S,E>0?.764:-.488,0,.563,E>0?.342:.136,6.45,_),o(S,E>0?.637:-.456,0,.584,.032,6.51,v);let T=b===2?"SiLU\xD7U":y.toUpperCase();r(S,.832,3.28,.634,.303,.145,p),a(T,v,S,.832,3.354,.619,.202),c(S,1.36,1.69,2.77,v),c(S,-1.26,-1.63,2.31,v),l("Feed-forward",u,S,.832,3.3,.634,.3,.16,0,m,y)});for(let y of x){let{x:v,y:b,z:S,h:T,side:E,depth:M,w,base:A,strength:R,tint:C,key:P,caption:I,active:D}=y;l("Feed-forward",u,v,b,S,2*w,T,2*M,0,m,I,-1,P,O=>Ea(y,O)),(D||R>.34)&&f(v-w,A,S,-9,T*E,.29+.17*R,C)}s[u]=Z3(g,u,x);for(let{kind:y,point:v,tint:b,key:S,caption:T,b:E}of s[u]){if(!y)continue;let M={section:"Feed-forward",l:u,head:0,token:m,key:S,caption:T},w=[0,1,16,18][y];if(h(v,w,[0,.032,.027,.024][y],b,null,M),y===1){let A=v(E<2?1:0);o(A.x,A.y,A.z,.145,.113,.144,b)}}g.routing.length>1&&g.routing.forEach((y,v)=>{let b=wr(u,v),S=3.39,T=v===g.expert,E=T?"#ffc15f":"#667196",M=.21+1.55*y,w=3.62+M*.5;r(b,w,S,.57,M,.47,_),o(b,w,S+.245,.43,M,.016,E),o(b,w+M*.5,S,.5,.068,.43,E),a("E"+(v+1),E,b,3.492,3.63,.51,.23),r(b,3.49,S,.57,.245,.469,p),l("Feed-forward",u,b,w,S,.587,M+.078,.49,0,m,"Expert "+(v+1)+(T?" \xB7 routed":"")+" \xB7 "+(y*100).toFixed(2)+"%")}),l("Feed-forward",u,wr(u,1.5),0,0,2.672,1.1,6.51,0,m,g.routing.length===1?"SwiGLU":"Expert "+(g.expert+1))}return fu(i,t,e)}function tg(n,t){let e=[],i=[],s=[],r=[],o=new me,a=new N,l=new rt,c=n.geometry.attributes,h=[];for(let g=0;g<c.position.count;g+=3)h.push(new N().fromBufferAttribute(c.normal,g));let f=h[0].dot(a.fromBufferAttribute(c.position,0));for(let g=0;g<t;g++){n.getMatrixAt(g,o),n.getColorAt(g,l);let x=new ue;for(let p=0;p<c.position.count;p++)a.fromBufferAttribute(c.position,p).applyMatrix4(o),e.push(a.x,a.y,a.z),x.expandByPoint(a),s.push(...h[Math.floor(p/3)].toArray()),i.push(l.r,l.g,l.b);r.push({bounds:x,center:new N().setFromMatrixPosition(o)})}function u(g,x,p){let _=g.length/3;g.push(...e),x.push(...i);let y=new Float32Array(g.length);y.set(s,3*_);for(let v=0;v<e.length/3;v++)p.push(_+v);return{normalData:y,clip:(v,b,S,T)=>m(v,b,S,T,_)}}let d=new N;function m(g,x,p,_,y){for(let{center:v,bounds:b}of r){if(g.intersectsBox(b)){d.subVectors(x,v);for(let S=0;S<h.length;S++){if(d.dot(h[S])<f-.085)continue;let T=y+3*S;p[_++]=T,p[_++]=T+1,p[_++]=T+2}}y+=c.position.count}return _}return{append:u}}var hp="#101d36",up="#3a5478";function eg(n,{box:t,led:e,path:i,seed:s,zone:r}){let o=["#1da8ed","#3fe7ff","#a8ffef","#20ecc4"],a=h3(n).map(h=>({...h,section:"Residual",key:h.channel,head:0,caption:h.name+" add \xB7 C"+(h.channel+1)+" \xB7 \u0394 "+h.update.toFixed(4)})),c={segments:Array.from({length:169},(h,f)=>{let u=-12+24*f/168,d=a.find(m=>m.at>=u)??a.at(-1);return{...d,caption:"Skip to "+d.name+" \xB7 C"+(d.channel+1)}})};for(let h of[-1,1]){for(let[f,u]of o.entries()){i(m=>new N(...tp(m,f,h)),168,f===2?.051:.034,new rt(u).multiplyScalar(f===2?.85:.73),null,c);for(let m=0;m<6;m++){let g=(m+.05*f+.3*h)/6;for(let x=0;x<=7;x++)s(g,f,h,4,x/7,.126,u)}}for(let{l:f,token:u,kind:d,at:m,channel:g,caption:x,rms:p,color:_}of a){let v=tp((m+12)/24,1.5,h)[2],b=v+h*.2,S=n.encoder&&d!=="mlp"?.344:.448,T=h*3.32,E=d==="cross"?1:-1,M=.237+E*.554;t(m-.56,M,h*2.98,.25,.174,.865,hp),t(m-.56,M,T,.287,.226,.217,up),e(m-.56,M,T+h*.115,.162,.059,.024,_),i(w=>{let A=w*w*(3-2*w);return new N(m-.56*(1-A),M-E*.18*w*w*w,T+(v-T)*(2*w-w*w))},12,.064,_,null,{section:"Residual",l:f,token:u,caption:x,head:0,key:g}),s(m,h,v,-6,E,.86,_),t(m,.237,v,S,.798,.358,hp);for(let w of[-1,1])t(m,.237+w*.351,v,S+.052,.118,.457,up),e(m,.237+w*.351,b+h*.033,S*.81,.036,.018,_);t(m,.237,b,S-.01,.47,.052,up),t(m,.237,b+h*.036,S-.05,.398,.035,hp);for(let[w,A]of[[.235,.05],[.05,.264]])e(m,.237,b+h*.062,w,A,.011,_);s(m,.237,b+h*.076,-5,p,0,_),r("Residual",f,m,.237,b,S+.04,.8,.39,0,u,x,-1,g)}}}function ng(){return new pe({vertexShader:`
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
 }`})}function ig(n,t,e,i,s,r){let o=Math.min(1.65,e)*(i==="Performance"?.8:1),a=Math.max(1,n*t),l=i==="Cinematic"?8294400:i==="Performance"?11e5:s?161e4:27e5,c=Math.floor(r/1.55)/Math.max(1,n,t);return Math.min(o,Math.sqrt(l/a),c)}function sg(){let n=0,t=0,e=0,i=0,s=1,r=1;function o(){n=t=e=0}function a(c){return o(),i=0,r=s=c,r}function l(c,h,f,u=!1){return!h&&u&&c>=3&&c<=500?r:!h||c<3||c>500?(i>=105&&(r=Math.min(s,r+(f?.045:.095)),i=0),o(),r):(n++,e=f&&c>=48?e+1:0,c>22?(t+=c>40?2:1,i=Math.max(0,i-20)):i++,(n>=21||e>=6)&&(t>=4&&(r=Math.max(f?.435:.57,r*(t>=9?.82:.9)),i=0),o()),r)}return{observe:l,reset:a}}function rg(n){let t=n.index.setUsage(Xn),e=t.array,i=e.slice(),s=n.getAttribute("position"),r=new N,o=new N,a=new N,l=[];for(let c=0;c<i.length;){let h=c+3;for(;h<i.length&&i[h]===i[c];)h+=3;let f=new ue;for(let m=c;m<h;m++)f.expandByPoint(a.fromBufferAttribute(s,i[m]));r.fromBufferAttribute(s,i[c]),o.fromBufferAttribute(s,i[c+1]).sub(r),a.fromBufferAttribute(s,i[c+2]).sub(r);let u=o.clone().cross(a).normalize(),d=u.dot(r)-.16;l.push({bounds:f,center:f.getCenter(new N),normal:u,offset:d,i:c,j:h}),c=h}return(c,h)=>{let f=0;for(let u of l)if(!(u.normal.dot(h)<u.offset-87e-5*h.distanceToSquared(u.center)||!c.intersectsBox(u.bounds)))for(let d=u.i;d<u.j;d++)e[f++]=i[d];n.setDrawRange(0,f),f&&(t.clearUpdateRanges(),t.addUpdateRange(0,f),t.needsUpdate=!0)}}function og(){let n=new pe({vertexShader:`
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
    if(kind>10.5){
      // Opposed pairs use a common scale for raw and normalized values.
      // Position zero stays dark for a zero input, including under minification.
      float a=u<0.?pattern.z:kind-12.;
      vec3 tint=u<0.?vec3(.59,.255,1.):vec3(.061,1.,.76);
      vec2 q=abs(vec2(abs(u)-.42,v));
      float shoulder=max(max(q.x-.338,q.y-.883),q.x+q.y-1.118);
      float border=stripe(shoulder,.061,max(dx,dy));
      float well=(1.-smoothstep(-dx,dx,shoulder));
      float strip=1.-smoothstep(.211-dx,.211+dx,q.x);
      float lo=min(0.,a)*.795,hi=max(0.,a)*.795;
      float power=strip*(smoothstep(lo-dy,lo+dy,v)-smoothstep(hi-dy,hi+dy,v));
      float ridge=clamp(.58+.53*v-.37*u,0.,1.);
      c=face*(.64-.57*well)+vec3(.008,.019,.044)*well;
      c+=vec3(.094,.15,.237)*border*ridge;
      c+=vec3(.35,.42,.56)*stripe(shoulder-.045,.009,max(dx,dy))*ridge;
      float tick=stripe(abs(mod(v+.0994,.19875)-.0994),.008,dy);
      float scale=tick*stripe(q.x-.274,.016,dx)*(1.-smoothstep(.79,.84,q.y));
      c+=mix(tint,vec3(.55,.78,.914),.46)*scale*.8;
      // Reflections roll off toward the edges of each tube.
      float glass=clamp(1.-q.x*q.x*22.,0.,1.);
      float core=stripe(abs(u)-.333,.028,dx);
      c+=tint*(.038*well+power*(.48+.46*glass+.23*abs(a)));
      c+=vec3(.327,.63,.91)*stripe(v,.011,dy)*.51;
      c+=vec3(.325,.395,.47)*core*(.034+.71*power)*well;
      c+=vec3(.031,.063,.07)*stripe(v+.38-.22*u,.071,dy)*well;
      c+=tint*stripe(v-.795*a,.016,dy)*strip*.43*smoothstep(.015,.08,abs(a));
    }else if(kind>8.5){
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
  }`}),t,e,i,s,r;function o(){t=[],e=[],i=[],s=[],r=[]}function a(h,f,u=0,d=0,m=1,g=!1){let x=new rt(f).toArray(),p=t.length,_=[[-.191,-.134],[-.191,.134],[-.132,.193],[.132,.193],[.191,.134],[.191,-.134],[.132,-.193],[-.132,-.193]];function y(w,A){let R=2.92+w,C=3.45+w,P=.627+w*(2-Math.SQRT2);return[[R,C-P],[R-P,C],[-R+P,C],[-R,C-P],[-R,-C+P],[-R+P,-C],[R-P,-C],[R,-C+P]][A%8]}for(let w=0;w<8;w++){let[A,R]=y(0,w),[C,P]=y(0,w+1),I=Math.hypot(C-A,P-R),D=(P-R)/I,O=-(C-A)/I;for(let k=0;k<_.length;k++){let z=_[k],H=_[(k+1)%_.length],q=H[0]-z[0],it=H[1]-z[1],ht=Math.hypot(q,it),$=k%2?3:k===2?1:k===6?2:0,ot=t.length/3;for(let[X,[G,tt]]of[[0,z],[1,z],[1,H],[0,H]]){let[gt,lt]=y(tt,w+X);g?(t.push(h+lt*m,u+gt*m,d-G*m),e.push(O*q/ht,D*q/ht,it/ht)):(t.push(h+G*m,u+gt*m,d+lt*m),e.push(-it/ht,D*q/ht,O*q/ht)),i.push(...x),s.push(I*m*X,($===0?tt:G)*m,I*m,$)}r.push(ot,ot+1,ot+2,ot,ot+2,ot+3)}}if(!g)return;let v=new Float32Array(t.slice(p)),b=new N,S=b.clone(),T=b.clone(),E=b.clone(),M=b.clone();return w=>{let A=1/0;for(let R=0;R<v.length;R+=12)b.fromArray(v,R),S.fromArray(v,R+3),T.fromArray(v,R+6),E.fromArray(v,R+9),(w.intersectTriangle(b,S,T,!0,M)||w.intersectTriangle(b,T,E,!0,M))&&(A=Math.min(A,w.origin.distanceTo(M)));return A}}function l(h,f,u){let d=new N().subVectors(h[1],h[0]).cross(new N().subVectors(h[2],h[0])).normalize(),m=t.length/3;for(let g=0;g<h.length;g++){let x=h[g];t.push(x.x,x.y,x.z),e.push(d.x,d.y,d.z),i.push(u.r,u.g,u.b),s.push(...f[g]),g>=2&&r.push(m,m+g-1,m+g)}}function c(h){let f=new ve;f.setIndex(r);for(let[u,d]of[["position",t],["normal",e],["paint",i],["engraving",s]])f.setAttribute(u,new ne(d,u==="engraving"?4:3));return h&&h.push(rg(f)),new _e(f,n)}return{begin:o,add:a,finish:c,facet:l}}function ag(n,t,e){for(let{rack:i,stage:s,color:r}of n){let{center:[o,a,l],rows:c,cols:h}=i,f=.38*h,u=.36*c,d=Math.sign(l),m=a-u/2,g=a+u/2,x="#102036",p="#293f61",_=new rt(r).multiplyScalar(.45);for(let v=0;v<=c;v++)t(o,m+v*.36,l,f,.032,.284,x);for(let v of[-1,1]){let b=o+v*(f*.5+.027);t(b,a,l,.058,u+.11,.225,p),e(b,a,l-d*.123,.018,u,.025,_),e(b,a,l+d*.123,.018,u,.025,_)}if(t(o,m-.075,l,f+.16,.115,.29,p),t(o,g+.05,l,f+.12,.062,.26,x),e(o,g+.085,l,f*.67,.016,.083,_),s===4||s===7||s===2)for(let v of[-1,1]){let b=o+v*f*.34;t(b,(m-3.1)*.5,l,.118,m+3.1,.14,x),e(b,(m-3.1)*.5,l+.079,.034,m+3.1,.018,_),t(b,-3.07,l+.22,.205,.263,.69,p)}else if(s===3||s===6){let v=s===3?2.23:-1.74;t(o,(m+v)/2,l,.21,m-v,.22,x),t(o,v,l-.234,.24,.261,.646,p)}else if(s===1)for(let v of[-1,1])t(o+.29*v,m-.137,l,.08,.164,.09,p);else m>-2.92?(t(o,(m-3.02)/2,l,.24,m+3.02,.17,p),t(o,-3.05,l-.26,.46,.19,.67,x)):t(o,g+.09,l-.28,f*.8,.18,.87,p)}}function pu(n,t,e,i,s,r){e<8?n.push(t.z*r,t.y*s,r*.5,s*.5):e<16?n.push(t.x*i,t.z*r,i*.5,r*.5):n.push(t.x*i,t.y*s,i*.5,s*.5)}function mu(n=!1){return new pe({uniforms:{mounted:{value:n}},vertexColors:!0,vertexShader:`
  varying vec4 face;
  varying vec3 surface,highlight;
  #ifndef USE_INSTANCING
   attribute vec4 section;
   uniform bool mounted;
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
   vec3 localPoint=p;
   #ifndef USE_INSTANCING
    // The raised deck stores faces in local coordinates. Use the full
    // inverse transpose under its non-uniform lift, then unrotate the
    // view to keep illumination fixed in the room.
    if(mounted){
      p=(modelMatrix*vec4(p,1.)).xyz;
      n=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
    }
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
   gl_Position=projectionMatrix*modelViewMatrix*vec4(localPoint,1.);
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
    }`})}function cg(){return new pe({vertexShader:`
  varying vec3 center,ray,tint;
  varying vec4 light;
  varying float radius;
  attribute vec4 rings;
  void main(){
    light=rings;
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
  varying vec4 light;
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
    // Measure the projected size from the surface normal. Fine details
    // disappear continuously toward the limb and as the globe recedes.
    float px=max(length(dFdx(n)),length(dFdy(n)));
    float reveal=1.-smoothstep(.047,.176,px);
    if(light.x!=0. && reveal>0.){
      vec3 w=n*mat3(viewMatrix);
      float y=2.-w.y/${op};
      float lamp=abs(fract(y)-.5);
      float k=y<1.?light.x:y<2.?light.y:y<3.?light.z:light.w;
      float width=clamp(px*2.2,.009,.45);
      float band=1.-smoothstep(.218-width,.218+width,lamp);
      float inside=1.-smoothstep(.481-px,.481+px,h);
      float dial=abs(fract(atan(w.z,w.x)*1.909859317+.5)-.5);
      float tick=smoothstep(.017,.052,dial);
      float value=abs(k)*.45;
      float fill=1.-smoothstep(value-width,value+width,dial);
      float engraved=1.-smoothstep(.016,.042,abs(h-.54));
      vec3 bezel=vec3(.014,.033,.073)+(.21+.28*rim)*tint*(1.-tick);
      vec3 lamps=mix(vec3(1.,.13,.32),vec3(.035,.93,.79),step(0.,k));
      lamps*=.058+.055*abs(k)+(.38+.69*abs(k))*fill;
      vec3 enamel=mix(bezel*.44,lamps,band);
      enamel+=vec3(.056,.085,.137)*(1.-smoothstep(.031,.097,abs(lamp-.418)));
      enamel+=.39*spec+vec3(.13,.23,.34)*rim;
      vec3 alloy=mix(lit,tint*.29+vec3(.036,.093,.145),engraved);
      lit=mix(lit,mix(alloy,enamel,inside),reveal);
    }
    gl_FragColor=vec4(lit,1.);
  }`})}function lg(){return new pe({transparent:!0,depthWrite:!1,blending:ci,vertexShader:`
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
  `})}function hg(n){let t=new pe({uniforms:{twin:{value:0},horizon:{value:n.background}},vertexShader:"varying vec3 pos; void main(){vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`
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
 }`}),e=new _e(new bi(154,154),t);e.rotation.x=-Math.PI*.5,e.position.y=-4.43,e.renderOrder=4,n.add(e);function i(s){t.uniforms.twin.value=+!!s.encoder}return i.plane=e,i}var ug=(...n)=>new N(...n),dg=6,gu=168,fg={"scaled-dot-product-mha":"Scaled dot|product",mla:"MLA",yoco:"YOCO",csa:"CSA",dsa:"DSA",hca:"HCA",nca:"NCA","infini-attention":"Infini|Attention","hyper-connections":"Hyper|Connections","looped-recurrent-depth":"Recurrent|Depth","mixture-of-depths":"Mixture of|Depths","early-exit":"Early exit","pre-post-ln":"Pre-LN|Post-LN","yarn-ntk":"NTK / YaRN","shaw-relative":"Shaw|Relative","radix-attention":"Radix|Attention","striped-attention":"Striped|ZigZag","nemotron-hybrid":"Nemotron|Hybrid","qwen3-next-stack":"Qwen3-Next|Qwen3.5","stochastic-depth":"Stochastic|depth","peri-ln":"Peri-LN",ul2:"UL2",griffin:"Griffin|Hawk","mamba2-ssd":"Mamba-2|SSD",hgrn2:"HGRN|HGRN2","sparsemax-entmax":"Sparsemax|\u03B1-Entmax","contention-aware-on-device-llm-inference-with-quality-predicted-kv-cache-compres":"On-device|contention","sliding-window":"Sliding|window","multiplicative-attention":"Luong","additive-attention":"Bahdanau","cross-attention":"Cross|attention","learned-absolute-position":"Learned|positions","decoder-only":"Decoder|only","encoder-decoder":"Encoder|Decoder","encoder-only":"Encoder|only","sinusoidal-position":"Sinusoidal","cross-attention-adapter":"Cross-attn|adapter",residual:"Residual","grad-clipping":"Gradient|clipping",sinusoidal:"Sinusoidal",layernorm:"LayerNorm",rmsnorm:"RMSNorm",rope:"RoPE","switch-moe":"Switch|MoE"};function z7(n){let t=n.slug||n.id;if(n.family==="positional"&&["alibi","rope","fire","nope","longrope","sinusoidal","sinusoidal-position"].includes(t))return[{alibi:"ALiBi",rope:"RoPE",fire:"FIRE",nope:"NoPE",longrope:"LongRoPE"}[t]||"Sinusoidal",n.slug?"Technique":"Attention"];if(fg[t])return fg[t].split("|");let e=n.name.split(/ (?=—|–|\()/)[0].trim();if(e.length<=13)return[e];if(!e.includes(" ")&&e.length<=23){let a=e.search(/[a-z0-9][A-Z]/)+1;if(a>=4&&Math.max(a,e.length-a)<=13)return[e.slice(0,a),e.slice(a)]}let i=e.split(/\s+/),s=1/0,r;for(let a=1;a<i.length;a++){let l=i.slice(0,a).join(" "),c=i.slice(a).join(" ");Math.max(l.length,c.length)<s&&(r=[l,c],s=Math.max(l.length,c.length))}if(s<=13)return r;let o=t.replaceAll("-"," ");return o.length<12?[o]:s<=19?r:[e.slice(0,11)+"\u2026"]}function O7(n,t,e,i,s){let r=t%dg*gu,o=Math.floor(t/dg)*gu;n.save(),n.translate(r,o);let a=n.createLinearGradient(9,0,91,160);a.addColorStop(0,"#223953"),a.addColorStop(.52,"#0c192b"),a.addColorStop(1,"#0b1424"),n.fillStyle=a,n.fillRect(0,0,gu,gu),n.lineWidth=2,n.strokeStyle="#466180",n.beginPath(),n.roundRect(6,6,156,156,10),n.stroke(),n.fillStyle=i,n.beginPath(),n.roundRect(12,14,5,29,2),n.fill(),n.font="600 20px monospace",n.textAlign="left",n.textBaseline="middle",n.fillText(String(s).padStart(2,"0"),24,29),n.fillStyle="#9fb7d3",n.font="500 17px monospace",n.textAlign="right",n.fillText(String(e.raw.year),149,29),n.fillStyle="#0a1525",n.beginPath(),n.roundRect(11,52,146,104,7),n.fill(),n.textAlign="center",n.fillStyle="#bfd1ea";let l=z7(e.raw),c=Math.max(...l.map(f=>f.length)),h=Math.min(30,Math.max(16,241/c));n.font="600 "+h+"px Arial,sans-serif",l.forEach((f,u)=>n.fillText(f,84,104+(u-(l.length-1)/2)*31,134)),n.restore()}function pg(n,t,e,i){let s,r,o,a,l,c=!1,h,f,u,d=1,m=new Map,g=new Map;for(let[M,w]of n.entries()){let A=w.stage+"/"+w.bank;m.has(A)||m.set(A,[]);let R={entry:w,index:M,slot:m.get(A).length,number:w.index+1,key:A};m.get(A).push(R),g.set(w,R)}function x(){let M=document.createElement("canvas");M.width=M.height=1024,a=M.getContext("2d"),l=new io(M),l.anisotropy=4,l.colorSpace=Vn,s=new dr(new Cn,new oo({color:16777215,specular:5137015,shininess:31,transparent:!0}),140),s.renderOrder=1,s.frustumCulled=!1,e.add(s),o=new pe({uniforms:{map:{value:l},tone:{value:new rt},chosen:{value:-1},hover:{value:-1},weight:{value:1}},transparent:!0,depthWrite:!0,vertexShader:`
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
   }`})}function p({rack:{center:M,rows:w,cols:A}},R){let C=.38*A,P=.36*w;s.count=0;function I(z,H,q,it,ht,$,ot){let X=s.count++;s.setMatrixAt(X,new me().makeScale(it,ht,$).setPosition(M[0]+z*d,M[1]+H,M[2]+q*d)),s.setColorAt(X,new rt(ot))}let D="#253853",O="#0c1a2e",k="#546d87";I(0,0,.07,C+.086,P+.086,.21,O);for(let z of[-1,1]){I(.5*z*(C+.052),0,.09,.047,P+.091,.19,D),I(.5*z*(C+.066),0,.191,.011,P+.009,.009,R),I(0,.5*z*(P+.056),.07,C+.045,.038,.22,D);for(let H of[-1,1])I(H*(.5*C-.061),z*(.5*P+.027),.11,.146,.063,.162,k),I(H*(.5*C-.061),z*(.5*P+.027),.198,.09,.021,.01,O),I(H*(.5*C-.061),z*(.5*P+.027),.206,.044,.01,.01,R);for(let H=0;H<w;H++){let q=(H-(w-1)*.5)*.36;I(z*(C*.5+.045),q,.16,.062,.224,.098,D);for(let it=-2;it<=2;it++)I(z*(C*.5+.046),q+it*.038,.21,.049,.017,.006,O)}for(let H=0;H<A;H++)I(.38*(H-(A-1)*.5),z*(P*.5+.031),.19,.088,.012,.014,H%2===0?R:k)}s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0}let _=null,y=0;function v(M){r||x(),h=M;let w=m.get(g.get(M).key);if(w!==u){u=w,r&&(e.remove(r),r.geometry.dispose());let A=t[M.stage][2];o.uniforms.tone.value.set(A),a.fillStyle="#0b1727",a.fillRect(0,0,1024,1024),d=M.point[2]<0?-1:1,p(M,A);let R=[],C=[],P=[],I=[];for(let O of u){let{entry:k,slot:z,number:H}=O;O7(a,z,k,A,H);let[q,it,ht]=k.point;for(let[$,ot]of[[0,0],[1,0],[1,1],[0,1]])R.push(q+d*($-.5)*.366,it+(ot-.5)*.348,ht+d*.19),C.push(z),P.push($,ot);for(let $ of[0,1,2,0,2,3])I.push(z*4+$)}let D=new ve;D.setAttribute("position",new ne(R,3)),D.setAttribute("uv",new ne(P,2)),D.setAttribute("slot",new ne(C,1)),D.setIndex(I),l.needsUpdate=!0,r=new _e(D,o),r.renderOrder=2,e.add(r)}o.uniforms.chosen.value=g.get(M).slot,b(f),i.refresh()}function b(M){if(f=M,!u)return;let w=g.get(M),A=w&&u[w.slot]===w?w.slot:-1;o.uniforms.hover.value!==A&&(o.uniforms.hover.value=A,i.refresh())}function S(M,w=!1){let A=w||matchMedia("(prefers-reduced-motion: reduce)").matches;if(!M&&y===0&&!_)return;let R=M&&u===m.get(g.get(M).key);if(M&&(A||R||!c)){if(v(M),_=null,A||R&&y===1){y=1;return}_={from:0,to:1,start:performance.now()}}else r&&(_={from:y,to:0,start:performance.now(),next:M,duration:A?1:230})}function T(M,w){if(!r)return;if(_){let P=Se.smoothstep(w-_.start,0,_.duration||310);if(y=Se.lerp(_.from,_.to,P),P>=1){let I=_.next;_=null,I&&(v(I),_={from:0,to:1,start:w})}i.refresh()}let A=M.position.distanceTo(ug(...h.point))/Math.max(1,innerHeight/1480),R=(M.position.z-h.point[2])*d,C=y*(1-Se.smoothstep(A,8.5,11.6))*Se.smoothstep(R,.18,1);return o.uniforms.weight.value=C,c=C>.2,r.visible=s.visible=C>.001,s.material.opacity=C,i.reading(h.point[2],C),c&&f&&g.get(f).key===g.get(h).key}function E(M){if(!c||Math.abs(M.direction.z)<1e-5)return;let w=(h.point[2]+.19*d-M.origin.z)/M.direction.z;if(w<0)return;let A=M.at(w,ug());for(let R of u){let[C,P]=R.entry.point;if(Math.abs(A.x-C)<.191&&Math.abs(A.y-P)<.181)return{entry:R.index}}}return{pick:E,tick:T,show:S,mark:b,delay(M){_&&(_.start+=M)}}}var Eo="#ffd890",Ia="#ff668e",Q0="#101d36",wi="#324964",xu="#96accc",yu="#060f20",B7=["#4df0db","#74caff","#c797ff","#ff82bc"],Ar=(n,t)=>new rt(n).multiplyScalar(t),mg=n=>(100*n).toFixed(n>.99999?0:2)+"%";function gg(n,t,e,i,s){let r=Math.floor((s.x-1)/4)===t?(s.x-1)%4:0,o=l2(n,t,r,s.y,s.z),{blades:a,selected:l,row:c,width:h,expWidth:f}=o,u=a[l],d=B7[r],{dial:m,ring:g,box:x,beam:p}=e,_=(M,w,A,R,C,P,I=!0)=>{P-C>1e-9&&g(0,0,A,M,w,R,I,C,P)},y=(M,w,A,R)=>m(0,0,w,M,A,R);y(3.57,-.27,.39,wi),y(3.585,-.048,.117,Q0),y(3.542,.07,.108,wi),y(3.49,.147,.102,yu);for(let[M,w,A,R]of[[3.548,-.465,.022,d],[3.56,.017,.012,Eo],[3.495,.134,.028,d],[3.453,.203,.029,wi],[2.976,.21,.021,xu],[2.417,.215,.018,wi],[1.834,.222,.012,d]])g(0,0,w,M,A,R,!0);let v=96;for(let M=0;M<v;M++){let w=M*br/v,A=li(3.575,w,-.142);x(A.x,A.y,A.z,.125,.115,.46,M%8?wi:xu,!1,w);let R=li(3.593,w,.101);x(R.x,R.y,R.z,.071,.056,.026,M%8?Ar(d,.26):d,!0,w)}y(1.812,.236,.203,Q0),y(1.758,.374,.127,wi),y(1.301,.447,.232,yu),y(1.192,.581,.084,Q0),g(0,0,.567,1.258,.031,d,!0),g(0,0,.63,1.143,.016,wi,!0);for(let M=0;M<100;M++){let w=br*M/100,A=li(1.781,w,.436);x(A.x,A.y,A.z,M%5===0?.081:.036,.013,.016,M%5===0?xu:wi,!0,w)}c.value.forEach((M,w)=>{let A=li(1.275,N0(w),.576);x(A.x,A.y,A.z,.144,.181,.057,wi,!1,N0(w)),x(A.x,A.y,.613,.08,.113,.033,Ar(M<0?Ia:"#72fadb",.31+.94*Math.tanh(Math.abs(M))),!0,N0(w))});for(let M of a){let w=l===M.k,A=M.mask?Ia:w?Eo:d,R=M.u,C=R-h*.5,P=R+h*.5;_(3.418,1.516,.219,w?wi:Q0,C,P,!1),_(3.379,.044,.249,Ar(A,w?1:.38),C,P),_(3.028,.024,.249,Ar(A,w?.9:.26),C,P);for(let k of[C,P])p(li(1.906,k,.232),li(3.42,k,.232),.024,w?Eo:wi,w);let I=li(3.205,R,.271);i("K"+(M.k+1),w?Eo:M.mask?Ia:"#eefbff",I.x,I.y,I.z,.742,.288);let D=M.expStart;if(_(2.272,.222,.257,yu,D,D+f),_(2.246,.163,.269,Ar(A,.14),D,D+f),_(2.246,.163,.276,A,D,M.expEnd),M.mask){let k=li(2.17,R,.289);for(let z of[-.76,.76])x(k.x,k.y,k.z,.37,.052,.048,Ia,!0,R+z)}for(let k of M.products){let z=li(2.682,k.a,.258),H=k.v<0?Ia:"#72fadb";x(z.x,z.y,.257,.437,.179,.058,wi,!1,k.a),x(z.x,z.y,.286+k.depth*.5,.364,.164,k.depth,Q0,!1,k.a),x(z.x,z.y,.291+k.depth,.315,.148,.015,Ar(H,.21+k.depth*2.4),!0,k.a);let q=li(2.831,k.a);x(q.x,q.y,.287+.5*k.depth,.021,.134,k.depth,Ar(H,.55),!0,k.a)}let O=Ar(w?Eo:d,M.k%2?.44:.94);_(1.727,.373,Ys,w?Eo:O,M.stop,M.start),M.weight>.007&&p(li(1.353,M.start,Ys+.009),li(1.73,M.start,Ys+.009),.021,yu)}let b="H"+(r+1)+"  \xB7  Q"+(c.q+1);i(b,d,0,.702,.638,1.31,.219),i("K"+(l+1),Eo,0,.367,.639,.782,.275),i(u.mask?"MASK":mg(u.weight),u.mask?Ia:"#f4ffff",0,-.026,.639,1.811,.315),i("\u03A3 EXP",xu,0,-.421,.639,1.03,.197),i(c.sum.toFixed(4),d,0,-.728,.639,1.27,.23);let S=new N,T=new Hn(new N(0,0,1),-c2),E=new Hn(new N(0,0,1),-Ys);return e.zones.push({resolve(M){if(!M.intersectPlane(E,S)||Math.hypot(S.x,S.y)>1.765&&!M.intersectPlane(T,S))return;let w=h2(o,S);if(w<0)return;let A=a[w];return{section:"Attention",l:t,token:c.q,key:w,head:r,caption:"Q"+(c.q+1)+" \u2192 K"+(w+1)+" \xB7 "+(A.mask?A.mask+" \xB7 \u2212\u221E":mg(A.weight)+" \xB7 exp "+A.exp.toFixed(5))}}}),o}var dp=n=>4.79-n*.218,fp=(n,t)=>.08+(n?.36*t:0),pp=(n,t)=>.072+.385*Math.abs(n)/Math.sqrt(3)*t,vu=.862,Ao=new N,V7=new rt("#ffda8d"),xg=new rt("#77cdf8"),yg=new rt("#ff699a"),vg=({d:n})=>n<8?-1:1;function _g(n,t,e,i=new N){let{p:s,energy:r}=t,o=n.y0+.756,a=n.center+vg(t)*(n.span*.5-.031),l=c=>s.z+n.pitch*.49*(1.54*r*c-.77);if(e<.25)return i.set(Zi-.012,s.y,l(e*4));if(e<.52){let c=(e-.25)/.27;return i.set(Zi-.012,s.y+(o-s.y)*c,l(1)+(a-l(1))*c)}return i.set(Zi-.012+2.752*(e-.52)/.48,o,a)}function H7(n,t,e,i=new N){_g(n,t,1,i);let s=(n.y0?3.068:0)+(t.d%8-3.5)*.094;return i.x+=(-9.6-i.x)*e,i.y+=(s-i.y)*e+.29*Math.sin(Math.PI*e),i.z+=(n.center+vg(t)*.047-i.z)*e,i}function mp({step:n,phase:t},e,i,s=0){let r=n.section==="Input";if(!e||!!n.source!=!!e.source||!r&&n.section!=="Position")return 0;let{slots:o,selection:a,offsets:l}=e,c=o.length,h=Math.min(1,6/c/.9),f=o[a.t]?a.t:c-1,u=Math.max(0,a.d),d=0;function m(x,p,_,y,v,b,S,T,E,M){i[d++]=Ao.x,i[d++]=Ao.y,i[d++]=Ao.z,i[d++]=-8,i[d++]=M*(.62+.38*T)*(1-.39*S),i[d++]=b,i[d++]=y;let w=E*T*(1-.83*S)**2;i[d++]=w*v.r,i[d++]=w*v.g,i[d++]=w*v.b,i[d++]=x,i[d++]=p,i[d++]=_}let g=Math.max(0,Math.min(1,t*16,(1-t)*16));if(s&&!r){if(f<n.skip)return 0;let x=[o[f].cells[u].value,l[f][u],n.values[f][u]];for(let p=0;p<3;p++){let _=x[p],y=_<0?yg:p===0?o[f].cells[u].paint:p===1?xg:V7,v=p===2?(t-.5)*2:t*2;if(!(v<0||v>=1||_===0))for(let b=0;b<Ze;b++){let S=b/(Ze-1),T=v-S*.38;if(T<0)break;Ao.set(-13-1.812*s,vu+.219*s,((p-1)*2.064+_*.288*T)*s),m(f,u,10+p,_,y,T,S,Math.sqrt(Math.tanh(Math.abs(_))),Math.min(1,v*10,(1-v)*10)*1.37,.58)}}}else for(let x=n.skip;x<c;x++){let p=o[x];for(let _ of p.cells){let y=n.values[x][_.d];if(!y)continue;let v=Math.sqrt(Math.tanh(Math.abs(y))),b=r?_.paint:y<0?yg:xg,S=_.d%8*.011,T=1.077*t-S;if(T<0||T>=1)continue;let E=s&&f===x&&u===_.d,M=Math.min(g,T*17,(1-T)*17)*(E?2.18:s?.8:r?.636:.443);for(let w=0;w<Ze;w++){let A=w/(Ze-1),R=T-.094*A;if(R<0)break;if(s){let C=fp(x===f,h)+.029+pp(y,h)+.038,P=y<0?-1:1;Ao.set(-13-s*C,vu+dp(_.d)*s,s*(p.center+.89*Math.min(.94,6/c)*.352*R*P))}else r?_g(p,_,R,Ao):H7(p,_,R,Ao);m(x,_.d,r?8:9,y,b,R,A,v,M,E?.571:.388)}}}if(d>i.length)throw new Error("Embedding pulse capacity exceeded");return d/gn}var tc=(...n)=>new N(...n),Ti="#233853",Co="#112138",gp="#6283a7",ec="#ffcb76",Ro="#5debe3",G7="#ff84a9",_u=["#54ffe2","#62bdff","#bc8aff","#ff75af"],xp=(n,t)=>new rt(n).multiplyScalar(t),bg=(n,t=10)=>Array.from(n).length>t?Array.from(n).slice(0,t-1).join("")+"\u2026":n,bu=n=>(100*n).toFixed(1)+"%";function Mg(n,t,e,i,s,r,o,a){let{hit:l,box:c,ring:h,dial:f,beam:u,strand:d}=e,m=ts(n,a,t,s,r,o),{h:g,q:x,k:p,queries:_,keys:y,weights:v}=m,b=y.length,S=_u[g],E=innerWidth/innerHeight<.76?2.78:0,M=k=>3.94+E-(1.13+E/3)*k,w=(k,z,H)=>({section:a?"Cross-attention":"Encoder",l:t,token:a?x:n.tokens.length-1,head:z,key:{query:x,key:k},caption:H}),A=-3,R=3.05,C=Math.min(1.12+E/5,(4.55+E)/b),P=k=>2.245+E*.5+C*((b-1)/2-k);for(let k of[-1,1]){let z=k*3.03;c(z,-.26,0,2.39,.42,1.63,Ti),c(z,-.48,0,2.06,.12,1.44,Co);for(let H of[-.83,.83])c(z+H,-2.92,.05,.26,4.92+E,.54,Co),c(z+H,-2.92,.33,.083,4.8,.036,k<0?Ro:S,!0);c(z,2.36+E*.5,-.726,1.98,4.75+E,.167,Co);for(let H=0;H<7;H++){let q=(H-3)*.222;c(z+q,2.36+E*.5,-.627,.051,4.72+E,.034,Ti),H%2===0&&c(z+q,2.36+E*.5,-.603,.018,4.71+E,.021,xp(k<0?Ro:S,.136),!0)}for(let H of[-1,1]){c(z+H,2.38+E*.5,-.4,.16,5.07+E,.52,gp),c(z+H,2.36+E*.5,-.13,.035,5.05+E,.018,k<0?Ro:S,!0);for(let q=0;q<9;q++)c(z+H,.03+q*(.597+E/8),-.099,.185,.061,.121,Ti)}c(z,4.92+E,-.12,2.2,.44,.98,Co),c(z,5.16+E,-.12,2.26,.038,1.02,k<0?Ro:S,!0)}i(a?"MEMORY":"SOURCE",Ro,A,4.92+E,.39,1.97,.38),i("Q"+(x+1)+" "+bg(_[x]),S,R,4.92+E,.39,1.97,.38),c(.02,-.228,-.29,4.14,.3,.7,Ti);for(let k of[-1,1])u(tc(0,-.27,-.39),tc(1.91*k,.42,-.39),.12,gp,!1);c(0,-.21,.258,3.63,.555,.413,Co),i("Q"+(x+1)+" \xB7 K"+(p+1)+"    "+bu(v[p]),ec,0,-.21,.47,3.39,.459),c(0,.112,.285,3.44,.041,.153,Ti),c(-1.72*(1-v[p]),.119,.291,3.44*v[p],.061,.17,ec,!0);let I=(k,z=g)=>w(k,z,"H"+(z+1)+" \xB7 Q"+(x+1)+" \u2192 K"+(k+1)+" \xB7 "+y[k]+" \xB7 "+bu(v[k])),D=k=>tc(-1.86,P(k),.41),O=k=>tc(1.913,M(k),.34);for(let k=0;k<b;k++){let z=P(k),H=p===k,q=H?ec:Ro,it=v[k],ht=H?.44:.307;c(A,z,-.035,2.053,C*.882,.63,Ti),c(A,z,ht-.11,2,C*.82,.225,Co);let $=b>9?"K"+(k+1)+" "+bu(it):bg(y[k],12);i($,H?ec:"#dcefff",A,b>9?z:z+C*.14,ht+.018,1.908,Math.min(b>9?.353:.389,C*(b>9?.78:.418))),b<=9&&(i(bu(it),q,A-.5,z-C*.206,ht+.018,.86,Math.min(.253,C*.258)),c(A+.445,z-C*.21,ht,.868,.054,.034,Ti),c(A+.011+it*.434,z-C*.21,ht+.027,Math.max(.012,it*.868),.059,.037,q,!0)),c(-1.899,z,.26,.29,Math.min(.32,C*.48),.31,Ti),c(-1.855,z,.425,.18,Math.min(.16,C*.305),.04,q,!0),l(-3.01,z,2.34,C*.94,I(k),ht,.54)}for(let k=0;k<4;k++){let z=ts(n,a,t,x,k),H=k===g,q=M(k),it=_u[k],ht=H?.586:.362;c(R,q,-.06,2.06,1.042,.703,Ti),c(R,q,ht-.117,2.048,.973,.25,Co),c(4.039,q,ht,.039,.958,.045,it,!0),f(2.475,q,ht,.371,.093,Ti),h(2.475,q,ht+.056,.338,H?.068:.032,it,!0),h(2.475,q,ht+.057,.404,.014,gp,!0),i("H"+(k+1),it,2.475,q,ht+.063,.448,.263),c(1.933,q,.222,.329,.382,.335,Ti),c(1.893,q,.402,.19,.237,.09,it,!0);for(let[$,ot]of z.value.entries()){let X=3.039+$*.234,G=.393*Math.tanh(ot);c(X,q,ht+.02,.183,.848,.051,Ti),c(X,q+G/2,ht+.051,.149,Math.max(.02,Math.abs(G)),.039,ot<0?G7:Ro,!0),c(X,q,ht+.079,.184,.013,.026,"#c4e4ff",!0)}l(3.01,q,2.25,1.083,w(k===g?p:z.best,k,"Head "+(k+1)+" \xB7 "+_[x]),ht,.59)}for(let k of[0,1,2,3]){let{weights:z,best:H}=ts(n,a,t,x,k),q=k===g;for(let[it,ht]of z.entries()){if(!q&&it!==H)continue;let $=q&&it===p,ot=D(it),X=O(k),G=[],tt=q?$?ec:xp(_u[k],.38+.62*Math.sqrt(ht)):xp(_u[k],.157),gt=q?.023+.115*Math.sqrt(ht):.026;for(let lt=0;lt<=26;lt++){let Dt=lt/26,It=Dt*Dt*(3-2*Dt),B=Math.sin(Math.PI*Dt),Jt=tc(ot.x+(X.x-ot.x)*Dt,(1-It)*ot.y+It*X.y+B*(.68+.46*ht),(1-Dt)*ot.z+Dt*X.z+B*(q?.59+.96*ht:-1.51));if(q&&lt&&lt<26){let Ct=Math.max(.082,gt*1.07);l(Jt.x,Jt.y,Ct+.16,Ct+.2,I(it),Jt.z,Ct+.145)}G.push(Jt)}if(d(G,gt,tt,q?.37+.34*ht:.27,it*.641+k*.273),$)for(let lt of[6,12,18]){let Dt=G[lt];c(Dt.x,Dt.y,Dt.z,.152,.152,.152,"#fff6d8",!0,.785)}}}}var Po=(...n)=>new N(...n),yp="#71beff",Mu="#56f5d6",Sg="#ff87b2",Su="#ffd591",nc="#0a1931",Io="#263d5a",wu="#577399",Lo="#ecffff",Tu=(n,t)=>new rt(n).multiplyScalar(t);function wg(n,t,{box:e,hit:i,packet:s,strand:r},o,a,l){let{tokens:c,embeddings:h,offsets:f,input:u}=n,d=c.length,m=Math.min(.94,6/d),g=m*.89,x=Math.min(1,m/.9),p=d*m,_=A=>(A-(d-1)/2)*m,y=dp,v=l>=0?l:0,b=h[a][v],S=f[a][v],T=u[a][v],E=A=>Array.from(c[A]).slice(0,13).join(""),M=(A,R)=>({l:0,head:0,section:"Input",token:A,key:R,caption:"E"+(A+1)+" \xB7 C"+(R+1)+" \xB7 "+c[A]+" \xB7 "+h[A][R].toFixed(5)}),w=-p*.5;e(0,.02,.06,Math.max(2.85,p+.64),.214,1.78,nc);for(let A=0;A<d;A++){let R=_(A),C=a===A,P=C?Mu:yp,I=fp(C,x),D=C?1:.59;e(R,2.61,I-.24,g,5.07,.41,Io),e(R,3.1,I-.012,g*.94,3.71,.083,nc),e(R,1.05,I-.125,g+.02,.325,.66,Io),e(R,.35,I-.19,g+.02,.33,.51,Io),e(R,1.04,I+.212,g*.77,.047,.043,P,!0),s(Po(R,.05,I+.098),Po(R,1.04,I+.098),P,.58,.22*A,.51);for(let k of[-1,1])e(R+k*g*.464,3.08,I+.024,.026,3.76,.092,wu),e(R+k*g*.464,3.08,I+.084,.015,3.72,.028,Tu(P,D*.37),!0);e(R,5.183,I-.02,g+.043,.404,.68,C?wu:Io),e(R,5.395,I-.018,g*.87,.02,.55,Tu(P,D),!0);let O=m<.61?String(A+1).padStart(2,"0"):E(A);o(O,C?Mu:Lo,R,5.181,I+.327,g*.99,.267),i(R,5.182,g,.42,M(A,v),I,.674);for(let k=0;k<16;k++){let z=h[A][k],H=Math.abs(z)/Math.sqrt(3),q=v===k&&C,it=z<0?Sg:Mu,ht=pp(z,x),$=q?.168:.133,ot=I+.029+ht,X=y(k);if(e(R,X,I+.029+ht*.5,g*.786,$,ht,q?wu:Io),e(R,X,ot+.007,g*.783,$*.85,.028,Tu(it,D*(.058+.42*H)),!0),e(R+g*.185*Math.sign(z),X,ot+.023,g*.312,$*.4,.012,q?Lo:Tu(it,D*(.38+.58*H)),!0),i(R,X,g*.96,.218,M(A,k),I+.029+ht*.5,ht+.03),q){for(let gt of[-1,1])e(R,X+gt*.098,ot,g*.89,.021,.054,Su,!0);let G=Po(R,X,ot+.03),tt=Po(R+g*.483,X,1.37);r([G,tt,Po(R+g*.483,1.061,1.37),Po(-2.04,.91,1.37),Po(-2.04,.66,1.39)],.02,Su,.68)}}}for(let A=0;A<16;A++){let R=w-.201;e(R,y(A),.134,.333,.196,.447,nc),o(String(A+1).padStart(2,"0"),A===v?Su:yp,R,y(A),.362,.286,.183),i(R,y(A),.324,.216,M(a,A),.134,.448)}e(0,.416,1.41,6.31,.66,.473,nc),e(0,.07,1.45,6.35,.039,.416,wu);for(let[A,[R,C,P]]of[["E",b,Mu],["P",S,yp],["IN",T,Su]].entries()){let I=(A-1)*2.064;e(I,.434,1.65,1.82,.56,.18,Io),o(R+" "+C.toFixed(4),P,I,.458,1.746,1.71,.339),e(I,.219,1.75,1.76,.048,.03,nc);let D=C*.288;Math.abs(D)>1e-5&&e(I+D*.5,.219,1.782,Math.abs(D),.037,.021,C<0?Sg:P,!0),e(I,.219,1.798,.018,.081,.016,Lo,!0),i(I,.43,1.85,.53,M(a,v),1.662,.237)}for(let A of[-1,1]){let R=A*1.036;e(R,.435,1.716,.151,.031,.031,Lo,!0),A===-1?e(R,.435,1.716,.029,.146,.031,Lo,!0):e(R,.357,1.716,.151,.031,.031,Lo,!0)}e(0,.91,1.57,2,.26,.169,Io),o("C"+(v+1)+" / "+E(a),Lo,0,.909,1.667,1.92,.217)}var Eu=(...n)=>new N(...n),vp="#233b61",Tg="#0a162c",W7="#69b7ff",X7="#bf90ff",Eg="#ffbb61";function Ag(n,t,e,i,s,{box:r,hit:o,strand:a},l,c,h){let{cache:f,rows:u}=n.layers[t],d=f[i],m=!!d.latent,g=m?1:n.groups,x=b=>m?0:u[i].heads[b].group,p=b=>h*((b+.5)/4-.5),_=b=>h*((b+.5)/g-.5),y=-1.553;r(y+.172,-1.548,0,.254,1.516,h+.1,Tg);for(let b of[-1,1])r(y+.08,-1.536,b*(h/2+.021),.146,1.51,.052,vp),r(y,-1.54,b*(h/2+.021),.027,1.16,.013,"#35516f",!0);for(let b=0;b<4;b++){let S=p(b),T=x(b),E=!s||b===e,M=E?c[b]:"#435472",w=_(T);r(y,-1.035,S,.15,.286,.64,vp),l("H"+(b+1),M,y-.077,-1.035,S,.54,.22,"left"),o(y,-1.032,.21,.29,{section:"Attention",l:t,token:i,head:b,caption:"H"+(b+1)+" \xB7 "+(m?"Latent KV":"KV "+(T+1))},S,.68);let A=w+(S-w)*.225;a([Eu(y-.044,-1.739,A),Eu(y-.044,-1.606,A),Eu(y-.044,-1.321,S),Eu(y-.044,-1.156,S)],.02,M,E?.71:0,b*.14),r(y-.045,-1.184,S,.04,.064,.145,M,!0)}let v=h/g;for(let b=0;b<g;b++){let S=_(b),T=v-.083,E=!s||x(e)===b,M=x(e)===b?e:u[i].heads.findIndex(P=>P.group===b),w=m?"LATENT":g===1?"SHARED KV":"KV "+(b+1),A=m?"Latent KV":w;r(y,-1.997,S,.174,.618,T,vp),r(y-.088,-2.084,S,.016,.336,T-.061,Tg),l(w,E?m?Eg:"#ceeffe":"#778ca8",y-.091,-1.843,S,Math.min(T-.038,2.48),.228,"left"),(m?[d.latent]:[d.K[b],d.V[b]]).forEach((P,I)=>P.forEach((D,O)=>{let k=m?Eg:I===0?W7:X7,z=new rt(k).multiplyScalar((E?1:.26)*(.102+.84*Math.abs(Math.tanh(D)))),H=S+(O-1.5)*.218*T,q=m?-2.102:-2.018-.133*I;r(y-.101,q,H,.024,m?.21:.094,.187*T,z,!0)})),o(y-.014,-2.01,.218,.636,{section:"KV cache",l:t,head:M,token:i,caption:A+" \xB7 "+n.tokens[i]+" \xB7 "+(m?4:8)+" channels"},S,T)}}var Cr=(...n)=>new N(...n),Au="#0c1932",La="#233b61",q7="#4d628b",Do="#ffd18b",ic=["#50f6e3","#66bcff","#c894ff","#ff84bd"],Cg=n=>-1.08+.72*n;function Rg(n,t,e,i,s,r=!1){let{box:o,hit:a,beam:l,packet:c}=e,{rows:h,cache:f}=n.layers[t],u=Ki(n.cfg.mask),d=h.length,m=innerWidth/innerHeight<.76,{pitch:g,len:x,span:p,size:_,center:y,panelX:v,mid:b}=_r(d,m),S=Math.floor((s.x-1)/4)===t,T=S?(s.x-1)%4:0,E=S&&s.y>=0&&s.y<d?s.y:d-1,M=S&&s.z>=0?s.z:-1,w=ic[T],A=h[E].heads[T].group;for(let I=0;I<4;I++){let D=Cg(I),O=!S||I===T,k=O?ic[I]:q7;o(D,-.29,0,.645,.31,x,La),o(D,-.135,0,.612,.063,x,Au),o(D-.302,-.118,0,.024,.019,x,k,!0),O&&c(Cr(D-.302,-.089,-x/2),Cr(D-.302,-.089,x/2),k,.43,.21*I,.42),o(D,-.309,x*.5+.017,.691,.44,.115,Au),o(D,-.31,x*.5+.08,.432,.092,.027,k,!0),a(D,-.31,.66,.51,{section:"Attention",l:t,token:E,head:I,caption:"Inspect H"+(I+1)},x*.5,.28);for(let z=0;z<d;z++){let H=(z-(d-1)/2)*g,q=I===T&&(E===z||M===z),it=Math.min(.355,g*.779);o(D,-.079,H,.426,.079,it,La),o(D,-.027,H,.312,.036,.67*it,q?Do:k,!0),o(D,0,H,.193,.093,.19,q?"#e4ffff":k,!0),a(D,-.041,.43,.31,{section:"Attention",l:t,token:z,head:I,caption:"H"+(I+1)+" \xB7 "+n.tokens[z]},H,it)}}let R=-1.536;o(R+.049,-.432,0,.168,.862,x+.12,Au);for(let I=0;I<d;I++){let D=(I-(d-1)/2)*g,O=d===1?1.76:g*.969,k=E===I||M===I,z=Array.from(n.tokens[I]),H=d>10?String(I+1):z.length>12?z.slice(0,11).join("")+"\u2026":n.tokens[I];i(H,k?Do:"#d9eaff",R-.044,-.116,D,O,Math.min(.245,O*.55),"left");let q="Q"+(I+1)+" \xB7 "+n.tokens[I]+(f[I].latent?" \xB7 Latent \u2192 H"+(T+1):" \xB7 KV "+(A+1)),it={section:"Attention",l:t,token:I,head:T,caption:q,key:{field:"Q",band:0}};[f[I].Q[T],f[I].K[A],f[I].V[A]].forEach(($,ot)=>{$.forEach((X,G)=>{let tt=-.327-ot*.193,gt="QKV"[ot],lt=D+O*(G-1.5)*.25,Dt=.24+.74*Math.abs(Math.tanh(X)),It=new rt(ic[ot]).multiplyScalar(Dt);o(R-.052,tt,lt,.043,.117,.194*O,It,!0);let B=Math.sign(X);o(R-.077,tt+B*.044,lt,.011,.025,.161*O,B===0?"#eef2ff":B>0?"#90fff0":"#ff779b",!0),a(R-.052,tt,.043,.17,{...it,key:{field:gt,band:G},caption:q+" \xB7 "+gt+" C"+(G+1)+" \xB7 "+X.toFixed(5)},lt,.25*O)})}),a(R+.049,-.412,.168,.886,it,D,O)}for(let I=0;I<3;I++)i(["Q","K","V"][I],ic[I],R-.066,-.327-I*.193,-x*.5-.188,.261,.191,"left");Ag(n,t,T,M>=0?M:E,S,e,i,ic,p);let C=_/d;for(let I of[-1,1]){let D=y+I*(_*.5+.046);o(v+.09,b,D,.316,_+.176,.075,La),o(v-.071,b,D,.022,_+.112,.019,w,!0)}o(v+.161,b,y,.214,_+.105,_+.095,Au),o(v,b+_*.5+.214,y,.201,.421,_+.246,La),a(v,b+_*.5+.214,.21,.45,{section:"Attention",l:t,token:E,head:T,maskSwitch:!0,caption:"Switch to "+(n.cfg.mask==="Causal"?"Window 4":"Causal")},y,_+.246);let P="H"+(T+1)+"   "+n.cfg.mask.toUpperCase()+"  \u21C4";if(i(P,w,v-.111,b+_*.5+.208,y,_+.112,.283,"left"),r)for(let I=0;I<d;I++){let D=(I-(d-1)*.5)*C,O=Math.min(.16,C*.7);i("Q"+(I+1),w,v-.104,b-D,y-_*.5-.246,.269,O,"left"),i("K"+(I+1),Do,v-.104,b-_*.5-.133,y+D,Math.min(.349,.93*C),O,"left")}if(i(r||d<=5?"SOFTMAX  %":"P = SOFTMAX",Do,v-.085,b-_*.5-(r?.343:.193),y,_,r?.147:.25,"left"),m)for(let I of[-1,1]){let D=y+I*_*.395;l(Cr(v+.018,b+_*.5,D),Cr(-1.4,-2.26,D),.091,La,!1)}else l(Cr(v,b-.77,y-_*.5),Cr(Cg(1),-.296,x*.5),.047,La,!1);h.forEach(({heads:I},D)=>I[T].weights.forEach((O,k)=>{let z=b+((d-1)*.5-D)*C,H=y+(k-(d-1)*.5)*C,q=D===E&&k===M,it=.078+.81*O,ht=vo(u,D,k),$=q?Do:O?new rt(w).multiplyScalar(it):k<D?"#493a83":"#71304e",ot=.04+Math.min(.234,C)*O;if(o(v-ot*.5,z,H,ot,.84*C,.84*C,$,!0),O&&(r||d<=5)){let G=$m(O,d>=9);i(G,q?Do:"#ebffff",v-ot-.006,z,H,Math.min(1.56,C*.755),Math.min(.64,C*(r?.535:.367)),"left")}if(ht&&o(v-ot-.008,z-(r?.35:.305)*C,H,.016,.075*C,.631*C,Do,!0),!O&&(r||d<=9)){let G=C*.21,tt=k<D?-G:G;l(Cr(v-ot-.009,z-G,H-tt),Cr(v-ot-.009,z+G,H+tt),C*.049,k<D?"#aa94ef":"#d57c99")}let X="Q"+(D+1)+" \u2192 K"+(k+1)+" \xB7 "+(O?(O*100).toFixed(2)+"%"+(ht?" \xB7 Sink":""):"Masked \xB7 "+(k<D?"Outside window":"Future"));a(v-ot/2,z,ot+.058,C,{section:"Attention",l:t,token:D,key:k,head:T,caption:X},H,C)}))}var pi=(...n)=>new N(...n),sc="#5cf5ce",Cu="#6bd8ff",Y7="#ffbb67",K7="#ff7eaf",Z7="#bc8aff",rc="#0f213c",ko="#344c70";function Pg(n,t,{box:e,beam:i,packet:s,strand:r,hit:o},a,l,c){let h=n.layers[t].rows[l],f=t?n.layers[t-1].rows[l].output:n.input[l],u=Math.max(0,c),d=[[-3.95,"INPUT",f,Cu],[h.cross?-1.73:-.93,"SELF",h.selfResidual,Y7,h.attention],...h.cross?[[.69,"CROSS",h.residual,K7,h.cross.update]]:[],[3.21,"MLP",h.output,Z7,h.down]],m=1.33/Math.max(...d.flatMap(p=>p[2].map(Math.abs)),.01),g=2.39,x=p=>g+m*p;e(0,.25,0,9.09,.39,4.51,rc),e(0,.457,-.032,9.01,.036,4.36,ko);for(let p of[-1,1])e(0,.54,p*2.163,9.12,.181,.115,rc),e(0,.632,p*2.163,9.12,.019,.044,Cu,!0),i(pi(p*4,.23,-1.9),pi(p*2,1.15,-2.97),.157,ko,!1);for(let p=0;p<16;p++){let _=p===u,y=(p-7.5)*.546,v=1.97-p*.262,b=_?sc:Cu,S="Channel "+(p+1)+" \xB7 "+f[p].toFixed(3)+" \u2192 "+h.output[p].toFixed(3),T={l:t,token:l,head:0,section:"Residual",key:p,caption:S};e(y,.421,2.394,.504,.562,.42,_?sc:ko,_),a(String(p+1).padStart(2,"0"),b,y,.42,2.612,.475,.32),o(y,.421,.537,.69,T,2.39,.54),e(0,.487,v,8.77,.021,.024,rc);for(let w of[-1,1]){let A=w===1?h.output[p]:f[p],R=w*4.48,C=x(A);e(R,(C+.49)/2,v,.134,C-.45,.219,rc),e(R,C,v,.196,.099,.211,b,!0),e(R-.08,(C+.58)/2,v,.022,C-.58,.035,_?sc:ko,!0),o(R,C-.062,.239,.351,T,v,.237)}for(let w of[-1,1]){let A=w*4.472;e(A,g,v,.138,.022,.19,ko,!0)}let E=[pi(-4.47,x(f[p]),v)];d.forEach(([w,A,R,C,P],I)=>{let D=x(R[p]),O=pi(w,D,v),k=E.at(-1),z=w-k.x,H=new Gs(k,k.clone().add(pi(z*.43,0,0)),O.clone().sub(pi(z*.43,0,0)),O);if(E.push(...H.getPoints(Math.max(2,Math.round(z*3.5))).slice(1)),e(w,D,v,_?.159:.094,_?.159:.094,_?.166:.101,_?"#ffffff":new rt(C).multiplyScalar(.44),!0),o(w,D,.216,.205,T,v,.19),_&&P){let q=pi(w-1.47,x(d[I-1][2][p]),v-.84);i(q,pi(q.x,.54,q.z),.057,ko,!1),e(q.x,.62,q.z,.18,.083,.19,C,!0);let it=new Gs(q,q.clone().add(pi(.55,0,.11)),O.clone().sub(pi(.45,0,.14)),O);r(it.getPoints(15),.062,C,.81,p*.371),e(q.x,q.y,q.z,.167,.219,.148,C,!0)}});for(let w=1;w<=4;w++)E.push(pi(3.21+w*1.25/4,x(h.output[p]),v));let M=new rt(sc).lerp(new rt(Cu),p/15);r(E,_?.072:.029,_?sc:M.multiplyScalar(.39),.19+p%4*.017,p*.439),_&&E.forEach((w,A)=>{A%2===0&&o(w.x,w.y,.24,.188,T,w.z,.19)})}d.forEach(([p,_,y,v,b],S)=>{let T=d.length===4?(S-1.5)*2.24:(S-1)*2.94,E=x(y[u]),M=1.97-u*.262,w=pi(T,4.12,-1.98);e(T,4.461,-2.034,2.149,1.044,.203,rc),e(T,4.968,-1.911,2.1,.035,.088,v,!0),e(T,2.22,-2.227,.091,3.99,.125,ko);let A=b?(b[u]>=0?"+":"")+b[u].toFixed(4):"CH "+(u+1);a(_+" "+A,v,T,4.672,-1.922,2.014,.272),a(y[u].toFixed(4),"#effdff",T,4.262,-1.922,1.86,.382);let R=pi(p,E,M);i(w,R,.013,v),s(w,R,v,.42,S*.21,.387)})}var Rr=(...n)=>new N(...n),Ru="#6ec7ff",Pu="#ff86ae",Da="#ffbb6a",Iu="#49ffd0",Lu="#152343",Fo="#283a5f";function Ig(n,t,{box:e,hit:i,beam:s,packet:r},o){let a=n.lesson,{current:l,next:c,target:h,steps:f}=a,u=Math.max(...l,...c),d=4.31,m={section:"Training",l:2,token:n.tokens.length-1,head:0},g=p=>(p*100).toFixed(2)+"%";e(0,-.028,.225,9,.11,4.75,Lu);for(let p of[-1,1])e(0,.205,p*2.046,8.98,.019,.024,Pu,!0),e(p*d,.18,-.12,.37,.28,4.29,Fo),e(p*d,2.31,-1.908,.224,4.47,.41,Lu),e(p*d,2.31,-1.678,.062,4.38,.037,Pu,!0),s(Rr(p*d,4.53,-1.89),Rr(p*d,.29,1.71),.106,Fo,!1),s(Rr(p*d,4.58,-1.795),Rr(p*d,.28,1.81),.03,Ru);e(0,4.56,-1.89,8.94,1.1,.43,Lu),e(0,4.09,-1.642,8.86,.03,.021,Fo),e(0,4.97,-1.648,8.86,.024,.028,Pu,!0),o("STEP "+f+" / "+a.method,Pu,-2.74,4.661,-1.654,2.78,.33),o("\u03B7 "+a.rate+"   T 1",Da,-2.74,4.282,-1.654,2.32,.243),o("LOSS  "+a.before.toFixed(4)+" \u2192 "+a.after.toFixed(4),"#fdf0fe",1.48,4.68,-1.645,5.65,.37);let x=n.vocab[h];o(x+"   "+g(l[h])+" \u2192 "+g(c[h]),Iu,1.48,4.315,-1.644,5.14,.294);for(let p=0;p<19;p++){let _=p===h,y=(p-9)*.426;e(y,.421,-.355,.396,.886,2.65,_?"#364973":Fo),e(y,.379,1.66,.398,.092,1.78,_?Da:Fo,_,new Dn().setFromAxisAngle(Rr(1,0,0),Math.PI/6)),o(n.vocab[p],_?Da:"#c6dcf1",y,.434,1.69,1.718,.338,"ramp"),i(y,.433,.405,.9,{...m,key:p,caption:n.vocab[p]+" \xB7 "+g(l[p])+" \u2192 "+g(c[p])},1.682,1.45);let v=[];for(let[M,w]of[l[p],c[p]].entries()){let A=M?-1.24:.628,R=2.788*w/u,C=new rt(M?Iu:Ru).multiplyScalar(_?1.2:.615),P=_?.361:.311;e(y,.904+R/2,A,P,.105+R,.41,Lu),e(y,.904+R/2,A+.215,P*.48,R+.021,.018,C,!0),e(y-P*.5-.01,.904+R/2,A,.018,R+.028,.09,C,!0),e(y,.958+R,A,P+.046,.054,.461,_?"#ffffff":C,!0),(_||w>.6*u)&&r(Rr(y,.887,A+.23),Rr(y,.992+R,A+.23),C,.69,p*.75,.337),v.push(Rr(y,1.007+R,A)),i(y,.904+R/2,.389,R+.323,{...m,key:p,caption:n.vocab[p]+" \xB7 "+g(l[p])+" \u2192 "+g(c[p])},A,.61)}let[b,S]=v,T=_?Da:c[p]>=l[p]?Iu:Ru,E=new rt(T).multiplyScalar(_?.86:.16);s(b,S,_?.043:.016,E),(_||p%2===0)&&r(b,S,T,.423,p*.231,_?.638:.259),e(y,.035,2.436,.38,.065,.125,_?Da:Fo,_),i(y,.44,.407,.622,{...m,key:p,caption:n.vocab[p]+" \xB7 "+g(l[p])+" \u2192 "+g(c[p])},1.982,.35)}e(0,-.089,2.513,6.72,.323,.187,Fo),o("NOW",Ru,-2.611,-.087,2.619,1.08,.29),o("TARGET   "+x,Da,-.121,-.087,2.619,3.69,.296),o("STEP +1",Iu,2.453,-.087,2.619,1.648,.282)}var ws=(...n)=>new N(...n),_p="#0f1d38",Pr="#243653",oc="#435878",Ts="#60d5ff",ka="#70f4ca",cc="#ffbc65",bp="#ff7395",j7={Sign:bp,Exponent:cc,Fraction:Ts,Integer:ka},ac=Math.PI*2;function Fa(n,t){return t===0?"Sign":n.precision.startsWith("INT")?"Integer":t<=(n.bits===32?8:4)?"Exponent":"Fraction"}function Lg(n,t,{box:e,beam:i,hit:s,dial:r,ring:o,packet:a},l,c,h,f){let u=n.layers[t],{store:d}=u,{reference:m,packet:g,errors:x,d:p,binary:_,raw:y,name:v}=Vh(u,c,h),b={section:"Quantization",l:t,token:c,head:0},S=-1.95,T=2.68;e(-.04,.1,-.12,8.96,.27,1.94,Pr),e(-.04,.173,.864,8.87,.032,.018,Ts,!0);for(let D of[-3.78,-.1,1.7,3.86])i(ws(D,.08,-.54),ws(D*.4,1,-2.58),.21,Pr,!1),i(ws(D,.08,-.39),ws(D*.4,1.13,-2.58),.04,Ts);r(S,T,-.54,2.57,.68,Pr),r(S,T,-.13,2.47,.31,_p),o(S,T,.039,2.416,.022,Ts,!0),o(S,T,.049,2.33,.067,Pr),o(S,T,.05,1.63,.064,oc),o(S,T,.055,1.108,.015,Ts,!0);let E=d.bits===4?_:"0x"+y.toString(16).toUpperCase().padStart(d.bits/4,"0");l(v+" / "+d.precision,ka,S,T+.543,.084,1.74,.273),l(E,"#f0feff",S,T+.195,.091,1.978,.379),l(m[p].toFixed(5),Ts,S,T-.181,.091,1.82,.242),l(g.values[p].toFixed(5),cc,S,T-.47,.091,1.72,.242),l("\u0394 "+x[p].toExponential(1),bp,S,T-.751,.091,1.451,.204);for(let D=0;D<64;D++){let O=ac*D/64;e(S+2.324*Math.sin(O),T+2.324*Math.cos(O),.065,.017,D%8?.048:.12,.015,D%8?oc:Ts,!0,-O)}for(let D=0;D<d.bits;D++){let O=ac*D/d.bits,k=Math.sin(O),z=Math.cos(O),H=Math.min(.61,10.41/d.bits),q=S+1.93*k,it=T+1.93*z,ht=Number(_[D]),$=j7[Fa(d,D)],ot=f===D,X=(ht?.447:.133)+(ot?.29:0);e(q,it,.051+X*.5,H,.624,X,ot?oc:Pr,!1,-O),e(q,it,.054+X,H*.81,.486,.034,ht?$:new rt($).multiplyScalar(.075),!0,-O),e(S+2.21*k,T+2.21*z,X+.08,H*.94,.051,.028,ot?"#ffffff":$,!0,-O),(ot||ht)&&a(ws(q,it,.041),ws(q,it,X+.16),$,.68,D*.646,.34);let G=ac*(.25-(D+.5)/d.bits);o(S,T,.073,1.55,.104,$,!0,G+.021,G+ac/d.bits-.021),ot&&(o(S,T,.092,1.413,.05,"#ffffff",!0,G+.015,G+ac/d.bits-.015),i(ws(S+k*1.06,T+z*1.06,.11),ws(q,it,X+.197),.033,"#ffffff"));let tt=Math.min(.66,11.3/d.bits);s(q,it,tt,tt,{...b,key:{scalar:p,bit:D},caption:Fa(d,D)+" bit "+(d.bits-1-D)+" \xB7 "+ht},.05+X/2,X+.176)}let M=Math.max(.001,...m.map(Math.abs),...g.values.map(Math.abs)),w=n.cfg.attention==="MLA",A=w?1:2,R=d.width/A,C=Math.min(.91,4.21/R),P=D=>1.72+D*1.85+(w?.944:0),I=2.43;e(2.66,2.69,-.336,3.89,4.98,.811,_p);for(let D=0;D<A;D++){let O=P(D);e(O,I,.096,1.78,4.52,.17,Pr),e(O,I,.209,1.66,4.38,.11,_p),l(w?"LATENT":D?"VALUE":"KEY",D?cc:Ts,O,4.926,.22,1.73,.31);for(let k=0;k<R;k++){let z=D*R+k,H=z===p,q=I+((R-1)/2-k)*C,it=H?.735:.422;if(e(O,q,(it+.2)/2,1.65,C*.95,it-.2,H?oc:Pr),H){e(O,q+C*.432,it+.034,1.64,.026,.044,ka,!0),e(O,q-C*.432,it+.034,1.64,.026,.044,ka,!0);let ot=ws(O-.82,q,it+.13),X=ws(.73,q,it+.13);i(ot,X,.03,ka),a(ot,X,ka,.64,0,.37)}[m[z],g.values[z]].forEach((ot,X)=>{let G=.036+1.33*Math.abs(ot)/M,tt=q+(X?-.185:.185)*C;e(O-.749,tt,it+.057,.077,C*.249,.066,ot<0?bp:oc,ot<0),e(O-.642+G/2,tt,it+.056,G,C*.28,.091,X?cc:Ts,!0)});let $=(w?"Latent":D?"Value":"Key")+" "+(k+1);s(O,q,1.66,C,{...b,key:{scalar:z,bit:-1},caption:$+" \xB7 "+m[z].toFixed(4)+" \u2192 "+g.values[z].toFixed(4)},(it+.2)/2,it+.012)}}for(let D of[.72,4.59])e(D,2.72,.204,.106,4.96,.68,Pr),e(D,2.72,.55,.03,4.89,.026,Ts,!0);l(d.stride+" B / TOKEN",cc,2.645,.216,.926,2.93,.231)}var $s=(...n)=>new N(...n),Du="#0d1c39",No="#243b61",Mp="#060e22",ku="#547597",lc="#5ed9ff",J7="#ce8aff",hc="#6cffd6",Dg="#ffbe7a",kg=["#50f6e3","#66bcff","#c894ff","#ff84bd"];function Fg(n,t,{box:e,beam:i,packet:s,hit:r},o,a,l){let{cache:c,store:h}=n.layers[t],f=!!c[0].latent,u=f?1:n.groups,d=P=>Math.floor(P*u/4),m=P=>.65+(P-(u-1)*.5)*g,g=u===4?1.56:u===2?2.39:3.07,x=m(0)-g/2,p=m(u-1)+g/2,_=h.pageSize*h.pages.length,y=n.cfg.layout==="Paged",v=.101,b=Math.min(.648,(3.88-v*(h.pages.length-1))/_),S=b*_+(h.pages.length-1)*v,T=.47+(3.88-S)*.5,E=T+S,M=p-x+1.67,w=.65-.72,A=E+.33;e(w,(E+T)/2,-.71,M,S+.44,.35,Du);for(let P of[-1,1]){let I=w+P*M*.5;e(I,E*.5,-.05,.156,E+.35,1.78,No),e(I,E*.5,.848,.041,E+.33,.027,lc,!0),e(I,.05,-.084,.47,.125,2.06,No),e(I,.08,.95,.36,.04,.028,lc,!0),i($s(I,1,-1),$s(I*.31,1,-2.42),.105,No,!1),s($s(I,1,-1),$s(I*.31,1,-2.42),lc)}for(let P of[T-.106,E+.14])e(w,P,-.02,M,.22,1.65,No),e(w,P,.812,M-.14,.024,.026,ku,!0);for(let P=0;P<4;P++){let I=(P-1.5)*1.74+.38,D=kg[P],O=d(P),k=m(O),z=$s(k,A-.04,.23),H=$s(I,5.5,-.26);e(H.x,H.y,H.z,1.25,.55,.57,No),e(H.x,H.y-.223,H.z+.297,1.14,.036,.026,D,!0),o("HEAD "+(P+1),D,H.x,H.y,H.z+.29,1.17,.32);let q=l<0||P===l,it=new rt(D).multiplyScalar(q?.86:.29);z.x+=((P+.5)%(4/u)-2/u)*.14,i(z,H,.073,Mp,!1);let ht=$s(0,0,.046);z.add(ht),H.add(ht),i(z,H,.037,it),q&&s(z,H,D,.52,.13*P),r(H.x,H.y,1.28,.55,{section:"KV cache",token:a,head:P,l:t,caption:"Head "+(P+1)+" \xB7 "+(f?"latent":"group "+(O+1))},H.z,.57)}let R=l<0?-1:d(l);for(let P=0;P<u;P++){let I=m(P),D=f?"LATENT \xB7 4":"K"+(P+1)+" / V"+(P+1);e(I,A,.24,g-.03,.53,.89,Du),o(D,P===R?hc:lc,I,A,.699,g-.08,.28),e(I,A+.23,.695,g-.16,.035,.02,P===R?hc:ku,!0)}for(let P=0;P<h.pages.length;P++){let I=h.pageSize*b,D=E-P*(I+v)-I*.5,O=kg[P];e(w,D,-.458,M-.06,I,.077,Mp),y&&(e(w,D+I*.5+.022,.824,M-.14,.035,.032,O,!0),o("P"+(P+1),O,p+.55,D,.959,.47,.282),e(p+.498,D,.81,.73,.38,.27,No));for(let k=0;k<h.pageSize;k++){let z=P*h.pageSize+k,H=D+((h.pageSize-1)/2-k)*b,q=z<h.count,it=(z+1).toString().padStart(2,"0")+"  "+(q?Array.from(n.tokens[z]).slice(0,12).join("")+(Array.from(n.tokens[z]).length>12?"\u2026":""):"FREE");o(it,q?z===a?hc:"#bccfed":ku,x-.72,H,.86,1.33,Math.min(.31,b*.93));for(let ht=0;ht<u;ht++){let $=m(ht),ot=z===a&&(R<0||R===ht),X=h.bits===32?1:h.bits===8?.72:.54,G=q?.62+(ot?.26:0)+X*.076:.12;if(e($,H,G-X*.5,g-.052,b*.9,X,q?No:Du),e($,H,G+.022,g-.133,b*.767,.041,Mp),!q){e($,H,G+.055,g-.32,.026,.022,ku);continue}let tt=f?c[z].latent:[...c[z].K[ht],...c[z].V[ht]],gt=(g-.27)/(tt.length+(f?0:.53));if(tt.forEach((Dt,It)=>{let B=It-(tt.length-1)*.5,Jt=$+(B+(f?0:Math.sign(B)*.265))*gt,Ct=Math.abs(Math.tanh(Dt)),Tt=new rt(f?Dg:It<4?lc:J7).multiplyScalar((ot?1:.73)*(.133+Ct));e(Jt,H,G+.069,gt*.755,b*.535,.079,Tt,!0)}),ot){for(let Dt of[-1,1])e($,H+b*Dt*.417,G+.092,g-.108,.023,.031,hc,!0);s($s($-g/2+.09,H-b*.417,G+.12),$s($+g/2-.09,H-b*.417,G+.12),hc,.45,0,.44)}let lt="Token "+(z+1)+" \xB7 "+(f?"latent":"KV "+(ht+1))+" \xB7 "+h.stride+" B / token";r($,H,g-.026,b,{section:"KV cache",l:t,head:ht*(4/u),token:z,caption:lt+" \xB7 "+n.tokens[z]},G-X*.5,X+.23)}}}let C=n.cfg.attention+"   "+n.cfg.precision+"   "+h.count+"/"+_+"   "+h.bytes+" B";e(w,T-.31,.733,M-.19,.44,.294,Du),o(C,Dg,w,T-.306,.887,Math.min(4.4,M-.36),.334)}function Ng(n,t,e){if(!n.length)return[];let i=Math.ceil(n.length/3),s=-1/0,r,o,a,l;for(let c=1;c<=i;c++){let h=Math.floor(t/c),f=Math.floor(e/Math.ceil(i/c)),u=Math.max(5,Math.floor(.081*Math.min(h,f))),d=h-2*u,m=f-2*u;if(d<22||m<22)continue;let g=0;for(let x of n)g+=Math.log(Math.min(m/x.height,d/x.width));g>s&&(s=g,r=c,o=h,a=f,l=u)}if(!r)throw new Error("Label atlas is full");return n.map(({width:c,height:h},f)=>{let u=Math.floor(f/3),d=Math.min((o-2*l)/c,(a-2*l)/h);return{x:Math.floor(o*(u%r+.5)),y:Math.floor(a*(Math.floor(u/r)+.5)),width:c*d,height:h*d,channel:f%3,pad:l}})}function Fu(n=1024){let t=document.createElement("canvas");t.width=1024,t.height=n;let e=t.getContext("2d"),i=document.createElement("canvas"),s=i.getContext("2d");i.width=i.height=1;let r=new io(t);r.anisotropy=4;let o=new pe({uniforms:{letters:{value:r},reading:{value:1},pixelRatio:{value:new kt},base:{value:new rt("#081422")}},vertexShader:`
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
      uniform sampler2D letters; uniform float reading;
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
        float fade=1.-smoothstep(.102,.265,span*reading);
        // Bound the filter in texture space to keep neighboring glyphs
        // outside the footprint, even when a grazing ray hits the edge.
        vec2 kernel=(abs(dx)+abs(dy))*size;
        float taper=min(1.,.51*mask.w/max(.001,max(kernel.x,kernel.y)));
        float a=dot(textureGrad(letters,point,dx*taper,dy*taper).rgb,mask.xyz);
        // Small type loses coverage at the next mip. Preserve its stems.
        a*=mix(.50+.5*a,1.,smoothstep(.025,.119,span));
        gl_FragColor=vec4(mix(base,pigment,a*fade),1.);
      }
    `}),a=[],l=[],c=[],h=[],f=null,u,d=new Map;function m(){c=[],a=[],l=[],h=[],d.clear()}function g(_,y,v,b,S,T,E,M="front"){_=String(_);let w=JSON.stringify([_,T,E]),A=d.get(w);A===void 0&&(d.set(w,A=c.length),c.push({text:_,width:T,height:E}));let R=new rt(y);for(let[C,P]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let I=T*C/2,D=E*P/2;if(M==="up")a.push(v+I,b,S-D);else if(M==="summit"){let O=.515*I-.636*D,k=-.857*I-.382*D;a.push(v+O,b+.671*D,S+k)}else M==="ramp"?a.push(v-D,b+I*.5,S-I*Math.sqrt(.75)):M==="left"?a.push(v,b+D,S+I):a.push(v+I,b+D,S);l.push(R.r,R.g,R.b),h.push(A,C,P)}}function x(){e.globalCompositeOperation="source-over",e.fillStyle="#000",e.fillRect(0,0,t.width,t.height),e.globalCompositeOperation="lighter";let _=b=>2*Math.ceil(b/2),y=Math.max(1,...u.map(b=>_(b.width))),v=Math.max(1,...u.map(b=>_(b.height)));i.width<y&&(i.width=y),i.height<v&&(i.height=v),s.textAlign="center",s.textBaseline="middle";for(let[b,{x:S,y:T,width:E,height:M,channel:w}]of u.entries()){let A=_(E),R=_(M),{text:C}=c[b],P=Math.max(1,Math.floor(M*.76)),I=k=>{s.font="600 "+k+"px monospace";let z=s.measureText(C);return{w:Math.max(z.width,z.actualBoundingBoxLeft+z.actualBoundingBoxRight,1),h:Math.max(z.actualBoundingBoxAscent+z.actualBoundingBoxDescent,1),x:.5*(z.actualBoundingBoxLeft-z.actualBoundingBoxRight),y:.5*(z.actualBoundingBoxAscent-z.actualBoundingBoxDescent)}},D=P,O=I(D);for(;D>1&&(O.w>E*.95||O.h>M*.92);)D=Math.max(1,Math.min(D-1,Math.floor(D*Math.min(E*.95/O.w,M*.92/O.h)))),O=I(D);s.globalCompositeOperation="source-over",s.clearRect(0,0,A,R),s.fillStyle="#fff",s.fillText(C,A*.5+O.x,R*.5+O.y),s.globalCompositeOperation="source-in",s.fillStyle=["#ff0000","#00ff00","#0000ff"][w],s.fillRect(0,0,A,R),e.drawImage(i,0,0,A,R,S-A*.5,T-R*.5,A,R)}r.needsUpdate=!0}function p(_=!1){o.uniforms.reading.value=_?.24:1;let y=JSON.stringify(c);y!==f&&(u=Ng(c,t.width,t.height),x(),f=y);let v=[],b=[],S=[];for(let w=0;w<h.length;w+=3){let{x:A,y:R,width:C,height:P,channel:I,pad:D}=u[h[w]];v.push((A+h[w+1]*C*.5)/t.width,1-(R-h[w+2]*P*.5)/t.height),b.push(h[w+1]*.5,h[w+2]*.5),S.push(+(I===0),+(I===1),+(I===2),D)}let T=new ve;T.setAttribute("position",new ne(a,3)),T.setAttribute("uv",new ne(v,2)),T.setAttribute("tile",new ne(S,4)),T.setAttribute("localFace",new ne(b,2)),T.setAttribute("ink",new ne(l,3));let E=new _e(T,o),M=new Ve;return E.onBeforeRender=w=>{w.getCurrentViewport(M),o.uniforms.pixelRatio.value.set(M.z/innerWidth,M.w/innerHeight)},E}return{begin:m,plaque:g,finish:p}}function Sp(n,t){let e=n.routing[n.expert],i=n.downWeights[t],s=0,r=0,o=0;return{terms:i.map((l,c)=>{let h=l*n.product[c]*e;return h>0?s+=h:r+=h,o=Math.max(o,Math.abs(h)),h}),plus:s,minus:r,route:e,peak:o,net:n.down[t]}}function Ug(n,t){let e=n.down.map((r,o)=>Sp(n,o)),i=Math.max(1e-12,...e.flatMap(r=>[r.plus,-r.minus])),s=[];for(let[r,{terms:o,plus:a,minus:l}]of e.entries())for(let c of[-1,1]){let h=c>0?a:l;if(!h)continue;let f=c>0?Math.max(...o):Math.min(...o),u=o.indexOf(f),d=Math.abs(h)*2.54/i;s.push({channel:r,neuron:u,x:t+c*.527,y:.564+d*.5,z:(r-7.5)*.35,h:d,side:c,sum:h})}return s}var Na=(...n)=>new N(...n),Es="#25345c",wp="#101e36",zg="#a4bfe3",uc="#46f7d4",Qs=$i.map(([,,n])=>n);function Og(n,t,{box:e,hit:i,beam:s,packet:r,cylinder:o},a,l,c,h){let f=n.layers[t].rows[l],u=Math.max(0,c),d=h<0?Yh(f,c):h,m=[];$i.forEach(([,_],y)=>{let v=(y-1.5)*1.71,b=Qs[y],S=y===3?u:d;e(v,.21,0,1.57,.44,6.25,Es),e(v,.38,0,1.47,.22,6.15,wp),e(v,.052,0,1.5,.04,6.3,b,!0);for(let T of[-1,1]){let E=v+T*.713;e(E,.45,0,.09,.22,6.08,Es),e(E,.564,0,.024,.014,6.06,b,!0);for(let M=0;M<16;M++)e(E,.565,(M-7.5)*.35,.084,.02,.024,M%4?b:zg,!0)}e(v,.39,3.109,1.62,.63,.144,Es),a(_.toUpperCase(),b,v,.41,3.184,1.58,.4);for(let T of B2(f,y,S)){let{x:E,z:M,w,d:A,tip:R,base:C,active:P,strength:I,caption:D}=T,O=y===3?32+A:{neuron:A,index:u},k={section:"Feed-forward",l:t,head:0,token:l,key:O,caption:D};if(o(T,k),P){m.push(Na(E,R,M)),e(E,R+.07,M,.112,.135,.125,b,!0),i(E,R+.07,.112,.135,k,M,.125);for(let z of[-1,1]){let H=E+z*(w+.017);e(H,C+.035,M,.042,.096,.285,b,!0)}}(P||I>.46)&&r(Na(E-w,C,M),Na(E-w,R,M),b,.32+.19*I,A*.614,.27)}});for(let _ of Ug(f,1.5*1.71)){let{channel:y,neuron:v,x:b,y:S,z:T,h:E,sum:M,side:w}=_,A=w>0?uc:"#ff4777",R={neuron:v,index:y},C=(w>0?"Positive":"Negative")+" \xB7 C"+(y+1)+" \xB7 "+M.toFixed(4)+" \xB7 N"+(v+1);e(b,S,T,.116,E,.177,Es),e(b,S,T,.075,E,.19,new rt(A).multiplyScalar(.66),!0),e(b,S+E*.5,T,.142,.045,.211,A,!0),i(b,S,.143,E+.05,{section:"Feed-forward",l:t,head:0,token:l,key:R,caption:C},T,.213)}let g=3.97;for(let _ of[-1,1]){let y=2.56*_;for(let v=0;v<4;v++){let b=(v-1.5)*.676,S=Qs[v];e(b,-1.16,y,.18,2.36,.2,Es),e(b,-1.16,y+_*.102,.033,2.36,.01,S,!0),e(b,-.22,y,.31,.45,.34,wp),e(b,-.439,y,.34,.046,.35,S,!0)}e(0,-.016,y,5.8,.14,.46,Es)}let x=m.map((_,y)=>{let v=Na(_.x,g,_.z);s(_,v,.029,Qs[y]),y===0||y===1?r(_,v,Qs[y],.65,0):r(v,_,Qs[y],.65,-.65);let b={section:"Feed-forward",l:t,token:l,head:0,key:{neuron:d,index:u},caption:$i[y][1]+" "+((y===3?u:d)+1)+" \xB7 "+f[$i[y][0]][y===3?u:d].toFixed(4)};return e(v.x,v.y-.055,v.z,.246,.165,.221,Es),e(v.x,v.y-.027,v.z,.251,.067,.226,Qs[y],!0),e(v.x,v.y+.062,v.z,.117,.11,.12,"#ecfaff",!0),i(v.x,v.y,.264,.274,b,v.z,.24),v}),p=(_,y,v,b)=>{r(_,y,v,.6,-.34,.5,b);let S=new ro(_,_.clone().lerp(y,.5).add(Na(0,b,0)),y),T=_;for(let E=1;E<=20;E++){let M=S.getPoint(E/20);s(T,M,.028,v),T=M}};p(x[0],x[2],Qs[0],1.55),p(x[1],x[2],Qs[1],.47),p(x[2],x[3],Qs[3],1.12),f.routing.length>1&&f.routing.forEach((y,v)=>{let b=(v-1.5)*1.72,S=-3.16,T=f.expert===v,E="E"+(v+1)+" "+(y*100).toFixed(1)+"%",M=T?uc:zg;if(e(b,2.36,S,.056,4.04,.07,Es),e(b,4.48,S,1.61,1.25,.34,wp),e(b,4.48-.42,S+.18,1.45,.123,.06,Es),e(b-1.45*(1-y)/2,4.48-.42,S+.22,y*1.45,.12,.04,M,!0),e(b,4.48+.573,S,1.61,.044,.41,T?uc:Es,T),a(E,M,b,4.48+.11,S+.178,1.52,.41),T){let w=Na(b,4.0200000000000005,S+.17);for(let A of[x[0],x[1]])s(w,A,.021,uc),r(w,A,uc,.62)}i(b,4.48,1.6,1.24,{section:"Feed-forward",l:t,token:l,head:0,caption:"Expert "+(v+1)+(T?" \xB7 routed":"")+" \xB7 "+(y*100).toFixed(2)+"%"},S,.42)})}var Ua="#25395b",Vg="#101d34",dc="#456180",Uo="#57f5cf",Nu="#ca9efe",Bg="#5edaff",$7="#ff8cba",fc=Math.PI*2,Ei=(...n)=>new N(...n);function Q7(n){let t=[],e=[],i=[[],[]],s=[[],[]],r=[[],[]],o=[[],[]],a=[],l=[],c=new me,h=new Dn,f=Ei(),u=Ei(),d=new de,m=Ei(0,0,1),g=new Cn;function x(M,w,A,R,C,P,I,D,O=!1,k=0){let z=Number(O);c.compose(Ei(w,A,R),k?.isQuaternion?k:h.setFromAxisAngle(m,k),Ei(C,P,I)),d.getNormalMatrix(c);let H=new rt(D),q=M.attributes,it=M.index?.array,ht=i[z].length/3;for(let $=0;$<(it?.length??q.position.count);$++)s[z].push(ht+(it?it[$]:$));for(let $=0;$<q.position.count;$++)f.fromBufferAttribute(q.position,$),O||(M===g?pu(e,f,$,C,P,I):e.push(0,0,1,1)),f.applyMatrix4(c),O||u.fromBufferAttribute(q.normal,$).applyNormalMatrix(d),i[z].push(f.x,f.y,f.z),O||o[z].push(u.x,u.y,u.z),r[z].push(H.r,H.g,H.b)}let p=(...M)=>x(g,...M),_=(M,w,A,R,C,P,I=!1,D=0,O=fc)=>{let k=Math.max(4,Math.ceil(84*(O-D)/fc)),z=new m0(R-C,R,k,1,D,O-D);x(z,M,w,A,1,1,1,P,I),z.dispose()},y=(M,w,A,R,C,P)=>{let I=new d0(R*.96,R,C,64);I.rotateX(Math.PI*.5),x(I,M,w,A,1,1,1,P),I.dispose()},v=Ei(0,1,0);function b(M,w,A,R,C=!0){let P=w.clone().sub(M),I=P.length();I<1e-5||p((M.x+w.x)/2,(M.y+w.y)/2,(M.z+w.z)/2,A,I,A,R,C,h.setFromUnitVectors(v,P.normalize()))}function S(M,w,A,R=.8,C=0,P=.48,I=0){l.push([...M.toArray(),I?8:7,I||P,R,C,...new rt(A).toArray(),...w.toArray()])}function T(M,w,A,R=.31,C=0){let P=M.length-1,I=new rt(A).toArray();for(let D=0;D<P;D++){let O=M[D],k=M[D+1];b(O,k,w,A),R&&l.push([...O.toArray(),9,P,R,C-D/P,...I,...k.toArray()])}}return{box:p,beam:b,strand:T,packet:S,packets:l,dial:y,ring:_,hit:(M,w,A,R,C,P=0,I=.7)=>a.push({box:new ue().setFromCenterAndSize(Ei(M,w,P),Ei(A,R,I)),data:C}),zones:a,cylinder(M,w){t.push(M),a.push({cell:M,data:w})},finish(M,w){t.length&&M.add(fu(t,n)),g.dispose(),i.forEach((A,R)=>{let C=new ve;C.setAttribute("position",new ne(A,3)),C.setAttribute("color",new ne(r[R],3)),C.setIndex(s[R]),R===0&&C.setAttribute("section",new ne(e,4)),o[R].length&&C.setAttribute("normal",new ne(o[R],3)),M.add(new _e(C,w[R]))})}}}function t9(n,{box:t,dial:e,ring:i,hit:s},r){let o=n.tokens.length;n.tokens.forEach((a,l)=>{let{x:c,y:h,r:f,pitch:u}=X0(o,l),d=n.cfg.position==="RoPE"?Uo:n.cfg.position==="None"?dc:Bg;t(c,h*.5,-.07,.094,h,.13,Ua),t(c+.03,h*.5,.008,.025,h,.022,d,!0),e(c,h,.01,f,.18,Vg),i(c,h,.105,f*.96,f*.095,Ua),i(c,h,.115,f*.932,.019,d,!0),i(c,h,.119,f*.825,.016,dc,!0);for(let p=0;p<24;p++){let _=p*fc/24,y=f*.777;t(c+y*Math.cos(_),h+y*Math.sin(_),.123,f*(p%6?.043:.128),.012,.012,p%6?dc:Bg,!0,_)}if(n.cfg.position!=="Sinusoidal"){let p=n.cfg.position==="RoPE";hi(4,l).forEach((y,v)=>{let b=p?y:0,S=p?v?Nu:Uo:dc,T=Wf(f,v);i(c,h,.133+v*.04,T,.016,dc),b!==0&&i(c,h,.14+v*.04,T,.025,S,!0,0,b%fc);let E=T*Math.cos(b),M=T*Math.sin(b);t(c+E/2,h+M/2,.157+v*.04,T,.021,.018,S,!0,b),i(c+E,h+M,.173+v*.04,.048,.047,S,!0)})}else n.offsets[l].forEach((p,_)=>{let y=_*fc/16,v=Xf(f,p);t(c+Math.cos(y)*v/2,h+Math.sin(y)*v/2,.16,v,.032,.02,p<0?$7:Uo,!0,y)});e(c,h,.22,.037,.07,Ua);let g=Array.from(a).slice(0,14).join("");r(l+1+" / "+g,d,c,h-f-.123,.129,u*.94,.21);let x=n.cfg.position==="RoPE"?" \xB7 "+hi(4,l).join(" / ")+" rad":" \xB7 "+n.cfg.position;s(c,h-.109,u*.94,f*2+.25,{section:"Position",l:0,token:l,head:0,caption:a+x})})}function e9(n,t,{box:e,hit:i},s,r,o,a){let{input:l,stat:c,site:h}=ys(n,t,r,a),u=1.44/Math.max(1,...l.map(Math.abs),...c.output.map(Math.abs));e(0,1.88,-.095,6.9,3.72,.25,Vg);for(let m=0;m<9;m++)e(0,1.87+.36*(m-4),.04,6.57,.01,.012,m===4?"#929aba":"#26314d",!0);for(let m=0;m<16;m++){let g=(m-7.5)*.403;m===o&&(e(g,1.87,.061,.39,3.07,.018,"#283148",!0),e(g,.29,.129,.39,.045,.03,"#ffcc80",!0));for(let[x,p]of[l[m],c.output[m]].entries()){let _=u*p,y=g+(x?.077:-.077),v=x?Uo:Nu;e(y,1.87+_/2,.112,.127,Math.max(.016,Math.abs(_)),.127,Ua),e(y,1.87+_/2,.185,.092,Math.max(.015,Math.abs(_)),.013,new rt(v).multiplyScalar(.61),!0),e(y,1.87+_,.16,.14,.026,.135,v,!0)}i(g,1.87,.395,3.45,{section:"Normalization",l:t,token:r,head:0,key:{channel:m,site:h},caption:"Channel "+(m+1)+" \xB7 "+l[m].toFixed(3)+" \u2192 "+c.output[m].toFixed(3)},.16,.127)}for(let m of[-1,1])e(m*3.44,1.87,0,.12,3.88,.41,Ua),e(m*3.44,1.87,.211,.034,3.84,.022,Uo,!0),e(0,1.87+m*1.86,0,6.88,.117,.44,Ua);s("INPUT",Nu,-2.37,.159,.165,1.46,.17),s(o<0?"16 CHANNELS":"CHANNEL "+(o+1),"#ffd494",0,.159,.165,2.45,.17),s("OUTPUT",Uo,2.37,.159,.165,1.46,.17);let d=n.cfg.norm==="LayerNorm";d&&e(0,1.87+c.mean*u,.27,6.4,.023,.03,"#ffbd60",!0),s(["SELF","MLP","CROSS"][h],Nu,-2.47,3.52,.17,1.06,.23),s(n.cfg.norm,Uo,-.75,3.52,.17,1.76,.23),s("T"+(r+1)+" \xB7 "+(d?"MEAN "+c.mean.toFixed(3):"RMS "+c.rms.toFixed(3)),"#ffcc79",1.85,3.52,.17,2.34,.23)}function Hg(n,t,e,i,s,r,o){let a=[mu(!0),new us({vertexColors:!0})],l=null,c=null,h={query:-1,h:0,key:-1},f,u,d=[],m,g=0,x=!1,p=0,_=0,y,v=-1,b=-1,S=-1;function T(){u&&(l=c=null,n.remove(u),t.packets(),u.traverse(C=>C.geometry?.dispose()),u=null,d=[])}function E(C){_=C,u.userData.instrument===4?(u.position.y=.62+s.getComponent(p),u.scale.set(1,Math.max(1e-4,C),1),u.visible=C>.012):u.scale.setScalar(Math.max(1e-4,C)),e.set(u.position.x,C,u.userData.instrument),t.refresh()}function M(){if(T(),![1,2,3,4,5,6,7,9,10,11,12,13,14].includes(g))return;if((g===11||g===12)&&!m.encoder){g=0,y=null,e.set(0,0,0);return}u=new Vi,u.userData.instrument=g,u.userData.narrow=innerWidth/innerHeight<.76,u.rotation.y=g>=4?0:-Math.PI/2,g===14?(u.rotation.y=-Math.PI/2,u.position.set(F0(p),k0,0)):g===13?(u.rotation.y=-Math.PI/2,u.position.set(ui,Ta,0),u.add(o.build(m,!0))):g>=11?(u.position.set(-7.94+7*p,8.35,g===11?-11:-5.77),u.rotation.y=-Math.PI/2):g===1?u.position.set(-13,vu,0):g===4?u.position.set(-7.97+p*7,3.74,0):g===6?u.position.set(-7.9+7*p,-3.45,7.63):g===9?u.position.set(2.65,-3.75,7.45):g===10?u.position.set(-3.5+7*p,-3.75,7.45):g===5?u.position.set(-8+7*p,-3.75,7.45):u.position.set(g===2?G0:(g===7?-4.7:-9.6)+p*7,g===7?5.86:g===2?W0:xo,0);let C=Q7(r);if(f??=Fu(512),f.begin(),g===14)l=gg(m,p,C,f.plaque,i);else if(g===13)N2(m,C,f.plaque);else if(g>=11)Mg(m,p,C,f.plaque,h.query,h.h,h.key,g===12);else if(g===4)Rg(m,p,C,f.plaque,i,x);else if(g===2)t9(m,C,f.plaque);else{let P={1:wg,3:e9,5:Fg,6:Pg,7:Og,9:Ig,10:Lg}[g],I=m.tokens[v]?v:m.tokens.length-1;g===3&&(c=z3(m,p,I,S)),P(m,p,C,f.plaque,I,b,S)}C.finish(u,a),C.packets.length&&t.packets(C.packets,u),u.add(f.finish(x)),n.add(u),d=C.zones,E(_)}function w(C,P=0,I=!1,D=!1){[1,2,3,4,5,6,7,9,10,11,12,13,14].includes(C)||(C=0);let O=innerWidth/innerHeight<.76,k=g!==C||p!==P||(C===4||C>=11)&&u?.userData.narrow!==O;if(!C&&!u)return;let z=C===4&&x!==D;x=D,g=C,C&&(p=P),C&&k?(_=0,M()):z&&M();let H=C?1:0;I||matchMedia("(prefers-reduced-motion: reduce)").matches?(y=null,E(H),C||T()):y={from:_,to:H,start:performance.now()}}function A(C){if(!y)return!1;let P=y.from!==y.to,I=Se.smoothstep(C-y.start,0,u.userData.instrument===4?1100:860);return E(Se.lerp(y.from,y.to,I)),I>=1&&(y=null,g||T()),P}function R(C){if(!g||!u||_<.25)return;u.updateMatrixWorld();let P=C.clone().applyMatrix4(u.matrixWorld.clone().invert()),I=Ei(),D=null,O=1/0;for(let k of d){if(k.resolve){let H=k.resolve(P);if(!H)return;let q=new ue(Ei(-3.645,-3.645,-.47),Ei(3.645,3.645,.67));return{...H,dial:!0,box:q.applyMatrix4(u.matrixWorld)}}let z=k.cell?Ea(k.cell,P):P.intersectBox(k.box,I)?I.distanceTo(P.origin):1/0;z<O&&(D=g===2?{...k.data,dial:!0,box:k.box.clone().applyMatrix4(u.matrixWorld)}:k.data,O=z)}return D}return{set:w,animate:A,pick:R,subject(){if(!g||!u)return;let C=[];for(let{geometry:P}of u.children){if(!P?.attributes.position.count)continue;P.boundingBox||P.computeBoundingBox();let{min:I,max:D}=P.boundingBox;for(let O of[I.x,D.x])for(let k of[I.y,D.y])for(let z of[I.z,D.z])C.push(Ei(O,k,z).applyQuaternion(u.quaternion).add(u.position))}return C},delay(C){y&&(y.start+=C)},source(C,P,I){C===h.query&&P===h.h&&I===h.key||(h={query:C,h:P,key:I},g>=11&&M())},previewScore(C){l&&(l.preview=C)},raisedGate:()=>g===3?c:null,score:()=>g===14?l:null,edge(){(g===4||g===14)&&M()},channel(C=-1,P=-1,I=-1){v===C&&b===P&&S===I||(S=I,v=C,b=P,(g===1||g>=3&&g!==4&&g<11)&&M())},load(C){m=C,g&&M()}}}var Gg=[0,2,1,2,3,1,4,6,5,6,7,5,4,5,1,5,0,1,7,6,2,6,3,2,5,7,0,7,2,0,1,3,4,3,6,4];function Wg(n,t,e){let i=n.index.setUsage(Xn),s=i.array.slice(),r=i.array;return(o,a)=>{let l=0;for(let c of t){let{bounds:h,offset:f}=c;if(!o.intersectsBox(h))continue;let{min:u,max:d}=h;for(let m=0;m<3;m++){let g=m===0?"x":m===1?"y":"z",x=f+m*12,p=a[g]>d[g]?x:a[g]<u[g]?x+6:-1;if(Math.min(Math.abs(a[g]-u[g]),Math.abs(a[g]-d[g]))<.085){for(let _=0;_<12;_++)r[l++]=s[x+_];continue}if(!(p<0))for(let _=0;_<6;_++)r[l++]=s[p+_]}}e&&(l=e(o,a,r,l)),n.setDrawRange(0,l),l&&(i.clearUpdateRanges(),i.addUpdateRange(0,l),i.needsUpdate=!0)}}function Xg(n,t,e,i,s){let r=n.index.setUsage(Xn),o=r.array.slice();r.array=o;let a=new ue;return(l,c,h)=>{s.value=h;let f=l.planes[5],u=f.normal,d=0;for(let m of t){if(!i(m.data))continue;if(a.copy(m.bounds),m.bank>=0){let x=e.getComponent(m.bank);a.max.y+=x,m.data?.stem||(a.min.y+=x)}if(!l.intersectsBox(a))continue;let g=m.range;if(m.options.length){let{min:x,max:p}=a,_=f.constant+u.x*(u.x>0?x.x:p.x)+u.y*(u.y>0?x.y:p.y)+u.z*(u.z>0?x.z:p.z);for(let y of m.options){if(y.limit>_*h)break;g=y.indices}}o.set(g,d),d+=g.length}n.setDrawRange(0,d),d&&(r.clearUpdateRanges(),r.addUpdateRange(0,d),r.needsUpdate=!0)}}function qg(n,{V:t,box:e,led:i,base:s,arch:r,glow:o,path:a,plaque:l,seed:c,zone:h,facadeGlass:f}){let u="#ffb44a",d="#ffdb83",m="#191e34",{ranking:g}=n;s(14.04,4.45,u),r(11.98,u);let x=nu;g.forEach(({token:p,p:_},y)=>{let v=ji(y,g.length),{height:b,x:S,z:T}=bs(y,g,n.heightScale),E=x+b,M=_/g[0].p,w=new rt(d).multiplyScalar(.55+.45*Math.sqrt(M));h("Output",2,S,(E-2.5)/2,T,.85,E+3.24,1.06,0,n.tokens.length-1,p+" \xB7 "+(_>0&&_<5e-5?"<0.01":(_*100).toFixed(2))+"%",y);let A=new rt(u).multiplyScalar(.58);e(S,-2.645,T,.83,.43,1.075,m),i(S,-2.46,T,.89,.026,1.085,A),e(S,-2.405,T,.806,.07,.982,"#45516e"),b>1e-4&&e(S,x+b/2,T,.702,b,.89,new rt(M,y/19,0),f);for(let R of[-1,1])i(S+.425,-2.63,T+R*.36,.01,.125,.035,w),i(S+R*.35,E+.068,T,.023,.035,.884,w);e(S,E+.038,T,.79,.079,1.01,"#574857"),e(S,E+.092,T,.724,.067,.909,"#141c30"),i(S,E+.087,T,.748,.016,.967,w),l(p,"#fff0d1",S+.037,E+.249,T+.011,.98,.34,"summit"),o(S,E+.16,T,y<3?1.82:.58,u),c(S+.375,x,T,2,b,.28+.11*M,d),a(R=>iu({x:S,z:T},v,R,t()),8,.013+.033*M,w)})}function Yg(n){let t=new kt(-1,-1),e=new pe({side:ti,uniforms:{selection:{value:n},anchor:{value:-1},activeTile:{value:t}},vertexShader:`
      uniform vec3 selection; uniform float anchor; uniform vec2 activeTile;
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
        if(cell.y==0. && anchor>0. && cell.x>=anchor)hue=vec3(1.,.56,.09);
        tint=w>0.?hue*(.17+.96*w):cell.y<cell.x?vec3(.067,.052,.176):vec3(.138,.018,.065);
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
      }`}),i;function s(o,a=!1){let l=[],c=[],h=[],f=[],u=Ki(o.cfg.mask);e.uniforms.anchor.value=u.anchor?u.width:-1,i=o.layers.map(m=>m.rows),a||i.forEach((m,g)=>{let x=1.47/m.length;m.forEach(({heads:p},_)=>p[0].weights.forEach((y,v)=>{let b=-9.6+7*g+1.84+x*(v-(m.length-1)/2),S=2.01-x*(_-(m.length-1)/2),T=l.length/3;for(let[E,M]of[[-1,-1],[1,-1],[1,1],[-1,1]])l.push(b+E*.405*x,S+M*.405*x,3.55),c.push(_,v,g),h.push(...p.map(w=>w.weights[v]));f.push(T,T+1,T+2,T,T+2,T+3)}))});for(let{rank:m,d:g,value:x,y:p,z:_,fraction:y,threshold:v}of Qh(o)){let b=l.length/3;for(let[S,T]of[[-1,-1],[1,-1],[1,1],[-1,1]])a?l.push(_+S*.132,p+T*.132,.061):l.push(ui,p+T*.132,_+S*.132),c.push(g,m,-1),h.push(Math.sign(x)*y,v,S,T);f.push(b,b+1,b+2,b,b+2,b+3)}let d=new ve;for(let[m,g,x]of[["position",l,3],["cell",c,3],["weights",h,4]])d.setAttribute(m,new ne(g,x));return d.setIndex(f),new _e(d,e)}function r(o,a){let l=i[o],c=Math.floor((n.x-1)/4)===o?(n.x-1)%4:0,h=m=>Math.max(0,Math.min(l.length-1,Math.floor((.5+m/1.47)*l.length))),f=h(a.x-(-9.6+7*o+1.84)),u=h(2.01-a.y),d=l[u].heads[c].weights[f];return{section:"Attention",l:o,head:c,token:u,key:f,caption:"Q"+(u+1)+" \u2192 K"+(f+1)+" \xB7 "+(d?(d*100).toFixed(2)+"%":"Masked")}}return{build:s,cellAt:r,mark:(o,a)=>t.set(o,a)}}var Uu=[625e-6,.00125,.0025,.005,.0075,.01,.015,.02,.03,.04,.06,.08],n9=Uu.map(n=>n*n);function Kg(n,t,e,i,s){if(e-t<2)return[];let r=new Uint8Array(e-t),o=n[t].clone(),a=o.clone(),l=0;function c(u,d,m){a.subVectors(n[u],d);let g=m>0?Math.max(0,Math.min(1,a.dot(o)/m)):0;return a.addScaledVector(o,-g)}function h(u,d,m){if(d-u<=1)return;let g=n[u],x=o.subVectors(n[d],g).lengthSq(),p=-1,_;for(let v=u+1;v<d;v++){let b=c(v,g,x).lengthSq();b>p&&(p=b,_=v)}let y=0;for(;y<m&&p>n9[y];)y++;r[_-t]=y,l|=1<<y,h(u,_,y),h(_,d,y)}h(t,e,Uu.length);let f=[];for(let u=0;u<Uu.length;u++){if(!(l&1<<u))continue;let d=Uu[u],m=[],g=t;for(let x=t+1;x<=e;x++){if(x<e&&r[x-t]<=u)continue;let p=i+2*g,_=i+2*x;if(m.push(p,p+1,_,_,p+1,_+1),x>g+1){let y=n[g],v=o.subVectors(n[x],y).lengthSq();for(let b=g+1;b<x;b++)r[b-t]===u&&s(b,c(b,y,v),d)}g=x}f.push({limit:d,indices:new Uint32Array(m)})}return f}function Zg(n,t,e,i){let s={value:0},r=new pe({defines:i?{CURVE_DETAIL:1}:{},side:ti,blending:Ul,blendSrc:w0,blendDst:Jr,blendSrcAlpha:w0,blendDstAlpha:Jr,uniforms:{viewportHeight:{value:1},rowScope:e,tolerance:s,selection:{value:n},rise:{value:t}},vertexShader:`
      uniform float viewportHeight;
      uniform vec3 selection,rise;uniform float rowScope;
      attribute vec3 hue, axis;
      attribute vec4 edge;
      #ifdef CURVE_DETAIL
        attribute vec4 chord;
        uniform float tolerance;
      #endif
      varying vec3 tint;
      varying float span, softness;
      void main(){
        float side=sign(edge.x);
        float lateral=abs(edge.x);
        tint=hue;
        span=side;
        softness=0.;
        if(rowScope>=0. && edge.y>0. && edge.z!=rowScope &&
          !(selection.x==edge.y && selection.y==edge.z)){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        vec3 pos=position;
        if(edge.y!=0.){
          int bank=int(floor((abs(edge.y)-1.)/4.));
          // Lifted heads stay filtered even if fitting all sixteen tokens
          // requires a distant camera. Skip unraised stems and transfer lines.
          if(edge.y>0.)softness=smoothstep(0.,4.,rise[bank]);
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
        // Keep a narrow band outside the physical edge for partial
        // samples. Use the actual render target scale during motion.
        float radius=max(.5*lateral,-p.z*.00056);
        float pixel=max(0.,-2.*p.z)/(viewportHeight*projectionMatrix[1][1]);
        if(edge.y>0.)softness=max(softness,1.-smoothstep(9.,18.,-p.z));
        // A diagonal pixel has a half-width of sqrt(2)/2. Include
        // a narrow guard band so either edge can be sampled.
        span=side*(1.+softness*.72*pixel/max(1.e-6,radius));
        p.xyz+=normal*inversesqrt(max(1.e-9,dot(normal,normal)))*span*radius;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 tint;
      varying float span, softness;
      // Integrate the tinted edge and white core over this pixel.
      // The three terms are area, area under (1 - |s|), and area under
      // its square. Clip to the physical ribbon before applying the falloff.
      vec3 profile(float at,float window){
        float a=max(-1.,at-window*.5);
        float b=min(1.,at+window*.5);
        float area=b-a;
        if(area<=0.)return vec3(0.);
        float sides=b*abs(b)-a*abs(a);
        return vec3(area,area-.5*sides,area*(1.+(a*a+a*b+b*b)/3.)-sides)/window;
      }
      void main(){
        vec2 grad=vec2(dFdx(span),dFdy(span));
        float bound=abs(span);
        float d=min(1.,bound);
        float core=1.-d;
        float level=length(tint);
        vec3 beam=tint*(.55+.86*core)+.128*core*core*level;
        // The arc's cross-section is continuous through each subdivision.
        // Fade fine internal reflections before they become subpixel. Both
        // sides use the same profile when the camera crosses the tangent.
        float pixel=abs(grad.x)+abs(grad.y);
        float coverage=1.;
        if(softness>0.) {
          vec2 axes=abs(grad);
          float w=max(max(axes.x,axes.y),1.e-6);
          // Two Gauss points integrate across the short axis of
          // the pixel. The long axis uses the full integral above.
          float shift=.288675*min(axes.x,axes.y);
          vec3 light=.5*(profile(span-shift,w)+profile(span+shift,w));
          float original=1.-step(1.,bound);
          coverage=mix(original,light.x,softness);
          if(coverage<.004)discard;
          beam=mix(beam*original,tint*(.55*light.x+.86*light.y)+(.128*level)*light.z,softness);
        }
        float reveal=1.-smoothstep(.046,.224,pixel);
        if(reveal>0.){
          float shoulder=abs(d-.765);
          float rail=1.-smoothstep(.024,.073+pixel*.5,shoulder);
          float crown=1.-smoothstep(.056,.164+pixel,d);
          float slot=smoothstep(.012,.092+pixel,abs(d-.51));
          float incidence=sqrt(max(0.,1.-d*d));
          vec3 glass=tint*(.13+.65*incidence+.28*core)*(.31+.69*slot);
          glass+=tint*(.44*crown+.68*rail+.087*d);
          glass+=level*vec3(.355,.394,.45)*(.93*crown+.46*rail);
          beam=mix(beam,glass*coverage,reveal);
        }
        gl_FragColor=vec4(beam,coverage);
      }`}),o=[],a=[],l=[],c=[],h=[],f=[],u=[];function d(T){if(!T)return!0;let{l:E,head:M,token:w,stem:A}=T,R=Math.floor((n.x-1)/4)===E;if(R&&n.x!==E*4+M+1)return!1;if(A)return!0;let C=R&&n.y>=0?n.y:e.value;return C<0||w===C}let m=[],g=[],x=new N;function p(T,E,M,w,A=null,R=null){let C=Array.from({length:E+1},(H,q)=>T(q/E));if(R){let H=new ue().setFromPoints(C).expandByScalar(1.4);a.push({points:C,width:M,bounds:H,bridge:R})}let P=new rt(w),I=l.length/3,D=(H,q,it)=>{let ht=(I+2*H)*4;for(let $ of[ht,ht+4])g[$]=q.x,g[$+1]=q.y,g[$+2]=q.z,g[$+3]=it};if(i)for(let H=0;H<C.length;H++)g.push(0,0,0,0,0,0,0,0);let O=A&&!A.stem&&A.key===A.token?E:E>=64?12:E>=20?10:E,k=u.length;for(let H=0;H<E;H+=O){let q=Math.min(E,H+O);m.push({options:i?Kg(C,H,q,I,D):[],bounds:new ue().setFromPoints(C.slice(H,q+1)).expandByScalar(.18),bank:A?.l??-1,data:A,offset:k+H*6,count:(q-H)*6})}let z=A?A.l*4+A.head+1:0;A&&!A.stem&&o.push({data:A,points:C,width:M,id:z});for(let H=0;H<=E;H++){let q=l.length/3,it=C[H];x.subVectors(C[Math.min(H+1,E)],C[Math.max(0,H-1)]).normalize();for(let ht of[-1,1])l.push(it.x,it.y,it.z),c.push(x.x,x.y,x.z),f.push(M*ht,A?.stem?-z:z,A?.token??-1,A?.stem?H/E:A?.key??-1),h.push(P.r,P.g,P.b);H&&u.push(q-2,q-1,q,q,q-1,q+1)}}function _(T){let E=new ve;for(let[A,R,C]of[["position",l,3],["axis",c,3],["hue",h,3],["edge",f,4]])E.setAttribute(A,new ne(R,C));if(E.setIndex(u),T){for(let A of m)A.range=E.index.array.subarray(A.offset,A.offset+A.count);E.setAttribute("chord",new ne(g,4)),T.push(Xg(E,m,t,d,s))}m=[],g=[],E.computeBoundingSphere(),E.boundingSphere.radius+=4,l=[],c=[],h=[],f=[],u=[];let M=new _e(E,r),w=new Ve;return M.renderOrder=6,M.onBeforeRender=A=>{r.uniforms.viewportHeight.value=A.getCurrentViewport(w).w},M}let y=new N,v=new N;function b(T,E,M,w,A){let R=null;for(let{points:C,width:P,id:I,data:D}of o)if(!(D.l!==A||!d(D)))for(let O=1;O<C.length;O++){let k=T.distanceSqToSegment(C[O-1],C[O],y),z=v.subVectors(y,T.origin).dot(T.direction);z>E&&z<M&&z<w&&k<(P*.55+z*3.2/innerHeight)**2&&(R={...D,d:z},w=z)}return R}function S(T,E,M,w){let A=null,R=1/0,C=null;for(let{points:P,bounds:I,width:D,bridge:O}of a)if(T.intersectsBox(I)){if(O.peak){let k=.025281-T.distanceSqToPoint(O.peak);if(k>=0){let z=v.subVectors(O.peak,T.origin).dot(T.direction)-Math.sqrt(k);z>=E&&z<M&&z<w&&(C=O,w=z)}}if(!C)for(let k=1;k<P.length;k++){let z=T.distanceSqToSegment(P[k-1],P[k],y),H=v.subVectors(y,T.origin).dot(T.direction);if(H<E||H>M||H>w+.05)continue;let q=D*.5+H*2.1/innerHeight;if(z>q*q)continue;let it=z/(H*H);it>=R||(A=O.segments?O.segments[k]:O,R=it)}}return C??A}return{crossHit:S,visible:d,begin(){o=[],a=[]},path:p,finish:_,intersect:b,line(T,E,M,w){p(A=>A===0?T:E,1,M,w)}}}var mc=n=>Math.min(.713,4.05/n),gc=(n,t)=>-11+(n-(t-1)/2)*Math.min(.86,5/t),xc=2.399;function jg({encoder:n,tokens:t}){let e=n.tokens.length,i=jh(n,s=>gc(s,e),xc,mc(e));return i.forEach(({cells:s},r)=>{for(let o of s)o.caption="Source "+(r+1)+" \xB7 "+o.caption,o.section="Source input",o.key={query:r,channel:o.d},o.token=t.length-1}),i}var Ep=new rt("#ffc066"),i9=new rt("#ff507d"),tr=11.3,Ci=7.011,Ai=.857,za=1.056,Ap=.308,yc=n=>6.425-Ap*n,er=(...n)=>new N(...n),zu=(n,...t)=>new ue().setFromCenterAndSize(n,er(...t)),Tp=[[-1,-1],[1,-1],[1,1],[-1,1]];function Jg({encoder:n,tokens:t}){let e=n.tokens.length,i=mc(e),s=Math.max(...n.context.flat().map(Math.abs),1e-10);return n.context.map((r,o)=>{let a=gc(o,e),l=n.tokens[o],c=t.length-1,h="Memory "+(o+1)+" \xB7 "+l,f={section:"Cross-attention",head:0,l:0,token:c,caption:h,key:{query:c,key:o}},u=r.map((p,_)=>{let y=tr+(Math.floor(_/4)-1.5)*.381,v=(_%4-1.5)*.213*i,b=er(y,Ci,a+v);return{...f,p:b,value:p,d:_,energy:Math.abs(p)/s,tint:p<0?i9:Ep,box:zu(b,.377,.01,.211*i),caption:h+" \xB7 C"+(_+1)+" \xB7 "+p.toFixed(5),key:{...f.key,channel:_}}}),d=[-1,1].map(p=>u.map(_=>({..._,box:zu(er(tr,yc(_.d),a+p*.5*i),1.42,Ap,.008)}))),m=zu(er(tr,.5*(za+Ci),a),2*Ai,Ci-za,i);function g(p){let _=p.x-tr,y=(p.z-a)/i;if(p.y>=Ci-1e-5){let v=Math.floor(_/.381+2),b=Math.floor(y/.213+2);if(v>=0&&v<4&&b>=0&&b<4)return u[4*v+b]}if(Math.abs(y)>.4999&&Math.abs(_)<.71){let v=Math.round((yc(0)-p.y)/Ap);if(v>=0&&v<16)return d[y>0?1:0][v]}return f}let x={box:zu(er(tr,Ci,a),2*Ai,1e-5,Math.min(.86,5/e)),resolve:g,caption:h};return{z:a,depth:i,cells:u,box:m,rim:x,resolve:g,caption:h}})}function $g({cells:n,z:t,depth:e},i){let s=tr,r=e*.5-.008,o=Math.min(.094,r*.48),a=[[Ai,r-o],[Ai-o,r],[-Ai+o,r],[-Ai,r-o],[-Ai,-r+o],[-Ai+o,-r],[Ai-o,-r],[Ai,-r+o]];for(let l=0;l<8;l++){let c=a[l],h=a[(l+1)%8],f=[[c,za],[c,Ci-.008],[h,Ci-.008],[h,za]],u=Math.hypot(c[0]-h[0],c[1]-h[1]);i(f.map(([[d,m],g])=>er(s+d,g,t+m)),f.map(([d,m])=>[d===c?0:u,m,u,9]),Ep)}for(let l of[za,Ci-.008]){let c=l===za?a:a.slice().reverse();i(c.map(([h,f])=>er(s+h,l,t+f)),c.map(([h,f])=>[f,h,r,6]),Ep)}for(let l of n){let c=Tp.map(([h,f])=>[h,f,l.energy,7]);i(Tp.map(([h,f])=>er(l.p.x+.18*h,Ci,l.p.z-.1*e*f)),c,l.tint);for(let h of[-1,1])i(Tp.map(([f,u])=>er(s+h*.71*f,yc(l.d)+.154*u,t+h*e*.5)),c,l.tint)}}var Cp=n=>n.reduce((t,e,i)=>Math.abs(e)>Math.abs(n[t])?i:t,0),Ir=(n,t)=>-9.6+n*7+3.655+t*.424;function Qg(n,t,e){let i=[],r=n.downWeights.map(c=>c.map((h,f)=>h*n.product[f]*n.routing[n.expert])),o=r.map(Cp),a=Cp(r.map((c,h)=>c[o[h]])),l=o[a];for(let c of[2,3]){let h=c===3,f=h?n.down:n.product,u=Math.max(...f.map(Math.abs),1e-10);f.forEach((d,m)=>{let g=Ir(t,h?4:m%4),x=-11+(h?m-7.5:Math.floor(m/4)-3.5)*(h?.326:.652),p=1.524,_=Math.abs(d)/u,y=.52+2.25*_,v={query:e,neuron:h?o[m]:m,index:h?m:Cp(r.map(b=>b[m]))};i.push({l:t,b:c,d:m,x:g,y:p+y*.5,z:x,base:p,h:y,tip:p+y,side:1,w:.194,depth:h?.151:.284,strength:_,value:d,key:v,tint:h?"#ffae66":"#46efc1",active:m===(h?a:l),caption:"Source "+(e+1)+(h?" \xB7 Down ":" \xB7 SiLU \xD7 Up ")+(m+1)+" \xB7 "+d.toFixed(4)})})}return i}var Lr=(...n)=>new N(...n),t4=n=>Lr(n.x,n.tip,n.z),Ou=n=>Lr(n.x,4.58,n.z);function Rp(n,t){return fi(Ou(n),Ou(t),.195)}var Pp=n=>.15+1.29*n;function e4(n,t,e){let i=[],[s,r]=e.filter(l=>l.active),o=n.routing.length>1;if(o){let l=n.expert,c=Ir(t,l),h=n.routing[l];i.push(ei({b:4,d:l,active:!0,tint:"#ffc066"},h,fi(Lr(c,1.433+Pp(h),-8.12),Lr(c,1.433,-8.12)),0,.12,3))}for(let l of e){let{x:c,z:h,base:f,tip:u,d}=l,m=l.b===2,g=h+.974*l.depth,x=Lr(c,f+.28,g);if(m)for(let _ of[0,1]){let y=c+(_?1:-1)*.159,v=Lr(y,f+.025,h+.245),b=Lr(y,f+.188,h+.245),[S,,T]=$i[_],E=n[S][d],M={b:_,tint:T,d,active:l.active};i.push(ei(M,E,fi(v,b),o?.12:0,.225)),i.push(ei(M,_?E:E/(1+Math.exp(-E)),fi(b,x,0,.039),.225,.367,4))}let p=(_,y=Lr())=>{let v=(m?_:1-_)*1.25;return y.set(c,x.y+(u-x.y)*Math.min(1,v),h+(g-h)*Math.min(1,5-4*v))};i.push(ei(l,l.value,p,m?.367:.836,m?.555:1))}let a=s.value*n.downWeights[r.d][s.d]*n.routing[n.expert];return i.push(ei(s,s.value,fi(t4(s),Ou(s)),.555,.613,1)),i.push(ei(s,a,Rp(s,r),.613,.78,2)),i.push(ei(r,r.value,fi(Ou(r),t4(r)),.78,.836,1)),i}var vc="#223958",Vu="#294966",Oa="#0a172c",Nn="#46f7dd",n4="#8ccaff",mi="#ffc066",es=(n,t)=>new rt(n).multiplyScalar(t),s9=(n,t)=>es(t,.12+.78*Math.abs(Math.tanh(n))),Ip=n=>n.indexOf(Math.max(...n));function i4(n,{V:t,chambers:e,boxes:i,sourcePipes:s,frames:r,orb:o,glass:a,box:l,led:c,glow:h,line:f,path:u,plaque:d,zone:m,seed:g,register:x,colors:p}){let _=[],{encoder:y}=n,v=y.tokens.length,b=C=>gc(C,v),S=mc(v),T=n.tokens.length-1,E=(C,P,I,D)=>f(t(...C),t(...P),I,D);function M(C,P,I){l(C,.58,-11,P,.51,6.85,Oa),l(C,.91,-11,P-.24,.175,6.656,vc),l(C,.254,-11,P-.48,.168,6.285,Vu);for(let D of[-1,1]){let O=-11+3.44*D;c(C,.423,O,P-.054,.044,.048,es(I,.54)),c(C,.844,O-.107*D,P-.26,.028,.048,I);for(let k of[-1,1]){let z=C+P*.351*k,H=-11+2.663*D;l(z,-2.04,H,P*.19,4.5,.963,Oa),l(z,-.352,H,P*.233,.854,1.3,vc),l(z,-4.089,H,P*.25,.634,1.4,Vu),c(z,-.716,H,P*.241,.052,1.32,es(I,.4)),c(z,-3.899,H,P*.253,.062,1.41,es(I,.4));for(let q of[-1,1])c(z+q*P*.062,-2.372,H+D*.49,.033,2.28,.025,es(I,.26))}for(let k=0;k<4;k++)c(C+(k-1.5)*P*.2,1.009,O-D*.35,P*.165,.019,.063,es(I,.42))}}function w(C,P){r.add(C,P,wo.y,wo.z,wo.scale),l(C,3.602,-11,.032,4.96,5.9,P,a);for(let I of[-1,1])h(C,5.93,-11+I*2.78,1.63,P)}M(-12.847,3.64,Nn),M(11.31,2.405,mi),w(-10.696,Nn),w(10.18,mi);let A=jg(n),R=Jg(n);for(let C=0;C<v;C++){let P=b(C),I=y.tokens[C],D=Array.from(I).slice(0,14).join("");Jh(A[C],r.facet),i.push(A[C]),d(D,Nn,-13,xc+.728,P,2.2,S-.121,"up"),h(-13,xc+.878,P,1.49,Nn,b(1)-b(0),v),$g(R[C],r.facet),i.push(R[C].rim,R[C]),l(-13,1.467,P,2.834,.27,S,vc),c(-13,1.63,P,2.722,.035,.65*S,es(Nn,.62)),h(11.3,7.022,P,1.091,mi,b(1)-b(0),v);let O=[t(-12.579,3.068,P)];for(let k=0;k<3;k++){let z=-9.6+7*k;O.push(t(z+3.3,3.068,P),t(z+3.397,1.278,P),t(z+5.609,1.278,P),t(z+5.73,3.068,P))}O.push(t(10.421,3.068,P));for(let k=1;k<O.length;k++)f(O[k-1],O[k],.034,Nn);for(let k=0;k<9;k++)g(0,3.098,P,-4,0,.119+.006*k,k%2?Nn:n4);m("Encoder",0,-13,xc,P,2.738,1.458,S,0,T,"Source "+(C+1)+" \xB7 "+I,-1,{query:C,key:Ip(y.layers[0].rows[C].heads[0].weights)})}d("SOURCE",Nn,-12.844,.631,-7.56,2.92,.348),d("MEMORY",mi,11.31,.631,-7.56,2.116,.339);for(let C of[-1,1])for(let P=0;P<3;P++){let I=3.266+P*.126,D=P===1?"#d1fff4":Nn;u(O=>t(-10.2+21*O,I+.11*Math.sin(12*Math.PI*O),-11+C*(2.67+.81*Math.sin(6*Math.PI*O)**2)),144,P===1?.052:.031,D);for(let O=0;O<11;O++)g(0,I,C,-3,0,.123+P*.011,D)}return y.layers.forEach(({rows:C},P)=>{let I=-9.6+7*P;M(I+2.91,6.7,Nn),w(I,Nn),w(I+wo.mlp,n4),_[P]=uu(n,P,r.facet,i,!0),d("ENCODER 0"+(P+1),Nn,I+2.91,.63,-7.56,3.8,.358);let D=C.at(-1);l(I+1.58,2.495,-11,2.666,.639,5.92,Oa),l(I+1.58,2.164,-11,2.79,.136,6.026,vc),c(I+1.58,2.064,-11,2.74,.052,5.92,Nn);for(let $=0;$<4;$++){let ot=I+.626+$*.645,X=p[$];l(ot,2.935,-11,.61,.267,6,Vu),c(ot,3.074,-11,.526,.044,5.94,es(X,.48));for(let tt=0;tt<v;tt++){let gt=b(tt);c(ot,3.156,gt,.286,.118,S*.485,X),c(ot,3.201,gt,.126,.103,S*.314,"#ceffff")}for(let tt=0;tt<4;tt++)c(ot,2.739-tt*.136,-8.015,.542,.087,.053,s9(D.heads[$].value[tt],X));for(let tt of v===1?[0]:[0,v-1])C[tt].heads[$].weights.forEach((lt,Dt)=>{let It=b(Dt),B=b(tt),Jt=.38+Math.sqrt(lt)*.7,Ct=es(X,Jt),Tt=s2(ot,It,B);x("encoder",P,$,tt,Dt,lt,X,Tt),u(Tt,20,.019+.115*lt,Ct,null,{section:"Encoder",l:P,head:$,token:T,key:{query:tt,key:Dt},caption:"Encoder "+(P+1)+" \xB7 H"+($+1)+" \xB7 Q"+(tt+1)+" \u2192 K"+(Dt+1)+" \xB7 "+(lt*100).toFixed(2)+"%"}),g(ot,3.226,It,-1,B,.42+.35*lt,Ct)});h(ot,3.55,-11,3.42,X);let G=$%2?v-1:0;m("Encoder",P,ot,2.728,-11,.639,1.04,6.14,$,T,"Encoder "+(P+1)+" \xB7 H"+($+1),-1,{query:G,key:Ip(C[G].heads[$].weights)})}let O=Qg(D,P,v-1);e.push(...O),s[P]=e4(D,P,O);let k=Ir(P,2);l(k,1.213,-11,2.117,.426,5.57,vc),c(k,1.203,-8.206,2.03,.052,.039,Nn);for(let $=0;$<5;$++){let ot=Ir(P,$);l(ot,1.475,-11,.399,.098,5.25,Oa),c(ot,1.449,-11,.405,.024,5.28,$===4?mi:Nn)}for(let $ of O){let{x:ot,y:X,z:G,h:tt,w:gt,depth:lt,base:Dt,active:It,strength:B,key:Jt,caption:Ct,tint:Tt}=$;m("Encoder MLP",P,ot,X,G,2*gt,tt,2*lt,0,T,Ct,-1,Jt,Et=>Ea($,Et)),(It||B>.28)&&g(ot-gt,Dt,G,-9,tt,.29+B*.16,Tt)}let[z,H]=O.filter($=>$.active),q=D.product[z.d]*D.downWeights[H.d][z.d]*D.routing[D.expert],it={section:"Encoder MLP",l:P,head:0,token:T,key:z.key,caption:"N"+(z.d+1)+" \u2192 C"+(H.d+1)+" \xB7 "+q.toFixed(4)};for(let $ of[z,H]){let ot=4.58-$.tip;c($.x,$.tip+.5*ot,$.z,.048,ot,.048,$.tint),c($.x,4.58,$.z,.149,.125,.135,$.tint),h($.x,$.tip,$.z,1.74,$.tint)}u(Rp(z,H),18,.036,mi,null,it);for(let $=0;$<4;$++){let ot=Ir(P,$),X=D.routing[$];if(D.routing.length===1){$===1&&d("SiLU \xD7 Up",Nn,k-.212,1.332,-8.192,1.535,.183);continue}let G=Pp(X),tt=1.433+G*.5,gt=D.expert===$?mi:"#688aa4";l(ot,tt,-8.24,.36,G,.173,Oa),c(ot,tt,-8.143,.274,G,.027,gt),c(ot,tt+G*.5,-8.24,.365,.059,.176,gt),d("E"+($+1),gt,ot,1.333,-8.192,.394,.167),m("Encoder MLP",P,ot,tt,-8.222,.365,G+.061,.213,0,T,"Expert "+($+1)+(D.expert===$?" \xB7 routed":"")+" \xB7 "+(100*X).toFixed(2)+"%",-1,z.key)}d("\u2193",mi,Ir(P,4),1.334,-8.192,.32,.17),n.layers[P].rows.at(-1).cross.heads.forEach(({weights:$},ot)=>{let X=I+.52+ot*.77,G=p[ot];l(X,2.731,-7.1,.668,2.51,.62,Oa),l(X,2.92,-7.1,.611,1.684,.67,Vu),c(X,3,-6.749,.316,1.58,.05,G),c(X,4.011,-7.1,.639,.064,.599,mi),g(11.29,4.069,-7.1,-2,X,.229+.018*ot,mi);let tt=Ip($),gt=lt=>"Cross "+(P+1)+" \xB7 H"+(ot+1)+" \u2192 K"+(lt+1);m("Cross-attention",P,X,2.77,-7.1,.69,2.63,.67,ot,T,gt(tt),-1,{query:T,key:tt}),$.forEach((lt,Dt)=>{let It=(Dt-(v-1)/2)*.61/v;g(X,4.09,-7.1,5,lt,.28+.47*lt,G,0,It);let B=r2(X,It,lt);x("cross",P,ot,T,Dt,lt,G,B);let Jt=Dt===tt?B(15/24):null;Jt&&(o(Jt.x,Jt.y,Jt.z,.159,es(G,1.64)),h(Jt.x,Jt.y,Jt.z,1.64,G)),u(B,24,.021+.094*lt,es(G,.48+.69*Math.sqrt(lt)),null,{section:"Cross-attention",peak:Jt,l:P,head:ot,token:T,caption:gt(Dt)+" \xB7 "+(lt*100).toFixed(2)+"%",key:{query:T,key:Dt}})})}),d("CROSS",mi,I+1.638,1.78,-6.706,2.582,.337)}),E([11.3,4.069,-7.93],[11.3,4.069,-7.1],.086,mi),E([11.3,4.069,-7.1],[-9.15,4.069,-7.1],.067,mi),{gauges:_,source:!0,slots:A,selection:{t:-1,d:0},offsets:y.offsets,storage:R}}var Hu=new N,zo=(n,t,e)=>n+(t-n)*e,s4=tr-Ai-.031;function r9(n,t,e,i,s=new N){let r=yc(t.d),o=n.depth*.5+.012,a=n.z+e*o,l=tr-e*.71*.77,c=l+e*.71*1.54*t.energy;if(i<.2){let h=i/.2;return s.set(s4,zo(3.068,r,h),zo(n.z,a,h))}if(i<.34)return s.set(zo(s4,l,(i-.2)/.14),r,a);if(i<.56)return s.set(zo(l,c,(i-.34)/.22),r,a);if(i<.85){let h=(i-.56)/.29;return s.set(zo(c,t.p.x,h),zo(r,Ci+.025,h),a)}return s.set(t.p.x,Ci+.025,zo(a,t.p.z,(i-.85)/.15))}function r4({step:n,phase:t},e,i){if(!n.source||!n.memory||t<=0||t>=1)return 0;let s=e.storage,r=0;for(let o=0;o<s.length;o++){let a=s[o];for(let l of a.cells){let c=n.values[o][l.d];if(!c)continue;let h=t*1.063-l.d%4*.021;if(h<=0||h>=1)continue;let f=Math.min(1,h*14,(1-h)*14)*Math.sqrt(l.energy);for(let u=-1;u<=1;u+=2)for(let d=0;d<Ze;d++){let m=d/(Ze-1),g=h-.07*m;if(g<0)break;r9(a,l,u,g,Hu);let x=f*(1-.85*m)**2*(g<.2?.42:.85);i[r++]=Hu.x,i[r++]=Hu.y,i[r++]=Hu.z,i[r++]=-8,i[r++]=(.24+.168*Math.sqrt(l.energy))*(1-.5*m),i[r++]=g,i[r++]=c,i[r++]=x*l.tint.r,i[r++]=x*l.tint.g,i[r++]=x*l.tint.b,i[r++]=o,i[r++]=l.d,i[r++]=u<0?15:16}}}if(r>i.length)throw new Error("Source memory pulse capacity exceeded");return r/gn}function o4(n,t){let e=new Float32Array(gn*o2*Ze),i=new l0(e,gn).setUsage(of),s=new ve;for(let[o,a,l]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])s.setAttribute(o,new h0(i,a,l));let r=new vi(s,t);return r.frustumCulled=!1,r.visible=!1,n.add(r),(o,a,l)=>{let c=0;if(o){let{section:h,transfer:f}=o.step,u=f==="self"&&l.z===14?a.score():null;u&&u.row.layer===o.step.layer?c=Lf(o,u,e,l.y):f?c=a.write(o,e):o.step.memory?c=r4(o,a.source,e):h==="Normalization"?c=O3(o,(o.step.source?a.source:a).gauges,a.raisedGate(),l.z===3?l.y:0,e):h==="Output"?c=W3(o,a.readout,e,l.z===13?l.y:0):h==="Input"||h==="Position"?c=o.step.source?mp(o,a.source,e):mp(o,a.entry,e,l.z===1?l.y:0):c=j3(o,a.pipes,e,a.sourcePipes),(h==="KV cache"||h==="Position"&&l.z!==1)&&(c=L2(o,a.entry,e,c,l.z===2?l.y:0))}else if(l.z===14){let h=a.score();h?.preview>0&&(c=Lf({step:{layer:h.row.layer,transfer:"self",skip:0},phase:h.preview},h,e,l.y))}r.visible=c>0,c&&(s.setDrawRange(0,c),i.clearUpdateRanges(),i.addUpdateRange(0,c*gn),i.needsUpdate=!0)}}function a4(n,t){let e=new Set,i=new Set,s=new Set;for(let r of t){for(let o of r.textures)s.add(o);s.add(r.depthTexture)}for(let r of n)r.traverse(o=>{if(o.isInstancedMesh&&e.add(o),o.geometry&&e.add(o.geometry),!o.material)return;let a=Array.isArray(o.material)?o.material:[o.material];for(let l of a)if(!e.has(l)){e.add(l);for(let c of Object.values(l))c?.isTexture&&i.add(c);for(let c of Object.values(l.uniforms??{}))c.value?.isTexture&&i.add(c.value)}});for(let r of e)r.dispose();for(let r of i)s.has(r)||r.dispose();for(let r of t)r.dispose()}function o9(n,t,e){return e.position.copy(n.position),e.position.y=t*2-n.position.y,e.quaternion.copy(n.quaternion),e.quaternion.x*=-1,e.quaternion.z*=-1,e.projectionMatrix.copy(n.projectionMatrix),e.projectionMatrix.elements[9]*=-1,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld(),e}function c4(n,t){let e=new Tn(1,1),i=new pn,s={horizon:{value:n.background},groundY:{value:t.position.y}},r=new me,o=new N,a=new kt;Object.assign(s,{reflected:{value:null},mirrorView:{value:r},mirrorEye:{value:o},mirrorPixel:{value:a},strength:{value:0}});let l=!1;function c(){l=!1,s.reflected.value=null}function h(f,u,d,m,g,x,p,_){let y=t.position.y;s.strength.value=0;let v=x*Se.smoothstep(u.position.y-y,.12,1.5);if(!(v<=1e-4)){if(!p){o9(u,y,i),e.setSize(Math.ceil(m/5),Math.ceil(g/8)),d(e.height,!0,i),t.visible=!1;try{f.setRenderTarget(e),f.render(n,i)}finally{t.visible=!0}_&&f.getContext().flush(),l=!0,r.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o.copy(u.position),a.set(1/m,1/g),s.reflected.value=e.texture}l&&(s.strength.value=v)}}return{uniforms:s,reset:c,render:h,target:e}}var l4=`
void main(){
 vec3 amount=vec3(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec3 c=texture2D(source,v+vec2(float(i),float(j))*pixel*2.).rgb;
  amount+=c*smoothstep(.155,.86,max(max(c.r,c.g),c.b));
 }
 gl_FragColor=vec4(amount/9.,1.);
}`,h4=`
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
}`,u4=`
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
}`;function Lp(n,t){return t?4.027+1.249*Se.smoothstep(n,-12.5,-8)+2.33*Se.smoothstep(n,7.5,9.15):.076+1.058*(1-Se.smoothstep(n,-10.93,-9.57))}var _c=new N;function Ri(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;_c.copy(t),_c[i]=0,_c.normalize();let c=.5*o/(o+a),h=1-_c.angleTo(n)/l;return Math.sign(_c[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Gu=class n extends Cn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,h=new N(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,g=new N,x=.5/o;for(let p=0,_=0;p<f.length;p+=3,_+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),d[_+0]=Ri(g,c,"z","y",r,i),d[_+1]=1-Ri(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),d[_+0]=1-Ri(g,c,"z","y",r,i),d[_+1]=1-Ri(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),d[_+0]=1-Ri(g,c,"x","z",r,t),d[_+1]=Ri(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),d[_+0]=1-Ri(g,c,"x","z",r,t),d[_+1]=1-Ri(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),d[_+0]=1-Ri(g,c,"x","y",r,t),d[_+1]=1-Ri(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),d[_+0]=Ri(g,c,"x","y",r,t),d[_+1]=1-Ri(g,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function d4(n,t){let e=new Gu(1.66,.46,.58,1,.045),i=new b0;i.index=e.index;for(let S of["position","normal","uv"])i.setAttribute(S,e.getAttribute(S));let s=["lane","first","second","third","fourth"].map(S=>{let T=new Vs(new Float32Array(64),4);return T.setUsage(Xn),i.setAttribute(S,T),T}),r=document.createElement("canvas");r.width=512,r.height=2048;let o=r.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(r.width*r.height),l=new ha(a,512,2048,ya);l.minFilter=fs,l.magFilter=oi,l.generateMipmaps=!0,l.anisotropy=4;let c=new pe({uniforms:{...t,words:{value:l},height:{value:0},launch:{value:new Ve},fade:{value:1},burst:{value:1},follow:{value:0},ghost:{value:1}},depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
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
   }`}),h=new _e(i,c);h.frustumCulled=!1,h.visible=!1,h.renderOrder=2,n.add(h);let f,u,d,m=new ue,g=new N,x=new N,p=new N;function _(S){let T=S.source?Math.min(.86,5/S.tokens.length):Math.min(.94,6/S.tokens.length),E=Math.min(.641,.825*T);return{pitch:T,width:E}}function y(S){if(!h.visible||c.uniforms.fade.value<.2||d.guided)return;if(d.sample)return m.setFromCenterAndSize(d.pose,p.set(1.66,.46,.641)),S.intersectBox(m,g)?{receipt:!0,caption:d.step.tokens[0]+" \xB7 Inspect sample"}:void 0;let{step:T,x:E}=d,{pitch:M,width:w}=_(T),A=Lp(E,T.source),R=(T.source?-11:0)-M*.5*(T.tokens.length-1),C=1/0,P;p.set(1.66,.46,w);for(let I=T.focus;I<T.focus+T.values.length;I++){if(I<T.skip||(x.set(E,A,R+M*I),m.setFromCenterAndSize(x,p),!S.intersectBox(m,g)))continue;let D=S.origin.distanceTo(g);D>=C||S.origin.distanceTo(x)<.45||(C=D,P={packet:d,token:I,caption:T.tokens[I]+" \xB7 "+T.label})}return P}function v(S){o.fillStyle="black",o.fillRect(0,0,512,2048),o.textAlign="center",o.textBaseline="middle",o.fillStyle="white";for(let[E,M]of S.entries()){let w=Array.from(M).slice(0,14).join(""),A=_(f).width,R=Math.min(448/1.66,124/A),C=Math.floor(.61*A*R);do o.font="600 "+C--+"px monospace";while(o.measureText(w).width>1.442*R&&C>10);o.fillText(w,256,128*E+64)}let T=o.getImageData(0,0,r.width,r.height).data;for(let E=0;E<a.length;E++)a[E]=T[E*4];l.needsUpdate=!0,u=S}function b(S){d=S;let T=S?.step;if(h.visible=!!T?.values.length,!h.visible)return;if(T!==f){f=T,T.tokens!==u&&v(T.tokens);let M=u.length,{pitch:w,width:A}=_(T),R=0;T.values.forEach((C,P)=>{let I=T.focus+P;if(!(I<T.skip)){s[0].setXYZW(R,w*(I-.5*(M-1)),A,I,+(I===M-1));for(let D=0;D<4;D++)s[D+1].setXYZW(R,...C.slice(4*D,4*D+4));R++}}),i.instanceCount=R;for(let C of s)C.needsUpdate=!0}let E=c.uniforms;S.sample||(E.height.value=Lp(S.x,S.step.source)),S.sample?E.launch.value.set(S.pose.x,S.pose.y,S.pose.z,1):E.launch.value.setScalar(0),E.fade.value=S.sample?S.fade:1-Se.smoothstep(S.x,12.38,13.42),E.burst.value=1-S.phase,E.ghost.value=S.guided?0:1,E.follow.value=S.follow?1:0}return{carry:b,pick:y}}function f4(n,t,e,i,s,r,o,a,l){let c=new Tn(1,1,{depthTexture:new so(1,1,ps)}),h=new Tn(1,1,{depthBuffer:!1}),f=new Tn(1,1,{depthBuffer:!1}),u=new Tn(1,1,{depthBuffer:!1}),d=new Tn(1,1,{depthBuffer:!1}),m=c4(t,l.plane),g={...m.uniforms,twin:{value:0},district:{value:new N},districtSize:{value:new N},reading:{value:new kt},held:{value:u.texture},blend:{value:1},source:{value:c.texture},rowScope:o,focal:{value:a},rise:{value:r},selection:{value:s},depthMap:{value:c.depthTexture},bloom:{value:h.texture},atmosphere:{value:f.texture},focus:{value:35},pixel:{value:new kt},clock:{value:0},sweep:{value:-60},inPass:{value:0},fillKV:{value:new N},addressing:{value:new N},projecting:{value:-1},addAt:{value:-100},plane:{value:0},eye:{value:e.matrixWorld},projectInv:{value:e.projectionMatrixInverse},still:{value:u.texture},resolution:{value:new kt}},x=new bi(2,2);function p(j){return new _e(x,new pe({uniforms:g,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 v;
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
   float foldMask=(1.-smoothstep(.31,.42,abs(p.x-center+2.63)))*smoothstep(-2.93,-2.61,y)*(1.-smoothstep(2.89,3.13,y))*(1.-smoothstep(1.88,2.01,abs(p.z-.816)));
   selected=max(selected,mix(maskPlate,foldMask,smoothstep(5.64,7.52,rise[i])));
   factor*=1.-activeHead*(1.-selected)*.94;
 }
if(focal.z==4.||focal.y==0.)return factor;
float radius=focal.z==7.?3.52:.34;
float depth=focal.z==7.?3.19:3.7;
float deck=focal.z==7.?p.y-${5.86}+2.99:focal.z==3.?p.y-${xo}+2.99:p.y;
float local=(1.-smoothstep(radius,radius+.31,abs(p.x-focal.x)))*smoothstep(2.84,3.1,deck)*(1.-smoothstep(depth,depth+.2,abs(p.z)));
if(focal.z==1.)local=smoothstep(.62,.83,p.y)*(1.-smoothstep(3.49,3.82,abs(p.z)))*(1.-smoothstep(1.85,2.12,abs(p.x-focal.x)));
if(focal.z==5.||focal.z==6.||focal.z>=9.)local=smoothstep(4.56,5.1,p.z)*(1.-smoothstep(4.8,5.3,abs(p.x-focal.x)))*smoothstep(-4.2,-3.85,p.y);
if(focal.z>=11.)local=smoothstep(7.69,7.97,p.y)*(1.-smoothstep(1.9,2.4,abs(p.x-focal.x)));
if(focal.z==14.)local=smoothstep(7.85,8.08,p.y)*(1.-smoothstep(.75,.93,abs(p.x-focal.x)));
if(focal.z==13.)local=smoothstep(5.17,5.53,p.y)*(1.-smoothstep(.36,.71,abs(p.x-focal.x)))*(1.-smoothstep(3.8,4.,abs(p.z)));
return factor*(1.-focal.y*(1.-local)*.95);}
 ${j}`}))}let _=p(l4),y=p(h4),v=p(u4);v.frustumCulled=!1;let b=` if(sweep>-40.){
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
 }`);S.frustumCulled=_.frustumCulled=y.frustumCulled=!1;let T=p(`
 uniform sampler2D held;
 uniform float blend;
 void main(){
 vec3 c=texture2D(still,v).rgb;
 if(blend<1.)c=mix(texture2D(held,v).rgb,c,blend);
 ${b}
 gl_FragColor=vec4(c,1.);
 }`);T.frustumCulled=!1;let E=new eo,{carry:M,pick:w}=d4(E,g),A=i3(E,g),R=new ve,C=new pe({uniforms:g,transparent:!0,depthWrite:!1,depthTest:!1,blending:ci,vertexShader:`${u3}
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
 }`}),P,I=o4(E,C),D=new vi(R,C);D.frustumCulled=!1,E.add(D);let O=matchMedia("(prefers-reduced-motion: reduce)"),k=!1,z=!0,H=!1,q=0,it=!1,ht=!1,$=1/0,ot=1,X=!0,G=0,tt=!1;n.domElement.addEventListener("wheel",()=>{tt=!0},{passive:!0});let gt=sg(),lt=new me,Dt=new me;function It(j,F){j.dispose();for(let[L,W,J]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])j.setAttribute(L,new ne(F.flatMap(st=>st.slice(J,J+W)),W))}let B;function Jt(j,F){if(B&&(E.remove(B),B.geometry.dispose(),B=null),!j?.length)return;let L=new ve;It(L,j),B=new vi(L,C),B.matrixAutoUpdate=!1,B.frustumCulled=!1,B.matrix=F.matrix,E.add(B)}function Ct(j,F,L,W,J){P=J,g.addressing.value.set(eu(W).pitch,F,Math.max(1,W.width/8)),m.reset(),g.twin.value=L?1:0,$=42e4-Math.max(0,F-8)*14500,It(R,j),z=!0}let Tt=new kt,Et=!0,ie=0,vt=0;function Vt(j,F,L){if(L){let W=g.sweep.value;g.sweep.value=-50,d.setSize(c.width,c.height),n.setRenderTarget(d),n.render(S,e),n.setRenderTarget(null),g.sweep.value=W,g.held.value=d.texture,ie=210,vt=j}ie>0&&(ie=F?0:Math.max(0,ie-Math.min(34,j-vt)),vt=j,g.blend.value=1-Se.smoothstep(ie,0,210),ie||(g.held.value=u.texture,d.setSize(1,1)))}function Re(j,F,L,W,J,st,Q,wt,ft,Pt){let Ht=A(wt),pt=a.z===14&&P?.score?.()?.preview!=null,_t=O.matches&&!Q&&!Ht&&F==null&&!pt;M(Ht??Q),g.inPass.value=Q?1:0,I(Q,P,a);let Zt=!Dt.equals(e.projectionMatrix);for(let ut=0;ut<16&&!Zt;ut++)Zt=Math.abs(lt.elements[ut]-e.matrixWorld.elements[ut])>1e-10;Zt&&(Dt.copy(e.projectionMatrix),lt.copy(e.matrixWorld));let Yt=Zt||Pt&&z&&!ft&&st&&X,At=!ft&&!H&&!document.hidden;X&&(ot=gt.observe(j-G,At&&it&&ht,st,At&&it&&j<q));let oe=tt&&!O.matches&&st&&X&&At&&it&&!Yt&&!z&&j>=q&&j-G>67&&j-q<440;if(tt=tt&&At&&(Yt||j<q),oe&&(q=j+34),ht=At&&Yt,G=j,H?(q=0,H=!1):Yt&&(q=j+160),_t&&!Zt&&!z&&!ft&&!it&&j>=q&&!ie&&k)return!1;k=_t;let bt=Et&&ft&&st&&j<q&&ot<.8&&!Q&&!wt;bt&&(q=0),n.getSize(Tt);let Rt=Tt.x*Tt.y*J*J,qt=ft&&X&&st?Math.max(ot,.58):ot,mt=X&&qt<.62?Math.min(qt,Math.max(.38,Math.sqrt($/Rt))):qt;for(let ut=bt?2:1;ut>0;ut--){let Gt=ut===2||j<q,te=Gt&&ot<.8,Ie=bt&&!Gt,ge=te&&X&&st&&(Rt>56e4||Rt>18e4&&!Q&&!wt);Vt(j,!Ie&&(Zt||z),Ie||it&&!Gt&&ot<.8&&!Zt&&!z);let Jn=ge?J*mt:J;n.getPixelRatio()!==Jn&&(n.setPixelRatio(Jn),z=!0);let en=n.getDrawingBufferSize(g.resolution.value),cs=F==null?-50:-14+F*28;if(g.sweep.value=cs,g.plane.value=L,Q&&g.fillKV.value.set(q0(Q,0),q0(Q,1),q0(Q,2)),g.projecting.value=Q?.step.section==="KV cache"?Q.step.layer:-1,g.addAt.value=Q&&!Q.step.source&&Q.step.section==="Residual"?Q.step.x:-100,Zt||z||Gt!==it||te&&F!=null){let Sn=Gt?ge?1:mt:Math.max(1,Math.min(1.55,Math.sqrt(26e5/(en.x*en.y)))),dn=Math.ceil(en.x*Sn),ki=Math.ceil(en.y*Sn);c.setSize(dn,ki),u.setSize(ge?1:Math.min(dn,en.x),ge?1:Math.min(ki,en.y)),h.setSize(Math.ceil(dn/6),Math.ceil(ki/6)),g.pixel.value.set(1/dn,1/ki),g.focus.value=e.position.distanceTo(i.target);let Ho=Math.max(a.y,Math.min(1,r.x+r.y+r.z),g.reading.value.y);m.render(n,e,W,dn,ki,1-Ho,te,st),W(ki,te),n.setRenderTarget(c),n.render(t,e),n.setRenderTarget(h),n.render(_,e),f.setSize(h.width,h.height),n.setRenderTarget(f),n.render(v,e),ge||(n.setRenderTarget(u),n.render(te?S:y,e)),n.setRenderTarget(null),z=!1,it=Gt}if(te&&!ge&&(g.sweep.value=-50),g.clock.value=_t?0:(Q?.elapsed??j)*.001,st&&!Gt&&cs<=-40&&g.blend.value===1&&u.width===en.x&&u.height===en.y){let Sn=n.getContext();n.clear(!0,!1,!1),n.setRenderTarget(u),Sn.bindFramebuffer(Sn.DRAW_FRAMEBUFFER,null),Sn.blitFramebuffer(0,0,en.x,en.y,0,0,en.x,en.y,Sn.COLOR_BUFFER_BIT,Sn.NEAREST),n.setRenderTarget(null)}else n.render(ge?S:T,e);g.sweep.value=cs,n.autoClear=!1,n.render(E,e),n.autoClear=!0,Ie&&(Vt(j,!0,!1),k=!1),te&&st&&Et&&(Et=!1,n.getContext().flush())}return!0}return{pick:w,load:Ct,packets:Jt,render:Re,release(){a4([t,E,_,v,y,S,T],[c,h,f,u,d,m.target])},restore(){Et=!0,m.reset(),g.held.value=u.texture,g.blend.value=1,ie=q=G=0,tt=it=ht=!1,z=!0,d.setSize(1,1)},refresh(j=!1){j&&(H=!0),z=!0},locate(j){j?(g.district.value.set(j.x,j.y,j.z),g.districtSize.value.set(...j.size)):g.districtSize.value.setScalar(0),z=!0},reading(j,F){g.reading.value.set(j,F)},quality(j,F=!0){X=F,ot=gt.reset(j),z=!0}}}var p4={type:"change"},kp={type:"start"},g4={type:"end"},Wu=new Bs,m4=new Hn,a9=Math.cos(70*Se.DEG2RAD),bn=new N,ni=2*Math.PI,Ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dp=1e-6,Xu=class extends S0{constructor(t,e=null){super(t,e),this.state=Ye.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xr.ROTATE,MIDDLE:xr.DOLLY,RIGHT:xr.PAN},this.touches={ONE:yr.ROTATE,TWO:yr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Dn,this._lastTargetPosition=new N,this._quat=new Dn().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gi,this._sphericalDelta=new Gi,this._scale=1,this._panOffset=new N,this._rotateStart=new kt,this._rotateEnd=new kt,this._rotateDelta=new kt,this._panStart=new kt,this._panEnd=new kt,this._panDelta=new kt,this._dollyStart=new kt,this._dollyEnd=new kt,this._dollyDelta=new kt,this._dollyDirection=new N,this._mouse=new kt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=l9.bind(this),this._onPointerDown=c9.bind(this),this._onPointerUp=h9.bind(this),this._onContextMenu=x9.bind(this),this._onMouseWheel=f9.bind(this),this._onKeyDown=p9.bind(this),this._onTouchStart=m9.bind(this),this._onTouchMove=g9.bind(this),this._onMouseDown=u9.bind(this),this._onMouseMove=d9.bind(this),this._interceptControlDown=y9.bind(this),this._interceptControlUp=v9.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(p4),this.update(),this.state=Ye.NONE}update(t=null){let e=this.object.position;bn.copy(e).sub(this.target),bn.applyQuaternion(this._quat),this._spherical.setFromVector3(bn),this.autoRotate&&this.state===Ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ni:i>Math.PI&&(i-=ni),s<-Math.PI?s+=ni:s>Math.PI&&(s-=ni),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(bn.setFromSpherical(this._spherical),bn.applyQuaternion(this._quatInverse),e.copy(this.target).add(bn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=bn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=bn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Wu.origin.copy(this.object.position),Wu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wu.direction))<a9?this.object.lookAt(this.target):(m4.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wu.intersectPlane(m4,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Dp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dp||this._lastTargetPosition.distanceToSquared(this.target)>Dp?(this.dispatchEvent(p4),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ni/60*this.autoRotateSpeed*t:ni/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){bn.setFromMatrixColumn(e,0),bn.multiplyScalar(-t),this._panOffset.add(bn)}_panUp(t,e){this.screenSpacePanning===!0?bn.setFromMatrixColumn(e,1):(bn.setFromMatrixColumn(e,0),bn.crossVectors(this.object.up,bn)),bn.multiplyScalar(t),this._panOffset.add(bn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;bn.copy(s).sub(this.target);let r=bn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ni*this._rotateDelta.x/e.clientHeight),this._rotateUp(ni*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ni*this._rotateDelta.x/e.clientHeight),this._rotateUp(ni*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new kt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function c9(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function l9(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function h9(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(g4),this.state=Ye.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function u9(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ye.DOLLY;break;case xr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ye.ROTATE}break;case xr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ye.PAN}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(kp)}function d9(n){switch(this.state){case Ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function f9(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ye.NONE||(n.preventDefault(),this.dispatchEvent(kp),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(g4))}function p9(n){this.enabled!==!1&&this._handleKeyDown(n)}function m9(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case yr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ye.TOUCH_ROTATE;break;case yr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ye.TOUCH_PAN;break;default:this.state=Ye.NONE}break;case 2:switch(this.touches.TWO){case yr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ye.TOUCH_DOLLY_PAN;break;case yr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ye.TOUCH_DOLLY_ROTATE;break;default:this.state=Ye.NONE}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(kp)}function g9(n){switch(this._trackPointer(n),this.state){case Ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ye.NONE}}function x9(n){this.enabled!==!1&&n.preventDefault()}function y9(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function v9(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ot=(...n)=>new N(...n),Pi=["#50f6e3","#66bcff","#c894ff","#ff84bd"],{sin:Fp,cos:JC,PI:_9}=Math;function x4(n){let t=new Dh({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"}),e=q3(t.getContext()),i=e!=="hardware",s=e==="software",r=Y3(),o=new me,a=0,l=new eo,c=new pn(42,1,.09,180);l.background=new rt("#040813"),l.fog=new c0("#061024",.013);let h=new Xu(c,n);h.enableDamping=!0,h.dampingFactor=.13,h.minDistance=.65,h.maxDistance=139,h.zoomToCursor=!0;let f=new fa(13036287,2.15);f.position.set(-6,14,5);let u=new fa(9796351,2.6);u.position.set(4,2,-7),l.add(f,u,new v0(10141695,4531830,1.65));let d=new ve,m=[];for(let ct=0;ct<5400;ct++)m.push(...Ot(Math.random()-.5,Math.random()-.5,Math.random()-.5).setLength(24+Math.random()*56).toArray());d.setAttribute("position",new ne(m,3)),l.add(new vi(d,lg()));let g=i?F3(d):null,x=hg(l),p,_=!1,y="Auto",v=0,b=0,S=0,T=0,E=0,M=!1,w,A=0,R=0,C;function P(){let ct=innerWidth,Qt=innerHeight;if(v===0&&b===0&&S===0){c.clearViewOffset();return}let ee=Pa(ct,Qt),xe=!ee&&ct<=760,Le=ct>=1210&&!ee?172:0,Ge=(ee||400)+ct*.02,Ae=ct-Ge-Le,ze=ee?Math.min(.87,(Ae-14)/Math.min(ct*.7,Qt*1.48)):xe?.82:Math.max(.4,Math.min(.92,Ae/(ct*.63))),Ne=Qt<=528&&ct>=450,un=Ne?Math.min(10,.02*Qt):Math.min(54,.075*Qt),ae=Ne?.044:Qt<760?.095:.071;S>0&&(w?.w!==ct||w.h!==Qt||w.dual!==M||w.tokens!==E)&&(w=_3(ct,Qt,M,E));let U=v-S,Z=1+U*(ze-1)+S*((w?.scale??1)-1)-ae*b,et=U*(xe?0:(Ge-Le)*.5)+S*(w?.dx??0),nt=U*(ee?-26:xe?.25*Qt:0)+S*(w?.dy??0)+un*b;c.setViewOffset(ct*Z,Qt*Z,(Z-1)*ct/2+et,(Z-1)*Qt/2+nt,ct,Qt)}function I(ct,Qt,ee=!1,xe=!1,Le=!1,Ge=0){let Ae=Number(xe&&!ct),ze=Ge&&!Le&&Pa(innerWidth,innerHeight)?Ge:0,Ne=ct&&E!==ze;Ne&&(E=ze);let un=Number(ct&&(Le||ze>0));if((Ne||+ct!==R||Ae!==A||T!==un)&&(T=un,R=+ct,A=Ae,C={from:v,play:b,side:S,start:Qt}),!C)return;let ae=ee||matchMedia("(prefers-reduced-motion: reduce)").matches,U=ae?1:Se.smoothstep(Qt-C.start,0,550);ae&&!_&&!Ae&&!C.play&&Tt.refresh(!0),v=Se.lerp(C.from,R,U),b=Se.lerp(C.play,A,U),S=Se.lerp(C.side,T,U),P(),U>=1&&(C=null)}function D(){return ig(innerWidth,innerHeight,devicePixelRatio,y,s,t.capabilities.maxTextureSize)}function O(){let ct=innerWidth,Qt=innerHeight;c.aspect=ct/Qt,P(),t.setPixelRatio(D()),t.setSize(ct,Qt,!1)}O();function k(ct=Ot(),Qt,ee=!1){Qt??=Ot(...So(innerWidth,innerHeight).offset);let xe=c.position.clone(),Le=h.target.clone();h.enableDamping=!1,h.update(),h.enableDamping=!0,c.position.copy(xe),h.target.copy(Le),c.lookAt(Le),p={start:performance.now(),sample:I3(xe,Le,ct,Qt,h.maxDistance)},(ee||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(c.position.copy(ct).add(Qt),h.target.copy(ct),_=!0,p=null,h.update())}h.addEventListener("start",()=>p=null),k(Ot(...So(innerWidth,innerHeight).target),null,!0);let z=new Cn,H=new bi(2,2),q=new Vs(new Float32Array(4*348),4).setUsage(Xn);H.setAttribute("rings",q);let it=mu(),ht=ng(),$=og(),ot=$3(),X=cg(),G=new us,tt=new pe({uniforms:{haze:{value:l.fog.color},density:{value:l.fog.density}},vertexColors:!0,vertexShader:`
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
     void main(){gl_FragColor=vec4(mix(haze,radiance,exp(-distanceFog*distanceFog)),1.);}`}),gt=B3(l.fog),lt=new bi,Dt=new pe({transparent:!0,depthWrite:!1,blending:ci,vertexShader:`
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
    `,fragmentShader:"varying vec2 v;varying vec3 tint;void main(){float a=max(0.,1.-2.*length(v));gl_FragColor=vec4(tint,a*a*a*.36);}"}),It=new N,B=new N(0,-1,-1),Jt={value:-1},Ct=new N,Tt=f4(t,l,c,h,B,It,Jt,Ct,x),Et=Yg(B),ie=Hg(l,Tt,Ct,B,It,ot,Et);Tt.quality(s?.58:1);let vt,Vt=Zg(B,It,Jt,i),{path:Re,line:j}=Vt,F=Fu(),L=F.plaque,W=[],J=[],st,Q=-1,wt=new fr,ft=new me,Pt=[];function Ht(ct,Qt,ee=c){if(Pt.length){wt.setFromProjectionMatrix(ft.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse)),g&&g(wt,8/(ct*Math.abs(ee.projectionMatrix.elements[5])));for(let xe of Pt)xe(wt,ee.position,Qt?.32*2/(ct*ee.projectionMatrix.elements[5]):0)}}let pt=new no(new f0(new Cn(1,1,1)),new Hs({color:"#fffdee"}));pt.visible=!1;let _t=new ua(new ve().setAttribute("position",new An(new Float32Array(102),3)),new Hs({color:"#fff1ae"}));_t.frustumCulled=!1,_t.visible=!1;let Zt=new no(pt.geometry,new Hs({color:"#6dffe0"}));Zt.visible=!1,Zt.scale.set(.086,.245,.268);let Yt=-1;l.add(pt,_t,Zt);function At(ct=-1,Qt=-1){let ee=!!J[ct];if(ct=ee?ct:-1,ee||(Qt=-1),!(ct===Q&&Yt===Qt)){if(Yt=Qt,Et.mark(ct,Qt),Zt.visible=Qt>=0,Q=ct,ee){let{x:xe,z:Le,height:Ge}=bs(ct,J,st),Ae=ji(ct,J.length);Zt.visible&&Zt.position.set(ui,vs(Qt),Ae);let ze=_t.geometry.getAttribute("position"),Ne=12.057;ze.setXYZ(0,Ne,2.35,Ae),ze.setXYZ(1,Ne,2.35,Ae-.145),ze.setXYZ(2,Ne,-2.35,Ae-.145),ze.setXYZ(3,Ne,-2.35,Ae+.145),ze.setXYZ(4,Ne,2.35,Ae+.145);let un=Ot(Ne,2.35,Ae),ae=Ot(xe,Ge-2.37+.45,Le),U=Math.max(un.y,ae.y)+1,Z=new Gs(un,Ot(Ne+.2,U,Ae),Ot(xe,U,Le),ae);for(let et=0;et<=28;et++){let nt=Z.getPoint(et/28);ze.setXYZ(et+5,nt.x,nt.y,nt.z)}ze.needsUpdate=!0,pt.position.set(xe,-2.16+Ge*.5,Le),pt.scale.set(.93,Ge+.6,1.13)}(ee||pt.visible)&&Tt.refresh(),pt.visible=_t.visible=ee}}let oe=new no(pt.geometry,new Hs({color:"#fff5aa"}));oe.visible=!1,l.add(oe);let K=[],bt={t:-1,d:-1};function Rt(ct=-1,Qt=-1){let ee=K[ct],xe=ee?.cells[Qt];!xe&&!oe.visible||(oe.visible=!!xe,xe&&(oe.position.copy(xe.p),oe.scale.set(.009,.132,ee.pitch)),Tt.refresh())}function qt(ct){M=!!ct.encoder,x(ct),W=[],Pt=[],J=ct.ranking,st=ct.heightScale,At(),F.begin(),$.begin(),Vt.begin();let Qt=[],ee=a2(Vt.visible,B,It);ee.gauges=[],ee.raisedGate=ie.raisedGate;let xe=3299394;function Le(){return xe=Math.imul(xe,1664525)+1013904223>>>0,xe/4294967296}function Ge(Mt,dt,ce,Lt,Kt,Pe,le,Ue=0,Nt=-1,Xt=-1){Qt.push([Mt,dt,ce,Lt,Kt,Pe,Le(),...new rt(le).toArray(),Ue,Nt,Xt])}for(let Mt=0;Mt<580;Mt++)Ge(Le()*38-19,Le()*10-5,Le()*12-6,3,0,.08,Pi[Mt%4]);let Ae=(Mt,dt,ce,Lt,Kt,Pe,le,Ue,Nt=0,Xt=ct.tokens.length-1,fe="",re=-1,Ce=-1,an=null)=>{W.push({contact:an,box:new ue().setFromCenterAndSize(Ot(ce,Lt,Kt),Ot(Pe,le,Ue)),section:Mt,l:dt,head:Nt,token:Xt,caption:fe,rank:re,key:Ce})};vt&&(l.remove(vt),vt.traverse(Mt=>{Mt.isInstancedMesh?Mt.dispose():Mt.isMesh&&Mt.geometry.dispose()})),vt=new Vi,l.add(vt);let ze=new Map,Ne=new mn;function un(Mt,dt,ce,Lt,Kt,Pe,le,Ue,Nt,Xt){Ne.position.set(ce,Lt,Kt),Ne.scale.set(Pe,le,Ue),Ne.rotation.set(0,0,0),Xt&&Ne.quaternion.copy(Xt),Ne.updateMatrix();let fe=Mt.uuid+dt.uuid;ze.has(fe)||ze.set(fe,{geo:Mt,mat:dt,items:[]}),ze.get(fe).items.push([Ne.matrix.clone(),new rt(Nt)])}let ae=(Mt,dt,ce,Lt,Kt,Pe,le,Ue=it)=>un(z,Ue,Mt,dt,ce,Lt,Kt,Pe,le),U=(...Mt)=>ae(...Mt,G),Z=(Mt,dt,ce,Lt,Kt,Pe=Lt,le=1)=>un(lt,Dt,Mt,dt,ce,Lt,Pe,1/le,Kt),et=0,nt=(Mt,dt,ce,Lt,Kt,Pe)=>{un(H,X,Mt,dt,ce,Lt,Lt,Lt,Kt),Pe?q.setXYZW(et,...Pe.map(L3)):q.setXYZW(et,0,0,0,0),et++},Y="#233653",xt="#0d192f",St=Pi[0],Ft=Pi[1],Wt=Pi[2],se="#ffbd62",$t=ct.tokens.length,Ut=Mt=>wa(Mt,$t);for(let Mt=0;Mt<200;Mt++)Ge(0,.29*Fp(Mt),Ut(Mt%$t),0,0,.11+.006*(Mt%9),Mt%3?St:"#ffffff");ag(ge,ae,U);function ye(Mt,dt){$.add(Mt,dt);for(let ce of[-1,1])Z(Mt,2.51,ce*3.26,1.94,dt);ae(Mt,0,0,.03,5.6,6.8,dt,gt)}function Fe(Mt,dt,ce){ae(Mt,-3.12,0,dt,.42,7.65,xt),ae(Mt,-3.39,0,dt*.93,.19,7.35,Y);for(let Kt of[-1,1])U(Mt,-3.09,3.84*Kt,dt,.042,.04,ce),U(Mt+Kt*dt/2,-3.1,0,.046,.056,7.6,ce);let Lt=new rt(ce).multiplyScalar(.47);for(let Kt=0;Kt<7;Kt++){let Pe=(Kt-3)*1.035;ae(Mt,-2.89,Pe,dt*.95,.072,.997,Y);for(let le of[-1,1])ae(Mt+dt*.435*le,-2.851,Pe,.065,.026,.794,xt),U(Mt+dt*.435*le,-2.832,Pe,.034,.013,.44,Lt)}for(let Kt of[-1,1]){ae(Mt+dt*.5*Kt,-3.11,0,.11,.34,7.3,Y),U(Mt+dt*.5*Kt+.061*Kt,-3.12,0,.014,.04,7.24,ce);for(let Pe of[-1,1]){let le=Mt+Kt*dt*.343,Ue=Pe*2.92;ae(le,-3.88,Ue,dt*.22,1,1.1,xt),ae(le,-4.28,Ue,dt*.26,.29,1.41,Y),ae(le,-3.72,Ue,dt*.247,.145,1.26,Y),U(le,-4.12,Ue,dt*.249,.05,1.33,Lt);for(let Nt=0;Nt<4;Nt++)U(le+(Nt-1.5)*dt*.034,-3.949,Ue+Pe*.56,.064,.179,.021,Lt)}}}eg(ct,{box:ae,led:U,path:Re,seed:Ge,zone:Ae}),Fe(-12.6,4.4,St),ye(-10.75,St),ae(-12.99,-2.62,0,3.08,.43,6.65,xt),ae(-12.99,-2.41,0,2.96,.16,6.4,Y),ae(-12.99,-.934,0,2.93,.16,6.48,Y),U(-12.99,-1.03,0,2.92,.037,6.44,St);for(let Mt of[-1,1]){ae(-12.99,-1.68,Mt*3.04,2.8,1.46,.31,xt);for(let dt=0;dt<7;dt++)U(-14.4,-2.11+dt*.132,Mt*3.04,.02,.046,.265,St)}K=jh(ct,Ut),ee.entry={slots:K,selection:bt,position:ct.cfg.position,offsets:ct.offsets},K.forEach((Mt,dt)=>{ae(-12.98,-1.72,Ut(dt),2.57,1.17,Math.min(.68,4.81/$t),xt),U(-14.28,-1.72,Ut(dt),.05,.89,Math.min(.072,1/$t),St),U(-12.99,-.77,Ut(dt),2.54,.08,Math.min(.49,4.21/$t),St);let ce=Mt.span;Jh(Mt,$.facet),W.push(Mt),Ae("Input",0,-13,0,Ut(dt),2.738,1.526,ce,0,dt,ct.tokens[dt]),L(Array.from(ct.tokens[dt]).slice(0,14).join(""),St,-13,.726,Ut(dt),2.174,ce-.134,"up"),Z(-13,.85,Ut(dt),1.85,St,Ut(1)-Ut(0),$t);for(let Lt=0;Lt<5;Lt++){let Kt=(Lt-2)*.12;U(-.7,Kt,Ut(dt)+.06*Fp(Lt),25,.018,.018,[St,Ft,"#ffffff",Wt,Ft][Lt])}}),P2(ct,{path:Re,box:ae,led:U,orb:nt,zone:Ae,glow:Z}),ct.layers.forEach(({rows:Mt,cache:dt,store:ce},Lt)=>{let Kt=-9.6+Lt*7;if(Fe(Kt+2.9,6.62,Ft),L("0"+(Lt+1)+" / "+ct.cfg.attention,Ft,Kt+1.4,-3.11,3.88,2.43,.34),L(ct.cfg.norm,St,Kt-.24,2.92,0,2.2,.24,"left"),L("KV \xB7 "+ct.cfg.precision,Ft,Kt+1.74,-1.685,4.49,1.92,.25),L("MASK",St,Kt+1.84,2.99,3.57,1.5,.3),L(ct.cfg.mlp,Wt,Kt+4.88,-3.11,3.88,2.4,.34),ye(Kt,ct.cfg.norm==="RMSNorm"?Ft:St),ee.gauges[Lt]=uu(ct,Lt,$.facet,W),ct.encoder){let{x:Nt,y:Xt,z:fe,scale:re}=cp(Lt),Ce=$.add(Nt,se,Xt,fe,re,!0);ae(Nt,Xt,fe,6.8*re,5.6*re,.03,se,gt),L("PRE \xB7 CROSS",se,Nt,Xt+2.92*re,fe+.227*re,2.14*re,.25*re);for(let an of[-1,1]){let sn=Nt+an*2.07*re,Xe=Xt-3.025*re,qe=-3.11;ae(sn,Xe,-4.715,.231,.195,1.922,Y),ae(sn,(Xe+qe)/2,-3.744,.235,Xe-qe+.16,.216,Y),ae(sn,qe,-3.772,.315,.284,.321,xt),U(sn,qe,-3.943,.193,.085,.026,se),U(sn,Xt-2.923*re,-4.685,.112,.063,1.408,se)}Ae("Normalization",Lt,Nt,Xt,fe,7.3*re,6.24*re,.39*re,0,$t-1,ct.cfg.norm+" \xB7 "+gs[2],-1,{site:2,channel:0},Ce)}for(let Nt of[0,1])Ae("Normalization",Lt,xs(Lt,Nt),0,0,.382,6.2,7.1,0,$t-1,ct.cfg.norm+" \xB7 "+gs[Nt],-1,{site:Nt,channel:0});Ae("Residual",Lt,Kt+1.7,0,0,2.94,.82,6.3),Ae("Attention",Lt,Kt+1.7,-2.38,0,2.94,.88,6.3,0,$t-1,"KV cache"),Ae("Attention",Lt,Kt+1.87,1.98,3.55,1.55,1.55,.14,0,$t-1,"Mask");for(let Nt=0;Nt<4;Nt++){let Xt=Kt+.55+Nt*.72;Ae("Attention",Lt,Xt,3.43,0,.7,5.92,6.3,Nt,$t-1,"Head "+(Nt+1))}ye(Kt+3.42,Wt);for(let Nt=0;Nt<3;Nt++){let Xt=[dt.at(-1).Q,dt.at(-1).K,dt.at(-1).V][Nt],fe=-.57-Nt*.36;Xt.forEach((re,Ce)=>{let an=Kt+.8+Ce*.64;ae(an,fe,0,.55,.28,6.4,Y),re.forEach((sn,Xe)=>U(an-.18+Xe*.12,fe,3.22,.095,.2,.04,new rt(Pi[Ce]).multiplyScalar(.5+.4*Math.tanh(sn))))})}let Pe=dt[0].latent?1:ct.groups,{depth:le,pitch:Ue}=eu(ce);for(let Nt=0;Nt<Pe;Nt++){let Xt=Kt+1.7+.64*(Nt-(Pe-1)/2),fe=3.67+le+(ce.pages.length>1?.15:0);for(let re of[-1,1])ae(Xt+re*.283,-2.47,3.67+le*.5,.038,1.31,le+.06,Y),Ge(Xt+re*.237,-2.97,fe+.062,-7,Ue,Lt,St)}ae(Kt+1.7,-2.3,3.57,2.88,1.58,.11,xt);for(let Nt of[-1,1])U(Kt+1.7+Nt*1.42,-2.32,4.12,.04,1.6,.05,Ft);for(let Nt=0;Nt<3;Nt++)L(["Q","K","V"][Nt],Pi[Nt],Kt+.29,-.57-Nt*.36,3.36,.32,.28);Mt.forEach((Nt,Xt)=>{Nt.heads.forEach(({weights:fe},re)=>{let Ce=Kt+.55+re*.72,an=Pi[re],sn=dt[Xt].Q[re];nt(Ce,.62,Ut(Xt),ap,an,sn),W.push(D3(Ce,Ut(Xt),Lt,re,Xt,sn)),Re(Xe=>Ot(Ce,.62+.005*Xe,Ut(Xt)),1,.032,new rt(an).multiplyScalar(.43),{l:Lt,head:re,stem:!0}),Ge(Ce,.62,Ut(Xt),6,0,.33,an,1+Lt*4+re,Xt),fe.forEach((Xe,qe)=>{if(!Xe)return;let xi=i2(Ce,Ut(qe),Ut(Xt));ee.register("self",Lt,re,Xt,qe,Xe,an,xi);let tn=new rt(an).multiplyScalar(.13+1.37*Xe);Xt!==qe&&Ge(Ce,.62,Ut(qe),1,Ut(Xt),.4+Xe*.52,an,1+Lt*4+re,Xt,qe);let Fi=Xt===qe?n2:$t>9?14:28;Re(Xt===qe?xi:Pc=>xi(Pc+.075*Fp(2*_9*Pc)),Fi,.019+.074*Xe,tn,{section:"Attention",l:Lt,head:re,token:Xt,key:qe,caption:"Head "+(re+1)+" \xB7 "+ct.tokens[Xt]+" \u2192 "+ct.tokens[qe]+" \xB7 "+(Xe*100).toFixed(2)+"%"})})});for(let fe=0;fe<(ct.cfg.attention==="MLA"?1:ct.groups);fe++){let re=dt[Xt].latent||dt[Xt].K[fe],Ce=Kt+1.7+.64*(fe-(Pe-1)/2),an=Math.floor(Xt/ce.pageSize),sn=3.67+le/2+an%2*.15,Xe=-2.97+Xt*Ue,qe=sn+le/2+.012;ae(Ce,Xe,sn,.51,Ue*.82,le,Y);let xi=(tn,Fi,t1,Pc)=>U(Ce+tn,Xe,qe,Fi,Ue*.593,.023,new rt(Pc).multiplyScalar(.178+.87*Math.tanh(Math.hypot(...t1)/2)));dt[Xt].latent?xi(0,.411,re,se):(xi(-.109,.19,re,"#50d3ff"),xi(.109,.19,dt[Xt].V[fe],"#c787ff")),Xt<ct.reuse&&U(Ce,Xe,qe+.017,.023,Ue*.706,.018,St),Ae("KV cache",Lt,Ce,Xe,qe,.507,Ue*.994,.053,dt[Xt].latent?0:fe*4/ct.groups,Xt,(dt[Xt].latent?"Latent":"KV "+(fe+1))+" \xB7 T"+(Xt+1)+" \xB7 P"+(an+1)+(Xt<ct.reuse?" \xB7 Reused":"")),ct.cfg.layout==="Paged"&&Xt%4===0&&U(Ce,Xe-Ue*.51,sn,.56,.028,le+.04,Pi[an]),ae(Ce,-2.38,Ut(Xt),.53,le,Math.min(.78,4.9/$t),xt),re.forEach((tn,Fi)=>U(Ce-.27,-2.38+(Fi-1.5)*le*.22,Ut(Xt),.03,.055,Math.min(.65,4.2/$t),new rt(Ft).multiplyScalar(.6+.35*Math.tanh(tn))))}});for(let Nt=0;Nt<4;Nt++)Z(Kt+.55+Nt*.72,1,0,5,Pi[Nt])});let nn=[];ct.encoder&&(ee.source=i4(ct,{register:ee.register,sourcePipes:ee.sourcePipes=[],boxes:W,chambers:nn,V:Ot,frames:$,orb:nt,glass:gt,box:ae,led:U,glow:Z,line:j,path:Re,plaque:L,zone:Ae,seed:Ge,colors:Pi})),vt.add(Q3(ct,ot,i?Pt:null,{pipes:ee.pipes,all:nn,V:Ot,box:ae,led:U,plaque:L,zone:Ae,glow:Z,path:Re,seed:Ge})),ee.score=ie.score,ee.readout=G3(ct),W.push(k2(ct)),qg(ct,{V:Ot,box:ae,led:U,base:Fe,arch:ye,glow:Z,path:Re,plaque:L,seed:Ge,zone:Ae,facadeGlass:ht}),V3(ae,gt),q.clearUpdateRanges(),q.addUpdateRange(0,4*et),q.needsUpdate=!0;for(let{geo:Mt,mat:dt,items:ce}of ze.values()){if(i&&(dt===it||dt===G)){let Kt=new ve,Pe=[],le=[],Ue=[],Nt=[],Xt=[],fe=[],re=Ot(),Ce=Ot(),an=new de;for(let[Xe,qe]of ce){let xi=le.length/3;if(an.getNormalMatrix(Xe),Mt===z){let tn=Xe.elements,Fi=new ue().setFromCenterAndSize(Ot(tn[12],tn[13],tn[14]),Ot(tn[0],tn[5],tn[10]));Pe.push({bounds:Fi,offset:fe.length})}if(dt===G&&Mt===z){for(let tn=0;tn<8;tn++)le.push(...re.fromBufferAttribute(Mt.attributes.position,tn).applyMatrix4(Xe).toArray()),Xt.push(qe.r,qe.g,qe.b);for(let tn of Gg)fe.push(xi+tn);continue}for(let tn=0;tn<Mt.attributes.position.count;tn++){if(re.fromBufferAttribute(Mt.attributes.position,tn),dt===it){let Fi=Xe.elements;pu(Nt,re,tn,Fi[0],Fi[5],Fi[10])}le.push(...re.applyMatrix4(Xe).toArray()),Xt.push(qe.r,qe.g,qe.b),dt===it&&Ue.push(...Ce.fromBufferAttribute(Mt.attributes.normal,tn).applyNormalMatrix(an).toArray())}if(Mt.index)for(let tn of Mt.index.array)fe.push(tn+xi)}let sn=dt===G?Ie.append(le,Xt,fe):null;fe.length&&Kt.setIndex(fe);for(let[Xe,qe,xi]of[["position",le,3],["normal",sn?.normalData??Ue,3],["section",Nt,4],["color",Xt,3]])qe.length&&Kt.setAttribute(Xe,new ne(qe,xi));Pe.length&&Pt.push(Wg(Kt,Pe,sn?.clip)),vt.add(new _e(Kt,dt===G?tt:it));continue}let Lt=new dr(Mt,dt,ce.length);ce.forEach(([Kt,Pe],le)=>{Lt.setMatrixAt(le,Kt),Lt.setColorAt(le,Pe)}),dt===gt&&(Lt.renderOrder=3),vt.add(Lt)}let We=Et.build(ct);i&&Pt.push(N3(We.geometry,ct.tokens.length,ct.ranking.length,ct.final.output.length)),vt.add(F.finish(),$.finish(i?Pt:null),Vt.finish(i?Pt:null),We),Tt.load(Qt,ct.tokens.length,ct.encoder,ct.layers[0].store,ee),ie.load(ct)}let mt=new M0,ut=new dr(new da(.122),new oo({emissive:528937,shininess:16,specular:1316642}),256),Gt=new _e(new da(.235),new us({color:16777215,wireframe:!0}));Gt.visible=!1;let te,Ie,ge=[];function Jn(ct,Qt){te=pg(ct,Qt,l,Tt);let ee=new Set;ct.forEach(({point:xe,stage:Le,bank:Ge,rack:Ae},ze)=>{let[Ne,un,ae]=xe,U=Qt[Le][2];ut.setMatrixAt(ze,new me().makeTranslation(Ne,un,ae)),ut.setColorAt(ze,new rt(U).multiplyScalar(.58));let Z=Le+"/"+Ge;ee.has(Z)||(ge.push({rack:Ae,stage:Le,color:U}),ee.add(Z))}),i?Ie=tg(ut,ct.length):l.add(ut),l.add(Gt)}function en(ct,Qt){c.updateMatrixWorld(),mt.setFromCamera({x:ct/innerWidth*2-1,y:1-Qt/innerHeight*2},c);let ee=Tt.pick(mt.ray);if(ee)return ee;let xe=ie.pick(mt.ray);if(xe)return xe;let Le=te.pick(mt.ray);if(Le)return Le;let Ge=mt.ray.direction.dot(c.getWorldDirection(Ot()));mt.near=c.near/Ge,mt.far=c.far/Ge;let Ae=mt.intersectObject(ut,!1)[0];if(Ae)return{entry:Ae.instanceId};let ze=1/0,Ne=null,un=Ot(),ae=[0,1,2].map(Y=>{let xt=mt.ray.clone();return xt.origin.y-=It.getComponent(Y),xt}),U=new Set,Z,et=1/0;for(let Y of W){let xt=Y.caption.startsWith("Head "),St=xt?ae[Y.l]:mt.ray;if(!St.intersectBox(Y.box,un))continue;let Ft=Y.contact?Y.contact(St):un.distanceTo(St.origin);if(!(Ft<mt.near||Ft>mt.far)){if(xt){if(Math.floor((B.x-1)/4)===Y.l&&B.x!==Y.l*4+Y.head+1)continue;U.add(Y.l),Ft<et&&!Y.box.containsPoint(St.origin)&&(et=Ft,Z=Y);continue}if(Ft<ze){let Wt=Y.resolve?Y.resolve(un):Y.caption==="Mask"?Et.cellAt(Y.l,un):Y;if(!Wt)continue;ze=Ft,Ne=Wt}}}let nt=ze;for(let Y of U){let xt=Vt.intersect(ae[Y],mt.near,mt.far,nt,Y);xt&&(Ne=xt,nt=xt.d)}return Vt.crossHit(mt.ray,mt.near,mt.far,nt)??Ne??Z}let cs;function Sn(ct){ct!==cs&&Tt.refresh(),cs=ct,te.mark(ct),ct&&Gt.position.set(...ct.point)}let dn;function ki(ct=-1,Qt=!1,ee=!1){let xe=Ot();ct>=0&&xe.setComponent(ct,go(innerWidth/innerHeight<.76,ee)),Qt||matchMedia("(prefers-reduced-motion: reduce)").matches?(dn=null,It.copy(xe),Tt.refresh()):xe.equals(dn?.destination||It)||(dn={start:performance.now(),from:It.clone(),destination:xe})}function Ho(ct,Qt,ee,xe,Le){if(dn){let ae=Se.smoothstep(ct-dn.start,0,1100);It.lerpVectors(dn.from,dn.destination,ae),Tt.refresh(),ae>=1&&(dn=null)}if(p){let ae=(ct-p.start)/1200;p.sample(ae,c.position,h.target),ae>=1&&(p=null)}if(h.update(),c.updateMatrixWorld(),i&&!s){o.equals(c.matrixWorld)||(a=ct+160);let ae=ct<a&&y==="Auto"&&!document.hidden;o.copy(c.matrixWorld),r(ct,ae&&!_)&&(s=!0,Tt.quality(.58))}let Ge=Math.hypot(c.position.y,c.position.z);gt.uniforms.brightness.value=.019+.054*Se.smoothstep(Ge,1,9);let Ae=ie.animate(ct),ze=!!(p||dn||C||Ae),Ne=te.tick(c,ct);Gt.visible=!!cs&&!Ne;let un=Tt.render(ct,Qt,ee,Ht,D(),s,xe,Le,_,ze);return _=!1,un}return{interrupt(){p=null},scope(ct){Jt.value!==ct&&(Jt.value=ct,Tt.refresh())},locate:a3(l,Tt),gates:ie.set,subject:ie.subject,selectSource:ie.source,previewScore:ie.previewScore,selectChannel(ct=-1,Qt=-1,ee=-1){bt.t=ct,bt.d=Qt,ie.channel(ct,Qt,ee)},cell:Rt,expand:ki,selectEdge(ct=-1,Qt=-1,ee=-1,xe=-1){let Le=ct<0||Qt<0?0:ct*4+Qt+1;B.x===Le&&B.y===ee&&B.z===xe||(B.set(Le,ee,xe),ie.edge(),Tt.refresh())},compose:I,outline:At,install:Jn,dock(ct,Qt){te.show(ct,Qt)},pick:en,highlight:Sn,frame:Ho,build:qt,fly:k,resize(){O(),Tt.refresh(matchMedia("(prefers-reduced-motion: reduce)").matches)},camera:c,controls:h,renderer:t,release:Tt.release,delayView(ct){for(let Qt of[p,dn,C])Qt&&(Qt.start+=ct);ie.delay(ct),te.delay(ct)},recover(){Tt.restore(),O()},quality(ct){y=ct,Tt.quality(ct==="Cinematic"?1:ct==="Performance"?.54:s?.58:1,ct==="Auto"),O()}}}function y4(n,t){let e=new Set,i=0,s=[],r=0,o=(p,_,y)=>Math.min(y,Math.max(_,p)),a=p=>p.target.matches("input,select,textarea");function l(p,_){let y=h.querySelector("#packetLane");if(!y||h.hidden)return!1;_&&y.options.length>1&&(y.selectedIndex=o(y.selectedIndex+_,0,y.options.length-1),y.dispatchEvent(new Event("change")));let v=[...h.querySelectorAll("#flowCells button")],b=v.findIndex(T=>T.getAttribute("aria-pressed")==="true"),S=v[o(b+p,0,v.length-1)];if(S){p&&S.click(),S.focus({preventScroll:!0});let T=S.getBoundingClientRect();(T.top<h.querySelector(".row").getBoundingClientRect().bottom||T.bottom>h.getBoundingClientRect().bottom)&&S.scrollIntoView({block:"center",behavior:"instant"})}return!0}addEventListener("keydown",p=>{if(p.target.closest("dialog")||a(p)||p.metaKey||p.altKey||p.ctrlKey||p.defaultPrevented)return;let _=p.key.toLowerCase();if(_==="m"&&!p.repeat){p.preventDefault(),t.map();return}if(t.board()?.key(p.key)){p.preventDefault();return}if(_.startsWith("arrow")&&p.target.closest("#signal")&&l(+(_==="arrowright")-+(_==="arrowleft"),+(_==="arrowdown")-+(_==="arrowup"))){p.preventDefault();return}(_.startsWith("arrow")||"wasdqe".split("").includes(_))&&(p.preventDefault(),e.add(_)),!p.repeat&&(_==="home"&&t.home(),_==="i"&&t.inspect(),_==="t"&&t.tour(),(_==="["||_==="]")&&t.step(_==="["?-1:1))}),addEventListener("keyup",p=>e.delete(p.key.toLowerCase())),addEventListener("blur",()=>e.clear());let c=document.querySelector("#mini"),h=document.querySelector("aside"),f=document.querySelector("#cursor");c.onclick=p=>{if(!p.detail)return t.map();let _=c.querySelector("svg").getBoundingClientRect(),y=o((p.clientX-_.left)/_.width,0,1),v=o((p.clientY-_.top)/_.height,0,1),b=c.classList.contains("pair"),S=b?v<.37?"encoder":v<.6?"cross":null:null;t.jump(y*32-16,(b?v*2-1:v)*10-5,S)};let{camera:u,controls:d}=n,m=new Gi,g=document.getElementById("snapshot");function x(p){if(g.open){e.clear();let P=navigator.getGamepads?.()?.find(Boolean)?.buttons.map(D=>D.pressed)??[];P[1]&&!s[1]&&g.close(),P[0]&&!s[0]&&document.activeElement?.click();let I=Number(P[13]&&!s[13])-Number(P[12]&&!s[12]);if(I){let D=[...g.querySelectorAll("button,input:not(:disabled)")];D[(D.indexOf(document.activeElement)+D.length+I)%D.length]?.focus()}s=P,i=p;return}let _=Math.min(.05,(p-i)/1e3);i=p;let y=navigator.getGamepads?.()?.find(Boolean),v=P=>Math.abs(y?.axes[P])>.18?y.axes[P]:0,b=P=>Number(e.has(P)),S=b("d")-b("a")+v(0),T=b("w")-b("s")-v(1),E=b("e")-b("q")+(y?.buttons[7]?.value||0)-(y?.buttons[6]?.value||0),M=b("arrowright")-b("arrowleft")+v(2),w=b("arrowdown")-b("arrowup")+v(3);if(y){let P=y.buttons.map(D=>D.pressed),I=D=>P[D]&&!s[D];if(I(8))t.focus();else if(I(2))t.map();else if(I(9))t.home();else if(t.board())t.board().pad(I);else if(!h.hidden&&h.querySelector("#matches")){if(I(1)&&t.close(),I(12)||I(13)||I(0)){let D=Array.from(h.querySelectorAll(".result")),O=D.indexOf(document.activeElement),k=I(0)?Math.max(O,0):O<0?0:o(O+(I(12)?-1:1),0,D.length-1);I(0)?D[k]?.click():D[k]?.focus()}}else{if(h.hidden){let D=Number(I(15))-Number(I(14)),O=Number(I(12))-Number(I(13));(D||O||I(11))&&t.tile(D,O,I(11))}if(!h.hidden){if(h.querySelector("#packetLane")){let D=Number(I(15))-Number(I(14)),O=Number(I(13))-Number(I(12));(D||O)&&l(D,O)}else h.scrollTop+=((P[13]?1:0)-(P[12]?1:0))*_*415;h.querySelector(".neighbors")&&(I(14)||I(15))&&t.step(I(14)?-1:1)}if(I(0)){let D=h.hidden?null:h.querySelector("#source-record");D?(D.open=!D.open,D.open&&D.scrollIntoView({block:"center"})):!h.hidden&&h.querySelector("#resumeSignal")?h.querySelector("#resumeSignal").click():t.inspect()}I(1)&&t.close(),I(3)&&t.tour(),(I(4)||I(5))&&t.step(I(4)?-1:1)}s=P}else s=[];if(S||T||E||M||w){n.interrupt();let P=Ot(S,E,-T).applyQuaternion(u.quaternion).multiplyScalar(_*7);d.target.add(P),u.position.add(P),(M||w)&&(m.setFromVector3(u.position.clone().sub(d.target)),m.theta-=M*_*1.55,m.phi=o(m.phi+w*_*1.55,.025,Math.PI-.025),u.position.setFromSpherical(m).add(d.target)),d.update()}let A=!!(S||T||E||M||w);if(document.body.classList.contains("riding")||!h.hidden)return A;let R=d.target;r=Math.atan2(u.position.x-R.x,u.position.z-R.z)*180/Math.PI;let C="translate("+o(80+R.x*5,3,157)+" "+o(c.classList.contains("pair")?37.5+R.z*(25/11):25+R.z*5,3,47)+") rotate("+-r+")";return f.getAttribute("transform")!==C&&f.setAttribute("transform",C),A}return x}function v4(n,t="Forward pass"){let{cfg:e,tokens:i,ranking:s,layers:r,encoder:o}=n,a=o?Z0(n,!0):[],l=Z0(n),c=[...a,...l],h=[],f=0;function u(m,g,x,p,_,y,v){let b=c.slice(f,f+p);f+=p;let S=c[f];h.push({stage:m,title:g,caption:x,block:_,view:y,key:v,operations:b,next:S?.source===b.at(-1).source?S:null})}let d=m=>(100*m).toFixed(2)+"%";if(o){u(0,"Encode the source",o.tokens.length+" source tokens enter a bidirectional stack. Each token gets a 16-channel embedding. The decoder will read the encoded sequence after its own self-attention.",2,void 0,"source");for(let m=0;m<3;m++){let g=o.tokens.length-1,x=ts(n,!1,m,0,0,g),p=g===0?"There is only one source token, so it gets all the weight.":"The first query can read later tokens. In H1, source key "+(g+1)+" receives "+d(x.weights[g])+" of its attention.";u(0,"Encoder block "+(m+1),p+(m===2?" The final norm prepares the source memory.":" The weighted values feed the residual path and the gated MLP."),m===2?9:8,m+1,"encoder",g)}}u(1,"From words to vectors",(i.length===1?"One token enters.":i.length+" tokens enter in parallel.")+" Each lane carries a 16-channel embedding. "+(e.checkpoint==="Trained"?"This decoder learned from 76 short sentences.":"The decoder starts from seeded weights."),1),u(2,e.position,e.position==="RoPE"?"The input stays unchanged. Each attention block rotates query and key pairs so their dot products can depend on relative position.":e.position==="None"?"No position signal is added. The causal mask still limits each query to its prefix.":"Each channel adds a sinusoid to its embedding. Pairs of channels share a frequency, with a quarter turn between them.",1);for(let m=0;m<3;m++){let g=m+1,x=r[m].rows.at(-1),p=r[m].cache.at(-1).pre,_=x.heads[0],y=_.weights.indexOf(Math.max(..._.weights));if(u(3,e.norm+" gate",e.norm==="LayerNorm"?"The last token has mean "+p.mean.toFixed(3)+" and variance "+p.variance.toFixed(3)+". Center its channels and divide by \u221A(variance + \u03B5).":"The last token has RMS "+p.rms.toFixed(3)+". Scale each token by 1 / \u221A(mean square + \u03B5). The skip path keeps the original vector.",1,g),u(5,"Inside the KV vault",(e.attention==="MLA"?"A four-channel latent reconstructs each head\u2019s key and value.":e.attention+" stores "+n.groups+" key\u2013value "+(n.groups===1?"pair":"pairs")+" per token.")+" This block allocates "+r[m].store.bytes+" bytes in "+e.precision+". The next token can reuse these records.",1,g),u(4,"Four attention heads","Divide the dot products by \u221A4, mask "+b2(e.mask)+", then apply softmax. H1\u2019s strongest weight for the last query is "+d(_.weights[y])+" at K"+(y+1)+".",2,g,void 0,y),u(6,"Add the attention update","Project the four concatenated head outputs and add the result to the incoming stream. For the final token, channel 1 becomes "+x.selfResidual[0].toFixed(3)+".",1,g),o){let v=ts(n,!0,m,-1,0);u(4,"Cross-attention","The decoder reads the source memory. In H1 the final query gives source key "+(v.k+1)+" a weight of "+d(v.weights[v.k])+". Add the projected value mixture to the stream.",3,g,"cross",v.k)}u(7,e.mlp==="MoE"?"Route to expert "+(x.expert+1):"Expand and gate","Normalize again. Expand 16 channels to 32. Multiply SiLU(gate) by up, project down to 16"+(e.mlp==="MoE"?", scale by the selected router probability":"")+" and add the residual.",3,g)}if(u(8,"Predict the next token","Normalize the last state and project to logits. Softmax at temperature "+e.temperature.toFixed(2)+" gives \u201C"+s[0].token+"\u201D "+d(s[0].p)+". Finish to sample from all 19 words.",3),f!==c.length)throw new Error("Forward pass and tour disagree");return t==="Attention"?h.filter(m=>[2,3,4,5,6].includes(m.stage)&&(!m.block||m.block===1)):t==="Generation"?h.filter(m=>[1,5,7,8].includes(m.stage)&&(!m.block||m.block===3)):h}function Ba(n,t){let e=n.operations,i=Math.min(.999999,Math.max(0,t))*e.length,s=Math.floor(i),r=e[s],o=e[s+1]||n.next||r,a=i-s;return{step:r,phase:a,guided:!0,x:r.x+a*(o.x-r.x)}}function _4({model:n,fly:t,reset:e,release:i,complete:s,openTensor:r,closeTensor:o}){let a=P=>document.getElementById(P),l=typeof SpeechSynthesisUtterance=="function"&&window.speechSynthesis,c=[],h=0,f=0,u=0,d=!1,m=!1,g,x,p,_=0;function y(){!m||!l||(l.cancel(),l.paused&&l.resume())}function v(){if(!m||!l)return;l.cancel();let P=new SpeechSynthesisUtterance(c[h].title+". "+c[h].caption);P.lang="en-US",l.speak(P)}function b(){if(!c.length)return;let P=performance.now();if(x)return C(!0);d?(f=P-_,d=!1,m&&l.paused?l.resume():v()):(d=!0,m&&l.speaking&&l.pause()),a("pause").textContent=d?"Play":"Pause"}function S(P){if(P>=c.length){let D=c.at(-1).stage===8;T(),D&&s();return}y(),h=Math.max(0,P);let I=c[h];a("story").textContent=I.caption,a("storytitle").textContent=I.title,a("counter").textContent=h+1+" / "+c.length+(I.block?" \xB7 Block "+I.block:""),a("back").disabled=!h,a("next").textContent=h===c.length-1?"Finish":"Next \u2192",u=Math.max(6800,I.caption.split(" ").length*375),f=performance.now(),_=0,M(Ba(I,0).step),t(I),d||v()}function T(){c.length&&(y(),x&&R(),c=[],p=null,g=null,a("narrator").hidden=!0,a("tour").textContent="Start tour",i())}function E(){e(),c=v4(n(),a("route").value),p=c.flatMap(P=>P.operations),d=matchMedia("(prefers-reduced-motion: reduce)").matches,a("pause").textContent=d?"Play":"Pause",a("narrator").hidden=!1,a("tour").textContent="End tour",S(0)}function M(P){if(g===P)return;g=P;let D=P.values.at(-1)||(P.label==="Logits"?n().logits:n().probabilities);a("operation").textContent=P.label.split(" \xB7 ").slice(P.source?1:0).join(" \xB7 ").replace(/^Block \d · /,""),a("operation").title=P.label;let O=a("traceValues");O.replaceChildren();for(let k of D){let z=document.createElement("i");z.style.backgroundColor=k<0?"#ff558e":"#50f9d7",z.style.opacity=.26+.74*Math.abs(Math.tanh(k)),z.style.height=(.38+.62*Math.abs(Math.tanh(k)))*100+"%",O.append(z)}}function w(){if(c.length){if(x)return C(!0);d||b(),a("narrator").inert=!0,x=r(A,()=>C(!0)),t(c[h]),x(Ba(c[h],_/u),p,n())}}function A(P){let I=Ba(c[h],_/u).step,D=p[p.indexOf(I)+P];if(!D)return;let O=c.findIndex(H=>H.operations.includes(D));O!==h&&S(O);let k=c[h].operations;_=(k.indexOf(D)+.35)*u/k.length;let z=Ba(c[h],_/u);M(z.step),x(z,p,n())}function R(){x=null,o(),a("narrator").inert=!1}function C(P=!1){x&&(R(),t(c[h]),P&&b(),a("pause").focus({preventScroll:!0}))}return a("tourActivity").onclick=w,a("route").onchange=E,a("tour").hidden=!1,a("tour").onclick=()=>c.length?T():E(),a("back").onclick=()=>S(h-1),a("next").onclick=()=>S(h+1),a("pause").onclick=b,a("voice").hidden=!l,a("voice").onclick=()=>{m&&y(),m=!m,a("voice").setAttribute("aria-pressed",m),m&&v()},{end:T,pause:b,paused:()=>d,active:()=>c.length>0,reading:()=>!!x,inspect:w,back:C,step:P=>x?A(P):S(h+P),refocus(){t(c[h]),x?.highlight?.()},delay(P){c.length&&!d&&(f+=P)},tick(P){if(!c.length||(P-f>=u&&!d&&(!m||!l?.speaking)&&S(h+1),!c.length))return null;d||(_=Math.max(0,Math.min(u,P-f)));let I=_/u,D=Ba(c[h],I);M(D.step);let O="scaleX("+I+")";return a("stopProgress").style.transform!==O&&(a("stopProgress").style.transform=O),D}}}var b9=["Q","K","V"],b4=["query","key","value"];function M4(n,t,e,i){let s=i.globe?"Query globe":"Projection lights",r=i.globe?"The four bands on the globe show Q from top to bottom. Mint is positive, rose negative. Longer lights mean larger magnitudes.":"Read Q, K and V from top to bottom. Mint above means positive, rose below means negative and white in the center means zero.",o=l=>l===0||n.latent?"H"+(t+1):"KV "+(e+1),a=b9.map((l,c)=>{let h=n[l][c?e:t],f=l+" \xB7 "+b4[c]+" \xB7 "+o(c),u=h.map((d,m)=>'<button type="button" title="'+d+'" data-field="'+l+'" data-sign="'+(d===0?"zero":d<0?"negative":"positive")+'" aria-controls="dotTerms" aria-label="'+l+" channel "+(m+1)+", "+d+'">C'+(m+1)+"<span>"+d.toFixed(4)+"</span></button>").join("");return'<dt class="projectionName">'+f+'</dt><dd id="'+b4[c]+'Channels" role="group" aria-label="'+f+'" class="projections">'+u+"</dd>"});return'<dt id="queryRing">'+s+" \xB7 H"+(t+1)+"</dt><dd>"+r+"</dd>"+a.join("")+"<dd>"+su+"</dd>"}function S4(n,t,e,i,s,r,o){let a=n.querySelectorAll(".projections button"),l=n.querySelector("#dotTerms");l.hidden=!1;function c(h,f){o.band=f,o.field=h;let u=h==="Q"?s:r;ru({layer:e},t,i,h,4*u+f);let m=(h==="Q"||t.layers[e].cache[i].latent?"H":"KV ")+(u+1),g=l.querySelectorAll("tbody tr").length;l.querySelector("summary").textContent="Trace "+h+" \xB7 "+m+" \xB7 C"+(f+1)+" \xB7 "+g+" products",a.forEach((x,p)=>x.setAttribute("aria-pressed",String(x.dataset.field===h&&p%4===f)))}c(o.field,o.band),a.forEach((h,f)=>h.onclick=()=>{c(h.dataset.field,f%4),l.open=!0;let u=l.closest("aside"),d=u.querySelector(".row").getBoundingClientRect().bottom,m=l.querySelector("summary").getBoundingClientRect().top;m>u.getBoundingClientRect().bottom-115&&(u.scrollTop+=Math.max(0,m-d-4))})}var M9=n=>n===-1/0?"\u2212\u221E":n===0?"0":Math.abs(n)<1e-4?n.toExponential(2):n.toFixed(5),Dr=n=>'<span data-n="'+n+'" title="'+n+'">'+M9(n)+"</span>";function Np(n,t,e,i,s,r){let o=Sa(n,t,e,i,r),a=r==="Attention"&&vo(Ki(n.cfg.mask),o.q,0),l=o.terms[s]||o.terms[o.best],c="Q"+(o.q+1)+" \xD7 K"+(l.k+1),h=(u,d)=>'<div class="score-strip"><b>'+u+"</b>"+d.map(Dr).join("")+"</div>",f=o.terms.map(u=>{let d="K"+(u.k+1),m=a&&u.k===0,g=d+(m?" \xB7 Sink \xB7 ":" \xB7 ")+(u.mask||"exp = "+u.exp+" \xB7 weight = "+u.weight);return'<button type="button" data-key="'+u.k+'" aria-pressed="'+(u===l)+'" aria-label="'+g+'" title="'+g+'" style="--strength:'+100*u.exp+'%" class="'+(u.mask?"disabled-key":m?"sink-key":"")+'">'+d+"</button>"}).join("");return'<dt id="weightLabel">Softmax \xB7 H'+(e+1)+" \xB7 "+c+'</dt><dd id="scoreNote">'+h("Q\xB7K",l.products)+'<div class="scale-step">Sum '+Dr(l.dot)+" \xF7 \u221A"+o.Q.length+" = "+Dr(l.raw)+"</div>"+(l.mask?'<div class="mask-step">'+l.mask+" \xB7 score becomes \u2212\u221E</div>":"")+'<div class="scale-step">Subtract max '+Dr(o.max)+" \u2192 "+Dr(l.shift)+'</div><div class="exp-keys">'+f+'</div><div class="exp-caption">Select a key. Fill shows exp(score \u2212 max). Rose marks the mask.'+(a?" Gold marks K1, kept beyond the window.":"")+'</div><div class="scale-step">exp '+Dr(l.exp)+" \xF7 sum "+Dr(o.sum)+"<br>Weight "+Dr(l.weight)+" \xB7 "+(l.weight*100).toFixed(3)+"%</div>"+h("V",l.V)+h("wV",l.contribution)+h("\u03A3 wV",o.value)+"</dd>"}function w4(n,t,e,i,s){let r=H0(n.cfg.position);if(!r)return"";let{theta:o,sin:a,cos:l}=Gf(r*2,e,s),c=b=>b.toFixed(6),h=Array.from({length:r},(b,S)=>"<option"+(S===s?" selected":"")+">Pair "+(S+1)+" \xB7 Channels "+(S*2+1)+" and "+(S*2+2)+"</option>").join(""),f=(b,S,T)=>'<dd title="'+T.join(" ")+'"><b>'+b+"</b> "+S+"</dd>",u=s*2,d=b=>b.slice(u,u+2),m=b=>b.map(c).join("  \xB7  "),g='<dd><select id="pairPlane" aria-label="Position pair">'+h+'</select></dd><dd id="phaseValue" title="'+o+'">\u03B8 = '+e+" / 10000<sup>"+u+"/"+r*2+"</sup> = "+c(o)+" rad</dd>"+f("cos \u03B8 / sin \u03B8",m([l,a]),[l,a]);if(r===8){let b=d(n.embeddings[e]),S=d(n.offsets[e]),T=d(n.input[e]);return g+f("Input pair",m(b),b)+f("Add sin \u03B8 and cos \u03B8",m(S),S)+f("Block input",m(T),T)}let x=n.layers[t],p=x.rows[e].heads[i],_=p.group,y=x.cache[e];g+="<dd>Each pair rotates from (a, b) to (a cos \u03B8 \u2212 b sin \u03B8, a sin \u03B8 + b cos \u03B8). Values stay unchanged by RoPE.</dd>";let v=(b,S,T)=>{let[E,M]=d(S),w=[E*l-M*a,E*a+M*l],A=d(T).map((R,C)=>R-w[C]);return f(b,m([E,M])+" \u2192 "+m(w),[E,M,...w])+(b[0]==="K"&&!y.latent?f("Cache error",m(A),A):"")};return g+=v("Query H"+(i+1),y.q0[i],y.Q[i])+v("Key G"+(_+1),y.k0[_],y.K[_]),y.latent&&(g+="<dd>In this MLA example the cache stores the latent vector. Key reconstruction and rotation happen after the read.</dd>"),g}var T4=n=>n.toFixed(4),Up=n=>(n>0?"+":"")+T4(n);function E4(n,t,e,i=!1){let{plus:s,minus:r,net:o,peak:a,terms:l}=Sp(n,t),c=50/Math.max(1e-12,s,-r),h=l.map((f,u)=>{let d="Neuron "+(u+1)+" \xB7 "+f,m=Math.abs(f)/Math.max(a,1e-12);return'<button type="button" title="'+d+'" aria-label="'+d+'" aria-pressed="'+(e===u)+'" class="'+(f<0?"negative":"positive")+'" style="--column:'+m+'"><i></i><span>'+(u+1)+"</span></button>"}).join("");return"<dt>32 contributions to C"+(t+1)+'</dt><dd id="summation"><div class="balance"><i style="width:'+-r*c+'%"></i><i style="width:'+s*c+'%"></i></div><div class="balanceValues"><span title="'+r+'">'+Up(r)+'</span><strong title="'+o+'">Net '+T4(o)+'</strong><span title="'+s+'">'+Up(s)+'</span></div><div class="weights32" role="group" aria-label="Select a routed term">'+h+'</div><output title="'+l[e]+'">N'+(e+1)+" \u2192 C"+(t+1)+" &nbsp; "+Up(l[e])+"</output><p>"+(i?"Select a neuron to trace its routed term. The rose and mint bars show the negative and positive totals. The cylinders show the last source token.":"Rose rails sum negative terms. Mint rails sum positive ones. Tap either rail to trace its largest term by magnitude.")+"</p></dd>"}var Te=n=>n===-1/0?"\u2212\u221E":n.toFixed(4);function Bt(n,t,e=-1){return"<dt>"+n+'</dt><dd class="tensor">'+t.map((i,s)=>"<span "+(e===s?'class="term" ':"")+'title="['+s+"] "+i+'" style="background:rgba('+(i>=0?"52,220,194":"229,112,168")+","+(.08+.36*Math.abs(Math.tanh(i)))+')">'+Te(i)+"</span>").join("")+"</dd>"}function bc(n,t){return"<dt>"+n+"</dt><dd>\u03BC "+Te(t.mean)+" \xB7 \u03C3\xB2 "+Te(t.variance)+" \xB7 RMS "+Te(t.rms)+"</dd>"+Bt("Normalized",t.output)}function A4(n,t,e=0,i=n.tokens.length-1,s=0,r="Attention",o=-1,a=()=>{},l=()=>{},c=()=>{},h=()=>{},f=()=>{}){let u="Encoder MLP",d="Encoder norm",m="Source input",g=G=>G===u||G===m||G===d,x=G=>G==="Normalization"||G===d;r===d&&!n.encoder&&(r="Normalization"),r===m&&!n.encoder&&(r="Input",o=o?.channel??0),r===u&&!n.encoder&&(r="Feed-forward");let p=G=>G==="Feed-forward"||G===u,_=["Input","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Quantization","Training",...n.encoder?[m,d,"Encoder",u,"Cross-attention"]:[]];t("Tensor inspector",'<div class="pickers"><select id="layer" aria-label="Block"></select><select id="token" aria-label="Token"></select><select id="head" aria-label="Head"></select></div><select id="section" aria-label="Operation"></select><select id="sourceToken" aria-label="Source token" hidden></select><select id="originKey" aria-label="Source key" hidden></select><select id="candidate" aria-label="Predicted token" hidden></select><select id="scalar" hidden aria-label="Stored scalar"></select><select id="normSite" aria-label="Normalization input" hidden></select><select id="neuron" hidden aria-label="Hidden neuron"></select><select id="channel" hidden aria-label="Residual channel"></select><dl id="data"></dl><small>'+n.cfg.checkpoint+" decoder \xB7 \u03B5 = 0.00001 \xB7 hover a value for full precision.</small>");let y=(G,tt,gt)=>{let lt=document.getElementById(G);return tt.forEach(Dt=>lt.add(new Option(Dt))),lt.selectedIndex=gt,lt.onchange=()=>{o=-1,X()},lt},v=y("layer",["Block 1","Block 2","Block 3"],e),b=y("token",n.tokens.map((G,tt)=>tt+1+" \xB7 "+G),i),S=y("head",["Head 1","Head 2","Head 3","Head 4"],s),T=y("section",_,Math.max(0,_.indexOf(r))),E=r==="Attention"&&o?.band!==void 0?{field:o.field??"Q",band:o.band,globe:!o.field}:null;E&&(o=-1);let M=n.encoder?.tokens||[],w=M.length-1,A=G=>M[G]!==void 0?G:w,R=y("originKey",M.map((G,tt)=>"Key "+(tt+1)+" \xB7 "+G),A(o?.key)),C=y("sourceToken",(n.encoder?.tokens||[]).map((G,tt)=>"Source "+(tt+1)+" \xB7 "+G),A(r==="Encoder"||g(r)?o?.query:o?.key)),P=r==="Cross-attention"?o?.channel??0:0;["Encoder","Cross-attention"].includes(r)&&(o=-1);let I=y("candidate",n.ranking.map(G=>G.token+" \xB7 "+(100*G.p).toFixed(3)+"%"),r==="Output"?Math.max(0,o?.rank??o):0),D=n.layers[0].store.width,O=r==="Quantization"?o:null,k=y("scalar",["Largest absolute error",...Array.from({length:D},(G,tt)=>n.cfg.attention==="MLA"?"Latent "+(tt+1):(tt<D/2?"Key ":"Value ")+(tt%(D/2)+1))],Math.min(D,(O?.scalar??-1)+1)),z=O?.bit??-1;r==="Quantization"&&(o=-1);let H=p(r),q=H?o?.index??(o>=32?o-32:0):0,it=y("neuron",Array.from({length:32},(G,tt)=>"Neuron "+(tt+1)),H?o?.neuron??(o>=0&&o<32?o:Yh(r===u?n.encoder.layers[e].rows[C.selectedIndex]:n.layers[e].rows[i],o>=32?q:-1)):0),ht=y("normSite",gs.slice(0,n.encoder?3:2),x(r)&&(o?.site===2&&n.encoder||o?.site===1)?o.site:0);x(r)&&typeof o=="object"&&(o=o?.channel??0);let $=y("channel",Array.from({length:16},(G,tt)=>"Channel "+(tt+1)),["Input","Normalization",d,"Residual"].includes(r)?Math.max(0,o):r==="Output"||r===m?o?.channel??0:r==="Cross-attention"?P:q);(["Output","Input","Normalization","Residual",m,d].includes(r)||H)&&(o=-1);let ot=o?.rotor??0;function X(){I.hidden=T.value!=="Output",l(T.value==="Output"?I.selectedIndex:-1,$.selectedIndex),v.disabled=["Output","Training"].includes(T.value),v.disabled&&(v.selectedIndex=2,b.selectedIndex=n.tokens.length-1),R.hidden=T.value!=="Encoder",C.setAttribute("aria-label",T.value==="Encoder"?"Encoder query":g(T.value)?"Source token":"Source key"),C.hidden=![m,d,"Encoder",u,"Cross-attention"].includes(T.value),b.hidden=S.hidden=g(T.value),b.disabled=T.value==="Encoder"||g(T.value)||v.disabled,S.disabled=!["Attention","Position","KV cache","Cross-attention","Encoder"].includes(T.value);let G=b.selectedIndex,tt=S.selectedIndex,gt=v.selectedIndex;k.hidden=T.value!=="Quantization",ht.hidden=!x(T.value),ht.options[2]&&(ht.options[2].hidden=ht.options[2].disabled=T.value===d,T.value===d&&ht.selectedIndex===2&&(ht.selectedIndex=0)),it.hidden=!p(T.value),$.hidden=it.hidden&&!["Input","Normalization","Residual","Output",m,d,"Cross-attention"].includes(T.value),T.value==="Quantization"?(z>=n.layers[gt].store.bits&&(z=-1),c(gt,G,k.selectedIndex-1,z,T.value)):T.value==="KV cache"?c(gt,G,tt,-1,T.value):$.hidden?c():c(gt,G,$.selectedIndex,ht.hidden?it.hidden?-1:it.selectedIndex:ht.selectedIndex,T.value);let{cache:lt,rows:Dt}=n.layers[gt],It=Dt[G],{pre:B,Q:Jt}=lt[G],Ct=It.heads[tt],Tt=gt?n.layers[gt-1].rows[G].output:n.input[G],Et=n.cfg.norm,ie=()=>{if(lt[G].latent)return"One latent vector is shared by H1, H2, H3 and H4. Each head reconstructs its own key and value.";let j=It.heads.flatMap((F,L)=>F.group===Ct.group?["H"+(L+1)]:[]);return"Head "+(tt+1)+" reads KV group "+(Ct.group+1)+(j.length===1?" exclusively":", shared by "+j.join(" + "))+"."},vt="";switch(T.value){case"Encoder":case"Cross-attention":{let j=T.value==="Cross-attention",F=j?G:C.selectedIndex,L=j?C.selectedIndex:R.selectedIndex,W=ts(n,j,gt,F,tt,L),J=W.weights[L],st=W.scores[L],Q=W.weights.reduce((wt,ft)=>wt+ft,0);if(f(j,gt,F,tt,L),vt='<dt id="sourceRead">H'+(tt+1)+" \xB7 Q"+(F+1)+" \u2192 K"+(L+1)+" \xB7 "+(100*J).toFixed(3)+"%</dt><dd>"+(j?"A target query reads every source position. This projection uses four KV heads.":n.cfg.attention==="MLA"?"Each source query can read earlier and later positions. All four heads reconstruct keys and values from the shared latent.":"Each source query can read earlier and later positions. KV group "+(W.group+1)+" of "+n.encoder.groups+".")+" The highlighted beam carries the chosen key\u2019s weight. Faint lines mark the strongest key at each other head. The four bars show the signed value mixture, with mint above zero and pink below.</dd>"+Bt(j?"Decoder Q":"Source query",W.Q)+Bt("Encoder K",W.K)+Bt("Encoder V",W.V)+Bt("Products / \u221A4",W.scaled)+Bt("QK\u1D40 / \u221A4",W.scores,L)+"<dt>Score = "+Te(st)+" \xB7 softmax sum = "+Te(Q)+"</dt>"+Bt(j?"Weights over source":"Bidirectional weights",W.weights,L)+Bt("Weighted V from K"+(L+1),W.contribution)+Bt("Value mixture",W.value)+Np(n,gt,tt,F,L,T.value),j){let wt=$.selectedIndex,ft=n.encoder.layers.at(-1).rows[L].output,Pt=_o(ft,Et),Ht=Et==="LayerNorm",pt=Ht?Pt.mean:0,_t=Math.sqrt((Ht?Pt.variance:Pt.rms**2)+1e-5);vt="<dt>Memory K"+(L+1)+" \xB7 "+Et+" \xB7 C"+(wt+1)+'</dt><dd id="memoryEquation">('+Te(ft[wt])+" \u2212 "+Te(pt)+") / "+Te(_t)+" = "+Te(Pt.output[wt])+"</dd><dd>Each gold or rose strip stores one signed channel after the last encoder block. The roof repeats the 16 channels in a grid. The decoder projects this vector into keys and values.</dd>"+vt,vt+=Bt("Source memory at K"+(L+1),n.encoder.context[L],wt)+Bt("Last encoder output",ft,wt)+bc("Final source "+Et,Pt)+bc(Et+" before cross-attention",It.cross.pre)+Bt("Cross update",It.cross.update)+Bt("Residual",It.residual)}else{let wt=n.encoder.layers[gt],ft=wt.rows[F];vt+=Bt("Source embedding",n.encoder.embeddings[F])+Bt("Position offset",n.encoder.offsets[F])+Bt("Encoder input",n.encoder.input[F])+bc(Et+" before source attention",wt.cache[F].pre)+Bt("After attention",ft.residual)+bc(Et+" before source MLP",ft.post)+Bt("SiLU(gate) \u2299 up",ft.product)+Bt("MLP update",ft.down)+Bt("Block output",ft.output)+Bt("Final source memory",n.encoder.context[F])}break}case"Position":{vt="<dt>"+n.cfg.position+" \xB7 position "+G+"</dt>",vt+=w4(n,gt,G,tt,ot),n.cfg.position==="RoPE"?vt+="<dd>Each hand shows the angle of one query and key pair. Mint is the first pair, violet the second. Values use zero-based positions and radians. During Q \xB7 KV cache the moving lights sweep out those angles. The fixed hands show the endpoints.</dd>"+Bt("Pair angles \xB7 radians",hi(4,G))+Bt("Q before rotation",lt[G].q0[tt])+Bt("Q after rotation",Jt[tt])+Bt("K before rotation",lt[G].k0[Ct.group])+Bt(lt[G].latent?"K after reconstruction and rotation":"K after storage",lt[G].K[Ct.group]):vt+="<dd>"+(n.cfg.position==="None"?"No sinusoidal offsets or rotations are applied.":"Each spoke shows one of sixteen sine and cosine offsets. Mint is positive and rose is negative. Follow the lights during the Position step.")+"</dd>"+Bt("Token embedding",n.embeddings[G])+Bt("Position offset",n.offsets[G])+Bt("Embedding + offset",n.input[G]);break}case m:case"Input":{let j=T.value===m,F=j?n.encoder:n,L=j?C.selectedIndex:b.selectedIndex,W=gt?F.layers[gt-1].rows[L].output:F.input[L],J=$.selectedIndex,st=Math.max(0,F.tokenCount-F.tokens.length),Q=F.embeddings[L][J],wt=F.offsets[L][J];vt="<dt>"+(F.tokenCount?(j?"Source ":"Token ")+(st+L+1)+" of "+F.tokenCount+(st?" \xB7 "+st+" earlier tokens omitted":""):"Empty prompt \xB7 \u2205 placeholder")+"</dt><dd>Position "+L+" \xB7 Channel "+(J+1)+'</dd><dd id="lookup">E '+Q.toFixed(6)+" + P ("+wt.toFixed(6)+") = "+F.input[L][J].toFixed(6)+"</dd><dd>"+(F.cfg.position==="Sinusoidal"?"The sinusoidal position vector is added before the first block.":F.cfg.position==="RoPE"?"RoPE rotates queries and keys inside attention. The input offset is zero.":"Position is disabled. The input offset is zero.")+"</dd>"+Bt("Token embedding E",F.embeddings[L],J)+Bt("Position offset P",F.offsets[L],J)+Bt("Embedding input \xB7 "+F.cfg.position,F.input[L],J)+Bt("Block input",W,J)+"<dt>Reading the columns</dt><dd>One column per token. Longer bars show larger embedding magnitudes. Mint is positive and rose is negative. The first channel is at the top.</dd><dd>This demo groups consecutive letters and digits, splits punctuation into separate tokens and ignores spaces. It keeps the last 16 tokens. Known inputs ignore case. "+(F.cfg.checkpoint==="Trained"?"The decoder learned 20 word vectors. Unseen tokens keep a fixed initial vector for each spelling.":"The demo uses a fixed initial vector for each spelling.")+"</dd>";break}case d:case"Normalization":{let j=$.selectedIndex,F=T.value===d,L=ys(F?n.encoder:n,gt,F?C.selectedIndex:G,ht.selectedIndex),{input:W,stat:J,center:st,ms:Q,divisor:wt}=L,ft=Et==="LayerNorm",Pt=ft?J.variance:Q,Ht=W.map(_t=>_t-st),pt=_t=>'<span title="'+_t+'">'+Te(_t)+"</span>";vt="<dt>"+(F?"Encoder \xB7 ":"")+L.name+" \xB7 "+Et+" \xB7 channel "+(j+1)+'</dt><dd id="normEquation">('+pt(W[j])+" \u2212 "+pt(st)+") / "+pt(wt)+" = "+pt(J.output[j])+'</dd><dt>Divisor</dt><dd id="normScale">\u221A('+(ft?"variance":"mean square")+" + \u03B5) = \u221A("+pt(Pt)+" + 0.00001)</dd><dd>"+(ft?"LayerNorm subtracts the input mean from every channel.":"RMSNorm keeps the input uncentered.")+" Values are rounded for display.</dd>"+Bt(L.name+" \xB7 input",W,j)+(ft?Bt("Subtract the mean",Ht,j):"")+Bt("Normalized output",J.output,j)+Bt("Squares \xB7 before averaging",Ht.map(_t=>_t*_t),j)+"<dt>Input statistics</dt><dd>\u03BC "+pt(J.mean)+" \xB7 \u03C3\xB2 "+pt(J.variance)+" \xB7 RMS "+pt(J.rms)+"</dd>";break}case"Training":vt=w3(n,Bt);break;case"Quantization":{let j=n.layers[gt],{store:F}=j,{d:L,binary:W,raw:J,packet:st,pageByte:Q,name:wt,maximum:ft,rmse:Pt,errors:Ht,reference:pt}=Vh(j,G,k.selectedIndex-1),_t=At=>At.toPrecision(7),Zt=z<0?"Choose a bit to trace it.":Fa(F,z)+" \xB7 bit "+(F.bits-1-z)+" = "+W[z],Yt=L%2?"upper":"lower";vt="<dt>"+(F.precision==="FP8"?"FP8 \xB7 E4M3FN":F.precision)+" \xB7 "+wt+'</dt><dd id="quantEquation">Before storage '+_t(pt[L])+"<br>"+(F.header?(F.precision==="FP8"?Bh(st.codes[L]):st.codes[L])+" \xD7 "+_t(st.scale)+" = ":"Stored ")+_t(st.values[L])+"<br>Signed error "+_t(Ht[L])+'</dd><dd id="bits" data-bit="'+z+'">'+[...W].map((At,oe)=>'<button data-kind="'+Fa(F,oe)+'" aria-pressed="'+(z===oe)+'" aria-label="'+Fa(F,oe)+" bit "+(F.bits-1-oe)+" equals "+At+'">'+At+"</button>").join("")+'</dd><dd id="bitDetail">'+Zt+"<br>Page "+(1+Math.floor(G/F.pageSize))+" \xB7 byte offset "+Q+(F.bits===4?" \xB7 "+Yt+" half of 0x"+J.toString(16).padStart(2,"0"):F.bits===32?" \xB7 little-endian storage":"")+"</dd><dd>Largest error "+_t(ft)+" \xB7 RMS error "+_t(Pt)+" over "+pt.length+" stored values.</dd><dd>Blue shows the original magnitude and amber the stored magnitude. Rose lamps mark negative values. Read the dial clockwise from the top. Rose is the sign, gold the exponent, blue the fraction and mint the remaining integer bits. A raised light is a one.</dd>"+Bt("Before storage",pt,L)+Bt("After storage",st.values,L)+Bt("Signed errors",Ht,L);break}case"KV cache":{let j=n.layers[gt].store,F=U0(j,G);vt="<dt>"+n.cfg.layout+" \xB7 "+n.cfg.precision+"</dt><dd>Page "+(1+Math.floor(G/j.pageSize))+" of "+j.pages.length+" \xB7 slot "+(G%j.pageSize+1)+" of "+j.pageSize+"<br>"+j.bytes+" bytes in this block \xB7 "+n.reuse+" prefix tokens reused</dd><dd id='occupancy'>"+j.count+" / "+j.pageSize*j.pages.length+" slots \xB7 "+j.count*j.stride+" B used \xB7 "+(j.bytes-j.count*j.stride)+" B padding</dd><dd>"+ie()+(lt[G].latent?" Amber lamps show the latent channels.":" Blue lamps show keys and violet lamps show values.")+" Each lamp gets brighter with magnitude.</dd>",j.header&&(vt+="<dt>Per-token scale</dt><dd>"+F.scale+"</dd>"+Bt(j.precision==="FP8"?"E4M3FN \xB7 unsigned bytes":"Signed codes",F.codes)),vt+=Bt(lt[G].latent?"Latent KV":"All keys, then values",F.values)+Bt("Head key",lt[G].K[Ct.group])+Bt("Head value",lt[G].V[Ct.group]);break}case"Attention":{let j=Ct.group;vt="<dt>"+n.cfg.attention+" \xB7 "+n.cfg.mask+(lt[G].latent?" \xB7 H"+(tt+1)+" reconstruction":" \xB7 KV group "+(j+1))+"</dt><dd>"+ie()+"</dd>"+(E?M4(lt[G],tt,j,E):"")+"<dd>"+n.reuse+" cached prefix tokens reused</dd>"+(n.cfg.position==="RoPE"?Bt("Q before RoPE",lt[G].q0[tt])+Bt("K before RoPE",lt[G].k0[j])+Bt("Rotation angles \xB7 radians",hi(4,G)):"")+(E?"":Bt("Q \xB7 query",Jt[tt])+Bt("K \xB7 this token",lt[G].K[j])+Bt("V \xB7 this token",lt[G].V[j]))+(lt[G].latent?Bt("Latent KV",lt[G].latent):"")+Bt("QK\u1D40 / \u221A4",lt.map(F=>Fn(Jt[tt],F.K[j])/2))+Bt("After mask",Ct.scores)+Bt("Softmax weights",Ct.weights)+Bt("\u03A3 weight \xD7 V",Ct.value)+Bt("Concatenate heads \xB7 project",It.attention)+Np(n,gt,tt,G,o,T.value);break}case"Residual":{let j=$.selectedIndex,F=(L,W,J)=>Te(L[j])+" + ("+Te(W[j])+") = "+Te(J[j]);vt="<dt>Channel "+(j+1)+' \xB7 residual additions</dt><dd id="residualEquation">Self \xB7 '+F(Tt,It.attention,It.selfResidual)+(It.cross?"<br>Cross \xB7 "+F(It.selfResidual,It.cross.update,It.residual):"")+"<br>MLP \xB7 "+F(It.residual,It.down,It.output)+"</dd><dd>Each strand carries one channel. Height at a junction gives its value on a shared scale. Amber, rose and violet show the attention, cross-attention and feed-forward updates.</dd>"+Bt("x",Tt,j)+Bt("Attention",It.attention,j)+Bt("x + self-attention",It.selfResidual,j)+(It.cross?Bt("Cross update",It.cross.update,j)+Bt("r after cross-attention",It.residual,j):"")+Bt("MLP",It.down,j)+Bt("y = r + MLP",It.output,j);break}case u:case"Feed-forward":{let j=T.value===u?n.encoder.layers[gt].rows[C.selectedIndex]:Dt[G],F=it.selectedIndex,L=$.selectedIndex,W=j.downWeights[L],J=W.map((wt,ft)=>wt*j.product[ft]),st=j.gate[F],Q=st/(1+Math.exp(-st));vt="<dt>"+n.cfg.mlp+" \xB7 neuron "+(F+1)+" \u2192 channel "+(L+1)+'</dt><dd id="mlpEquation">SiLU('+Te(st)+") = "+Te(Q)+"<br>"+Te(Q)+" \xD7 "+Te(j.up[F])+" = "+Te(j.product[F])+"<br>\xD7 W\u2193 = "+Te(j.product[F])+" \xD7 "+Te(W[F])+" = "+Te(J[F])+'<br><span id="routedTerm" title="'+J[F]*j.routing[j.expert]+'">N'+(F+1)+" \u2192 C"+(L+1)+" \xB7 "+Te(J[F])+" \xD7 "+Te(j.routing[j.expert])+" = "+Te(J[F]*j.routing[j.expert])+"</span><br>\u03A3\u2083\u2082 \xD7 route = "+Te(Fn(W,j.product))+" \xD7 "+Te(j.routing[j.expert])+" = "+Te(j.down[L])+"</dd><dd>One routed term feeds the selected channel. The last line sums all 32 terms with the same route weight. Height scales by the peak magnitude of each bank. A rose ring at the base and cap marks a negative value.</dd>"+E4(j,L,F,T.value===u)+(j.routing.length>1?Bt("Router \xB7 expert "+(j.expert+1),j.routing,j.expert):"")+Bt("Gate",j.gate,F)+Bt("Up",j.up,F)+Bt("SiLU(gate) \u2299 up",j.product,F)+Bt("Down row \xB7 weights",W,F)+Bt("Terms before routing",J,F)+Bt("Down \xB7 weighted output",j.down,L);break}case"Output":{let j=$.selectedIndex,{item:F,weights:L,products:W,state:J,shifted:st,total:Q,numerator:wt,max:ft}=Zs(n,I.selectedIndex);vt="<dt>Unembedding \xB7 "+F.token+"</dt><dd id='logit'>Logit "+Te(F.logit)+" \xB7 T "+n.cfg.temperature.toFixed(2)+" \xB7 softmax(logits / T) \u2192 "+(100*F.p).toFixed(3)+"%</dd><dt>Channel "+(j+1)+' \xB7 weight \xD7 state</dt><dd id="projectionFactor" title="'+L[j]+" \xD7 "+J[j]+" = "+W[j]+'">'+Te(L[j])+" \xD7 "+Te(J[j])+" = "+Te(W[j])+"</dd>"+Bt("W \xD7 final state \xB7 16 terms",W,j)+'<dd>Sum the 16 terms to get this logit. On the projection wall, each column is a word. Channel one is at the bottom. Gold adds and violet subtracts. Ring length shows magnitude relative to the largest of all 304 products.</dd><dt>Stable softmax</dt><dd id="posterior" title="'+wt+" / "+Q+" = "+F.p+'">Logit / T \u2212 max = '+Te(F.logit/n.cfg.temperature)+" \u2212 ("+Te(ft)+") = "+Te(st)+"<br>exp("+Te(st)+") / \u03A3 exp = "+Te(wt)+" / "+Te(Q)+"<br>p = "+F.p.toPrecision(7)+"</dd><dt>Probability tower \xB7 rank "+(I.selectedIndex+1)+"</dt><dd>The line connects this word to its projection column. Above the plinth, height is proportional to "+(n.heightScale==="Linear"?"p, the sampling probability.":"\u221Ap, the square root of the sampling probability. This makes small values easier to see.")+" The tallest word sets the scale. The sampler always uses p.</dd>"+bc("Final token \xB7 "+Et,n.final)+Bt("Unembedding row",L,j)+"<dt>Vocabulary \xB7 logit \xB7 probability</dt>"+n.ranking.map((Pt,Ht)=>'<button class="prob" aria-pressed="'+(Ht===I.selectedIndex)+'" style="--p:'+Pt.p*100/n.ranking[0].p+'%"><b>'+Pt.token+"</b><span>"+Te(Pt.logit)+"</span><span>"+(100*Pt.p).toFixed(3)+"%</span></button>").join("");break}}T.value==="Attention"?a(gt,tt,G,o):a();let Vt=document.getElementById("data");Vt.innerHTML=vt,T.value==="Attention"&&E&&S4(Vt,n,gt,G,tt,Ct.group,E),Vt.querySelectorAll("#scoreNote button").forEach((j,F)=>{j.onclick=()=>{T.value==="Encoder"?R.selectedIndex=F:T.value==="Cross-attention"?C.selectedIndex=F:o=F;let L=Vt.closest("aside"),W=j.getBoundingClientRect().top;X();let J=Vt.querySelectorAll("#scoreNote button")[F];L.scrollTop+=J.getBoundingClientRect().top-W,J.focus({preventScroll:!0})}});let Re=Vt.querySelector("#pairPlane");if(Re&&(Re.onchange=()=>{ot=Re.selectedIndex,X(),document.getElementById("pairPlane").focus({preventScroll:!0})}),T.value==="Output"){let j=Vt.querySelector(".tensor");j.id="logitTerms",Array.from(j.children).forEach((F,L)=>{let W=document.createElement("button");W.type="button",W.setAttribute("aria-label","Channel "+(L+1)+" \xB7 "+F.title.split(" ")[1]),W.setAttribute("aria-pressed",String(L===$.selectedIndex)),F.replaceWith(W),W.append(F),W.onclick=()=>{let J=W.getBoundingClientRect().top;$.selectedIndex=L,X();let st=Vt.querySelector("#logitTerms").children[L];Vt.closest("aside").scrollTop+=st.getBoundingClientRect().top-J,st.focus({preventScroll:!0})}})}if(p(T.value)){let j=()=>Vt.querySelectorAll(".weights32 button");j().forEach((F,L)=>F.onclick=()=>{let W=Vt.closest("aside"),J=F.getBoundingClientRect().top;it.selectedIndex=L,X();let st=j()[L];W.scrollTop+=st.getBoundingClientRect().top-J,st.focus({preventScroll:!0})})}if(T.value==="Training"&&au(document.getElementById("trainingControls"),n,j=>{let F=document.activeElement?.id;h(j),X(),F&&document.getElementById(F)?.focus({preventScroll:!0})},!0),T.value==="Quantization"&&Vt.querySelectorAll("#bits button").forEach((j,F)=>j.onclick=()=>{z=F,X(),Vt.querySelectorAll("#bits button")[F].focus({preventScroll:!0})}),T.value==="Output"&&Vt.querySelectorAll(".prob").forEach((j,F)=>j.onclick=()=>{I.selectedIndex=F,X(),I.closest("aside").scrollTop=0}),T.value==="Attention"){let j=Ki(n.cfg.mask),F=document.createElement("div");if(F.className="heat",F.style.setProperty("--n",Dt.length),Dt.forEach((L,W)=>L.heads[tt].weights.forEach((J,st)=>{let Q=document.createElement("button");Q.style.background=J?"rgba(83,242,216,"+(.12+J*.88)+")":st<W?"#443866":"#472838";let wt=vo(j,W,st);wt&&Q.classList.add("sink-key"),Q.title="Query "+(W+1)+" \u2192 key "+(st+1)+" \xB7 "+J+(wt?" \xB7 Sink":J?"":st<W?" \xB7 Outside window":" \xB7 Future key"),Q.setAttribute("aria-label",Q.title),Q.onclick=()=>{b.selectedIndex=W,o=st,X()},W===G&&(Q.style.outline="1px solid white"),W===G&&st===o&&Q.classList.add("chosen"),F.append(Q)})),Vt.insertAdjacentHTML("afterbegin",'<dt>Queries \u2193 \xB7 keys \u2192</dt><dd id="edge">Select a square. Rose marks future keys.'+(Number.isFinite(j.width)?" Violet marks older keys outside the window.":"")+(j.anchor?" Gold marks K1 when the window would exclude it.":"")+"</dd>"),Vt.firstChild.after(F),o>=0){let L=document.getElementById("edge"),W=lt[o],J=Fn(Jt[tt],W.K[Ct.group])/2;L.textContent="Q"+(G+1)+" \u201C"+n.tokens[G]+"\u201D \u2192 K"+(o+1)+" \u201C"+n.tokens[o]+"\u201D \xB7 "+Te(J)+(Ct.weights[o]===0?" \xB7 masked to \u2212\u221E \xB7 "+(o<G?"outside window":"future key"):vo(j,G,o)?" \xB7 retained sink":"")+" \xB7 "+(100*Ct.weights[o]).toFixed(3)+"%",L.insertAdjacentHTML("afterend",Bt("Selected key",W.K[Ct.group])+Bt("V \xD7 attention weight",W.V[Ct.group].map(st=>st*Ct.weights[o])))}}}X()}var V=n=>document.querySelector(n),S9={search:"M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",settings:"M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M7 4h4v4H7zM13 10h4v4h-4zM9 16h4v4H9z",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",home:"M3 10 12 2l9 8v11h-6v-7H9v7H3Z",terminal:"M4 6l6 6-6 6m9 0h7",loop:"M4 11V6h16l-4-4m4 11v5H4l4 4",play:"M6 3v18l14-9Z"};function U4(){document.querySelectorAll("i[data-icon]").forEach(n=>n.outerHTML='<svg viewBox="0 0 24 24"><path d="'+S9[n.dataset.icon]+'"/></svg>')}U4();var Zn=[["Overview",-1.6,"#64f7dc"],["Embedding",-13,"#62efd6"],["Position",-10.8,"#54d6f7"],["Normalization",-9.6,"#66bcff"],["Attention",-8,"#82a0ff"],["KV cache",-8,"#6699ee"],["Residual",-.9,"#a89bff"],["Feed-forward",2.2,"#ce91ff"],["Output",13.5,"#ffc778"],["Training",2.65,"#ff94ab"],["Quantization",10.5,"#ffb986"]],gi=await x3(n=>{V("#boot").firstChild.textContent="Loading stations \xB7 "+n+" of 256\u2026 "}).catch(n=>{throw V("#boot").firstChild.textContent="The station library is incomplete. ",V("#retryScene").hidden=!1,n});V("#boot").firstChild.textContent="Starting WebGL\u2026 ";function w9(){try{return x4(V("#world"))}catch(n){throw V("#boot").firstChild.textContent="WebGL 2 is unavailable. Enable acceleration or ",n}}var Ee,Xp=S3(),He={...Wh},yt=w9(),ir=V("#prompt"),qp=J2(ir),Rn=C3(yt),Ur=V2({flight:Qu,pause:()=>ln.review.active()?ln.review.toggle():be.active()?be.pause():he!==null&&rs()}),Or=8e3,yn=null,C4="Auto",nr="Auto";function Ii(){Rn.end(),document.body.classList.remove("riding"),V("#ride").setAttribute("aria-pressed","false")}function Qu(){if(V("#tip").hidden=!0,Rn.active()){Ii(),ke(0);return}Qe(),yt.dock(null),ad(),Or=16500,Je=-1,V("#headbar").hidden=!0,je=xn=!1,ln.load(null),yt.gates(0),V("#gatebar").hidden=!0,yt.expand(),yt.selectEdge(),yt.cell(),Rn.begin(),document.body.classList.add("riding"),V("#ride").setAttribute("aria-pressed","true")}V("#ride").onclick=Qu;V("#rowScope").onchange=Z4;var z4=matchMedia("(max-width: 339px)");function O4(){for(let n of V("#rowScope").options)n.label=z4.matches?n.value.split(" ")[0]:n.value}z4.addEventListener("change",O4);O4();for(let n of["mask","attention"]){let t=V("#deck-"+n);if(n==="mask"){let e=V("#focusMask");for(let i of _s.mask)t.add(new Option(i)),e.add(new Option(i));e.onchange=()=>{t.value=e.value,t.onchange()}}t.onchange=()=>{He[n]=t.value,En(),V("#phase").textContent=t.value+" active"}}var at,he=null,jt=0,on=!1,je=!1,xn=!1,B4=null,Pn=null,Mn=-1,Va=!1,Oo="",Un,R4,P4,ns,ii;function td(){at===R4&&P4===at.ranking&&Un.duration===Or||(R4=at,P4=at.ranking,Un=p3(at,Or))}function Op(n){return jt===3&&!Ee&&n.section==="Normalization"&&!n.source&&$e===n.layer}function V4(n){if(Op(n)){let{row:t,key:e}=jn.inspect();if(n.site===e.site&&t>=n.skip)return t}return n.tokens.length-1}function H4(n,t=ns){if(he===null||!t||!Un.steps.includes(t.step))return;yn===null&&rs(),cd(t.elapsed),Ee&&Qe();let e=Op(t.step),i=e?jn.inspect().key.channel:0;e&&(n??=V4(t.step)),ii=Qf(On,Yp,rs,n,(s,r,o)=>{Op(s)&&jn.match(r,o,s.site)},i),ii(t,Un.steps,at)}var ed=1;function Bp(n){return he===null?0:Math.max(0,((yn??n)-he)*ed)}function T9(n){if(!Number.isFinite(n)||n<.1||n>2)return;let t=yn??Bo??performance.now();he!==null&&(he=t-Bp(t)/n),ed=n}function Yp(n){if(he===null||Kn)return;yn===null&&rs(),td();let t=Un.steps.indexOf(ns?.step);cd(Un.seek(Math.max(0,t)+n)),ii&&ii(ns,Un.steps,at)}var G4=H2(T9,Yp);V("#readout").onclick=()=>H4();var cn=null,Kn=!1;function Rs(){cn=null,Kn=!1,V("#phase").disabled=!0,V("#phase").title=""}function W4(){cn&&(Kn&&yn===null&&rs(),s3(cn,On,Kn?()=>{Qe(),yn!==null&&rs()}:null))}V("#phase").onclick=W4;function X4(n=performance.now(),t=!1){let e=qh(at),i=e.token;cn={...e,started:n,elapsed:0,count:at.tokenCount,loop:t,heightScale:at.heightScale,temperature:at.cfg.temperature,cfg:{...at.cfg}},V("#phase").disabled=!1,V("#phase").title="Inspect the random draw",ir.value=(Oo?Oo+" ":"")+i,qp.settle();let s=e.p;V("#phase").textContent="Sampled \u201C"+i+"\u201D \xB7 "+(100*s).toFixed(2)+"%",V("#readout").textContent=at.ranking.slice(0,3).map(r=>r.token+" "+(100*r.p).toFixed(1)+"%").join("   \xB7   "),V("#readout").hidden=!1}var Vp;ir.addEventListener("input",q4);ir.addEventListener("compositionend",q4);function q4(n){Cs&&Qe(),Rs(),he!==null&&Li(),be.active()&&be.end(),clearTimeout(Vp),n.isComposing||(Vp=setTimeout(()=>En(at),220)),V("#readout").hidden=!0,V("#phase").textContent="\u25CF  Ready for input"}yt.install(gi,Zn);function Y4(){if(!V("#bytes"))return;let n=at.layers[0].store;V("#bytes").textContent=n.bytes*3+" bytes allocated across 3 decoder self-attention KV stores \xB7 "+n.pages.length+" "+(n.pages.length===1?"page":"pages")+" per block \xB7 "+n.stride+" bytes per token per block. Includes padding and scales. Inspector copies excluded."}function Kp(){let n=V("#leaders");n.replaceChildren(),at.ranking.slice(0,3).forEach(({token:t,p:e},i)=>{let s=document.createElement("button");s.textContent=t+" "+(100*e).toFixed(1)+"%",s.onmouseenter=()=>yt.outline(i),s.onmouseleave=()=>{V("aside").hidden&&yt.outline()},s.onclick=()=>Br(at,On,2,at.tokens.length-1,0,"Output",i),n.append(s)}),V("#degree").textContent=He.temperature.toFixed(2)}V("#heightScale").onchange=n=>{at.heightScale=n.target.value,cn&&(cn={...cn,heightScale:at.heightScale}),yt.build(at)};var wc=0;V("#temperature").oninput=n=>{cn&&(Kn&&Li(),Rs(),V("#phase").textContent="Temperature changed",V("#readout").hidden=!0),He.temperature=Number(n.target.value),at.cfg.temperature=He.temperature,Object.assign(at,B0(at,He.temperature)),Kp(),cancelAnimationFrame(wc),wc=requestAnimationFrame(()=>{wc=0,yt.build(at)})};function En(n,t=!1){clearTimeout(Vp);let e=ir.value.trim();if(!at||t&&at.reuse||e!==Oo||JSON.stringify(He)!==JSON.stringify(at.cfg)){Rs(),Oo=e,cancelAnimationFrame(wc),wc=0;let s=at?.tokens.length;if(at=Xp.attach(Xh(Oo,He,n)),at.heightScale=V("#heightScale").value,yt.build(at),on&&ss.load(at),je&&ln.load(at,$e),Mn>=0&&s!==at.tokens.length&&(Mn=Math.min(Mn,at.tokens.length-1),!As&&!Rn.active()&&J4(!1)),Pn&&!As&&!Rn.active()&&s!==at.tokens.length&&id(!1),Je>=0&&s!==at.tokens.length&&!As){let r=os;ke(4,!1,Ot(-8+Je*7,0,0),null,xn?"matrix":null),Wr(r)}}K4(),Kp(),V("#sourceNav").hidden=!at.encoder;let i=V("#mini");i.classList.toggle("pair",!!at.encoder),i.setAttribute("aria-label",at.encoder?"Minimap. Encoder above, cross-attention between stacks and decoder below. Enter opens the flight map.":"Minimap. Choose a location in the decoder. Enter opens the flight map."),Y4(),rd(),!V("aside").hidden&&V("#compare")&&i5(),!V("aside").hidden&&V("#layer")&&Br(at,On,V("#layer").selectedIndex,Math.min(at.tokens.length-1,V("#token").selectedIndex),V("#head").selectedIndex,V("#section").value,["Encoder","Cross-attention"].includes(V("#section").value)&&zn?{query:zn.q,key:zn.k,channel:V("#channel").selectedIndex}:V("#section").value==="Output"?{rank:V("#candidate").selectedIndex,channel:V("#channel").selectedIndex}:["Feed-forward","Encoder MLP","Source input"].includes(V("#section").value)?{query:V("#sourceToken").selectedIndex,channel:V("#channel").selectedIndex,index:V("#channel").selectedIndex,neuron:V("#neuron").selectedIndex}:V("#section").value==="Quantization"?{scalar:V("#scalar").selectedIndex-1,bit:Number(V("#bits")?.dataset.bit??-1)}:["Encoder norm","Normalization"].includes(V("#section").value)?{query:V("#sourceToken").selectedIndex,site:V("#normSite").selectedIndex,channel:V("#channel").selectedIndex}:["Input","Residual"].includes(V("#section").value)?V("#channel").selectedIndex:-1),Cc()}function Hp(){return nr==="Last query"||nr==="Auto"&&at.tokens.length>8}function K4(){for(let n of["mask","attention"])V("#deck-"+n).value=at.cfg[n];yt.scope(Hp()?at.tokens.length-1:-1),V("#focusMask").value=at.cfg.mask,V("#rowScope").value=Hp()?"Last query":"All queries",V("#rowScope").title=nr==="Auto"?"Auto shows the last query above eight tokens":nr,V("#beamScope")&&(V("#beamScope").value=nr),Cc()}function Z4(n){nr=n.target.value,K4()}function Cc(){if(Ke&&at.encoder){V("#meta").textContent="Block "+($e+1)+" / "+at.encoder.tokens.length+" source \xB7 "+at.tokens.length+" target";return}let n=at.tokens.length,t=Zn[jt][0],e=n===1?" token":" tokens";V("#meta").textContent=Je>=0||je?"Block "+((je?$e:Je)+1)+" / "+at.cfg.attention+" \xB7 "+n+e:jt?([3,5,6,7,10].includes(jt)?"Block "+($e+1):"Decoder")+" / "+t+" \xB7 "+n+e:at.encoder?"3 + 3 blocks \xB7 "+at.encoder.tokens.length+" source \xB7 "+n+" target":"3 layers \xB7 4 heads \xB7 "+n+" tokens \xB7 "+gi.length+" entries",Hp()&&(Je>=0||!jt)&&(V("#meta").textContent+=" \xB7 Q"+n),at.lesson.steps>0&&(V("#meta").textContent+=" \xB7 "+at.lesson.steps+" SGD")}var As=!1;function Ps(n=!0){V("#tip").hidden=!0,n!==As&&(As=n,document.body.classList.toggle("free-camera",n))}var Je=-1,os=-1;function Wr(n){os=n,yt.selectEdge(Je,n),V("#headbar").querySelectorAll("button:not(#scoreEnter)").forEach((t,e)=>t.setAttribute("aria-pressed",String(e-1===n)))}for(let n=-1;n<4;n++){let t=document.createElement("button");t.textContent=n<0?"All":"H"+(n+1),t.style.setProperty("--tone",Pi[n]||"#d4e3fa"),t.setAttribute("aria-label",n<0?"All heads":"Isolate head "+(n+1)),t.onclick=()=>Wr(n===os?-1:n),V("#headbar").append(t)}var jn=e2(yt.selectChannel),Zp=(n,t,e,i)=>{Br(at,On,n,e,t,"Attention",i),V("#scoreNote")?.scrollIntoView({block:"center",behavior:"instant"})},ln=y2(yt.selectEdge,n=>{let t=$e,e=n?Math.max(0,os):ln.state().head;ke(4,!1,Ot(-8+t*7,.5,0),null,n?"scores":null),n?ln.choose(e,-1,-1):Wr(e),history.pushState(null,"","#flight/"+(n?"scores":"4")+"/"+(t+1))},Zp,yt.previewScore);function Br(n,t,e,i,s,r,o=-1){A4(n,t,e,i,s,r,o,(a,l,c,h)=>{if(je){if(a==null)return;a!==$e&&(ke(4,!1,Ot(-8+a*7,.5,0),null,"scores"),history.replaceState(null,"","#flight/scores/"+(a+1))),ln.choose(l,c,h)}else a==null?yt.selectEdge(Je,os):(Je>=0&&Je!==a&&(ke(4,!1,Ot(-8+a*7,5.43,0),null,xn?"matrix":null),history.replaceState(null,"",(xn?"#flight/matrix/":"#flight/4/")+(a+1))),yt.selectEdge(a,l,c,h))},(a,l)=>on?ss.match(a,l):yt.outline(a,l),(a,l,c,h,f)=>{if(f&&f!==(jt===1?"Input":Zn[jt][0])){yt.selectChannel();return}a!=null&&[3,5,6,7,10].includes(jt)&&$e!==a&&(ke(jt,!1,Ot(-9.6+a*7,0,0)),history.replaceState(null,"","#flight/"+jt+"/"+(a+1))),jt===1&&f==="Input"?Ha(l,c):jt===3&&f==="Normalization"?jn.match(l,c,h):yt.selectChannel(l,c,h)},sd,(a,l,c,h,f)=>{if(!n.encoder||!Ke)return;let u=a?"cross":"encoder";(Ke!==u||l!==$e)&&Di(u,!1,l,!0),Vo(c,h,f)})}var $e=0,Ke=null,zn=null,Vr=-1,Hr=0;function nd(){return at.tokens[Vr]?Vr:at.tokens.length-1}function j4(){return D2(innerWidth,innerHeight,at.tokens.length,Mn)}function J4(n){let{position:t,offset:e}=j4();yt.fly(t,e,n)}function $u(n){if(Ee||be.active()||he!==null)return;let t=Math.max(-1,Math.min(at.tokens.length-1,n));ke(2,!1,null,null,t),history.replaceState(null,"",t<0?"#flight/2":"#flight/2/dial?view=1&q="+(1+t)+"&position="+He.position)}function E9(n){let t=document.createElement("select");t.id="dialToken",t.setAttribute("aria-label","Focus position dial"),t.add(new Option("All dials")),at.tokens.forEach((e,i)=>t.add(new Option(1+i+" \xB7 "+e))),t.selectedIndex=1+Mn,t.onchange=()=>$u(t.selectedIndex-1),n.append(t)}function $4(){return A2(innerWidth,innerHeight,at.tokens.length,nd(),Pn==="zoom")}function id(n){let{position:t,offset:e}=$4();yt.fly(t,e,n)}function Q4(n){Ee||be.active()||(he!==null&&Li(),ke(1,!1,null,null,n),history.pushState(null,"","#flight/1"+(n?"/"+n:"")))}function Ha(n,t){Vr=n<at.tokens.length?n:-1,Hr=t;let e=nd();if(yt.selectChannel(e,t),Pn&&yt.cell(e,t),V("#lane")){V("#lane").selectedIndex=e,V("#component").selectedIndex=t;let i=s=>s.toFixed(4);V("#sum").textContent="E "+i(at.embeddings[e][t])+" + P ("+i(at.offsets[e][t])+") = "+i(at.input[e][t])}}function A9(n){function t(l,c,h){let f=document.createElement("select");return f.id=l,f.setAttribute("aria-label",c),h.forEach(u=>f.add(new Option(u))),n.append(f),f}let e=t("inputView","Embedding view",["Bars","Tokens","Zoom"]),i=[null,"tokens","zoom"];e.selectedIndex=i.indexOf(Pn),e.onchange=()=>Q4(i[e.selectedIndex]);let s=t("lane","Input token",at.tokens.map((l,c)=>c+1+" \xB7 "+l)),r=t("component","Embedding channel",Array.from({length:16},(l,c)=>"Ch "+(c+1))),o=document.createElement("output");o.id="sum",n.append(o),s.onchange=r.onchange=()=>{Ha(s.selectedIndex,r.selectedIndex),Pn==="zoom"&&(Ps(!1),id(!1))},Ha(Vr,Hr);let a=t("embeddingMode","Position encoding",["RoPE","Sinusoidal","None"]);a.value=at.cfg.position,a.onchange=()=>{He.position=a.value,En(),V("#phase").textContent="Embedding \xB7 "+He.position}}function sd(n){he!==null&&Li(),ir.value.trim()!==Oo&&En();let t=at.lesson;Rs(),Xp.change(at,n),yt.build(at),Kp(),Cc(),rd(),V("#readout").hidden=!0,V("#phase").textContent=n==="step"?"Loss "+t.before.toFixed(3)+" \u2192 "+at.lesson.before.toFixed(3):n==="reset"?He.checkpoint+" weights restored":"Target \u201C"+at.vocab[at.lesson.target]+"\u201D \xB7 "+at.lesson.method}function rd(){let n={1:["position","RoPE","Sinusoidal","None"],2:["position","RoPE","Sinusoidal","None"],3:["norm","RMSNorm","LayerNorm"],5:["layout","Dense","Paged"],7:["mlp","SwiGLU","MoE"],10:["precision","FP32","FP8","INT8","INT4"]},t=V("#gatebar");if(Ke&&at.encoder&&!Ee){t.hidden=!1,z9(t);return}let e=n[jt];if(jt===9&&!Ee){t.hidden=!1,au(t,at,sd);return}if(t.hidden=!e||!!Ee,t.hidden&&jt!==3)return;t.replaceChildren(),jt===1&&A9(t);let[i,...s]=e;if(jt===5)for(let[r,o,a]of[["attention","KV grouping",["MHA","GQA","MQA","MLA"]],["precision","KV precision",["FP32","FP8","INT8","INT4"]]]){let l=document.createElement("select");l.id="vault-"+r,l.setAttribute("aria-label",o),a.forEach(c=>l.add(new Option(c))),l.value=at.cfg[r],l.onchange=()=>{He[r]=l.value,En(),V("#phase").textContent=He[r]+" active"},t.append(l)}for(let r of s){let o=document.createElement("button");o.type="button",o.textContent=r,o.setAttribute("aria-pressed",String(at.cfg[i]===r)),o.onclick=()=>{He[i]=r,En(),V("#readout").hidden=!0,V("#phase").textContent=r==="None"?"Position disabled":r+" active",t.querySelectorAll("button").forEach(a=>a.setAttribute("aria-pressed",String(a.textContent===r)))},t.append(o)}jt===2&&E9(t),jt===3&&jn.mount(t,at)}var C9=[null,[-7,8,6],[-7,3,8],[-7,4,10],[-10,3.05,5.65],[-2,1,7],[-3,4,9],[-5,7,9],[13.75,6.2,10.5],[-2,1,8],[-2,1,6]],Tc=null,Mc,ss=U2({fly:({target:n,offset:t},e)=>{Ps(!1),yt.fly(Ot(...n),Ot(...t),e)},inspect:n=>Br(at,On,2,at.tokens.length-1,0,"Output",n),outline:yt.outline});function ke(n,t=!1,e=null,i=null,s=null){yt.cell(),Pn=n===1&&!Ee&&(s==="zoom"||s==="tokens")?s:null,document.body.classList.toggle("token-view",!!Pn),on=n===8&&s==="logits",je=n===4&&!Ee&&s==="scores",Mn=n===2&&!Ee&&Number.isInteger(s)?Math.max(-1,Math.min(s,at.tokens.length-1)):-1,xn=n===4&&!Ee&&s==="matrix",V("#maskZoom").setAttribute("aria-pressed",String(xn)),V("#maskZoom").textContent=xn?"Arcs":"Matrix",V("#maskZoom").title=xn?"Show attention beams \xB7 Z":"Zoom in on the softmax matrix \xB7 Z",Ke=on||Pn||je||xn||n===2?null:s,V("#projector").hidden=V("#focusTerm").hidden=!on,document.body.classList.toggle("projecting",on);let r=V("#project");r.title=on?"Show probability skyline":"Inspect the projection wall",r.textContent=on?"Skyline":"Logits",Ke||(zn=null),Ii(),jt===3&&n!==3&&(jn.reset(),yt.selectChannel()),Tc&&n===3&&jn.reset(),jt=n,Ee||yt.dock(null,t),n!==1&&(Vr>=0||Hr!==0)&&(Vr=-1,Hr=0,yt.selectChannel()),Ps(!1),yt.outline(),V("#prediction").hidden=n!==8||!!Ee;let o=n===4&&!je&&!Ee&&(e?.z??0)>-4,a=Math.max(0,Math.min(2,Math.floor(((e?.x??Zn[n][1])+10)/7)));Je=o?a:-1,V("#headbar").hidden=Je<0,je||Wr(-1),ln.load(je?at:null,a),yt.expand(Je,t,xn),$e=a;let l=!Pn&&!Ee&&[1,2,3,5,6,7,9,10].includes(n);if(yt.gates(je?14:on?13:Ke?Ke==="cross"?12:11:l||o?n:0,a,t,xn),l&&n===1){let u=innerWidth/innerHeight;e=Ot(-13.48,2.82,0),i=(u<.76?Ot(-11.8,1.64,.92):Ot(-12.56,2.46,3.76)).multiplyScalar(Math.max(1,1.03/u,Math.min(1.41,720/innerHeight)))}else if(l&&n===6)e=Ot(-7.9+7*a,-1.35,7.63),i=Ot(-4.5,6.9,14.3).multiplyScalar(Math.max(1,1.02*innerHeight/innerWidth,Math.min(1.3,720/innerHeight)));else if(l&&n===9)e=Ot(2.65,-2.15,7.45),i=Ot(-2.62,8.17,15.12).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,732/innerHeight)));else if(l&&n===10)e=Ot(-3.5+a*7,-1.34,7.94),i=Ot(-3.55,4.52,12.44).multiplyScalar(Math.max(1,1.1*innerHeight/innerWidth,Math.min(1.36,720/innerHeight)));else if(l&&n===5)e=Ot(-8+a*7,-1.33,7.54),i=Ot(-3.28,1.68,13.64).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,714/innerHeight)));else if(l&&n===7)e=Ot(-4.7+a*7,5.86+1.37,0),i=Ot(-3.25,9.25,14.05).multiplyScalar(Math.max(1,.94*innerHeight/innerWidth));else if(l&&n===3)({position:e,offset:i}=t2(a,innerWidth,innerHeight));else if(l){let d=innerWidth/innerHeight;e=Ot(-10.75,at.tokens.length>6?4.74:4.02,0),i=d<.8?Ot(-10,1.5,.9).multiplyScalar(1.15/d):Ot(-9.65,2.27,3.48).multiplyScalar(Math.max(1,.99/d))}if(rd(),je&&({position:e,offset:i}=u2(a,innerWidth,innerHeight)),o&&({position:e,offset:i,box:B4}=(xn?Jm:Fh)(at.tokens.length,a,innerWidth,innerHeight),he===null&&(V("#readout").hidden=!0)),ss.load(on?at:null),Pn&&({position:e,offset:i}=$4()),Mn>=0&&({position:e,offset:i}=j4()),n===8&&!e){let u=on?ss.pose():Q2(innerWidth,innerHeight);e=Ot(...u.target),i=Ot(...u.offset)}!n&&at.encoder&&!e&&({position:e,offset:i}=Aa(innerWidth,innerHeight)),!n&&!e&&(e=Ot(...So(innerWidth,innerHeight).target));let c=gi.filter(u=>u.stage===n).length;V("#browse").textContent=Si[n]+" \xB7 "+c+" \u2197",V("#browse").dataset.short=c+" \u2197";let[h,f]=Zn[n];if(document.body.classList.toggle("detail-view",!!n),V("#crumb").textContent=je?"Softmax":on?"Unembedding":n?h:at.encoder?"Encoder\u2013decoder":"Decoder stack",Cc(),R9.select(n),e??=Ot(f,n===5?-2:n>=9?-3.6:n===4?5.43:n===8?1:-.25,n>=9?4:n===5||n===6?3.55:0),i??=n?Ot(...C9[n]).multiplyScalar(innerWidth<700?1.5:1):null,Tc){Mc={position:e,offset:i};let u=t3(yt,at,Tc,i,be.reading());u&&({position:e,offset:i}=u)}yt.fly(e,i,t)}var R9=e1(V("#map"),V("#hud"),Zn,gi,as);function jp(){if(Je<0||Ee||be.active()||he!==null||!V("aside").hidden)return;let n=os;ke(4,!1,Ot(-8+Je*7,.5,0),null,xn?null:"matrix"),Wr(n),history.pushState(null,"","#flight/"+(xn?"matrix":"4")+"/"+(Je+1))}V("#maskZoom").onclick=jp;function t5(n){Ps(),Ii(),yt.interrupt();let t=yt.controls.target;yt.camera.position.sub(t).multiplyScalar(n).add(t),yt.controls.update()}var is=null,Gp;function od(n=!0){if(is&&(is.end(),is=null,document.body.classList.remove("mapping"),V("#crumb").setAttribute("aria-expanded","false"),n)){let t=Ke?Ke==="cross"?12:11:[1,2,3,4,5,6,7,9,10].includes(jt)?jt:0;je&&ln.load(at,$e),yt.gates(Pn?0:je?14:on?13:t,$e,!1,xn),yt.expand(Je,!1,xn),yt.fly(Gp.target,Gp.offset),V("#crumb").focus({preventScroll:!0})}}function e5(){if(is){Qe();return}Ee&&(Qe(),ke(jt,!0)),On("Flight map","");let n=yt.controls.target.clone();Gp={target:n,offset:yt.camera.position.clone().sub(n)},document.body.classList.add("mapping"),V("#crumb").setAttribute("aria-expanded","true"),yt.gates(0),yt.expand(-1),yt.selectEdge(),is=c3({stages:Zn,entries:gi,world:yt,block:$e,current:Ke??jt,dual:!!at.encoder,leave:Qe,library:Rc,visit(t){od(!1),location.hash!==t&&history.pushState(null,"",t),Ga()}})}V("#crumb").onclick=e5;var Cs=null;function On(n,t,e=!1,i=!1){Cs=null,Ur.toggle(!1),ln.review.freeze(),od(),ii=null,yt.selectChannel(),yt.outline(),je||yt.selectEdge(Je,os),e||Ii(),i||be.end(),V("aside").hidden=!1,V("#heading").textContent=n,V("#content").innerHTML=t,V("aside").scrollTop=0}function Qe(){let n=!!Cs;Cs=null,od(),ii=null,yt.highlight(null),jt===1&&!Ee?Ha(Vr,Hr):jt===3&&!Ee?jn.choose():yt.selectChannel(),yt.outline(),je?ln.load(at,$e):yt.selectEdge(Je,os),be.end(),V("aside").hidden=!0,n&&V(he!==null?"#hold":"#help").focus({preventScroll:!0}),on&&ss.refresh(),Ee&&(Ee=null,yt.highlight(null),history.replaceState(null,"","#flight/"+jt))}function n5(){be.reading()?be.back():Qe()}V("#close").onclick=n5;V("#home").onclick=()=>as(0);V("#sourceNav").onclick=()=>Di(Ke==="encoder"?"cross":"encoder",!1,Ke?$e:1);V("#plus").onclick=()=>t5(.77);V("#minus").onclick=()=>t5(1.3);function Jp(){if(Cs)return Qe();he!==null&&yn===null&&rs(),On("Flight guide",'<div id="guide"></div>',!0),Cs=Qm(V("#guide"),{model:at,block:$e,total:gi.length,stages:Zn,held:he!==null,back:Qe,visit(n){if(Qe(),n==="resume"){he!==null&&yn!==null&&rs();return}if(n==="ride")return Qu();if(n==="tour"){V("#route").selectedIndex=0,V("#tour").click();return}if(n==="atlas")return Rc();he!==null&&(Li(),Rs(),V("#readout").hidden=!0,V("#phase").textContent="\u25CF  Ready for input");let t="#flight/"+n;location.hash!==t&&history.pushState(null,"",t),Ga()}})}V("#help").onclick=Jp;function i5(){let n=Xp.attach(Xh(Oo,{...He,checkpoint:He.checkpoint==="Trained"?"Initial":"Trained"}));e3(On,at,n,{change(t){He.checkpoint=t,En(),V("#phase").textContent=t+" weights"},example(t){ir.value=t,qp.settle(),En(),V("#phase").textContent=He.checkpoint+" weights"},inspect(t){Br(at,On,2,at.tokens.length-1,0,"Output",t)},highlight:yt.outline})}function s5(){he!==null&&Li(),Rs(),V("#readout").hidden=!0,V("#phase").textContent=He.checkpoint+" weights",as(8),En(),i5()}V("#contrast").onclick=s5;V("#project").onclick=()=>{on?as(8):(Qe(),ke(8,!1,null,null,"logits"),history.pushState(null,"","#flight/8/logits"))};V("#settings").onclick=()=>{On("Model settings",'<button id="compareLink">Compare initial and trained weights \u2197</button>'+Object.entries(_s).map(([n,t])=>"<label>"+(n==="layout"?"KV LAYOUT":n==="precision"?"KV PRECISION":n.toUpperCase())+'<select id="'+n+'">'+t.map(e=>"<option "+(e===He[n]?"selected":"")+">"+e+"</option>").join("")+"</select></label>").join("")+'<label>ATTENTION BEAMS<select id="beamScope"><option>Auto</option><option>All queries</option><option>Last query</option></select></label><label>RENDERING<select id="quality"><option>Auto</option><option>Performance</option><option>Cinematic</option></select></label><div id="sourceForm" hidden><label>Source<input id="sourceText" maxlength="180" aria-label="Source sequence"></label><button id="applySource">Encode source</button><button id="bridge">Cross-attention</button></div><p id="bytes"></p><button id="vault">View KV cache \u2197</button><p>Trained uses 76 short sentences. Initial uses the starting weights. Extra projections for encoder, cross-attention, MLA and MoE keep their initial values. Training updates the output matrix separately for each checkpoint in this tab. The last 16 tokens are used. MLA demonstrates low-rank KV projection. MoE uses top-1 routing. Auto shows the last query\u2019s beams above eight tokens. Window masks include the current token. Sink masks also keep the first key in view. The vault retains every key for inspection.</p>'),V("#compareLink").onclick=s5,V("#beamScope").value=nr,V("#beamScope").onchange=Z4,V("#quality").value=C4,V("#quality").onchange=n=>yt.quality(C4=n.target.value),V("#sourceForm").hidden=!at.encoder,V("#sourceText").value=He.source,V("#applySource").onclick=()=>{He.source=V("#sourceText").value,En(),Di("encoder")},V("#bridge").onclick=()=>Di("cross"),V("#vault").onclick=()=>as(5),Y4(),document.querySelectorAll("#content select:not(#quality, #beamScope)").forEach(n=>n.onchange=()=>{if(He[n.id]=n.value,n.id==="architecture"){V("#sourceForm").hidden=He.architecture==="Decoder",Li(),En(),ke(0),history.replaceState(null,"",at.encoder?"#flight/dual":"#flight/0");return}he!==null?ad():(En(),V("#readout").hidden=!0,V("#phase").textContent="\u25CF  Ready for input")})};V("#loop").onclick=()=>{V("#loop").setAttribute("aria-pressed",String(Va=!Va))};function ad(n){ln.review.clear(),(ii||!V("aside").hidden&&(V("#sampleDetail")||V("#compare")))&&Qe(),Rs(),ns=null,V("#readout").disabled=!1,V("#readout").title="Pause and inspect the active tensor",be.end(),Or=8e3,yn=null,En(n||at),V("#readout").hidden=!1,V("#readout").textContent=at.tokens.join("  \xB7  "),he=performance.now(),V("#scrub").hidden=!1,V("#hold").hidden=!1,V("#hold").textContent="\u2161",V("#run").textContent="Stop"}function Li(){(ii||!V("aside").hidden&&(V("#sampleDetail")||V("#compare")))&&Qe(),Kn&&(Kn=!1,cn.elapsed=Mo,cn.started=performance.now()-Mo,V("#readout").hidden=!0),ns=null,V("#readout").disabled=!0,V("#readout").title="",Ii(),yn=null,he=null,V("#scrub").hidden=!0,V("#hold").hidden=!0,V("#run").innerHTML='<i data-icon="play"></i>Run',U4()}V("form").onsubmit=n=>{n.preventDefault(),he===null?ad():(Li(),Rs(),V("#readout").hidden=!0,V("#phase").textContent="Stopped")};function P9(n,t,e){let i=n.label.includes("Weighted values")||n.label.includes("Q \xB7 ")?Math.floor(e/4):0;if(Ke){let s=Ke==="encoder"&&!n.source?0:t;Vo(s,i,-1)}else if(jt===4){let s=at.layers[n.layer].rows[t].heads[i];yt.selectEdge(n.layer,i,t,s.weights.indexOf(Math.max(...s.weights)))}else jt===8?yt.outline(n.values.length?-1:at.ranking.findIndex(s=>s.token===at.vocab[e])):[1,3,5,6,7].includes(jt)&&yt.selectChannel(t,jt===5?i:e,jt===3?n.site:-1)}var be=_4({model:()=>at,reset(){Qe(),Li(),En(void 0,!0),Rs(),V("#phase").textContent="\u25CF  Ready for input"},openTensor(n,t){let e=Qf((i,s)=>On("Tour tensor",s,!0,!0),n,t,void 0,P9);return V("#resumeSignal").textContent="\u25B6 Resume tour",V("#resumeSignal").focus({preventScroll:!0}),e},closeTensor(){yt.selectChannel(),yt.outline(),V("aside").hidden=!0,V("#content").replaceChildren()},fly(n){Tc=n;let{stage:t,block:e,view:i,key:s}=n,r=(e??1)-1;if(i==="encoder"||i==="cross")zn=null,Di(i,!1,r,!0),Vo(i==="encoder"?0:-1,0,s);else{if(i==="source"){let o=innerWidth/innerHeight<.76;ke(0,!1,Ot(-1,3,-11),o?Ot(-43,29,4):Ot(-21,23,26)),V("#crumb").textContent="Encoder"}else ke(t,!1,e?Ot(-9.6+7*r,1,0):null);t===4&&(Wr(0),yt.selectEdge(r,0,at.tokens.length-1,s)),history.replaceState(null,"","#flight/"+(i==="source"?"dual":t)+(e?"/"+e:""))}V("#meta").textContent=(i==="source"||i==="encoder"?"Encoder / ":"Decoder / ")+(e?"Block "+e+" / ":"")+(i==="cross"?"Cross-attention":i==="encoder"?"Self-attention":i==="source"?"Input":Zn[t][0]),Tc=null},release(){Mc&&!As&&yt.fly(Mc.position,Mc.offset),Mc=null,Cc()},complete(){X4()}});function I9(n){if(ii||he!==null&&!Kn){Yp(n);return}if(Ee&&V(".neighbors")){let t=V(".neighbors").querySelectorAll("a");history.pushState(null,"",t[n<0?0:1].hash),Ga();return}be.active()?be.step(n):as((jt+n+Zn.length)%Zn.length)}function L9(n,t,e){Qe();let i=Math.min(2,Math.max(0,Math.floor((n+10)/7)));if(at.encoder&&e){Di(e,!1,i);return}let s=n<-11?1:n<-10?2:n>11?8:n+9.6-7*i<3.4?t>3?5:4:7;ke(s,!1,Ot(n,s===5?-1.8:.3,t),Ot(-4,5,11)),history.pushState(null,"","#flight/"+s+"/"+(i+1))}var D9=y4(yt,{home:()=>as(0),inspect:()=>V("#inspect").click(),close:()=>Ur.active()?Ur.toggle(!1):n5(),focus:()=>Ur.toggle(),tour:()=>V("#tour").click(),step:I9,map:e5,board:()=>is??Cs,tile:(n,t,e)=>{if(e&&!jt&&!Ke&&!Ee&&!be.active()&&he===null)return Jp();if(e&&Je>=0)return jp();if(!(e&&jt!==3)){if(je)ln.step(n,t);else if(on)ss.step(n,t);else if(jt===3&&!Ee&&!be.active()&&he===null)jn.step(n,t,e);else if(jt===2&&!Ee&&!be.active()&&he===null){let i=at.tokens.length;n?$u(Mn<0?n>0?0:i-1:(Mn+n+i)%i):t&&$u(Mn<0?i-1:-1)}else if(jt===1&&!Ee&&!be.active()&&he===null){let i=Math.max(0,Math.min(at.tokens.length-1,nd()+n));Ha(i,(Hr-t+16)%16),Pn==="zoom"&&n&&(Ps(!1),id(!1))}}},jump:L9});V("#phase").textContent="\u25CF  Ready for input";window.onresize=()=>{if(yt.resize(),V("#tip").hidden=!0,is)is.view();else if(be.active())be.refocus();else{if(Rn.active()||As)return;if(Ee)o5(Ee);else if(at.encoder&&Ke)Di(Ke,!1,$e,!0,!1);else if(je)ke(4,!1,Ot(-8+$e*7,.5,0),null,"scores");else if(Je>=0){let n=os;ke(4,!1,Ot(-8+Je*7,5.43,0),null,xn?"matrix":null),Wr(n)}else[3,5,6,7,10].includes(jt)?ke(jt,!1,Ot(-9.6+$e*7,0,0)):on?ke(8,!1,null,null,"logits"):Pn?ke(1,!1,null,null,Pn):Mn>=0?ke(2,!1,null,null,Mn):ke(jt)}};var qu=!1,Yu=!1,I4=0,kr=null,Ku=0;function $p(){kr=null,Ku=0,V("#fps").textContent=""}document.addEventListener("visibilitychange",$p);var k9=V("#progress div"),Zu=V("#scrub"),L4=V("#labels"),Bo=null,zr=null,zp=0,Sc=!1;function ju(n){n=Math.max(n,zr);let t=n-zr;return he!==null&&yn===null&&(he+=Math.min(t,Math.max(0,n-he))),cn&&!Kn&&(cn.started+=Math.min(t,Math.max(0,n-cn.started))),be.delay(t),ln.review.freeze(),yt.delayView(t),zr=n,n}var r5=V("#world");r5.addEventListener("webglcontextlost",n=>{n.preventDefault(),Bo===null&&(Bo=zr??performance.now(),zr=Bo,yt.release(),V("#boot").firstChild.textContent="Restoring the 3D view\u2026 ",V("#boot").hidden=!1,$p())});r5.addEventListener("webglcontextrestored",()=>{Bo!==null&&(ju(performance.now()),yt.recover(),Sc=!0,Bo=null,qu=Yu=!1)});var F9=$2(yt.camera,n=>{n==="decoder"?as(4):Di(n)}),D4=-1,k4=-1;function Wp(n){if(Bo!==null){requestAnimationFrame(Wp);return}Sc?n=ju(n):zp>0&&(n=Math.max(n,zr),n-zr>100&&ju(n-100),zp--),D9(n)&&(Ps(),Ii());let t=be.tick(n),e=t?(t.x+14)/28:null,i=t?.step.source;Kn?(cn.elapsed=Bp(n),Va?cn.elapsed>=Mo&&ad(at):Li()):cn&&(cn.elapsed=Math.max(0,n-cn.started)),he!==null&&td();let s=he===null?0:Un.prefill,r=Bp(n);if(Rn.active()?Rn.update(r,Or,s,at.encoder?.tokens.length):document.body.classList.contains("riding")&&Ii(),he!==null&&!Kn){t=Un.trace(r),t.follow=Rn.active(),G4(Un,t.step),i=t.step.source,e=(t.x+14)/28;let f=t.step.section==="Normalization"?V4(t.step):-1;if((f!==k4||ns?.step!==t.step||V("#phase").textContent!==t.step.label)&&(V("#phase").textContent=t.step.label,V("#readout").toggleAttribute("data-writing",t.step.section==="KV cache"),k4=f,V("#readout").toggleAttribute("data-norm",f>=0),V("#readout").textContent=f<0?t.step.readout:f3(at,t.step,f)),t.step.section==="KV cache"){let u=G2(t,at);V("#readout").textContent!==u&&(V("#readout").textContent=u)}if(je&&t.step.transfer==="self"&&t.step.layer===$e){let{head:u,query:d}=ln.state(),m="H"+(u+1)+" \xB7 Q"+(d+1)+" \xB7 "+(d<t.step.skip?"Cached query":Uh(t.phase));V("#readout").textContent!==m&&(V("#readout").textContent=m)}ns=t,ii&&ii(t,Un.steps,at),t.done&&(t=null,X4(n,Va),Rn.active()&&(Ii(),as(Va?0:8)),Va?(Kn=!0,e=null,he=n,ns=null,V("#scrub").hidden=!0,V("#readout").disabled=!0,V("#readout").title="",V("#readout").textContent="Returning \u201C"+cn.token+"\u201D to the input"):Li())}let o=Kn?1-cn.elapsed/Mo:he!==null?Math.max(0,r/(Or+s)):e,a=Math.min(1,Math.max(0,o??0));if(a!==D4&&(D4=a,k9.style.transform="scaleX("+a+")",he!==null)){let f=Math.min(999,Math.round(a*1e3));(yn!==null||Zu.matches(":hover,:focus")||Math.abs(f-Zu.valueAsNumber)>=10)&&(Zu.value=f)}ln.review.tick(n,je&&!be.active()&&he===null),Ur.status(he!==null||be.active()||ln.review.active(),ln.review.active()?ln.review.paused():be.active()?be.paused():yn!==null,Rn.active()),yt.compose(!V("aside").hidden&&!Ee&&!be.reading(),n,!1,he!==null&&!Ur.active()&&!Rn.active()&&!As&&!is&&!Ee,!!Cs,Je>=0&&!As&&!is&&!Rn.active()&&!be.active()?at.tokens.length:0);let l=yt.frame(n,e,i?-11:0,t,cn),c=!Ur.active()&&!Ee&&(!cn||cn.elapsed>3700)&&!be.active()&&he===null&&V("aside").hidden&&jt===0&&!Ke;F9(c&&!!at.encoder&&!As&&!is);let h=c&&!at.encoder;if(L4.hidden===h&&(L4.hidden=!h),h&&V9(),!Ee&&he===null&&V("aside").hidden&&!be.active()&&n-I4>125){I4=n;let{x:f,y:u,z:d}=yt.camera.position,m=gi.find(({point:[g,x,p]})=>(f-g)**2+(u-x)**2+(d-p)**2<.055);m&&(location.hash="node/"+m.id)}if(!qu&&Yu?(V("#boot").hidden=!0,Sc||(V("#fps").title="First frame \xB7 "+Math.round(performance.now())+" ms after navigation"),Sc&&(n=ju(performance.now()),zp=4),Sc=!1,qu=!0):Yu||(Yu=!0),zr=n,!l)(kr!==null||V("#fps").textContent!=="Still")&&($p(),V("#fps").textContent="Still");else if(qu&&!document.hidden){let f=performance.now();if(kr===null)V("#fps").textContent==="Still"&&(V("#fps").textContent=""),kr=f;else if(f>kr&&(Ku++,f-kr>=1200)){let u=Ku*1e3/(f-kr);V("#fps").textContent=(u<1?"<1":Math.round(u))+" FPS",kr=f,Ku=0}}requestAnimationFrame(Wp)}var{open:N9,search:Rc}=v3(gi,Zn,{close:Qe,panel:On,highlight:yt.highlight});function o5(n,t=!1){let e=b3(n,innerWidth,innerHeight);yt.dock(n,t),yt.fly(Ot(...e.target),Ot(...e.offset),t),yt.highlight(n)}var U9={"encoder-decoder":["architecture","Encoder\u2013decoder"],"decoder-only":["architecture","Decoder"],"cross-attention":["architecture","Encoder\u2013decoder"],"scaled-dot-product-mha":["attention","MHA"],gqa:["attention","GQA"],mqa:["attention","MQA"],mla:["attention","MLA"],"sliding-window":["mask","Window 4"],"attention-sinks":["mask","Sink + 2"],streamingllm:["mask","Sink + 2"],rope:["position","RoPE"],nope:["position","None"],sinusoidal:["position","Sinusoidal"],"sinusoidal-position":["position","Sinusoidal"],rmsnorm:["norm","RMSNorm"],layernorm:["norm","LayerNorm"],swiglu:["mlp","SwiGLU"],fp8:["precision","FP8"],"grad-clipping":["training","Clip 1.0"],"label-smoothing":["training","Smooth 0.1"],"switch-moe":["mlp","MoE"],pagedattention:["layout","Paged"]};function a5(n,t=!1){yt.compose(!1,performance.now(),t),Ee=n,ke(n.stage,t),o5(n,t);let{raw:e}=n;N9(n);let i=document.createElement("button");i.type="button",i.className="shareNode",i.textContent="Share view",i.onclick=c5.open,V("#nodeActions").append(i);let s=U9[e.slug||e.id];if(s){let[r,o]=s,a=document.createElement("button");a.className="primary try",a.textContent="Try "+o,a.onclick=()=>{if(r==="training"){as(9),sd({method:o});return}if(He[r]=o,En(),r==="architecture"&&e.id==="cross-attention")Di("cross");else{let l=r==="mask"?"#flight/4/"+(n.bank+1):ip(n);history.pushState(null,"",l),Ga()}V("#phase").textContent=o+" active"},V("#nodeActions").append(a)}}function as(n){Qe(),ke(n);let t="#flight/"+(!n&&at.encoder?"dual":n);location.hash!==t&&history.pushState(null,"",t)}function Vo(n,t,e){let s=ts(at,Ke==="cross",$e,n,t,e);zn=s,yt.selectSource(s.q,s.h,s.k),V("#sourceLane")&&(V("#sourceLane").selectedIndex=s.q,V("#sourceHead").selectedIndex=s.h,V("#sourceLayer").selectedIndex=$e,V("#sourceKey").selectedIndex=s.k)}function z9(n){n.replaceChildren();let t=Ke==="cross";function e(l,c,h){let f=document.createElement("select");return f.id=l,f.setAttribute("aria-label",c),h.forEach(u=>f.add(new Option(u))),n.append(f),f}let i=e("sourceLayer","Attention block",["Block 1","Block 2","Block 3"]),s=e("sourceHead","Attention head",["H1","H2","H3","H4"]),r=l=>(c,h)=>l+(h+1)+" \xB7 "+c,o=e("sourceLane",t?"Target query":"Source query",(t?at:at.encoder).tokens.map(r("Q"))),a=e("sourceKey","Source key",at.encoder.tokens.map(r("K")));i.onchange=()=>Di(Ke,!1,i.selectedIndex),s.onchange=o.onchange=()=>Vo(o.selectedIndex,s.selectedIndex,-1),a.onchange=()=>Vo(o.selectedIndex,s.selectedIndex,a.selectedIndex),Vo(zn?.q??-1,zn?.h??0,zn?.k??-1)}function Di(n,t=!1,e=1,i=!1,s=!0){i||Qe(),Ke!==n&&(zn=null);let r=n==="encoder",o=innerWidth/innerHeight<.76,a=Math.max(1,1.219*innerHeight/innerWidth,Math.min(1.36,720/innerHeight));ke(r?0:4,t,Ot(-7.94+7*e,o?11.97:innerHeight<410?9.48:10.05,r?-11:-5.77),(o?Ot(-11.7,1.68,1.48):Ot(-12.99,2.5,3.28)).multiplyScalar(a),n),document.body.classList.add("detail-view"),V("#crumb").textContent=r?"Encoder":"Cross-attention",s&&history.replaceState(null,"","#flight/"+n+"/"+(e+1))}var c5=j2(()=>{let n=yt.camera.position.clone().sub(yt.controls.target);return{title:Ee?.raw.name??V("#crumb").textContent,cfg:{...He},scope:nr,scale:V("#heightScale").value,record:Ee?.id,stage:jt,entrance:Pn,projected:on,...on?ss.link():{},layer:$e,bridge:Ke,head:zn?.h??os,query:jt===2?Mn:zn?.q??Vr,key:zn?.k,scoring:je,matrix:xn,...je?ln.state():{},component:Hr,...jt===3?jn.link():{},text:ir.value,angle:[...yt.controls.target.toArray(),...n.toArray()]}});function Ga(n=!1){Cs=null;let t=location.hash,e=Z2(t),[i,s,r]=t.slice(1).split("?")[0].split("/");if(V("#snapshot").open&&c5.close(),od(!1),ii&&Qe(),be.end(),Ee=null,yt.highlight(null),V("aside").hidden=!0,e?(he!==null&&Li(),Ke=zn=null,Rs(),V("#readout").hidden=!0,V("#phase").textContent="\u25CF  Ready for input",V("#temperature").value=e.cfg.temperature,V("#heightScale").value=e.scale,Object.assign(He,e.cfg),nr=e.scope,e.text!==null&&(ir.value=e.text,qp.settle()),at&&at.heightScale!==e.scale&&(at=null),En(void 0,!0)):at||En(),i==="flight"&&s==="3"&&jn.reset(),O9(i,s,r,!!e||n,!!e),!!e&&(Ee||(Ke?Vo(e.query,Math.max(0,e.head),e.key):je?ln.load(at,$e,e):on?ss.remember(e):jt===4?Wr(e.head):jt===3?jn.choose(e.query,e.component,e.site):jt===2&&Mn>=0&&e.query>=0&&e.query!==Mn?(Mn=Math.min(e.query,at.tokens.length-1),J4(!0),rd()):jt===1&&(Ha(e.query,e.component),Pn==="zoom"&&id(!0))),e.angle)){let[o,a,l,c,h,f]=e.angle;yt.fly(Ot(o,a,l),Ot(c,h,f),!0),Ps()}}function O9(n,t,e,i,s){if(n==="flight"&&t==="1"&&["tokens","zoom"].includes(e))return ke(1,i,null,null,e);if(n==="flight"&&t==="2"&&e==="dial")return ke(2,i,null,null,at.tokens.length-1);if(n==="flight"&&(t==="scores"||t==="matrix")){let o=[1,2,3].includes(+e)?+e-1:0;return ke(4,i,Ot(-8+o*7,.5,0),null,t)}if(n==="flight"&&t==="8"&&e==="logits")return ke(8,i,null,null,"logits");if(n==="flight"&&["encoder","cross","dual"].includes(t)){at.encoder||(He.architecture="Encoder\u2013decoder",En()),t==="dual"?ke(0,i):Di(t,i,[1,2,3].includes(+e)?+e-1:1,!1,!s);return}let r=n==="node"&&gi.find(o=>o.id===t);if(r)a5(r,i);else if(n==="flight"&&[3,4,5,6,7,10].includes(+t)&&[1,2,3].includes(+e)){let o={3:-9.6,4:-8,5:-8,6:-7.6,7:-4.7,10:-3.5}[+t]+7*(e-1);ke(+t,i,Ot(o,+t==5?-2:.5,+t==5?3.6:0))}else ke(n==="flight"&&Zn[+t]?+t:0,i)}window.onhashchange=()=>Ga();V("#search").hidden=!1;V("#search").onclick=()=>Rc();V("#browse").onclick=()=>Rc(jt);var Fr,Ec,Nr,Ju=!1,Ac=new Set,Gr=V("#world"),F4=X2(V("#tip"),yt.camera);Gr.addEventListener("pointerdown",n=>{if(Ec=null,Ac.add(n.pointerId),Ju=Ac.size>1,Fr=[n.clientX,n.clientY],Ju||n.button!==0){Ju&&Ps(),Rn.active()&&Ii(),Nr=null;return}let t=he!==null&&yt.pick(n.clientX,n.clientY);Nr=t?.packet?t:null});Gr.addEventListener("wheel",()=>{Ps(),Rn.active()&&Ii()},{passive:!0});Gr.addEventListener("pointercancel",n=>{Ac.delete(n.pointerId),Nr=null});Gr.addEventListener("pointerup",n=>{Ac.delete(n.pointerId),!(Ju||n.button!==0)&&(!Fr||Math.hypot(n.clientX-Fr[0],n.clientY-Fr[1])>6||(Ec={x:n.clientX,y:n.clientY}))});Gr.addEventListener("click",()=>{if(!Ec)return;let{x:n,y:t}=Ec;Ec=null;let e=Nr&&Un?.steps.includes(Nr.packet.step)?Nr:yt.pick(n,t),i=gi[e?.entry];if(V("#tip").hidden=!0,Nr=null,e?.maskSwitch){Qe();let s=V("#deck-mask");s.value=He.mask==="Causal"?"Window 4":"Causal",s.dispatchEvent(new Event("change"));return}if(e?.receipt){W4();return}if(e?.packet){H4(e.token,e.packet);return}if(e&&!i){if(Qe(),je&&e.section==="Attention")return Zp(e.l,e.head,e.token,e.key);e.section==="Training"&&sd({target:e.key}),["Encoder","Cross-attention"].includes(e.section)&&!Ke&&Di(e.section==="Encoder"?"encoder":"cross",!1,e.l),Br(at,On,e.l,Math.min(at.tokens.length-1,e.token),e.head,e.caption==="KV cache"?"KV cache":e.section,e.section==="Output"?e.key?.rank!=null?e.key:e.rank:e.key);return}i&&(location.hash==="#node/"+i.id?a5(i):location.hash="node/"+i.id)});Gr.addEventListener("pointermove",n=>{Ac.has(n.pointerId)&&Fr&&Math.hypot(n.clientX-Fr[0],n.clientY-Fr[1])>6&&(Ps(),Fr=null,Nr=null,Rn.active()&&Ii());let t=!n.buttons&&yt.pick(n.clientX,n.clientY),e=gi[t?.entry];if(yt.highlight(e||Ee),V("aside").hidden&&(on&&(t?.rank??-1)<0?ss.highlight():yt.outline(t?.rank,t?.key?.channel)),Gr.style.cursor=t?"pointer":"",t){let i=t.receipt||t.maskSwitch?t.caption:t.section==="Output"?t.caption+" \xB7 logit "+at.ranking[t.rank].logit.toFixed(3):t.packet?t.caption+" \xB7 Freeze":e?e.raw.name:t.section==="Residual"&&t.caption?t.caption+" \xB7 B"+(t.l+1):(t.caption||t.section)+" \xB7 Inspect "+(t.section==="Input"||t.section==="Position"?"token "+(t.token+1):"block "+(t.l+1));F4(n,i,t.section==="Output"&&jt===8,xn?B4:t.box,xn||t.dial)}else F4(n,null)});Gr.onpointerleave=()=>{V("aside").hidden&&(on?ss.highlight():yt.outline()),V("#tip").hidden=!0,yt.highlight(Ee)};window.addEventListener("keydown",n=>{if(!(V("#snapshot").open||Ur.key(n))){if(n.key==="?"&&!n.target.matches("input,select,textarea")&&!n.altKey&&!n.metaKey&&!n.ctrlKey){n.preventDefault(),n.repeat||Jp();return}if(Cs&&n.key==="Escape")return Qe();if(je&&he===null&&!be.active()&&V("aside").hidden&&!n.target.matches("input,select,textarea")&&!n.ctrlKey&&!n.altKey&&!n.metaKey&&(n.key.toLowerCase()==="p"||n.key===" "&&ln.review.active()&&!n.target.matches("button,a"))){n.repeat||ln.review.toggle(),n.preventDefault();return}if(n.key.toLowerCase()==="z"&&(on||([1,2,3].includes(jt)||Je>=0)&&!Ee&&he===null)&&!be.active()&&V("aside").hidden&&!n.target.matches("input,select,textarea")&&!n.ctrlKey&&!n.metaKey&&!n.altKey){n.repeat||(on?V("#focusTerm").click():Je>=0?jp():jt===3?jn.step(0,0,!0):jt===2?$u(Mn<0?at.tokens.length-1:-1):Q4(Pn==="zoom"?"tokens":"zoom"));return}if(n.key==="Escape"){if(be.reading()){be.back();return}if(ii){Qe();return}Rn.active()&&(Ii(),ke(0)),Qe();return}n.target.matches("input,select,textarea")||(n.key.toLowerCase()==="r"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.repeat&&Qu(),n.key===" "&&be.active()&&!n.target.matches("button,a")&&(n.preventDefault(),be.pause()),n.key===" "&&he!==null&&!n.target.matches("button,a")&&(n.preventDefault(),rs()),n.key==="/"&&(n.preventDefault(),Rc()))}});V("#inspect").onclick=()=>{if(be.active())return be.inspect();if(Qe(),je){let{head:n,query:t,key:e}=ln.state();return Zp($e,n,t,e)}if(Ke&&zn){let{cross:n,q:t,k:e,h:i}=zn;Br(at,On,$e,n?t:at.tokens.length-1,i,n?"Cross-attention":"Encoder",{query:t,key:e});return}Br(at,On,[3,5,6,7,10].includes(jt)?$e:Je>=0?Je:Math.max(0,Math.min(2,Math.floor((yt.controls.target.x+10)/7))),jt===1?nd():jt===3?jn.inspect().row:Mn>=0?Mn:at.tokens.length-1,Math.max(0,os),jt===1?"Input":jt===5?"KV cache":jt?Zn[jt][0]:"Attention",jt===1?Hr:jt===3?jn.inspect().key:on?ss.selected():-1)};var B9=[[1,"Tokens",-13.21,2.5,-1.5],[4,"Attention",-8,6,-3.4],[7,"Feed-forward",2.25,5.3,-2.3],[8,"Logits",13,5.9,-2.6]].map(([n,t,e,i,s])=>{let r=document.createElement("button");return r.textContent=t,r.style.setProperty("--tone",Zn[n][2]),r.onclick=()=>as(n),V("#labels").append(r),{b:r,anchor:Ot(e,i,s)}}),Qp=gi.filter(n=>n.point[1]>1).map(n=>Ot(...n.point));for(let n=-10.75;n<12;n+=.6)Qp.push(Ot(n,3.24,-3.6));for(let n=12;n<=16;n+=.5)Qp.push(Ot(n,4.98,-2.46));var N4="";function V9(){if(innerWidth<940||innerHeight<660||jt||be.active())return;let n=yt.camera.position,t=n.toArray().concat(yt.controls.target.toArray(),innerWidth,innerHeight).join("/");if(N4===t)return;N4=t;let e=0,i=["#map","#hud","#camera","#mini"].map(r=>V(r).getBoundingClientRect()),s=Qp.map(r=>r.clone().project(yt.camera));for(let{b:r,anchor:o}of B9){let a=o.clone().project(yt.camera),l=(1+a.x)*innerWidth*.5,c=(1-a.y)*innerHeight*.5;for(let f of s){let u=Math.abs(l-(1+f.x)*innerWidth*.5),d=Math.max(0,u-72);c=Math.min(c,(1-f.y)*innerHeight*.5+4+.043*d*d)}let h=l;for(let f of i)f.right>h-76&&f.left<h+76&&f.top<c-22&&f.bottom>c-63&&f.right+76-h<64&&(h=f.right+76);r.style.setProperty("--shift",l-h+"px"),r.hidden=i.some(f=>f.right>h-76&&f.left<h+76&&f.top<c-22&&f.bottom>c-63)||h<e+128||h<188||h>innerWidth-115||c<146||c>innerHeight*.62||n.y<6||n.z<16||n.x>1||yt.controls.target.length()>6,r.hidden||(r.style.transform="translate3d("+Math.round(h-58)+"px,"+Math.round(c-57)+"px,0)",e=h)}}Ga(!0);V("#boot").firstChild.textContent="Rendering "+gi.length+" stations\u2026 ";requestAnimationFrame(Wp);function cd(n){he=yn-n/ed,td(),ns=Un.trace(n),G4(Un,ns.step);let{prefill:t}=Un;Zu.value=Math.min(999,Math.round(1e3*n/(Or+t)))}function rs(){let n=performance.now();yn===null?(yn=n,Kn?he=yn-cn.elapsed/ed:cd(ns?.elapsed??0),V("#hold").textContent="\u25B6"):((ii||!V("aside").hidden&&(V("#sampleDetail")||V("#compare")))&&Qe(),he+=n-yn,yn=null,V("#hold").textContent="\u2161")}V("#hold").onclick=rs;V("#scrub").oninput=n=>{if(he===null||Kn)return;let t=n.target.valueAsNumber;yn===null&&rs(),td();let{prefill:e}=Un;cd((Or+e)*t/1e3)};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
