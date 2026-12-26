var T4=["M2 7 12 2 22 7 12 12ZM2 12 12 17 22 12M2 17 12 22 22 17","M3 5h5v14H3zM11 5h4v14h-4zM18 5h3v14h-3zM5.5 9v4","M2 12C5 12 5 4 8 4S12 20 16 20S19 12 22 12M5 12h1m2 0h1m6 0h1m2 0h1","M3 8h18M3 16h18M6 4v16M12 6v12M18 3v18","M3 19C3 0 12 0 12 19C12 2 21 2 21 19M3 19C4 6 20 6 21 19M2 20h2m7 0h2m7 0h2","M4 6a8 3.4 0 1 0 16 0a8 3.4 0 1 0-16 0v12c0 4.4 16 4.4 16 0V6M4 12c0 4.4 16 4.4 16 0","M2 15h4c4 0 3-9 7-9h7m-4-4 4 4-4 4M6 15h6m5-4v8m-4-4h8","M3 10 9 5M3 14l6 5m6 0 6-5M15 5l6 5M3 10v4M21 10v4M10 3v18m4-18v18","M3 20h18M5 16V9m5 7V4m5 12v-6m5 6v-3","M3 4v16h18M6 6l5 7 4-3 5 6","M2 20h6v-6h6V8h6V3M3 11V5h6"];function Pp(n,t,e,i,s){let r=matchMedia("(max-width: 900px), (max-height: 680px)");n.setAttribute("aria-label","Districts");let o=document.createElement("div");o.id="districtCue",o.setAttribute("role","status"),o.hidden=!0,t.append(o);let a=e.map((p,_)=>i.filter(y=>y.stage===_).length),l=e.map(([p,,_],y)=>{let v=document.createElement("button");return v.style.setProperty("--c",_),v.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+T4[y]+'"/></svg><span>'+p+"</span>",v.title=p,v.setAttribute("aria-label",p),v.onclick=()=>s(y),n.append(v),v}),c=-1,h=null,d=!1;function u(p){if(p===c||(l[c]?.classList.remove("proposed"),c=p,o.hidden=p<0,p<0))return;let[_,,y]=e[p];l[p].classList.add("proposed"),o.style.setProperty("--c",y);let v=document.createElement("small");v.textContent=a[p],v.setAttribute("aria-label",a[p]+" entries"),o.replaceChildren(_,v)}function f(p){return l.indexOf(p.target.closest("button"))}function m(){h&&(d=!0),h=null,u(-1)}function x(p){m(),l.forEach((_,y)=>{_.classList.toggle("active",y===p),y===p?_.setAttribute("aria-current","location"):_.removeAttribute("aria-current")})}function g(p){if(!h||p.pointerId!==h.id)return;let{centres:_,across:y,rect:v}=h,M=p.clientX,S=p.clientY;if(M<v.left-14||M>v.right+14||S<v.top-14||S>v.bottom+14)return u(-1);let w=y?M:S,E=0;for(let b=1;b<_.length;b++)Math.abs(_[b]-w)<Math.abs(_[E]-w)&&(E=b);u(E)}n.addEventListener("pointerdown",p=>{if(d=!1,!r.matches||!p.isPrimary||p.button!==0)return;let _=f(p);if(_<0)return;let y=n.getBoundingClientRect(),v=y.width>y.height,M=l.map(S=>{let{x:w,y:E,width:b,height:T}=S.getBoundingClientRect();return v?w+.5*b:E+.5*T});h={id:p.pointerId,rect:y,across:v,centres:M},l[_].setPointerCapture(p.pointerId),u(_)}),n.addEventListener("pointermove",g),n.addEventListener("pointerup",p=>{if(!h||p.pointerId!==h.id)return;g(p);let _=c;h=null,u(-1),d=!0,_>=0&&s(_)}),n.addEventListener("click",p=>{d&&p.detail>0&&(p.preventDefault(),p.stopImmediatePropagation()),d=!1},!0);for(let p of["pointercancel","lostpointercapture"])n.addEventListener(p,_=>{_.pointerId===h?.id&&m()});n.addEventListener("pointerover",p=>{r.matches&&!h&&p.pointerType==="mouse"&&u(f(p))}),n.addEventListener("pointerleave",()=>{h||u(-1)}),n.addEventListener("focusin",p=>{r.matches&&!h&&p.target.matches(":focus-visible")&&u(f(p))}),n.addEventListener("focusout",()=>{h||u(-1)}),window.addEventListener("pointerdown",p=>{h&&p.pointerId!==h.id&&m()},!0),window.addEventListener("keydown",p=>{p.key==="Escape"&&m()});for(let p of["resize","blur"])window.addEventListener(p,m);return{select:x}}var cr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},lr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},c1=0,Ed=1,l1=2;var Ad=1,h1=2,Qi=3,Ts=0,Vn=1,Yn=2,Rs=0,Or=1,ii=2,Cd=3,Rd=4,u1=5,nr=100,d1=101,f1=102,p1=103,m1=104,g1=200,x1=201,y1=202,v1=203,Gc=204,Wc=205,_1=206,b1=207,M1=208,S1=209,w1=210,T1=211,E1=212,A1=213,C1=214,Ml=0,Sl=1,wl=2,Br=3,Tl=4,El=5,Al=6,Cl=7,Rl=0,R1=1,P1=2,Ps=0,I1=1,L1=2,D1=3,k1=4,F1=5,N1=6,U1=7;var Pd=300,jr=301,Jr=302,Pl=303,Il=304,c0=306,Xc=1e3,er=1001,qc=1002,qn=1003,z1=1004;var l0=1005;var ei=1006,Ll=1007;var ts=1008;var Ui=1009,Id=1010,Ld=1011,Qo=1012,Dl=1013,es=1014,zi=1015,ta=1016,kl=1017,Fl=1018,ea=1020,Dd=35902,kd=35899,Fd=1021,Nd=1022,xi=1023,Go=1026,na=1027,ia=1028,Nl=1029,Ud=1030,Ul=1031;var zl=1033,h0=33776,u0=33777,d0=33778,f0=33779,Ol=35840,Bl=35841,Vl=35842,Hl=35843,Gl=36196,Wl=37492,Xl=37496,ql=37808,Yl=37809,Kl=37810,Zl=37811,jl=37812,Jl=37813,$l=37814,Ql=37815,th=37816,eh=37817,nh=37818,ih=37819,sh=37820,rh=37821,oh=36492,ah=36494,ch=36495,lh=36283,hh=36284,uh=36285,dh=36286;var Na=2300,Yc=2301,Hc=2302,xd=2400,yd=2401,vd=2402;var O1=3200,B1=3201;var fh=0,V1=1,Is="",zn="srgb",Vr="srgb-linear",Ua="linear",Be="srgb";var zr=7680;var _d=519,H1=512,G1=513,W1=514,zd=515,X1=516,q1=517,Y1=518,K1=519,Kc=35044,ns=35048,Od=35040;var Bd="300 es",Di=2e3,za=2001;var Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ip=1234567,Vo=Math.PI/180,Wo=180/Math.PI;function Ss(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function Vd(n,t){return(n%t+t)%t}function E4(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function A4(n,t,e){return n!==t?(e-n)/(t-n):0}function Da(n,t,e){return(1-e)*n+e*t}function C4(n,t,e,i){return Da(n,t,1-Math.exp(-e*i))}function R4(n,t=1){return t-Math.abs(Vd(n,t*2)-t)}function P4(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function I4(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function L4(n,t){return n+Math.floor(Math.random()*(t-n+1))}function D4(n,t){return n+Math.random()*(t-n)}function k4(n){return n*(.5-Math.random())}function F4(n){n!==void 0&&(Ip=n);let t=Ip+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function N4(n){return n*Vo}function U4(n){return n*Wo}function z4(n){return(n&n-1)===0&&n!==0}function O4(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function B4(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function V4(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Li(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Oe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _e={DEG2RAD:Vo,RAD2DEG:Wo,generateUUID:Ss,clamp:ve,euclideanModulo:Vd,mapLinear:E4,inverseLerp:A4,lerp:Da,damp:C4,pingpong:R4,smoothstep:P4,smootherstep:I4,randInt:L4,randFloat:D4,randFloatSpread:k4,seededRandom:F4,degToRad:N4,radToDeg:U4,isPowerOfTwo:z4,ceilPowerOfTwo:O4,floorPowerOfTwo:B4,setQuaternionFromProperEuler:V4,normalize:Oe,denormalize:Li},Bt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==m){let g=1-a,p=l*u+c*f+h*m+d*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let M=Math.sqrt(y),S=Math.atan2(M,p*_);g=Math.sin(g*S)/M,a=Math.sin(a*S)/M}let v=a*_;if(l=l*g+u*v,c=c*g+f*v,h=h*g+m*v,d=d*g+x*v,g===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wu.copy(this).projectOnVector(t),this.sub(Wu)}reflect(t){return this.sub(Wu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wu=new F,Lp=new Cn,ue=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],x=s[0],g=s[3],p=s[6],_=s[1],y=s[4],v=s[7],M=s[2],S=s[5],w=s[8];return r[0]=o*x+a*_+l*M,r[3]=o*g+a*y+l*S,r[6]=o*p+a*v+l*w,r[1]=c*x+h*_+d*M,r[4]=c*g+h*y+d*S,r[7]=c*p+h*v+d*w,r[2]=u*x+f*_+m*M,r[5]=u*g+f*y+m*S,r[8]=u*p+f*v+m*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=e*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xu.makeScale(t,e)),this}rotate(t){return this.premultiply(Xu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xu=new ue;function Hd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Z1(){let n=Oa("canvas");return n.style.display="block",n}var Dp={};function Xo(n){n in Dp||(Dp[n]=!0,console.warn(n))}function j1(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var kp=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fp=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H4(){let n={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(s.r=Ho(s.r),s.g=Ho(s.g),s.b=Ho(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?Ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vr]:{primaries:t,whitePoint:i,transfer:Ua,toXYZ:kp,fromXYZ:Fp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:t,whitePoint:i,transfer:Be,toXYZ:kp,fromXYZ:Fp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),n}var De=H4();function ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ho(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Co,Zc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Co===void 0&&(Co=Oa("canvas")),Co.width=t.width,Co.height=t.height;let s=Co.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Co}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ws(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ws(e[i]/255)*255):e[i]=ws(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},G4=0,qo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:G4++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qu(s[o].image)):r.push(qu(s[o]))}else r=qu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function qu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var W4=0,Yu=new F,Bn=class n extends Ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=er,s=er,r=ei,o=ts,a=xi,l=Ui,c=n.DEFAULT_ANISOTROPY,h=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W4++}),this.uuid=Ss(),this.name="",this.source=new qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yu).x}get height(){return this.source.getSize(Yu).y}get depth(){return this.source.getSize(Yu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xc:t.x=t.x-Math.floor(t.x);break;case er:t.x=t.x<0?0:1;break;case qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xc:t.y=t.y-Math.floor(t.y);break;case er:t.y=t.y<0?0:1;break;case qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Pd;Bn.DEFAULT_ANISOTROPY=1;var Ye=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(f+1)/2,M=(p+1)/2,S=(h+u)/4,w=(d+x)/4,E=(m+g)/4;return y>v&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=w/i):v>M?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=E/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=w/r,s=E/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jc=class extends Ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Bn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends jc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ba=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jc=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var me=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mc.copy(i.boundingBox)),mc.applyMatrix4(t.matrixWorld),this.union(mc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ea),gc.subVectors(this.max,Ea),Ro.subVectors(t.a,Ea),Po.subVectors(t.b,Ea),Io.subVectors(t.c,Ea),Zs.subVectors(Po,Ro),js.subVectors(Io,Po),kr.subVectors(Ro,Io);let e=[0,-Zs.z,Zs.y,0,-js.z,js.y,0,-kr.z,kr.y,Zs.z,0,-Zs.x,js.z,0,-js.x,kr.z,0,-kr.x,-Zs.y,Zs.x,0,-js.y,js.x,0,-kr.y,kr.x,0];return!Ku(e,Ro,Po,Io,gc)||(e=[1,0,0,0,1,0,0,0,1],!Ku(e,Ro,Po,Io,gc))?!1:(xc.crossVectors(Zs,js),e=[xc.x,xc.y,xc.z],Ku(e,Ro,Po,Io,gc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xs=[new F,new F,new F,new F,new F,new F,new F,new F],Ri=new F,mc=new me,Ro=new F,Po=new F,Io=new F,Zs=new F,js=new F,kr=new F,Ea=new F,gc=new F,xc=new F,Fr=new F;function Ku(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fr.fromArray(n,r);let a=s.x*Math.abs(Fr.x)+s.y*Math.abs(Fr.y)+s.z*Math.abs(Fr.z),l=t.dot(Fr),c=e.dot(Fr),h=i.dot(Fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var X4=new me,Aa=new F,Zu=new F,di=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):X4.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Aa.subVectors(t,this.center);let e=Aa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Aa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Aa.copy(t.center).add(Zu)),this.expandByPoint(Aa.copy(t.center).sub(Zu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ys=new F,ju=new F,yc=new F,Js=new F,Ju=new F,vc=new F,$u=new F,Es=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ys)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ys.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ys.copy(this.origin).addScaledVector(this.direction,e),ys.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ju.copy(t).add(e).multiplyScalar(.5),yc.copy(e).sub(t).normalize(),Js.copy(this.origin).sub(ju);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yc),a=Js.dot(this.direction),l=-Js.dot(yc),c=Js.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ju).addScaledVector(yc,u),f}intersectSphere(t,e){ys.subVectors(t.center,this.origin);let i=ys.dot(this.direction),s=ys.dot(ys)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ys)!==null}intersectTriangle(t,e,i,s,r){Ju.subVectors(e,t),vc.subVectors(i,t),$u.crossVectors(Ju,vc);let o=this.direction.dot($u),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Js.subVectors(this.origin,t);let l=a*this.direction.dot(vc.crossVectors(Js,vc));if(l<0)return null;let c=a*this.direction.dot(Ju.cross(Js));if(c<0||l+c>o)return null;let h=-a*Js.dot($u);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class n{constructor(t,e,i,s,r,o,a,l,c,h,d,u,f,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,u,f,m,x,g)}set(t,e,i,s,r,o,a,l,c,h,d,u,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Lo.setFromMatrixColumn(t,0).length(),r=1/Lo.setFromMatrixColumn(t,1).length(),o=1/Lo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(q4,t,Y4)}lookAt(t,e,i){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),$s.crossVectors(i,Qn),$s.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),$s.crossVectors(i,Qn)),$s.normalize(),_c.crossVectors(Qn,$s),s[0]=$s.x,s[4]=_c.x,s[8]=Qn.x,s[1]=$s.y,s[5]=_c.y,s[9]=Qn.y,s[2]=$s.z,s[6]=_c.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],y=i[7],v=i[11],M=i[15],S=s[0],w=s[4],E=s[8],b=s[12],T=s[1],A=s[5],C=s[9],R=s[13],P=s[2],L=s[6],D=s[10],z=s[14],k=s[3],O=s[7],H=s[11],W=s[15];return r[0]=o*S+a*T+l*P+c*k,r[4]=o*w+a*A+l*L+c*O,r[8]=o*E+a*C+l*D+c*H,r[12]=o*b+a*R+l*z+c*W,r[1]=h*S+d*T+u*P+f*k,r[5]=h*w+d*A+u*L+f*O,r[9]=h*E+d*C+u*D+f*H,r[13]=h*b+d*R+u*z+f*W,r[2]=m*S+x*T+g*P+p*k,r[6]=m*w+x*A+g*L+p*O,r[10]=m*E+x*C+g*D+p*H,r[14]=m*b+x*R+g*z+p*W,r[3]=_*S+y*T+v*P+M*k,r[7]=_*w+y*A+v*L+M*O,r[11]=_*E+y*C+v*D+M*H,r[15]=_*b+y*R+v*z+M*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*d-s*c*d-r*a*u+i*c*u+s*a*f-i*l*f)+x*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+g*(+e*c*d-e*a*f-r*o*d+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*o*d-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=d*g*c-x*u*c+x*l*f-a*g*f-d*l*p+a*u*p,y=m*u*c-h*g*c-m*l*f+o*g*f+h*l*p-o*u*p,v=h*x*c-m*d*c+m*a*f-o*x*f-h*a*p+o*d*p,M=m*d*l-h*x*l-m*a*u+o*x*u+h*a*g-o*d*g,S=e*_+i*y+s*v+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=_*w,t[1]=(x*u*r-d*g*r-x*s*f+i*g*f+d*s*p-i*u*p)*w,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*w,t[3]=(d*l*r-a*u*r-d*s*c+i*u*c+a*s*f-i*l*f)*w,t[4]=y*w,t[5]=(h*g*r-m*u*r+m*s*f-e*g*f-h*s*p+e*u*p)*w,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*w,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*w,t[8]=v*w,t[9]=(m*d*r-h*x*r-m*i*f+e*x*f+h*i*p-e*d*p)*w,t[10]=(o*x*r-m*a*r+m*i*c-e*x*c-o*i*p+e*a*p)*w,t[11]=(h*a*r-o*d*r-h*i*c+e*d*c+o*i*f-e*a*f)*w,t[12]=M*w,t[13]=(h*x*s-m*d*s+m*i*u-e*x*u-h*i*g+e*d*g)*w,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*g-e*a*g)*w,t[15]=(o*d*s-h*a*s+h*i*l-e*d*l-o*i*u+e*a*u)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,x=o*h,g=o*d,p=a*d,_=l*c,y=l*h,v=l*d,M=i.x,S=i.y,w=i.z;return s[0]=(1-(x+p))*M,s[1]=(f+v)*M,s[2]=(m-y)*M,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(u+p))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(m+y)*w,s[9]=(g-_)*w,s[10]=(1-(u+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Lo.set(s[0],s[1],s[2]).length(),o=Lo.set(s[4],s[5],s[6]).length(),a=Lo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pi.copy(this);let c=1/r,h=1/o,d=1/a;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=d,Pi.elements[9]*=d,Pi.elements[10]*=d,e.setFromRotationMatrix(Pi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Di,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Di)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===za)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Di,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Di)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===za)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Lo=new F,Pi=new pe,q4=new F(0,0,0),Y4=new F(1,1,1),$s=new F,_c=new F,Qn=new F,Np=new pe,Up=new Cn,fi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Np.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Np,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Up.setFromEuler(this),this.setFromQuaternion(Up,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},K4=0,zp=new F,Do=new Cn,vs=new pe,bc=new F,Ca=new F,Z4=new F,j4=new Cn,Op=new F(1,0,0),Bp=new F(0,1,0),Vp=new F(0,0,1),Hp={type:"added"},J4={type:"removed"},ko={type:"childadded",child:null},Qu={type:"childremoved",child:null},hn=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K4++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new fi,i=new Cn,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ue}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Do.setFromAxisAngle(t,e),this.quaternion.multiply(Do),this}rotateOnWorldAxis(t,e){return Do.setFromAxisAngle(t,e),this.quaternion.premultiply(Do),this}rotateX(t){return this.rotateOnAxis(Op,t)}rotateY(t){return this.rotateOnAxis(Bp,t)}rotateZ(t){return this.rotateOnAxis(Vp,t)}translateOnAxis(t,e){return zp.copy(t).applyQuaternion(this.quaternion),this.position.add(zp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Op,t)}translateY(t){return this.translateOnAxis(Bp,t)}translateZ(t){return this.translateOnAxis(Vp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bc.copy(t):bc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(Ca,bc,this.up):vs.lookAt(bc,Ca,this.up),this.quaternion.setFromRotationMatrix(vs),s&&(vs.extractRotation(s.matrixWorld),Do.setFromRotationMatrix(vs),this.quaternion.premultiply(Do.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hp),ko.child=t,this.dispatchEvent(ko),ko.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(J4),Qu.child=t,this.dispatchEvent(Qu),Qu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vs.multiply(t.parent.matrixWorld)),t.applyMatrix4(vs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hp),ko.child=t,this.dispatchEvent(ko),ko.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,t,Z4),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,j4,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};hn.DEFAULT_UP=new F(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new F,_s=new F,td=new F,bs=new F,Fo=new F,No=new F,Gp=new F,ed=new F,nd=new F,id=new F,sd=new Ye,rd=new Ye,od=new Ye,Ms=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ii.subVectors(s,e),_s.subVectors(i,e),td.subVectors(t,e);let o=Ii.dot(Ii),a=Ii.dot(_s),l=Ii.dot(td),c=_s.dot(_s),h=_s.dot(td),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bs.x),l.addScaledVector(o,bs.y),l.addScaledVector(a,bs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return sd.setScalar(0),rd.setScalar(0),od.setScalar(0),sd.fromBufferAttribute(t,e),rd.fromBufferAttribute(t,i),od.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sd,r.x),o.addScaledVector(rd,r.y),o.addScaledVector(od,r.z),o}static isFrontFacing(t,e,i,s){return Ii.subVectors(i,e),_s.subVectors(t,e),Ii.cross(_s).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),Ii.cross(_s).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Fo.subVectors(s,i),No.subVectors(r,i),ed.subVectors(t,i);let l=Fo.dot(ed),c=No.dot(ed);if(l<=0&&c<=0)return e.copy(i);nd.subVectors(t,s);let h=Fo.dot(nd),d=No.dot(nd);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Fo,o);id.subVectors(t,r);let f=Fo.dot(id),m=No.dot(id);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(No,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Gp.subVectors(r,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(Gp,a);let p=1/(g+x+u);return o=x*p,a=u*p,e.copy(i).addScaledVector(Fo,o).addScaledVector(No,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},J1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qs={h:0,s:0,l:0},Mc={h:0,s:0,l:0};function ad(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var it=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=i,De.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=De.workingColorSpace){if(t=Vd(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ad(o,r,t+1/3),this.g=ad(o,r,t),this.b=ad(o,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=zn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=zn){let i=J1[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}copyLinearToSRGB(t){return this.r=Ho(t.r),this.g=Ho(t.g),this.b=Ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=zn){return De.workingToColorSpace(An.copy(this),t),Math.round(ve(An.r*255,0,255))*65536+Math.round(ve(An.g*255,0,255))*256+Math.round(ve(An.b*255,0,255))}getHexString(t=zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(An.copy(this),e);let i=An.r,s=An.g,r=An.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=zn){De.workingToColorSpace(An.copy(this),t);let e=An.r,i=An.g,s=An.b;return t!==zn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Qs),this.setHSL(Qs.h+t,Qs.s+e,Qs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qs),t.getHSL(Mc);let i=Da(Qs.h,Mc.h,e),s=Da(Qs.s,Mc.s,e),r=Da(Qs.l,Mc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new it;it.NAMES=J1;var $4=0,Fi=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$4++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=Or,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gc,this.blendDst=Wc,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Or&&(i.blending=this.blending),this.side!==Ts&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gc&&(i.blendSrc=this.blendSrc),this.blendDst!==Wc&&(i.blendDst=this.blendDst),this.blendEquation!==nr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_d&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$i=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ln=new F,Sc=new Bt,Q4=0,Sn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q4++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Kc,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sc.fromBufferAttribute(this,e),Sc.applyMatrix3(t),this.setXY(e,Sc.x,Sc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Oe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Li(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Li(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Li(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kc&&(t.usage=this.usage),t}};var Va=class extends Sn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ha=class extends Sn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var se=class extends Sn{constructor(t,e,i){super(new Float32Array(t),e,i)}},t5=0,ui=new pe,cd=new hn,Uo=new F,ti=new me,Ra=new me,yn=new F,ge=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t5++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hd(t)?Ha:Va)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ue().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,i){return ui.makeTranslation(t,e,i),this.applyMatrix4(ui),this}scale(t,e,i){return ui.makeScale(t,e,i),this.applyMatrix4(ui),this}lookAt(t){return cd.lookAt(t),cd.updateMatrix(),this.applyMatrix4(cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Uo).negate(),this.translate(Uo.x,Uo.y,Uo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new me);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ra.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(ti.min,Ra.min),ti.expandByPoint(yn),yn.addVectors(ti.max,Ra.max),ti.expandByPoint(yn)):(ti.expandByPoint(Ra.min),ti.expandByPoint(Ra.max))}ti.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)yn.fromBufferAttribute(a,c),l&&(Uo.fromBufferAttribute(t,c),yn.add(Uo)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Sn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new F,l[E]=new F;let c=new F,h=new F,d=new F,u=new Bt,f=new Bt,m=new Bt,x=new F,g=new F;function p(E,b,T){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,T),u.fromBufferAttribute(r,E),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,T),h.sub(c),d.sub(c),f.sub(u),m.sub(u);let A=1/(f.x*m.y-m.x*f.y);isFinite(A)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(A),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(A),a[E].add(x),a[b].add(x),a[T].add(x),l[E].add(g),l[b].add(g),l[T].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,b=_.length;E<b;++E){let T=_[E],A=T.start,C=T.count;for(let R=A,P=A+C;R<P;R+=3)p(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new F,v=new F,M=new F,S=new F;function w(E){M.fromBufferAttribute(s,E),S.copy(M);let b=a[E];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),v.crossVectors(S,b);let A=v.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,A)}for(let E=0,b=_.length;E<b;++E){let T=_[E],A=T.start,C=T.count;for(let R=A,P=A+C;R<P;R+=3)w(t.getX(R+0)),w(t.getX(R+1)),w(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new Sn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wp=new pe,Nr=new Es,wc=new di,Xp=new F,Tc=new F,Ec=new F,Ac=new F,ld=new F,Cc=new F,qp=new F,Rc=new F,xe=class extends hn{constructor(t=new ge,e=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Cc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(ld.fromBufferAttribute(d,t),o?Cc.addScaledVector(ld,h):Cc.addScaledVector(ld.sub(e),h))}e.add(Cc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(r),Nr.copy(t.ray).recast(t.near),!(wc.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(wc,Xp)===null||Nr.origin.distanceToSquared(Xp)>(t.far-t.near)**2))&&(Wp.copy(r).invert(),Nr.copy(t.ray).applyMatrix4(Wp),!(i.boundingBox!==null&&Nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Nr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,M=y;v<M;v+=3){let S=a.getX(v),w=a.getX(v+1),E=a.getX(v+2);s=Pc(this,p,t,i,c,h,d,S,w,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Pc(this,o,t,i,c,h,d,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,M=y;v<M;v+=3){let S=v,w=v+1,E=v+2;s=Pc(this,p,t,i,c,h,d,S,w,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=g,y=g+1,v=g+2;s=Pc(this,o,t,i,c,h,d,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function e5(n,t,e,i,s,r,o,a){let l;if(t.side===Vn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ts,a),l===null)return null;Rc.copy(a),Rc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Rc);return c<e.near||c>e.far?null:{distance:c,point:Rc.clone(),object:n}}function Pc(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Tc),n.getVertexPosition(l,Ec),n.getVertexPosition(c,Ac);let h=e5(n,t,e,i,Tc,Ec,Ac,qp);if(h){let d=new F;Ms.getBarycoord(qp,Tc,Ec,Ac,d),s&&(h.uv=Ms.getInterpolatedAttribute(s,a,l,c,d,new Bt)),r&&(h.uv1=Ms.getInterpolatedAttribute(r,a,l,c,d,new Bt)),o&&(h.normal=Ms.getInterpolatedAttribute(o,a,l,c,d,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};Ms.getNormal(Tc,Ec,Ac,u.normal),h.face=u,h.barycoord=d}return h}var wn=class n extends ge{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function m(x,g,p,_,y,v,M,S,w,E,b){let T=v/w,A=M/E,C=v/2,R=M/2,P=S/2,L=w+1,D=E+1,z=0,k=0,O=new F;for(let H=0;H<D;H++){let W=H*A-R;for(let nt=0;nt<L;nt++){let ot=nt*T-C;O[x]=ot*_,O[g]=W*y,O[p]=P,c.push(O.x,O.y,O.z),O[x]=0,O[g]=0,O[p]=S>0?1:-1,h.push(O.x,O.y,O.z),d.push(nt/w),d.push(1-H/E),z+=1}}for(let H=0;H<E;H++)for(let W=0;W<w;W++){let nt=u+W+L*H,ot=u+W+L*(H+1),st=u+(W+1)+L*(H+1),J=u+(W+1)+L*H;l.push(nt,ot,J),l.push(ot,st,J),k+=6}a.addGroup(f,k,b),f+=k,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $r(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Rn(n){let t={};for(let e=0;e<n.length;e++){let i=$r(n[e]);for(let s in i)t[s]=i[s]}return t}function n5(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var $1={clone:$r,merge:Rn},i5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i5,this.fragmentShader=s5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$r(t.uniforms),this.uniformsGroups=n5(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ga=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},tr=new F,Yp=new Bt,Kp=new Bt,vn=class extends Ga{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(tr.x,tr.y).multiplyScalar(-t/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tr.x,tr.y).multiplyScalar(-t/tr.z)}getViewSize(t,e){return this.getViewBounds(t,Yp,Kp),e.subVectors(Kp,Yp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zo=-90,Oo=1,$c=class extends hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(zo,Oo,t,e);s.layers=this.layers,this.add(s);let r=new vn(zo,Oo,t,e);r.layers=this.layers,this.add(r);let o=new vn(zo,Oo,t,e);o.layers=this.layers,this.add(o);let a=new vn(zo,Oo,t,e);a.layers=this.layers,this.add(a);let l=new vn(zo,Oo,t,e);l.layers=this.layers,this.add(l);let c=new vn(zo,Oo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===za)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wa=class extends Bn{constructor(t=[],e=jr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qc=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:$r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vn,blending:Rs});r.uniforms.tEquirect.value=e;let o=new xe(s,r),a=e.minFilter;return e.minFilter===ts&&(e.minFilter=ei),new $c(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ki=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},r5={type:"move"},Ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(r5)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ki;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Xa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hr=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},qa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kc,this.updateRanges=[],this.version=0,this.uuid=Ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Un=new F,Ya=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Oe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Li(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Zo=class extends Bn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=qn,h=qn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gr=class extends Sn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bo=new pe,Zp=new pe,Ic=[],jp=new me,o5=new pe,Pa=new xe,Ia=new di,ir=class extends xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,o5)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new me),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bo),jp.copy(t.boundingBox).applyMatrix4(Bo),this.boundingBox.union(jp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bo),Ia.copy(t.boundingSphere).applyMatrix4(Bo),this.boundingSphere.union(Ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(i),t.ray.intersectsSphere(Ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bo),Zp.multiplyMatrices(i,Bo),Pa.matrixWorld=Zp,Pa.raycast(t,Ic);for(let o=0,a=Ic.length;o<a;o++){let l=Ic[o];l.instanceId=r,l.object=this,e.push(l)}Ic.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zo(new Float32Array(s*this.count),s,this.count,ia,zi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hd=new F,a5=new F,c5=new ue,On=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=hd.subVectors(i,e).cross(a5.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(hd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||c5.getNormalMatrix(t),s=this.coplanarPoint(hd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ur=new di,l5=new Bt(.5,.5),Lc=new F,sr=class{constructor(t=new On,e=new On,i=new On,s=new On,r=new On,o=new On){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Di,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],y=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-o,f-h,p-m,M-_).normalize(),s[1].setComponents(c+o,f+h,p+m,M+_).normalize(),s[2].setComponents(c+a,f+d,p+x,M+y).normalize(),s[3].setComponents(c-a,f-d,p-x,M-y).normalize(),i)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,f-u,p-g,M-v).normalize();else if(s[4].setComponents(c-l,f-u,p-g,M-v).normalize(),e===Di)s[5].setComponents(c+l,f+u,p+g,M+v).normalize();else if(e===za)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(t){Ur.center.set(0,0,0);let e=l5.distanceTo(t.center);return Ur.radius=.7071067811865476+e,Ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Lc.x=s.normal.x>0?t.max.x:t.min.x,Lc.y=s.normal.y>0?t.max.y:t.min.y,Lc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var As=class extends Fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tl=new F,el=new F,Jp=new pe,La=new Es,Dc=new di,ud=new F,$p=new F,jo=class extends hn{constructor(t=new ge,e=new As){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)tl.fromBufferAttribute(e,s-1),el.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=tl.distanceTo(el);t.setAttribute("lineDistance",new se(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(s),Dc.radius+=r,t.ray.intersectsSphere(Dc)===!1)return;Jp.copy(s).invert(),La.copy(t.ray).applyMatrix4(Jp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=h.getX(x),_=h.getX(x+1),y=kc(this,t,La,l,p,_,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=kc(this,t,La,l,x,g,m-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=kc(this,t,La,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=kc(this,t,La,l,m-1,f,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(tl.fromBufferAttribute(a,s),el.fromBufferAttribute(a,r),e.distanceSqToSegment(tl,el,ud,$p)>i)return;ud.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ud);if(!(c<t.near||c>t.far))return{distance:c,point:$p.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Qp=new F,t1=new F,Wr=class extends jo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Qp.fromBufferAttribute(e,s),t1.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Qp.distanceTo(t1);t.setAttribute("lineDistance",new se(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var nl=class extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},e1=new pe,bd=new Es,Fc=new di,Nc=new F,pi=class extends hn{constructor(t=new ge,e=new nl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fc.copy(i.boundingSphere),Fc.applyMatrix4(s),Fc.radius+=r,t.ray.intersectsSphere(Fc)===!1)return;e1.copy(s).invert(),bd.copy(t.ray).applyMatrix4(e1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,x=f;m<x;m++){let g=c.getX(m);Nc.fromBufferAttribute(d,g),n1(Nc,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,x=f;m<x;m++)Nc.fromBufferAttribute(d,m),n1(Nc,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function n1(n,t,e,i,s,r,o){let a=bd.distanceSqToPoint(n);if(a<e){let l=new F;bd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Xr=class extends Bn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qr=class extends Bn{constructor(t,e,i=es,s,r,o,a=qn,l=qn,c,h=Go,d=1){if(h!==Go&&h!==na)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ka=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Za=class n extends ge{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],g=i/2,p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function _(){let v=new F,M=new F,S=0,w=(e-t)/i;for(let E=0;E<=r;E++){let b=[],T=E/r,A=T*(e-t)+t;for(let C=0;C<=s;C++){let R=C/s,P=R*l+a,L=Math.sin(P),D=Math.cos(P);M.x=A*L,M.y=-T*i+g,M.z=A*D,d.push(M.x,M.y,M.z),v.set(L,w,D).normalize(),u.push(v.x,v.y,v.z),f.push(R,1-T),b.push(m++)}x.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){let T=x[b][E],A=x[b+1][E],C=x[b+1][E+1],R=x[b][E+1];(t>0||b!==0)&&(h.push(T,A,R),S+=3),(e>0||b!==r-1)&&(h.push(A,C,R),S+=3)}c.addGroup(p,S,0),p+=S}function y(v){let M=m,S=new Bt,w=new F,E=0,b=v===!0?t:e,T=v===!0?1:-1;for(let C=1;C<=s;C++)d.push(0,g*T,0),u.push(0,T,0),f.push(.5,.5),m++;let A=m;for(let C=0;C<=s;C++){let P=C/s*l+a,L=Math.cos(P),D=Math.sin(P);w.x=b*D,w.y=g*T,w.z=b*L,d.push(w.x,w.y,w.z),u.push(0,T,0),S.x=L*.5+.5,S.y=D*.5*T+.5,f.push(S.x,S.y),m++}for(let C=0;C<s;C++){let R=M+C,P=A+C;v===!0?h.push(P,P+1,R):h.push(P+1,P,R),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var il=class n extends ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new F,v=new F,M=new F;for(let S=0;S<e.length;S+=3)f(e[S+0],y),f(e[S+1],v),f(e[S+2],M),l(y,v,M,_)}function l(_,y,v,M){let S=M+1,w=[];for(let E=0;E<=S;E++){w[E]=[];let b=_.clone().lerp(v,E/S),T=y.clone().lerp(v,E/S),A=S-E;for(let C=0;C<=A;C++)C===0&&E===S?w[E][C]=b:w[E][C]=b.clone().lerp(T,C/A)}for(let E=0;E<S;E++)for(let b=0;b<2*(S-E)-1;b++){let T=Math.floor(b/2);b%2===0?(u(w[E][T+1]),u(w[E+1][T]),u(w[E][T])):(u(w[E][T+1]),u(w[E+1][T+1]),u(w[E+1][T]))}}function c(_){let y=new F;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new F;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=g(_)/2/Math.PI+.5,M=p(_)/Math.PI+.5;o.push(v,1-M)}m(),d()}function d(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],M=o[_+4],S=Math.max(y,v,M),w=Math.min(y,v,M);S>.9&&w<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){let _=new F,y=new F,v=new F,M=new F,S=new Bt,w=new Bt,E=new Bt;for(let b=0,T=0;b<r.length;b+=9,T+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),S.set(o[T+0],o[T+1]),w.set(o[T+2],o[T+3]),E.set(o[T+4],o[T+5]),M.copy(_).add(y).add(v).divideScalar(3);let A=g(M);x(S,T+0,_,A),x(w,T+2,y,A),x(E,T+4,v,A)}}function x(_,y,v,M){M<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=M/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Uc=new F,zc=new F,dd=new F,Oc=new Ms,ja=class extends ge{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Vo*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:p}=Oc;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Oc.getNormal(dd),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=d[_],M=d[y],S=Oc[h[_]],w=Oc[h[y]],E=`${v}_${M}`,b=`${M}_${v}`;b in u&&u[b]?(dd.dot(u[b].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(w.x,w.y,w.z)),u[b]=null):E in u||(u[E]={index0:c[_],index1:c[y],normal:dd.clone()})}}for(let m in u)if(u[m]){let{index0:x,index1:g}=u[m];Uc.fromBufferAttribute(a,x),zc.fromBufferAttribute(a,g),f.push(Uc.x,Uc.y,Uc.z),f.push(zc.x,zc.y,zc.z)}this.setAttribute("position",new se(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Bt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,s=[],r=[],o=[],a=new F,l=new pe;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ve(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ve(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ja=class extends mi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Bt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sl=class extends Ja{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Bc=new F,fd=new Wd,pd=new Wd,md=new Wd,rr=class extends mi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Bc.subVectors(s[0],s[1]).add(s[0]),c=Bc);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Bc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),fd.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,g),pd.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,g),md.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(fd.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),pd.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),md.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(fd.calc(l),pd.calc(l),md.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function i1(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function h5(n,t){let e=1-n;return e*e*t}function u5(n,t){return 2*(1-n)*n*t}function d5(n,t){return n*n*t}function ka(n,t,e,i){return h5(n,t)+u5(n,e)+d5(n,i)}function f5(n,t){let e=1-n;return e*e*e*t}function p5(n,t){let e=1-n;return 3*e*e*n*t}function m5(n,t){return 3*(1-n)*n*n*t}function g5(n,t){return n*n*n*t}function Fa(n,t,e,i,s){return f5(n,t)+p5(n,e)+m5(n,i)+g5(n,s)}var rl=class extends mi{constructor(t=new Bt,e=new Bt,i=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Bt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fa(t,s.x,r.x,o.x,a.x),Fa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cs=class extends mi{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fa(t,s.x,r.x,o.x,a.x),Fa(t,s.y,r.y,o.y,a.y),Fa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends mi{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends mi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends mi{constructor(t=new Bt,e=new Bt,i=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Bt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ka(t,s.x,r.x,o.x),ka(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends mi{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ka(t,s.x,r.x,o.x),ka(t,s.y,r.y,o.y),ka(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(i1(a,l.x,c.x,h.x,d.x),i1(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}},x5=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:rr,CubicBezierCurve:rl,CubicBezierCurve3:Cs,EllipseCurve:Ja,LineCurve:ol,LineCurve3:al,QuadraticBezierCurve:cl,QuadraticBezierCurve3:Yr,SplineCurve:ll});var Jo=class n extends il{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},gi=class n extends ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*u-o;for(let y=0;y<c;y++){let v=y*d-r;m.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+c*p,v=_+c*(p+1),M=_+1+c*(p+1),S=_+1+c*p;f.push(y,v,S),f.push(v,M,S)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},$a=class n extends ge{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new F,m=new Bt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let _=p+g,y=_,v=_+i+1,M=_+i+2,S=_+1;a.push(y,v,S),a.push(v,M,S)}}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Qa=class n extends ge{constructor(t=new Yr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new Bt,h=new F,d=[],u=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),p()}function g(y){h=t.getPointAt(y/e,h);let v=o.normals[y],M=o.binormals[y];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,E=Math.sin(w),b=-Math.cos(w);l.x=b*v.x+E*M.x,l.y=b*v.y+E*M.y,l.z=b*v.z+E*M.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let M=(s+1)*(y-1)+(v-1),S=(s+1)*y+(v-1),w=(s+1)*y+v,E=(s+1)*(y-1)+v;m.push(M,S,E),m.push(S,w,E)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new x5[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var t0=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Kr=class extends Fi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new it(16777215),this.specular=new it(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var hl=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ul=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function y5(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dl=class extends Zr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xd,endingEnd:xd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yd:r=t,a=2*e-i;break;case vd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yd:o=t,l=2*i-e;break;case vd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+_*o[c+M]+y*o[l+M]+v*o[d+M];return r}},fl=class extends Zr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},pl=class extends Zr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ni=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vc(e,this.TimeBufferType),this.values=Vc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Vc(t.times,Array),values:Vc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Na:e=this.InterpolantFactoryMethodDiscrete;break;case Yc:e=this.InterpolantFactoryMethodLinear;break;case Hc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Yc;case this.InterpolantFactoryMethodSmooth:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&y5(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Yc;var or=class extends ni{constructor(t,e,i){super(t,e,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Na;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}};ml.prototype.ValueTypeName="color";var gl=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}};gl.prototype.ValueTypeName="number";var xl=class extends Zr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},e0=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}};e0.prototype.ValueTypeName="quaternion";e0.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends ni{constructor(t,e,i){super(t,e,i)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Na;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}};yl.prototype.ValueTypeName="vector";var vl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Q1=new vl,_l=class{constructor(t){this.manager=t!==void 0?t:Q1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};_l.DEFAULT_MATERIAL_NAME="__DEFAULT";var n0=class extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new it(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},i0=class extends n0{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},gd=new pe,s1=new F,r1=new F,Md=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;s1.setFromMatrixPosition(t.matrixWorld),e.position.copy(s1),r1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(r1),e.updateMatrixWorld(),gd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gd,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var s0=class extends Ga{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sd=class extends Md{constructor(){super(new s0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$o=class extends n0{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Sd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var r0=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var bl=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Xd="\\[\\]\\.:\\/",v5=new RegExp("["+Xd+"]","g"),qd="[^"+Xd+"]",_5="[^"+Xd.replace("\\.","")+"]",b5=/((?:WC+[\/:])*)/.source.replace("WC",qd),M5=/(WCOD+)?/.source.replace("WCOD",_5),S5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qd),w5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qd),T5=new RegExp("^"+b5+M5+S5+w5+"$"),E5=["material","materials","bones","map"],wd=class{constructor(t,e,i){let s=i||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},tn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v5,"")}static parseTrackName(t){let e=T5.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);E5.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=wd;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i9=new Float32Array(1);var o1=new pe,o0=class{constructor(t,e,i=0,s=1/0){this.ray=new Es(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return o1.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(o1),this}intersectObject(t,e=!0,i=[]){return Td(t,this,i,e),i.sort(a1),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Td(t[s],this,i,e);return i.sort(a1),i}};function a1(n,t){return n.distance-t.distance}function Td(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Td(r[o],t,e,!0)}}var Ni=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var a0=class extends Ji{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Yd(n,t,e,i){let s=A5(i);switch(e){case Fd:return n*t;case ia:return n*t/s.components*s.byteLength;case Nl:return n*t/s.components*s.byteLength;case Ud:return n*t*2/s.components*s.byteLength;case Ul:return n*t*2/s.components*s.byteLength;case Nd:return n*t*3/s.components*s.byteLength;case xi:return n*t*4/s.components*s.byteLength;case zl:return n*t*4/s.components*s.byteLength;case h0:case u0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case d0:case f0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:case Hl:return Math.max(n,16)*Math.max(t,8)/4;case Ol:case Vl:return Math.max(n,8)*Math.max(t,8)/2;case Gl:case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case eh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ih:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case oh:case ah:case ch:return Math.ceil(n/4)*Math.ceil(t/4)*16;case lh:case hh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case uh:case dh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function A5(n){switch(n){case Ui:case Id:return{byteLength:1,components:1};case Qo:case Ld:case ta:return{byteLength:2,components:1};case kl:case Fl:return{byteLength:2,components:4};case es:case Dl:case zi:return{byteLength:4,components:1};case Dd:case kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Sm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function R5(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var P5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I5=`#ifdef USE_ALPHAHASH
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
#endif`,L5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N5=`#ifdef USE_AOMAP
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
#endif`,U5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z5=`#ifdef USE_BATCHING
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
#endif`,O5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G5=`#ifdef USE_IRIDESCENCE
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
#endif`,W5=`#ifdef USE_BUMPMAP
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
#endif`,X5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z5=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$5=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Q5=`#define PI 3.141592653589793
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
} // validated`,tx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ex=`vec3 transformedNormal = objectNormal;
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
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cx=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xx=`#ifdef USE_GRADIENTMAP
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
}`,yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bx=`uniform bool receiveShadow;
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
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ax=`PhysicalMaterial material;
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
#endif`,Cx=`struct PhysicalMaterial {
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
}`,Rx=`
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ox=`#if defined( USE_POINTS_UV )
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
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$x=`#ifdef USE_NORMALMAP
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
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t6=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e6=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n6=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i6=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s6=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r6=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o6=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a6=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c6=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l6=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h6=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u6=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d6=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f6=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p6=`float getShadowMask() {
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
}`,m6=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g6=`#ifdef USE_SKINNING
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
#endif`,x6=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y6=`#ifdef USE_SKINNING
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
#endif`,v6=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_6=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b6=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M6=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S6=`#ifdef USE_TRANSMISSION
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
#endif`,w6=`#ifdef USE_TRANSMISSION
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
#endif`,T6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C6=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R6=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P6=`uniform sampler2D t2D;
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
}`,I6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L6=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k6=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F6=`#include <common>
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
}`,N6=`#if DEPTH_PACKING == 3200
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
}`,U6=`#define DISTANCE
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
}`,z6=`#define DISTANCE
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
}`,O6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B6=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V6=`uniform float scale;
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
}`,H6=`uniform vec3 diffuse;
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
}`,G6=`#include <common>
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
}`,W6=`uniform vec3 diffuse;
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
}`,X6=`#define LAMBERT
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
}`,q6=`#define LAMBERT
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
}`,Y6=`#define MATCAP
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
}`,K6=`#define MATCAP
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
}`,Z6=`#define NORMAL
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
}`,j6=`#define NORMAL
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
}`,J6=`#define PHONG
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
}`,$6=`#define PHONG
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
}`,Q6=`#define STANDARD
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
}`,ty=`#define STANDARD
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
}`,ey=`#define TOON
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
}`,ny=`#define TOON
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
}`,iy=`uniform float size;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,oy=`uniform vec3 color;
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
}`,ay=`uniform float rotation;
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
}`,cy=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:P5,alphahash_pars_fragment:I5,alphamap_fragment:L5,alphamap_pars_fragment:D5,alphatest_fragment:k5,alphatest_pars_fragment:F5,aomap_fragment:N5,aomap_pars_fragment:U5,batching_pars_vertex:z5,batching_vertex:O5,begin_vertex:B5,beginnormal_vertex:V5,bsdfs:H5,iridescence_fragment:G5,bumpmap_pars_fragment:W5,clipping_planes_fragment:X5,clipping_planes_pars_fragment:q5,clipping_planes_pars_vertex:Y5,clipping_planes_vertex:K5,color_fragment:Z5,color_pars_fragment:j5,color_pars_vertex:J5,color_vertex:$5,common:Q5,cube_uv_reflection_fragment:tx,defaultnormal_vertex:ex,displacementmap_pars_vertex:nx,displacementmap_vertex:ix,emissivemap_fragment:sx,emissivemap_pars_fragment:rx,colorspace_fragment:ox,colorspace_pars_fragment:ax,envmap_fragment:cx,envmap_common_pars_fragment:lx,envmap_pars_fragment:hx,envmap_pars_vertex:ux,envmap_physical_pars_fragment:Mx,envmap_vertex:dx,fog_vertex:fx,fog_pars_vertex:px,fog_fragment:mx,fog_pars_fragment:gx,gradientmap_pars_fragment:xx,lightmap_pars_fragment:yx,lights_lambert_fragment:vx,lights_lambert_pars_fragment:_x,lights_pars_begin:bx,lights_toon_fragment:Sx,lights_toon_pars_fragment:wx,lights_phong_fragment:Tx,lights_phong_pars_fragment:Ex,lights_physical_fragment:Ax,lights_physical_pars_fragment:Cx,lights_fragment_begin:Rx,lights_fragment_maps:Px,lights_fragment_end:Ix,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:kx,logdepthbuf_vertex:Fx,map_fragment:Nx,map_pars_fragment:Ux,map_particle_fragment:zx,map_particle_pars_fragment:Ox,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:Vx,morphinstance_vertex:Hx,morphcolor_vertex:Gx,morphnormal_vertex:Wx,morphtarget_pars_vertex:Xx,morphtarget_vertex:qx,normal_fragment_begin:Yx,normal_fragment_maps:Kx,normal_pars_fragment:Zx,normal_pars_vertex:jx,normal_vertex:Jx,normalmap_pars_fragment:$x,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:t6,clearcoat_pars_fragment:e6,iridescence_pars_fragment:n6,opaque_fragment:i6,packing:s6,premultiplied_alpha_fragment:r6,project_vertex:o6,dithering_fragment:a6,dithering_pars_fragment:c6,roughnessmap_fragment:l6,roughnessmap_pars_fragment:h6,shadowmap_pars_fragment:u6,shadowmap_pars_vertex:d6,shadowmap_vertex:f6,shadowmask_pars_fragment:p6,skinbase_vertex:m6,skinning_pars_vertex:g6,skinning_vertex:x6,skinnormal_vertex:y6,specularmap_fragment:v6,specularmap_pars_fragment:_6,tonemapping_fragment:b6,tonemapping_pars_fragment:M6,transmission_fragment:S6,transmission_pars_fragment:w6,uv_pars_fragment:T6,uv_pars_vertex:E6,uv_vertex:A6,worldpos_vertex:C6,background_vert:R6,background_frag:P6,backgroundCube_vert:I6,backgroundCube_frag:L6,cube_vert:D6,cube_frag:k6,depth_vert:F6,depth_frag:N6,distanceRGBA_vert:U6,distanceRGBA_frag:z6,equirect_vert:O6,equirect_frag:B6,linedashed_vert:V6,linedashed_frag:H6,meshbasic_vert:G6,meshbasic_frag:W6,meshlambert_vert:X6,meshlambert_frag:q6,meshmatcap_vert:Y6,meshmatcap_frag:K6,meshnormal_vert:Z6,meshnormal_frag:j6,meshphong_vert:J6,meshphong_frag:$6,meshphysical_vert:Q6,meshphysical_frag:ty,meshtoon_vert:ey,meshtoon_frag:ny,points_vert:iy,points_frag:sy,shadow_vert:ry,shadow_frag:oy,sprite_vert:ay,sprite_frag:cy},Gt={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},is={basic:{uniforms:Rn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Rn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new it(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Rn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Rn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Rn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new it(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Rn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Rn([Gt.points,Gt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Rn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Rn([Gt.common,Gt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Rn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Rn([Gt.sprite,Gt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:Rn([Gt.common,Gt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:Rn([Gt.lights,Gt.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};is.physical={uniforms:Rn([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var ph={r:0,b:0,g:0},Qr=new fi,ly=new pe;function hy(n,t,e,i,s,r,o){let a=new it(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,M=m(y);M===null?p(a,l):M&&M.isColor&&(p(M,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){let M=m(v);M&&(M.isCubeTexture||M.mapping===c0)?(h===void 0&&(h=new xe(new wn(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:$r(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qr.copy(v.backgroundRotation),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ly.makeRotationFromEuler(Qr)),h.material.toneMapped=De.getTransfer(M.colorSpace)!==Be,(d!==M||u!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=M,u=M.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new xe(new gi(2,2),new de({name:"BackgroundMaterial",uniforms:$r(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=De.getTransfer(M.colorSpace)!==Be,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(ph,Gd(n)),i.buffers.color.setClear(ph.r,ph.g,ph.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g,dispose:_}}function uy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(T,A,C,R,P){let L=!1,D=d(R,C,A);r!==D&&(r=D,c(r.object)),L=f(T,R,C,P),L&&m(T,R,C,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,v(T,A,C,R),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function d(T,A,C){let R=C.wireframe===!0,P=i[T.id];P===void 0&&(P={},i[T.id]=P);let L=P[A.id];L===void 0&&(L={},P[A.id]=L);let D=L[R];return D===void 0&&(D=u(l()),L[R]=D),D}function u(T){let A=[],C=[],R=[];for(let P=0;P<e;P++)A[P]=0,C[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:R,object:T,attributes:{},index:null}}function f(T,A,C,R){let P=r.attributes,L=A.attributes,D=0,z=C.getAttributes();for(let k in z)if(z[k].location>=0){let H=P[k],W=L[k];if(W===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(W=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(W=T.instanceColor)),H===void 0||H.attribute!==W||W&&H.data!==W.data)return!0;D++}return r.attributesNum!==D||r.index!==R}function m(T,A,C,R){let P={},L=A.attributes,D=0,z=C.getAttributes();for(let k in z)if(z[k].location>=0){let H=L[k];H===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(H=T.instanceColor));let W={};W.attribute=H,H&&H.data&&(W.data=H.data),P[k]=W,D++}r.attributes=P,r.attributesNum=D,r.index=R}function x(){let T=r.newAttributes;for(let A=0,C=T.length;A<C;A++)T[A]=0}function g(T){p(T,0)}function p(T,A){let C=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;C[T]=1,R[T]===0&&(n.enableVertexAttribArray(T),R[T]=1),P[T]!==A&&(n.vertexAttribDivisor(T,A),P[T]=A)}function _(){let T=r.newAttributes,A=r.enabledAttributes;for(let C=0,R=A.length;C<R;C++)A[C]!==T[C]&&(n.disableVertexAttribArray(C),A[C]=0)}function y(T,A,C,R,P,L,D){D===!0?n.vertexAttribIPointer(T,A,C,P,L):n.vertexAttribPointer(T,A,C,R,P,L)}function v(T,A,C,R){x();let P=R.attributes,L=C.getAttributes(),D=A.defaultAttributeValues;for(let z in L){let k=L[z];if(k.location>=0){let O=P[z];if(O===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(O=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(O=T.instanceColor)),O!==void 0){let H=O.normalized,W=O.itemSize,nt=t.get(O);if(nt===void 0)continue;let ot=nt.buffer,st=nt.type,J=nt.bytesPerElement,B=st===n.INT||st===n.UNSIGNED_INT||O.gpuType===Dl;if(O.isInterleavedBufferAttribute){let Y=O.data,at=Y.stride,ut=O.offset;if(Y.isInstancedInterleavedBuffer){for(let vt=0;vt<k.locationSize;vt++)p(k.location+vt,Y.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let vt=0;vt<k.locationSize;vt++)g(k.location+vt);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let vt=0;vt<k.locationSize;vt++)y(k.location+vt,W/k.locationSize,st,H,at*J,(ut+W/k.locationSize*vt)*J,B)}else{if(O.isInstancedBufferAttribute){for(let Y=0;Y<k.locationSize;Y++)p(k.location+Y,O.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Y=0;Y<k.locationSize;Y++)g(k.location+Y);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let Y=0;Y<k.locationSize;Y++)y(k.location+Y,W/k.locationSize,st,H,W*J,W/k.locationSize*Y*J,B)}}else if(D!==void 0){let H=D[z];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(k.location,H);break;case 3:n.vertexAttrib3fv(k.location,H);break;case 4:n.vertexAttrib4fv(k.location,H);break;default:n.vertexAttrib1fv(k.location,H)}}}}_()}function M(){E();for(let T in i){let A=i[T];for(let C in A){let R=A[C];for(let P in R)h(R[P].object),delete R[P];delete A[C]}delete i[T]}}function S(T){if(i[T.id]===void 0)return;let A=i[T.id];for(let C in A){let R=A[C];for(let P in R)h(R[P].object),delete R[P];delete A[C]}delete i[T.id]}function w(T){for(let A in i){let C=i[A];if(C[T.id]===void 0)continue;let R=C[T.id];for(let P in R)h(R[P].object),delete R[P];delete C[T.id]}}function E(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function dy(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==xi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===ta&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ui&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==zi&&!E)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:M,maxSamples:S}}function py(n){let t=this,e=null,i=0,s=!1,r=!1,o=new On,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,y=_*4,v=p.clippingState||null;l.value=v,v=h(m,u,y,f);for(let M=0;M!==y;++M)v[M]=e[M];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function my(n){let t=new WeakMap;function e(o,a){return a===Pl?o.mapping=jr:a===Il&&(o.mapping=Jr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pl||a===Il)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ra=4,tm=[.125,.215,.35,.446,.526,.582],no=20,Kd=new s0,em=new it,Zd=null,jd=0,Jd=0,$d=!1,eo=(1+Math.sqrt(5))/2,sa=1/eo,nm=[new F(-eo,sa,0),new F(eo,sa,0),new F(-sa,0,eo),new F(sa,0,eo),new F(0,eo,-sa),new F(0,eo,sa),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],gy=new F,xh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=gy}=r;Zd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zd,jd,Jd),this._renderer.xr.enabled=$d,t.scissorTest=!1,mh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===jr||t.mapping===Jr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:ta,format:xi,colorSpace:Vr,depthBuffer:!1},s=im(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=im(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xy(r)),this._blurMaterial=yy(r,t,e)}return s}_compileMaterial(t){let e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,Kd)}_sceneToCubeUV(t,e,i,s,r){let l=new vn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(em),d.toneMapping=Ps,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new $i({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),g=new xe(new wn,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(em),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let M=this._cubeSize;mh(s,v*M,y>2?M:0,M,M),d.setRenderTarget(s),p&&d.render(g,l),d.render(t,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===jr||t.mapping===Jr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;mh(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Kd)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nm[(s-r-1)%nm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new xe(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*no-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):no;g>no&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${no}`);let p=[],_=0;for(let w=0;w<no;++w){let E=w/x,b=Math.exp(-E*E/2);p.push(b),w===0?_+=b:w<g&&(_+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-i;let v=this._sizeLods[s],M=3*v*(s>y-ra?s-y+ra:0),S=4*(this._cubeSize-v);mh(e,M,S,3*v,2*v),l.setRenderTarget(e),l.render(d,Kd)}};function xy(n){let t=[],e=[],i=[],s=n,r=n-ra+1+tm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ra?l=tm[o-n+ra-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let S=0;S<f;S++){let w=S%3*2/3-1,E=S>2?0:-1,b=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];_.set(b,x*m*S),y.set(u,g*m*S);let T=[S,S,S,S,S,S];v.set(T,p*m*S)}let M=new ge;M.setAttribute("position",new Sn(_,x)),M.setAttribute("uv",new Sn(y,g)),M.setAttribute("faceIndex",new Sn(v,p)),t.push(M),s>ra&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function im(n,t,e){let i=new _n(n,t,e);return i.texture.mapping=c0,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function mh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function yy(n,t,e){let i=new Float32Array(no),s=new F(0,1,0);return new de({name:"SphericalGaussianBlur",defines:{n:no,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lf(),fragmentShader:`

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
		`,blending:Rs,depthTest:!1,depthWrite:!1})}function sm(){return new de({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lf(),fragmentShader:`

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
		`,blending:Rs,depthTest:!1,depthWrite:!1})}function rm(){return new de({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rs,depthTest:!1,depthWrite:!1})}function lf(){return`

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
	`}function vy(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Pl||l===Il,h=l===jr||l===Jr;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new xh(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new xh(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function _y(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Xo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function by(n,t,e,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],n.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,m=d.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){let M=_[y+0],S=_[y+1],w=_[y+2];u.push(M,S,S,w,w,M)}}else if(m!==void 0){let _=m.array;x=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let M=y+0,S=y+1,w=y+2;u.push(M,S,S,w,w,M)}}else return;let g=new(Hd(u)?Ha:Va)(u,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function My(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,u*o,m),e.update(f,i,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function d(u,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*x[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Sy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function wy(n,t,e){let i=new WeakMap,s=new Ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*M*4*d),w=new Ba(S,v,M,d);w.type=zi,w.needsUpdate=!0;let E=y*4;for(let T=0;T<d;T++){let A=g[T],C=p[T],R=_[T],P=v*M*4*T;for(let L=0;L<A.count;L++){let D=L*E;f===!0&&(s.fromBufferAttribute(A,L),S[P+D+0]=s.x,S[P+D+1]=s.y,S[P+D+2]=s.z,S[P+D+3]=0),m===!0&&(s.fromBufferAttribute(C,L),S[P+D+4]=s.x,S[P+D+5]=s.y,S[P+D+6]=s.z,S[P+D+7]=0),x===!0&&(s.fromBufferAttribute(R,L),S[P+D+8]=s.x,S[P+D+9]=s.y,S[P+D+10]=s.z,S[P+D+11]=R.itemSize===4?s.w:1)}}u={count:d,texture:w,size:new Bt(v,M)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Ty(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var wm=new Bn,om=new qr(1,1),Tm=new Ba,Em=new Jc,Am=new Wa,am=[],cm=[],lm=new Float32Array(16),hm=new Float32Array(9),um=new Float32Array(4);function aa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=am[s];if(r===void 0&&(r=new Float32Array(s),am[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function pn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function vh(n,t){let e=cm[t];e===void 0&&(e=new Int32Array(t),cm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ey(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2fv(this.addr,t),mn(e,t)}}function Cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;n.uniform3fv(this.addr,t),mn(e,t)}}function Ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4fv(this.addr,t),mn(e,t)}}function Py(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;um.set(i),n.uniformMatrix2fv(this.addr,!1,um),mn(e,i)}}function Iy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;hm.set(i),n.uniformMatrix3fv(this.addr,!1,hm),mn(e,i)}}function Ly(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;lm.set(i),n.uniformMatrix4fv(this.addr,!1,lm),mn(e,i)}}function Dy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ky(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2iv(this.addr,t),mn(e,t)}}function Fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3iv(this.addr,t),mn(e,t)}}function Ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4iv(this.addr,t),mn(e,t)}}function Uy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2uiv(this.addr,t),mn(e,t)}}function Oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3uiv(this.addr,t),mn(e,t)}}function By(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4uiv(this.addr,t),mn(e,t)}}function Vy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(om.compareFunction=zd,r=om):r=wm,e.setTexture2D(t||r,s)}function Hy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Em,s)}function Gy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Am,s)}function Wy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Tm,s)}function Xy(n){switch(n){case 5126:return Ey;case 35664:return Ay;case 35665:return Cy;case 35666:return Ry;case 35674:return Py;case 35675:return Iy;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return ky;case 35668:case 35672:return Fy;case 35669:case 35673:return Ny;case 5125:return Uy;case 36294:return zy;case 36295:return Oy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Wy}}function qy(n,t){n.uniform1fv(this.addr,t)}function Yy(n,t){let e=aa(t,this.size,2);n.uniform2fv(this.addr,e)}function Ky(n,t){let e=aa(t,this.size,3);n.uniform3fv(this.addr,e)}function Zy(n,t){let e=aa(t,this.size,4);n.uniform4fv(this.addr,e)}function jy(n,t){let e=aa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jy(n,t){let e=aa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function $y(n,t){let e=aa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Qy(n,t){n.uniform1iv(this.addr,t)}function tv(n,t){n.uniform2iv(this.addr,t)}function ev(n,t){n.uniform3iv(this.addr,t)}function nv(n,t){n.uniform4iv(this.addr,t)}function iv(n,t){n.uniform1uiv(this.addr,t)}function sv(n,t){n.uniform2uiv(this.addr,t)}function rv(n,t){n.uniform3uiv(this.addr,t)}function ov(n,t){n.uniform4uiv(this.addr,t)}function av(n,t,e){let i=this.cache,s=t.length,r=vh(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||wm,r[o])}function cv(n,t,e){let i=this.cache,s=t.length,r=vh(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Em,r[o])}function lv(n,t,e){let i=this.cache,s=t.length,r=vh(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Am,r[o])}function hv(n,t,e){let i=this.cache,s=t.length,r=vh(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Tm,r[o])}function uv(n){switch(n){case 5126:return qy;case 35664:return Yy;case 35665:return Ky;case 35666:return Zy;case 35674:return jy;case 35675:return Jy;case 35676:return $y;case 5124:case 35670:return Qy;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return hv}}var tf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xy(e.type)}},ef=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uv(e.type)}},nf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Qd=/(\w+)(\])?(\[|\.)?/g;function dm(n,t){n.seq.push(t),n.map[t.id]=t}function dv(n,t,e){let i=n.name,s=i.length;for(Qd.lastIndex=0;;){let r=Qd.exec(i),o=Qd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){dm(e,c===void 0?new tf(a,n,t):new ef(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new nf(a),dm(e,d)),e=d}}}var oa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);dv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function fm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var fv=37297,pv=0;function mv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var pm=new ue;function gv(n){De._getMatrix(pm,De.workingColorSpace,n);let t=`mat3( ${pm.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(n)){case Ua:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function mm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+mv(n.getShaderSource(t),a)}else return r}function xv(n,t){let e=gv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function yv(n,t){let e;switch(t){case I1:e="Linear";break;case L1:e="Reinhard";break;case D1:e="Cineon";break;case k1:e="ACESFilmic";break;case N1:e="AgX";break;case U1:e="Neutral";break;case F1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gh=new F;function vv(){De.getLuminanceCoefficients(gh);let n=gh.x.toFixed(4),t=gh.y.toFixed(4),e=gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(p0).join(`
`)}function bv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Mv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function p0(n){return n!==""}function gm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function sf(n){return n.replace(Sv,Tv)}var wv=new Map;function Tv(n,t){let e=be[t];if(e===void 0){let i=wv.get(t);if(i!==void 0)e=be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return sf(e)}var Ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ym(n){return n.replace(Ev,Av)}function Av(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Cv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ad?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===h1?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function Rv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case jr:case Jr:t="ENVMAP_TYPE_CUBE";break;case c0:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Jr&&(t="ENVMAP_MODE_REFRACTION"),t}function Iv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Rl:t="ENVMAP_BLENDING_MULTIPLY";break;case R1:t="ENVMAP_BLENDING_MIX";break;case P1:t="ENVMAP_BLENDING_ADD";break}return t}function Lv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Dv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Cv(e),c=Rv(e),h=Pv(e),d=Iv(e),u=Lv(e),f=_v(e),m=bv(r),x=s.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(p0).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(p0).join(`
`),p.length>0&&(p+=`
`)):(g=[vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(p0).join(`
`),p=[vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ps?"#define TONE_MAPPING":"",e.toneMapping!==Ps?be.tonemapping_pars_fragment:"",e.toneMapping!==Ps?yv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,xv("linearToOutputTexel",e.outputColorSpace),vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(p0).join(`
`)),o=sf(o),o=gm(o,e),o=xm(o,e),a=sf(a),a=gm(a,e),a=xm(a,e),o=ym(o),a=ym(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+o,v=_+p+a,M=fm(s,s.VERTEX_SHADER,y),S=fm(s,s.FRAGMENT_SHADER,v);s.attachShader(x,M),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(A){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",R=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(S)||"",L=C.trim(),D=R.trim(),z=P.trim(),k=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,S);else{let H=mm(s,M,"vertex"),W=mm(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+H+`
`+W)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||z==="")&&(O=!1);O&&(A.diagnostics={runnable:k,programLog:L,vertexShader:{log:D,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(M),s.deleteShader(S),E=new oa(s,x),b=Mv(s,x)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,fv)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var kv=0,rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new of(t),e.set(t,i)),i}},of=class{constructor(t){this.id=kv++,this.code=t,this.usedTimes=0}};function Fv(n,t,e,i,s,r,o){let a=new Yo,l=new rf,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,T,A,C,R){let P=C.fog,L=R.geometry,D=b.isMeshStandardMaterial?C.environment:null,z=(b.isMeshStandardMaterial?e:t).get(b.envMap||D),k=z&&z.mapping===c0?z.image.height:null,O=m[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let H=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,W=H!==void 0?H.length:0,nt=0;L.morphAttributes.position!==void 0&&(nt=1),L.morphAttributes.normal!==void 0&&(nt=2),L.morphAttributes.color!==void 0&&(nt=3);let ot,st,J,B;if(O){let ke=is[O];ot=ke.vertexShader,st=ke.fragmentShader}else ot=b.vertexShader,st=b.fragmentShader,l.update(b),J=l.getVertexShaderID(b),B=l.getFragmentShaderID(b);let Y=n.getRenderTarget(),at=n.state.buffers.depth.getReversed(),ut=R.isInstancedMesh===!0,vt=R.isBatchedMesh===!0,mt=!!b.map,ne=!!b.matcap,V=!!z,Pt=!!b.aoMap,Yt=!!b.lightMap,Vt=!!b.bumpMap,Dt=!!b.normalMap,wt=!!b.displacementMap,_t=!!b.emissiveMap,Qt=!!b.metalnessMap,et=!!b.roughnessMap,rt=b.anisotropy>0,N=b.clearcoat>0,I=b.dispersion>0,X=b.iridescence>0,j=b.sheen>0,ft=b.transmission>0,Q=rt&&!!b.anisotropyMap,It=N&&!!b.clearcoatMap,yt=N&&!!b.clearcoatNormalMap,zt=N&&!!b.clearcoatRoughnessMap,Lt=X&&!!b.iridescenceMap,pt=X&&!!b.iridescenceThicknessMap,Ft=j&&!!b.sheenColorMap,ie=j&&!!b.sheenRoughnessMap,At=!!b.specularMap,Rt=!!b.specularColorMap,ee=!!b.specularIntensityMap,q=ft&&!!b.transmissionMap,Mt=ft&&!!b.thicknessMap,Ct=!!b.gradientMap,qt=!!b.alphaMap,Tt=b.alphaTest>0,gt=!!b.alphaHash,te=!!b.extensions,ae=Ps;b.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ae=n.toneMapping);let He={shaderID:O,shaderType:b.type,shaderName:b.name,vertexShader:ot,fragmentShader:st,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:B,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:vt,batchingColor:vt&&R._colorsTexture!==null,instancing:ut,instancingColor:ut&&R.instanceColor!==null,instancingMorph:ut&&R.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Vr,alphaToCoverage:!!b.alphaToCoverage,map:mt,matcap:ne,envMap:V,envMapMode:V&&z.mapping,envMapCubeUVHeight:k,aoMap:Pt,lightMap:Yt,bumpMap:Vt,normalMap:Dt,displacementMap:u&&wt,emissiveMap:_t,normalMapObjectSpace:Dt&&b.normalMapType===V1,normalMapTangentSpace:Dt&&b.normalMapType===fh,metalnessMap:Qt,roughnessMap:et,anisotropy:rt,anisotropyMap:Q,clearcoat:N,clearcoatMap:It,clearcoatNormalMap:yt,clearcoatRoughnessMap:zt,dispersion:I,iridescence:X,iridescenceMap:Lt,iridescenceThicknessMap:pt,sheen:j,sheenColorMap:Ft,sheenRoughnessMap:ie,specularMap:At,specularColorMap:Rt,specularIntensityMap:ee,transmission:ft,transmissionMap:q,thicknessMap:Mt,gradientMap:Ct,opaque:b.transparent===!1&&b.blending===Or&&b.alphaToCoverage===!1,alphaMap:qt,alphaTest:Tt,alphaHash:gt,combine:b.combine,mapUv:mt&&x(b.map.channel),aoMapUv:Pt&&x(b.aoMap.channel),lightMapUv:Yt&&x(b.lightMap.channel),bumpMapUv:Vt&&x(b.bumpMap.channel),normalMapUv:Dt&&x(b.normalMap.channel),displacementMapUv:wt&&x(b.displacementMap.channel),emissiveMapUv:_t&&x(b.emissiveMap.channel),metalnessMapUv:Qt&&x(b.metalnessMap.channel),roughnessMapUv:et&&x(b.roughnessMap.channel),anisotropyMapUv:Q&&x(b.anisotropyMap.channel),clearcoatMapUv:It&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:yt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ie&&x(b.sheenRoughnessMap.channel),specularMapUv:At&&x(b.specularMap.channel),specularColorMapUv:Rt&&x(b.specularColorMap.channel),specularIntensityMapUv:ee&&x(b.specularIntensityMap.channel),transmissionMapUv:q&&x(b.transmissionMap.channel),thicknessMapUv:Mt&&x(b.thicknessMap.channel),alphaMapUv:qt&&x(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Dt||rt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(mt||qt),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:at,skinning:R.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:nt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:mt&&b.map.isVideoTexture===!0&&De.getTransfer(b.map.colorSpace)===Be,decodeVideoTextureEmissive:_t&&b.emissiveMap.isVideoTexture===!0&&De.getTransfer(b.emissiveMap.colorSpace)===Be,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Yn,flipSided:b.side===Vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:te&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&b.extensions.multiDraw===!0||vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function p(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)T.push(A),T.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(_(T,b),y(T,b),T.push(n.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function _(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function y(b,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let T=m[b.type],A;if(T){let C=is[T];A=$1.clone(C.uniforms)}else A=b.uniforms;return A}function M(b,T){let A;for(let C=0,R=h.length;C<R;C++){let P=h[C];if(P.cacheKey===T){A=P,++A.usedTimes;break}}return A===void 0&&(A=new Dv(n,T,b,r),h.push(A)),A}function S(b){if(--b.usedTimes===0){let T=h.indexOf(b);h[T]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:E}}function Nv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Uv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function _m(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function bm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,f,m,x,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function a(d,u,f,m,x,g){let p=o(d,u,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,m,x,g){let p=o(d,u,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||Uv),i.length>1&&i.sort(u||_m),s.length>1&&s.sort(u||_m)}function h(){for(let d=t,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function zv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new bm,n.set(i,[o])):s>=r.length?(o=new bm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ov(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new it};break;case"SpotLight":e={position:new F,direction:new F,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new it,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new it,groundColor:new it};break;case"RectAreaLight":e={color:new it,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function Bv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Vv=0;function Hv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Gv(n){let t=new Ov,e=Bv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new pe,o=new pe;function a(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,_=0,y=0,v=0,M=0,S=0,w=0;c.sort(Hv);for(let b=0,T=c.length;b<T;b++){let A=c[b],C=A.color,R=A.intensity,P=A.distance,L=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=C.r*R,d+=C.g*R,u+=C.b*R;else if(A.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(A.sh.coefficients[D],R);w++}else if(A.isDirectionalLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,k=e.get(A);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=L,i.directionalShadowMatrix[f]=A.shadow.matrix,_++}i.directional[f]=D,f++}else if(A.isSpotLight){let D=t.get(A);D.position.setFromMatrixPosition(A.matrixWorld),D.color.copy(C).multiplyScalar(R),D.distance=P,D.coneCos=Math.cos(A.angle),D.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),D.decay=A.decay,i.spot[x]=D;let z=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,z.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[x]=z.matrix,A.castShadow){let k=e.get(A);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=L,v++}x++}else if(A.isRectAreaLight){let D=t.get(A);D.color.copy(C).multiplyScalar(R),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=D,g++}else if(A.isPointLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),D.distance=A.distance,D.decay=A.decay,A.castShadow){let z=A.shadow,k=e.get(A);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,k.shadowCameraNear=z.camera.near,k.shadowCameraFar=z.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=L,i.pointShadowMatrix[m]=A.shadow.matrix,y++}i.point[m]=D,m++}else if(A.isHemisphereLight){let D=t.get(A);D.skyColor.copy(A.color).multiplyScalar(R),D.groundColor.copy(A.groundColor).multiplyScalar(R),i.hemi[p]=D,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Gt.LTC_FLOAT_1,i.rectAreaLTC2=Gt.LTC_FLOAT_2):(i.rectAreaLTC1=Gt.LTC_HALF_1,i.rectAreaLTC2=Gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let E=i.hash;(E.directionalLength!==f||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==_||E.numPointShadows!==y||E.numSpotShadows!==v||E.numSpotMaps!==M||E.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,E.directionalLength=f,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=_,E.numPointShadows=y,E.numSpotShadows=v,E.numSpotMaps=M,E.numLightProbes=w,i.version=Vv++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Mm(n){let t=new Gv(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Wv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Mm(n),t.set(s,[a])):r>=o.length?(a=new Mm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qv=`uniform sampler2D shadow_pass;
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
}`;function Yv(n,t,e){let i=new sr,s=new Bt,r=new Bt,o=new Ye,a=new hl({depthPacking:B1}),l=new ul,c={},h=e.maxTextureSize,d={[Ts]:Vn,[Vn]:Ts,[Yn]:Yn},u=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Xv,fragmentShader:qv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new ge;m.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xe(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ad;let p=this.type;this.render=function(S,w,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),T=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Rs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=p!==Qi&&this.type===Qi,P=p===Qi&&this.type!==Qi;for(let L=0,D=S.length;L<D;L++){let z=S[L],k=z.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let O=k.getFrameExtents();if(s.multiply(O),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,k.mapSize.y=r.y)),k.map===null||R===!0||P===!0){let W=this.type!==Qi?{minFilter:qn,magFilter:qn}:{};k.map!==null&&k.map.dispose(),k.map=new _n(s.x,s.y,W),k.map.texture.name=z.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let H=k.getViewportCount();for(let W=0;W<H;W++){let nt=k.getViewport(W);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),C.viewport(o),k.updateMatrices(z,W),i=k.getFrustum(),v(w,E,k.camera,z,this.type)}k.isPointLightShadow!==!0&&this.type===Qi&&_(k,E),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,T,A)};function _(S,w){let E=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new _n(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,E,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,E,f,x,null)}function y(S,w,E,b){let T=null,A=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)T=A;else if(T=E.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let C=T.uuid,R=w.uuid,P=c[C];P===void 0&&(P={},c[C]=P);let L=P[R];L===void 0&&(L=T.clone(),P[R]=L,w.addEventListener("dispose",M)),T=L}if(T.visible=w.visible,T.wireframe=w.wireframe,b===Qi?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:d[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=n.properties.get(T);C.light=E}return T}function v(S,w,E,b,T){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===Qi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let R=t.update(S),P=S.material;if(Array.isArray(P)){let L=R.groups;for(let D=0,z=L.length;D<z;D++){let k=L[D],O=P[k.materialIndex];if(O&&O.visible){let H=y(S,O,b,T);S.onBeforeShadow(n,S,w,E,R,H,k),n.renderBufferDirect(E,null,R,H,S,k),S.onAfterShadow(n,S,w,E,R,H,k)}}}else if(P.visible){let L=y(S,P,b,T);S.onBeforeShadow(n,S,w,E,R,L,null),n.renderBufferDirect(E,null,R,L,S,null),S.onAfterShadow(n,S,w,E,R,L,null)}}let C=S.children;for(let R=0,P=C.length;R<P;R++)v(C[R],w,E,b,T)}function M(S){S.target.removeEventListener("dispose",M);for(let E in c){let b=c[E],T=S.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}var Kv={[Ml]:Sl,[wl]:Al,[Tl]:Cl,[Br]:El,[Sl]:Ml,[Al]:wl,[Cl]:Tl,[El]:Br};function Zv(n,t){function e(){let q=!1,Mt=new Ye,Ct=null,qt=new Ye(0,0,0,0);return{setMask:function(Tt){Ct!==Tt&&!q&&(n.colorMask(Tt,Tt,Tt,Tt),Ct=Tt)},setLocked:function(Tt){q=Tt},setClear:function(Tt,gt,te,ae,He){He===!0&&(Tt*=ae,gt*=ae,te*=ae),Mt.set(Tt,gt,te,ae),qt.equals(Mt)===!1&&(n.clearColor(Tt,gt,te,ae),qt.copy(Mt))},reset:function(){q=!1,Ct=null,qt.set(-1,0,0,0)}}}function i(){let q=!1,Mt=!1,Ct=null,qt=null,Tt=null;return{setReversed:function(gt){if(Mt!==gt){let te=t.get("EXT_clip_control");gt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Mt=gt;let ae=Tt;Tt=null,this.setClear(ae)}},getReversed:function(){return Mt},setTest:function(gt){gt?Y(n.DEPTH_TEST):at(n.DEPTH_TEST)},setMask:function(gt){Ct!==gt&&!q&&(n.depthMask(gt),Ct=gt)},setFunc:function(gt){if(Mt&&(gt=Kv[gt]),qt!==gt){switch(gt){case Ml:n.depthFunc(n.NEVER);break;case Sl:n.depthFunc(n.ALWAYS);break;case wl:n.depthFunc(n.LESS);break;case Br:n.depthFunc(n.LEQUAL);break;case Tl:n.depthFunc(n.EQUAL);break;case El:n.depthFunc(n.GEQUAL);break;case Al:n.depthFunc(n.GREATER);break;case Cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}qt=gt}},setLocked:function(gt){q=gt},setClear:function(gt){Tt!==gt&&(Mt&&(gt=1-gt),n.clearDepth(gt),Tt=gt)},reset:function(){q=!1,Ct=null,qt=null,Tt=null,Mt=!1}}}function s(){let q=!1,Mt=null,Ct=null,qt=null,Tt=null,gt=null,te=null,ae=null,He=null;return{setTest:function(ke){q||(ke?Y(n.STENCIL_TEST):at(n.STENCIL_TEST))},setMask:function(ke){Mt!==ke&&!q&&(n.stencilMask(ke),Mt=ke)},setFunc:function(ke,ht,$t){(Ct!==ke||qt!==ht||Tt!==$t)&&(n.stencilFunc(ke,ht,$t),Ct=ke,qt=ht,Tt=$t)},setOp:function(ke,ht,$t){(gt!==ke||te!==ht||ae!==$t)&&(n.stencilOp(ke,ht,$t),gt=ke,te=ht,ae=$t)},setLocked:function(ke){q=ke},setClear:function(ke){He!==ke&&(n.clearStencil(ke),He=ke)},reset:function(){q=!1,Mt=null,Ct=null,qt=null,Tt=null,gt=null,te=null,ae=null,He=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,M=null,S=null,w=new it(0,0,0),E=0,b=!1,T=null,A=null,C=null,R=null,P=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,z=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=z>=2);let O=null,H={},W=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),ot=new Ye().fromArray(W),st=new Ye().fromArray(nt);function J(q,Mt,Ct,qt){let Tt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(q,gt),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<Ct;te++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,qt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(Mt+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return gt}let B={};B[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(n.DEPTH_TEST),o.setFunc(Br),Vt(!1),Dt(Ed),Y(n.CULL_FACE),Pt(Rs);function Y(q){h[q]!==!0&&(n.enable(q),h[q]=!0)}function at(q){h[q]!==!1&&(n.disable(q),h[q]=!1)}function ut(q,Mt){return d[q]!==Mt?(n.bindFramebuffer(q,Mt),d[q]=Mt,q===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Mt),q===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Mt),!0):!1}function vt(q,Mt){let Ct=f,qt=!1;if(q){Ct=u.get(Mt),Ct===void 0&&(Ct=[],u.set(Mt,Ct));let Tt=q.textures;if(Ct.length!==Tt.length||Ct[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,te=Tt.length;gt<te;gt++)Ct[gt]=n.COLOR_ATTACHMENT0+gt;Ct.length=Tt.length,qt=!0}}else Ct[0]!==n.BACK&&(Ct[0]=n.BACK,qt=!0);qt&&n.drawBuffers(Ct)}function mt(q){return m!==q?(n.useProgram(q),m=q,!0):!1}let ne={[nr]:n.FUNC_ADD,[d1]:n.FUNC_SUBTRACT,[f1]:n.FUNC_REVERSE_SUBTRACT};ne[p1]=n.MIN,ne[m1]=n.MAX;let V={[g1]:n.ZERO,[x1]:n.ONE,[y1]:n.SRC_COLOR,[Gc]:n.SRC_ALPHA,[w1]:n.SRC_ALPHA_SATURATE,[M1]:n.DST_COLOR,[_1]:n.DST_ALPHA,[v1]:n.ONE_MINUS_SRC_COLOR,[Wc]:n.ONE_MINUS_SRC_ALPHA,[S1]:n.ONE_MINUS_DST_COLOR,[b1]:n.ONE_MINUS_DST_ALPHA,[T1]:n.CONSTANT_COLOR,[E1]:n.ONE_MINUS_CONSTANT_COLOR,[A1]:n.CONSTANT_ALPHA,[C1]:n.ONE_MINUS_CONSTANT_ALPHA};function Pt(q,Mt,Ct,qt,Tt,gt,te,ae,He,ke){if(q===Rs){x===!0&&(at(n.BLEND),x=!1);return}if(x===!1&&(Y(n.BLEND),x=!0),q!==u1){if(q!==g||ke!==b){if((p!==nr||v!==nr)&&(n.blendEquation(n.FUNC_ADD),p=nr,v=nr),ke)switch(q){case Or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ii:n.blendFunc(n.ONE,n.ONE);break;case Cd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ii:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Cd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}_=null,y=null,M=null,S=null,w.set(0,0,0),E=0,g=q,b=ke}return}Tt=Tt||Mt,gt=gt||Ct,te=te||qt,(Mt!==p||Tt!==v)&&(n.blendEquationSeparate(ne[Mt],ne[Tt]),p=Mt,v=Tt),(Ct!==_||qt!==y||gt!==M||te!==S)&&(n.blendFuncSeparate(V[Ct],V[qt],V[gt],V[te]),_=Ct,y=qt,M=gt,S=te),(ae.equals(w)===!1||He!==E)&&(n.blendColor(ae.r,ae.g,ae.b,He),w.copy(ae),E=He),g=q,b=!1}function Yt(q,Mt){q.side===Yn?at(n.CULL_FACE):Y(n.CULL_FACE);let Ct=q.side===Vn;Mt&&(Ct=!Ct),Vt(Ct),q.blending===Or&&q.transparent===!1?Pt(Rs):Pt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let qt=q.stencilWrite;a.setTest(qt),qt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),_t(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):at(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(q){T!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),T=q)}function Dt(q){q!==c1?(Y(n.CULL_FACE),q!==A&&(q===Ed?n.cullFace(n.BACK):q===l1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):at(n.CULL_FACE),A=q}function wt(q){q!==C&&(D&&n.lineWidth(q),C=q)}function _t(q,Mt,Ct){q?(Y(n.POLYGON_OFFSET_FILL),(R!==Mt||P!==Ct)&&(n.polygonOffset(Mt,Ct),R=Mt,P=Ct)):at(n.POLYGON_OFFSET_FILL)}function Qt(q){q?Y(n.SCISSOR_TEST):at(n.SCISSOR_TEST)}function et(q){q===void 0&&(q=n.TEXTURE0+L-1),O!==q&&(n.activeTexture(q),O=q)}function rt(q,Mt,Ct){Ct===void 0&&(O===null?Ct=n.TEXTURE0+L-1:Ct=O);let qt=H[Ct];qt===void 0&&(qt={type:void 0,texture:void 0},H[Ct]=qt),(qt.type!==q||qt.texture!==Mt)&&(O!==Ct&&(n.activeTexture(Ct),O=Ct),n.bindTexture(q,Mt||B[q]),qt.type=q,qt.texture=Mt)}function N(){let q=H[O];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function j(){try{n.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ft(){try{n.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function yt(){try{n.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function zt(){try{n.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Lt(){try{n.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pt(){try{n.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ft(q){ot.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),ot.copy(q))}function ie(q){st.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),st.copy(q))}function At(q,Mt){let Ct=c.get(Mt);Ct===void 0&&(Ct=new WeakMap,c.set(Mt,Ct));let qt=Ct.get(q);qt===void 0&&(qt=n.getUniformBlockIndex(Mt,q.name),Ct.set(q,qt))}function Rt(q,Mt){let qt=c.get(Mt).get(q);l.get(Mt)!==qt&&(n.uniformBlockBinding(Mt,qt,q.__bindingPointIndex),l.set(Mt,qt))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},O=null,H={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,M=null,S=null,w=new it(0,0,0),E=0,b=!1,T=null,A=null,C=null,R=null,P=null,ot.set(0,0,n.canvas.width,n.canvas.height),st.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:at,bindFramebuffer:ut,drawBuffers:vt,useProgram:mt,setBlending:Pt,setMaterial:Yt,setFlipSided:Vt,setCullFace:Dt,setLineWidth:wt,setPolygonOffset:_t,setScissorTest:Qt,activeTexture:et,bindTexture:rt,unbindTexture:N,compressedTexImage2D:I,compressedTexImage3D:X,texImage2D:Lt,texImage3D:pt,updateUBOMapping:At,uniformBlockBinding:Rt,texStorage2D:yt,texStorage3D:zt,texSubImage2D:j,texSubImage3D:ft,compressedTexSubImage2D:Q,compressedTexSubImage3D:It,scissor:Ft,viewport:ie,reset:ee}}function jv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,I){return f?new OffscreenCanvas(N,I):Oa("canvas")}function x(N,I,X){let j=1,ft=rt(N);if((ft.width>X||ft.height>X)&&(j=X/Math.max(ft.width,ft.height)),j<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Q=Math.floor(j*ft.width),It=Math.floor(j*ft.height);d===void 0&&(d=m(Q,It));let yt=I?m(Q,It):d;return yt.width=Q,yt.height=It,yt.getContext("2d").drawImage(N,0,0,Q,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Q+"x"+It+")."),yt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),N;return N}function g(N){return N.generateMipmaps}function p(N){n.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(N,I,X,j,ft=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Q=I;if(I===n.RED&&(X===n.FLOAT&&(Q=n.R32F),X===n.HALF_FLOAT&&(Q=n.R16F),X===n.UNSIGNED_BYTE&&(Q=n.R8)),I===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.R8UI),X===n.UNSIGNED_SHORT&&(Q=n.R16UI),X===n.UNSIGNED_INT&&(Q=n.R32UI),X===n.BYTE&&(Q=n.R8I),X===n.SHORT&&(Q=n.R16I),X===n.INT&&(Q=n.R32I)),I===n.RG&&(X===n.FLOAT&&(Q=n.RG32F),X===n.HALF_FLOAT&&(Q=n.RG16F),X===n.UNSIGNED_BYTE&&(Q=n.RG8)),I===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RG8UI),X===n.UNSIGNED_SHORT&&(Q=n.RG16UI),X===n.UNSIGNED_INT&&(Q=n.RG32UI),X===n.BYTE&&(Q=n.RG8I),X===n.SHORT&&(Q=n.RG16I),X===n.INT&&(Q=n.RG32I)),I===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),X===n.UNSIGNED_INT&&(Q=n.RGB32UI),X===n.BYTE&&(Q=n.RGB8I),X===n.SHORT&&(Q=n.RGB16I),X===n.INT&&(Q=n.RGB32I)),I===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),X===n.UNSIGNED_INT&&(Q=n.RGBA32UI),X===n.BYTE&&(Q=n.RGBA8I),X===n.SHORT&&(Q=n.RGBA16I),X===n.INT&&(Q=n.RGBA32I)),I===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),I===n.RGBA){let It=ft?Ua:De.getTransfer(j);X===n.FLOAT&&(Q=n.RGBA32F),X===n.HALF_FLOAT&&(Q=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Q=It===Be?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(N,I){let X;return N?I===null||I===es||I===ea?X=n.DEPTH24_STENCIL8:I===zi?X=n.DEPTH32F_STENCIL8:I===Qo&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===es||I===ea?X=n.DEPTH_COMPONENT24:I===zi?X=n.DEPTH_COMPONENT32F:I===Qo&&(X=n.DEPTH_COMPONENT16),X}function M(N,I){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==qn&&N.minFilter!==ei?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function S(N){let I=N.target;I.removeEventListener("dispose",S),E(I),I.isVideoTexture&&h.delete(I)}function w(N){let I=N.target;I.removeEventListener("dispose",w),T(I)}function E(N){let I=i.get(N);if(I.__webglInit===void 0)return;let X=N.source,j=u.get(X);if(j){let ft=j[I.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&b(N),Object.keys(j).length===0&&u.delete(X)}i.remove(N)}function b(N){let I=i.get(N);n.deleteTexture(I.__webglTexture);let X=N.source,j=u.get(X);delete j[I.__cacheKey],o.memory.textures--}function T(N){let I=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(I.__webglFramebuffer[j]))for(let ft=0;ft<I.__webglFramebuffer[j].length;ft++)n.deleteFramebuffer(I.__webglFramebuffer[j][ft]);else n.deleteFramebuffer(I.__webglFramebuffer[j]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[j])}else{if(Array.isArray(I.__webglFramebuffer))for(let j=0;j<I.__webglFramebuffer.length;j++)n.deleteFramebuffer(I.__webglFramebuffer[j]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let j=0;j<I.__webglColorRenderbuffer.length;j++)I.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[j]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let X=N.textures;for(let j=0,ft=X.length;j<ft;j++){let Q=i.get(X[j]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(X[j])}i.remove(N)}let A=0;function C(){A=0}function R(){let N=A;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),A+=1,N}function P(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()}function L(N,I){let X=i.get(N);if(N.isVideoTexture&&Qt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let j=N.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(X,N,I);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+I)}function D(N,I){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){B(X,N,I);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+I)}function z(N,I){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){B(X,N,I);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+I)}function k(N,I){let X=i.get(N);if(N.version>0&&X.__version!==N.version){Y(X,N,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+I)}let O={[Xc]:n.REPEAT,[er]:n.CLAMP_TO_EDGE,[qc]:n.MIRRORED_REPEAT},H={[qn]:n.NEAREST,[z1]:n.NEAREST_MIPMAP_NEAREST,[l0]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[Ll]:n.LINEAR_MIPMAP_NEAREST,[ts]:n.LINEAR_MIPMAP_LINEAR},W={[H1]:n.NEVER,[K1]:n.ALWAYS,[G1]:n.LESS,[zd]:n.LEQUAL,[W1]:n.EQUAL,[Y1]:n.GEQUAL,[X1]:n.GREATER,[q1]:n.NOTEQUAL};function nt(N,I){if(I.type===zi&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===ei||I.magFilter===Ll||I.magFilter===l0||I.magFilter===ts||I.minFilter===ei||I.minFilter===Ll||I.minFilter===l0||I.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,O[I.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,O[I.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,O[I.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,H[I.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,H[I.minFilter]),I.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,W[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===qn||I.minFilter!==l0&&I.minFilter!==ts||I.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function ot(N,I){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",S));let j=I.source,ft=u.get(j);ft===void 0&&(ft={},u.set(j,ft));let Q=P(I);if(Q!==N.__cacheKey){ft[Q]===void 0&&(ft[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ft[Q].usedTimes++;let It=ft[N.__cacheKey];It!==void 0&&(ft[N.__cacheKey].usedTimes--,It.usedTimes===0&&b(I)),N.__cacheKey=Q,N.__webglTexture=ft[Q].texture}return X}function st(N,I,X){return Math.floor(Math.floor(N/X)/I)}function J(N,I,X,j){let Q=N.updateRanges;if(Q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,X,j,I.data);else{Q.sort((pt,Ft)=>pt.start-Ft.start);let It=0;for(let pt=1;pt<Q.length;pt++){let Ft=Q[It],ie=Q[pt],At=Ft.start+Ft.count,Rt=st(ie.start,I.width,4),ee=st(Ft.start,I.width,4);ie.start<=At+1&&Rt===ee&&st(ie.start+ie.count-1,I.width,4)===Rt?Ft.count=Math.max(Ft.count,ie.start+ie.count-Ft.start):(++It,Q[It]=ie)}Q.length=It+1;let yt=n.getParameter(n.UNPACK_ROW_LENGTH),zt=n.getParameter(n.UNPACK_SKIP_PIXELS),Lt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let pt=0,Ft=Q.length;pt<Ft;pt++){let ie=Q[pt],At=Math.floor(ie.start/4),Rt=Math.ceil(ie.count/4),ee=At%I.width,q=Math.floor(At/I.width),Mt=Rt,Ct=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,q),e.texSubImage2D(n.TEXTURE_2D,0,ee,q,Mt,Ct,X,j,I.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,yt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function B(N,I,X){let j=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(j=n.TEXTURE_3D);let ft=ot(N,I),Q=I.source;e.bindTexture(j,N.__webglTexture,n.TEXTURE0+X);let It=i.get(Q);if(Q.version!==It.__version||ft===!0){e.activeTexture(n.TEXTURE0+X);let yt=De.getPrimaries(De.workingColorSpace),zt=I.colorSpace===Is?null:De.getPrimaries(I.colorSpace),Lt=I.colorSpace===Is||yt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let pt=x(I.image,!1,s.maxTextureSize);pt=et(I,pt);let Ft=r.convert(I.format,I.colorSpace),ie=r.convert(I.type),At=y(I.internalFormat,Ft,ie,I.colorSpace,I.isVideoTexture);nt(j,I);let Rt,ee=I.mipmaps,q=I.isVideoTexture!==!0,Mt=It.__version===void 0||ft===!0,Ct=Q.dataReady,qt=M(I,pt);if(I.isDepthTexture)At=v(I.format===na,I.type),Mt&&(q?e.texStorage2D(n.TEXTURE_2D,1,At,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,At,pt.width,pt.height,0,Ft,ie,null));else if(I.isDataTexture)if(ee.length>0){q&&Mt&&e.texStorage2D(n.TEXTURE_2D,qt,At,ee[0].width,ee[0].height);for(let Tt=0,gt=ee.length;Tt<gt;Tt++)Rt=ee[Tt],q?Ct&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Rt.width,Rt.height,Ft,ie,Rt.data):e.texImage2D(n.TEXTURE_2D,Tt,At,Rt.width,Rt.height,0,Ft,ie,Rt.data);I.generateMipmaps=!1}else q?(Mt&&e.texStorage2D(n.TEXTURE_2D,qt,At,pt.width,pt.height),Ct&&J(I,pt,Ft,ie)):e.texImage2D(n.TEXTURE_2D,0,At,pt.width,pt.height,0,Ft,ie,pt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){q&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,At,ee[0].width,ee[0].height,pt.depth);for(let Tt=0,gt=ee.length;Tt<gt;Tt++)if(Rt=ee[Tt],I.format!==xi)if(Ft!==null)if(q){if(Ct)if(I.layerUpdates.size>0){let te=Yd(Rt.width,Rt.height,I.format,I.type);for(let ae of I.layerUpdates){let He=Rt.data.subarray(ae*te/Rt.data.BYTES_PER_ELEMENT,(ae+1)*te/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,ae,Rt.width,Rt.height,1,Ft,He)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,Rt.width,Rt.height,pt.depth,Ft,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Tt,At,Rt.width,Rt.height,pt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,Rt.width,Rt.height,pt.depth,Ft,ie,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Tt,At,Rt.width,Rt.height,pt.depth,0,Ft,ie,Rt.data)}else{q&&Mt&&e.texStorage2D(n.TEXTURE_2D,qt,At,ee[0].width,ee[0].height);for(let Tt=0,gt=ee.length;Tt<gt;Tt++)Rt=ee[Tt],I.format!==xi?Ft!==null?q?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,Tt,0,0,Rt.width,Rt.height,Ft,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,Tt,At,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Ct&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Rt.width,Rt.height,Ft,ie,Rt.data):e.texImage2D(n.TEXTURE_2D,Tt,At,Rt.width,Rt.height,0,Ft,ie,Rt.data)}else if(I.isDataArrayTexture)if(q){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,At,pt.width,pt.height,pt.depth),Ct)if(I.layerUpdates.size>0){let Tt=Yd(pt.width,pt.height,I.format,I.type);for(let gt of I.layerUpdates){let te=pt.data.subarray(gt*Tt/pt.data.BYTES_PER_ELEMENT,(gt+1)*Tt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,gt,pt.width,pt.height,1,Ft,ie,te)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Ft,ie,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,At,pt.width,pt.height,pt.depth,0,Ft,ie,pt.data);else if(I.isData3DTexture)q?(Mt&&e.texStorage3D(n.TEXTURE_3D,qt,At,pt.width,pt.height,pt.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Ft,ie,pt.data)):e.texImage3D(n.TEXTURE_3D,0,At,pt.width,pt.height,pt.depth,0,Ft,ie,pt.data);else if(I.isFramebufferTexture){if(Mt)if(q)e.texStorage2D(n.TEXTURE_2D,qt,At,pt.width,pt.height);else{let Tt=pt.width,gt=pt.height;for(let te=0;te<qt;te++)e.texImage2D(n.TEXTURE_2D,te,At,Tt,gt,0,Ft,ie,null),Tt>>=1,gt>>=1}}else if(ee.length>0){if(q&&Mt){let Tt=rt(ee[0]);e.texStorage2D(n.TEXTURE_2D,qt,At,Tt.width,Tt.height)}for(let Tt=0,gt=ee.length;Tt<gt;Tt++)Rt=ee[Tt],q?Ct&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Ft,ie,Rt):e.texImage2D(n.TEXTURE_2D,Tt,At,Ft,ie,Rt);I.generateMipmaps=!1}else if(q){if(Mt){let Tt=rt(pt);e.texStorage2D(n.TEXTURE_2D,qt,At,Tt.width,Tt.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ft,ie,pt)}else e.texImage2D(n.TEXTURE_2D,0,At,Ft,ie,pt);g(I)&&p(j),It.__version=Q.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function Y(N,I,X){if(I.image.length!==6)return;let j=ot(N,I),ft=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+X);let Q=i.get(ft);if(ft.version!==Q.__version||j===!0){e.activeTexture(n.TEXTURE0+X);let It=De.getPrimaries(De.workingColorSpace),yt=I.colorSpace===Is?null:De.getPrimaries(I.colorSpace),zt=I.colorSpace===Is||It===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let Lt=I.isCompressedTexture||I.image[0].isCompressedTexture,pt=I.image[0]&&I.image[0].isDataTexture,Ft=[];for(let gt=0;gt<6;gt++)!Lt&&!pt?Ft[gt]=x(I.image[gt],!0,s.maxCubemapSize):Ft[gt]=pt?I.image[gt].image:I.image[gt],Ft[gt]=et(I,Ft[gt]);let ie=Ft[0],At=r.convert(I.format,I.colorSpace),Rt=r.convert(I.type),ee=y(I.internalFormat,At,Rt,I.colorSpace),q=I.isVideoTexture!==!0,Mt=Q.__version===void 0||j===!0,Ct=ft.dataReady,qt=M(I,ie);nt(n.TEXTURE_CUBE_MAP,I);let Tt;if(Lt){q&&Mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,ee,ie.width,ie.height);for(let gt=0;gt<6;gt++){Tt=Ft[gt].mipmaps;for(let te=0;te<Tt.length;te++){let ae=Tt[te];I.format!==xi?At!==null?q?Ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,te,0,0,ae.width,ae.height,At,ae.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,te,ee,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,te,0,0,ae.width,ae.height,At,Rt,ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,te,ee,ae.width,ae.height,0,At,Rt,ae.data)}}}else{if(Tt=I.mipmaps,q&&Mt){Tt.length>0&&qt++;let gt=rt(Ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,ee,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(pt){q?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Ft[gt].width,Ft[gt].height,At,Rt,Ft[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ee,Ft[gt].width,Ft[gt].height,0,At,Rt,Ft[gt].data);for(let te=0;te<Tt.length;te++){let He=Tt[te].image[gt].image;q?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,te+1,0,0,He.width,He.height,At,Rt,He.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,te+1,ee,He.width,He.height,0,At,Rt,He.data)}}else{q?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,At,Rt,Ft[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ee,At,Rt,Ft[gt]);for(let te=0;te<Tt.length;te++){let ae=Tt[te];q?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,te+1,0,0,At,Rt,ae.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,te+1,ee,At,Rt,ae.image[gt])}}}g(I)&&p(n.TEXTURE_CUBE_MAP),Q.__version=ft.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function at(N,I,X,j,ft,Q){let It=r.convert(X.format,X.colorSpace),yt=r.convert(X.type),zt=y(X.internalFormat,It,yt,X.colorSpace),Lt=i.get(I),pt=i.get(X);if(pt.__renderTarget=I,!Lt.__hasExternalTextures){let Ft=Math.max(1,I.width>>Q),ie=Math.max(1,I.height>>Q);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,Q,zt,Ft,ie,I.depth,0,It,yt,null):e.texImage2D(ft,Q,zt,Ft,ie,0,It,yt,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),_t(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,ft,pt.__webglTexture,0,wt(I)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,ft,pt.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(N,I,X){if(n.bindRenderbuffer(n.RENDERBUFFER,N),I.depthBuffer){let j=I.depthTexture,ft=j&&j.isDepthTexture?j.type:null,Q=v(I.stencilBuffer,ft),It=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=wt(I);_t(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,Q,I.width,I.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,Q,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Q,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,N)}else{let j=I.textures;for(let ft=0;ft<j.length;ft++){let Q=j[ft],It=r.convert(Q.format,Q.colorSpace),yt=r.convert(Q.type),zt=y(Q.internalFormat,It,yt,Q.colorSpace),Lt=wt(I);X&&_t(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,zt,I.width,I.height):_t(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,zt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,zt,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vt(N,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(I.depthTexture);j.__renderTarget=I,(!j.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),L(I.depthTexture,0);let ft=j.__webglTexture,Q=wt(I);if(I.depthTexture.format===Go)_t(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(I.depthTexture.format===na)_t(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function mt(N){let I=i.get(N),X=N.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==N.depthTexture){let j=N.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),j){let ft=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,j.removeEventListener("dispose",ft)};j.addEventListener("dispose",ft),I.__depthDisposeCallback=ft}I.__boundDepthTexture=j}if(N.depthTexture&&!I.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let j=N.texture.mipmaps;j&&j.length>0?vt(I.__webglFramebuffer[0],N):vt(I.__webglFramebuffer,N)}else if(X){I.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[j]),I.__webglDepthbuffer[j]===void 0)I.__webglDepthbuffer[j]=n.createRenderbuffer(),ut(I.__webglDepthbuffer[j],N,!1);else{let ft=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=I.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,Q)}}else{let j=N.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),ut(I.__webglDepthbuffer,N,!1);else{let ft=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,Q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(N,I,X){let j=i.get(N);I!==void 0&&at(j.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&mt(N)}function V(N){let I=N.texture,X=i.get(N),j=i.get(I);N.addEventListener("dispose",w);let ft=N.textures,Q=N.isWebGLCubeRenderTarget===!0,It=ft.length>1;if(It||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=I.version,o.memory.textures++),Q){X.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(I.mipmaps&&I.mipmaps.length>0){X.__webglFramebuffer[yt]=[];for(let zt=0;zt<I.mipmaps.length;zt++)X.__webglFramebuffer[yt][zt]=n.createFramebuffer()}else X.__webglFramebuffer[yt]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){X.__webglFramebuffer=[];for(let yt=0;yt<I.mipmaps.length;yt++)X.__webglFramebuffer[yt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(It)for(let yt=0,zt=ft.length;yt<zt;yt++){let Lt=i.get(ft[yt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&_t(N)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let yt=0;yt<ft.length;yt++){let zt=ft[yt];X.__webglColorRenderbuffer[yt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[yt]);let Lt=r.convert(zt.format,zt.colorSpace),pt=r.convert(zt.type),Ft=y(zt.internalFormat,Lt,pt,zt.colorSpace,N.isXRRenderTarget===!0),ie=wt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,Ft,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,X.__webglColorRenderbuffer[yt])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(X.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),nt(n.TEXTURE_CUBE_MAP,I);for(let yt=0;yt<6;yt++)if(I.mipmaps&&I.mipmaps.length>0)for(let zt=0;zt<I.mipmaps.length;zt++)at(X.__webglFramebuffer[yt][zt],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt);else at(X.__webglFramebuffer[yt],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);g(I)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let yt=0,zt=ft.length;yt<zt;yt++){let Lt=ft[yt],pt=i.get(Lt),Ft=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ft=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ft,pt.__webglTexture),nt(Ft,Lt),at(X.__webglFramebuffer,N,Lt,n.COLOR_ATTACHMENT0+yt,Ft,0),g(Lt)&&p(Ft)}e.unbindTexture()}else{let yt=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(yt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,j.__webglTexture),nt(yt,I),I.mipmaps&&I.mipmaps.length>0)for(let zt=0;zt<I.mipmaps.length;zt++)at(X.__webglFramebuffer[zt],N,I,n.COLOR_ATTACHMENT0,yt,zt);else at(X.__webglFramebuffer,N,I,n.COLOR_ATTACHMENT0,yt,0);g(I)&&p(yt),e.unbindTexture()}N.depthBuffer&&mt(N)}function Pt(N){let I=N.textures;for(let X=0,j=I.length;X<j;X++){let ft=I[X];if(g(ft)){let Q=_(N),It=i.get(ft).__webglTexture;e.bindTexture(Q,It),p(Q),e.unbindTexture()}}}let Yt=[],Vt=[];function Dt(N){if(N.samples>0){if(_t(N)===!1){let I=N.textures,X=N.width,j=N.height,ft=n.COLOR_BUFFER_BIT,Q=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(N),yt=I.length>1;if(yt)for(let Lt=0;Lt<I.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);let zt=N.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Lt=0;Lt<I.length;Lt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),yt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);let pt=i.get(I[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pt,0)}n.blitFramebuffer(0,0,X,j,0,0,X,j,ft,n.NEAREST),l===!0&&(Yt.length=0,Vt.length=0,Yt.push(n.COLOR_ATTACHMENT0+Lt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Yt.push(Q),Vt.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Vt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),yt)for(let Lt=0;Lt<I.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);let pt=i.get(I[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let I=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function wt(N){return Math.min(s.maxSamples,N.samples)}function _t(N){let I=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Qt(N){let I=o.render.frame;h.get(N)!==I&&(h.set(N,I),N.update())}function et(N,I){let X=N.colorSpace,j=N.format,ft=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==Vr&&X!==Is&&(De.getTransfer(X)===Be?(j!==xi||ft!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),I}function rt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=L,this.setTexture2DArray=D,this.setTexture3D=z,this.setTextureCube=k,this.rebindTextures=ne,this.setupRenderTarget=V,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=_t}function Jv(n,t){function e(i,s=Is){let r,o=De.getTransfer(s);if(i===Ui)return n.UNSIGNED_BYTE;if(i===kl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Id)return n.BYTE;if(i===Ld)return n.SHORT;if(i===Qo)return n.UNSIGNED_SHORT;if(i===Dl)return n.INT;if(i===es)return n.UNSIGNED_INT;if(i===zi)return n.FLOAT;if(i===ta)return n.HALF_FLOAT;if(i===Fd)return n.ALPHA;if(i===Nd)return n.RGB;if(i===xi)return n.RGBA;if(i===Go)return n.DEPTH_COMPONENT;if(i===na)return n.DEPTH_STENCIL;if(i===ia)return n.RED;if(i===Nl)return n.RED_INTEGER;if(i===Ud)return n.RG;if(i===Ul)return n.RG_INTEGER;if(i===zl)return n.RGBA_INTEGER;if(i===h0||i===u0||i===d0||i===f0)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===h0)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===u0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===d0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===f0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===h0)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===u0)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===d0)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===f0)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ol||i===Bl||i===Vl||i===Hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gl||i===Wl||i===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gl||i===Wl)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ql||i===Yl||i===Kl||i===Zl||i===jl||i===Jl||i===$l||i===Ql||i===th||i===eh||i===nh||i===ih||i===sh||i===rh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ql)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$l)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ql)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===th)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ih)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oh||i===ah||i===ch)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===oh)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lh||i===hh||i===uh||i===dh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===lh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`,af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ka(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new de({vertexShader:$v,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cf=class extends Ji{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new af,p={},_=e.getContextAttributes(),y=null,v=null,M=[],S=[],w=new Bt,E=null,b=new vn;b.viewport=new Ye;let T=new vn;T.viewport=new Ye;let A=[b,T],C=new bl,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Y=M[B];return Y===void 0&&(Y=new Ko,M[B]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(B){let Y=M[B];return Y===void 0&&(Y=new Ko,M[B]=Y),Y.getGripSpace()},this.getHand=function(B){let Y=M[B];return Y===void 0&&(Y=new Ko,M[B]=Y),Y.getHandSpace()};function L(B){let Y=S.indexOf(B.inputSource);if(Y===-1)return;let at=M[Y];at!==void 0&&(at.update(B.inputSource,B.frame,c||o),at.dispatchEvent({type:B.type,data:B.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",z);for(let B=0;B<M.length;B++){let Y=S[B];Y!==null&&(S[B]=null,M[B].disconnect(Y))}R=null,P=null,g.reset();for(let B in p)delete p[B];t.setRenderTarget(y),f=null,u=null,d=null,s=null,v=null,J.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,ut=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=_.stencil?na:Go,ut=_.stencil?ea:es);let mt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new _n(u.textureWidth,u.textureHeight,{format:xi,type:Ui,depthTexture:new qr(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let at={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new _n(f.framebufferWidth,f.framebufferHeight,{format:xi,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(B){for(let Y=0;Y<B.removed.length;Y++){let at=B.removed[Y],ut=S.indexOf(at);ut>=0&&(S[ut]=null,M[ut].disconnect(at))}for(let Y=0;Y<B.added.length;Y++){let at=B.added[Y],ut=S.indexOf(at);if(ut===-1){for(let mt=0;mt<M.length;mt++)if(mt>=S.length){S.push(at),ut=mt;break}else if(S[mt]===null){S[mt]=at,ut=mt;break}if(ut===-1)break}let vt=M[ut];vt&&vt.connect(at)}}let k=new F,O=new F;function H(B,Y,at){k.setFromMatrixPosition(Y.matrixWorld),O.setFromMatrixPosition(at.matrixWorld);let ut=k.distanceTo(O),vt=Y.projectionMatrix.elements,mt=at.projectionMatrix.elements,ne=vt[14]/(vt[10]-1),V=vt[14]/(vt[10]+1),Pt=(vt[9]+1)/vt[5],Yt=(vt[9]-1)/vt[5],Vt=(vt[8]-1)/vt[0],Dt=(mt[8]+1)/mt[0],wt=ne*Vt,_t=ne*Dt,Qt=ut/(-Vt+Dt),et=Qt*-Vt;if(Y.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(et),B.translateZ(Qt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),vt[10]===-1)B.projectionMatrix.copy(Y.projectionMatrix),B.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let rt=ne+Qt,N=V+Qt,I=wt-et,X=_t+(ut-et),j=Pt*V/N*rt,ft=Yt*V/N*rt;B.projectionMatrix.makePerspective(I,X,j,ft,rt,N),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function W(B,Y){Y===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Y.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let Y=B.near,at=B.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(at=g.depthFar)),C.near=T.near=b.near=Y,C.far=T.far=b.far=at,(R!==C.near||P!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,P=C.far),C.layers.mask=B.layers.mask|6,b.layers.mask=C.layers.mask&3,T.layers.mask=C.layers.mask&5;let ut=B.parent,vt=C.cameras;W(C,ut);for(let mt=0;mt<vt.length;mt++)W(vt[mt],ut);vt.length===2?H(C,b,T):C.projectionMatrix.copy(b.projectionMatrix),nt(B,C,ut)};function nt(B,Y,at){at===null?B.matrix.copy(Y.matrixWorld):(B.matrix.copy(at.matrixWorld),B.matrix.invert(),B.matrix.multiply(Y.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Y.projectionMatrix),B.projectionMatrixInverse.copy(Y.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Wo*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(B){return p[B]};let ot=null;function st(B,Y){if(h=Y.getViewerPose(c||o),m=Y,h!==null){let at=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let ut=!1;at.length!==C.cameras.length&&(C.cameras.length=0,ut=!0);for(let V=0;V<at.length;V++){let Pt=at[V],Yt=null;if(f!==null)Yt=f.getViewport(Pt);else{let Dt=d.getViewSubImage(u,Pt);Yt=Dt.viewport,V===0&&(t.setRenderTargetTextures(v,Dt.colorTexture,Dt.depthStencilTexture),t.setRenderTarget(v))}let Vt=A[V];Vt===void 0&&(Vt=new vn,Vt.layers.enable(V),Vt.viewport=new Ye,A[V]=Vt),Vt.matrix.fromArray(Pt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Pt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),V===0&&(C.matrix.copy(Vt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ut===!0&&C.cameras.push(Vt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let V=d.getDepthInformation(at[0]);V&&V.isValid&&V.texture&&g.init(V,s.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let V=0;V<at.length;V++){let Pt=at[V].camera;if(Pt){let Yt=p[Pt];Yt||(Yt=new Ka,p[Pt]=Yt);let Vt=d.getCameraImage(Pt);Yt.sourceTexture=Vt}}}}for(let at=0;at<M.length;at++){let ut=S[at],vt=M[at];ut!==null&&vt!==void 0&&vt.update(ut,Y,c||o)}ot&&ot(B,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),m=null}let J=new Sm;J.setAnimationLoop(st),this.setAnimationLoop=function(B){ot=B},this.dispose=function(){}}},to=new fi,t8=new pe;function e8(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Gd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Vn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Vn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,to.copy(v),to.x*=-1,to.y*=-1,to.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(to.y*=-1,to.z*=-1),g.envMapRotation.value.setFromMatrix4(t8.makeRotationFromEuler(to)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function n8(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(m(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",g));let M=y.program;i.updateUBOMapping(_,M);let S=t.render.frame;r[_.id]!==S&&(u(_),r[_.id]=S)}function h(_){let y=d();_.__bindingPointIndex=y;let v=n.createBuffer(),M=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let y=s[_.id],v=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,w=v.length;S<w;S++){let E=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,T=E.length;b<T;b++){let A=E[b];if(f(A,S,b,M)===!0){let C=A.__offset,R=Array.isArray(A.value)?A.value:[A.value],P=0;for(let L=0;L<R.length;L++){let D=R[L],z=x(D);typeof D=="number"||typeof D=="boolean"?(A.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,C+P,A.__data)):D.isMatrix3?(A.__data[0]=D.elements[0],A.__data[1]=D.elements[1],A.__data[2]=D.elements[2],A.__data[3]=0,A.__data[4]=D.elements[3],A.__data[5]=D.elements[4],A.__data[6]=D.elements[5],A.__data[7]=0,A.__data[8]=D.elements[6],A.__data[9]=D.elements[7],A.__data[10]=D.elements[8],A.__data[11]=0):(D.toArray(A.__data,P),P+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,y,v,M){let S=_.value,w=y+"_"+v;if(M[w]===void 0)return typeof S=="number"||typeof S=="boolean"?M[w]=S:M[w]=S.clone(),!0;{let E=M[w];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return M[w]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function m(_){let y=_.uniforms,v=0,M=16;for(let w=0,E=y.length;w<E;w++){let b=Array.isArray(y[w])?y[w]:[y[w]];for(let T=0,A=b.length;T<A;T++){let C=b[T],R=Array.isArray(C.value)?C.value:[C.value];for(let P=0,L=R.length;P<L;P++){let D=R[P],z=x(D),k=v%M,O=k%z.boundary,H=k+O;v+=O,H!==0&&M-H<z.storage&&(v+=M-H),C.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=z.storage}}}let S=v%M;return S>0&&(v+=M-S),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var yh=class{constructor(t={}){let{canvas:e=Z1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=zn;let S=0,w=0,E=null,b=-1,T=null,A=new Ye,C=new Ye,R=null,P=new it(0),L=0,D=e.width,z=e.height,k=1,O=null,H=null,W=new Ye(0,0,D,z),nt=new Ye(0,0,D,z),ot=!1,st=new sr,J=!1,B=!1,Y=new pe,at=new F,ut=new Ye,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function ne(){return E===null?k:1}let V=i;function Pt(U,K){return e.getContext(U,K)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),V===null){let K="webgl2";if(V=Pt(K,U),V===null)throw Pt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Yt,Vt,Dt,wt,_t,Qt,et,rt,N,I,X,j,ft,Q,It,yt,zt,Lt,pt,Ft,ie,At,Rt,ee;function q(){Yt=new _y(V),Yt.init(),At=new Jv(V,Yt),Vt=new fy(V,Yt,t,At),Dt=new Zv(V,Yt),Vt.reversedDepthBuffer&&u&&Dt.buffers.depth.setReversed(!0),wt=new Sy(V),_t=new Nv,Qt=new jv(V,Yt,Dt,_t,Vt,At,wt),et=new my(v),rt=new vy(v),N=new R5(V),Rt=new uy(V,N),I=new by(V,N,wt,Rt),X=new Ty(V,I,N,wt),pt=new wy(V,Vt,Qt),yt=new py(_t),j=new Fv(v,et,rt,Yt,Vt,Rt,yt),ft=new e8(v,_t),Q=new zv,It=new Wv(Yt),Lt=new hy(v,et,rt,Dt,X,f,l),zt=new Yv(v,X,Vt),ee=new n8(V,wt,Vt,Dt),Ft=new dy(V,Yt,wt),ie=new My(V,Yt,wt),wt.programs=j.programs,v.capabilities=Vt,v.extensions=Yt,v.properties=_t,v.renderLists=Q,v.shadowMap=zt,v.state=Dt,v.info=wt}q();let Mt=new cf(v,V);this.xr=Mt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let U=Yt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Yt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(U){U!==void 0&&(k=U,this.setSize(D,z,!1))},this.getSize=function(U){return U.set(D,z)},this.setSize=function(U,K,tt=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=U,z=K,e.width=Math.floor(U*k),e.height=Math.floor(K*k),tt===!0&&(e.style.width=U+"px",e.style.height=K+"px"),this.setViewport(0,0,U,K)},this.getDrawingBufferSize=function(U){return U.set(D*k,z*k).floor()},this.setDrawingBufferSize=function(U,K,tt){D=U,z=K,k=tt,e.width=Math.floor(U*tt),e.height=Math.floor(K*tt),this.setViewport(0,0,U,K)},this.getCurrentViewport=function(U){return U.copy(A)},this.getViewport=function(U){return U.copy(W)},this.setViewport=function(U,K,tt,$){U.isVector4?W.set(U.x,U.y,U.z,U.w):W.set(U,K,tt,$),Dt.viewport(A.copy(W).multiplyScalar(k).round())},this.getScissor=function(U){return U.copy(nt)},this.setScissor=function(U,K,tt,$){U.isVector4?nt.set(U.x,U.y,U.z,U.w):nt.set(U,K,tt,$),Dt.scissor(C.copy(nt).multiplyScalar(k).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(U){Dt.setScissorTest(ot=U)},this.setOpaqueSort=function(U){O=U},this.setTransparentSort=function(U){H=U},this.getClearColor=function(U){return U.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(U=!0,K=!0,tt=!0){let $=0;if(U){let Z=!1;if(E!==null){let Et=E.texture.format;Z=Et===zl||Et===Ul||Et===Nl}if(Z){let Et=E.texture.type,Ht=Et===Ui||Et===es||Et===Qo||Et===ea||Et===kl||Et===Fl,dt=Lt.getClearColor(),lt=Lt.getClearAlpha(),Ot=dt.r,St=dt.g,xt=dt.b;Ht?(m[0]=Ot,m[1]=St,m[2]=xt,m[3]=lt,V.clearBufferuiv(V.COLOR,0,m)):(x[0]=Ot,x[1]=St,x[2]=xt,x[3]=lt,V.clearBufferiv(V.COLOR,0,x))}else $|=V.COLOR_BUFFER_BIT}K&&($|=V.DEPTH_BUFFER_BIT),tt&&($|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Lt.dispose(),Q.dispose(),It.dispose(),_t.dispose(),et.dispose(),rt.dispose(),X.dispose(),Rt.dispose(),ee.dispose(),j.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",$t),Mt.removeEventListener("sessionend",re),ye.stop()};function Ct(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let U=wt.autoReset,K=zt.enabled,tt=zt.autoUpdate,$=zt.needsUpdate,Z=zt.type;q(),wt.autoReset=U,zt.enabled=K,zt.autoUpdate=tt,zt.needsUpdate=$,zt.type=Z}function Tt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function gt(U){let K=U.target;K.removeEventListener("dispose",gt),te(K)}function te(U){ae(U),_t.remove(U)}function ae(U){let K=_t.get(U).programs;K!==void 0&&(K.forEach(function(tt){j.releaseProgram(tt)}),U.isShaderMaterial&&j.releaseShaderCache(U))}this.renderBufferDirect=function(U,K,tt,$,Z,Et){K===null&&(K=vt);let Ht=Z.isMesh&&Z.matrixWorld.determinant()<0,dt=fn(U,K,tt,$,Z);Dt.setMaterial($,Ht);let lt=tt.index,Ot=1;if($.wireframe===!0){if(lt=I.getWireframeAttribute(tt),lt===void 0)return;Ot=2}let St=tt.drawRange,xt=tt.attributes.position,jt=St.start*Ot,Zt=(St.start+St.count)*Ot;Et!==null&&(jt=Math.max(jt,Et.start*Ot),Zt=Math.min(Zt,(Et.start+Et.count)*Ot)),lt!==null?(jt=Math.max(jt,0),Zt=Math.min(Zt,lt.count)):xt!=null&&(jt=Math.max(jt,0),Zt=Math.min(Zt,xt.count));let le=Zt-jt;if(le<0||le===1/0)return;Rt.setup(Z,$,dt,tt,lt);let Ut,Nt=Ft;if(lt!==null&&(Ut=N.get(lt),Nt=ie,Nt.setIndex(Ut)),Z.isMesh)$.wireframe===!0?(Dt.setLineWidth($.wireframeLinewidth*ne()),Nt.setMode(V.LINES)):Nt.setMode(V.TRIANGLES);else if(Z.isLine){let kt=$.linewidth;kt===void 0&&(kt=1),Dt.setLineWidth(kt*ne()),Z.isLineSegments?Nt.setMode(V.LINES):Z.isLineLoop?Nt.setMode(V.LINE_LOOP):Nt.setMode(V.LINE_STRIP)}else Z.isPoints?Nt.setMode(V.POINTS):Z.isSprite&&Nt.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Xo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Nt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let kt=Z._multiDrawStarts,Kt=Z._multiDrawCounts,oe=Z._multiDrawCount,Pe=lt?N.get(lt).bytesPerElement:1,Ue=_t.get($).currentProgram.getUniforms();for(let he=0;he<oe;he++)Ue.setValue(V,"_gl_DrawID",he),Nt.render(kt[he]/Pe,Kt[he])}else if(Z.isInstancedMesh)Nt.renderInstances(jt,le,Z.count);else if(tt.isInstancedBufferGeometry){let kt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Kt=Math.min(tt.instanceCount,kt);Nt.renderInstances(jt,le,Kt)}else Nt.render(jt,le)};function He(U,K,tt){U.transparent===!0&&U.side===Yn&&U.forceSinglePass===!1?(U.side=Vn,U.needsUpdate=!0,cn(U,K,tt),U.side=Ts,U.needsUpdate=!0,cn(U,K,tt),U.side=Yn):cn(U,K,tt)}this.compile=function(U,K,tt=null){tt===null&&(tt=U),p=It.get(tt),p.init(K),y.push(p),tt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),U!==tt&&U.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let $=new Set;return U.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Et=Z.material;if(Et)if(Array.isArray(Et))for(let Ht=0;Ht<Et.length;Ht++){let dt=Et[Ht];He(dt,tt,Z),$.add(dt)}else He(Et,tt,Z),$.add(Et)}),p=y.pop(),$},this.compileAsync=function(U,K,tt=null){let $=this.compile(U,K,tt);return new Promise(Z=>{function Et(){if($.forEach(function(Ht){_t.get(Ht).currentProgram.isReady()&&$.delete(Ht)}),$.size===0){Z(U);return}setTimeout(Et,10)}Yt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ke=null;function ht(U){ke&&ke(U)}function $t(){ye.stop()}function re(){ye.start()}let ye=new Sm;ye.setAnimationLoop(ht),typeof self<"u"&&ye.setContext(self),this.setAnimationLoop=function(U){ke=U,Mt.setAnimationLoop(U),U===null?ye.stop():ye.start()},Mt.addEventListener("sessionstart",$t),Mt.addEventListener("sessionend",re),this.render=function(U,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(K),K=Mt.getCamera()),U.isScene===!0&&U.onBeforeRender(v,U,K,E),p=It.get(U,y.length),p.init(K),y.push(p),Y.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),st.setFromProjectionMatrix(Y,Di,K.reversedDepth),B=this.localClippingEnabled,J=yt.init(this.clippingPlanes,B),g=Q.get(U,_.length),g.init(),_.push(g),Mt.enabled===!0&&Mt.isPresenting===!0){let Et=v.xr.getDepthSensingMesh();Et!==null&&Ce(Et,K,-1/0,v.sortObjects)}Ce(U,K,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(O,H),mt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,mt&&Lt.addToRenderList(g,U),this.info.render.frame++,J===!0&&yt.beginShadows();let tt=p.state.shadowsArray;zt.render(tt,U,K),J===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,Z=g.transmissive;if(p.setupLights(),K.isArrayCamera){let Et=K.cameras;if(Z.length>0)for(let Ht=0,dt=Et.length;Ht<dt;Ht++){let lt=Et[Ht];we($,Z,U,lt)}mt&&Lt.render(U);for(let Ht=0,dt=Et.length;Ht<dt;Ht++){let lt=Et[Ht];Ge(g,U,lt,lt.viewport)}}else Z.length>0&&we($,Z,U,K),mt&&Lt.render(U),Ge(g,U,K);E!==null&&w===0&&(Qt.updateMultisampleRenderTarget(E),Qt.updateRenderTargetMipmap(E)),U.isScene===!0&&U.onAfterRender(v,U,K),Rt.resetDefaultState(),b=-1,T=null,y.pop(),y.length>0?(p=y[y.length-1],J===!0&&yt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Ce(U,K,tt,$){if(U.visible===!1)return;if(U.layers.test(K.layers)){if(U.isGroup)tt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(K);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||st.intersectsSprite(U)){$&&ut.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Y);let Ht=X.update(U),dt=U.material;dt.visible&&g.push(U,Ht,dt,tt,ut.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||st.intersectsObject(U))){let Ht=X.update(U),dt=U.material;if($&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),ut.copy(U.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),ut.copy(Ht.boundingSphere.center)),ut.applyMatrix4(U.matrixWorld).applyMatrix4(Y)),Array.isArray(dt)){let lt=Ht.groups;for(let Ot=0,St=lt.length;Ot<St;Ot++){let xt=lt[Ot],jt=dt[xt.materialIndex];jt&&jt.visible&&g.push(U,Ht,jt,tt,ut.z,xt)}}else dt.visible&&g.push(U,Ht,dt,tt,ut.z,null)}}let Et=U.children;for(let Ht=0,dt=Et.length;Ht<dt;Ht++)Ce(Et[Ht],K,tt,$)}function Ge(U,K,tt,$){let Z=U.opaque,Et=U.transmissive,Ht=U.transparent;p.setupLightsView(tt),J===!0&&yt.setGlobalState(v.clippingPlanes,tt),$&&Dt.viewport(A.copy($)),Z.length>0&&Re(Z,K,tt),Et.length>0&&Re(Et,K,tt),Ht.length>0&&Re(Ht,K,tt),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function we(U,K,tt,$){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new _n(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?ta:Ui,minFilter:ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));let Et=p.state.transmissionRenderTarget[$.id],Ht=$.viewport||A;Et.setSize(Ht.z*v.transmissionResolutionScale,Ht.w*v.transmissionResolutionScale);let dt=v.getRenderTarget(),lt=v.getActiveCubeFace(),Ot=v.getActiveMipmapLevel();v.setRenderTarget(Et),v.getClearColor(P),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),mt&&Lt.render(tt);let St=v.toneMapping;v.toneMapping=Ps;let xt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),J===!0&&yt.setGlobalState(v.clippingPlanes,$),Re(U,tt,$),Qt.updateMultisampleRenderTarget(Et),Qt.updateRenderTargetMipmap(Et),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Zt=0,le=K.length;Zt<le;Zt++){let Ut=K[Zt],Nt=Ut.object,kt=Ut.geometry,Kt=Ut.material,oe=Ut.group;if(Kt.side===Yn&&Nt.layers.test($.layers)){let Pe=Kt.side;Kt.side=Vn,Kt.needsUpdate=!0,Qe(Nt,tt,$,kt,Kt,oe),Kt.side=Pe,Kt.needsUpdate=!0,jt=!0}}jt===!0&&(Qt.updateMultisampleRenderTarget(Et),Qt.updateRenderTargetMipmap(Et))}v.setRenderTarget(dt,lt,Ot),v.setClearColor(P,L),xt!==void 0&&($.viewport=xt),v.toneMapping=St}function Re(U,K,tt){let $=K.isScene===!0?K.overrideMaterial:null;for(let Z=0,Et=U.length;Z<Et;Z++){let Ht=U[Z],dt=Ht.object,lt=Ht.geometry,Ot=Ht.group,St=Ht.material;St.allowOverride===!0&&$!==null&&(St=$),dt.layers.test(tt.layers)&&Qe(dt,K,tt,lt,St,Ot)}}function Qe(U,K,tt,$,Z,Et){U.onBeforeRender(v,K,tt,$,Z,Et),U.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Z.onBeforeRender(v,K,tt,$,U,Et),Z.transparent===!0&&Z.side===Yn&&Z.forceSinglePass===!1?(Z.side=Vn,Z.needsUpdate=!0,v.renderBufferDirect(tt,K,$,Z,U,Et),Z.side=Ts,Z.needsUpdate=!0,v.renderBufferDirect(tt,K,$,Z,U,Et),Z.side=Yn):v.renderBufferDirect(tt,K,$,Z,U,Et),U.onAfterRender(v,K,tt,$,Z,Et)}function cn(U,K,tt){K.isScene!==!0&&(K=vt);let $=_t.get(U),Z=p.state.lights,Et=p.state.shadowsArray,Ht=Z.state.version,dt=j.getParameters(U,Z.state,Et,K,tt),lt=j.getProgramCacheKey(dt),Ot=$.programs;$.environment=U.isMeshStandardMaterial?K.environment:null,$.fog=K.fog,$.envMap=(U.isMeshStandardMaterial?rt:et).get(U.envMap||$.environment),$.envMapRotation=$.environment!==null&&U.envMap===null?K.environmentRotation:U.envMapRotation,Ot===void 0&&(U.addEventListener("dispose",gt),Ot=new Map,$.programs=Ot);let St=Ot.get(lt);if(St!==void 0){if($.currentProgram===St&&$.lightsStateVersion===Ht)return Se(U,dt),St}else dt.uniforms=j.getUniforms(U),U.onBeforeCompile(dt,v),St=j.acquireProgram(dt,lt),Ot.set(lt,St),$.uniforms=dt.uniforms;let xt=$.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(xt.clippingPlanes=yt.uniform),Se(U,dt),$.needsLights=on(U),$.lightsStateVersion=Ht,$.needsLights&&(xt.ambientLightColor.value=Z.state.ambient,xt.lightProbe.value=Z.state.probe,xt.directionalLights.value=Z.state.directional,xt.directionalLightShadows.value=Z.state.directionalShadow,xt.spotLights.value=Z.state.spot,xt.spotLightShadows.value=Z.state.spotShadow,xt.rectAreaLights.value=Z.state.rectArea,xt.ltc_1.value=Z.state.rectAreaLTC1,xt.ltc_2.value=Z.state.rectAreaLTC2,xt.pointLights.value=Z.state.point,xt.pointLightShadows.value=Z.state.pointShadow,xt.hemisphereLights.value=Z.state.hemi,xt.directionalShadowMap.value=Z.state.directionalShadowMap,xt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,xt.spotShadowMap.value=Z.state.spotShadowMap,xt.spotLightMatrix.value=Z.state.spotLightMatrix,xt.spotLightMap.value=Z.state.spotLightMap,xt.pointShadowMap.value=Z.state.pointShadowMap,xt.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.currentProgram=St,$.uniformsList=null,St}function ce(U){if(U.uniformsList===null){let K=U.currentProgram.getUniforms();U.uniformsList=oa.seqWithValue(K.seq,U.uniforms)}return U.uniformsList}function Se(U,K){let tt=_t.get(U);tt.outputColorSpace=K.outputColorSpace,tt.batching=K.batching,tt.batchingColor=K.batchingColor,tt.instancing=K.instancing,tt.instancingColor=K.instancingColor,tt.instancingMorph=K.instancingMorph,tt.skinning=K.skinning,tt.morphTargets=K.morphTargets,tt.morphNormals=K.morphNormals,tt.morphColors=K.morphColors,tt.morphTargetsCount=K.morphTargetsCount,tt.numClippingPlanes=K.numClippingPlanes,tt.numIntersection=K.numClipIntersection,tt.vertexAlphas=K.vertexAlphas,tt.vertexTangents=K.vertexTangents,tt.toneMapping=K.toneMapping}function fn(U,K,tt,$,Z){K.isScene!==!0&&(K=vt),Qt.resetTextureUnits();let Et=K.fog,Ht=$.isMeshStandardMaterial?K.environment:null,dt=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Vr,lt=($.isMeshStandardMaterial?rt:et).get($.envMap||Ht),Ot=$.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,St=!!tt.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),xt=!!tt.morphAttributes.position,jt=!!tt.morphAttributes.normal,Zt=!!tt.morphAttributes.color,le=Ps;$.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(le=v.toneMapping);let Ut=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Nt=Ut!==void 0?Ut.length:0,kt=_t.get($),Kt=p.state.lights;if(J===!0&&(B===!0||U!==T)){let Ne=U===T&&$.id===b;yt.setState($,U,Ne)}let oe=!1;$.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Kt.state.version||kt.outputColorSpace!==dt||Z.isBatchedMesh&&kt.batching===!1||!Z.isBatchedMesh&&kt.batching===!0||Z.isBatchedMesh&&kt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&kt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&kt.instancing===!1||!Z.isInstancedMesh&&kt.instancing===!0||Z.isSkinnedMesh&&kt.skinning===!1||!Z.isSkinnedMesh&&kt.skinning===!0||Z.isInstancedMesh&&kt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&kt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&kt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&kt.instancingMorph===!1&&Z.morphTexture!==null||kt.envMap!==lt||$.fog===!0&&kt.fog!==Et||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==yt.numPlanes||kt.numIntersection!==yt.numIntersection)||kt.vertexAlphas!==Ot||kt.vertexTangents!==St||kt.morphTargets!==xt||kt.morphNormals!==jt||kt.morphColors!==Zt||kt.toneMapping!==le||kt.morphTargetsCount!==Nt)&&(oe=!0):(oe=!0,kt.__version=$.version);let Pe=kt.currentProgram;oe===!0&&(Pe=cn($,K,Z));let Ue=!1,he=!1,We=!1,Ie=Pe.getUniforms(),Ee=kt.uniforms;if(Dt.useProgram(Pe.program)&&(Ue=!0,he=!0,We=!0),$.id!==b&&(b=$.id,he=!0),Ue||T!==U){Dt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Ie.setValue(V,"projectionMatrix",U.projectionMatrix),Ie.setValue(V,"viewMatrix",U.matrixWorldInverse);let ze=Ie.map.cameraPosition;ze!==void 0&&ze.setValue(V,at.setFromMatrixPosition(U.matrixWorld)),Vt.logarithmicDepthBuffer&&Ie.setValue(V,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ie.setValue(V,"isOrthographic",U.isOrthographicCamera===!0),T!==U&&(T=U,he=!0,We=!0)}if(Z.isSkinnedMesh){Ie.setOptional(V,Z,"bindMatrix"),Ie.setOptional(V,Z,"bindMatrixInverse");let Ne=Z.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),Ie.setValue(V,"boneTexture",Ne.boneTexture,Qt))}Z.isBatchedMesh&&(Ie.setOptional(V,Z,"batchingTexture"),Ie.setValue(V,"batchingTexture",Z._matricesTexture,Qt),Ie.setOptional(V,Z,"batchingIdTexture"),Ie.setValue(V,"batchingIdTexture",Z._indirectTexture,Qt),Ie.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ie.setValue(V,"batchingColorTexture",Z._colorsTexture,Qt));let Je=tt.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&pt.update(Z,tt,Pe),(he||kt.receiveShadow!==Z.receiveShadow)&&(kt.receiveShadow=Z.receiveShadow,Ie.setValue(V,"receiveShadow",Z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Ee.envMap.value=lt,Ee.flipEnvMap.value=lt.isCubeTexture&&lt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&K.environment!==null&&(Ee.envMapIntensity.value=K.environmentIntensity),he&&(Ie.setValue(V,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&$n(Ee,We),Et&&$.fog===!0&&ft.refreshFogUniforms(Ee,Et),ft.refreshMaterialUniforms(Ee,$,k,z,p.state.transmissionRenderTarget[U.id]),oa.upload(V,ce(kt),Ee,Qt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(oa.upload(V,ce(kt),Ee,Qt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ie.setValue(V,"center",Z.center),Ie.setValue(V,"modelViewMatrix",Z.modelViewMatrix),Ie.setValue(V,"normalMatrix",Z.normalMatrix),Ie.setValue(V,"modelMatrix",Z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Ne=$.uniformsGroups;for(let ze=0,Ks=Ne.length;ze<Ks;ze++){let Dr=Ne[ze];ee.update(Dr,Pe),ee.bind(Dr,Pe)}}return Pe}function $n(U,K){U.ambientLightColor.needsUpdate=K,U.lightProbe.needsUpdate=K,U.directionalLights.needsUpdate=K,U.directionalLightShadows.needsUpdate=K,U.pointLights.needsUpdate=K,U.pointLightShadows.needsUpdate=K,U.spotLights.needsUpdate=K,U.spotLightShadows.needsUpdate=K,U.rectAreaLights.needsUpdate=K,U.hemisphereLights.needsUpdate=K}function on(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(U,K,tt){let $=_t.get(U);$.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),_t.get(U.texture).__webglTexture=K,_t.get(U.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:tt,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,K){let tt=_t.get(U);tt.__webglFramebuffer=K,tt.__useDefaultFramebuffer=K===void 0};let Le=V.createFramebuffer();this.setRenderTarget=function(U,K=0,tt=0){E=U,S=K,w=tt;let $=!0,Z=null,Et=!1,Ht=!1;if(U){let lt=_t.get(U);if(lt.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(V.FRAMEBUFFER,null),$=!1;else if(lt.__webglFramebuffer===void 0)Qt.setupRenderTarget(U);else if(lt.__hasExternalTextures)Qt.rebindTextures(U,_t.get(U.texture).__webglTexture,_t.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let xt=U.depthTexture;if(lt.__boundDepthTexture!==xt){if(xt!==null&&_t.has(xt)&&(U.width!==xt.image.width||U.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(U)}}let Ot=U.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Ht=!0);let St=_t.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(St[K])?Z=St[K][tt]:Z=St[K],Et=!0):U.samples>0&&Qt.useMultisampledRTT(U)===!1?Z=_t.get(U).__webglMultisampledFramebuffer:Array.isArray(St)?Z=St[tt]:Z=St,A.copy(U.viewport),C.copy(U.scissor),R=U.scissorTest}else A.copy(W).multiplyScalar(k).floor(),C.copy(nt).multiplyScalar(k).floor(),R=ot;if(tt!==0&&(Z=Le),Dt.bindFramebuffer(V.FRAMEBUFFER,Z)&&$&&Dt.drawBuffers(U,Z),Dt.viewport(A),Dt.scissor(C),Dt.setScissorTest(R),Et){let lt=_t.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt.__webglTexture,tt)}else if(Ht){let lt=K;for(let Ot=0;Ot<U.textures.length;Ot++){let St=_t.get(U.textures[Ot]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ot,St.__webglTexture,tt,lt)}}else if(U!==null&&tt!==0){let lt=_t.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,lt.__webglTexture,tt)}b=-1},this.readRenderTargetPixels=function(U,K,tt,$,Z,Et,Ht,dt=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let lt=_t.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ht!==void 0&&(lt=lt[Ht]),lt){Dt.bindFramebuffer(V.FRAMEBUFFER,lt);try{let Ot=U.textures[dt],St=Ot.format,xt=Ot.type;if(!Vt.textureFormatReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=U.width-$&&tt>=0&&tt<=U.height-Z&&(U.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+dt),V.readPixels(K,tt,$,Z,At.convert(St),At.convert(xt),Et))}finally{let Ot=E!==null?_t.get(E).__webglFramebuffer:null;Dt.bindFramebuffer(V.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(U,K,tt,$,Z,Et,Ht,dt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let lt=_t.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ht!==void 0&&(lt=lt[Ht]),lt)if(K>=0&&K<=U.width-$&&tt>=0&&tt<=U.height-Z){Dt.bindFramebuffer(V.FRAMEBUFFER,lt);let Ot=U.textures[dt],St=Ot.format,xt=Ot.type;if(!Vt.textureFormatReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,jt),V.bufferData(V.PIXEL_PACK_BUFFER,Et.byteLength,V.STREAM_READ),U.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+dt),V.readPixels(K,tt,$,Z,At.convert(St),At.convert(xt),0);let Zt=E!==null?_t.get(E).__webglFramebuffer:null;Dt.bindFramebuffer(V.FRAMEBUFFER,Zt);let le=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await j1(V,le,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,jt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Et),V.deleteBuffer(jt),V.deleteSync(le),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,K=null,tt=0){let $=Math.pow(2,-tt),Z=Math.floor(U.image.width*$),Et=Math.floor(U.image.height*$),Ht=K!==null?K.x:0,dt=K!==null?K.y:0;Qt.setTexture2D(U,0),V.copyTexSubImage2D(V.TEXTURE_2D,tt,0,0,Ht,dt,Z,Et),Dt.unbindTexture()};let qe=V.createFramebuffer(),Nn=V.createFramebuffer();this.copyTextureToTexture=function(U,K,tt=null,$=null,Z=0,Et=null){Et===null&&(Z!==0?(Xo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=Z,Z=0):Et=0);let Ht,dt,lt,Ot,St,xt,jt,Zt,le,Ut=U.isCompressedTexture?U.mipmaps[Et]:U.image;if(tt!==null)Ht=tt.max.x-tt.min.x,dt=tt.max.y-tt.min.y,lt=tt.isBox3?tt.max.z-tt.min.z:1,Ot=tt.min.x,St=tt.min.y,xt=tt.isBox3?tt.min.z:0;else{let Je=Math.pow(2,-Z);Ht=Math.floor(Ut.width*Je),dt=Math.floor(Ut.height*Je),U.isDataArrayTexture?lt=Ut.depth:U.isData3DTexture?lt=Math.floor(Ut.depth*Je):lt=1,Ot=0,St=0,xt=0}$!==null?(jt=$.x,Zt=$.y,le=$.z):(jt=0,Zt=0,le=0);let Nt=At.convert(K.format),kt=At.convert(K.type),Kt;K.isData3DTexture?(Qt.setTexture3D(K,0),Kt=V.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Qt.setTexture2DArray(K,0),Kt=V.TEXTURE_2D_ARRAY):(Qt.setTexture2D(K,0),Kt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);let oe=V.getParameter(V.UNPACK_ROW_LENGTH),Pe=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Ue=V.getParameter(V.UNPACK_SKIP_PIXELS),he=V.getParameter(V.UNPACK_SKIP_ROWS),We=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ut.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ut.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ot),V.pixelStorei(V.UNPACK_SKIP_ROWS,St),V.pixelStorei(V.UNPACK_SKIP_IMAGES,xt);let Ie=U.isDataArrayTexture||U.isData3DTexture,Ee=K.isDataArrayTexture||K.isData3DTexture;if(U.isDepthTexture){let Je=_t.get(U),Ne=_t.get(K),ze=_t.get(Je.__renderTarget),Ks=_t.get(Ne.__renderTarget);Dt.bindFramebuffer(V.READ_FRAMEBUFFER,ze.__webglFramebuffer),Dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ks.__webglFramebuffer);for(let Dr=0;Dr<lt;Dr++)Ie&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,_t.get(U).__webglTexture,Z,xt+Dr),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,_t.get(K).__webglTexture,Et,le+Dr)),V.blitFramebuffer(Ot,St,Ht,dt,jt,Zt,Ht,dt,V.DEPTH_BUFFER_BIT,V.NEAREST);Dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||U.isRenderTargetTexture||_t.has(U)){let Je=_t.get(U),Ne=_t.get(K);Dt.bindFramebuffer(V.READ_FRAMEBUFFER,qe),Dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Nn);for(let ze=0;ze<lt;ze++)Ie?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Je.__webglTexture,Z,xt+ze):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Je.__webglTexture,Z),Ee?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ne.__webglTexture,Et,le+ze):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ne.__webglTexture,Et),Z!==0?V.blitFramebuffer(Ot,St,Ht,dt,jt,Zt,Ht,dt,V.COLOR_BUFFER_BIT,V.NEAREST):Ee?V.copyTexSubImage3D(Kt,Et,jt,Zt,le+ze,Ot,St,Ht,dt):V.copyTexSubImage2D(Kt,Et,jt,Zt,Ot,St,Ht,dt);Dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ee?U.isDataTexture||U.isData3DTexture?V.texSubImage3D(Kt,Et,jt,Zt,le,Ht,dt,lt,Nt,kt,Ut.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(Kt,Et,jt,Zt,le,Ht,dt,lt,Nt,Ut.data):V.texSubImage3D(Kt,Et,jt,Zt,le,Ht,dt,lt,Nt,kt,Ut):U.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Et,jt,Zt,Ht,dt,Nt,kt,Ut.data):U.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Et,jt,Zt,Ut.width,Ut.height,Nt,Ut.data):V.texSubImage2D(V.TEXTURE_2D,Et,jt,Zt,Ht,dt,Nt,kt,Ut);V.pixelStorei(V.UNPACK_ROW_LENGTH,oe),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Pe),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ue),V.pixelStorei(V.UNPACK_SKIP_ROWS,he),V.pixelStorei(V.UNPACK_SKIP_IMAGES,We),Et===0&&K.generateMipmaps&&V.generateMipmap(Kt),Dt.unbindTexture()},this.initRenderTarget=function(U){_t.get(U).__webglFramebuffer===void 0&&Qt.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Qt.setTextureCube(U,0):U.isData3DTexture?Qt.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Qt.setTexture2DArray(U,0):Qt.setTexture2D(U,0),Dt.unbindTexture()},this.resetState=function(){S=0,w=0,E=null,Dt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var hr=(...n)=>new F(...n),m0=n=>n?9.43:5.64;function _h(n,t){let e=Math.min(.94,6/n),i=Math.max(n*e,2),s=t?Math.min(2.94,2.22+.095*n):n>9?2.74:2.36,r=m0(t),o=t?.816:i*.5+s*.5+.53,a=t?-2.63:-.37,l=t?-s*.5-2.89:1.64,c=Math.max(4.08,Math.min(5.4,i));return{pitch:e,len:i,size:s,rise:r,center:o,panelX:a,mid:l,span:c}}function hf(n,t){let{pitch:e,len:i,size:s,center:r,panelX:o,mid:a,span:l}=_h(n,t),c=[];function h(u,f,m,x,g,p){for(let _ of[u,f])for(let y of[m,x])for(let v of[g,p])c.push(hr(_,y,v))}h(-1.62,1.47,-.884,.111,-i*.5-.32,i*.5+.11),h(-1.7,-1.28,-2.33,-.82,-l*.5-.09,l*.5+.09),h(o-.29,o+.29,a-s*.5-.35,a+s*.5+.47,r-s*.5-.15,r+s*.5+.15);let d=e*(n-1);for(let u=0;u<=16;u++){let f=u/16,m=(n===1?.46:1.5+.75*d)*Math.sin(f*Math.PI)+.072;for(let x of[-1.21,1.23])c.push(hr(x,m,d*(f-.5)))}return c}function Cm(n,t,e,i){let s=e/i<.76,{rise:r}=_h(n,s),o=hr(-7.97+7*t,.62+r,0),a=(s?hr(-14.22,3.84,4.18):hr(-11.9,3.75,5.9)).normalize(),l=i<=460?60:i<=600?e<=560?135:78:s?.12*i+99:e<1e3?152:93,c=i-(i<=460?124:i<=600?153:e<761?.02*i+168:.04*i+172),h=e>850&&i>680?174:46,d=e-(e>760?77:47);return Ls(o,hf(n,s),a,e,i,{left:h,rightEdge:d,top:l,bottom:c},8.9)}function Ls(n,t,e,i,s,{left:r,rightEdge:o,top:a,bottom:l},c){let h=hr().crossVectors(hr(0,1,0),e).normalize(),d=hr().crossVectors(e,h),u=.5*s/Math.tan(21*Math.PI/180);function f(p,_,y){let v=_/u,M=y/u,S=-1/0,w=1/0;for(let E of t){let b=E.dot(p),T=E.dot(e);S=Math.max(S,b+M*T),w=Math.min(w,b+v*T)}return{d:(S-w)/(M-v),shift:E=>(S+w-(M+v)*E)*.5}}let m=f(h,r-i*.5,o-i*.5),x=f(d,s*.5-l,s*.5-a),g=Math.max(c,m.d,x.d);return n.addScaledVector(h,m.shift(g)).addScaledVector(d,x.shift(g)),{position:n,offset:e.multiplyScalar(g)}}var ss=["Before self-attention","Before feed-forward","Before cross-attention"],rs=(n,t=0)=>-9.6+7*n+[0,3.42,2.805][t];function os(n,t,e,i=0){let s=n.layers[t],r=s.rows[e]?e:n.tokens.length-1,o=s.rows[r];i===2&&!o.cross&&(i=0),i!==1&&i!==2&&(i=0);let a=i===1?o.residual:i===2?o.selfResidual:t?n.layers[t-1].rows[r].output:n.input[r],l=i===1?o.post:i===2?o.cross.pre:s.cache[r].pre,c=n.cfg.norm==="LayerNorm",h=c?l.mean:0,d=a.reduce((f,m)=>f+m*m,0)/a.length,u=Math.sqrt((c?l.variance:d)+1e-5);return{site:i,token:r,name:ss[i],input:a,stat:l,center:h,ms:d,divisor:u}}var io=5.88;function Rm(n,t,e){let i=new F(rs(n),io+1.87,0),s=[];for(let f of[-.292,.28])for(let m of[-1.972,1.972])for(let x of[-3.545,3.545])s.push(new F(f,m,x));let r=t/e<.8,o=t>=532&&e>=318&&e<=460,a=(r?new F(-1,.076,.078):new F(-1,.188,.314)).normalize(),l=t>=855&&e>618,c=o?Math.max(176,t*.097+118):l?180:46,h=o?t-161:t-(t>760?78:48),d=o?t>750?87:65:e<=600?129:t<=760?195:t<1024?175:117,u=e-(o?101:e<=460?144:e<=600?174:e*.04+175);return Ls(i,s,a,t,e,{left:c,rightEdge:h,top:Math.min(u-84,d),bottom:u},10.43)}function Pm(n){let t=-1,e=0,i=0,s,r,o,a,l=()=>t<0?o-1:t;function c(d=t,u=e,f=i){t=Math.max(-1,Math.min(d,o-1)),e=Math.max(0,Math.min(u,15)),i=a.includes(f)?f:0,s.value=String(i),r.selectedIndex=t+1,r.title=r.selectedOptions[0].textContent,s.title=ss[i],n(l(),e,i)}function h(d,u){a=u.encoder?[0,2,1]:[0,1],o=u.tokens.length,s=document.createElement("select"),s.id="normPlace",s.setAttribute("aria-label","Normalize before");for(let f of a)s.add(new Option(["Self","MLP","Cross"][f],f));s.onchange=()=>c(t,e,Number(s.value)),r=document.createElement("select"),r.id="gateToken",r.setAttribute("aria-label","Normalize token"),r.add(new Option("Last \xB7 "+u.tokens.at(-1))),u.tokens.forEach((f,m)=>r.add(new Option(m+1+" \xB7 "+f))),r.onchange=()=>c(r.selectedIndex-1),d.append(s,r),c()}return{mount:h,choose:c,match(d,u,f){c(t===-1&&d===l()?-1:d,u,f)},reset(){t=-1,e=i=0},link:()=>({query:t,component:e,site:i}),inspect:()=>({row:l(),key:{channel:e,site:i}}),step(d,u,f=!1){let m=f?a[(a.indexOf(i)+1)%a.length]:i;c(u?(l()-u+o)%o:t,(e+d+16)%16,m)}}}function Im(n,t,e){let i=t===e,s=i?.46:1.5+Math.abs(e-t)*.75;return(r,o=new F)=>{let a=Math.sin(Math.PI*r);return o.set(n+(i?.14*Math.sin(2*Math.PI*r):.08*a),.62+s*a,t+(e-t)*r)}}function Lm(n,t,e){let i=.71+.57*Math.abs(e-t);return(s,r=new F)=>r.set(n+.13*Math.sin(2*Math.PI*s),3.226+i*Math.sin(Math.PI*s),t+(e-t)*s)}function Dm(n,t,e){let i=5.04+.61*e;return(s,r=new F)=>r.set(n+t*(1-s),4.09-3.39*s+i*Math.sin(s**1.7*Math.PI),-7.1+4.4*s)}var Ke=7,un=13,km=1088/2;function Fm(n,t,e){let i={self:[[],[],[]],encoder:[[],[],[]],cross:[[],[],[]]},s=new F,r=new Map;function o(l,c,h,d,u,f,m,x){r.has(m)||r.set(m,new it(m)),i[l][c].push({l:c,head:h,token:d,key:u,weight:f,tint:r.get(m),point:x})}function a(l,c){let{step:h,phase:d}=l,u=h.transfer;if(!u)return 0;let f=u==="self",m=f?e.getComponent(h.layer):0,x=Math.max(1,h.tokens.length-1),g=0;for(let p of i[u][h.layer]){let{l:_,head:y,token:v,key:M,weight:S,tint:w,point:E}=p;if(v<h.skip||S<=0||f&&(!n(p)||t.x===_*4+y+1&&t.z>=0&&t.z!==M))continue;let b=1.2*d-.11*v/x-.03*y,T=Math.sqrt(S);for(let A=0;A<Ke;A++){let C=A/(Ke-1),R=b-C*.105;if(R<0||R>=1.042)continue;E(Math.min(1,R),s);let P=_e.smoothstep(R,0,.036)*(1-_e.smoothstep(R,1,1.042)),L=(.11+1.56*T)*P*(1-.9*C)**2,D=(.53+.56*T)*(1-.45*C);c[g++]=s.x,c[g++]=s.y+m,c[g++]=s.z,c[g++]=-8,c[g++]=D,c[g++]=R,c[g++]=S,c[g++]=w.r*L,c[g++]=w.g*L,c[g++]=w.b*L,c[g++]=y,c[g++]=v,c[g++]=M}}if(g>c.length)throw new Error("Attention pulse capacity exceeded");return g/un}return{register:o,write:a,pipes:[]}}function ca(n,t,e,i=-1,s="Attention"){let r=s==="Encoder",o=s==="Cross-attention",a=r?n.encoder:n,{rows:l,cache:c,memory:h}=a.layers[t],d=l[i]?i:l.length-1,u=l[d],f=(o?u.cross:u).heads[e],m=o?f.q:c[d].Q[e],x=o?e:f.group,{scores:g,weights:p,value:_}=f,y=Math.max(...g),v=g.map(E=>Math.exp(E-y)),M=v.reduce((E,b)=>E+b,0),S=p.indexOf(Math.max(...p)),w=(o?h:c).map((E,b)=>{let T=E.K[x],A=E.V[x],C=m.map((H,W)=>H*T[W]),R=C.reduce((H,W)=>H+W,0),P=R/Math.sqrt(m.length),L=g[b],D=p[b],z=L===-1/0?b>d?"Future key":"Outside window":"",k=L-y,O=A.map(H=>D*H);return{k:b,K:T,V:A,products:C,dot:R,raw:P,mask:z,score:L,shift:k,exp:v[b],weight:D,contribution:O}});return{layer:t,h:e,q:d,group:x,Q:m,value:_,max:y,sum:M,best:S,terms:w}}var g0=(...n)=>new F(...n),ur=Math.PI*2,bh=Math.PI*.5,x0=11.74,y0=n=>-7.97+7*n,si=(n,t,e=0)=>g0(n*Math.cos(t),n*Math.sin(t),e),i8=(n,t,e,i)=>g0(y0(n)-i,x0+e,t),Ds=.451,Nm=.301;function Um(n,t,e=0,i=-1,s=-1){let r=ca(n,t,e,i),o=r.terms[s]?s:r.best,a=ur/r.terms.length,l=Math.max(1e-10,...r.terms.flatMap(f=>f.products.map(Math.abs))),c=bh,h=Math.min(a*.945,1.23),d=Math.min(h*.91,.815),u=r.terms.map(f=>{let m=bh-a*f.k,x=c-f.weight*ur,g=f.products.map((y,v)=>{let M=m-(v-1.5)*Math.min(.109,a*.209);return{v:y,a:M,depth:.032+.315*Math.abs(y)/l}}),p=m-.5*d,_={...f,u:m,start:c,stop:x,products:g,expStart:p,expEnd:p+f.exp*d};return c=x,_});return{row:r,selected:o,step:a,blades:u,width:h,expWidth:d}}function zm({blades:n,step:t,selected:e},i){let s=Math.hypot(i.x,i.y);if(s>3.64)return-1;if(s<1.29)return e;let r=Math.atan2(i.y,i.x),o=(bh-r+ur)%ur;if(s<1.765){let a=n.findIndex(l=>o<bh-l.stop&&l.weight>0);return a<0?n.findLast(l=>l.weight>0).k:a}return Math.floor(o/t+.5)%n.length}function Om(n,t,e){let i=i8(n,0,0,0),s=t/e<.78,r=e<=460,o=(s?g0(-1,.096,.104):g0(-1,.156,.279)).normalize(),a=[];for(let u=0;u<64;u++)for(let f of[-.58,.74]){let m=u*ur/64;a.push(g0(-f,3.78*Math.sin(m),3.78*Math.cos(m)))}let l=t>850&&e>680?174:47,c=t-(t>760?77:47),h=r?61:e<=600?t<=560?125:79:s?.11*e+98:t<1e3?152:96,d=e-(e>560?49:20)-(r?121:e<=600?151:t<761?.02*e+168:.04*e+170);return Ls(i,a,o,t,e,{left:l,rightEdge:c,top:h,bottom:d},8.9)}var Gm=new it("#ff6889"),s8=new it("#62ffdb"),Bm=new it("#e7faff"),uf=new it("#ffcd75"),Oi=(n,t,e)=>n+(t-n)*e,Vm=n=>n<0?Gm:s8,Hm=(n,t)=>n+Math.atan2(Math.sin(t-n),Math.cos(t-n)),v0=n=>-(.5+(1.5-n)*.128)*Math.PI;function Mh(n){return n<.27?"Four Q \xD7 K products":n<.35?"Divide by \u221A4 \xB7 apply mask":n<.56?"exp(score \u2212 max)":n<.69?"Sum over keys":n<.87?"Divide by the sum":"Weight \xD7 V"}function df({step:n,phase:t},e,i,s=1){if(!e||n.transfer!=="self"||e.row.layer!==n.layer||e.row.q<n.skip||t<=0||t>=1||s<=0)return 0;let{row:r,selected:o}=e,a=y0(r.layer),l=0,c=Math.min(1,t*23,(1-t)*23);for(let h of e.blades){let f=function(m,x,g,p,_,y,v,M){i[l++]=a-g*s,i[l++]=x0+m*Math.sin(x)*s,i[l++]=m*Math.cos(x)*s,i[l++]=-8;let S=Math.sqrt(Math.tanh(Math.abs(y)));i[l++]=(.264+.259*S)*(d?1.23:1)*(1-.4*_),i[l++]=p,i[l++]=y;let w=u*(.19+.91*S)*(1-.83*_)**2;i[l++]=w*v.r,i[l++]=w*v.g,i[l++]=w*v.b,i[l++]=h.k,i[l++]=r.h,i[l++]=M},d=h.k===o,u=s*c*(d?1.64:.923);for(let m=0;m<Ke;m++){let x=m/(Ke-1),g=t-.047*x;if(g<0)break;if(g<.27){let p=Math.min(1,g/.155),_=Math.max(0,(g-.155)/.115);for(let y=0;y<4;y++){let v=h.products[y],M=Oi(.325+v.depth,.341,_)+.132*Math.sin(Math.PI*_);f(2.836-.307*p-.185*_,Oi(v.a,h.u,_),M,g,x,v.v,Vm(v.v),20+y)}}else if(g<.35){let p=(g-.27)/.08;f(Oi(2.344,2.17,p),Oi(h.u,h.mask?h.u:h.expStart,p),.341,g,x,h.raw,h.mask?Gm:Bm,24)}else if(!h.mask)if(g<.56)f(2.17,Oi(h.expStart,h.expEnd,(g-.35)/.21),.341,g,x,h.exp,uf,25);else if(g<.69){let p=(g-.56)/.13,_=Oi(h.expEnd,Hm(h.expEnd,h.start),p),y=Oi(.341,Ds+.038,p)+.429*Math.sin(Math.PI*p);f(Oi(2.17,1.54,p),_,y,g,x,h.exp,uf,25)}else if(g<.87)f(1.54,Oi(h.start,h.stop,(g-.69)/.18),Ds+.038,g,x,h.weight,d?uf:Bm,26);else{let p=(g-.87)/.13;for(let _=0;_<4;_++){let y=h.contribution[_],v=Oi(h.stop,Hm(h.stop,v0(_)),p);f(1.54-.265*p,v,Oi(Ds+.038,.633,p)+.318*Math.sin(Math.PI*p),g,x,y,Vm(y),27+_)}}}}if(l>i.length)throw new Error("Score trace capacity exceeded");return l/un}var ff=n=>document.getElementById(n),ks=n=>n!==0&&Math.abs(n)<1e-4?n.toExponential(1):n.toFixed(4);function Wm(n,t,e){return e<.27?"\u03A3 Q \xD7 K = "+ks(t.dot):e<.35?ks(t.dot)+" \xF7 \u221A4 = "+ks(t.raw):t.mask?t.mask+" \xB7 \u2212\u221E \u2192 0%":e<.56?"exp("+ks(t.shift)+") = "+ks(t.exp):e<.69?"Sum of exp = "+ks(n.sum):e<.87?ks(t.exp)+" \xF7 "+ks(n.sum)+" = "+(100*t.weight).toFixed(2)+"%":"Weight \xD7 V\u2081 = "+ks(t.contribution[0])}function Xm(n){let t=ff("scorePlay"),e=ff("scoreStep"),i=ff("scoreRead"),s=9e3,r,o,a,l=null,c=null,h,d=-1,u=()=>c!==null,f=()=>l===null;function m(){let v=u()?f()?"Resume score calculation":"Pause score calculation":"Play score calculation";t.title=v+" \xB7 P",t.setAttribute("aria-label",v),t.classList.toggle("running",!f()),e.hidden=!u()}function x(){u()&&(l=c=null,i.textContent=a,i.title="exp(score \u2212 maximum) \xF7 sum = probability",e.value=0,n(null),m())}function g(v,M,S){(h!==v||r?.layer!==M.layer||r.q!==M.q||r.h!==M.h||o.k!==S.k)&&x(),r=M,o=S,h=v,a=Wm(r,o,.76),i.textContent=a,i.classList.toggle("blocked",!!o.mask),i.title="exp(score \u2212 maximum) \xF7 sum = probability",d=-1,u()&&p()}function p(){let v=c/s;n(v);let M=Mh(v);d!==M&&(d=M,i.title=M,i.textContent=Wm(r,o,v),e.setAttribute("aria-valuetext",M+" \xB7 "+i.textContent)),e.value=Math.round(c)}function _(){f()||(l=null,m())}function y(){if(r){if(!f())return _();(!u()||c>=s)&&(c=0,d=-1),l=performance.now()-c,p(),m()}}return t.onclick=()=>{y(),t.blur()},e.oninput=()=>{l=null,c=e.valueAsNumber,p(),m()},document.addEventListener("visibilitychange",()=>{document.hidden&&_()}),m(),{set:g,freeze:_,clear:x,toggle:y,active:u,paused:f,tick(v,M){if(u()){if(!M||!f()&&(c=Math.max(0,v-l),c>=s))return x();p()}}}}var so=n=>document.getElementById(n);function qm(n,t,e,i){let s=Xm(i),r=null,o=0,a=0,l=-1,c=-1,h=so("scorebar"),d=so("scoreQuery"),u=so("scoreKey"),f=so("scoreHead"),m=document.createElement("button");m.id="scoreEnter",m.title="Explore softmax scores",m.setAttribute("aria-label",m.title),m.innerHTML="<span>Scores</span><b aria-hidden='true'>\u03A3</b>",m.onclick=()=>t(!0),so("headbar").append(m),so("scoreReturn").onclick=()=>t(!1),so("inspectScore").onclick=()=>e(o,a,l,c);function x(p,_,y=-1){if(!r)return;let v=ca(r,o,Math.max(0,p),_);a=v.h,l=v.q,c=v.terms[y]?y:v.best,f.selectedIndex=a,d.selectedIndex=l,u.selectedIndex=c,d.title="Q"+(l+1)+" \xB7 "+r.tokens[l],u.title="K"+(c+1)+" \xB7 "+r.tokens[c],s.set(r,v,v.terms[c]),n(o,a,l,c)}f.onchange=()=>x(f.selectedIndex,l,c),d.onchange=()=>x(a,d.selectedIndex,c),u.onchange=()=>x(a,l,u.selectedIndex);function g(p,_,y){if(h.hidden=!p,!p){s.clear(),r=null;return}if(p!==r)for(let[v,M]of[[d,"Q"],[u,"K"]])v.replaceChildren(),p.tokens.forEach((S,w)=>v.add(new Option(M+(w+1)+" \xB7 "+S)));r=p,o=_,y?x(y.head,y.query,y.key):x(a,l,c)}return{load:g,review:s,choose:x,step(p,_){if(!r)return;let y=r.tokens.length;x(a,(l-_+y)%y,(c+p+y)%y)},state:()=>({head:a,query:l,key:c})}}function wh(n){let t=n&128?-1:1,e=n>>3&15,i=n&7;if(e===15&&i===7)return NaN;let s=e===0?i*2**-9:(1+i/8)*2**(e-7);return t*s}var Sh=Array.from({length:127},(n,t)=>wh(t));function r8(n){if(Number.isNaN(n))return 127;let t=n<0||Object.is(n,-0)?128:0,e=Math.abs(n),i=0,s=126;if(e>=Sh[s])return t|s;for(;s-i>1;){let o=i+s>>1;e<Sh[o]?s=o:i=o}let r=(Sh[s]+Sh[i])*.5;return t|(e>r||e===r&&i%2?s:i)}function Ym(n,t,e,i){let s=e.precision,r={FP32:32,FP8:8,INT8:8,INT4:4}[s],o=r===32?0:4,a=r*t/8+o,l=e.layout==="Paged"?4:n,c=Array.from({length:Math.ceil(n/l)},(h,d)=>{let u=i?.pages[d];if(u&&l===i.pageSize&&(d+1)*l<=i.count)return u;let f=new Uint8Array(l*a);return u&&f.set(u.subarray(0,f.length)),f});return{count:n,width:t,stride:a,bits:r,precision:s,header:o,pageSize:l,pages:c,bytes:c.length*l*a}}function pf(n,t){let e=n.pages[Math.floor(t/n.pageSize)];return new DataView(e.buffer,t%n.pageSize*n.stride,n.stride)}function Km(n,t,e){let i=pf(n,t),{bits:s}=n;if(s===32){e.forEach((l,c)=>i.setFloat32(c*4,l,!0));return}let r=n.precision==="FP8",o=r?448:2**(s-1)-1,a=Math.fround(Math.max(...e.map(Math.abs))/o)||1;i.setFloat32(0,a,!0),e.forEach((l,c)=>{if(r){i.setUint8(4+c,r8(l/a));return}let h=Math.max(-o,Math.min(o,Math.round(l/a)));if(s===8)i.setInt8(4+c,h);else{let d=4+Math.floor(c/2);i.setUint8(d,c%2?i.getUint8(d)&15|(h&15)<<4:h&15)}})}function _0(n,t){let e=pf(n,t),{bits:i,width:s}=n,r=i===32?1:e.getFloat32(0,!0);if(n.precision==="FP8"){let a=Array.from({length:s},(l,c)=>e.getUint8(4+c));return{scale:r,codes:a,values:a.map(l=>wh(l)*r)}}let o=Array.from({length:s},(a,l)=>{if(i===32)return e.getFloat32(l*4,!0);if(i===8)return e.getInt8(4+l);let c=e.getUint8(4+Math.floor(l/2))>>4*(l%2)&15;return c>=8?c-16:c});return{scale:r,codes:o,values:o.map(a=>a*r)}}function Th(n,t,e=-1){let{store:i,cache:s}=n,{header:r,bits:o}=i,a=_0(i,t),l=s[t].payload,c=l.map((M,S)=>a.values[S]-M),h=Math.max(...c.map(Math.abs)),d=Math.sqrt(c.reduce((M,S)=>M+S*S,0)/l.length),u=e>=0&&e<l.length?e:c.findIndex(M=>Math.abs(M)===h),f=r+Math.floor(u*o/8),m=pf(i,t),x=o===32?m.getUint32(f,!0):m.getUint8(f),p=(o===4?x>>4*(u%2)&15:x).toString(2).padStart(o,"0"),y=(s[t].latent?"Latent":u<l.length/2?"K":"V")+" "+(1+u%(s[t].latent?l.length:l.length/2)),v=t%i.pageSize*i.stride+f;return{packet:a,reference:l,errors:c,rmse:d,maximum:h,d:u,binary:p,raw:x,pageByte:v,name:y}}var Zm=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space"],b0=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space","intelligence"],M0={parameters:8304,steps:360,batch:24,smoothing:.06,train:{sentences:76,targets:502,initial:{nll:3.4335336471873563,correct:14},trained:{nll:.4134227856651758,correct:412}},heldout:{sentences:8,targets:53,initial:{nll:3.4137823109956105,correct:0},trained:{nll:1.1742842985463529,correct:31}}},mf={embed:[[1.4816387,1.0516322,-.088953,-.1055399,.8751349,-1.0434721,.6389305,-.2696727,1.6018732,-.3338444,1.172513,.3070819,.5121118,-.2544241,-.9141603,-1.2850385],[1.2574951,.4144777,-1.6755176,-1.3632311,-1.1019977,-.1299057,-1.5517114,-.057777,-.4608615,.6662968,.2041702,1.7655039,-.4104195,.5721078,1.7139566,.9034566],[-.2740367,-1.0469138,.6296391,1.0761231,1.4257665,.5851483,.7602259,1.031106,-1.1008029,1.3578238,1.0252071,.4746633,1.5285731,-1.511814,-1.1659319,-.6344916],[1.3665089,1.0930386,1.2218383,-1.2098194,-.5507822,-.7538205,-.2655476,.4001207,1.1598476,-1.3212904,-1.2848571,-.1562932,.8365398,1.2181413,.0387857,-.7220967],[.9321784,-.1220118,-1.624363,-.9357034,.4766717,.7197446,-.7373363,1.6246165,1.4105727,1.5733164,1.3677575,-.2099875,1.2442349,.0698614,.2895611,-1.0791838],[1.3697634,-1.5599383,.9051297,-1.1843497,-1.6341589,-1.2925183,.0054818,1.2131264,-1.5452824,1.514996,.9152549,.6781398,-.5073745,1.4403748,1.740967,1.0399139],[-1.0863051,.1859136,1.4421733,-1.4005218,.2180083,-.7147058,1.2104857,-1.051115,.9269998,-.1512618,-.35074,.7647527,.4126283,-1.3802045,-1.5011886,.5284612],[.9788448,.371297,1.3845298,-.3848499,.9288109,-1.1654912,.7438305,-1.2642905,-1.4400582,.5753879,-.2379372,1.1733892,1.2363594,-.4794426,1.6236408,-1.0089744],[-.7615453,-1.0704078,.2661759,-1.3056906,.1842394,-1.119637,.4196887,.6056001,-1.454944,.0549651,.4257743,1.6586925,-1.0914699,.0977107,-.9948928,.575984],[.7322228,-.7434107,.4215909,-.529413,-.4375668,1.2761967,.8947033,-1.2605204,-.8897985,-1.0924063,1.5807631,.6264744,.1166653,.5364954,-.5630983,-.0774003],[1.3101116,.6504685,.2682183,-1.1117977,-.1793078,.735519,.9077438,-1.0125209,-.7094179,-1.3240229,1.5690925,-1.4169001,.465242,.5681492,-1.0424024,-.3211529],[.9073127,-.7724109,-1.5584749,.664272,.1603172,-1.5813709,1.1536933,.2448727,-.6862199,.8286369,.382579,-1.0553897,1.0139745,.7986514,.8241251,-.029357],[-.478174,-.1655951,.3837212,-1.7003839,1.5926204,-.5683333,1.3535053,-.9512512,-.5392389,1.3421555,-1.5259448,-.3576371,-1.4921702,1.8329004,.8829633,-.9316499],[.0950436,-1.4173418,.999107,-.4262335,.6966917,1.5154774,-.5498408,-.9497058,-1.4885199,1.4299985,-.9679557,.2166563,-.6231105,-.5949037,-.2765631,.106712],[1.5917514,-1.6137175,.600861,-.4297147,.8191659,1.0369067,.7112789,-.5650201,-.2619027,.4871388,-.4745641,-.6997035,.255962,-.0680012,-1.2757034,.2308275],[.2260912,.325811,1.1450808,-1.4778534,1.5289478,.6990147,-1.2856324,-.6831766,-.5238062,-1.3362059,-1.4708751,-.2184634,-1.4531837,-.9227451,-1.4010521,-1.4090124],[.2875926,-.4317671,.6025816,-1.3954754,-1.3636091,1.3289374,1.6335514,.3444242,-1.0107897,1.3525846,-.5891554,1.0994612,.4220666,-1.4151845,.6791939,.8390175],[.5926502,-1.373551,-.7608367,1.5455652,-.192115,1.152617,-.4240801,-1.5203285,1.2559734,-.5717011,.1539162,.1930363,.7122208,.7741081,-1.4721123,-.7279076],[.4127128,-1.6204567,-1.4631646,.7422924,1.3094713,.7680278,.3542781,-1.5629212,-1.430056,.4176622,1.6688104,-.6273064,-1.5973567,1.4658144,1.3671354,.6751945],[-1.1003456,1.5812294,.4311046,1.0025043,-1.1728423,-1.2563693,.3989523,-1.2257531,.7384461,1.052082,.4764629,-.3385083,-.7709598,1.655373,-.5898081,-.006118]],unembed:[[.8350968,-.0847847,.6331995,-.3610059,-.3231993,-.184428,.2234513,-.2033748,-.2555785,-.2749073,-.3844467,.4096866,.3848878,.2406602,-.2683526,.5597575],[.682494,.6942809,-.5125576,-.2205316,.217952,-.3134006,-.167555,-.2106494,.2481926,.0159518,-.1280711,-.3305067,.0411899,-.4175118,.4221673,-.600311],[.5103277,.1366533,-.5428401,.1454886,.3189175,.369039,.4151073,.6250988,-.3175678,.2526223,-.6922238,-.3941785,.3899048,.4922637,.1188233,-.2990945],[-.1005249,.4439308,.0455462,-.0993788,.7125607,.2166247,-.0074082,-.1653154,-.3698766,.1275653,.4458093,-.0960442,.3547916,-.2776827,.596191,.4256987],[-.3641767,.7553516,.6885951,.4907921,.4462284,.4511011,.4659937,-.1245938,.1966098,.0128166,-.5180827,-.4628225,-.3457336,.3378679,-.1426523,-.0535264],[.4465524,.1276193,.4013253,-.3704044,.0054907,.1370293,.1799953,.2636197,.6523801,-.7105284,.6548272,.0569034,-.6435372,-.683357,-.17949,-.6100671],[.5008995,-.5757768,-.5421467,-.0498347,-.3891805,.087463,-.6275354,-.0098468,.2997028,-.2580363,.2613348,.0824198,.3921906,.386812,.2249466,-.1615983],[-.0104451,-.0340685,-.3398156,.5537422,-.6393664,-.012077,.6337961,-.1683618,.0979235,.2014717,-.470372,.725414,-.1655836,-.3351408,-.1334547,.0522519],[.2580199,.1184473,.4518516,.0573402,.2997808,-.4031125,.4497129,-.1156424,-.7466507,.4012905,.6060377,.51385,.189818,.2320521,-.5805376,.2705933],[-.4929385,.345301,-.3409927,-.3985554,.3326731,-.56057,-.2768299,-.0684255,.1345617,.5974541,-.2411376,-.0050864,.1172551,-.5523597,-.6679586,-.1931097],[-.3370857,.1417474,.3601646,-.5907148,-.126563,.5739321,-.1310725,.5277491,.303466,.2977389,.0226173,.6151113,.2015571,.5325346,.1522156,-.5092135],[.2397402,.081113,-.1163959,-.1708984,-.6361269,.3497116,.2709063,-.6169979,.0926773,.2183211,.3825437,-.6270346,-.4078713,-.6306463,-.0101821,.5564394],[-.634557,.470335,-.2469728,.5148011,-.3968858,.1858024,-.3139571,-.1327776,-.265602,-.333956,-.3556977,.2875316,.2252174,-.0297998,-.0917207,-.182051],[.4677147,.4893213,.0092436,.1019331,.0283566,.530783,-.3856156,-.7500077,.3694591,.3871175,-.5985194,-.067409,-.105945,.1109704,-.0171767,.1353727],[-.2604411,.3005458,.2371743,.6020106,-.6452711,-.5766949,-.1053134,-.3425286,.2786857,-.3803073,.0228081,.4280169,-.2422654,-.3882512,.4098942,.4206526],[-.0830259,-.3016787,.2882566,-.2979622,.163809,-.404983,.4797237,-.2530744,-.4655103,-.3761971,-.4915653,.0984351,-.5141784,.6223966,.1758858,-.5413508],[-.6386414,-.4785582,-.5470857,.3495983,.448192,-.4348483,.2646394,-.2172925,.612735,.0140009,.4242769,-.5952765,-.1955498,.3545058,-.1640992,.190142],[.1777389,-.3771177,.2904846,.7824867,-.3728851,-.22798,.5436245,.4870267,-.2835495,.3090652,.2765775,-.4034926,.3861798,-.1748706,-.0883106,-.6155712],[-.4153667,-.4900448,.3435644,-.5118881,.0107971,.2798936,.2888024,-.0594295,-.3493699,-.7015925,.018614,-.3240776,.2665643,-.104544,-.915514,.0020193]],"0/Q":[[.2924556,-.0882871,.2859115,.4797325,.0990261,-.1398823,.3286018,.1074009,-.5744484,.160228,.2420924,-.3865549,.2253023,-.3057154,.1041184,.4181924],[-.1676682,-.3437998,-.0750495,.5820274,-.3345333,.4214519,-.2087758,-.0530754,-.067659,-.1662206,.2846477,-.1116804,.3190777,-.3181411,-.3018957,-.110273],[-.1834033,-.3911299,-.2045771,-.2333348,.4455071,.0470202,.2837511,.0516832,-.3484426,.240427,.3801878,.2240229,.047792,-.3420283,.0710427,.1588376],[-.0022719,-.0875723,-.172757,.2778912,.1039316,.4419091,.2312665,-.0542423,-.3271545,-.0073735,-.1957706,.3128576,-.4105258,.0711588,.002709,.1983819],[-.3847207,-.2279622,-.1471014,-.2726242,.3782435,.2621875,.3029917,-.2364557,-.0939678,-.1783042,.0957118,-.4544546,-.0098503,-.1682244,-.2077794,-.0553879],[-.2871235,-.3244183,-.3317665,-.1646424,.0320248,.3107369,-.3414706,-.3215996,-.2273065,.1491905,.1891909,-.1622837,-.2028933,-.0931132,-.3329976,.1709719],[-.4298692,-.3467346,.0621557,-.3441395,-.5063599,.4467686,-.0984862,.2286055,-.137482,.361287,.4032836,.0552653,-.0818319,.574319,-.0928575,.2564007],[.3117316,-.0741164,-.0035378,-.143948,-.1585743,.0692755,-.2260858,-.2000218,.2008944,-.3298348,-.0430026,-.0021175,-.1855094,-.1083478,.2312889,-.0213711],[-.1140448,-.454862,.2938289,-.2085123,-.4385271,-.1932857,-.2410347,.221341,.1903588,.1810416,.4748807,-.3906806,-.0711766,.3352563,-.1713947,.3516439],[-.0207407,-.2250458,-.0768465,.2153984,-.1403276,-.0373066,-.2297766,.2103027,.2268657,.3005939,.4952524,-.1154244,-.1406729,.1312815,.2358257,-.1198167],[.2086612,-.1897106,-.0841156,.1858634,-.3204669,-.0642821,-.0486673,-.311924,-.2582181,-.3325194,.356751,.0033761,-.2003247,.0761318,-.0445783,-.3412811],[.1715783,.3308288,-.3808034,.2386778,.1865427,-.1990383,.3777868,.3558949,-.2374071,.194788,.1588669,-.0622012,-.1473649,.2831499,.3295494,-.0103878],[.367013,.2590043,-.1060801,-.2025534,-.2573654,-.1245247,-.0366843,-.5098797,-.3295622,-.1839528,.3973656,-.2272883,-.5220507,.0137054,-.1198249,-.0734648],[.1027206,-.3413366,-.3855555,-.3552734,.5019028,-.2397,-.2067182,4302e-7,.036352,-.1355222,.3568365,-.1983082,.4596526,.1061447,.125019,.0913459],[.0539103,-.205341,-.2137503,.0637052,-.2205356,-.3936453,-.0850795,.0170642,-.1195396,-.2174671,.4551589,-.0522967,-.3024821,-.3079077,-.3780734,-.288056],[.261777,-.4081918,-.195037,-.2892633,-.1968427,-.4352774,.1257154,.0445151,.1926043,-.1847732,.4429813,-.2111227,.0130484,.1432305,-.3303973,.0214926]],"0/K":[[.0623909,.1436659,-.4334257,.501762,.0460515,-.2806773,.2641828,.3075803,-.1970754,.0140733,-.3233965,-.211549,-.1896844,.1639811,.1293558,.1005368],[.0798367,-.1110959,.4406185,.0184196,-.2258487,-.3623016,-.1281524,.1961895,-.2364159,-.4429702,-.0278901,-.0939559,-.1754374,.5594955,.1283748,.3777783],[.114959,-.0689208,-.0016356,.3895628,.1632968,.2561799,-.435841,-.1216863,-.3139123,.1796719,-.1760155,.0837029,-.090804,-.0295841,.2983139,-.022335],[-.0266534,.1556484,-.1568876,.4636309,.2361061,-.3823265,-.2515916,.4293242,-.4282903,-.1707378,-.1451651,.0799563,.0024694,.1161382,-.351772,-.2876669],[.2510331,.0662977,.1154699,-.3686435,.3447753,-.0703743,-.2826684,-.1925762,.0416857,-.2867572,-.0979959,-.0835991,-.2409634,-.393923,.0812626,-.4304582],[-.0883463,-.1436703,.0815724,.2115875,-.2664638,-.5688619,2921e-7,-.0583007,-.1130356,.0138303,-.1196415,.0587775,-.3540489,-.3646842,-.0985222,.3225497],[-.1290125,-.0112346,-.2510326,.2618565,.2645945,-.1417679,.1697997,-.1323401,-.0671642,.2658839,-.4938808,-.0181617,-.2712606,-.2248039,.0735967,.062096],[.0462622,.2175003,-.1462072,.1106366,.0627736,.4005702,.1577618,.0493083,.1530656,.2091104,.2361045,.0556488,.0538868,-.1779521,-.2155905,.3263779],[-.2320753,-.0673551,-.1130018,-.1905345,.2237619,.1357327,.0689584,.4367164,.3004372,.2663209,.1105579,-.1492294,-.1320827,-.0159828,-.022148,.0841357],[.0104902,-.1012242,.4350909,-.2194299,.1584671,.3326471,-.2108357,-.0473105,.019509,.1091373,-.0248447,.0236684,.4342446,-.3359136,-.2605895,.3930604],[-.2633627,.1896755,.2619028,-.0241343,.4003438,.3993538,.1332896,.2367866,.006189,.3037024,-.3421067,-.1598035,-.2458224,.1348108,-.039264,.139231],[.098815,-.3454538,.4851793,.3641286,-.3107716,.0386931,-.1899446,-.426068,-.2551778,-.2302378,.113334,-.1938877,.0211838,.4063911,-.0900558,.2761182],[-.1579727,-.4162887,.4566603,-.2767485,.4571658,-.3939295,.2281627,.0339097,-.3377678,.0409217,.0366802,-.0456849,-.4675054,.3253118,.0052171,-.1637051],[-.0109211,-.1691369,-.0457257,.0183199,-.1366945,.1193807,-.1218842,-.439104,-.0362282,.5246211,-.1077446,-.0179766,-.0435752,-.0320074,-.2171416,.4792516],[.2607884,.1371476,-.1259638,-.1941494,-.4451676,-.0878633,.0950724,-.1987506,.1829549,-.3610105,-.2815748,-.1862088,-.4015189,-.1054923,-.2518906,.3494708],[.0512858,-.0723609,-.2402404,.0425725,.0277836,-.3250679,.4274834,.1687598,.3535085,.1608897,-.3311424,-.1991477,.1680859,.1061259,.0251464,.3644959]],"0/V":[[.2773757,.1540836,-.0122001,-.3070711,.3391027,.1721257,.2217989,-.2314887,-.1197075,-.4077513,-.3430616,-.2252474,-.1395506,.2076714,.2639532,.490551],[-.3457317,.0181347,-.3467425,-.3313219,-.3025486,.3783001,.258732,-.2050224,.182483,.1032111,.1118814,-.0450774,.0290834,.0657069,-.1324205,.2158683],[-.2219694,.0485142,.0362781,-.2061042,-.3204305,-.2123543,-.1645163,-.2852857,.0676444,.1375307,-.1626616,.3147651,-.1415811,-.0144238,.0969158,.1593993],[.3383783,.3398006,.2160711,.2958355,-.4600242,.3988448,.1032307,.2968842,.0915755,.1841459,-.3047823,.158687,-.542483,.2725492,.2885705,-.2437426],[-.2650955,.0618526,.404955,-.3431583,-.3208431,-.3033533,.3166692,.291728,.2195686,.1984196,-.2821013,-.1401775,-.2603928,-.3173189,.1865139,-.0728924],[-.2355306,-.0016756,-.0224582,.0045105,.2352735,.1635971,.132293,.5138649,.1781224,-.4105465,.2458584,.0493368,-.3012775,.343173,-.1626352,.2455765],[.4509727,.1291349,-.2258341,.3765147,-.1341549,.1583599,-.2443507,.0521372,.2094054,.3059925,-.1329517,.2238157,-.3119954,-.3061351,-.0912562,.240272],[.1729607,-.2890503,-.3772508,-.0266209,.0938017,.1370362,-.1932107,-.1473053,-.3227503,-.2262765,-.1508974,.0282065,-.3653332,-.1756426,.30253,-.2913256],[-.0436457,-.0386106,.043622,-.1214566,-.3089314,-.2021713,-.1901091,-.143022,-.2958754,-.1150401,-.1994368,-.0960063,-.2294241,-.0474705,.2200284,-.3765954],[-.1829524,-.0631921,-.2484958,.2468212,-.0552067,-.1880609,.2275024,.2493851,.1866462,-.03793,.2373684,.0793587,.3487194,-.3739623,-.2712936,.2931003],[.1218368,.2944873,.4027159,.2006263,.087213,-.2453049,-.4039535,.2316555,.3604677,.2715795,-.2563689,-.0330617,-.2682464,.1319557,-.3871842,.1522951],[.1189696,-.1346244,.0677797,.3696809,-.1511434,-.1362405,.3519994,.3242439,.1972123,.2071887,.0319973,-.0105729,-.2659803,.414974,-.4191754,-.3828297],[.2023675,-.3548555,.4664669,-.138379,-.2855477,.1684721,.0042974,.2287114,.0036356,.2751032,-.1474894,-.1192668,.3426219,-.2995044,.1869771,.1684287],[-.1821505,-.045529,.2255682,-.1859695,-.3427661,-.3008228,.1834199,-.003735,.3349608,.1006088,.3216321,.2094366,.1689873,-.2932276,-.4546815,.3775222],[-.0959716,.3928678,.0044238,.0109494,.0406023,.1596478,.326513,-.2563633,-.3614797,-.3438209,-.1284796,.0581777,-.3849365,-.171141,.3473172,-.3611037],[.2121048,.3347978,.4211123,-.214659,.2942345,-.3889559,.0817243,.1581493,-.1200185,-.2160591,.29781,-.0831061,-.1811775,.0050979,-.1989439,.3581168]],"0/O":[[-.3869755,.1468399,.099025,.358043,.0733519,.3334874,.0786227,.0151127,.2957125,-.1052181,-.0821827,-.1359162,-.2834199,-.1760852,-2064e-7,.348633],[.2529203,.2652115,.2760062,-.269221,-.3624239,-.2874467,-.0823431,.005804,-.3598299,-.3095435,-.1613033,.1243442,-.4103655,.248176,.0590334,.3908159],[.2025942,-.3505713,-.0030547,.1634631,.1669041,-.1193551,-.0269588,.1977815,.0420659,-.3999287,.0689435,.1501454,-.1063735,-.3049943,-.1172532,-.3217343],[-.2079577,-.2527573,-.3989609,-.3955651,-.2625398,-.1253029,-.2476512,-.2950652,.2053563,-.0126806,.4876228,-.1152384,.0307151,-.206923,.1940878,-.2827015],[.3794963,.0532153,-.1853354,.3122333,.3422123,.0636281,.3964872,.1744273,-.096237,.0113225,.0187357,-.4085033,1337e-7,.2472135,.2810119,.3289791],[-.2738121,-.0443245,-.0556869,.004076,.2115516,.1076668,-.0261889,-.0410436,-.0786721,-.1225446,-.2400374,.1346571,.1652292,-.0802284,.0985052,.096787],[.2636385,-.2070082,-.1051413,.0726479,-.0882832,-.2499159,-.0946545,-.029944,.1735934,-.2423023,-.1271357,.216315,.351883,-.1501734,-.3880215,-.113153],[-.1025496,-.1252895,.0039223,.3732399,-.471618,.1521857,.0982496,.2793997,.0168387,-.3102483,-.261329,.0298162,-.0306573,-.2248017,.1909457,.0535813],[-.1855835,.1214039,.040665,-.2282336,-.3330794,.4901942,.3915276,-.0702069,-.3145326,-.1892549,.2633743,.3375414,-.179626,.2035668,.2198411,-.127107],[.2350461,-.331865,.3520837,-.2704463,.1657932,.0809131,.2741969,-.2487075,.1820181,-.2499241,-.190316,.0280338,.0878913,.4369742,.0805663,-.3429083],[-.4768669,.3500507,-.0189996,.0180789,.2960085,.3453464,.2115355,.2069927,.2718536,.2521016,-.0613542,-.3695595,-.3146452,-.0063902,.2613934,-.0636465],[-.0123393,.0119696,.1825708,.1062919,-.1017598,-.3353125,.3805333,-.3437718,.333657,.2990542,-.3091048,.1363957,.0309186,.348197,.2209844,.3872392],[-.1330656,-.4022067,.0241158,.2029037,.225312,-.36505,.0425106,-.3213685,-.0229212,.1915435,-.2173873,-.2982602,-.2441512,-.1017336,.1430731,-.3111991],[.3461295,-.3850314,.1219366,-.0083334,-.1986821,.0500609,.2365486,-.2120101,.2504845,.0435104,-.0437923,-.1904307,-.2767193,.3103549,.0089747,-.2091184],[.30931,.126928,-.2004977,-.209772,-.36331,.1444749,-.2714362,.0627879,.2929805,-.1182237,.2020191,.0686045,-.4917308,.2308559,.2452405,-.0697562],[.2997395,-.1074279,.0510484,-.3801156,.3474939,-.4235259,-.3272818,-.0798214,-.0216516,.4142075,.0310418,.316762,-.12997,.4511997,-.1400975,.0391042]],"0/gate0":[[-.0523433,-.2350021,-.2064933,-.0284857,-.2428851,-.3844186,.0674227,.0027782,.2955552,.2426371,-.1165684,.1226617,-.3292609,-.146975,.3392899,.2662607],[-.3708432,.1516161,-.2894319,.4074011,.2947047,-.0817173,-.1072782,-.0589967,-.0342897,-.1300531,.2068515,.1268665,-.3742829,.2684194,-.2428982,.3913006],[-.0818774,-.3060703,.4406194,.3469791,-.0752423,.1130607,-.4283417,.2435179,-.3407792,-.1756507,.0548137,-.2722372,-.3601798,.2079021,.1551397,.0498238],[-.303594,-.3982211,-.2118455,-.1598316,-.0176879,.0665168,-.0123687,.3962429,-.2354733,-.0628074,.0045829,.1799921,-.2685437,.2445118,.2485582,.2885835],[.2597565,-.3163727,.0182881,-.0424292,-.2842421,.244847,-.0920141,-.3618947,-.2846721,.476996,-.169594,-.1052694,-.4662253,-.1027789,-.088228,-.0269163],[-.2591975,-.0584044,.1636771,-.0230117,-.3092763,.4173901,-.1937386,.0351706,.3083234,-.3221684,.3834868,.1089633,-.1900962,-.0420304,-.3498427,.3606935],[.2606812,.2777946,-.4154539,-.2866479,-.0506411,-.2343811,-.0957836,-.3073943,.0785059,.3572203,-.04886,-.0031589,.3527474,-.0743794,-.0082897,-.4213986],[-.1488902,-.4824534,.3430633,-.2966465,-.2235111,-.390939,-.0327732,.3497477,.2017563,-.2765207,.1123011,-.3746359,-.1032503,.230339,.1476049,-.2819735],[.3418659,.3344087,.2672457,-.153545,.1330062,-.2502688,-.3687302,.0683709,.2054496,.0779691,-.2090472,.3028631,.0080744,.2025286,-.1561406,-.1450207],[-.0655296,-.4470968,-.1071958,-.3412495,-.1497519,-.5341044,.2037051,.1249038,-.0605708,-.3183661,.2314729,-.3191686,-.0663815,-.1141786,-.481999,.1714818],[.4479431,.5178575,.2106008,-.3131679,.3578986,-.0190777,-.3537788,-.2901839,.4992229,-.1928277,.2660632,.4718654,-.4060114,-.3733949,.2298926,.3609046],[.3941899,-.1506202,.4180063,.0263739,.2784824,-.3023744,-.3236616,.0866147,-.4376337,-.1320113,.032265,.4074471,-.160208,-.1438804,-.0040106,.2427789],[.0737896,-.3171896,.1263274,-.1958406,-.0295011,-.4062316,.1745224,-.3621603,-.275592,-.2049677,-.5317159,.2337633,.2501153,.0899736,-.0428408,.1035246],[-.3629831,-.3336521,-.3067164,-.0792351,-.055265,-.0157848,-.1213229,.416321,.2511573,.2647093,.0725671,.2904911,.0042373,-.2853402,-.2030546,-.450233],[.1735615,-.0253299,-.2992404,-.2893038,-9879e-7,-.2021473,-.0120843,-.1237663,-.2650655,.2822094,.2875387,.168103,.1692568,-.2523335,.1516784,.1493285],[.243254,.323657,-.0755754,-.0537259,.0976245,-.3117285,-.3056439,-.0329677,.4301677,-.0461309,-.3661034,-.0295408,-.1337114,.0597863,.1430465,.1707177],[.2416983,.108949,-.1858859,-.0099849,.2831884,.2216837,.0310746,-.4546333,.111096,.1195103,-.1728497,-.4385693,-.2504332,-.0849224,-.093954,.4465747],[.1554287,-.0561384,.268633,-.2095818,.230186,.3552291,.0420026,-.2679808,.0660869,.204215,.263001,.036948,.2538574,-.3699657,-.4262455,-.2984927],[.2567335,.3729796,-.2135323,-.032394,-.3912158,-.2393615,-.2248398,.0399529,.2915051,-.3548208,-.048212,-.1654966,.2106876,.080282,-.2204942,.2095306],[-.1148907,-.3546161,.321717,-.0818895,-.1918572,-.256194,.2089483,-.1574021,.4076686,-.4137022,-.1122177,-.3504333,-.1132836,.1224712,-.0435805,.2614001],[-.0500282,-.0859848,.4323399,-.0127279,-.1236584,-.3810337,-.2319778,.387808,.2329773,-.077627,-.1591781,.0880809,.0540904,.2635775,.5779793,.188664],[-.2394854,.2127287,.09048,-.2984762,-.3783453,-.2091289,-.2506743,.3327295,.3598381,.2220968,.0322249,-.3584798,.0754907,.2831295,-.3324674,.243196],[.1737961,.1890279,.1450981,.3272375,-.1698404,-.1113182,.1892735,.4372511,.4180773,.4194673,.0810111,.0705978,.0375108,.0487708,-.2195373,.0137172],[-.3125814,-.1724015,.4027862,-.4364642,.2177693,-.3164803,-.1908061,-.2009888,-.029481,-.1559711,-.2922705,-.400234,-.3358673,.1842349,-.0864221,-.3086969],[.3529145,.1355706,.2813224,.2535682,-.3269173,-.3529399,.0537608,.3434378,.2500678,.0508227,.4543409,-.0729779,.2904792,.3787822,-.2721078,-.170164],[.224303,-.1443133,.406808,-.2758648,-.2094948,.3243801,-.0122631,.096545,.3264918,.1653011,.2175985,-.1662024,-.1854015,.1078813,.3764041,-.3338482],[.1037646,-.0909865,.0150342,.1123543,.1467904,.368846,-.3411699,.0766344,-.0594715,-.0239336,.0497429,.0827786,.2428107,-.0836149,-.1612527,.2132644],[.4061311,.2980117,.1884546,.1200728,-.2480327,.1035716,-.0415159,-.1756229,.1751905,.3186126,.4083539,-.183632,-.0216586,.3658862,.3555154,-.2003211],[-.3847486,-.4494583,.3816021,.3689579,-.2505206,-.1384148,.3987807,.4603063,.1285118,.2796715,.032724,-.1427253,.0277241,.1708716,-.2400394,-.3513158],[.1878418,.3736698,.0590392,-.2959705,.1260848,-.1019521,.0673161,-.1053288,.4034034,-.3282683,-.3942537,-.2704871,-.1380793,-.0159631,.2656284,-.3167456],[-.030045,-.0686634,-.2357017,.1296718,-.316892,.0442372,.0281014,-.0769582,.1221788,.2746296,-.1806107,.123677,-.0855973,.2774206,.2310299,-.054372],[-.364981,-.1894691,.3070463,-618e-6,.3940486,-.2449076,.1693939,-.2569748,-.1451952,.1829119,.1067443,-.3205869,-.1843501,-.0734091,.3640059,-.4941657]],"0/up0":[[.1479152,.0706501,.314574,.180437,.0016262,.431059,.1229602,-.3649017,-.2366672,-.1594027,-.2621334,-.0846811,-.209628,-.1744965,-.1591472,-.4044942],[.0453183,-.0272922,.2405036,.3162063,-.2321067,-.0837254,.1860326,-.1232847,.3070423,-.0185358,-.1177712,-.3666503,-.1496496,.3204582,-.1002291,-.4724751],[.0511999,.0168062,.438993,.1766916,-.263766,.0424401,-.0553475,.1666651,-.3411681,.2113641,.1667261,.3022228,.0970263,-.4073806,.2620802,-.3555847],[-.0714845,.2999258,-.0481124,.2790105,.0234077,-.0979689,.00916,-.282402,-.0492864,.2961972,.2071678,-.4259503,.3833076,.2136919,.0608857,-.211999],[.3783745,-.2253814,-.2786296,.327234,-.1485369,-.2039107,-.0501123,-.3875007,.31544,-.3990196,-.0334157,-.0707085,.265803,.4181063,.1471501,.3563225],[-.1566338,.4600044,-.2462885,.2213797,.334111,-.311884,.1465338,.2591369,-.0615907,-.3733358,.1565827,.2610659,-.0439877,.1094569,-.3444707,.4386658],[-.0123758,-.3382703,.05972,-.2334557,-.2751918,-.083811,-.4376329,-.0504427,.449024,-.3010789,-.1266056,.0127317,-.2166771,.0952532,-.0919924,.0318571],[.3232393,.3587127,.1991483,.1365788,-.2203925,.3128254,.0303988,.0316679,-.1338505,-.2619644,-.2513374,.3751376,-.3074089,.2072539,.5406294,.3003373],[-.0365269,.2129645,-.2593967,.1520909,.5390895,.4743557,.0812822,.166777,.1383258,.2116726,.1470504,-.317081,-.3819458,.115722,-.3563823,.3672258],[.4452989,.1995488,-.1288805,.3580368,.116071,.4142692,.1372385,.0918441,.3311575,.1938926,-.2625622,-.0095304,.1063811,.1774881,.1297787,-.4569911],[-.0522368,.0340415,.1171138,-.1673721,-.2358005,.1967671,-.3417004,-.4300862,-.0822444,.2009706,-.3799735,.0406409,-.1937028,-.3132949,.0987056,.0274273],[.1940671,-.4120804,-.3945579,-.1926499,.242326,-.088195,.0856485,.1412248,.3074114,-.1356556,.2484732,-.1758363,-.1433826,.0897813,-.2713993,.2216881],[.3803239,.4074095,.0154891,-.1347327,.0950006,-.3698811,-.1949059,-.4327654,-.228533,-.4601851,.4093742,-.1120827,.066817,.2172436,-.1596034,-.1611067],[.3009931,.2666723,.3005355,.0321144,.1378116,-.3044949,-.357097,.1541325,-.3291853,-.335693,-.1395415,-.5684416,-.1377901,-.2541557,.0039723,-.017978],[-.2742011,.1845387,.2376418,-.0475918,-.2287086,.1755015,-.2626616,-.0279239,-.2549822,-.2010249,.0889084,.1848735,.3048685,.0795347,-.0411627,-.2045967],[.1493811,.1081482,.2150772,.23994,.5296744,.2656989,-.1129499,-.4314711,.323974,.1725984,.2894421,-.0235047,.5057668,-.3852617,-.2585203,.1822045],[-.1665139,-.0408662,-.2195863,.3316373,.3015229,.2910719,.2515174,-.3569942,.0829136,-.0059788,-.2031627,.5229901,-.0481398,-.4826201,-.0530315,-.207791],[-.050016,.4708833,.0587255,-.3513863,.2595862,.3207164,.2531612,.2417004,.3645086,-.2904846,.2721233,.3872361,-.0429467,.2042427,.3053978,-.1352696],[.3011462,.2445567,.0575067,-.2390858,-.2461607,.240961,-.2613808,.0145047,-.2063883,-.2254026,-.2821058,-.036595,.1046646,-.1269647,.3765799,-.0300128],[-.197597,-.4558145,.2459701,.4291114,.1384354,.2242163,.0975623,.3264458,.2824967,-.2071351,.4312464,-.0239556,.4003879,-.2966589,.2422144,.4053257],[.2131355,.1216561,.1190898,-.1797216,.1284216,-.4833042,.0268078,-.0775503,-.1915369,.3898106,.0198437,.3816562,-.2181694,-.4196997,-.3225745,-.2752537],[-.1660252,-.0028379,.0571206,.1916722,.4015485,-.1641114,-.0136853,-.2382672,-.2138547,-.1705707,-.431644,.1553366,.2648893,.142705,-.0501052,-.1241974],[-.0671722,.0457062,.5194566,.1355009,.0258754,-.0915293,-.3775746,-.2192438,.2779336,.2101633,-.0982676,-.2090207,.219986,.4188558,.0260396,-.0734661],[-.4725496,-.3322529,.0677018,.1065549,-.1337258,.3201381,.3307169,.1668687,-.4213204,.4631973,-.3582006,-.3927426,-.0456948,.2710115,-.1492924,-.1434935],[.1568814,.0042075,-.0649425,-.0728652,-.1327816,.0700185,-.1147559,.1447774,-.0647465,-.1109004,.189812,-.3736163,.3144928,-.0132998,.2184446,.5323106],[-.0663945,-.0159453,-.0024279,-.0421486,-.2777606,.2973321,-.041088,.0921332,-.0743299,.4040547,.029109,.2938996,.0939288,.2856125,-.4424568,-.3971282],[.3240102,.1055046,-.2195131,.4221815,-.3825191,.0985866,.028374,-.008068,-.0526693,-.3230818,.2146096,.1309311,-.0625961,.3029071,-.0121536,-.0987093],[-.1564032,-.334286,.1687805,.0589546,-.375986,.025594,.3697309,.4378989,.3247118,-.277742,-.0380372,.3572971,.3622919,-.4215004,-.1606907,-.3214808],[.2729919,.405071,-.0359444,-.294916,.5447737,-.0398086,.0243765,.2113738,-.3216585,.1102572,-.0657394,.3025143,.3276794,-.3009361,-.6334779,.0568101],[-.1342547,-.3784678,-.268737,-.0058911,.0337632,.3787968,.2716245,.4147537,-.1384606,.1414719,-.5341732,-.3685335,-.1308686,-.2692252,-.0031426,-.319194],[.2127149,-.3356674,.3318387,-.1727013,.0139183,.0206767,.309627,-.0740003,.0828028,.3338132,-.1524595,.3771494,-.4329162,.1475405,-.2264637,-.4877347],[-.3584111,.2944488,.1009955,-.4275393,.2655542,.2490038,-.281847,-.352392,.0267426,-.1295266,.3383555,-.1256984,.1606715,.3380038,.020628,.3228739]],"0/down0":[[.4005736,.1793748,.1196753,-.0728555,-.0440365,.1498712,-.2948261,-.117099,-.0343604,.3162589,.1327971,.1925897,-.2986838,-.2627028,.1811593,-.0970003,-.1011277,-.1341665,-.203946,.1259384,.1028397,-.1470377,.1291152,.1492919,.166547,.0285739,-.0448445,.1415294,.1279646,-.0285225,.0741241,.1776166],[.2746465,-.0991689,-.1648081,.0971844,-.2485239,-.2642868,-.0316456,.3089702,-.2758318,.1124538,.1476816,.226843,.1527162,-.1129281,-.0050061,-.2577878,-.0762879,.0323787,-.0345041,-.2011071,.0818029,-.0788268,-.2556643,.2597742,.2631639,-.131978,-.0771009,.2832122,.2836851,-.0269357,-.1096033,.2966247],[-.3354016,.2149432,.001121,.1405146,.2947116,.0878677,-.1655355,.0974059,.1496508,.2738316,.1093105,-.0345259,-.0234095,-.2865977,-.1360844,-.1997297,-.2441396,.0513595,-.1036546,.0543605,-.2177082,-.1279729,-.1044956,-.1438191,.1520068,-.098526,-.1210449,-.1613937,.21401,-.0217487,-.0192211,.3066266],[.0535048,-.175036,.365224,.1875885,-.1991476,.2131426,-.044326,.1516944,-.1114612,-.3032439,.3250116,-.0594443,-.2361831,.1922374,-.0979091,.2399729,.208577,-.1474973,.1624703,-.2752082,-.2708072,-.2099065,-.0949089,-.0756702,.0299836,-.0681525,-.0903822,.1843416,-.0119259,-.2759594,.1064438,-.0233354],[-.0153267,-.0287584,-.4073409,-.1450605,.2631878,.1983354,.1234133,-.2323771,-.0966929,-.0571078,-.1683181,.1012793,-.2291831,.034823,.1511904,-.2719414,-.0861963,-.4277639,-.1132576,.2278681,.0983816,-.2140449,.1716596,.317423,-.0178708,-.0773979,.0535492,-.0373191,.0182756,-.2932702,.2749002,.0047335],[-.0988866,.1899571,.2109446,-.1445885,.087096,.1320339,-.0551456,-.1101986,.018218,.1281076,.2711452,-.2056214,.1701423,-.1160317,-.0740098,-.2947106,-.1216187,-.0165103,.3437493,-.2846672,-.0224392,-.3611716,.1076628,.385826,.1979827,.0678859,-.1901297,.1960646,-.0333053,.1129482,.2468368,-.1319939],[.0075584,.3021467,-.0329466,.2633864,-.2239983,-.0883416,.2568866,.1147361,-.1446853,.283233,.153578,.2483153,.2845587,.0153536,.0165844,.133762,.3322127,-.1649865,-.3481379,-.0379156,.2580238,-.1173193,-.0052734,.1622238,.0707182,.1408958,-.0727709,.1989128,.1995548,.0825931,-.1042068,-.0452591],[-.3834176,.0340516,.1175397,.1270363,.1736074,-.2051732,.1626554,-.0109711,-.2315126,.0980188,.2180709,-.0298902,-.1064593,.2456924,-.2394414,-.214677,.0493146,-.1922207,-.1754653,.3156525,.2034459,.1226526,-.1137678,-.3114017,-.0544406,.1622462,.2261758,-.3833468,.184618,-.1962515,.1299068,-.025186],[-.0659577,.0423287,.282109,-.1752855,-.3348852,-.2450369,.0201827,.068632,.0573233,-.1144082,-.057797,-.072933,-.1252426,.1094287,-.2215373,.3278907,.1117435,.0617459,-.2034123,.1902675,.2450202,.042509,-.2570956,.3185871,.1547274,.3334165,.0881513,-.0802667,-.099206,.073556,.0999473,.2782162],[.2069881,.2562329,-.0085062,-.2710663,.1203472,.126183,-.0456056,-.063117,-.1431788,-.3478233,-.2018617,.3459705,.2885404,.3046505,-.0919521,.0353514,-.2080131,-.1035397,.1115034,-.0515561,-.2566252,.1317147,.3055352,.2723402,-.1196959,-.1686271,.0831063,-.2924416,.0161535,.0859519,.2970346,.0299783],[.1272677,.3109942,.2018161,-.0172402,.2004252,-.1115957,.1067335,-.113331,.0598588,.0248195,.3461955,-.1811274,-.2555083,.0048837,-.0403013,-.2285876,-.0272173,.2403077,.0152174,-.2427588,-.1835202,-.0681572,.0672256,-.248524,.2897702,-.1364629,-.1453428,-.0210125,-.2595287,-.0479727,.0245347,-.0625827],[-.0221084,-.133018,-.029287,.0555045,-.1077679,.1239221,.0358918,-.2502932,.1435408,.0747278,.4342918,.02384,-.1713909,.2615253,.0959084,-.2173379,-.0560857,-.2298468,-.1295715,-.1819046,-.1654217,.2289827,-.2051887,.3745837,.1590119,.1807832,.0191435,-.1600519,.1735867,.262601,-.2287956,-.1490067],[.1530989,.1032943,-.2006667,.2125092,.1697516,.1141541,.1398064,-.0972557,.0667393,.0159524,.0315232,-.2090902,-.2520537,.136972,-.0170067,-.0177667,.0258581,-.123965,-.010129,.0055358,.4250723,-.0281667,-.0139283,.0361929,.1022223,-.1543721,.2734799,-.013061,-.0580915,.1985959,.1026933,.1016146],[-.0632126,-.0539735,.0916539,.2436961,.1665521,-.1284119,.2574491,.1922624,-.2811297,.1341391,-.0904152,-.1661751,.1619925,.2720617,.2659344,-.2854586,.36153,-.1614264,-.01213,-.2809645,.0968923,.0289067,.1337298,.0642551,-.3480679,.0521463,-.1405635,.147929,.3198388,.0612055,-.374602,.2117836],[-.174584,.0442711,-.1845874,-.1586573,-.423702,.2748835,.268481,-.0390529,-.2332698,.0941677,-.0327922,.2640809,-.2635703,.1104829,-.0814546,-.2633482,.0419181,-.3100879,.0162223,.1775913,-.0882643,-.1331143,.0998831,-.0053225,.2323547,.1031847,.1428122,-.1733964,.1147743,.2820208,-.1347295,.0024041],[.0707046,-.18952,-.0059615,-.1363797,-.1718903,-.1590804,-.1795933,.2706189,-.3729258,-.2980977,.211481,-.0438714,.1738778,-.1776464,-.0877705,-.148803,-.0864326,.0423877,.1441145,-.0405702,.0050921,.1984322,-.0384032,-.1364248,-.1677762,-.2441096,-.1240996,.1315208,-.0440954,.0696815,-.1674213,.1098364]],"1/Q":[[.2385868,-.346027,-.3155711,-.1419386,.3084947,.1373444,.3898615,-.4228196,.2309028,.2722726,.0071777,.1228823,.1584801,-.2779331,.2233752,.0118696],[.2783968,-.2042167,-.0333741,.0334201,.1320465,-.1937511,.4659956,-.0246255,-.108376,.0496639,-.2668577,-.4003896,.0850664,-.0554828,-.0199941,.1209365],[.3405921,.538503,-.3107788,.2983756,-.0222698,.2814712,.0804983,-.6218222,.246139,.2478667,.3120214,.3876522,.0179435,-.2401243,-.2297723,-.0185861],[.0946913,.2344026,.1505595,.1783788,.3022728,-.0019023,-.0330049,.3084993,-.1102694,.5138183,.117497,-.152859,-.117162,.4085312,.1175092,.0968508],[.2390557,-.2094823,.150278,-.2043535,.475289,.194241,-.1221623,.0545854,-.4694746,-.3398517,.2045097,-.1325342,-.0077518,-.0388839,-.0336349,-.2631013],[.3153351,-.3009371,-.2683076,.4784868,-.1672839,-.4725212,.3393494,-.2572271,-.1534196,.3420284,-.3269182,-.3791116,-.0889639,.0899417,-.175581,.0944265],[.1860545,-.1690027,.1547919,.0242474,.0049553,-.1621927,.1533241,-.2959632,-.387604,.362273,.5502044,.2502253,-.0737957,.4374852,-.4702321,.0866925],[-.1411189,.3339084,-.2550243,-.2702316,-.0024399,-.372108,-.5194219,-.2299213,-.4554735,.021318,.1072191,-.1068037,-.2941312,-.1887751,.1182501,.1422196],[-.3178734,.3475908,-.4380968,.0642345,.419338,-.232299,.0943718,-.5119658,.1120785,.2695865,.2345695,-.0808687,-.1260476,.3649834,.1863993,.0247568],[.1389346,-.2809523,.1875946,-.2542255,.3300332,.2886006,.1193316,.3682311,-.4125422,-.204344,-.1818498,.0671502,.571866,.1430495,.0031153,.4574732],[.2881388,-.4775903,-.0369376,-.1855748,-.171122,.3911513,.0168578,.2610875,-.2947665,-.2319752,.3956702,.2140726,-.1882062,-.0207445,.4965121,.2989745],[.0787857,-.3021044,-.1578901,.1405276,.4168131,.3396811,.0296186,.4073382,.0896259,-.2686975,.4335242,-.3035662,-.0246988,-.3505945,.4238438,.0358468],[-.1961135,.2176742,.1060696,-.0023464,-.5779913,.0173219,.2554764,.0179066,.191902,-.1473182,.4932628,-.0444667,-.4099557,.0469883,.2900171,.0255907],[.5185376,-.2858451,-.6149405,.1649132,.1097826,.0090333,.2355033,.0831744,.0980334,.1604327,-.1968524,-.0753174,.1250884,.4359699,-.1935161,.2291959],[-.2529849,-.1936522,.4003236,-.2371889,.3112031,-.1485816,.0377802,.4562774,-.3879243,-.0524834,.5199011,-.0434106,-.0917892,-.3489396,.2311608,.2269588],[.2126539,.2485825,.4318119,-.4120549,-.0642001,.2041285,-.0708609,.0511025,-.4071263,.0496039,-.1529407,.2905793,-.0067961,.1153422,-.2621391,-.0628921]],"1/K":[[-.2157288,-.0752878,.0675184,-.1852664,-.1526985,.0715873,-.1285953,-.1164851,.1467443,.0660295,-.2646794,.1865703,-.3096171,.3470769,.4206377,-.2353763],[.2450572,-.0211544,.5458275,-.4067762,.4403357,.2323688,.1360764,.4598265,-.304639,-.2252818,.147712,-.3245548,-.2621487,-.1296848,.4476102,-.3710144],[-.2119828,.1208444,-.2220945,.1532993,-.4760034,-.446266,-.2390335,.1068963,-.2677424,-.0163676,-.2955885,-.0148961,-.2531911,.1445949,-.1382156,-.3783393],[-.318526,-.3846327,.2718145,.3570397,.5453339,.1067863,.2446236,.3554679,.200284,.0521364,.014139,-.0314416,.0356218,.1995938,-.4025185,-.4754204],[.0439946,-.1449828,-.2218735,-.2352474,.1612068,.3758209,.2469123,.1520873,-.5194222,-.2749292,-.1965274,.2734914,-.1292851,-.2837929,.0928444,.3797569],[.0552154,.0132078,-.0886978,-.0968809,-.0294169,-.2794679,.1160747,.1364992,-.2024693,.0425756,.5132239,.050606,.3721318,-.1557738,.33038,-.1736568],[.2712139,-.0500928,.4019194,-.1011854,-.0727993,-.0480187,.1063941,.5132564,-.1395711,.4863685,-.212385,.1044256,-.2576066,-.377049,-.1629342,-.1892003],[.0217015,-.183947,-.2381636,-.1729202,-.0036558,-.0664186,.0869548,.1511909,-.3233255,.2999491,.4061667,-.449397,.0238339,.2036558,-.1529329,.1616299],[.3153297,-.3474086,.1019496,.0915131,.3233979,-.4030734,.3496536,-.1130713,-.0499005,.2608569,-.2412303,.25697,-.3004263,.106529,.4174956,-.0285284],[.3194505,.0532173,.5203177,.3163536,-.1030026,-.3603778,.338979,-.283318,-.0863235,.5262723,.2740874,-.1102968,.1154392,.0448726,.1313732,-.4119606],[.1230291,.3167183,.2487552,-.0596342,-.0190182,-.5288133,.183979,-.0461568,-.0412164,-.6245296,-.4173149,.0650441,-.1082396,.1241764,-.3555922,-.3055412],[-.1727506,.095668,-.0999001,.2283558,-.3616107,-.49249,-.2286638,-.3392598,.1760371,-.0266005,-.3045788,-.283108,.1077026,-.2909018,.0015106,.2611543],[-.5114906,.433225,-.2611305,.2027779,.5935734,-.0995071,-.5210562,.3778152,.2865043,.0407839,-.20668,.2869828,-.4804335,.4087038,.4402521,.371792],[-.4091323,.120421,-.1488644,-.0849162,.5160291,.3971537,.2389017,-.4356688,-.0426564,-.1846085,.2911135,.1383746,-.0672679,.0217194,-.0331386,-.2408453],[-.3043444,.3148164,-.1008428,-.4992158,-.0564361,.0921152,.0048614,.2298286,-.0264502,-.2613608,-.1011342,-.1750428,-.482355,-.2201924,.3094486,.1226454],[-.0763381,.4608591,.2541735,-.2513752,.0798021,.2525668,.0332201,.4060016,-.0495048,-.347269,-.2011731,.5647607,.154415,.1572546,.2297186,.1982066]],"1/V":[[-.0705694,.155216,.0699487,-.2141501,.3317525,.4383196,.2972557,.1989157,-.1733176,-.423743,.2704657,.2723354,-.2064363,.2407153,.4478974,.1204038],[.0263453,.0681913,-.3003223,.2097606,-.0495729,-.4146485,-.1191027,-.0993956,.1929785,.3696815,.5275641,-.0607802,-.248162,-.3282723,.2570475,-.4039875],[.1671399,.1568146,-.0282728,.1922205,.2698624,.0487934,-.2026981,.109906,.0321341,.24561,-.2463491,.4611316,-.0212752,-.0874299,-.3133959,-.1879578],[-.0762327,.0231398,-.0591111,.2887867,-.4177309,-.0213274,-.0806927,.2795594,-.319159,.3194224,-.2615213,-.0952132,-.3532142,.3435236,.2557851,-.2514816],[.1287361,.0258401,-.1285909,-.0557975,-.2787309,-.2268303,-.1853672,-.2480919,.0872911,.1216851,-.2952539,.3968391,-.1458917,-.3372282,.3523669,-.2069662],[.0480127,.1310097,.1558798,-.3554969,-.1177828,.4047871,-.1625029,-.4234555,.0271828,-.1626389,-.3452399,.077534,.4946763,-.1779989,.1074924,-.2986299],[.0228127,.0413363,-.2457827,.1196421,.1621496,-.4271316,-.1933972,.4257352,.2427098,.4157455,-.0977765,.2291024,-.3499347,-.2257399,.5230011,.0440966],[.084243,.2281439,.1921469,-.2855327,.2238002,-.2484013,.4141387,-.0615924,.2465058,.0957234,.1687573,-.1660325,-.2308938,.0651611,-.4079908,-.3537755],[-.2569625,-.0807345,.2535792,-.131303,-.3117538,.0637958,.0544414,.2859347,.2488027,-.1035086,-.2814051,.3125878,-.2744378,-.0866951,.4318096,.217145],[.2885911,-.1119417,-.209351,.0957248,.3641231,.1724617,-.179964,.2507673,.1390568,-.0463648,-.380046,.0825426,.1430079,-.0023438,.1138954,-.4054671],[-.3027382,.1527314,.1179356,.0518279,.4271199,-.0889074,-.4310007,-.2514148,.3415609,-.369406,-.1666823,.1913552,-.2155851,.1157657,-.0387324,.0055715],[.1191847,-.2795922,-.328016,.0175572,-.1484783,.4123397,-.0923565,-.2985694,-.1838175,.4693401,.3781067,-.3476857,-.1840075,-.1340545,-.21698,.4650321],[-.089929,-.4170108,-.1108742,.0792172,-.2904042,.3949296,.2670652,-.1899659,-.104082,.2107967,-.3114201,.3171052,.3454565,-.421436,.4502707,-.172052],[.3047263,.0245911,.1277301,.3811151,.0926922,.040179,-.3534026,.1660767,.3766168,.3358234,-.4184401,.0352816,-.1411821,-.043613,-.0758908,-.329152],[-.4348572,.222615,-.1567679,-.1360578,-.3558507,-.3579307,.4769438,.1365763,.3549842,-.159915,-.2598213,-.1480678,-.4048876,-.2650065,.1370888,.1865169],[.2736016,-.0956102,-.1547091,-.2021434,.346883,.2141533,-.2323475,.2376931,.2736492,-.0147811,-.294232,.3696355,-.0376246,.2752786,-.1423707,.1798079]],"1/O":[[.1303873,.2348656,.2999706,-.465547,-.0186864,-.2100973,.2421375,.4018502,.1317787,-.1478935,-.1469662,.1096066,-.2284938,-.1933283,.4340843,.0547729],[-.2842051,.2268376,.3219163,.2381489,.0547848,-.0163179,.3533299,.1468246,-.1445195,-.1990105,-.0110507,-.0133605,.3096395,-.2797406,.4828257,-.2628851],[-.0227138,-.3126575,-.1636573,.0227796,-.2867106,.209386,-.2168906,-.403329,-.1449502,-.2536896,.1164806,.2843336,-.0366309,-.1840225,.373366,.1232131],[-.3101635,.3398537,-.0665922,.5013005,-.3330398,.2115612,.2151998,.0095155,-.1810709,.0910255,-.4172491,.4448507,-.0439752,-.2054643,.4291522,-.3884713],[.3912167,.4174414,-.1127616,-.1963486,-.1314811,-.2787638,-.0828271,-.342332,.4562185,.1429129,-.4107401,-.0795846,.2987933,.434874,-.1795821,-.1031729],[.2380124,.1366169,.2951297,.178589,-.2298003,-.1396873,-.083699,-.330243,.0103184,-.2034686,.0367852,.1526024,.2482918,-.0513539,-.2338109,-.1124365],[.189331,.1025767,-.140493,-.057164,.1076977,.0630727,-.3086492,.114885,-.3908233,-.1173917,.2810219,.1446415,-.432065,.2436968,-.2991567,.0904406],[-.1806984,.4119636,-.2984964,.1043523,.1956828,-.0326748,.2809196,-.3283496,-.0308298,.2316193,-.1860988,-.0620984,.2904125,-.2481723,-.277811,.0769699],[.2282914,-.4858419,.2913252,-.0784651,.0056089,.3336779,-.3492702,.0055901,-.0763492,.5737562,-.0361279,.2471737,.2336802,.0747079,-.2638805,-.1096288],[.2081847,.348841,.3341834,-.1600467,.1426171,-.1907936,.4716021,.2517693,.2188181,.3453664,.1492364,-.2697715,.2413703,-.2943655,-.3859996,-.1207334],[.0182663,-.4445718,.4171815,.4520505,-.1149984,.2427606,-.465582,-.2774858,.1090553,-.3144871,.0349049,-.3019296,.3488821,.6639775,.4100649,.130046],[.1630708,-.1900454,-.3253102,-.1249414,-.0868348,-.4364988,.1636929,.0096702,.0347282,.12533,.2207596,-.3407535,.1375554,.3084524,.3904136,-.3372513],[.1916037,.1917683,.1562833,-.0768426,.3721718,.0064919,.4613014,-.2486467,-.1535198,-.1819732,.2403494,-.2399181,-.0874005,.2379231,-.0965521,-.2811494],[-.3440432,.069984,-.2988715,.2608844,-.2187353,-.0239564,.2389348,.0136089,-.2323958,.0838662,-.3011039,.2063619,.3929688,-.0495302,.0359347,-.1724764],[-.2750672,-.2536877,.2100324,-.2775425,.2655436,.0400457,-.0138165,.2919807,.3549657,-.4761758,.0216876,.40757,.1015794,.3422577,-.0523843,.2208483],[.4807116,-.2240014,.3764912,-.0633973,.187958,.2635151,-.3044264,.3265619,.1570351,-.0349584,-.3173056,-.1471434,.1057688,-.1245319,-.2064785,-.115626]],"1/gate0":[[.0168555,.3050334,-.2632429,-.0612299,-.3292961,-.1052823,-.4558333,.028768,-.4800869,.3759698,.3888068,.4424762,-.1804159,.2152483,.0301912,-.1136924],[.0974197,.093582,-.1812608,.2982922,.0219281,-.2942992,-.3307257,.2877479,-.34441,-.3984425,-.2334317,.3640443,.0872113,.0420428,.3677219,.2725757],[.3561667,-.2452374,-.088044,.479835,-.1825054,.350547,.2900591,-.1479278,-.0176173,-.097935,-.1075439,-.0523637,.1238176,-.4409315,.5820584,.0275689],[.0912057,-.3469402,.1986641,-.4843366,-.1040249,.0132852,.2734606,.4487029,.0600699,-.0426908,-.1864243,.4507963,.07993,-.1972223,-.2059749,-.2996609],[-.0652237,.502009,-.1721666,-.4705832,.3852712,-.1059636,.2437003,.1855327,-.0370356,.6171618,-.0261145,.131749,-.3107983,.1489418,-.1365916,-.2929638],[-.3546884,.0351353,-.0697691,-.110258,.2309804,.204934,-.3759064,-.1549617,.1711577,.5194228,.0983221,.2610682,-.1840312,-.4306513,-.107828,.0815264],[-.4120641,.1336897,.1762063,.0946739,.2913143,.5356245,-.104697,-.0704825,.1370541,.1778757,.3293568,.0960843,-.4619855,-.3366493,.1030134,-.0982824],[-.0468971,-.1218063,-.0337396,.2752228,.4597655,.1823117,.481777,.3599982,-.0982938,.2762979,-.2738665,.3477586,-.0524078,.4416105,.0501549,-.1767869],[-.3389159,.267409,-.0471422,.4301219,.1149258,-.1894583,.2091394,.2299939,-.2705267,-.5088654,.0401495,-.0464142,-.4724037,-.266336,.0234639,-.0516201],[-.0082104,.1580788,.4318464,.0346208,.0591438,.1214491,-.3866955,.3895109,-.2366676,.233055,-.1141741,-.1645109,-.2603877,-.1527153,-.4586472,.3568167],[-.0222914,-.0812445,.0489585,.3634019,-.52638,-.1560516,-.018975,.2770679,.0269979,.351519,.0327412,-.2242421,.3560608,-.2181214,.0929822,.3126016],[-.4823694,-.2540474,.3734089,.2625093,-.0369183,-.1949173,.1596187,.2700536,.483974,.0788592,.1835461,-.2837372,.0782304,-.218458,.2429143,-.4340078],[.1577134,.1059172,.3808267,-.3267971,.551369,-.2227301,-.5393379,.3930474,-.2173961,.0885469,-.1677513,.373268,-.4839088,.2840901,.312542,.3325231],[-.3656206,-.0281851,.0897661,-.3190687,.2958499,.0812205,.3593476,.2440075,-.0147121,.3682087,-.2913754,.3255581,-.0983836,.1667506,-.1694879,.2693845],[.3759939,-.2135157,.2014256,-5371e-7,.1344575,.2258235,.2647511,.3687448,-.1462808,.4321944,-.2580543,.4572139,.0532636,.0538375,.3828446,-.0737462],[-.3303899,.1877307,.0591396,-.2956065,-.2435861,.1957563,.4630015,-.250955,-.2328099,.3318043,-.468758,-.2124574,.3517845,.1412909,.3966206,-.1280249],[-.0245909,-.1816238,.3004414,.2007349,.531588,-.0561004,.3957476,-.0163996,.1890161,.4285606,-.0929624,.0108829,.5390369,-.3051948,-.059787,.2588129],[.1194801,.0740282,.22132,-.287715,-.0598496,.2894751,-.1544796,-.0061801,.1142233,.2321596,.2944586,.0446588,-.0516748,-.4770441,-.4194348,-.2649351],[-.0523372,-.0939074,.0904548,-.4561109,.0130426,.3989707,-.2586348,.2964817,.3993028,-.022751,-.2923166,.30441,-.4906653,.050675,-.0696826,.6522119],[-.4743634,.4308461,.4738362,.1198524,-.3829772,.0579078,.1177953,.3065889,-.4456997,.3563443,.0511259,-.2795901,-.1256787,-.037402,.2949748,.2708429],[.1284011,-.4973199,.4359347,-.0630201,-.3657955,-.0477545,.3672679,-.2520629,.4583227,.3003985,.1376225,-.4024775,-.3619484,-.270558,.3390323,-.3371404],[.4965491,-.322391,-.0638847,.0844801,-.2517458,.2509422,.4551134,-.3172072,-.4483486,.4689863,.0423706,.3724901,-.1242627,.218805,.431982,-.0337234],[-.0081196,.1202085,143e-7,-.1963269,-.2853505,-.3315008,.3097833,-.1647492,.2010554,.1215508,.185177,-.0328957,-.2224083,.5642051,-.3109616,-.2224893],[-.2598936,-.1013419,.2793734,-.1363483,-.1202386,-.04585,.2599307,.1233657,.0937191,-.1070709,.2206757,.4139816,-.0461958,.0910931,-.0302759,.5594646],[.1400174,.4215124,.3059837,-.44517,.2206967,-.070152,-.0363871,-.0842869,.147785,.009085,.0904093,.1416203,.1265312,.1962698,-.0843325,.2275343],[-.028917,-.0962975,.2840394,.4978713,-.3024097,-.3355392,.2066198,.3579769,-.3256048,.3247922,-.3760143,-.0673243,-.0404793,.0867189,-.0194987,-.1897014],[.3828856,-.1543233,-.1303651,.2707495,-.1949798,.0350543,.4220715,.2449137,-.2501179,.2302533,-.0019302,.2768446,-.4918633,.1647823,-.0073897,.5269399],[.4599223,-.0686709,.0963168,-.0159962,-.1455115,-.3975735,-.2492801,-.1267698,-.003935,-.0758087,-.1692104,.2608223,.3159892,-.3409322,-.1678993,-.2418408],[.1187319,.0857076,.1746237,.2872315,.1624123,-.0241188,-.083587,.4740589,.325997,-.1222619,-.0356212,.258848,.4965369,.2766149,-.2352266,.2605109],[-.0921687,-.0502924,.1750803,.4194969,.3171578,-.2635011,.2917921,-.1297511,-.2615289,.1876004,-.1577644,.4532157,.0868743,.2250617,-.22926,-.0513037],[.2663204,.2796575,.1473044,-.3715773,.2227648,.1317534,.1046044,-.2786291,-.0534387,-.0117365,.2117429,.5023324,-.3243163,.1382748,-.1403017,.2864543],[.2839889,.1566755,.4736958,.2417658,-.1685343,-.0074772,.0021009,-.1552128,.1372384,-.354599,-.0698822,.2242632,.2914406,.2508955,-.0315242,.3928899]],"1/up0":[[.1485511,.1006389,-.0940865,.3138517,.3770858,-.4915451,.1832383,-.0923082,.3667203,.2800635,.0704368,-.3366262,.0483121,.3378294,-.0551067,-.1906541],[.0769022,-.4217281,.2952793,.0475153,-.1627701,-.1905055,.4328506,-.536675,-.2404492,.1282973,-.1260682,.1300855,-.0044427,-.2425897,-.3313411,.5153735],[.3440501,-.1214189,.3720972,-.0928995,-.2231413,-.3241325,.1023701,.1699186,-.067959,-.1052866,-.3353177,-.2559243,.4022947,.0818247,-.2779901,-.2913067],[.2755746,-.1213132,-.0830428,.309271,.2730967,.2045106,-.3142488,-.2811155,-.3092811,-.2677648,-.1873413,.0746627,-.415796,-.1915701,.0407349,.4672693],[.275111,.3355917,.1106972,.493896,-.2081181,.0593466,-.4912473,.1294124,-.4507537,-.2408593,.3514151,.1915446,-.2150639,-.04266,-.1122594,-.4709701],[-.4805058,-.4244932,-.1943827,-.1403587,-.1222852,-.3584974,-.0476355,.1939408,-.1114826,.2765367,-.0251606,.287892,.0214084,.0998073,.0213959,.3236608],[-.0494287,.1529508,-.360639,.1114193,-.2726747,-.3818101,.4780012,.3971631,-.3630582,.3588676,-.0188319,-.168212,.2880463,.2420639,-.31707,.3749187],[-.1844019,.173692,.1731094,.1565304,-.1578967,-.128069,-.0580472,.3125774,-.3472032,.2035978,-.3315197,.4638465,.1919009,.1955565,-.3398534,.2760163],[-.2293428,-.0819191,.2065206,.2083683,-.2401359,-.1633203,-.275402,-.4708777,-.2286108,-.0319084,.1553957,-.0775922,-.1172501,-.4132759,.0101382,.4943293],[.1837463,.003725,.1074665,.0040354,.1587669,.2241664,.1874319,.3101053,-.3162317,.2779737,-.2100972,.0997422,-.0512728,-.087263,-.4300083,-.0139295],[-.3119474,.1705252,.2346111,-.2853756,.1558663,.3223425,.0728515,-.3784414,-.1969644,.3549215,-.2539709,-.2021182,.4129127,-.1600098,-.2367657,.2548429],[.1712686,-.3326605,-.0114079,.2369794,.2881885,.1913593,-.0595617,-.0062486,-.1426769,.3260264,-.3033443,.0993367,-.1638927,-.2664516,-.4065633,-.3948942],[.3594393,.0937509,.2019674,-.3473186,.0713683,-.2125208,.0237646,.2160072,.2188717,-.1474612,.0226393,-.33623,.5734778,.0284568,-.2658509,-.4117042],[-.1204988,-.2020187,-.0845902,-.4455232,.3210994,.1947357,.2363045,.0101239,.3027602,-.2732322,-.3437473,.3450619,.2256015,.4176978,.5148498,-.1697197],[.4835625,.4336112,-.3607076,-.257417,-.4183111,-.2058648,-.1424994,.1028379,-.1399602,.1127535,.2898764,.226624,-.224236,.0558458,-.2681993,-.0773953],[-.382695,.0016072,.0272525,-.002775,.1388277,-.00134,.0094588,.4032465,-.2288591,-.2052092,.1351179,-.0390262,-.4285849,-.3876042,-.3563834,-.3508948],[.3554748,.267311,.0609574,-.3084756,-.5024297,-.2275495,-.3045706,.1329319,.020476,.1615757,.1108559,.2637445,.027705,-.0634101,.0102076,-.1371097],[-5933e-7,.2021293,.4010491,.0699251,.1398473,-.1523221,.032603,.3830916,-.0043155,-.1751252,-.0117358,-.1549055,.2986757,.1559364,.0789205,-.3139812],[-.4165448,-.3161077,.2924591,-.3476895,.353565,.0933581,-.2024724,.134888,-.4067047,-.0545922,.3077161,-.1895671,.3895245,-.4220733,-.1069186,-.0697052],[.2681545,.1367937,-.2196006,-.4144461,-.2872162,.3613294,-.3901352,-.1192097,-.0601826,.3357658,.2337474,-.33531,-.1707542,.1968499,-.3579354,.636921],[-.4067129,.2497148,.1594783,.039805,-.1221052,.5171262,.2391324,.4131144,.2413378,-.3284079,-.0529216,-.1528708,.0844145,.3768033,.4856787,-.3516389],[-.0068813,-.0537623,-.4521577,-.2036407,-.3500785,-.3309319,-.0142553,.0567743,-.4111433,.2615376,.3852665,-.1043503,.2021761,.1083837,.0148571,.114951],[.320345,.3989571,.1612724,.0174238,.1898774,.1257921,.204761,-.0778928,.3014085,-.2987951,.2924674,.0747407,.1942231,.4797788,-.3125277,-.4654058],[.059172,-.3684379,.3392527,-.0213894,.3800853,-.2291811,-.4426784,.4060072,-.1074444,.1800963,.3054253,-.488792,-.1735758,-.0323257,-.0170255,.2075552],[-.0327116,-.2968896,.0180818,.1059098,.0347764,.3717639,-.2183065,-.1007351,.2960705,.0620909,.1778669,-.3710095,-.0985894,.4588375,-.1341603,.3455005],[.1097722,.2483433,.2248063,.1830115,.0695246,-.1784521,.2378906,-.2791254,-.2063536,.3470386,.2172406,.38453,.2451338,-.3310173,.1332835,-.145523],[-.1134416,-.376113,.1076013,.3732638,.2605647,.487594,.195381,.1040128,-.1901833,.2140431,-.2920091,-.1146918,.2969824,-.0684574,-.059742,.4226086],[.3792437,.1332688,.0133061,.009985,-.0689209,-.4535752,-.3628166,.2151311,.0272557,.3567544,-.3694586,.4319914,.33841,-.2553224,-.3680371,-.240521],[-.2010576,.0439015,.3486536,.0814682,.074167,.3251581,.4265651,.2531596,-.4707451,.203657,-.1172762,-.2339107,.1722758,-.1097617,.308808,.2904698],[-.1391979,-.2378236,.3601103,-.0668206,-.007219,-.313052,.284036,.3269119,.153742,.2478438,.1674552,-.1306031,-.2646703,-.1706149,-.565818,.2913306],[-.013021,.5250329,.1480409,.1076944,.3608077,-.1718269,-.0431089,-.2813573,.0837328,.3952381,-.3710583,.0066501,-.2898189,-.1570656,.3018498,-.2211071],[-.0065592,.4190471,-.526781,.193478,.5310612,-.2574343,-.5409019,-.2842362,-.2885363,-.1907834,-.0958265,.1955998,-.1428788,-.2138119,-.183692,.4169538]],"1/down0":[[.4213153,-.1694789,.079702,-.151832,-.1508806,.3203231,.2693035,.2946013,-.0404422,-.1646002,.0716661,-.2570981,.2092659,.1602227,.0503478,.2530932,-.2336238,-.0824027,-.0954696,.0026811,-.4488275,-.2099169,.0128273,-.1657571,-.166261,.2631786,.369811,-.0556437,-.1558913,-.1666771,-.2204735,.039961],[-.2238787,-.2949439,.1733197,.2091786,-.1786563,.0949562,.2727645,-.2250326,-.0766508,.1449487,-.1973753,-.2312649,.0652693,-.0864543,.1200819,-.32883,.0777575,-.2675662,.0414667,.2684102,.0558125,-.3589867,-.0039268,.1538833,.0223067,.1456233,-.0097725,-.3152255,-.2564871,.2263426,.0408839,-.3025329],[-.0624824,.0327319,-.0218923,.0095809,.0285751,-.1065583,.375318,-.2358334,-.0903067,-.194056,.3614918,.2881977,.0487037,.0878288,-.2508693,-.2749673,-.4056037,.2552198,-.4246449,.2398896,-.0655919,.0274974,-.0474285,.1802554,-.1216428,-.0690642,-.0767913,-.1053213,.2560709,-.1939187,.0386719,.0627349],[.312346,-.1992078,-.263844,-.2121815,.1525183,.1473857,-.167679,-.1573856,-.2807831,-.0313876,-.0101104,-.0835834,.1258223,-.0035223,-.0374228,-.2222927,.4983516,-.0198844,.0188717,.0819078,.2382537,.0587651,-.195577,-.0155469,-.315604,-.3692623,.1508381,-.0704462,.0018923,-.0465246,.2382536,.3161947],[.1289009,.0404403,.1649201,.2394088,.117339,.0691792,-.0610549,.0508844,.0670434,.2827991,-.0312387,-.232832,-.0011467,.116485,.3430897,-.2174409,-.1333118,.0703503,.216139,.4060986,.3135405,.2207394,.2996514,.4324245,-.1402148,-.2279412,-.1260598,.1032027,.3256612,.0999807,.2001909,-.0720862],[-.1968781,-.0841705,.4539778,-.2265965,-.3797652,-.0120956,-.0804115,-.0099534,-.0964189,-.182713,-.0653563,.0479851,.0164665,.135905,.3247969,-.3581368,.0828945,-.3449395,.3112239,.11668,-.5029282,-.0244118,-.1464711,-.0117548,.1674889,-.2665714,-.4265811,-.3689323,.2207379,-.1516475,-.0028868,.129593],[.2018982,-.1579902,.2562799,.4522753,.3540127,-.0461241,-.2936239,.0645571,-.0552343,-.0439207,.3885391,.1661463,-.1456586,-.264954,-.2043912,.2995281,.2933457,.2055379,.1791427,.4668984,-.0043116,-.233216,-.1842559,.0738384,-.2097095,.2270553,-.1915454,.2526391,-.0461551,-.3161172,-.1579166,-.3065979],[-.1778989,-.396016,.0646721,.0315661,.2476583,.2764739,-.2164246,-.2384403,.027841,-.3250257,.2431461,.0480283,-.2803466,-.0912882,-.0635339,.1340747,.2528287,-.378156,-.1600343,.115368,-.3076587,.1494602,.3691272,.1873613,.1778853,.2086876,.1142576,.2208384,-.2371236,-.4646685,-.2773172,-.044111],[-.3452419,.111149,-.2178475,-.1255057,-.2211139,.1055208,-.1418537,-.1638436,.3078081,-.3362095,.1765789,.3052351,-.341143,-.0327245,-.1555921,.0421819,.1720738,.0971936,-.2678778,.0711592,.1172987,.1527687,-.2204888,.0134114,.0539051,.161679,-.0510989,.3414951,-.3110352,.2544188,.0031659,.1749721],[-.0889834,-.1601865,.2446731,.1692679,-.1717932,.024188,.1734811,.2455925,-.1582457,-.0370584,.2814146,-.0366023,-.2583517,-.3732768,.1535777,.2299988,.3720413,-.2468288,.027564,.3112671,.3011229,.1558827,.2767821,-.0755645,.2013415,-.2518584,-.1026549,.2539479,.0742576,-.0595541,.0078812,-.211278],[-.2309113,.3829112,-.0985361,.0331974,.2220736,-.2274003,-.2381753,.1907484,.0927859,.3572496,.1750471,.1537587,.3074738,-.2290973,.0031402,-.1063006,.2884016,.0187281,-.1606595,-.0108729,-.1359176,.3355268,-.143158,.1316396,-.1872003,.0494976,.0244462,.1458409,-.1742848,.1251164,-.0451163,.0123168],[-.2344793,-.1445075,-.1809769,.2936996,-.1453258,-.0189899,.0819186,.1230204,-.1361849,.3580365,-.1917531,-.1416914,.4377918,-.1155264,-.0440245,.2046867,-.079409,-.0337981,-.3916421,-.0196665,-.3203636,-.0543839,.0493283,-.3500028,.1435073,.0076306,-.2229737,.1607552,.2847312,.1606559,-.2425629,.1747927],[-.0662197,.1630006,-.0159119,-.1075784,.0787972,.0020243,.2181559,-.1804236,.2668765,.0878441,-.0912405,-.0930728,-.2716627,-.108838,.2679206,.3127958,-.3288854,-.1432843,-.0468808,.0249365,-.297043,.0904749,.2101982,.3350085,-.1971269,-.18243,-.1465562,.1076977,-.0404865,-.0808757,-.203063,.2011121],[.1315203,-.1124445,.3681794,-.2343351,.1406132,.1080694,-.0484678,-.25929,.1663306,.1772713,.0367485,-.0178617,.3226368,.3406081,.2238348,-.394185,.1646467,.0402383,-.0074542,-.0797721,.1813183,.3075705,-.0722575,.0322899,-.2181713,.4189218,.1601399,-.1443624,.0115394,.2206007,-.069787,.2286045],[.2897207,-.2668136,.1097858,-.2732626,.0451426,-.352483,.0620416,-.1160685,-.1106057,.0656327,.1023197,.017244,.1903754,.030549,-.1875899,.1871234,-.177819,.042376,.1403751,.1540331,.2794895,.1400949,-.1973289,-.2869919,-.2987213,-.3111146,.3322985,.1455372,.3010924,-.0517082,-.1376738,.2017443],[.3556134,.028763,-.2426756,.0221614,-.0971892,-.3471854,-.1614749,.2548561,.2852663,.1622919,-.0814024,.2417288,.2473783,-.1405349,.0470522,.1663873,.1184939,-.3623737,.0864354,-.3066877,-.0711928,-.362626,-.2229375,.1009724,-.422343,-.0472964,-.3114501,-.2709339,.4777043,.2817637,.3190455,-.1947514]],"2/Q":[[-.3070162,-.2823403,.094422,.1721035,.1763986,.236495,-.0492377,-.0749616,.1640487,-.295181,-.16381,.3111383,.1424191,-.413346,.1570082,-.2195545],[-.1173663,-.2562186,.2345685,-.2233683,-.0923604,.2927302,-.0144924,-.1378274,-.1176354,.2452538,.0145913,-.6504497,-.211466,.273685,-.3465171,.4100596],[.2995729,.3580684,.2025539,.1424811,.2192801,-.4790813,.2322654,-.0467942,.3498776,.1791701,.4262852,.5039717,-.1688691,-.3883965,.3651334,.4288277],[-.2918318,-.1730269,-.1770923,.0139167,.2355253,-.3500989,-.4006954,.4608317,-.6446849,-.2828345,.1123878,.4447125,-.3791396,-.42136,.2720429,.3710343],[-.1875231,.3989827,.5629672,.2352307,.2528124,-.2927267,.1995013,.2598111,.3877242,-.5347828,.0661558,.3951854,-.0805558,-.1935084,.2833886,.6203427],[-.3469964,-.1407274,-.372455,.0736049,.4303356,-.1165123,-.2415655,-.1147909,-.1156406,-.3306076,-.0210052,-.1329728,.4858237,-.5827113,.2725403,.552761],[-.0311382,-.3900093,-.0328234,-.0248064,.6366822,.2981231,.112651,.1652756,.4590311,-.4633022,.3070608,.3653642,-.0925728,-.2772798,.0423086,-.2367048],[-.0704723,-.0120644,.0601455,-.5368878,-.2047349,.3891756,.0691916,.0480039,.0994103,.2455686,.2663271,.3763146,-.3116414,.1969549,.4832841,.1533038],[.1979474,.3819068,.0596601,-.0186362,.4750765,.1256994,.4691344,-.2596027,-.5404162,.3131907,.1345842,.5684628,-.2210466,.2962117,.2129295,-.0247997],[-.161513,-.2216794,.1592539,-.6180622,.0306037,-.2628676,-.2804203,-.2025621,-.1110678,.0294248,.1963177,-.0793024,.297609,-.0791598,.3412195,.3375511],[-.3151356,-.0208283,-.2980275,-.0186387,-.4600551,-.3381357,-.1180398,-.2741095,-.4064157,-.3343687,.245666,.206151,-.0883778,.2173867,-.0307285,-.2492924],[-.097287,.3049434,-.3975957,.003511,.3122909,.0912987,-.3343497,-.4410369,-.430767,-.2249515,-.2500882,.1869725,-.0440466,.0963446,-.3297386,-.0677118],[.1445303,.0048182,-.2965664,.1796028,-.2224347,.2237655,-.41688,.3632024,-.1117806,-.1591268,.3207524,-.270829,-.2182409,-.0375811,.2075941,-.1993707],[-.0029555,-.0138465,-.3680531,-.2874335,-.1657699,.3838978,-.3012966,.4542127,-.1059961,.447708,.2303121,-.1080894,.047639,-.0791705,.0744479,.2624971],[.4157343,-.1319178,.1095655,-.4962112,-.0148729,-.0052745,-.2570303,-.0572811,-.4148036,.0370838,-.6385916,.2190393,-.0312321,-.2284203,-.1623126,-.1223336],[-.0014003,-.3699076,-.1227474,.2152395,-.0131746,-.0847675,.4210886,.283618,.1877524,.3185107,.0259314,.0646279,.0212171,-.319527,-.3150076,-.1566156]],"2/K":[[.3813264,-.2635333,.1791164,.1220118,-.0841369,.3455873,.1618523,.5776031,-.0849022,.0504029,-.4785059,-.1659189,-.1188585,.3025465,-.2527575,.2842757],[-.3383401,.093415,.3241586,.3520398,.0227904,.1648799,-.0723559,-.2372584,-.2192715,.0731168,-.3101654,.0412817,.5072777,.0441388,-.0903611,-.1710887],[.380636,.2323101,-.4485916,-.1755282,.1652011,-.0868169,.4408084,-.3123069,-.5758493,.0585121,-.2155883,.2223066,.01249,-.0541233,-.4378518,.0588921],[-.436722,.4724354,-.568156,.1280983,.3861632,-.2174994,-.1296212,-.3667525,-.3393452,.2838437,.2747417,.4355179,-.1965125,-.3249749,-.2915918,.3970747],[-.2798222,-.4132205,-.3276604,.2462282,-.0582168,-.5643836,.2225975,-.0472604,.2862981,-.3679401,-.3445512,-.0797058,-.2095347,-.5349677,.5732304,.1021662],[-.2016178,.0735639,-.1918949,-.4138697,-.2165876,.2858328,-.223262,.3077087,-.0566416,.5541485,-.424057,-.1774646,.0097949,.2808608,-.2289038,-.2023272],[.0865928,-.0794324,.122948,-.3476392,.0662354,.3038254,.2408899,-.1312109,-.2634197,.431392,-.3382168,.2355919,-.1814979,-.4279716,.4530233,.336606],[-.4152452,.3502343,-.0749787,-.5319661,-.097542,-.2541037,-.4165966,.2104913,.1514616,-.2208739,-.318771,.4246461,-.1396941,.4739907,-.0013175,.3171026],[-.2035523,.5141277,.4433386,.1443566,.3355582,-.1424549,-.2940314,.2059432,-.2876843,.2289202,-.3913349,-.3974059,-.4838172,.0979253,.2729026,-.0803119],[-.2072959,-.30307,-.55362,.1271179,.399412,-.2152899,-.0449114,.1128811,-.4054738,-.2048315,-.4122023,-.1810599,.0369813,.4466748,-.147714,-.119442],[-.127225,-.0373987,.0594635,.2184455,.2964552,-.1027091,.1814847,.0958174,-.0581716,-.3366303,-.3524444,.131893,-.2706796,.1321041,.0368383,.5958031],[-.1420666,-.2879935,.4875236,.0615501,-.2810374,.1321163,.2622629,-.115116,-.2566388,.3210333,-.3628008,.1706687,-.1461737,.1077141,.1897488,.1636697],[.2131801,.1187746,-.0118626,.0846234,.4058598,.2298068,.008789,-.1820232,.1542426,-.1364985,-.0606136,-.2460887,-.3922234,.3750145,.3265674,.0386383],[.1447959,-.1359386,-.0182074,.1989098,.0710862,-.2048905,-.1071852,-.1468823,.043015,.0551163,-.1052653,-.0443462,-.2867556,-.4887495,-.3383332,-.1898073],[-.2774607,.151314,-.4517982,.312836,-.5766934,.3862078,.2235163,-.474627,.0812318,-.3727325,-.3007313,-.1707342,-.5006136,-.251901,-.0746144,-.3194785],[-.2413368,-.01679,-.0805986,-.1258107,.2139385,-.177911,.0082299,.4165915,.2289107,-.1491297,-.0452224,-.2157916,.0370631,-.3443585,.2445275,.2135557]],"2/V":[[-.3721149,-.0442563,-.3448433,-.0419769,.3173263,-.2787216,-.3227792,-.1956614,.3470329,.3222408,.2993423,-.190004,-.0254817,.0102891,-.253232,-.0716778],[-.484861,.1401616,-.2220935,-.0309246,-.0257968,-.0894836,.3474311,.0119284,.1411578,-.2356634,-.1427873,-.0892891,-.397465,-.2577666,-.3415069,-.3011828],[-.0400674,-.1223202,-.1921338,.0419173,-.4241974,.1825031,-.1741436,-.367556,-.002081,.2704889,-.1035307,.3514149,-.2954339,.0521501,.303637,.4171531],[-.0441139,-.4988517,.3466254,-.0344272,-.2999435,-.1726566,-.3761457,.4443897,.1161569,-.1461257,.1299956,.3694311,-.3435369,-.184443,.3876484,-.3266645],[-.160456,-.3189887,.1178044,.1981147,.3777014,-.0146917,-.0302009,.1266138,-.2644727,.0412191,.40236,-.3609225,-.232716,-.1941372,-.3905099,-.4381307],[-.4159648,-.0481029,.1769828,.3137184,.2657882,-.1703322,.2325776,-.1648627,.1882219,.1325804,-.2489265,-.1131196,.127772,.0953352,-.3587491,-.1939494],[-.1293573,.2013345,.3556389,-.1690307,-.1368929,-.2665757,-.3326119,.0727426,.0464424,.5341596,-.2532931,.3039592,-.1641974,-.3900025,.0069805,-.4340353],[-.0235416,-.2818118,-.2248722,-.3470967,.2949238,.390604,.2848125,.0538964,-.1922359,.3338178,.0218175,.245123,-.4770689,.2599742,-.3222058,.4725465],[.0179957,-.3078175,-.4233533,.1035346,-.2743945,.2636175,.2271271,-.184338,-.0151442,-.3473124,-.306741,-.0758597,-.3063475,.0661814,-.1592641,.090813],[-.1398316,.0667421,-.0848109,-.1932747,.023187,-.5810851,.2139139,.2904013,.1979256,.3513645,-.0583111,.0922692,-.0828322,.1077204,-.3893965,-.1839644],[.4685351,.4607182,-.0657955,-.1729145,-.0616998,.1610876,.4974022,.0749767,.322216,-.3648237,-.2212603,.1835222,-.2469387,.2886157,-.1652919,-.4140128],[.0334303,.248253,-.0861748,.160065,-.251521,.0636179,-.1655119,-.0715931,.2270969,-.2268089,-.3581688,.2314631,-.2692485,-.0021752,-.330826,.2982664],[.3204274,.046046,.2623845,.3532584,-.106462,-.1167537,-.2391236,.0865931,.5184354,.1476467,-.231985,-.3494622,-.5246062,-.3725758,-.2283437,-.2262292],[-.1471173,-.0848336,.2980539,-.0940354,-.2194621,.1920384,.0994114,.1068177,.2607315,-.1681843,.0907429,.0584277,-.0081785,.2969554,.3839578,-.066909],[.1527258,.2617003,-.2089071,.3615499,.1508014,-.079267,.4271273,-.3535602,.2795791,-.1852958,-.2355968,-.0860614,-.649247,-.2187052,-.259554,-.0126892],[.0180312,.4197413,.2716289,.5486528,.2020613,-.2613484,.3027426,.3152597,-.1491005,.1683715,-.1900395,.1655203,-.1608014,-.2971442,-.0198683,.1036025]],"2/O":[[-.0894657,.0749108,-.262615,-.2076331,.0030967,-.0274117,-.4324053,-.0649329,-.2496418,-.3928289,-.3713868,-.4339462,-.1876919,-.1858616,.2872917,-.026492],[.0417674,.2580256,.2821645,-.0484953,-.2008133,.2799444,-.1824161,.0594587,-.3735637,.150297,.2489321,-.0157293,.0722175,.0982688,-.1227642,-.1819681],[-.3572151,-.1135219,-.372143,-.5379711,.0595226,-.4005828,-.2278161,.0292862,-.033065,-.2413126,.2691618,.2534034,-.1983838,-.137219,.2076964,.1208805],[-.2735652,-.1692878,.5201105,.0542743,-.3481809,-.0485984,.0140396,.2547418,.1837451,-.419223,-.0488305,.1232128,-.1864779,.113168,-.4961024,.3419144],[.189846,-.1666921,-.370469,.0418973,.1846777,.0748464,.2922282,-.1950693,-.034802,.2146598,.2048393,.3131503,-.2149495,-.2661423,-.137217,.315196],[.1143323,-.0532503,-.1058852,-.2542898,-.1188755,-.3279536,-.3960792,-.5412247,-.0359013,.447979,-.0061591,-.1657176,-.2549657,-.0239445,.1430904,.160511],[-.3122512,.1524619,-.1896789,-.1148217,-.1835571,.1126573,.380118,.2817882,.1147707,-.2129294,-.0371462,-.2048545,-.195667,-.3273154,-.1108773,.3288409],[-.3213599,.0485265,.3215004,-.2531278,-.4818087,-.5511515,-.4357658,-.1232484,-.1066713,.1671869,-.1487771,.1022393,-.2226405,-.4281219,.2279351,.3707087],[.3963387,.2456395,.1937569,.0715541,.2255462,.1419847,-.240363,.1891927,.1873736,.3281707,.1755141,.0450662,.0217293,-.3817658,-.0075989,.5266562],[.0667119,.0567655,.3015115,.1823737,.02655,-.3554123,-.3035673,.0390347,.3268091,.0130525,-.2486622,.3681227,.2986257,-.0019319,-.1148059,.1231871],[.3383117,-.1612426,-.3204027,-.1997584,.2642855,-.1392118,-.1513289,-.0012009,.061352,-.1493943,.208258,-.1057319,.0266177,-.0847601,-.1801877,.3015033],[-.4024518,.3925384,.1195378,.2251191,-.0539652,.3968215,-.0842266,.3357801,-.0924382,-.0360685,-.1743404,.1188408,.2349548,-.3641087,.2769361,.0022869],[.0488408,-.3588564,.4816633,-.1002926,.4979452,-.2449991,-.192685,.1442742,-.1911715,.2889118,-.5502989,-.3620876,.3027007,-.1690756,.2569424,-.0145786],[-.2659453,-.4975727,.2460637,-.0380269,-.3146995,-.2234719,.1895777,.3313209,-.0686065,.1776686,.1094573,-.2835505,.3015253,.299554,.1689291,-.0942913],[-.0519297,.3101563,-.3662413,-.1135553,.2914414,-.2856894,-.4695662,.1892067,.2794036,.4232891,.1313642,-.268345,-.0871581,-.1770422,-.4774136,.1515563],[.1596499,-.5356315,-.3502118,.2555985,.2741042,-.0350368,-.0123745,-.4259094,-.5178023,.1939453,.2909504,-.4131668,-.4573906,.2759134,-.0760291,-.0422917]],"2/gate0":[[-.0926484,-.1923041,-.2480567,-.3662238,-.2198616,.2847726,.1902183,.301996,-.3914617,-.1032972,.1149717,.5079775,.3943066,-.3608381,-.5305197,-.4564551],[-.1920627,.0980489,-.0800342,.1648176,-.4351093,.3830783,.441021,-.3852035,.3210063,.0539752,-.1282418,-.2473008,.4898201,-.045297,.1200628,.004877],[.3127938,-.2775077,-.493645,.4185892,-.5265723,-.4236659,-.4283025,.1968953,.0655864,.3691747,.3472415,.1966773,.3898373,-.1089041,-.1467097,-.0407107],[-.3906981,.0893448,.3746096,.4942404,-.479541,-.0965818,-.2339785,-.2098941,-.3017776,-.3315231,-.3151224,-.2391566,-.4396335,.1874896,.0545732,.1310635],[.4146144,.3901311,.3280656,.0998706,.1331256,-.5387507,.1134121,-.273803,.2931991,.5448428,.0290373,-.3242342,-.1751929,-.1155141,-.5046654,-.6262798],[-.5064402,.350095,.1694852,-.3060626,.4325583,.2100463,-.2093183,.0240072,-.2821145,.3829138,-.0559189,.3133982,-.4366045,-.4146246,-.320721,-.4334673],[.1522728,-.1537129,-.1493805,-.5441485,-.3710177,.3049342,.4110599,-.6786814,-.2414449,.0068247,.0571299,-.0680174,-.2336808,.5318077,.457455,-.1935221],[.3961261,.35841,-.4292811,-.3913601,.0166082,-.2428174,-.1933397,.3612873,-.3045828,.0152544,-.1766059,.0403182,-.2511391,-.1893454,.0730095,.2631133],[.0892351,-.3214447,.5269039,-.2504668,.1091876,-.215913,.2642057,-.1280073,-.1338197,-.0676891,.4037538,.3970499,.1763406,-.0892416,-.2230393,-.1121896],[.1645032,-.3652584,.0924322,.4629716,.0377957,-.4439788,-.0357226,-.320604,.4554711,-.478462,-.0300283,-.1383454,-.0201238,.3418421,-.7027029,-.3932532],[-.138378,-.3617493,-.12738,.0787505,-.295911,-.595365,-.0170611,-.4845093,-.2511891,.1111565,-.2992835,.3436334,.1656936,-.0362595,-.3681436,.3041268],[-.0516425,.5343891,.1192059,-.1763335,-.1473276,.4038067,-.0396874,-.079234,.5432042,-.1194492,.3688153,-.3495174,.3286953,.3908569,-.3966744,.0300303],[-.4257771,-.3236263,-.3951174,-.4564965,-.1297563,.2778959,-.1015645,.1083185,-.0695789,.3111093,.0464214,.4602326,-.070156,-.0198905,-.1133174,-.5364192],[.3683182,-.0180712,-.0921748,.6494717,.2911009,-.2469632,-.6146331,.1971527,.1845548,-.4046011,.0584235,.5108402,-.5242715,-.1061135,-.4149198,.0578494],[.3150825,.3166453,-.0572826,.2989027,.0784294,-.0304313,-.3927905,-.0703457,.3143717,.2308985,.1056243,-.3401961,-.0461345,-.0841603,-.6469652,-.1503804],[.2378519,.392551,-.3407071,.3774319,.2115929,-.1049356,.1318072,.3691665,.4554854,-.2624236,-.4054215,-.4446017,-.0671156,.0251417,-.1550136,.280843],[-.0960924,-.1931897,-.0516848,-.3873724,-.5528855,-.2711009,.4945738,.4307584,-.5398973,.3975345,.1237675,-.1802647,.3107368,.3013117,-.1498817,-.0704046],[.304968,-.0691681,.3664014,-.3493009,.0299477,.4316498,-.0934828,.3753819,.305292,.1302656,.2291369,-.4502568,.6515472,-.3245941,-.3179916,-.3678608],[-.4073397,-.4128463,.3335563,.4016227,-.2737857,.4077874,.1438656,-.1498757,.1827734,-.554321,.0426922,.2203991,-.1342355,-.3357562,.2342495,-.3894517],[.3123331,.2112615,-.5641402,.1723033,.031332,-.2065776,.1272722,-.3480445,-.1854997,.289143,.142293,-.4969889,.068338,.5503257,-.0444467,.01813],[.5850885,-.1880001,.3783391,.5599495,.5018678,-.258358,-.1085158,.269818,-.1311213,-.0193023,-.1718146,.2079365,.0539881,.0734711,.078964,-.0591486],[.131576,-.1367073,-.1620681,.2462839,-.4532371,-.3593113,.0715634,-.1915421,-.2069888,-.4164635,-.0559033,.3300419,-.4417734,-.380382,.3427594,-.4869434],[-.095409,.1381301,.4567353,-.0397219,-.145018,-.3868434,.4999909,-.2663882,-.1469577,-.1540038,-.4007899,.5172833,.5168496,-.1098167,.4319936,-.4371103],[.049445,-.1017435,.4790312,.3580308,.1373087,.5336934,.1176075,.3977215,.035111,-.391455,.2095123,.011897,.3328488,-.0429243,.1181316,-.132618],[.015371,-.4288684,.3045335,.1377632,-.0616208,-.2870604,-.1163923,-.4812952,.3414129,.1358981,.196864,.4065485,.1540367,.2920085,.2256248,-.3714749],[.0376097,-.4747151,.1761735,.1995455,-.1354763,-.09025,-.0742461,-.4692781,.1238446,-.2117292,-.2919966,.0471616,.0176848,-.2035846,.4615014,.1477689],[.0407173,.3526953,-.1160023,.005793,-.5604961,.3179635,-.1126805,-.5897856,-.273839,.6389226,.0300553,-.2019569,-.3486312,.1657297,-.2464762,.0885648],[.2259065,-6567e-7,.227578,-.0554603,-.318674,.0414951,-.4598168,.111105,-.2048719,.5134537,.1994176,.1639558,-.2616416,.277445,.2962287,-.278303],[-.4216047,.2802988,.0250417,.1684773,-.2759965,.1238403,-.1795792,.3684577,.2907944,-.4929589,.0135492,-.0719423,-.2279764,.3296069,.0218306,.3238329],[-.4993156,-.304073,.2592501,.3679221,.4552353,-.3455003,-.2046694,.0213894,-.2377705,-.126445,.0606199,-.32804,.4866804,.194308,.2468355,.2754516],[-.2480841,-.1606407,.0137436,.1346731,-.2692738,.1715542,.5387329,-.1940452,-.5563158,-.1907304,-.2427281,-.1302124,.2163953,.0974742,.5858925,-.0985397],[.2476406,-.2804929,-.2637171,-.0768293,.5219882,.194121,-.0458055,.3906236,.1034698,-.0389768,.4274161,-.2753112,.2382146,.4616052,.4915498,-.0876528]],"2/up0":[[.2083454,-.2282164,.3422563,.1489466,-.3062231,-.197332,.2190256,.0293645,.1918551,-.4645152,-.1819692,-.25793,.2370176,-.1928279,.2648386,.523567],[.1721633,-.0087395,-.3773446,-.2162085,-.2833612,.0527018,-.0619185,.1507634,.0684344,.2309811,.0501221,.3222625,-.4635503,-.4868642,-.4349644,.5588302],[.429838,-.3088289,.4929094,-.2672495,-.2052307,.5344196,.2373842,-.0037176,-.0811286,-.3690178,-.0252992,.2186459,.3793749,-.0385349,.1783026,-.2005515],[-.1063598,.2832984,-.2403023,.2754869,-.3324636,.4670443,.3098031,.0947858,-.4954024,.0334657,.2091763,-.2797806,-.0461967,.3999693,.117967,.4284262],[.1285443,.007059,-.4842705,.3066762,-.2805588,.244245,.0746305,.6020611,-.0013785,.0431477,-.2714738,.4449471,-.0175595,-.4296627,-.2135988,-.0652764],[.4310762,-.227715,-.1376519,.228553,-.3473264,-.32539,-.0897378,.3929363,-.0932053,.4444277,-.1248432,.5502886,.5907779,-.0829511,.3507651,.2713902],[.2028943,.0558958,.2202348,-.3748191,.6408773,.2532525,.1213082,-.0505524,.2017772,.0759805,.5071993,-.4912666,.1339512,-.3685763,.1423615,-.1835507],[.3557148,-.4389783,.2116277,-.2647776,.3409939,.085984,.2846708,-.2866982,-.5511052,-.170418,.2179174,.2564587,.5180803,.6910438,.3379764,-.1922541],[-.5057637,-.4140994,-.1803916,.3626791,.2354589,.3784666,-.2612315,-.239648,.1853817,-.2828169,-.1243967,.1191474,-.294273,-.3372186,.3462363,-.4633998],[.2003251,-.1584776,.3993886,.3581323,-.0896179,.1526729,.4926993,.3869845,-.0942894,.0015341,-.3261655,-.3015442,-.5435547,.6034236,-.0861439,.0300953],[.2239145,-.5165323,.0584016,-.3622855,-.139905,-.3248562,.2445828,.6153478,-.2675635,.1652654,.0971594,.1983513,.0577617,.3934866,.3975446,.165279],[.1138764,-.2783597,.5555281,-.0473025,-.3111724,.1060257,.2330748,.0393814,.0404737,-.3770486,-.0539911,.345269,-.6990181,.2460767,-.3240661,.1956569],[-.0427859,-.2278643,-.023667,.137155,.2968279,-.1797162,.131094,.1302736,-.2858223,.1296486,-.087761,-.5329368,-.2962508,-.4666051,-.5386671,-.3712419],[.3097399,.177901,-.563242,.1946434,-.4302371,-.342199,.1713282,.0043204,-.0252804,.6294338,-.3313255,-.0579899,.4048087,.4062572,-.0267969,-.2494391],[.0532469,-.2662594,-.1385995,-.2736761,.2680438,.0846191,-.1945556,.1442862,-.2730046,-.2075973,.15357,.5881633,-.0344827,.1962773,-.3087847,.1876945],[.1800933,-.0943454,-.0777508,.1263184,-.1061916,-.4070509,.3789635,.4099005,.3047625,.1684146,-.2723974,-.173809,-.3466026,-.2906909,-.4449969,-.4007119],[-.0400703,-.2250956,-.3716345,-.0249385,-.1317085,.0394093,.1582031,-.3480701,.0700823,-.3386887,.3680655,.0670229,.4883227,.4161688,-.3352478,-.3328855],[-.0489032,.1142103,-.4008039,-.5343679,-.1348923,.077321,-.3248108,.0747103,.3808951,-.055959,-.0934552,-.3669278,.0583318,.4452307,-.158537,-.4556858],[-.0512593,.1712196,-.4969862,-.6093284,-.2608683,-.0395972,-.0849619,.2230155,.0545439,-.1214494,.4877384,.254238,.09178,-.1054814,-.4869846,.0452581],[-.1435541,.1778848,-.1330471,-.1539806,-.3190446,.4105016,.246298,.1601529,.2064793,-.052871,.4034169,.1727905,-.0673229,.0356469,-.2776345,-.4713416],[-.1570103,-.2274476,.1434692,-.354652,-.0763391,.1218803,.4268754,-.4179727,-.1396325,.1463143,.0825188,.3928773,.5381228,.0072509,-.0717408,-.1860959],[.0674348,-.1230902,.2078765,.3572557,.007783,.2816751,-.3050915,-.5281321,-.3473143,-.0877413,.111999,-.3520179,-.0495522,.1435386,.1772249,.3153977],[-.5016136,-.2451913,-.1661591,-.0915667,.1872156,-.0307002,-.0126386,-.0914345,.4001814,.04209,-.2435657,-.1789631,-.6512251,-.374293,.1225667,.0693135],[-.1026272,-.3094637,.3406322,-.3582732,.1782477,-.2183793,.2144254,.1611611,.2061702,.5253812,-.4678075,.5123736,.165818,-.335679,-.0775415,-.2087951],[-.1982129,.3835625,.3658635,.1771556,.4134743,-.2884683,-.3738438,.011987,-.5682857,-.16072,.3594225,-.2305684,-.3307122,-.4195373,.4476801,.4334666],[-.0025875,.5703148,-.2101298,.19139,.0261669,.4392651,.4233295,.3818197,-.0420559,-.0542725,-.0434122,.3835808,.3449437,-.1507584,-.313923,.0670997],[.4020331,.3198742,-.0059405,.3020761,-.4765848,-.26041,.2707452,.1240322,-.7121089,-.3909322,-.1183045,-.2285783,-.2353112,.5396632,.3646653,.1176096],[.4326269,.5812755,.0880905,-.5008763,.507575,-.0520521,-.17337,.121765,-.3337127,-.2468876,.1188737,.4823656,-.0151964,.1564057,.1050332,.0971846],[.2166407,.3472884,-.5225362,-.2306978,.3477879,-.0953806,.355261,.1576973,-.1384482,-6548e-7,-.0146804,-.4123458,-.1511807,.2143057,.569292,-.1863516],[-.1883041,-.2747732,.4391852,-.401201,-.1707352,-.2991413,.0433139,.0981788,-.5242727,.3684827,-.1994674,.1541578,.1407484,.5754775,.0788017,-.2770056],[-.2676199,.1652897,.0886097,-.3615036,-.4438245,-.094109,.5282219,.4636076,.3034789,-.2897024,.2738048,-.113045,-.3993581,-.3226433,.4065824,.0054288],[.1395164,.3990564,.0385789,.0168961,-.4542142,.2088327,.2964294,-.4607608,.4017231,.1250064,.0796739,.1949572,.3741626,-.4903731,-.298507,-.0781851]],"2/down0":[[.423616,.254439,.2391138,-.4219473,-.2541576,-.3291362,-.1323271,.3123045,-.1092332,-.0684511,.2564032,-.1279896,-.1782075,-.3831336,-.2247715,.1190923,.1993781,-.2014165,.080563,-.0390356,.2360273,.1300001,-.2028957,.0351194,.3764596,.0148355,-.1231399,-.1584646,-.0728853,.3846603,.138641,.0649911],[-.19967,-.0832584,-.2617869,.1570947,.1373594,.2250966,.0082042,-.0117008,.0847315,-.3044306,-.2751795,-.1358896,1078e-7,-.0653689,-.2021561,.2843454,-.1179175,-.1886107,-.0146008,-.078695,-.0590969,.2651676,-.2397775,-.0771156,.2715309,.1092571,-.3356911,.0135193,.0648873,.0966819,.0772062,-.0067795],[-.4304327,-.1318689,-.3550033,.4155752,-.0628479,.2929352,-.0098509,.1156005,.0730961,-.2860836,.2817981,-.0410977,.0391151,-.4004999,.3078242,.0441569,.4330657,.3515721,-.1379922,.2137926,.3825192,.0877099,-.10478,-.0930608,.2574197,-.1351282,-.0416515,-.1972492,.2234413,.0166878,.1695468,-.0940424],[-.0479877,.187707,.4293239,.111894,-.3068513,-.2339168,.1673766,.1328694,-.109818,-.4612715,-.3654734,-.1703759,.1704845,.0354332,.3200606,-.3200855,-.1777943,-.0924985,.104478,-.0454986,-.1451892,-.0516371,.2392712,-.1768217,.224249,.2532872,-.2287713,-.2892925,.1290405,.0972936,.302565,-.3703554],[-.2104557,-.1174646,-.2962629,.0463163,.2349149,.2102432,-.4106614,.1389716,.4066227,-.1053956,.3388832,.2003074,-.1768992,-.2658797,.3270926,.2362057,-.2346961,-.3929838,-.0399379,-.1345495,.2657371,-.4186357,.0135039,-.1656982,-.2564046,.1032091,.3110936,.2364715,.1295021,-.2010669,.2870763,.1788888],[.1702308,-.0933326,.0771579,.1573528,-.2406113,-.0588594,.2521925,.4407689,.5803175,-.1981526,.1613785,.1919632,-.4215472,.2922037,.0575914,-.330363,.0349484,.3865688,.3912844,-.447876,.0261663,.1940003,-.209429,.384281,.0378337,.2614588,-.1027176,.0307095,-.1280871,-.1658405,.1650906,-.0925376],[.123859,.2308321,-.193703,.0965702,-.3347061,.2136442,.1829899,.0918027,.1521916,.1284942,-.1084937,-.6015493,.0911085,-.2459427,.11822,-.3441453,-.2074373,.2199624,-.1356311,.0240824,-.1274745,-.2483748,-.0504835,.1476649,.1173179,.240561,.4604207,.4175501,-.3006901,.3047128,-.1062262,-.2808622],[-.3693265,.094815,-.1258534,.0178639,.0721662,.1556649,-.0403149,.3817179,.1041715,-.1635435,-.2791016,.4673085,-.4345098,-.2768794,-.1166693,.1142495,-.2159851,-.182267,.2280022,-.3694186,.185742,.0507601,-.0498071,-.0153217,-.1217197,-.0801453,.3324041,.2982485,.0462057,-.1370372,-.1986629,-.3910769],[-.017559,-.238252,.4647485,.2281914,-.1199829,-.0481116,.2203457,.1410332,-.3648557,-.4815275,.3947561,.208131,-.1769796,-.179625,-.1925124,-.1560158,.3443318,-.0534308,.0779353,-.301947,-.1403355,.2198182,-.1792954,-.1076815,.1524927,.1062629,.1486738,.1384655,.1280913,-.1439284,-.0875164,.1140391],[-.4006634,-.2008864,.2259787,.0892332,.2201224,-.3583921,.0496582,-.2904729,.1783379,.3921111,.0197155,-.098798,.1046071,-.0986141,-.1805303,.24145,-.0795859,.1288176,.1213975,-.012132,-.0209392,-.1380035,-.026179,.0387689,.4566482,.3510069,-.072254,.3644638,.0316075,-.2491041,-.117542,-.2225955],[-.2366263,-.5131211,.2765166,-.0404287,.2370604,-.1235482,.1729278,-.3072309,-.2099029,-.0729666,-.2334159,-.1034738,.2704928,-.1228831,.0029258,.1618108,.035157,.1062015,-.1823881,.2742889,-.1010885,-.2274481,-.0875386,-.0111363,-.1462794,-.2881298,-.0993941,-.430651,.0211034,.3396743,-.2090931,.2660052],[-.3563573,.0991736,465e-7,.0016527,-.1368297,.1959577,.0880709,.0116502,-.4136413,.1763439,-.1732798,.4110588,-.0347718,.0339639,-.2530269,.0481565,.2298408,-.1554147,-.37396,.1786409,-.0433659,.4767908,-.0916177,-.2699901,.0412094,.0551486,.1873169,-.1205975,.1394276,.0985925,-.4478041,.1546782],[.0482311,.3531335,-.0860253,.0399183,-.0408823,-.4512693,-.0332562,.0431415,.1084186,.3078013,.0827756,.3635818,-.2791921,-.1408523,.1567512,.1229869,.0506156,-.4078231,-.2007492,-.1210243,-.16267,-.0416121,-.4136446,.4456779,.0449659,-.0370207,-.1171461,.0069155,-.0566369,-.0773162,.0219073,-.3695995],[.159149,-.0092976,.1767112,-.1840759,-.2192177,-.0901185,-.5107042,-.0497605,.0471501,-.1494212,-.0723952,.081772,-.3971245,-.2290736,.1946333,-.299384,.0516136,-.4187715,-.3203966,-.2032231,.3699462,-.0615345,-.1843409,.3607511,-.2764026,-.1636932,-.1839857,.4633114,.1915121,-.4023027,.1840253,.3137088],[-.2396701,.1203329,.1815245,-.2380164,-.3282935,-.2484586,-.4524097,.2775116,-.1589103,-.3269603,-.2183328,-.2491551,-.3839426,.1246278,-.2393307,.2552031,.3878753,-.0670265,.1067501,-.1772396,-.1874556,.163221,.3017542,-.1399076,.0189063,.1395502,-.2475511,-.0745038,-.5166146,-.4364203,-.0044473,.300426],[-.1748154,-.2612889,.0156307,-.4007582,-.234881,-.4859417,.1662256,.2049518,-.0210289,.2844864,.1219433,-.3873399,.1707247,-.1181237,-.1282222,-.1009409,.2796294,.150946,-.3440118,.2464305,.3627048,-.1196574,-.3752056,.3959261,.0035452,-.0957212,-.0404246,.1900701,.1922732,-.0838611,-.2351154,.2887697]]};var xf=new Map;for(let[n,t]of Object.entries(mf))if(n!=="embed"){if(!/^[0-2]\/[QKV]$/.test(n)){xf.set(n,t);continue}for(let e=0;e<4;e++)xf.set(n+e,t.slice(4*e,4*e+4))}var o8=n=>b0.indexOf(n.toLowerCase()),Hn=(n,t)=>Array.from({length:n},(e,i)=>t(i)),Pn=(n,t)=>n.reduce((e,i,s)=>e+i*t[s],0),Eh=(n,t)=>n.map((e,i)=>e+t[i]);function oo(n){let t=Math.max(...n),e=n.map(s=>Math.exp(s-t)),i=e.reduce((s,r)=>s+r);return e.map(s=>s/i)}function a8(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}var gf=new Map;function Ah(n,t,e,i){if(i?.checkpoint==="Trained"){let r=xf.get(e);if(r?.length===t&&r[0].length===n.length)return r}let s=[e,n.length,t].join("/");if(!gf.has(s)){let r=a8([...s].reduce((o,a)=>Math.imul(31,o)+a.charCodeAt(0),17));gf.set(s,Hn(t,()=>n.map(()=>(r()-.5)*Math.sqrt(12/n.length))))}return gf.get(s)}function jm(n,t,e,i){return Ah(n,t,e,i).map(s=>Pn(s,n))}function ro(n,t){let e=n.reduce((o,a)=>o+a)/n.length,i=Pn(n,n)/n.length,s=i-e*e,r=t==="LayerNorm";return{mean:e,variance:s,rms:Math.sqrt(i),output:n.map(o=>(o-(r?e:0))/Math.sqrt((r?s:i)+1e-5))}}function ri(n,t){return Hn(n/2,e=>t/1e4**(2*e/n))}function c8(n,t){let e=ri(n.length,t);return n.map((i,s)=>{let r=e[Math.floor(s/2)];return i*Math.cos(r)+(s%2?1:-1)*n[s^1]*Math.sin(r)})}var Ch={checkpoint:"Trained",architecture:"Decoder",source:"A distant signal",attention:"MHA",position:"RoPE",norm:"RMSNorm",mlp:"SwiGLU",mask:"Causal",layout:"Dense",precision:"FP32",temperature:1};function yf(n,t=Ch){let e=o8(n);return e>=0&&t.checkpoint==="Trained"?mf.embed[e].slice():jm([1],16,"token/"+(b0[e]??n))}function Rh(n,t={},e=null){let i={...Ch,...t},s=n.match(/[\p{L}\p{N}]+|[^\s]/gu)||[],r=s.length?s.slice(-16):["\u2205"],o=s.length,a=Zm.slice(),l=r.map(w=>yf(w,i)),c=r.map((w,E)=>{let b=ri(16,E);return Hn(16,T=>i.position==="Sinusoidal"?Math.sin(b[Math.floor(T/2)]+T%2*Math.PI/2):0)}),h=l.map((w,E)=>Eh(w,c[E])),d=h,u=i.attention==="MLA",f={GQA:2,MQA:1}[i.attention]||4,m=i.architecture!=="Encoder"&&e&&JSON.stringify(e.cfg)===JSON.stringify(i)&&e.tokens.length===r.length-1&&e.tokens.every((w,E)=>r[E]===w)?e.tokens.length:0,x=i.architecture==="Encoder",g=i.architecture==="Encoder\u2013decoder"?m?e.encoder:Rh(i.source,{...i,architecture:"Encoder",mask:"Full",precision:"FP32",temperature:1,layout:"Dense"}):null,p=Hn(3,w=>{let E=(x?"source/":"")+w+"/",b=(D,z,k)=>jm(D,z,E+k,i),T=(D,z)=>i.position==="RoPE"?c8(D,z):D,A=e?.layers[w],C=Ym(r.length,u?4:f*8,i,m?A.store:null),R=d.map((D,z)=>{let k=z<m?A.cache[z].pre:ro(D,i.norm),O=z<m?A.cache[z].q0:Hn(4,J=>b(k.output,4,"Q"+J)),H=z<m&&!u?A.cache[z].k0:u?null:Hn(f,J=>b(k.output,4,"K"+J)),W=A?.cache[z]?.payload;z>=m&&(W=u?b(k.output,4,"latent"):[...H.flatMap(J=>T(J,z)),...Hn(f,J=>b(k.output,4,"V"+J)).flat()],Km(C,z,W));let{values:nt}=_0(C,z),ot=u?nt:null,st=u?Hn(f,J=>b(ot,4,"K"+J)):H;return{pre:k,payload:W,latent:ot,q0:O,k0:st,Q:O.map(J=>T(J,z)),K:Hn(f,J=>u?T(st[J],z):nt.slice(J*4,J*4+4)),V:Hn(f,J=>u?b(ot,4,"V"+J):nt.slice((f+J)*4,(f+J+1)*4))}}),P=g?m?A.memory:g.context.map(D=>({K:Hn(4,z=>b(D,4,"crossK"+z)),V:Hn(4,z=>b(D,4,"crossV"+z))})):null,L=R.map(({Q:D},z)=>{if(z<m){let mt=A.rows[z];return{...mt,heads:mt.heads.map(ne=>({...ne,scores:[...ne.scores,-1/0],weights:[...ne.weights,0]}))}}let k=D.map((mt,ne)=>{let V=Math.floor(ne*f/4),Pt=R.map(({K:Dt},wt)=>!x&&(wt>z||i.mask==="Window 4"&&z-wt>=4)?-1/0:Pn(mt,Dt[V])/2),Yt=oo(Pt),Vt=Hn(4,Dt=>Yt.reduce((wt,_t,Qt)=>wt+_t*R[Qt].V[V][Dt],0));return{group:V,scores:Pt,weights:Yt,value:Vt}}),O=b(k.flatMap(mt=>mt.value),16,"O"),H=Eh(d[z],O),W=H,nt=null;if(P){let mt=ro(H,i.norm),ne=Hn(4,Pt=>{let Yt=b(mt.output,4,"crossQ"+Pt),Vt=P.map(_t=>Pn(Yt,_t.K[Pt])/2),Dt=oo(Vt),wt=Hn(4,_t=>Dt.reduce((Qt,et,rt)=>Qt+et*P[rt].V[Pt][_t],0));return{q:Yt,scores:Vt,weights:Dt,value:wt}}),V=b(ne.flatMap(Pt=>Pt.value),16,"crossO");nt={pre:mt,heads:ne,update:V},W=Eh(H,V)}let ot=ro(W,i.norm),st=i.mlp==="MoE"?oo(b(ot.output,4,"router")):[1],J=st.indexOf(Math.max(...st)),B=b(ot.output,32,"gate"+J),Y=b(ot.output,32,"up"+J),at=B.map((mt,ne)=>mt/(1+Math.exp(-mt))*Y[ne]),ut=Ah(at,16,E+"down"+J,i),vt=ut.map(mt=>Pn(mt,at)*st[J]);return{heads:k,attention:O,selfResidual:H,cross:nt,residual:W,post:ot,routing:st,expert:J,gate:B,up:Y,product:at,downWeights:ut,down:vt,output:Eh(W,vt)}});return d=L.map(D=>D.output),{cache:R,rows:L,store:C,memory:P}});if(x)return{tokens:r,tokenCount:o,embeddings:l,offsets:c,input:h,cfg:i,layers:p,groups:f,reuse:m,context:d.map(w=>ro(w,i.norm).output)};let _=ro(d.at(-1),i.norm),y=Ah(_.output,a.length,"unembed",i),v=y.map(w=>Pn(w,_.output)),{ranking:M,probabilities:S}=S0({vocab:a,logits:v},i.temperature);return{tokens:r,tokenCount:o,encoder:g,embeddings:l,offsets:c,vocab:a,cfg:i,input:h,layers:p,final:_,unembedding:y,logits:v,probabilities:S,ranking:M,groups:f,reuse:m}}function S0({vocab:n,logits:t},e=1){if(!(e>0&&Number.isFinite(e)))throw RangeError("Invalid temperature");let i=oo(t.map(r=>r/e)),s=n.map((r,o)=>({token:r,p:i[o],logit:t[o]})).sort((r,o)=>o.p-r.p);return{probabilities:i,ranking:s}}function Ph(n,t=Math.random()){if(!Number.isFinite(t)||t<0||t>=1)throw RangeError("A draw must lie in [0, 1)");let e=n.ranking,i=0;for(let[s,r]of e.entries()){let o=s===e.length-1?1:Math.min(1,i+r.p);if(t<o)return{rank:s,...r,low:i,high:o,r:t,ranking:e};i=o}}function Ih(n,t=-1){let e=n.product.map((i,s)=>Math.abs(i*(n.downWeights[t]?.[s]??1)));return e.indexOf(Math.max(...e))}function Jm(n,t,e,i,s){let r=n.layers[t].cache[e],o=i==="Latent",a=!!r.latent&&(i==="K"||i==="V"),l=a?r.latent:r.pre.output,c=Math.floor(s/4),h=s%4,d=(n.cfg.architecture==="Encoder"?"source/":"")+t+"/",u=Ah(l,4,d+(o?"latent":i+c),n.cfg),f=u[h].map((M,S)=>l[S]*M),m=f.reduce((M,S)=>M+S,0),x=(i==="Q"||i==="K")&&n.cfg.position==="RoPE",g=x?ri(4,e)[Math.floor(h/2)]:null,p=x?Pn(l,u[h^1]):null,_=x?m*Math.cos(g)+(h%2?1:-1)*p*Math.sin(g):m,y=o||!a&&i!=="Q",v=o?r.latent[h]:r[i][c][h];return{input:l,weights:u[h],terms:f,direct:m,angle:g,mate:p,before:_,value:v,group:c,d:h,reconstructed:a,storage:y?n.cfg.precision:null}}var l8=new it("#3effdd"),h8=new it("#ff547f"),Bi=-14.37,Lh=.136,Dh=n=>Math.min(.65,4.8/n);function kh(n,t,e=0,i=Dh(n.tokens.length)){let s=i*.384,r=Math.max(1e-10,...n.embeddings.flat().map(Math.abs));return n.embeddings.map((o,a)=>{let l=t(a),c=(f,m)=>new F(Bi-.003,f+e,l+m),h=o.map((f,m)=>{let x=(3.5-m%8)*Lh,g=m<8?-1:1,p=c(x,g*.5*s);return{value:f,d:m,token:a,p,energy:Math.abs(f)/r,paint:f<0?h8:l8,box:new me().setFromCenterAndSize(p,new F(.006,.13,s*.96)),caption:n.tokens[a]+" \xB7 E"+(m+1)+" \xB7 "+f.toFixed(5),section:"Input",l:0,head:0,key:m}}),d=new me().setFromCenterAndSize(c(0,0),new F(.006,8*Lh,2*s));function u(f){let m=Math.floor((4*Lh-(f.y-e))/Lh),x=f.z<l?0:8;return m<0||m>=8?null:h[m+x]}return{center:l,span:i,pitch:s,cells:h,box:d,caption:"",resolve:u,y0:e}})}function Fh(n,t){let{center:e,span:i,pitch:s,cells:r,y0:o=0}=n,a=i*.5,l=Math.min(a*.38,.094),c=new it("#56e8d7"),h=(g,p,_)=>new F(g,p+o,_+e);function d(g,p){let _=.722-p,y=a-p,v=l-p*(2-Math.SQRT2);return[[_,y-v],[_-v,y],[-_+v,y],[-_,y-v],[-_,-y+v],[-_+v,-y],[_-v,-y],[_,-y+v]].map(([M,S])=>h(g,M,S))}let u=Math.min(.045,a*.16),m=[Bi,Bi+.073,-11.704,-11.63].map((g,p)=>d(g,p===0||p===3?u:0)),x=g=>[g.z-e,g.y-o];for(let g=0;g<3;g++){let p=m[g],_=m[g+1];for(let y=0;y<8;y++){let v=(y+1)%8,M=y%2===0||g!==1?8:y===1||y===5?5:4,S=[p[y],p[v],_[v],_[y]],w=S.map(E=>[E.x+13,M===4?E.z-e:E.y-o,a,M]);t(S,w,c)}}for(let g of[0,3]){let p=g===0?m[g].slice().reverse():m[g];t(p,p.map(_=>[...x(_),a,6]),c)}for(let{p:g,energy:p,paint:_}of r){let y=[[-1,-1],[-1,1],[1,1],[1,-1]];t(y.map(([v,M])=>new F(g.x,g.y+v*.061,g.z+M*s*.49)),y.map(([v,M])=>[M,v,p,7]),_)}}var w0=(...n)=>new F(...n);function la(n,t){return(n-(t-1)/2)*Math.min(.94,6/t)}function vf(n,t){let e=t<625;return{left:n>850&&t>540?168:46,right:n-48,top:e?t<472?67:112:n<=760?192:118,bottom:t-(t<472?142:e?186:207)}}function $m(n,t,e,i,s=!1){let{left:r,right:o,top:a,bottom:l}=vf(n,t),c=s?la(i,e):0,h=s?Dh(e)*.62:la(e-1,e)+Dh(e)*.5,d=s?w0(-1,.079,.081):w0(-1,.728,.277);d.normalize();let u=w0(0,1,0).cross(d).normalize(),f=d.clone().cross(u),m=w0(s?Bi:-13,0,c),x=-1/0,g=[];for(let S of[Bi-.009,s?Bi+.09:-11.63])for(let w of[-.725,.725])for(let E of[-h,h]){let b=w0(S,w,E+c).sub(m),T=b.dot(d);x=Math.max(x,T),g.push([b.dot(u),b.dot(f),T])}let p=.5*t/Math.tan(21*Math.PI/180);function _(S,w,E){let b=Math.max(...g.map(A=>A[S]+A[2]*(E/p))),T=Math.min(...g.map(A=>A[S]+A[2]*(w/p)));return{min:(b-T)*p/Math.max(E-w,32),center:A=>(b+T-(w+E)*A/p)*.5}}let y=_(0,r-n/2,o-n/2),v=_(1,t/2-l,t/2-a),M=Math.max(x+.7,y.min,v.min)*(s?1.026:1.041);return{position:m.addScaledVector(u,y.center(M)).addScaledVector(f,v.center(M)),offset:d.multiplyScalar(M)}}var dr={x:-10.904,y:1.812},_f="#54ffd8",Qm="#d09bff",t2=["#41e9fe","#69d4ff","#84b3ff","#bc9bff","#f392ec","#ff9eb2","#ffbe79","#faeb83"],T0=n=>n==="RoPE"?2:n==="Sinusoidal"?8:0,Mf=(n,t)=>t===2?n===0?.663:.351:.69-n*.079;function Sf(n,t,e){let i=ri(n,t)[e];return{theta:i,sin:Math.sin(i),cos:Math.cos(i)}}function bf(n,t,e,i,s=1,r=new F){let o=Mf(e,n),{cos:a,sin:l}=Sf(2*n,t*s,e);return r.set(dr.x+o*a,dr.y+o*l,i)}function e2(n,{path:t,box:e,led:i,orb:s,zone:r,glow:o}){let a=n.cfg.position,l=n.tokens.length,c=T0(a),{x:h,y:d}=dr,u=y=>la(y,l),f=y=>new F(h,d,y),m="#19283f",x="#3b5b7e",g="#6f9abf",p=(y,v,M,S)=>{t(w=>new F(h+v*Math.cos(2*Math.PI*w),d+v*Math.sin(2*Math.PI*w),y),48,M,S)};e(h,d,0,.076,.076,6.78,m);for(let y of[-1,1])e(h,d,3.34*y,.56,.574,.354,m),e(h,d,3.163*y,.435,.436,.095,x),i(h,d,3.103*y,.312,.316,.045,c?_f:g),p(y*3.134,.332,.029,g),p(y*3.191,.383,.016,x);let _=c===2?.08:.032;for(let y=0;y<l;y++){let v=f(u(y));if(s(h,d,u(y),c?.061:.087,c?g:x),c===2&&(p(u(y),.685,.013,x),p(u(y),.33,.01,m)),!c){r("Position",0,h,d,u(y),.242,.242,.23,0,y,n.tokens[y]+" \xB7 Position disabled");continue}for(let M=0;M<c;M++){let S=bf(c,y,M,u(y)),w=c===2?M===0?_f:Qm:t2[M],E=new it(w);if(s(S.x,S.y,S.z,_,w),c===2)t(P=>v.clone().lerp(S,P),1,.024,E.clone().multiplyScalar(.64)),o(S.x,S.y,S.z,.54,E);else{let P=bf(c,y,M,u(y)).lerp(v,.105);t(L=>P.clone().lerp(S,L),1,.015,E.clone().multiplyScalar(.39))}let b=ri(2*c,y)[M],T=n.tokens[y]+" \xB7 Pair "+(M+1)+" \xB7 "+b.toFixed(5)+" rad",A=c===2?.103:.039,C=new di(S,A),R=new F;r("Position",0,S.x,S.y,S.z,2*A,2*A,2*A,0,y,T,-1,{rotor:M},P=>P.intersectSphere(C,R)?R.distanceTo(P.origin):1/0)}}if(!(l<2))for(let y=0;y<c;y++){let v=c===2?y===0?_f:Qm:t2[y],M=c===2?.95:y<2?.74:.48,S=Math.max(3,Math.ceil(ri(2*c,l-1)[y]*11/(l-1)))*(l-1);t(w=>bf(c,(l-1)*w,y,u((l-1)*w)),S,c===2?.04:.019,new it(v).multiplyScalar(M))}}var E0=-10.75,A0=2.99,n2=new it("#54ffd8"),u8=new it("#d09bff"),d8=new it("#ff699a"),f8=new it("#8cdfff");function C0(n,t){let e=n>6?Math.ceil(n/2):n,i=Math.min(2.01,6.96/e),s=i*.44,r=Math.floor(t/e),o=i*(t%e-(Math.min(e,n-r*e)-1)/2),a=.51+s+r*(i+.28);return{x:o,y:a,r:s,pitch:i}}var wf=(n,t)=>n*(t?.39:.71),Tf=(n,t)=>n*(.43+.25*t);function i2({step:n,phase:t},e,i,s=0,r=0){let{slots:o,offsets:a,position:l}=e,c=T0(l),h=l==="RoPE";if(n.source||!c||t<=0||t>=1||n.section!==(h?"KV cache":"Position"))return s;let d=o.length,u=s*un,f=r>0;for(let m=n.skip;m<d;m++){let x=h?(m+1-n.skip)/(d-n.skip):1,g=Math.min(1,t/x),p=Math.max(0,Math.min(1,g*10,(1-t)*10,1-(t-x)*10));if(!p)continue;let _=f?C0(d,m):null,y=!h&&f;for(let v=0;v<(y?16:c);v++){let M=y?a[m][v]:m/1e4**(v/c),S=y?v*Math.PI/8:M,w=y?M<0?d8:n2:h?v?u8:n2:f8,E=y?.38:Math.min(.31,1.32/(.2+S));for(let b=0;b<Ke;b++){let T=b/(Ke-1),A=g-T*E;if(A<0)break;let C=y?S:A*S,R=f?h?wf(_.r,v):Tf(_.r,M)*A:Mf(v,c),P=R*Math.cos(C),L=R*Math.sin(C);f?(i[u++]=E0-(h?.193+v*.04:.182)*r,i[u++]=A0+(_.y+L)*r,i[u++]=(_.x+P)*r):(i[u++]=dr.x+P,i[u++]=dr.y+L,i[u++]=o[m].center);let D=h?.56:y?.29:.25,z=p*(1-.91*T)**2*(h?1.24:.57)*(f?r:1);i[u++]=-8,i[u++]=D*(1-.42*T),i[u++]=A,i[u++]=M,i[u++]=w.r*z,i[u++]=w.g*z,i[u++]=w.b*z,i[u++]=m,i[u++]=v,i[u++]=h?13:y?15:14}}}if(u>i.length)throw new Error("Position pulse capacity exceeded");return u/un}function s2(n,t,e,i){let{x:s,y:r,r:o,pitch:a}=C0(e,i),{top:l,bottom:c,left:h,right:d}=vf(n,t),u=t*.5/Math.tan(21*Math.PI/180),f=Math.max(.53,u*Math.max(a*.99/Math.max(32,d-h),(2*o+.29)/Math.max(32,c-l))*1.055),m=(d+h-n)*f/(2*u),x=(c+l-t)*f/(2*u);return{position:new F(E0,A0+r-.112+x,s-m),offset:new F(-f-.26,0,0)}}var Ef=.29,oi=12.02,Nh=6.14,as=n=>Ef*(n-7.5),Vi=(n,t)=>(n-(t-1)/2)*Nh/t;function Fs(n,t){let e=n.ranking[t],i=n.unembedding[n.vocab.indexOf(e.token)],s=n.final.output,r=i.map((h,d)=>h*s[d]),o=n.logits.map(h=>h/n.cfg.temperature),a=Math.max(...o),l=o.reduce((h,d)=>h+Math.exp(d-a),0),c=e.logit/n.cfg.temperature-a;return{item:e,weights:i,state:s,products:r,max:a,total:l,shifted:c,numerator:Math.exp(c)}}function r2(n){let t=n.ranking.length,e=Nh/t,i=16*Ef,s=new me().setFromCenterAndSize(new F(oi,0,0),new F(.028,i,Nh)),r=n.ranking.map((o,a)=>{let{item:l,products:c}=Fs(n,a);return c.map((h,d)=>({section:"Output",l:2,head:0,token:n.tokens.length-1,rank:a,key:{rank:a,channel:d},box:new me().setFromCenterAndSize(new F(oi,as(d),Vi(a,t)),new F(.026,.226,e*.82)),caption:l.token+" \xB7 C"+(d+1)+" \xB7 "+h.toFixed(5)}))});return{box:s,caption:"",resolve(o){let a=(o.z+Nh*.5)/e,l=(o.y+i*.5)/Ef,c=Math.floor(a),h=Math.floor(l);return Math.abs(a-c-.5)>.459||Math.abs(l-h-.5)>.459?null:r[c]?.[h]??null}}}function Uh(n){let t=n.ranking.length,e=n.ranking.map((s,r)=>Fs(n,r).products),i=Math.max(1e-12,...e.flat().map(Math.abs));return e.flatMap((s,r)=>s.map((o,a)=>{let l=Math.abs(o)/i;return{value:o,rank:r,d:a,y:as(a),z:Vi(r,t),fraction:l,threshold:Math.cos(Math.PI*l)}}))}var ha=8.56,fr=2.765,Af=n=>.322/Math.max(1e-10,...n.logits.map(Math.abs));function o2(n,t,e=null){let i=n>900||t<=680&&n>600||t<=460,s=t<=680,r=n>850&&!s?162:52,o=n-(i?n*.08+(s?n<=600?157:188:212):52),a=s?n<601&&t>460?130:78:n<761?188:116,l=t-(i?s?119:154:s?205:242),c=Math.min(Math.max(132,o-r)/7.82,Math.max(91,l-a)/6.82);if(e){let d=Math.min(202,Math.max(96,Math.min((o-r)/1.78,(l-a)/1.48))),u=t/(2*Math.tan(21*Math.PI/180)*d);return{target:[oi-.061,ha+as(e.channel)+(a+l-t)/2/d,Vi(e.rank,19)+(n-o-r)*.5/d],offset:[-u,.001,.001]}}let h=t/(2*Math.tan(21*Math.PI/180)*c);return{target:[oi,ha+.21+((a+l)/2-t/2)/c,(n/2-(o+r)/2)/c],offset:[-h,h*.064,h*.108]}}function a2(n,t,e){let{box:i,hit:s}=t,r="#132039",o="#344264",a="#bfddff",l="#ffd38c",c="#bc91ff",h="#60ffdc",d="#fdab4e",u="#b281ff";i(0,.13,-.119,7.24,6.14,.228,r),i(0,0,.003,6.22,4.692,.041,"#0b1427");for(let g of[-1,1]){i(g*3.63,.13,-.078,.137,6.18,.298,o),i(g*3.648,.13,.077,.029,5.83,.021,l,!0),i(0,.13+g*3.07,-.053,7.43,.086,.288,o),i(0,.13+g*3.077,.098,7.03,.014,.013,l,!0);for(let p of[-2.71,2.97])i(g*3.55,p,.067,.16,.42,.125,o),i(g*3.55,p,.138,.086,.177,.016,d,!0)}let f=(g,p,_)=>({section:"Output",rank:g,key:{rank:g,channel:p},head:0,l:2,token:n.tokens.length-1,caption:_}),m=Af(n);n.ranking.forEach((g,p)=>{let{products:_}=Fs(n,p),y=Vi(p,n.ranking.length);for(let[b,T]of _.entries())s(y,as(b),.305,.277,f(p,b,g.token+" \xB7 C"+(b+1)+" \xB7 "+T.toFixed(5)),.061,.048);let v=m*Math.abs(g.logit),M=g.logit>=0?d:u,S=fr+Math.sign(g.logit)*v*.5;i(y,fr,0,.296,.018,.09,a,!0),v>1e-4&&(i(y,S,.05,.177,v,.094,new it(M).multiplyScalar(.67),!0),i(y,2*S-fr,.061,.215,.034,.138,M,!0)),e(String(p+1),l,y,-2.522,.024,.258,.213);let w=_.map(Math.abs),E=f(p,w.indexOf(Math.max(...w)),g.token+" \xB7 Rank "+(p+1));s(y,2.767,.301,.676,E,.033,.23),s(y,-2.526,.305,.278,E,.016,.1)});let x=Math.max(...n.final.output.map(Math.abs),1e-10);n.final.output.forEach((g,p)=>{let _=as(p);e(String(p+1),l,-3.334,_,.023,.258,.213);let y=Math.abs(g)*.282/x;y>1e-4&&i(3.17+y*.5,_,.044,y,.12,.051,g<0?c:h,!0),s(-3.335,_,.306,.278,f(0,p,n.ranking[0].token+" \xB7 C"+(p+1)),.017,.1),s(3.306,_,.361,.278,f(0,p,"C"+(p+1)+" \xB7 state "+g.toFixed(5)),.04,.13)}),e("C",a,-3.335,2.752,.024,.269,.237),e("h",h,3.335,2.752,.024,.269,.237),e("RANK",l,-3.33,-2.526,.023,.38,.201),e("LOGITS",l,-2.09,-2.782,.024,1.04,.231),e("+ ADD",l,0,-2.782,.024,.956,.231),e("\u2212 SUBTRACT",c,2.08,-2.782,.024,1.62,.231)}function c2({fly:n,outline:t,inspect:e}){let i=p=>document.getElementById(p),s=i("wallToken"),r=i("wallChannel"),o=i("focusTerm"),a=i("inspectTerm"),l=null,c=!1,h=()=>({rank:Math.max(0,s.selectedIndex),channel:Math.max(0,r.selectedIndex)});function d(){return o2(innerWidth,innerHeight,c?h():null)}function u(p=!1,_=!1){if(!l)return;let{rank:y,channel:v}=h(),{item:M,weights:S,state:w,products:E}=Fs(l,y),b=S[v].toPrecision(4)+" \xD7 "+w[v].toPrecision(4)+" = "+E[v].toPrecision(4);a.textContent=E[v].toFixed(4)+" \u2197",a.title=b,a.setAttribute("aria-label","Inspect "+M.token+", channel "+(v+1)+", "+b),o.textContent=c?"Fit wall":"Zoom",o.setAttribute("aria-pressed",String(c)),o.setAttribute("aria-label",c?"Fit the projection wall":"Zoom on the selected term"),o.title=o.getAttribute("aria-label")+" \xB7 Z",t(y,v),p&&n(d(),_)}function f(p,_,y=c,v=!1){l&&(s.selectedIndex=Math.min(l.ranking.length-1,Math.max(0,p)),r.selectedIndex=Math.min(15,Math.max(0,_)),u(y,v))}function m(p){if(!p){c=!1,l=null;return}let _=!l,y=h();if((p!==l||s.options[0]?.label!==x(0,p.ranking[0]))&&s.replaceChildren(...p.ranking.map((v,M)=>new Option(x(M,v),v.token))),l=p,_){let v=Fs(p,y.rank).products.map(Math.abs);y.channel=v.indexOf(Math.max(...v))}f(y.rank,y.channel,!1)}function x(p,_){return p+1+" \xB7 "+_.token}r.replaceChildren(...Array.from({length:16},(p,_)=>new Option("C"+(_+1),String(_))));let g=()=>u(c);return s.onchange=r.onchange=g,a.onclick=()=>e(h()),o.onclick=()=>{c=!c,u(!0)},{load:m,pose:d,highlight(){if(l){let p=h();t(p.rank,p.channel)}},selected:h,refresh:u,link(){return{wall:h(),zoom:c}},remember(p){!l||p.rank<0||(c=p.zoom,f(p.rank,p.component,!0,!0))},match(p,_){let y=h();p>=0&&_>=0&&(p!==y.rank||_!==y.channel)?f(p,_):u()},step(p,_){let y=h();f(y.rank+p,y.channel+_)}}}var Gi=[["gate","Gate","#5eb4ff"],["up","Up","#ca80ff"],["product","SiLU \xD7 Up","#46efc1"],["down","Down","#ffae66"]],pr=(n,t)=>-9.6+7*n+3.87+.676*t;function l2(n,t){let e=t*8,i=t*16,s=-1;for(let r=i;r<16+t*16;r++){let o=Math.abs(n.downWeights[e][r]*n.product[r]);o>s&&(i=r,s=o)}return{index:i,out:e}}function h2(n,t,e){let i=[],s=[l2(n,0),l2(n,1)];return Gi.forEach(([r,o,a],l)=>{let c=n[r],h=c.length/2,d=Math.max(...c.map(Math.abs),1e-10);c.forEach((u,f)=>{let m=f<h?0:1,x=1-2*m,g=Math.abs(u)/d,p=.37+g*1.79,_=pr(t,l),y=(f%h-(h-1)/2)*(6.4/h),v=x>0?.935:-.56,M=v+x*p,S=l===3?.251:.233,{index:w,out:E}=s[m],b=l===3?f===E:f===w;i.push({l:t,b:l,d:f,x:_,y:(v+M)*.5,z:y,h:p,base:v,tip:M,side:x,w:S,depth:l===3?.304:.17,strength:g,value:u,token:e,tint:a,active:b,caption:o+" "+(f+1)+" \xB7 "+u.toFixed(4),key:b?{neuron:w,index:E}:l===3?32+f:f})})}),i}var Hi=8,zh=Array.from({length:Hi},(n,t)=>{let e=t*2*Math.PI/Hi;return[Math.cos(e),Math.sin(e)]}),Cf=Math.cos(Math.PI/Hi);function ua(n,{origin:t,direction:e}){let i=(t.x-n.x)/n.w,s=t.y-n.y,r=(t.z-n.z)/n.depth,o=e.x/n.w,a=e.z/n.depth,l=0,c=1/0;if(Math.abs(e.y)<1e-12){if(Math.abs(s)>.5*n.h)return 1/0}else{let h=-s/e.y,d=.5*n.h/Math.abs(e.y);l=Math.max(0,h-d),c=h+d}for(let[h,d]of zh){let u=Cf-h*i-d*r,f=h*o+d*a;if(Math.abs(f)<1e-12){if(u<0)return 1/0}else f>0?c=Math.min(c,u/f):l=Math.max(l,u/f);if(l>c)return 1/0}return l>0?l:1/0}function u2(n,t,e){let[i,s,r]=Gi[t],o=n[i],a=Math.max(1e-10,...o.map(Math.abs)),l=(t-1.5)*1.71;return o.map((c,h)=>{let d=Math.abs(c)/a,u=.34+2.42*d,f=.52;return{b:t,d:h,value:c,tint:r,strength:d,h:u,base:f,x:t===3?l:l+(h<16?-.314:.314),z:(h%16-7.5)*.35,y:f+u*.5,tip:f+u,side:1,w:t===3?.394:.246,depth:.165,active:h===e,caption:s+" "+(h+1)+" \xB7 "+c.toFixed(4)}})}function d2({flight:n,pause:t}){let e=x=>document.getElementById(x),i=e("clearView"),s=e("focusTray"),r=e("showControls"),o=e("fillScreen"),a=e("playView"),l=document.fullscreenEnabled&&document.documentElement.requestFullscreen,c=!1;o.hidden=!l;let h=()=>!s.hidden;function d(x,g){x.title=g,x.setAttribute("aria-label",g)}function u(x=!h(),g=!1){x!==h()&&(x&&(!document.querySelector("aside").hidden||e("snapshot").open)||(document.body.classList.toggle("clear",x),s.hidden=!x,e("tip").hidden=!0,g?e("world").focus({preventScroll:!0}):document.activeElement?.blur(),x||(c&&document.fullscreenElement===document.documentElement&&document.exitFullscreen().catch(()=>{}),c=!1)))}function f(){!l||!h()||(document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().then(()=>c=!0).catch(()=>{o.hidden=!0}))}document.addEventListener("fullscreenchange",()=>{let x=!!document.fullscreenElement;x||(c=!1),o.setAttribute("aria-pressed",String(x)),d(o,x?"Leave fullscreen":"Fullscreen")}),o.onclick=f,i.onclick=x=>u(!0,!x.detail),r.onclick=x=>u(!1,!x.detail),a.onclick=()=>{t(),a.blur()},e("flyView").onclick=()=>{n(),e("flyView").blur()};function m(x,g,p){if(!h())return;a.hidden!==!x&&(a.hidden=!x),x&&a.classList.contains("resume")!==g&&(a.classList.toggle("resume",g),d(a,g?"Resume playback":"Pause playback"));let _=e("flyView");_.classList.contains("on")!==p&&(_.classList.toggle("on",p),d(_,p?"Leave flight":"Fly through"))}return{active:h,toggle:u,status:m,key(x){if(x.target.matches("input,select,textarea")||x.metaKey||x.altKey||x.ctrlKey)return!1;let g=x.key.toLowerCase();return g==="h"||h()&&g==="escape"?(x.repeat||u(!h(),!0),x.preventDefault(),!0):g==="f"&&h()&&l?(x.repeat||f(),x.preventDefault(),!0):!1}}}var p8={Input:"#27ecd3",Position:"#66caff",Normalization:"#689eff",Attention:"#24ecdb",Encoder:"#589dff","KV cache":"#589dff","Cross-attention":"#fb83ad",Residual:"#f3af5f","Feed-forward":"#c895ff",Output:"#ffd775"};function f2(n,t){let e=u=>document.getElementById(u),i=e("stepBack"),s=e("stepAhead"),r=e("speed"),o=e("scrub");for(let u of[r,o])u.addEventListener("keydown",f=>{f.altKey||f.metaKey||f.ctrlKey||!["[","]"].includes(f.key)||(f.preventDefault(),t(f.key==="["?-1:1))});let a=e("steps"),l="http://www.w3.org/2000/svg";i.onclick=()=>t(-1),s.onclick=()=>t(1),r.onchange=()=>n(Number(r.value));let c,h;function d(u){c=u,h=null;let{steps:f,startAt:m,duration:x,prefill:g}=c,p=1e3/(x+g);a.replaceChildren();for(let[_,y]of f.entries()){let v=m(_)*p,M=m(_+1)*p-v,S=document.createElementNS(l,"rect");S.setAttribute("x",v),S.setAttribute("width",Math.max(1,M-Math.min(3,.14*M))),S.setAttribute("height",7),S.setAttribute("rx",1.8),S.setAttribute("fill",p8[y.section]||"#9bfafa"),a.append(S)}}return function(u,f){if(u!==c&&d(u),h===f)return;let m=c.steps.indexOf(f);if(m<0)return;h&&a.children[c.steps.indexOf(h)].classList.remove("selected"),a.children[m].classList.add("selected"),h=f;let x=m+1+" of "+c.steps.length+" \xB7 "+f.label;o.title=x,o.setAttribute("aria-valuetext",x),i.disabled=m===0,i.title=i.disabled?"Start of pass":c.steps[m-1].label+" \xB7 [",s.disabled=m===c.steps.length-1,s.title=s.disabled?"End of pass":c.steps[m+1].label+" \xB7 ]"}}function R0(n,t){let{step:e,phase:i}=n,{tokens:s,skip:r,source:o,section:a}=e;return o?0:a==="KV cache"&&t===e.layer?r+(s.length-r)*Math.max(0,Math.min(1,i)):e.x>=-9.6+t*7+.79?s.length:r}function Oh(n){let t=n.pageSize*n.pages.length;return{slots:t,depth:{32:.54,8:.31,4:.16}[n.bits],pitch:1.13/Math.max(6,t)}}function p2(n,t){let e=t.layers[n.step.layer].store,i=Math.floor(R0(n,n.step.layer));return i+"/"+t.tokens.length+" KV \xB7 "+t.reuse+" reused tokens \xB7 "+i*e.stride+"/"+e.bytes+" B"}function m2(n,t,e,i,s,r,o){let c=s-e-6,h=r-i-6;if(c<6||h<6)return null;let d=new Set([6,Math.floor(c)]),u=new Set([6,Math.floor(h)]),f=g=>d.add(Math.min(Math.floor(c),Math.max(6,Math.round(g)))),m=g=>u.add(Math.min(Math.floor(h),Math.max(6,Math.round(g))));for(let g of[0,.5,1])f(n-g*e),m(t-g*i);for(let g of o)f(Math.ceil(g.right+6)),f(Math.floor(g.left-e-6)),m(Math.ceil(g.bottom+6)),m(Math.floor(g.top-i-6));let x=(g,p,_)=>Math.max(0,p-g,g-p-_);for(let g of[40,19,8]){f(n+g),f(n-e-g),m(t+g),m(t-i-g);let p=null,_=1/0;for(let y of u){let v=o.filter(S=>y+i+6>S.top&&S.bottom+6>y),M=x(t,y,i);for(let S of d){if(v.some(C=>S+e+6>C.left&&C.right+6>S))continue;let w=x(n,S,e),E=w*w+M*M;if(E<g*g)continue;let b=S+e*.5-n,T=y+i*.5-t,A=E+.085*b*b+.035*T*T+Math.max(0,T)*1.5;A<_&&(p={left:S,top:y},_=A)}}if(p)return p}return null}function m8(n,t){if(!n)return null;let e=t.projectionMatrix.clone().multiply(t.matrixWorldInverse),{min:i,max:s}=n.clone().applyMatrix4(e);return i.z<-1||s.z>1?null:{left:innerWidth*(1+i.x)*.5,right:innerWidth*(1+s.x)*.5,top:innerHeight*(1-s.y)*.5,bottom:innerHeight*(1-i.y)*.5}}function g2(n,t){let e=!1,i,s,r,o;function a(){if(e=!1,n.hidden)return;let l=[];for(let f of document.querySelectorAll("header,#map,#hud,#camera,#mini,#narrator,#prediction,aside,footer,#gatebar,#headbar,#scorebar,#scoreRead,#scoreStep,#readout,#labels button,#twins button")){let m=f.getBoundingClientRect();m.width&&m.height&&getComputedStyle(f).visibility!=="hidden"&&l.push(m)}let c=n.getBoundingClientRect(),h=f=>m2(i,s,c.width,c.height,innerWidth,innerHeight,f),d=m8(r,t),u=d?h([...l,d])||!o&&h(l):h(l);n.style.visibility=u?"visible":"hidden",u&&(n.style.transform="translate3d("+u.left+"px,"+u.top+"px,0)")}return function(c,h,d,u,f=!1){if(!h){n.hidden=!0;return}n.textContent!==h&&(n.textContent=h),n.hidden=!1,n.toggleAttribute("data-tower",d),r=u,o=f,n.toggleAttribute("data-dial",o),i=c.clientX,s=c.clientY,e||(e=!0,requestAnimationFrame(a))}}var Ns={checkpoint:["Trained","Initial"],architecture:["Decoder","Encoder\u2013decoder"],attention:["MHA","GQA","MQA","MLA"],position:["RoPE","Sinusoidal","None"],norm:["RMSNorm","LayerNorm"],mlp:["SwiGLU","MoE"],mask:["Causal","Window 4"],layout:["Dense","Paged"],precision:["FP32","FP8","INT8","INT4"]},x2=["self","mlp","cross"],g8=[3,4,5,6,7,10],y2=["Auto","All queries","Last query"];function x8({record:n,stage:t,layer:e,bridge:i,cfg:s,projected:r,scoring:o,entrance:a,query:l}){return n?"node/"+n:t===1&&["tokens","zoom"].includes(a)?"flight/1/"+a:t===2&&l>=0?"flight/2/dial":o&&t===4?"flight/scores/"+(e+1):r&&t===8?"flight/8/logits":i?"flight/"+i+"/"+(e+1):t===0&&s.architecture===Ns.architecture[1]?"flight/dual":"flight/"+t+(g8.includes(t)?"/"+(e+1):"")}function v2(n,t=!1,e=!1){let{stage:i,bridge:s,cfg:r,record:o,head:a,query:l,key:c,component:h,scope:d,scale:u}=n,f=new URLSearchParams([["view","1"]]);for(let[m,x]of Object.entries(Ns))r[m]!==x[0]&&x.includes(r[m])&&f.set(m,r[m]);return r.temperature!==1&&f.set("temperature",r.temperature),u==="Linear"&&f.set("height","Linear"),d!=="Auto"&&y2.includes(d)&&f.set("beams",d),o||(n.projected&&n.wall&&(f.set("rank",n.wall.rank+1),f.set("c",n.wall.channel+1),n.zoom&&f.set("zoom","1")),(s||i===4)&&a>=0&&f.set("h",a+1),(s||n.scoring||i===1||i===2)&&l>=0&&f.set("q",l+1),(s||n.scoring)&&c>=0&&f.set("k",c+1),i===3&&((n.site===1||n.site===2&&r.architecture===Ns.architecture[1])&&f.set("site",x2[n.site]),l>=0&&f.set("q",l+1)),(i===1||i===3)&&h>=0&&f.set("c",h+1)),t&&(f.set("prompt",n.text),r.architecture===Ns.architecture[1]&&f.set("source",r.source)),e&&n.angle&&f.set("pose",n.angle.map(m=>Number(m.toFixed(5))).join(",")),"#"+x8(n)+"?"+f.toString()}function y8(n){if(!n||n.length>115)return null;let t=n.split(",");if(t.length!==6||t.some(s=>!/^[-+]?\d+(\.\d+)?$/.test(s)))return null;let e=t.map(Number),i=Math.hypot(...e.slice(3));return e.some(s=>!Number.isFinite(s)||Math.abs(s)>300)||i<.64998||i>139.001?null:e}function _2(n){let t=n.indexOf("?");if(t<0||n.length>16384)return null;let e=new URLSearchParams(n.slice(t+1));if(e.get("view")!=="1")return null;let i={};for(let[l,c]of Object.entries(Ns)){let h=e.get(l);i[l]=c.includes(h)?h:c[0]}let s=Number(e.get("temperature"));i.temperature=Number.isFinite(s)&&s>=.25&&s<=2.5?Math.round(s*20)/20:1;function r(l,c){let h=Number(e.get(l));return Number.isInteger(h)&&h>0&&h<=c?h-1:-1}let o=e.get("prompt"),a=e.get("source");return a!==null&&a.length<=180&&i.architecture===Ns.architecture[1]&&(i.source=a),{cfg:i,site:e.get("site")==="cross"&&i.architecture===Ns.architecture[0]?0:Math.max(0,x2.indexOf(e.get("site"))),head:r("h",4),query:r("q",16),key:r("k",16),component:Math.max(0,r("c",16)),rank:r("rank",19),zoom:e.get("zoom")==="1",scope:y2.includes(e.get("beams"))?e.get("beams"):"Auto",scale:e.get("height")==="Linear"?"Linear":"Root",angle:y8(e.get("pose")),text:o!==null&&o.length<=1024?o:null}}function b2(n){let t=u=>document.getElementById(u),e=t("snapshot"),i=t("snapshotUrl"),s=t("copyView"),r=t("withText"),o=t("withPose"),a=t("linkStatus"),l;function c(){let u=new URL(location.href);u.search="",u.hash=v2(l,r.checked,o.checked),i.value=u.href,s.textContent="Copy link",a.textContent=r.checked?"Anyone with this link can read the included text.":"No prompt or source text in this link."}r.onchange=c,o.onchange=c;function h(){e.close()}function d(){l=n(),o.checked=!1,o.disabled=!l.angle,r.checked=!1,r.disabled=l.text.length>1024,t("sourceNotice").textContent=r.disabled?"Prompt exceeds 1,024 characters":l.cfg.architecture==="Encoder\u2013decoder"?"Include prompt and source":"Include prompt",t("shareWhat").textContent=l.title,t("shareLimit").textContent="Includes the location and model settings. Playback and edits to the weights stay in this tab.",c(),e.showModal()}return t("share").onclick=d,t("exitShare").onclick=h,e.addEventListener("close",()=>{l=null,i.value="",r.checked=o.checked=!1}),e.addEventListener("click",u=>{if(u.target!==e)return;let f=e.getBoundingClientRect();(u.clientX<f.left||u.clientX>f.right||u.clientY<f.top||u.clientY>f.bottom)&&h()}),s.onclick=async()=>{let u=i.value;try{await navigator.clipboard.writeText(u),u===i.value&&(s.textContent="Copied")}catch{i.focus(),i.select(),a.textContent="Link selected. Copy it with the keyboard or the selection menu."}},i.onclick=()=>i.select(),{open:d,close:h}}function M2(n){let t=n.form,e=matchMedia("(max-width: 490px), (max-height: 460px) and (max-width: 720px)"),i=document.getElementById("loop"),s=n.closest("footer"),r=document.getElementById("fps"),o=document.getElementById("run"),a=()=>document.activeElement===n;function l(){if(!a())return;n.style.height="";let f=n.scrollHeight;f>n.clientHeight&&(n.style.height=Math.min(Math.max(66,innerHeight*.21),f)+"px")}function c(){e.matches?r.before(i):o.before(i),l()}function h(){n.style.height="",n.scrollTop=n.scrollHeight,n.scrollLeft=n.scrollWidth,n.classList.toggle("tail",n.scrollLeft>0||n.scrollTop>0)}e.addEventListener("change",c),c(),s.addEventListener("pointerdown",f=>{a()&&f.button===0&&f.target.closest("button")&&f.preventDefault()}),s.addEventListener("click",f=>{a()&&f.target.closest("button")&&n.blur()},!0),n.addEventListener("focus",l),n.addEventListener("input",l),n.addEventListener("blur",h),n.addEventListener("keydown",f=>{f.isComposing||f.keyCode===229||(f.key==="Escape"&&(f.preventDefault(),f.stopPropagation(),n.blur()),f.key==="Enter"&&!f.shiftKey&&(f.preventDefault(),n.blur(),t.requestSubmit()))});function d(){let f=window.visualViewport,m=f&&a()?Math.max(0,innerHeight-f.height-f.offsetTop):0;m>1?s.style.bottom=m+7+"px":s.style.removeProperty("bottom")}n.addEventListener("focus",d),n.addEventListener("blur",d),window.visualViewport?.addEventListener("resize",d),window.visualViewport?.addEventListener("scroll",d);let u=0;return new ResizeObserver(([f])=>{u!==f.contentRect.width&&(u=f.contentRect.width,a()?l():h())}).observe(t),{settle:h}}function Bh(n,t){let e=n/t<.94,i=Math.max(0,Math.min(1,(440-t)/120)),s=i*i*(3-2*i),r=(e?new F(-44,65,1.2):new F(-16.92+9.42*s,30+27.5*s,36)).normalize(),o=new F(-1,0,-5.2),a=[];function l(p,_,y,v,M,S){for(let w of[p,_])for(let E of[y,v])for(let b of[M,S])a.push(new F(w,E,b).sub(o))}l(-14.72,12.53,.34,7.05,-14.43,-7.51),l(-14.45,12.3,-4.41,.4,-14.03,-7.86),l(-9.41,7.75,1.1,8.35,-6.6,-4.13),l(-14.81,16.32,-4.41,3.25,-4.29,4.53),l(-11.85,10,3,6.4,-4.29,3.72),l(12.18,16.22,1.6,5.09,-3.16,3.16);let c=t>=461&&t<=740&&n<=760?t<=600?143:202:0,h=t<=460,d=c?c+22:e&&n>=840?.128*t+158:h?67:t<=620?132:n<840?Math.max(.12*t+151,193):n<1170?140:137,u=n<761?.02*t+104:.04*t+115,f=t-(h?96:u+(e&&t>620&&!c?54:0)),m=n>=1170?171:n>850?156:n<=600?32:58,x=n-(n<=760?43:Math.max(77,.03*n+45));return{envelope:a.map(p=>p.clone().add(o)),stripY:c,...Ls(o,a,r,n,t,{left:m,rightEdge:x,top:d,bottom:f},32)}}function S2(n,t){let e=document.getElementById("twins"),i=Array.from(e.querySelectorAll("button"));for(let h of i)h.onclick=()=>t(h.dataset.route);let s,r,o,a,l;function c(){let h=innerWidth,d=innerHeight,u=o,f=E=>{let b=E.project(n);return{x:(.5+b.x*.5)*h,y:(.5-b.y*.5)*d}};function m(E,b,T,A){let C=E.offsetWidth,R=E.offsetHeight;if(b=Math.round(b-C*.5),T=Math.round(T-R*.5),b<3||b+C>h-3||T<3||T+R>d-3||x.some(P=>b+C+4>P.left&&b-4<P.right&&T+R+4>P.top&&T-4<P.bottom)){E.hidden=!0;return}E.style.transform="translate3d("+b+"px,"+T+"px,0)",E.dataset.dir=A,x.push({left:b,right:b+C,top:T,bottom:T+R})}let x=["header","#hud","#map","#camera","#mini","footer"].map(E=>document.querySelector(E).getBoundingClientRect()),g=x.length,[p,_,y]=i;for(let E of i)E.hidden=!1;let v=u.map(E=>f(E.clone())),M=Math.min(...v.map(E=>E.y)),S=Math.max(...v.map(E=>E.y));function w(E){let b=1/0,T=y.offsetWidth*.5+7;for(let A of v){Math.abs(A.x-E)<=T&&(b=Math.min(b,A.y));for(let C of v)if(!(A.x>=C.x))for(let R of[E-T,E+T])R>A.x&&R<C.x&&(b=Math.min(b,A.y+(C.y-A.y)*(R-A.x)/(C.x-A.x)))}return b}if(a){let E=a,b=Math.min(126,h/2-45);m(p,h*.5-b,E,"none"),m(y,h*.5,E,"none"),m(_,h*.5+b,E,"none")}else if(h/d<.94){let E=f(new F(-1,3.2,-11)).x,b=f(new F(-1,0,0)).x;m(p,E,M-25,"down"),m(_,b,M-25,"down"),m(y,(E+b)*.5,S+28,"up")}else{let E=f(new F(-14.3,2.67,-11)),b=f(new F(-14.4,.2,0)),T=Math.min(...v.map(R=>R.x)),A=f(new F(-1,7,-5));m(p,T-62,E.y,"right"),m(_,T-62,b.y,"right");let C=A.x-.072*h;if(m(y,C,w(C)-25,"down"),p.hidden&&_.hidden&&d>=650){p.hidden=_.hidden=!1;let R=Math.max(...v.map(P=>P.x));m(p,R+62,E.y,"left"),m(_,R+62,b.y,"left")}}if(y.hidden&&d<465){y.hidden=!1;let E=Math.max(...v.map(b=>b.x));m(y,E+73,.331*d,"left")}if(i.some(E=>E.hidden)&&d>620){let E=M-24,[,b,T,A,C]=x,R=z=>z.bottom>E-22&&z.top<E+22,P=Math.max(12,R(b)?b.right+8:0,R(T)?T.right+8:0),L=Math.min(h-12,R(A)?A.left-8:h,R(C)?C.left-8:h),D=(P+L)/2;if(L-P>=320){x.length=g;for(let z of i)z.hidden=!1;m(p,D-115,E,"none"),m(y,D,E,"none"),m(_,D+115,E,"none")}}}return h=>{if(!h){e.hidden||(e.hidden=!0);return}let d=innerWidth+"x"+innerHeight;if(d!==s){s=d,l=!0;let{position:f,offset:m,envelope:x,stripY:g}=Bh(innerWidth,innerHeight);r=f.add(m),o=x,a=g}let u=n.position.distanceToSquared(r)<1e-5;e.hidden===u&&(e.hidden=!u),u&&l&&(l=!1,c())}}function cs(n,t,e="Root"){let i=t[n].p/t[0].p;return{x:12.55+1.036*Math.floor(n/5),z:[0,1.36,-1.36,2.72,-2.72][n%5],height:7.1*(e==="Linear"?i:Math.sqrt(i))}}function w2(n,t){let e=n/t<.76,i=e?Math.max(1.47,530/n):Math.max(1,770/t);return{target:[13.74,e?.09:.51,0],offset:[16.42,8.46,8.75].map(s=>s*i)}}var Vh=-2.37;function Hh({x:n,z:t},e,i,s){return s.set(12.025+(n-12.025)*i,-2.47+.33*Math.sin(Math.PI*i),e+(t-e)*i)}var Rf=(...n)=>new F(...n);function T2(n,t,e,i,s){let{stage:r,view:o,block:a}=e,l=innerWidth,c=innerHeight,h=l/c<.76,d=[];function u(w,E,b,T,A,C){for(let R of[w,E])for(let P of[b,T])for(let L of[A,C])d.push(Rf(R,P,L))}if(r===4&&!o){let w=Rf(-7.97+7*(a-1),.62+m0(h),0);d=hf(t.tokens.length,h).map(E=>E.add(w))}else o==="source"?u(-14.2,12.1,0,8,-14,-8):r===8?t.ranking.forEach((w,E)=>{let{x:b,z:T,height:A}=cs(E,t.ranking,t.heightScale);u(b-.46,b+.46,-2.88,A-2,T-.57,T+.57)}):d=n.subject();if(!d?.length)return;let f=new me().setFromPoints(d).getCenter(Rf());d.forEach(w=>w.sub(f));let m=document.getElementById("narrator").getBoundingClientRect(),x=m.left>l*.5,g=l>1100&&c>630,p=x?58:g?88:l>760?139:c<=630?69:150,_=x?c-14:m.top-14,y=x?14:g?180:l>760?57:20,v=x?m.left-16:l>760?l-74:l-20,M={left:y,rightEdge:v,top:Math.min(p,_-120),bottom:_};if(s){let w=l>600&&c<=630;l>760||w?(M.left=g?174:22,M.rightEdge=document.querySelector("aside").getBoundingClientRect().left-18,M.top=w?60:g?86:142,M.bottom=c-17):(M.left=15,M.rightEdge=l-15,M.top=60,M.bottom=c*.42-12)}let S=i.clone().normalize();return Ls(f,d,S,l,c,M,r===8?13:6.8)}var mr=n=>document.getElementById(n),v8=n=>(100*n).toFixed(2)+"%",da=M0.heldout,_8=`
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
<div id="benchmarks"><div><span>Mean loss</span><b>${da.initial.nll.toFixed(3)} \u2192 ${da.trained.nll.toFixed(3)}</b></div><div><span>Top choice correct</span><b>${da.initial.correct} \u2192 ${da.trained.correct} of ${da.targets}</b></div></div>
<p>The full decoder learned on ${M0.train.sentences} short sentences about machines, light, time and space. These results use ${da.sentences} separate sentences. Lower loss means the model assigned more probability to the correct next words, measured by mean negative log probability.</p>
<details><summary>Data and limitations</summary>
<p>This toy language has 20 known inputs and 19 possible outputs. \u201CIntelligence\u201D is input-only. Training ignores that target. Other inputs keep a fixed vector for each spelling.</p>
<p>During ${M0.steps} AdamW steps the decoder updated 8,304 parameters, including all three attention blocks, embeddings and output weights. The training loss used ${Math.round(100*M0.smoothing)}% label smoothing.</p>
<p>The scores above refer to the standard decoder with MHA, RoPE, RMSNorm, SwiGLU and temperature 1. Changing the settings reuses matching projections. Extra experts, routing, latent KV and the encoder and cross-attention blocks use their initial weights. You can train each output matrix further in this tab.</p>
</details></section>`;function E2(n,t,e,{change:i,example:s,inspect:r,highlight:o}){n("Compare weights",_8);let a=t.cfg.checkpoint==="Trained"?[e,t]:[t,e];for(let u of mr("bases").children){let f=u.textContent;u.setAttribute("aria-pressed",String(t.cfg.checkpoint===f)),u.onclick=()=>i(f)}mr("modelPrompt").textContent=t.tokens.join(" ");for(let u of mr("examples").children)u.onclick=()=>s(u.textContent);let l=t.tokens.filter(u=>!b0.includes(u.toLowerCase())).length,c=(t.encoder?"Encoder\u2013decoder \xB7 ":"")+t.cfg.attention+" \xB7 T "+t.cfg.temperature.toFixed(2),h=a.map(u=>u.lesson.steps);mr("basisInfo").textContent=c+(l?" \xB7 "+l+" unseen "+(l===1?"input":"inputs"):" \xB7 all inputs known")+(h.some(Boolean)?" \xB7 "+h.join(" / ")+" local updates":"");let d=t.vocab.map((u,f)=>({token:u,p:a.map(m=>m.probabilities[f]),peak:Math.max(...a.map(m=>m.probabilities[f]))})).sort((u,f)=>f.peak-u.peak);for(let{token:u,p:f}of d){let m=document.createElement("button");m.className="compareRow";let x=t.ranking.findIndex(g=>g.token===u);m.innerHTML="<span></span><span></span><span></span>",m.children[0].textContent=u,f.forEach((g,p)=>{let _=m.children[p+1];_.style.setProperty("--pct",100*g+"%"),_.textContent=v8(g),_.title=String(g)}),m.onmouseenter=()=>o(x),m.onmouseleave=()=>o(),m.onclick=()=>r(x),mr("odds").append(m)}mr("moreWords").onclick=()=>{let u=mr("odds").classList.toggle("expanded");mr("moreWords").textContent=u?"Top five \u2191":"All 19 words \u2193"}}var ls=(...n)=>new F(...n),{smoothstep:Pf}=_e,ao=2450,A2=3700;function b8({ranking:n,rank:t,count:e,loop:i,heightScale:s}){let{x:r,z:o,height:a}=cs(t,n,s),l=ls(r,a-1.916,o),c=Math.min(16,e+1),h=.5*(c-1)*Math.min(.94,6/c);return new rr(i?[l,ls(r,a-1.02,o),ls(13.48,5.38,3.61),ls(6.88,6.77,4.4),ls(-1.1,6.68,4.15),ls(-8.2,5.65,4.08),ls(-12.52,3.68,h+.48),ls(-13,1.134,h)]:[l,ls(r,a-1.17,o),ls(r,a-.54,o)])}function C2(n,t){let e={depthMap:t.depthMap,resolution:t.resolution,head:{value:0},alpha:{value:0},clock:t.clock},i=(f,m)=>new de({uniforms:e,depthTest:!1,depthWrite:!1,transparent:!0,blending:ii,vertexShader:f,fragmentShader:m}),s=i(`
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
  }`),o,a,l,c,h;function d(){l&&(n.remove(l,c),l.geometry.dispose(),c.geometry.dispose(),l=c=h=a=o=null)}function u(f){d(),o=f,a=b8(f),l=new xe(new Qa(a,f.loop?112:8,.037,6),s);let m=new ge,x=[],g=[],p=f.loop?608:54;for(let _=0;_<p;_++)x.push(...a.getPointAt(_/p).toArray()),g.push(_/p,_*.61803399%1,_*.821955%1);m.setAttribute("position",new se(x,3)),m.setAttribute("seed",new se(g,3)),c=new pi(m,r),l.frustumCulled=c.frustumCulled=!1,n.add(l,c),h={source:!1,focus:0,skip:0,tokens:[f.token],values:[yf(f.token,f.cfg)]}}return f=>{if(!f||f.elapsed>(f.loop?ao:A2))return d(),null;f!==o&&u(f);let m=f.elapsed/(f.loop?ao:A2),x=Pf(m,0,f.loop?1:.28),g=Pf(m,0,.075)*(f.loop?1:1-Pf(m,.77,1));return e.head.value=x,e.alpha.value=g,{step:h,sample:!0,pose:a.getPointAt(x),phase:m,fade:g}}}var Wi=n=>document.getElementById(n),If=n=>(100*n).toFixed(3)+"%";function R2(n,t,e){let{token:i,ranking:s,rank:r,r:o,low:a,high:l,temperature:c}=n;t("How the token was sampled",`
 <div id="sampleDetail">
 <div id="actualPick"></div>
 <p>Temperature <span id="usedTemperature"></span>. Each word occupies its share of the interval from zero to one. The random draw lands in exactly one band.</p>
 <div id="cdf"></div>
 <input type="range" min="0" step="any" max="0.9999999999999999" id="probe" aria-label="Explore a random draw"/>
 <output id="probeWord"></output>
 <p>Move the slider or select a row to test another draw. This leaves the generated text unchanged.</p>
 <div id="drawActions"><button id="originalDraw">Original draw</button><button id="resumeLoop" class="primary">\u25B6 Resume</button></div>
 <div id="bands"></div></div>`),Wi("actualPick").textContent="\u201C"+i+"\u201D \xB7 rank "+(r+1)+" \xB7 "+If(n.p),Wi("actualPick").title="Actual draw "+o+" in ["+a+", "+l+")",Wi("usedTemperature").textContent=String(c),Wi("resumeLoop").hidden=!e,e&&(Wi("resumeLoop").onclick=e);let h=Wi("cdf"),d=Wi("probe"),u=Wi("bands"),f=0;for(let[x,g]of s.entries()){let p=x===s.length-1?1:Math.min(1,f+g.p),_=f+(p-f)/2,y=document.createElement("span");y.style.width=g.p*100+"%",y.title=g.token+" \xB7 "+If(g.p),h.append(y);let v=document.createElement("button");v.title="["+f+", "+p+")",v.disabled=!(f<p),v.innerHTML="<span></span><span></span><span></span>",v.children[0].textContent=x+1+"  "+g.token,v.children[1].textContent=If(g.p),v.children[2].textContent="\u03A3 "+p.toFixed(6),v.onclick=()=>m(_),x===r&&v.classList.add("actual"),u.append(v),f=p}function m(x){d.value=x;let g=Ph(n,x);Wi("probeWord").textContent="r = "+x.toFixed(7)+" \u2192 "+g.token+`
[`+g.low.toFixed(7)+", "+g.high.toFixed(7)+")",Wi("probeWord").title=x+" in ["+g.low+", "+g.high+")",h.style.setProperty("--at",x*100+"%"),[...h.children].forEach((p,_)=>{p.classList.toggle("chosen",_===g.rank),u.children[_].setAttribute("aria-pressed",String(_===g.rank))})}d.oninput=()=>m(Math.min(1-Number.EPSILON/2,d.valueAsNumber)),Wi("originalDraw").onclick=()=>m(o),m(o)}var Lf=[3,4,5,6,7,10,"encoder","cross"],P2={1:[-12.89,.15,0,3.6,3.23,6.34],2:[-10.81,.38,0,.64,6.41,6.75],3:[-9.6,.48,0,.54,6.84,6.66],4:[-7.96,2.13,0,3.36,7.19,6.46],5:[-7.95,-2.24,2.5,3.43,2.54,2.83],6:[-6.4,.08,0,6.66,1.2,6.82],7:[-4.7,.03,0,2.96,8.34,6.48],8:[13.91,.67,0,4.16,7,6.88],9:[2.65,-3.1,4.08,4.88,1.94,1.46],10:[-3.5,-3.05,3.89,2.17,2.28,1.77],encoder:[-6.91,3.16,-11,6.51,5.72,6.39],cross:[-7.76,2.86,-5.3,3.22,5.83,5.42]};function M8(n,t){if(!P2[n])return null;let[e,i,s,...r]=P2[n];return{x:e+(Lf.includes(n)?7*t:0),y:i,z:s,size:r}}function L2(n,t){let e={tone:{value:new it},dimensions:{value:new F}},i=new de({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:ii,vertexShader:`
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
    }`}),s=new xe(new wn,i);return s.renderOrder=8,s.visible=!1,n.add(s),(r,o)=>{s.visible=!!r,r&&(s.position.set(r.x,r.y,r.z),s.scale.set(...r.size),e.tone.value.set(o),e.dimensions.value.copy(s.scale)),t.locate(r)}}var I2=n=>document.querySelector(n);function D2({stages:n,world:t,entries:e,current:i,block:s,dual:r,leave:o,visit:a,library:l}){let c=I2("#content"),h=n.map(([M,S,w],E)=>({stage:E,name:M,tone:w,count:e.filter(b=>b.stage===E).length}));h.push({name:"Encoder",stage:"encoder",tone:"#65ffe5"},{name:"Cross-attention",stage:"cross",tone:"#ffcb76"});let d=document.createElement("div");d.id="destinations";let u=Math.max(0,h.findIndex(M=>M.stage===i)),f=0,m=[],x=[];d.innerHTML='<div class="blockSwitch"><span>Block</span><div></div></div>';let g=d.querySelector(".blockSwitch div");for(let M=0;M<3;M++){let S=document.createElement("button");S.textContent=String(M+1),S.setAttribute("aria-label","Block "+(M+1)),S.onclick=()=>p(M),x.push(S),g.append(S)}function p(M){s=(M+3)%3,x.forEach((S,w)=>S.setAttribute("aria-pressed",String(w===s))),m.forEach(([S],w)=>{let{stage:E}=h[w];S.href="#flight/"+(r&&E===0?"dual":E)+(Lf.includes(E)?"/"+(s+1):"")}),_(u,f)}function _(M,S,w=!1){u=M,f=Math.max(0,Math.min(S,m[M].length-1));let E=m[u][f],{stage:b,tone:T}=h[u];I2("#heading").textContent="Flight map \xB7 "+e.length,d.querySelector(".blockSwitch span").textContent=Lf.includes(b)?"Block "+(s+1):"Block";for(let A of m)A[0].parentNode.classList.toggle("highlighted",A.includes(E));if(t.locate(M8(b,s),T),w){E.focus({preventScroll:!0});let A=c.closest("aside"),C=E.getBoundingClientRect(),R=A.getBoundingClientRect(),P=d.firstChild.getBoundingClientRect().bottom;C.top<P?A.scrollTop+=C.top-P-4:C.bottom>R.bottom-4&&(A.scrollTop+=C.bottom-R.bottom+8)}}function y(M,S){let w=(u+S+h.length)%h.length;_(w,Math.max(0,f+M),!0)}for(let[M,{name:S,stage:w,count:E,tone:b}]of h.entries()){if(w==="encoder"){let R=document.createElement("small");R.textContent="Encoder\u2013decoder",d.append(R)}let T=document.createElement("div");T.className="destination",T.style.setProperty("--tone",b);let A=document.createElement("a");A.textContent=S,A.setAttribute("aria-label","Fly to "+S),w===i&&A.setAttribute("aria-current","location"),A.dataset.place=w,A.onclick=R=>{R.ctrlKey||R.shiftKey||R.altKey||R.metaKey||(R.preventDefault(),a(A.hash))};let C=[A];if(E){let R=document.createElement("button");R.textContent=E,R.title="Browse "+E+" entries",R.setAttribute("aria-label","Browse "+E+" "+S+" entries"),R.onclick=()=>l(w),C.push(R)}C.forEach((R,P)=>{R.onfocus=()=>_(M,P),R.onpointerenter=L=>{L.pointerType!=="touch"&&_(M,P)},T.append(R)}),m.push(C),d.append(T)}c.replaceChildren(d),p(s);let v=()=>{let M=innerWidth/innerHeight,S=innerWidth<=760,w=(S?new F(-10,49,17):new F(-11,32,23)).multiplyScalar(S?Math.max(1,.66/M):Math.max(.91,1.67/M));r&&w.multiplyScalar(S?1.05:1.16),t.fly(new F(0,.22,r?-4.9:.61),w)};return v(),_(u,0,!0),{view:v,end(){t.locate(null),d.remove()},key(M){let S={ArrowDown:[0,1],ArrowUp:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]};if(S[M])return y(...S[M]),!0;if(M==="[")p(s-1);else if(M==="]")p(s+1);else return!1;return!0},pad(M){if(M(1)){o();return}(M(4)||M(5))&&p(s+(M(4)?-1:1)),(M(12)||M(13))&&y(0,M(12)?-1:1),(M(14)||M(15))&&y(M(14)?-1:1,0),M(0)&&m[u][f].click()}}}function Xi(n,t,e,i,s,r=-1){let o=n.encoder,a=(t?n:o).tokens,l=o.tokens,c=a[i]===void 0?a.length-1:i,h=(t?n:o).layers[e],d=h.rows[c],u=(t?d.cross:d).heads[s],f=t?h.memory:h.cache,m=t?s:u.group,x=t?u.q:h.cache[c].Q[s],{weights:g,scores:p,value:_}=u,y=g.indexOf(Math.max(...g)),v=l[r]===void 0?y:r,M=f[v].K[m],S=f[v].V[m],w=x.map((b,T)=>b*M[T]/Math.sqrt(x.length)),E=S.map(b=>b*g[v]);return{queries:a,keys:l,q:c,h:s,k:v,group:m,Q:x,K:M,V:S,weights:g,scores:p,value:_,scaled:w,contribution:E,layer:e,cross:t,best:y}}var Us=n=>Number(n.toPrecision(6)).toString(),k2=n=>document.getElementById(n),F2=`<details id="dotTerms" hidden>
  <summary>Trace projection</summary>
  <div class="dotMath"></div>
  <table><thead><tr><th>i</th><th>Input</th><th>Weight</th><th>Product</th></tr></thead>
  <tbody></tbody></table>
  <output id="factor" hidden></output>
</details>`;function N2(n,t,e,i,s){let r=n.source?t.encoder:t,o=Jm(r,n.layer,e,i,s),{d:a,group:l,angle:c,mate:h,direct:d,before:u,storage:f,value:m,input:x,weights:g,terms:p,reconstructed:_}=o,y=i==="Q"||_?"Head "+(l+1):i==="Latent"?"Latent":"KV group "+(l+1),v=k2("dotTerms"),M=i==="Latent"?y:y+" \xB7 "+i;v.querySelector("summary").textContent=M+" \xB7 C"+(s+1)+" \xB7 "+x.length+" products";let S=v.querySelector(".dotMath");S.replaceChildren();let w=A=>{let C=document.createElement("p");C.textContent=A,S.append(C)};w("Dot product of "+(_?"stored latent channels":"normalized inputs")+" and weight row "+(a+1)+" = "+Us(d)),c!==null&&(w("RoPE \xB7 \u03B8 = "+Us(c)+" rad at position "+e),w(Us(d)+" \xD7 cos \u03B8 "+(a%2?"+":"\u2212")+" ("+Us(h)+") \xD7 sin \u03B8 = "+Us(u))),f&&w(f+" write and read \xB7 "+Us(u)+" \u2192 "+Us(m)+" \xB7 \u0394 "+Us(m-u));let E=k2("factor");E.hidden=!0;let b=Math.max(1e-12,...p.map(Math.abs)),T=v.querySelector("tbody");T.replaceChildren();for(let[A,C]of p.entries()){let R=T.insertRow();for(let D of[A+1,x[A],g[A],C]){let z=R.insertCell();z.textContent=Us(D),z.title=D,z.dataset.exact=D}let P=R.lastElementChild,L=document.createElement("button");L.textContent=P.textContent,L.style.setProperty("--bar",100*Math.abs(C)/b+"%"),L.style.setProperty("--ink",C<0?"#ff529443":"#32ffee32"),L.setAttribute("aria-label","Show full calculation for product "+(A+1)+", "+C),L.setAttribute("aria-pressed","false"),L.setAttribute("aria-controls","factor"),L.onclick=()=>{let D=L.getAttribute("aria-pressed")==="true";for(let k of T.querySelectorAll('[aria-pressed="true"]'))k.setAttribute("aria-pressed","false");if(E.hidden=D,D)return;L.setAttribute("aria-pressed","true"),E.textContent="i = "+(A+1)+" \xB7 "+x[A]+" \xD7 "+g[A]+" = "+C;let z=L.getBoundingClientRect().bottom+8-E.getBoundingClientRect().top;z>0&&(v.closest("aside").scrollTop+=z)},P.replaceChildren(L)}return i!=="Q"&&!_&&i!=="Latent"?l*4/r.groups:l}var ai=n=>document.getElementById(n),S8=`<section id="signal">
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
${F2}
<p id="stepDescription"></p>
</section>`;function w8(n,t){return n.section==="Position"&&t.position==="None"?"No positional offset or rotation is applied.":n.section==="Position"?t.position==="RoPE"?"The input is unchanged here. RoPE rotates paired channels of Q and K in each attention block.":"Each channel adds its sinusoidal offset to the embedding.":n.label.endsWith("Weighted values")?"Each row is one head\u2019s weighted sum of value vectors. Read the four rows together for the input to the output projection.":n.label.includes("Q \xB7 ")?"Four projected queries, one per row. Select K or V to inspect the vectors read by attention.":n.label.includes("Residual")?n.readout.split(" \xB7 ")[0]+" addition.":n.label.endsWith("Attention")||n.section==="Cross-attention"?"The output projection combines the four heads. This is the update before residual addition.":n.section==="Feed-forward"?"Sixteen channels after the down projection, before residual addition.":n.label==="Logits"?"Dot products with the rows of the output matrix, in vocabulary order.":n.label==="Sampling"?"Softmax of the logits divided by temperature, in vocabulary order. Sampling draws from this distribution.":n.label.endsWith("norm")||n.label.endsWith("Norm")?t.norm+" output.":n.label.endsWith("Embedding")?t.checkpoint==="Initial"?"Each distinct spelling has an initial embedding. Known words ignore case.":"The decoder learned 20 word embeddings. Unseen tokens use the initial vector for that spelling.":"Normalized encoder output for cross-attention."}function Df(n,t,e,i,s=()=>{},r=0){n("Live tensor",S8,!0);let o=ai("packetLane"),a=r,l;ai("priorStep").onclick=()=>t(-1),ai("nextStep").onclick=()=>t(1),ai("resumeSignal").onclick=e;function c({step:h},d,u){if(h===l)return;let f=d.indexOf(h);l=h,ai("stepName").textContent=f+1+" / "+d.length+" \xB7 "+h.label,ai("priorStep").disabled=f===0,ai("nextStep").disabled=f===d.length-1;let m=Math.max(h.focus,h.skip);i=i>=m&&i<h.tokens.length?i:h.tokens.length-1,o.replaceChildren();for(let w=m;w<h.tokens.length;w++)o.add(new Option(w+1+" \xB7 "+h.tokens[w],w));o.value=i,o.disabled=o.length<2;let x=!!h.values.length,g=ai("flowCells");g.classList.toggle("vocabulary",!x);let p=h.source?u.encoder:u,_=h.label.includes("Q \xB7 "),y="Q",v=ai("roles");v.hidden=ai("dotTerms").hidden=!_,ai("dotTerms").open=!1,v.replaceChildren();let M=(x?" Mint is nonnegative. Pink is negative.":"")+(h.skip&&h.values.length>1?" "+h.skip+" cached tokens skipped.":"");if(_)for(let w of["Q","K","V",...p.cfg.attention==="MLA"?["Latent"]:[]]){let E=document.createElement("button");E.textContent=w,E.title={Q:"Queries",K:"Keys",V:"Values",Latent:"Compressed latent channels"}[w],E.onclick=()=>{y=w,S()},v.append(E)}function S(){for(let A of v.children)A.setAttribute("aria-pressed",String(y===A.textContent));let w=_&&p.layers[h.layer].cache[i],E=y==="Q"?w8(h,u.cfg):y==="Latent"?"These four stored channels reconstruct all keys and values for this token.":{K:"Keys",V:"Values"}[y]+" as read by attention. "+(w.latent?"Each row is one reconstructed head.":"One row for each stored KV group.");ai("stepDescription").textContent=E+M+(_?" Expand the products and select a bar for full precision.":"");let b=y==="Latent"?w.latent:y!=="Q"?w[y].flat():x?h.values[i-h.focus]:h.label==="Logits"?u.logits:u.probabilities;a>=b.length&&(a=0),g.replaceChildren();let T=A=>{a=A;for(let[P,L]of Array.from(g.children).entries())L.setAttribute("aria-pressed",String(P===A));ai("datum").textContent=(x?"C"+(A+1):u.vocab[A])+" = "+b[A];let C=_?N2(h,u,i,y,A):null,R=C===null?A:4*C+A%4;c.highlight=()=>s(h,i,R),c.highlight()};for(let[A,C]of b.entries()){let R=document.createElement("button"),P=x?"C"+(A+1):u.vocab[A];R.title=P+" = "+C,R.setAttribute("aria-label",R.title),R.dataset.value=C,R.textContent=x?C.toFixed(3):P+" "+C.toFixed(3),R.style.setProperty("--fill",C<0?"255 64 138":"31 255 209"),R.style.setProperty("--energy",.05+.26*Math.abs(Math.tanh(C))),R.onclick=()=>T(A),g.append(R)}T(a)}o.onchange=()=>{i=+o.value,S()},S()}return c}var P0={self:2.69,cross:3.15,mlp:6.22};function U2(n,t=n.tokens.length-1){let e=n.input[t],i=[];for(let[s,r]of n.layers.entries()){let a=function(l,c,h,d,u){let f=0;for(let x=1;x<d.length;x++)Math.abs(d[x])>Math.abs(d[f])&&(f=x);let m=Math.sqrt(d.reduce((x,g)=>x+g*g,0)/d.length);i.push({kind:l,l:s,token:t,name:c,color:h,channel:f,rms:m,at:-9.6+s*7+P0[l],before:e[f],update:d[f],after:u[f]}),e=u},o=r.rows[t];a("self","Self","#ffbb67",o.attention,o.selfResidual),o.cross&&a("cross","Cross","#ff7eaf",o.cross.update,o.residual),a("mlp","MLP","#bc8aff",o.down,o.output)}return i}function kf(n,t,e){let i=-12+24*n,s=(i+10.395)*Math.PI/3.5,r=Math.min(1,Math.max(0,(12-Math.abs(i))/1.42)),o=r*r*(3-2*r);return[i,.038+t*.134+.158*o*Math.sin(2*s),e*(2.5+o*(1.58-.47*Math.cos(2*s)))]}var z2=`
vec3 bypassPoint(float t,float lane,float side) {
 float x=-12.+24.*t, angle=(x+10.395)*1.795195802;
 float envelope=smoothstep(0.,1.42,12.-abs(x));
 return vec3(x,.038+lane*.134+.158*envelope*sin(angle),side*(2.5+envelope*(1.58-.47*cos(angle))));
}`;var O2=n=>n.map(t=>(100*t).toFixed(1)+"%").join("  "),I0=(n,t)=>n==="LayerNorm"?"\u03BC "+t.mean.toFixed(4)+" \xB7 \u03C3\xB2 "+t.variance.toFixed(4):"RMS "+t.rms.toFixed(4);function B2(n,t,e){let i=t.source?n.encoder:n,{stat:s}=os(i,t.layer,e,t.site);return["Self","MLP","Cross"][t.site]+" \xB7 T"+(e+1)+" \xB7 "+I0(n.cfg.norm,s)}function L0(n,t=!1){let e=t?n.encoder:n,{tokens:i,embeddings:s,layers:r,cfg:o}=e,a=[],l=(h,d,u,f,m,x=0,g=0)=>{a.push({x:h,label:(t?"Encoder \xB7 ":"")+d,section:u,values:f,readout:m,layer:x,focus:g,source:t,tokens:i,skip:e.reuse})},c=i.join("  \xB7  ");l(-13,"Embedding","Input",s,c),l(-11.24,"Position","Position",e.input,o.position+" \xB7 "+c);for(let[h,{cache:d,rows:u,store:f}]of r.entries()){let m=-9.6+7*h,x=(y,v,...M)=>l(m+y,"Block "+(h+1)+" \xB7 "+v,...M,h),g=u.at(-1),p=o.norm,_=y=>u.map(v=>v[y]);x(0,p,"Normalization",d.map(y=>y.pre.output),I0(p,d.at(-1).pre)),a.at(-1).site=0,x(.79,t?"Q \xB7 K \xB7 V":"Q \xB7 KV cache",t?"Encoder":"KV cache",d.map(y=>y.Q.flat()),t?"4 queries \xB7 "+e.groups+" KV groups":o.precision+" \xB7 "+f.bytes+" B \xB7 "+e.reuse+" reused tokens"),x(1.26,"Weighted values","Attention",u.map(y=>y.heads.flatMap(v=>v.value)),"Head 1 \xB7 "+O2(g.heads[0].weights)),a.at(-1).transfer=t?"encoder":"self",x(1.72,"Attention","Attention",_("attention"),"Output projection \xB7 C1 "+g.attention[0].toFixed(4)),x(P0.self,"Residual","Residual",_("selfResidual"),"After attention \xB7 C1 "+g.selfResidual[0].toFixed(4)),g.cross&&(x(2.805,p,"Normalization",u.map(y=>y.cross.pre.output),I0(p,g.cross.pre)),a.at(-1).site=2,x(2.92,"Cross-attention","Cross-attention",u.map(y=>y.cross.update),"Source \xB7 "+O2(g.cross.heads[0].weights)),a.at(-1).transfer="cross",x(P0.cross,"Residual","Residual",_("residual"),"After cross-attention \xB7 C1 "+g.residual[0].toFixed(4))),x(3.42,p,"Normalization",u.map(y=>y.post.output),I0(p,g.post)),a.at(-1).site=1,x(4.88,"Feed-forward","Feed-forward",_("down"),o.mlp+" \xB7 16 \u2192 32 \u2192 16"+(g.routing.length>1?" \xB7 Expert "+(g.expert+1):"")),x(P0.mlp,"Residual","Residual",_("output"),"After MLP \xB7 C1 "+g.output[0].toFixed(4))}if(t)l(11.3,"Source memory","Encoder",e.context,i.length+" normalized source vectors",2),a.at(-1).memory=!0;else{let h=e.ranking.slice(0,3).map(u=>u.token+" "+(100*u.p).toFixed(2)+"%").join(" \xB7 "),d=i.length-1;l(11.93,"Final norm","Output",[e.final.output],o.norm+" \xB7 "+I0(o.norm,e.final),2,d),l(13.46,"Logits","Output",[],h,2,d),l(14.87,"Sampling","Output",[],h,2,d)}return a}function E8(n,t){let e=n.length*Math.max(0,Math.min(1,t)),i=Math.min(n.length-1,Math.floor(e)),s=n[i],r=n[i+1]||s;return{step:s,x:s.x+(e-i)*(r.x-s.x),phase:e-i}}function V2(n,t){let e=t>8e3,i=n.encoder&&!n.reuse?e?t*30/27:3200:0,s=e?.17:0,r=e?4/30:0,o=e?18/30:1,a=L0(n),l=i?L0(n,!0):[],c=[...l,...a];function h(m){let x=m<i,g=x?(m/i-r)/o:((m-i)/t-s)/(1-s);return{...E8(x?l:a,g),elapsed:m,done:m>=i+t}}function d(m){return m<l.length?(r+m/l.length*o)*i:i+t*(s+(1-s)*(m-l.length)/a.length)}function u(m){return d(Math.min(c.length-1,Math.max(0,m))+.33)}function f(m){return m<=0?0:m>=c.length?t+i:m===l.length?i:d(m)}return{steps:c,trace:h,seek:u,startAt:f,prefill:i,duration:t}}var A8=[[-15.15,16.35,-4.32,-3.48,-4.13,4.13],[-14.35,-11.23,-2,.89,-3.14,3.18],[-11.76,9.66,-2.87,4.58,-4.22,-3.99],[-10.62,9.86,-3.68,3.54,3.9,4.64],[11.31,14.76,-3.77,3.84,-3.97,3.52],[11.7,16.12,3.2,5.1,-3.28,3.28],[-9.18,7.49,2.2,4.45,-2.93,2.93]],C8=A8.flatMap(([n,t,e,i,s,r])=>[n,t].flatMap(o=>[e,i].flatMap(a=>[s,r].map(l=>[o,a,l])))),R8=.5/Math.tan(21*Math.PI/180);function H2(n,t){let e=t*R8,i=t<=600,s=t<=740,r=(n*.5-(s?16:n*.0245+(n>850?139:36)))/e,o=(n*.5-(n<=760?n*.02+42:n*.03+52))/e,a=(t*.5-(i?131:s?184:n<=760?t*.12+99:t*.128+100))/e,l=(t*.5-(i?115:n<=760?124:160+t*.02))/e,c=Math.min(1,Math.max(0,(n/t-.433)/.467)),h=(12.2+49.45*c)*Math.PI/180,d=(45-22.71*c)*Math.PI/180,u=Math.cos(h),f=Math.sin(h),m=Math.cos(d),x=Math.sin(d),g=-1/0,p=1/0,_=-1/0,y=1/0;for(let[w,E,b]of C8){let T=u*w-f*b,A=f*w+u*b,C=x*T+m*E,R=m*T-x*E;g=Math.max(g,A-o*R),p=Math.min(p,A+r*R),_=Math.max(_,C-a*R),y=Math.min(y,C+l*R)}let v=Math.max((g-p)/(r+o),(_-y)/(a+l)),M=.5*(p+g+(r-o)*v),S=.5*(y+_+(l-a)*v);return{target:[f*M+u*x*S,m*S,u*M-f*x*S],offset:[-u*m*v,x*v,f*m*v]}}function D0(n,t){let e=n/t;if(t>=461&&n>=240&&e<.84)return H2(n,t);let i=e<.9,s=i&&t<=460?Math.max(1,.51/e,.52+364/t):Math.max(.84,1.46/e,.56+295/t),r=[-1.6,.02,0],o=(i&&t<=460?[-39.5,24.14,3.06]:[-16.35,14.1,30.29]).map(d=>s*d);if(t<461||n<240||e>=1.16)return{target:r,offset:o};let a=H2(n,t),l=(e-.84)/.32,c=l*l*(3-2*l),h=(d,u)=>d.map((f,m)=>f+(u[m]-f)*c);return{target:h(a.target,r),offset:h(a.offset,o)}}var yi=["Architecture","Embedding","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Training","Quantization"];function G2(n,t){return n==="architectures"?0:n==="cache"?5:t.family==="positional"?2:n==="attention"?4:["fp8","gptq","awq"].includes(t.slug)?10:{"embeddings-tokenization":1,normalization:3,"residual-depth":6,activations:7,"ffn-moe":7,inference:8,training:9}[t.family]}var P8=[[-12.68,-2.5,4.13,6],[-12.68,-1.45,4.13,5],[-11.42,3.43,-4.04,7],[-9.57,3.26,3.95,4,3],[-8,3.74,-4.04,6,3],[-8,-3.68,4.42,8,3],[-6.18,-1.04,3.95,3,3],[-4.6,3.86,-4.04,6,3],[14,-1.49,4.07,5],[2.65,-3.68,4.42,5],[10.5,-3.82,4,3]],I8={attention:"attention",techniques:"techniques",cache:"kv-cache",architectures:"architectures"};function L8(n){let t=yi.map(()=>0),e=[...t];for(let[i,s]of Object.entries(n))for(let r of s)e[G2(i,r)]++;return Object.entries(n).flatMap(([i,s])=>s.map(r=>{let o=G2(i,r),a=i+"-"+(r.slug||r.id),[l,c,h,d,u=1]=P8[o],f=t[o]++,m=Math.ceil(e[o]/u),x=Math.floor(f/m),g=f%m,p=h<0?-1:1,_=Math.min(m,e[o]-m*x),y=Math.ceil(_/d),v=[l+7*x+p*(g%d-(d-1)/2)*.38,c+.36*(y-1-Math.floor(g/d)),h];return{id:a,stage:o,bank:x,point:v,index:f,total:e[o],banks:u,side:p,rack:{center:[l+7*x,c+.18*(y-1),h],cols:d,rows:y},raw:r,search:(yi[o]+" "+i+" "+Object.values(r).join(" ")).toLowerCase()}}))}var D8={attention:120,techniques:76,cache:48,architectures:12};async function k8(n,t){for(let e=0;e<2;e++){let i=new AbortController,s=setTimeout(()=>i.abort(),6e3);try{let r=await fetch("./data/"+t+".json",{signal:i.signal,cache:e?"reload":"default"});if(!r.ok)throw Error(t+" returned HTTP "+r.status);let o=await r.json();if(!Array.isArray(o)||o.length!==D8[n]||o.some(a=>!a?.name||!(a.slug||a.id))||new Set(o.map(a=>String(a.slug||a.id))).size!==o.length)throw Error("Incomplete "+t+" catalog");return o}catch(r){if(e)throw r}finally{clearTimeout(s)}await new Promise(r=>setTimeout(r,240))}}async function W2(n=()=>{}){let t=0,e=!1;n(0);let i=await Promise.all(Object.entries(I8).map(async([r,o])=>{let a=await k8(r,o);return t+=a.length,e||n(t),[r,a]})).catch(r=>{throw e=!0,r}),s=L8(Object.fromEntries(i));if(s.length!==256||new Set(s.map(r=>r.id)).size!==256)throw Error("Incomplete atlas");return s}var fa=n=>document.querySelector(n),Gn=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),k0=n=>String(n).normalize("NFKD").toLowerCase().replace(/\p{M}+/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim(),Nf=n=>n.raw.slug||n.raw.id,Ff=n=>({architectures:"Architecture",attention:"Attention",techniques:"Technique",cache:"KV cache"})[n.id.split("-")[0]],X2={formula:"Formula",composition:"Component ratio",complexity:"Time and memory",stateNote:"KV state",shrinks:"What shrinks",claim:"Reported result",claimX:"Reported multiplier",phase:"Phase",training:"Training requirements",tradeoff:"Tradeoff",risk:"Risks",adopters:"Adopters",usedIn:"Used in",impl:"Implementations",kernelNote:"Kernel notes",role:"Role",exactness:"Exactness",maturity:"Maturity",pattern:"Attention pattern",status:"Status",aliases:"Also known as",tags:"Explore tags",verification:"Source verification",verified:"Verified in the catalog",prominence:"Prominence",inPost:"Included in the original post"},Gh=["#66e6db","#9daeff","#ffbd80","#f599be"];function F8(n){return'<div class="shares" aria-hidden="true">'+n.map((e,i)=>'<i style="flex:'+e.share+";background:"+Gh[i%Gh.length]+'"></i>').join("")+"</div>"+n.map((e,i)=>'<div class="portion" style="--c:'+Gh[i%Gh.length]+'"><span>'+Gn(e.label)+"</span><b>"+e.share+"</b></div>").join("")}function N8(n,t){return n==="composition"?F8(t):n==="formula"?'<code class="formula" role="math">'+Gn(t)+"</code>":n==="tags"||n==="aliases"?t.map(e=>'<button type="button" data-tag="'+Gn(e)+'">'+Gn(e)+"</button>").join(""):n==="claimX"?Gn(t)+"\xD7":typeof t=="boolean"?t?"Yes":"No":Gn(t)}function U8(n,t,e){if(!t)return 0;let{name:i,slug:s,terms:r,aliases:o,compact:a}=n;return s===t||i===t?500:o.includes(t)?450:a===t.replaceAll(" ","")?410:e.every(l=>r.includes(l))?(i.startsWith(t)?180:i.includes(t)?110:0)+(s.startsWith(t)?90:s.includes(t)?60:0)+(e.every(l=>i.includes(l))?35:0):-1}function z8(n,t){let e=n.raw,i=t.raw;return Nf(n)===Nf(t)?1e3:e.sourceUrl===i.sourceUrl?900:(e.tags||[]).filter(r=>i.tags?.includes(r)).length*16+(e.family===i.family?12:0)+(n.stage===t.stage?4:0)+(e.pattern&&e.pattern===i.pattern?5:0)}function Uf(n){return"#flight/"+n.stage+(n.banks>1?"/"+(n.bank+1):"")}function q2(n,t,{panel:e,close:i,highlight:s}){let r=yi.map((d,u)=>n.filter(f=>f.stage===u)),o=n.map(d=>{let u=d.raw,f=k0(u.name);return{entry:d,name:f,compact:f.replaceAll(" ",""),slug:k0(Nf(d)),aliases:(u.aliases||[]).map(k0),terms:k0(d.search+" "+JSON.stringify(u.composition||[]))}}),a=new Map(n.map(d=>[d.id,d]));function l(d){let u=yi[d.stage]+(Ff(d)===yi[d.stage]?"":" / "+Ff(d));return'<a class="result" style="--c:'+t[d.stage][2]+'" href="#node/'+d.id+'">'+Gn(d.raw.name)+"<small>"+Gn(u)+" \xB7 "+Gn(d.raw.family)+" \xB7 "+d.raw.year+"</small></a>"}function c(d=-1,u=""){i(),e("Search atlas",'<input type="search" id="query" placeholder="Name, formula, family\u2026" aria-label="Search entries" autocomplete="off" aria-controls="matches"><select id="district" aria-label="District"><option value="-1">All districts</option>'+yi.map((p,_)=>'<option value="'+_+'">'+p+" \xB7 "+r[_].length+"</option>").join("")+'</select><p id="total" aria-live="polite"></p><div id="matches"></div>');let f=fa("#query"),m=fa("#district"),x=fa("#matches");f.value=u,m.value=d;function g(){s(null);let p=k0(f.value),_=p.split(" "),y=o.filter(({entry:v})=>m.value==="-1"||v.stage===+m.value).map(v=>({e:v.entry,score:U8(v,p,_)})).filter(v=>v.score>=0).sort((v,M)=>M.score-v.score);x.innerHTML=y.map(({e:v})=>l(v)).join("")||'<p>No stations match these terms.</p><button id="resetFilter">Clear filters</button>',y.length||(fa("#resetFilter").onclick=()=>c()),fa("#total").textContent=y.length+" of "+n.length+" entries"}f.oninput=m.onchange=g,g(),f.focus(),u&&f.select(),f.onkeydown=p=>{p.key==="Enter"&&x.querySelector("a")?.click(),p.key==="ArrowDown"&&(p.preventDefault(),x.querySelector("a")?.focus())},x.onkeydown=p=>{if(!["ArrowDown","ArrowUp"].includes(p.key))return;p.preventDefault(),p.stopPropagation();let _=p.key==="ArrowDown"?p.target.nextElementSibling:p.target.previousElementSibling;_?_.focus():p.key==="ArrowUp"&&f.focus()},x.onfocusin=x.onpointerover=p=>{let _=p.target.closest("a");_&&s(a.get(_.hash.slice(6)))},x.onfocusout=x.onpointerleave=()=>s(null)}function h(d){let{raw:u,stage:f,bank:m,banks:x}=d,g=r[f],p=t[f][2],_=yi[f]+(x>1?" / Block "+(m+1):""),y=b=>"#node/"+g[(d.index+b+g.length)%g.length].id,v=Ff(d),M=(v===yi[f]?"":v+" \xB7 ")+u.family+" \xB7 "+u.year,S='<div class="neighbors"><a href="'+y(-1)+'" aria-label="Previous station">\u2190</a><span>'+(d.index+1)+" / "+g.length+'</span><a href="'+y(1)+'" aria-label="Next station">\u2192</a><button id="nearby">Browse '+yi[f]+"</button></div>",w=Object.keys(X2).filter(b=>u[b]!=null&&String(u[b])!=="").map(b=>"<dt>"+X2[b]+'</dt><dd data-field="'+b+'">'+N8(b,u[b])+"</dd>").join(""),E=n.filter(b=>b!==d).map(b=>({other:b,score:z8(d,b)})).filter(b=>b.score>0).sort((b,T)=>T.score-b.score).slice(0,3);e(_,'<article class="entry" style="--tone:'+p+'">'+S+'<div class="stamp">'+Gn(M)+"</div><h2>"+Gn(u.name)+'</h2><p class="intro">'+Gn(u.mechanism||u.tagline)+'</p><div id="nodeActions"><a class="button" href="'+Uf(d)+'">Fly to '+(f?t[f][0]:"stack")+" \u2197</a></div><dl>"+w+'</dl><a class="source" target="_blank" rel="noopener" href="'+Gn(u.sourceUrl)+'">'+Gn(u.sourceLabel)+' \u2197</a><h3>Related stations</h3><div id="related">'+E.map(({other:b})=>l(b)).join("")+'</div><details id="source-record"><summary>Original record</summary><pre>'+Gn(JSON.stringify(u))+"</pre></details></article>"),fa("#nearby").onclick=()=>c(f);for(let b of document.querySelectorAll("[data-tag]"))b.onclick=()=>c(-1,b.dataset.tag)}return{open:h,search:c}}function Y2(n,t,e){let{point:i,side:s,rack:r}=n,o=t<=760,a=o?10:t>=1210?190:18,l=o?t-10:t*.98-420,c=o?64:96,h=o?e*.42:e-(e<490?110:149),d=e/(2*Math.tan(21*Math.PI/180)),u=i[2]+s*.19,f=o||l-a<468||h-c<290,m=f?i:r.center,x=Math.min((l-a)/(.38*r.cols+.28),(h-c)/(.36*r.rows+.25)),g=f?Math.max(160,Math.min(278,e*.31)):Math.max(177,Math.min(290,x)),p=d/g,_=-.136+s*(i[0]-m[0])*.075,y=.102+(i[1]-m[1])*.06,[v,M,S,w]=[Math.sin(_),Math.cos(_),Math.sin(y),Math.cos(y)],E=(t-a-l)*.5/g,b=(c+h-e)*.5/g;return{target:[m[0]+s*(M*E-S*v*b),m[1]+w*b,u-s*(v*E+S*M*b)],offset:[s*v*w*p,S*p,s*M*w*p]}}function K2(n,t){let e=Math.max(...n);return e+Math.log(n.reduce((s,r)=>s+Math.exp(r-e),0))-Pn(n,t)}function O8(n,t,e=.1,i="SGD"){let s=n.final.output,r=i==="Smooth 0.1"?.1:0,o=n.vocab.map((x,g)=>r/n.vocab.length+(g===t?1-r:0)),a=oo(n.logits),l=a.map((x,g)=>x-o[g]),c=l.map(x=>s.map(g=>x*g)),h=Math.sqrt(c.reduce((x,g)=>x+Pn(g,g),0)),d=i==="Clip 1.0"&&h>1?1/h:1,u=n.unembedding.map((x,g)=>x.map((p,_)=>p-e*d*c[g][_])),f=u.map(x=>Pn(x,s)),m=oo(f);return{target:t,rate:e,method:i,labels:o,current:a,delta:l,gradient:c,magnitude:h,clip:d,weights:u,logits:f,next:m,before:K2(n.logits,o),after:K2(f,o)}}function Z2(){let n=new Map,t=new WeakMap,e={target:5,method:"SGD",rate:.1};function i(r){t.has(r)||t.set(r,r.unembedding);let{weights:o,steps:a}=n.get(r.cfg.checkpoint)??{weights:null,steps:0};return r.unembedding=o??t.get(r),r.logits=r.unembedding.map(l=>Pn(l,r.final.output)),Object.assign(r,S0(r,r.cfg.temperature)),r.lesson={...O8(r,e.target,e.rate,e.method),steps:a},r}function s(r,o){return o==="step"?n.set(r.cfg.checkpoint,{weights:r.lesson.weights,steps:r.lesson.steps+1}):o==="reset"?n.delete(r.cfg.checkpoint):e={...e,...o},i(r)}return{attach:i,change:s}}function Wh(n,t,e,i=!1){let{lesson:s}=t;n.replaceChildren();let r=(a,l,c,h,d=u=>u)=>{let u=document.createElement("select");u.setAttribute("aria-label",a),u.id=(i?"learn-":"train-")+l,c.forEach((f,m)=>u.add(new Option(d(f),m))),u.selectedIndex=h,u.onchange=()=>e({[l]:l==="target"?u.selectedIndex:c[u.selectedIndex]}),n.append(u)};if(r("Target word","target",t.vocab,s.target,a=>"\u2192 "+a),i){let a=["SGD","Smooth 0.1","Clip 1.0"];r("Update rule","method",a,a.indexOf(s.method));let l=[.01,.05,.1,.2];r("Learning rate","rate",l,l.indexOf(s.rate),c=>"\u03B7 "+c)}let o=(a,l)=>{let c=document.createElement("button");c.type="button",c.id=(i?"learn-":"train-")+a,c.textContent=l,a==="step"&&(c.className="teach"),a==="reset"&&(c.disabled=s.steps===0),c.onclick=()=>e(a),n.append(c)};o("step","Train \xD71"),o("reset","Reset")}function j2(n,t){let{target:e,labels:i,current:s,next:r,gradient:o,delta:a,method:l,steps:c,before:h,after:d,clip:u,magnitude:f,rate:m,weights:x}=n.lesson,g=_=>_.toFixed(5),p=_=>(100*_).toFixed(3)+"%";return"<dt>Step "+c+" \xB7 target \u201C"+n.vocab[e]+'\u201D</dt><dd id="loss">Loss '+g(h)+" \u2192 "+g(d)+"<br>Probability "+p(s[e])+" \u2192 "+p(r[e])+'</dd><dd id="trainingControls"></dd><dd>This previews one update to the output matrix at temperature 1. Train \xD71 applies it to future predictions in this tab. Reset restores this checkpoint. Reload clears your updates to both checkpoints.</dd><dt>Target logit gradient</dt><dd>p \u2212 y = '+g(s[e])+" \u2212 "+g(i[e])+" = "+g(a[e])+"</dd><dt>Cross-entropy \xB7 \u2212\u03A3 y log p</dt><dd>"+(l==="Smooth 0.1"?"Mix the target with 10% uniform probability. ":"")+"\u2016\u2207W\u2016 = "+g(f)+(l==="Clip 1.0"?" \xB7 clip factor "+g(u):"")+"<br>W\u2032 = W \u2212 "+m+" \xD7 "+g(u)+" \xD7 \u2207W</dd>"+t("Label distribution",i,e)+t("Current softmax",s,e)+t("\u2202L / \u2202logits",a,e)+t("Hidden state",n.final.output)+t("\u2202L / \u2202W \xB7 target row",o[e])+t("Current weights",n.unembedding[e])+t("Weights after step",x[e])+t("Next softmax",r,e)}var Xh=n=>new rr(n.map(t=>new F(...t)),!1,"catmullrom",.5),J2=Xh([[-22,10,19],[-22,7,13],[-21,6,8],[-19,4.9,5],[-17.3,3.2,3.1],[-15.3,1.7,1.3],[-13.2,1.06,.3],[-11.42,.6,.17],[-10,.41,.16],[-8.3,.397,.14],[-6.6,.395,.08],[-4.85,.396,.06],[-3.1,.399,.1],[-1.5,.4,.18],[-.82,.39,.67],[-.84,.39,2.2],[-.88,.52,4.46],[-.68,1.42,6.8],[.26,3.08,8.36],[1.42,5,9.03],[3.14,7,8.82],[5.05,8,8.1],[7.32,8,7.9],[9.87,7.6,8.33],[12.6,7.2,9.59],[15.2,6.6,10],[17.5,6.27,9.83],[19,6,9]]),$2=Xh([[-13,0,0],[-13,.05,0],[-13,.15,0],[-13,.3,0],[-12.8,.42,0],[-12,.44,0],[-10.4,.4,.1],[-8,.42,.14],[-6.1,.4,.14],[-4.4,.4,.18],[-3,.41,.18],[-1.7,.41,.21],[.13,.4,.15],[1.6,.4,.12],[2.3,.41,.15],[2.55,.43,.35],[2.36,.6,1],[2.15,.88,1.4],[2.17,1,1.6],[2.6,1.3,1.6],[3.9,1.38,1.38],[6,1.5,.73],[7.7,1.47,.36],[9.65,1.3,.15],[12,1.3,0],[13.6,1.32,0],[13.77,1.24,0],[13.8,1.18,0]]),B8=Xh([[-29,23,8],[-26,19,3],[-23,14,-1.5],[-20,10,-4.6],[-18,8.7,-6.12],[-16.27,9.12,-6.41],[-14.4,9.65,-6.35],[-12.77,10.1,-6.11],[-11.36,10.67,-6.27],[-9.9,10.96,-6.82],[-8.46,10.86,-7.65],[-6.98,10.28,-8.34],[-5.76,9.62,-8.98],[-4.45,9.37,-9.66],[-2.87,9.14,-10.17],[-1.11,9.22,-10.01],[.67,9.54,-9.42],[2.56,10.27,-8.65],[4.52,11.25,-7.11],[6.78,12.03,-5.91],[9.28,12.18,-4.63],[11.71,11.52,-3.72],[13.46,11.28,-2.02],[14.1,11.67,.8],[12.2,14.3,5.6],[7.34,17,11.65],[.04,18.4,17.26],[-8.43,17.96,21.35],[-15.61,16.12,23.2],[-20.15,13.19,22.14],...J2.points.map(n=>n.toArray())]),V8=Xh([[-9.6,2.7,-10],[-11.05,2.9,-10.5],[-12.2,3.12,-11],[-13.2,3.71,-11],[-12.7,4.07,-11],[-11.07,4.52,-11],[-9.17,4.91,-11],[-7.98,5.22,-11],[-6.8,5.25,-11],[-5.27,5.24,-11],[-3.66,5.25,-11],[-2.33,5.25,-11],[-1.23,5.26,-11],[-.26,5.26,-11],[1.05,5.26,-11],[2.8,5.28,-11],[4.27,5.29,-11],[5.29,5.31,-11],[6.21,5.36,-11],[7.66,5.82,-11],[9.36,6.87,-11],[10.76,7.29,-11],[11.23,7.37,-11],[10.51,6.73,-10.7],[7.7,5.16,-9.34],[4.35,3.97,-7.1],[.15,3.22,-5.4],[-4.56,2.42,-3.7],[-8.97,1.13,-1.77],[-12.12,.33,-.53],...$2.points.map(n=>n.toArray())]),H8=n=>n*n*(3-2*n);function Q2(n,t,e,i,s,r,o){let a=Math.min(1,Math.max(0,t/(e+i))),l=H8(Math.min(1,t*6/e)),c=(i?V8:$2).getPoint(a),h=(i?B8:J2).getPoint(a);if(i){let d=30*t/i,u=_e.smoothstep(d,0,3.65)*(1-_e.smoothstep(d,22,26)),f=Math.hypot(.83,.5*(.641+(s-1)*Math.min(.86,5/s))),m=_e.clamp(1-2*(o<465?119:177)/o,.3,.7),x=Math.tan(21*Math.PI/180),g=Math.max((f+.61)/(x*r)+1.17,(f+.18)/(x*m)+.64),p=h.distanceTo(c),_=g-p,y=.5*(_+Math.hypot(_,.84));h.sub(c).setLength(p+y*u).add(c)}if(l<1){let d=new Ni().setFromVector3(n.eye.clone().sub(n.center)),u=new Ni().setFromVector3(h.clone().sub(c)),f=-Math.PI/4,m=2*Math.PI;d.theta+=m*Math.round((f-d.theta)/m),c.lerp(n.center,1-l),h.setFromSphericalCoords(_e.lerp(d.radius,u.radius,l),_e.lerp(d.phi,u.phi,l),_e.lerp(d.theta,u.theta,l)).add(c)}return{to:c,eye:h}}function t3(n){let t,{camera:e,controls:i}=n;function s(){n.interrupt(),i.enableDamping=!1,i.update(),i.enableDamping=!0,t={eye:e.position.clone(),center:i.target.clone()}}function r(a,l,c,h){if(!t)return;let{to:d,eye:u}=Q2(t,a,l,c,h,e.aspect,innerHeight);i.target.copy(d),e.position.copy(u)}function o(){t=null}return{begin:s,update:r,end:o,active:()=>!!t}}var{atan2:Yh,PI:e3,abs:G8,max:qh,min:zf,sin:F0,cos:Of,hypot:W8}=Math,n3=({x:n,y:t,z:e})=>Yh(t,W8(n,e));function X8(n){if(n<=0)return 0;if(n>=1)return 1;let t=n>.5?1-n:n,e=t<1/3?.75*(t-F0(3*e3*t)/(3*e3)):1.5*t-.25;return n>.5?1-e:e}function i3(n,t,e,i,s){let r=t.clone(),o=e.clone(),a=n.clone(),l=a.clone().sub(r),c=i.clone(),h=Yh(l.x,l.z),d=Yh(i.x,i.z)-h,u=Yh(F0(d),Of(d)),f=n3(l),m=n3(c),x=l.length(),g=c.length(),p=r.distanceTo(o),_=F0(.5*G8(u)),y=qh(0,zf(1.34-qh(f,m),.21,p*.007+.128*_)),v=qh(0,zf(s-qh(x,g),5,p*.125+zf(x,g)*.115*_)),M=new F;return(S,w,E)=>{if(S<=0){E.copy(r),w.copy(a);return}if(S>=1){E.copy(o),w.copy(o).add(c);return}let b=X8(S),T=4*b*(1-b),A=h+u*b,C=f+(m-f)*b+y*T,R=x+(g-x)*b+v*T,P=Of(C)*R;M.set(F0(A)*P,F0(C)*R,Of(A)*P),E.lerpVectors(r,o,b),w.copy(E).add(M)}}var q8=new it("#ca98ff"),Y8=new it("#6cffe1"),gr=(...n)=>new F(...n),N0=gr();function s3(n,t){let{center:e,vertices:i,values:s,before:r,after:o,key:a}=n,l=i[1].clone().sub(i[0]).multiplyScalar(.21),c=i[3].clone().sub(i[0]).multiplyScalar(.3975),h=e.clone().sub(l).addScaledVector(t,.009),d=h.clone().addScaledVector(c,s[0][2]),u=e.clone().add(l).addScaledVector(t,.009),f=u.clone().addScaledVector(c,s[0][3]-12);return{a:h,b:d,c:u,d:f,before:r,after:o,channel:a.channel,arch:t.clone().multiplyScalar(.088)}}function r3(n,t,e,i){let{input:s,stat:r,site:o}=os(n,t,e,i),a=1.44/Math.max(1,...s.map(Math.abs),...r.output.map(Math.abs)),l=s.map((c,h)=>{let d=(h-7.5)*.403,u=r.output[h],f=gr(-.24,1.87,d-.077),m=gr(-.24,1.87+c*a,d-.077),x=gr(-.24,1.87,d+.077),g=gr(-.24,1.87+u*a,d+.077);return{a:f,b:m,c:x,d:g,before:c,after:u,channel:h,arch:gr(-.38,0,0)}});return{layer:t,token:e,site:o,tracks:l,origin:gr(rs(t),io,0),scale:a}}function K8({a:n,b:t,c:e,d:i,arch:s},r,o=gr()){if(r<=.28)return o.lerpVectors(n,t,r/.28);if(r>=.72)return o.lerpVectors(e,i,(r-.72)/.28);let a=(r-.28)/.44;return o.lerpVectors(t,e,a).addScaledVector(s,4*a*(1-a))}function o3({step:n,phase:t},e,i,s,r){if(n.section!=="Normalization"||t<=0||t>=1)return 0;let o=s>0&&!n.source&&i&&i.layer===n.layer&&i.site===n.site,a=o?i.tracks:e[n.layer][n.site],l=o?i.token:n.tokens.length-1;if(!a||l<n.skip)return 0;let c=0;for(let h of a){let d=h.channel,u=t*1.06-.004*d;if(u<=0||u>=1)continue;let f=Math.min(1,u*16,(1-u)*17)*(o?s:.744);for(let m=0;m<Ke;m++){let x=m/(Ke-1),g=u-x*.094;if(g<0)break;let p=g<.5;K8(h,g,N0),o&&N0.multiplyScalar(s).add(i.origin);let _=p?q8:Y8,y=p?h.before:h.after,v=f*(.63+.72*Math.min(1,Math.abs(y)))*(1-.87*x)**2;r[c++]=N0.x,r[c++]=N0.y,r[c++]=N0.z,r[c++]=-8,r[c++]=(o?.54:.136)*(1-.4*x),r[c++]=g,r[c++]=y,r[c++]=_.r*v,r[c++]=_.g*v,r[c++]=_.b*v,r[c++]=l,r[c++]=d,r[c++]=p?21:22}}if(c>r.length)throw new Error("Normalization pulse capacity exceeded");return c/un}var Z8=new it("#72e3ff"),co={y:3.602,z:-11,scale:.891,mlp:3.25},Bf=n=>({x:rs(n)+1.675,y:.112,z:-5.56,scale:.595}),zs=(...n)=>new F(...n);function j8(n,t,e,i=!1){let s=i?n.encoder:n,r=s.tokens.length-1,{input:o,stat:a}=os(s,t,r,e),l=e===2&&!i,c=l?Bf(t):i?co:{y:0,z:0,scale:1},{y:h,z:d,scale:u}=c,f=l?"x":"z",m=.202*u,x=Math.max(1,...o.map(Math.abs),...a.output.map(Math.abs)),g=l?c.x:i&&e===1?rs(t)+co.mlp:rs(t,e),p=(y,v,M)=>l?zs(M,v,-y):zs(y,v,M),_=[];for(let y of[-1,1,0]){let v=y===0,M=v?p(1,0,0):zs(0,1,0),S=v?zs(0,1,0):p(y,0,0),w=v?"y":l?"z":"x",E=M.clone().cross(S),b=p(y*.194*u,(v?3.116:2.92)*u,0).add(zs(g,h,d));for(let T of[-1,1]){let A=b.clone();A[f]+=T*1.955*u;let C=(v?.126:.129)*u,R=8*m,P=new me().setFromCenterAndSize(A,l?v?zs(R,0,2*C):zs(R,2*C,0):v?zs(2*C,0,R):zs(0,2*C,R)),L=Array.from({length:8},(D,z)=>{let k=T<0?z:z+8,O=A.clone();O[f]+=m*(z-3.5);let H=o[k],W=a.output[k],nt=[],ot=[];for(let[st,J]of[[-1,-1],[1,-1],[1,1],[-1,1]])nt.push(O.clone().addScaledVector(E,st*.5*m).addScaledVector(M,J*C)),ot.push([st,J,H/x,12+W/x]);return{center:O,vertices:nt,values:ot,before:H,after:W,caption:(i?"Encoder \xB7 ":"")+ss[e]+" \xB7 C"+(k+1)+" \xB7 "+H.toFixed(4)+" \u2192 "+W.toFixed(4),section:i?"Encoder norm":"Normalization",token:i?n.tokens.length-1:r,l:t,head:0,key:i?{site:e,channel:k,query:r}:{site:e,channel:k}}});_.push({lamps:L,box:P,normal:S,caption:"",contact(D){return D.direction.dot(S)>=0?1/0:(A[w]-D.origin[w])/D.direction[w]},resolve(D){return L[Math.min(7,Math.max(0,Math.floor((D[f]-P.min[f])/m)))]}})}}return _}function Kh(n,t,e,i,s=!1){let r=[[],[]];n.encoder&&!s&&r.push([]);for(let o of r.keys())for(let a of j8(n,t,o,s)){for(let l of a.lamps)e(l.vertices,l.values,Z8),r[o].push(s3(l,a.normal));i.push(a)}return r}function a3(n){return new de({uniforms:{brightness:{value:.019},density:{value:n.density},atmosphere:{value:n.color}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`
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
  }`})}function c3(n,t){n(-10.144,dr.y,0,.002,1.938,6.65,new it(-1,0,0),t)}var J8=new it("#76ffd8"),Vf=new it("#ae7aff"),l3=new it("#ffac44"),$8=new it("#ffd171");function h3(n){let t=n.final.output,e=Math.max(1e-10,...t.map(Math.abs)),i=Af(n);return{state:t.map((s,r)=>({d:r,y:as(r),value:s,energy:Math.abs(s)/e})),tiles:Uh(n),ports:n.ranking.map(({logit:s,p:r},o)=>({xz:cs(o,n.ranking,n.heightScale),port:Vi(o,n.ranking.length),top:fr+i*s,logit:s,weight:Math.abs(s)*i/.322,p:r,fraction:r/n.ranking[0].p}))}}var hs=new F;function u3({step:n,phase:t},e,i,s=0){if(n.source||n.section!=="Output")return 0;let r=s>0,o=oi-(r?.148*s:0),a=0;function l(y,v,M,S,w,E,b,T,A,C,R,P,L){if(!C)return;let D=Math.sqrt(C),z=P*D*(1-.79*S)**2;i[a++]=y,i[a++]=v,i[a++]=M,i[a++]=-8,i[a++]=L*(1-.39*S)*(.57+.43*D),i[a++]=w,i[a++]=A,i[a++]=R.r*z,i[a++]=R.g*z,i[a++]=R.b*z,i[a++]=E,i[a++]=b,i[a++]=T}let{state:c,tiles:h,ports:d}=e,u=n.label==="Final norm",f=n.label==="Logits",m=f&&t<.66,x=m?t/.66:f?(t-.66)/.34:t,g=Math.max(0,Math.min(1,12*x,12*(1-x))),p=r?ha:0,_=r?s:1;for(let y=0;y<Ke;y++){let v=y/(Ke-1),M=x-v*(m?.076:.146);if(M<0)break;if(u)for(let{d:S,y:w,value:E,energy:b}of c)l(o,p+w*_,(3.17+.282*b)*(1-2*M)*_,v,M,-1,S,4,E,b,E<0?Vf:J8,1.28*g,.589);else if(m)for(let{rank:S,d:w,y:E,z:b,fraction:T,value:A}of h){let C=r?fr:-2.47,R=.73*g*(1-.91*M*M);l(o,p+(E+(C-E)*M)*_,b*_,v,M,S,w,5,A,T,A<0?Vf:l3,R,.344)}else if(f||n.label==="Sampling")for(let S=0;S<d.length;S++){let{xz:w,port:E,top:b,logit:T,weight:A,p:C,fraction:R}=d[S];f?(r?hs.set(o,p+_*(fr+(b-fr)*M),E*_):Hh(w,E,M,hs),l(hs.x,hs.y,hs.z,v,M,S,-1,6,T,A,T<0?Vf:l3,1.61*g,.643)):(r?hs.set(o,p-2.52*_,(E+.136*(2*M-1))*_):hs.set(w.x+.375,Vh+w.height*M,w.z),l(hs.x,hs.y,hs.z,v,M,S,-1,7,C,R,$8,1.57*g,.777))}}if(a>i.length)throw new Error("Output pulse capacity exceeded");return a/un}function d3(n){return/SwiftShader|llvmpipe|softpipe/i.test(n)?"software":/^(Apple GPU|Generic GPU|WebKit WebGL|WebGL)$/i.test(n)?"generic":"hardware"}function f3(n){let t=n.getParameter(n.RENDERER);if(t&&t!=="WebKit WebGL")return d3(t);let e=n.getExtension("WEBGL_debug_renderer_info");return e?d3(n.getParameter(e.UNMASKED_RENDERER_WEBGL)):"hardware"}function p3(){let n=null,t=0,e=0,i=0,s=0,r=1/0,o=()=>{t=e=i=s=0,r=1/0};return(a,l)=>{let c=n===null?0:a-n;if(n=l?a:null,!l||c<3||c>500)return o(),!1;if(s=Math.max(s,c),r=Math.min(r,c),i+=c,t++,c>23&&e++,t<12)return!1;let h=i/t>20.5&&e>=4&&(s>39||s-r>6);return o(),h}}var lo=(...n)=>new F(...n);function ci(n,t,e=0,i=0){return(s,r=lo())=>(r.copy(n).lerp(t,s),r.y+=e*4*s*(1-s),i&&(r.z+=i*Math.sin(s*Math.PI)),r)}var m3=n=>n/(1+Math.exp(-n));function Kn(n,t,e,i,s,r=0,o){return{b:n.b,d:n.d,value:t,tint:new it(n.tint),point:e,start:i,end:s,kind:r,active:n.active,key:n.key,caption:o??n.caption,energy:Math.sqrt(Math.tanh(Math.abs(t)))}}function g3(n,t,e){let i=n.routing.length>1,s=[];if(i){let r=n.expert,o=n.routing[r];for(let a of[0,1]){let l=ci(lo(pr(t,r),3.59,3.322),lo(pr(t,a),.984,3.322),0,.19);s.push(Kn({b:a,d:r,tint:"#ffc15f",active:!0,key:-1},o,l,0,.167,3,"Expert "+(r+1)+" \xB7 "+(100*o).toFixed(2)+"%"))}}for(let r of e){let{x:o,base:a,tip:l,z:c,w:h,b:d}=r,u=(x,g=lo())=>{let p=(d<2?x:1-x)*1.1;return g.set(o-.96*h*Math.min(1,Math.max(0,11-10*p)),a+(l-a)*Math.min(p,1),c)},[f,m]=d<2?[i?.167:0,.332]:d===2?[.519,.7]:[.822,1];s.push(Kn(r,r.value,u,f,m))}for(let r of[1,-1]){let o=e.filter(x=>x.active&&x.side===r),a=r>0?3.285:-2.787,l=o.map(x=>lo(x.x,a,x.z));o.forEach((x,g)=>{let p=lo(x.x,x.tip,x.z);s.push(Kn(x,x.value,g<2?ci(p,l[g]):ci(l[g],p),g<2?.332:g===2?.493:.786,g<2?.389:g===2?.519:.822,1))});let[c,h,d,u]=o,f=d.value*n.downWeights[u.d][d.d]*n.routing[n.expert],m="N"+(d.d+1)+" \u2192 C"+(u.d+1)+" \xB7 ";s.push(Kn(c,m3(c.value),ci(l[0],l[2],r>0?.423:-.104),.389,.493,2,"SiLU \xB7 "+m3(c.value).toFixed(4))),s.push(Kn(h,h.value,ci(l[1],l[2],r>0?.161:-.045),.389,.493,2)),s.push(Kn(d,f,ci(l[2],l[3],r>0?.35:-.11),.57,.786,2,m+f.toFixed(4)))}return s}var Zh=lo();function x3(n,t,e,i){let{step:s,phase:r}=n;if(s.source&&!i||s.section!=="Feed-forward"||s.skip>=s.tokens.length)return 0;let o=0,a=s.source?i:t;for(let{start:l,end:c,b:h,d,kind:u,value:f,point:m,tint:x,energy:g,active:p}of a[s.layer]){let _=(r-l)/(c-l);if(_<0||_>=1||g===0)continue;let y=u!==0||p,v=y?.196:.145;for(let M=0;M<Ke;M++){let S=M/(Ke-1),w=_-S*v;if(w<0)break;m(w,Zh);let E=Math.min(1,_*10,(1-_)*10),b=(y?1.37:.638)*g*E*(1-.81*S)**2;e[o++]=Zh.x,e[o++]=Zh.y,e[o++]=Zh.z,e[o++]=-8,e[o++]=(y?.78:.425)*(1-.345*S)*(.63+.37*g),e[o++]=w,e[o++]=f,e[o++]=x.r*b,e[o++]=x.g*b,e[o++]=x.b*b,e[o++]=h,e[o++]=d,e[o++]=u}}if(o>e.length)throw new Error("Feed-forward pulse capacity exceeded");return o/un}function v3(){return new de({vertexShader:`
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
 }`})}var y3=Array.from({length:Hi},(n,t)=>{let e=(t-.5)*Math.PI*2/Hi;return[Math.cos(e),Math.sin(e)]});function jh(n,t,e){let i=[],s=[],r=[],o=[],a=[],l=[],c=[];for(let{x:d,y:u,z:f,h:m,w:x,depth:g,side:p,strength:_,tint:y,value:v,active:M}of n){let S=new it(y),w=[],E=i.length/3,b=u-.5*m,T=u+.5*m,A=(R,P,L,D,z,k)=>{i.push(d+x*R,u+m*L*.5,f+P*g),a.push(S.r,S.g,S.b),o.push(_,v<0?1:0,+M,k),r.push(...D),s.push(...z)},C=l.length;for(let R=0;R<=Hi;R++){let[P,L]=y3[R%Hi],D=new F(P/x,0,L/g).normalize().toArray();for(let k of[-1,1])A(P,L,k,D,[R,k===p?m:0],m);if(R===Hi)break;let z=E+2*R;if(l.push(z,z+1,z+2,z+2,z+1,z+3),e){let k=zh[R][0]/x,O=zh[R][1]/g;w.push([k,O,Cf-.063*Math.hypot(k,O)])}}for(let R of[-1,1]){let P=i.length/3;for(let[L,D]of y3)A(L,D,R,[0,R,0],[L,D],-1);for(let L=1;L<Hi-1;L++)R>0?l.push(P,P+L+1,P+L):l.push(P,P+L,P+L+1)}e&&c.push({x:d,z:f,bottom:b,top:T,end:w,start:C,bounds:new me(new F(d-x,b,f-g),new F(d+x,T,f+g))})}let h=new ge;for(let[d,u,f]of[["position",i,3],["normal",r,3],["charge",o,4],["pigment",a,3],["uv",s,2]])h.setAttribute(d,new se(u,f));if(h.setIndex(l),e){let d=h.index.setUsage(ns),u=d.array;e.push((f,m)=>{let x=0;for(let{start:g,end:p,x:_,z:y,top:v,bottom:M,bounds:S}of c){if(!f.intersectsBox(S))continue;let w=g;for(let[b,T,A]of p){if((m.x-_)*b+(m.z-y)*T>=A)for(let C=0;C<6;C++)u[x++]=l[w+C];w+=6}let E=(Hi-2)*3;if(m.y<M+.064)for(let b=0;b<E;b++)u[x++]=l[w+b];if(m.y>v-.064)for(let b=0;b<E;b++)u[x++]=l[w+E+b]}h.setDrawRange(0,x),x&&(d.clearUpdateRanges(),d.addUpdateRange(0,x),d.needsUpdate=!0)})}return new xe(h,t)}function _3(n,t,e,{all:i=[],pipes:s,box:r,led:o,plaque:a,zone:l,glow:c,path:h,seed:d}){for(let[u,{rows:f}]of n.layers.entries()){let m=f.length-1,x=f[m],g=h2(x,u,m);i.push(...g);let p="#14243e",_="#2e4063";Gi.forEach(([,y,v],M)=>{let S=pr(u,M);for(let E of[-1,1])r(S,E>0?.764:-.488,0,.563,E>0?.342:.136,6.45,_),o(S,E>0?.637:-.456,0,.584,.032,6.51,v);let w=M===2?"SiLU\xD7U":y.toUpperCase();r(S,.832,3.28,.634,.303,.145,p),a(w,v,S,.832,3.354,.619,.202),c(S,1.36,1.69,2.77,v),c(S,-1.26,-1.63,2.31,v),l("Feed-forward",u,S,.832,3.3,.634,.3,.16,0,m,y)});for(let y of g){let{x:v,y:M,z:S,h:w,side:E,depth:b,w:T,base:A,strength:C,tint:R,key:P,caption:L,active:D}=y;l("Feed-forward",u,v,M,S,2*T,w,2*b,0,m,L,-1,P,z=>ua(y,z)),(D||C>.34)&&d(v-T,A,S,-9,w*E,.29+.17*C,R)}s[u]=g3(x,u,g);for(let{kind:y,point:v,tint:M,key:S,caption:w,b:E}of s[u]){if(!y)continue;let b={section:"Feed-forward",l:u,head:0,token:m,key:S,caption:w},T=[0,1,16,18][y];if(h(v,T,[0,.032,.027,.024][y],M,null,b),y===1){let A=v(E<2?1:0);o(A.x,A.y,A.z,.145,.113,.144,M)}}x.routing.length>1&&x.routing.forEach((y,v)=>{let M=pr(u,v),S=3.39,w=v===x.expert,E=w?"#ffc15f":"#667196",b=.21+1.55*y,T=3.62+b*.5;r(M,T,S,.57,b,.47,_),o(M,T,S+.245,.43,b,.016,E),o(M,T+b*.5,S,.5,.068,.43,E),a("E"+(v+1),E,M,3.492,3.63,.51,.23),r(M,3.49,S,.57,.245,.469,p),l("Feed-forward",u,M,T,S,.587,b+.078,.49,0,m,"Expert "+(v+1)+(w?" \xB7 routed":"")+" \xB7 "+(y*100).toFixed(2)+"%")}),l("Feed-forward",u,pr(u,1.5),0,0,2.672,1.1,6.51,0,m,x.routing.length===1?"SwiGLU":"Expert "+(x.expert+1))}return jh(i,t,e)}function b3(n,t){let e=[],i=[],s=[],r=[],o=new pe,a=new F,l=new it,c=n.geometry.attributes,h=[];for(let x=0;x<c.position.count;x+=3)h.push(new F().fromBufferAttribute(c.normal,x));let d=h[0].dot(a.fromBufferAttribute(c.position,0));for(let x=0;x<t;x++){n.getMatrixAt(x,o),n.getColorAt(x,l);let g=new me;for(let p=0;p<c.position.count;p++)a.fromBufferAttribute(c.position,p).applyMatrix4(o),e.push(a.x,a.y,a.z),g.expandByPoint(a),s.push(...h[Math.floor(p/3)].toArray()),i.push(l.r,l.g,l.b);r.push({bounds:g,center:new F().setFromMatrixPosition(o)})}function u(x,g,p){let _=x.length/3;x.push(...e),g.push(...i);let y=new Float32Array(x.length);y.set(s,3*_);for(let v=0;v<e.length/3;v++)p.push(_+v);return{normalData:y,clip:(v,M,S,w)=>m(v,M,S,w,_)}}let f=new F;function m(x,g,p,_,y){for(let{center:v,bounds:M}of r){if(x.intersectsBox(M)){f.subVectors(g,v);for(let S=0;S<h.length;S++){if(f.dot(h[S])<d-.085)continue;let w=y+3*S;p[_++]=w,p[_++]=w+1,p[_++]=w+2}}y+=c.position.count}return _}return{append:u}}var Hf="#101d36",Gf="#3a5478";function M3(n,{box:t,led:e,path:i,seed:s,zone:r}){let o=["#1da8ed","#3fe7ff","#a8ffef","#20ecc4"],a=U2(n).map(h=>({...h,section:"Residual",key:h.channel,head:0,caption:h.name+" add \xB7 C"+(h.channel+1)+" \xB7 \u0394 "+h.update.toFixed(4)})),c={segments:Array.from({length:169},(h,d)=>{let u=-12+24*d/168,f=a.find(m=>m.at>=u)??a.at(-1);return{...f,caption:"Skip to "+f.name+" \xB7 C"+(f.channel+1)}})};for(let h of[-1,1]){for(let[d,u]of o.entries()){i(m=>new F(...kf(m,d,h)),168,d===2?.051:.034,new it(u).multiplyScalar(d===2?.85:.73),null,c);for(let m=0;m<6;m++){let x=(m+.05*d+.3*h)/6;for(let g=0;g<=7;g++)s(x,d,h,4,g/7,.126,u)}}for(let{l:d,token:u,kind:f,at:m,channel:x,caption:g,rms:p,color:_}of a){let v=kf((m+12)/24,1.5,h)[2],M=v+h*.2,S=n.encoder&&f!=="mlp"?.344:.448,w=h*3.32,E=f==="cross"?1:-1,b=.237+E*.554;t(m-.56,b,h*2.98,.25,.174,.865,Hf),t(m-.56,b,w,.287,.226,.217,Gf),e(m-.56,b,w+h*.115,.162,.059,.024,_),i(T=>{let A=T*T*(3-2*T);return new F(m-.56*(1-A),b-E*.18*T*T*T,w+(v-w)*(2*T-T*T))},12,.064,_,null,{section:"Residual",l:d,token:u,caption:g,head:0,key:x}),s(m,h,v,-6,E,.86,_),t(m,.237,v,S,.798,.358,Hf);for(let T of[-1,1])t(m,.237+T*.351,v,S+.052,.118,.457,Gf),e(m,.237+T*.351,M+h*.033,S*.81,.036,.018,_);t(m,.237,M,S-.01,.47,.052,Gf),t(m,.237,M+h*.036,S-.05,.398,.035,Hf);for(let[T,A]of[[.235,.05],[.05,.264]])e(m,.237,M+h*.062,T,A,.011,_);s(m,.237,M+h*.076,-5,p,0,_),r("Residual",d,m,.237,M,S+.04,.8,.39,0,u,g,-1,x)}}}function S3(){return new de({vertexShader:`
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
 }`})}function w3(n,t,e,i,s,r){let o=Math.min(1.65,e)*(i==="Performance"?.8:1),a=Math.max(1,n*t),l=i==="Cinematic"?8294400:i==="Performance"?11e5:s?161e4:27e5,c=Math.floor(r/1.55)/Math.max(1,n,t);return Math.min(o,Math.sqrt(l/a),c)}function T3(){let n=0,t=0,e=0,i=0,s=1,r=1;function o(){n=t=e=0}function a(c){return o(),i=0,r=s=c,r}function l(c,h,d){return!h||c<3||c>500?(i>=105&&(r=Math.min(s,r+(d?.045:.095)),i=0),o(),r):(n++,e=d&&c>=48?e+1:0,c>22?(t+=c>40?2:1,i=Math.max(0,i-20)):i++,(n>=21||e>=6)&&(t>=4&&(r=Math.max(d?.435:.57,r*(t>=9?.82:.9)),i=0),o()),r)}return{observe:l,reset:a}}function E3(n){let t=n.index.setUsage(ns),e=t.array,i=e.slice(),s=n.getAttribute("position"),r=new F,o=new F,a=new F,l=[];for(let c=0;c<i.length;){let h=c+3;for(;h<i.length&&i[h]===i[c];)h+=3;let d=new me;for(let m=c;m<h;m++)d.expandByPoint(a.fromBufferAttribute(s,i[m]));r.fromBufferAttribute(s,i[c]),o.fromBufferAttribute(s,i[c+1]).sub(r),a.fromBufferAttribute(s,i[c+2]).sub(r);let u=o.clone().cross(a).normalize(),f=u.dot(r)-.16;l.push({bounds:d,center:d.getCenter(new F),normal:u,offset:f,i:c,j:h}),c=h}return(c,h)=>{let d=0;for(let u of l)if(!(u.normal.dot(h)<u.offset-87e-5*h.distanceToSquared(u.center)||!c.intersectsBox(u.bounds)))for(let f=u.i;f<u.j;f++)e[d++]=i[f];n.setDrawRange(0,d),d&&(t.clearUpdateRanges(),t.addUpdateRange(0,d),t.needsUpdate=!0)}}function A3(){let n=new de({vertexShader:`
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
  }`}),t,e,i,s,r;function o(){t=[],e=[],i=[],s=[],r=[]}function a(h,d,u=0,f=0,m=1,x=!1){let g=new it(d).toArray(),p=t.length,_=[[-.191,-.134],[-.191,.134],[-.132,.193],[.132,.193],[.191,.134],[.191,-.134],[.132,-.193],[-.132,-.193]];function y(T,A){let C=2.92+T,R=3.45+T,P=.627+T*(2-Math.SQRT2);return[[C,R-P],[C-P,R],[-C+P,R],[-C,R-P],[-C,-R+P],[-C+P,-R],[C-P,-R],[C,-R+P]][A%8]}for(let T=0;T<8;T++){let[A,C]=y(0,T),[R,P]=y(0,T+1),L=Math.hypot(R-A,P-C),D=(P-C)/L,z=-(R-A)/L;for(let k=0;k<_.length;k++){let O=_[k],H=_[(k+1)%_.length],W=H[0]-O[0],nt=H[1]-O[1],ot=Math.hypot(W,nt),st=k%2?3:k===2?1:k===6?2:0,J=t.length/3;for(let[B,[Y,at]]of[[0,O],[1,O],[1,H],[0,H]]){let[ut,vt]=y(at,T+B);x?(t.push(h+vt*m,u+ut*m,f-Y*m),e.push(z*W/ot,D*W/ot,nt/ot)):(t.push(h+Y*m,u+ut*m,f+vt*m),e.push(-nt/ot,D*W/ot,z*W/ot)),i.push(...g),s.push(L*m*B,(st===0?at:Y)*m,L*m,st)}r.push(J,J+1,J+2,J,J+2,J+3)}}if(!x)return;let v=new Float32Array(t.slice(p)),M=new F,S=M.clone(),w=M.clone(),E=M.clone(),b=M.clone();return T=>{let A=1/0;for(let C=0;C<v.length;C+=12)M.fromArray(v,C),S.fromArray(v,C+3),w.fromArray(v,C+6),E.fromArray(v,C+9),(T.intersectTriangle(M,S,w,!0,b)||T.intersectTriangle(M,w,E,!0,b))&&(A=Math.min(A,T.origin.distanceTo(b)));return A}}function l(h,d,u){let f=new F().subVectors(h[1],h[0]).cross(new F().subVectors(h[2],h[0])).normalize(),m=t.length/3;for(let x=0;x<h.length;x++){let g=h[x];t.push(g.x,g.y,g.z),e.push(f.x,f.y,f.z),i.push(u.r,u.g,u.b),s.push(...d[x]),x>=2&&r.push(m,m+x-1,m+x)}}function c(h){let d=new ge;d.setIndex(r);for(let[u,f]of[["position",t],["normal",e],["paint",i],["engraving",s]])d.setAttribute(u,new se(f,u==="engraving"?4:3));return h&&h.push(E3(d)),new xe(d,n)}return{begin:o,add:a,finish:c,facet:l}}function C3(n,t,e){for(let{rack:i,stage:s,color:r}of n){let{center:[o,a,l],rows:c,cols:h}=i,d=.38*h,u=.36*c,f=Math.sign(l),m=a-u/2,x=a+u/2,g="#102036",p="#293f61",_=new it(r).multiplyScalar(.45);for(let v=0;v<=c;v++)t(o,m+v*.36,l,d,.032,.284,g);for(let v of[-1,1]){let M=o+v*(d*.5+.027);t(M,a,l,.058,u+.11,.225,p),e(M,a,l-f*.123,.018,u,.025,_),e(M,a,l+f*.123,.018,u,.025,_)}if(t(o,m-.075,l,d+.16,.115,.29,p),t(o,x+.05,l,d+.12,.062,.26,g),e(o,x+.085,l,d*.67,.016,.083,_),s===4||s===7||s===2)for(let v of[-1,1]){let M=o+v*d*.34;t(M,(m-3.1)*.5,l,.118,m+3.1,.14,g),e(M,(m-3.1)*.5,l+.079,.034,m+3.1,.018,_),t(M,-3.07,l+.22,.205,.263,.69,p)}else if(s===3||s===6){let v=s===3?2.23:-1.74;t(o,(m+v)/2,l,.21,m-v,.22,g),t(o,v,l-.234,.24,.261,.646,p)}else if(s===1)for(let v of[-1,1])t(o+.29*v,m-.137,l,.08,.164,.09,p);else m>-2.92?(t(o,(m-3.02)/2,l,.24,m+3.02,.17,p),t(o,-3.05,l-.26,.46,.19,.67,g)):t(o,x+.09,l-.28,d*.8,.18,.87,p)}}function R3(){return new de({vertexColors:!0,vertexShader:`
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
    }`})}function P3(){return new de({vertexShader:`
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
  }`})}function I3(){return new de({transparent:!0,depthWrite:!1,blending:ii,vertexShader:`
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
  `})}function L3(n){let t=new de({uniforms:{twin:{value:0},horizon:{value:n.background}},vertexShader:"varying vec3 pos; void main(){vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`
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
 }`}),e=new xe(new gi(154,154),t);e.rotation.x=-Math.PI*.5,e.position.y=-4.43,e.renderOrder=4,n.add(e);function i(s){t.uniforms.twin.value=+!!s.encoder}return i.plane=e,i}var D3=(...n)=>new F(...n),k3=6,Jh=168,F3={"scaled-dot-product-mha":"Scaled dot|product",mla:"MLA",yoco:"YOCO",csa:"CSA",dsa:"DSA",hca:"HCA",nca:"NCA","infini-attention":"Infini|Attention","hyper-connections":"Hyper|Connections","looped-recurrent-depth":"Recurrent|Depth","mixture-of-depths":"Mixture of|Depths","early-exit":"Early exit","pre-post-ln":"Pre-LN|Post-LN","yarn-ntk":"NTK / YaRN","shaw-relative":"Shaw|Relative","radix-attention":"Radix|Attention","striped-attention":"Striped|ZigZag","nemotron-hybrid":"Nemotron|Hybrid","qwen3-next-stack":"Qwen3-Next|Qwen3.5","stochastic-depth":"Stochastic|depth","peri-ln":"Peri-LN",ul2:"UL2",griffin:"Griffin|Hawk","mamba2-ssd":"Mamba-2|SSD",hgrn2:"HGRN|HGRN2","sparsemax-entmax":"Sparsemax|\u03B1-Entmax","contention-aware-on-device-llm-inference-with-quality-predicted-kv-cache-compres":"On-device|contention","sliding-window":"Sliding|window","multiplicative-attention":"Luong","additive-attention":"Bahdanau","cross-attention":"Cross|attention","learned-absolute-position":"Learned|positions","decoder-only":"Decoder|only","encoder-decoder":"Encoder|Decoder","encoder-only":"Encoder|only","sinusoidal-position":"Sinusoidal","cross-attention-adapter":"Cross-attn|adapter",residual:"Residual","grad-clipping":"Gradient|clipping",sinusoidal:"Sinusoidal",layernorm:"LayerNorm",rmsnorm:"RMSNorm",rope:"RoPE","switch-moe":"Switch|MoE"};function Q8(n){let t=n.slug||n.id;if(n.family==="positional"&&["alibi","rope","fire","nope","longrope","sinusoidal","sinusoidal-position"].includes(t))return[{alibi:"ALiBi",rope:"RoPE",fire:"FIRE",nope:"NoPE",longrope:"LongRoPE"}[t]||"Sinusoidal",n.slug?"Technique":"Attention"];if(F3[t])return F3[t].split("|");let e=n.name.split(/ (?=—|–|\()/)[0].trim();if(e.length<=13)return[e];if(!e.includes(" ")&&e.length<=23){let a=e.search(/[a-z0-9][A-Z]/)+1;if(a>=4&&Math.max(a,e.length-a)<=13)return[e.slice(0,a),e.slice(a)]}let i=e.split(/\s+/),s=1/0,r;for(let a=1;a<i.length;a++){let l=i.slice(0,a).join(" "),c=i.slice(a).join(" ");Math.max(l.length,c.length)<s&&(r=[l,c],s=Math.max(l.length,c.length))}if(s<=13)return r;let o=t.replaceAll("-"," ");return o.length<12?[o]:s<=19?r:[e.slice(0,11)+"\u2026"]}function t7(n,t,e,i,s){let r=t%k3*Jh,o=Math.floor(t/k3)*Jh;n.save(),n.translate(r,o);let a=n.createLinearGradient(9,0,91,160);a.addColorStop(0,"#223953"),a.addColorStop(.52,"#0c192b"),a.addColorStop(1,"#0b1424"),n.fillStyle=a,n.fillRect(0,0,Jh,Jh),n.lineWidth=2,n.strokeStyle="#466180",n.beginPath(),n.roundRect(6,6,156,156,10),n.stroke(),n.fillStyle=i,n.beginPath(),n.roundRect(12,14,5,29,2),n.fill(),n.font="600 20px monospace",n.textAlign="left",n.textBaseline="middle",n.fillText(String(s).padStart(2,"0"),24,29),n.fillStyle="#9fb7d3",n.font="500 17px monospace",n.textAlign="right",n.fillText(String(e.raw.year),149,29),n.fillStyle="#0a1525",n.beginPath(),n.roundRect(11,52,146,104,7),n.fill(),n.textAlign="center",n.fillStyle="#bfd1ea";let l=Q8(e.raw),c=Math.max(...l.map(d=>d.length)),h=Math.min(30,Math.max(16,241/c));n.font="600 "+h+"px Arial,sans-serif",l.forEach((d,u)=>n.fillText(d,84,104+(u-(l.length-1)/2)*31,134)),n.restore()}function N3(n,t,e,i){let s,r,o,a,l,c=!1,h,d,u,f=1,m=new Map,x=new Map;for(let[b,T]of n.entries()){let A=T.stage+"/"+T.bank;m.has(A)||m.set(A,[]);let C={entry:T,index:b,slot:m.get(A).length,number:T.index+1,key:A};m.get(A).push(C),x.set(T,C)}function g(){let b=document.createElement("canvas");b.width=b.height=1024,a=b.getContext("2d"),l=new Xr(b),l.anisotropy=4,l.colorSpace=zn,s=new ir(new wn,new Kr({color:16777215,specular:5137015,shininess:31,transparent:!0}),140),s.renderOrder=1,s.frustumCulled=!1,e.add(s),o=new de({uniforms:{map:{value:l},tone:{value:new it},chosen:{value:-1},hover:{value:-1},weight:{value:1}},transparent:!0,depthWrite:!0,vertexShader:`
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
   }`})}function p({rack:{center:b,rows:T,cols:A}},C){let R=.38*A,P=.36*T;s.count=0;function L(O,H,W,nt,ot,st,J){let B=s.count++;s.setMatrixAt(B,new pe().makeScale(nt,ot,st).setPosition(b[0]+O*f,b[1]+H,b[2]+W*f)),s.setColorAt(B,new it(J))}let D="#253853",z="#0c1a2e",k="#546d87";L(0,0,.07,R+.086,P+.086,.21,z);for(let O of[-1,1]){L(.5*O*(R+.052),0,.09,.047,P+.091,.19,D),L(.5*O*(R+.066),0,.191,.011,P+.009,.009,C),L(0,.5*O*(P+.056),.07,R+.045,.038,.22,D);for(let H of[-1,1])L(H*(.5*R-.061),O*(.5*P+.027),.11,.146,.063,.162,k),L(H*(.5*R-.061),O*(.5*P+.027),.198,.09,.021,.01,z),L(H*(.5*R-.061),O*(.5*P+.027),.206,.044,.01,.01,C);for(let H=0;H<T;H++){let W=(H-(T-1)*.5)*.36;L(O*(R*.5+.045),W,.16,.062,.224,.098,D);for(let nt=-2;nt<=2;nt++)L(O*(R*.5+.046),W+nt*.038,.21,.049,.017,.006,z)}for(let H=0;H<A;H++)L(.38*(H-(A-1)*.5),O*(P*.5+.031),.19,.088,.012,.014,H%2===0?C:k)}s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0}let _=null,y=0;function v(b){r||g(),h=b;let T=m.get(x.get(b).key);if(T!==u){u=T,r&&(e.remove(r),r.geometry.dispose());let A=t[b.stage][2];o.uniforms.tone.value.set(A),a.fillStyle="#0b1727",a.fillRect(0,0,1024,1024),f=b.point[2]<0?-1:1,p(b,A);let C=[],R=[],P=[],L=[];for(let z of u){let{entry:k,slot:O,number:H}=z;t7(a,O,k,A,H);let[W,nt,ot]=k.point;for(let[st,J]of[[0,0],[1,0],[1,1],[0,1]])C.push(W+f*(st-.5)*.366,nt+(J-.5)*.348,ot+f*.19),R.push(O),P.push(st,J);for(let st of[0,1,2,0,2,3])L.push(O*4+st)}let D=new ge;D.setAttribute("position",new se(C,3)),D.setAttribute("uv",new se(P,2)),D.setAttribute("slot",new se(R,1)),D.setIndex(L),l.needsUpdate=!0,r=new xe(D,o),r.renderOrder=2,e.add(r)}o.uniforms.chosen.value=x.get(b).slot,M(d),i.refresh()}function M(b){if(d=b,!u)return;let T=x.get(b),A=T&&u[T.slot]===T?T.slot:-1;o.uniforms.hover.value!==A&&(o.uniforms.hover.value=A,i.refresh())}function S(b,T=!1){let A=T||matchMedia("(prefers-reduced-motion: reduce)").matches;if(!b&&y===0&&!_)return;let C=b&&u===m.get(x.get(b).key);if(b&&(A||C||!c)){if(v(b),_=null,A||C&&y===1){y=1;return}_={from:0,to:1,start:performance.now()}}else r&&(_={from:y,to:0,start:performance.now(),next:b,duration:A?1:230})}function w(b,T){if(!r)return;if(_){let P=_e.smoothstep(T-_.start,0,_.duration||310);if(y=_e.lerp(_.from,_.to,P),P>=1){let L=_.next;_=null,L&&(v(L),_={from:0,to:1,start:T})}i.refresh()}let A=b.position.distanceTo(D3(...h.point))/Math.max(1,innerHeight/1480),C=(b.position.z-h.point[2])*f,R=y*(1-_e.smoothstep(A,8.5,11.6))*_e.smoothstep(C,.18,1);return o.uniforms.weight.value=R,c=R>.2,r.visible=s.visible=R>.001,s.material.opacity=R,i.reading(h.point[2],R),c&&d&&x.get(d).key===x.get(h).key}function E(b){if(!c||Math.abs(b.direction.z)<1e-5)return;let T=(h.point[2]+.19*f-b.origin.z)/b.direction.z;if(T<0)return;let A=b.at(T,D3());for(let C of u){let[R,P]=C.entry.point;if(Math.abs(A.x-R)<.191&&Math.abs(A.y-P)<.181)return{entry:C.index}}}return{pick:E,tick:w,show:S,mark:M,delay(b){_&&(_.start+=b)}}}var ho="#ffd890",pa="#ff668e",U0="#101d36",vi="#324964",$h="#96accc",Qh="#060f20",e7=["#4df0db","#74caff","#c797ff","#ff82bc"],xr=(n,t)=>new it(n).multiplyScalar(t),U3=n=>(100*n).toFixed(n>.99999?0:2)+"%";function z3(n,t,e,i,s){let r=Math.floor((s.x-1)/4)===t?(s.x-1)%4:0,o=Um(n,t,r,s.y,s.z),{blades:a,selected:l,row:c,width:h,expWidth:d}=o,u=a[l],f=e7[r],{dial:m,ring:x,box:g,beam:p}=e,_=(b,T,A,C,R,P,L=!0)=>{P-R>1e-9&&x(0,0,A,b,T,C,L,R,P)},y=(b,T,A,C)=>m(0,0,T,b,A,C);y(3.57,-.27,.39,vi),y(3.585,-.048,.117,U0),y(3.542,.07,.108,vi),y(3.49,.147,.102,Qh);for(let[b,T,A,C]of[[3.548,-.465,.022,f],[3.56,.017,.012,ho],[3.495,.134,.028,f],[3.453,.203,.029,vi],[2.976,.21,.021,$h],[2.417,.215,.018,vi],[1.834,.222,.012,f]])x(0,0,T,b,A,C,!0);let v=96;for(let b=0;b<v;b++){let T=b*ur/v,A=si(3.575,T,-.142);g(A.x,A.y,A.z,.125,.115,.46,b%8?vi:$h,!1,T);let C=si(3.593,T,.101);g(C.x,C.y,C.z,.071,.056,.026,b%8?xr(f,.26):f,!0,T)}y(1.812,.236,.203,U0),y(1.758,.374,.127,vi),y(1.301,.447,.232,Qh),y(1.192,.581,.084,U0),x(0,0,.567,1.258,.031,f,!0),x(0,0,.63,1.143,.016,vi,!0);for(let b=0;b<100;b++){let T=ur*b/100,A=si(1.781,T,.436);g(A.x,A.y,A.z,b%5===0?.081:.036,.013,.016,b%5===0?$h:vi,!0,T)}c.value.forEach((b,T)=>{let A=si(1.275,v0(T),.576);g(A.x,A.y,A.z,.144,.181,.057,vi,!1,v0(T)),g(A.x,A.y,.613,.08,.113,.033,xr(b<0?pa:"#72fadb",.31+.94*Math.tanh(Math.abs(b))),!0,v0(T))});for(let b of a){let T=l===b.k,A=b.mask?pa:T?ho:f,C=b.u,R=C-h*.5,P=C+h*.5;_(3.418,1.516,.219,T?vi:U0,R,P,!1),_(3.379,.044,.249,xr(A,T?1:.38),R,P),_(3.028,.024,.249,xr(A,T?.9:.26),R,P);for(let k of[R,P])p(si(1.906,k,.232),si(3.42,k,.232),.024,T?ho:vi,T);let L=si(3.205,C,.271);i("K"+(b.k+1),T?ho:b.mask?pa:"#eefbff",L.x,L.y,L.z,.742,.288);let D=b.expStart;if(_(2.272,.222,.257,Qh,D,D+d),_(2.246,.163,.269,xr(A,.14),D,D+d),_(2.246,.163,.276,A,D,b.expEnd),b.mask){let k=si(2.17,C,.289);for(let O of[-.76,.76])g(k.x,k.y,k.z,.37,.052,.048,pa,!0,C+O)}for(let k of b.products){let O=si(2.682,k.a,.258),H=k.v<0?pa:"#72fadb";g(O.x,O.y,.257,.437,.179,.058,vi,!1,k.a),g(O.x,O.y,.286+k.depth*.5,.364,.164,k.depth,U0,!1,k.a),g(O.x,O.y,.291+k.depth,.315,.148,.015,xr(H,.21+k.depth*2.4),!0,k.a);let W=si(2.831,k.a);g(W.x,W.y,.287+.5*k.depth,.021,.134,k.depth,xr(H,.55),!0,k.a)}let z=xr(T?ho:f,b.k%2?.44:.94);_(1.727,.373,Ds,T?ho:z,b.stop,b.start),b.weight>.007&&p(si(1.353,b.start,Ds+.009),si(1.73,b.start,Ds+.009),.021,Qh)}let M="H"+(r+1)+"  \xB7  Q"+(c.q+1);i(M,f,0,.702,.638,1.31,.219),i("K"+(l+1),ho,0,.367,.639,.782,.275),i(u.mask?"MASK":U3(u.weight),u.mask?pa:"#f4ffff",0,-.026,.639,1.811,.315),i("\u03A3 EXP",$h,0,-.421,.639,1.03,.197),i(c.sum.toFixed(4),f,0,-.728,.639,1.27,.23);let S=new F,w=new On(new F(0,0,1),-Nm),E=new On(new F(0,0,1),-Ds);return e.zones.push({resolve(b){if(!b.intersectPlane(E,S)||Math.hypot(S.x,S.y)>1.765&&!b.intersectPlane(w,S))return;let T=zm(o,S);if(T<0)return;let A=a[T];return{section:"Attention",l:t,token:c.q,key:T,head:r,caption:"Q"+(c.q+1)+" \u2192 K"+(T+1)+" \xB7 "+(A.mask?A.mask+" \xB7 \u2212\u221E":U3(A.weight)+" \xB7 exp "+A.exp.toFixed(5))}}}),o}var Wf=n=>4.79-n*.218,Xf=(n,t)=>.08+(n?.36*t:0),qf=(n,t)=>.072+.385*Math.abs(n)/Math.sqrt(3)*t,tu=.862,uo=new F,n7=new it("#ffda8d"),O3=new it("#77cdf8"),B3=new it("#ff699a"),V3=({d:n})=>n<8?-1:1;function H3(n,t,e,i=new F){let{p:s,energy:r}=t,o=n.y0+.756,a=n.center+V3(t)*(n.span*.5-.031),l=c=>s.z+n.pitch*.49*(1.54*r*c-.77);if(e<.25)return i.set(Bi-.012,s.y,l(e*4));if(e<.52){let c=(e-.25)/.27;return i.set(Bi-.012,s.y+(o-s.y)*c,l(1)+(a-l(1))*c)}return i.set(Bi-.012+2.752*(e-.52)/.48,o,a)}function i7(n,t,e,i=new F){H3(n,t,1,i);let s=(n.y0?3.068:0)+(t.d%8-3.5)*.094;return i.x+=(-9.6-i.x)*e,i.y+=(s-i.y)*e+.29*Math.sin(Math.PI*e),i.z+=(n.center+V3(t)*.047-i.z)*e,i}function Yf({step:n,phase:t},e,i,s=0){let r=n.section==="Input";if(!e||!!n.source!=!!e.source||!r&&n.section!=="Position")return 0;let{slots:o,selection:a,offsets:l}=e,c=o.length,h=Math.min(1,6/c/.9),d=o[a.t]?a.t:c-1,u=Math.max(0,a.d),f=0;function m(g,p,_,y,v,M,S,w,E,b){i[f++]=uo.x,i[f++]=uo.y,i[f++]=uo.z,i[f++]=-8,i[f++]=b*(.62+.38*w)*(1-.39*S),i[f++]=M,i[f++]=y;let T=E*w*(1-.83*S)**2;i[f++]=T*v.r,i[f++]=T*v.g,i[f++]=T*v.b,i[f++]=g,i[f++]=p,i[f++]=_}let x=Math.max(0,Math.min(1,t*16,(1-t)*16));if(s&&!r){if(d<n.skip)return 0;let g=[o[d].cells[u].value,l[d][u],n.values[d][u]];for(let p=0;p<3;p++){let _=g[p],y=_<0?B3:p===0?o[d].cells[u].paint:p===1?O3:n7,v=p===2?(t-.5)*2:t*2;if(!(v<0||v>=1||_===0))for(let M=0;M<Ke;M++){let S=M/(Ke-1),w=v-S*.38;if(w<0)break;uo.set(-13-1.812*s,tu+.219*s,((p-1)*2.064+_*.288*w)*s),m(d,u,10+p,_,y,w,S,Math.sqrt(Math.tanh(Math.abs(_))),Math.min(1,v*10,(1-v)*10)*1.37,.58)}}}else for(let g=n.skip;g<c;g++){let p=o[g];for(let _ of p.cells){let y=n.values[g][_.d];if(!y)continue;let v=Math.sqrt(Math.tanh(Math.abs(y))),M=r?_.paint:y<0?B3:O3,S=_.d%8*.011,w=1.077*t-S;if(w<0||w>=1)continue;let E=s&&d===g&&u===_.d,b=Math.min(x,w*17,(1-w)*17)*(E?2.18:s?.8:r?.636:.443);for(let T=0;T<Ke;T++){let A=T/(Ke-1),C=w-.094*A;if(C<0)break;if(s){let R=Xf(g===d,h)+.029+qf(y,h)+.038,P=y<0?-1:1;uo.set(-13-s*R,tu+Wf(_.d)*s,s*(p.center+.89*Math.min(.94,6/c)*.352*C*P))}else r?H3(p,_,C,uo):i7(p,_,C,uo);m(g,_.d,r?8:9,y,M,C,A,v,b,E?.571:.388)}}}if(f>i.length)throw new Error("Embedding pulse capacity exceeded");return f/un}var z0=(...n)=>new F(...n),_i="#233853",fo="#112138",Kf="#6283a7",O0="#ffcb76",po="#5debe3",s7="#ff84a9",eu=["#54ffe2","#62bdff","#bc8aff","#ff75af"],Zf=(n,t)=>new it(n).multiplyScalar(t),G3=(n,t=10)=>Array.from(n).length>t?Array.from(n).slice(0,t-1).join("")+"\u2026":n,nu=n=>(100*n).toFixed(1)+"%";function W3(n,t,e,i,s,r,o,a){let{hit:l,box:c,ring:h,dial:d,beam:u,strand:f}=e,m=Xi(n,a,t,s,r,o),{h:x,q:g,k:p,queries:_,keys:y,weights:v}=m,M=y.length,S=eu[x],E=innerWidth/innerHeight<.76?2.78:0,b=k=>3.94+E-(1.13+E/3)*k,T=(k,O,H)=>({section:a?"Cross-attention":"Encoder",l:t,token:a?g:n.tokens.length-1,head:O,key:{query:g,key:k},caption:H}),A=-3,C=3.05,R=Math.min(1.12+E/5,(4.55+E)/M),P=k=>2.245+E*.5+R*((M-1)/2-k);for(let k of[-1,1]){let O=k*3.03;c(O,-.26,0,2.39,.42,1.63,_i),c(O,-.48,0,2.06,.12,1.44,fo);for(let H of[-.83,.83])c(O+H,-2.92,.05,.26,4.92+E,.54,fo),c(O+H,-2.92,.33,.083,4.8,.036,k<0?po:S,!0);c(O,2.36+E*.5,-.726,1.98,4.75+E,.167,fo);for(let H=0;H<7;H++){let W=(H-3)*.222;c(O+W,2.36+E*.5,-.627,.051,4.72+E,.034,_i),H%2===0&&c(O+W,2.36+E*.5,-.603,.018,4.71+E,.021,Zf(k<0?po:S,.136),!0)}for(let H of[-1,1]){c(O+H,2.38+E*.5,-.4,.16,5.07+E,.52,Kf),c(O+H,2.36+E*.5,-.13,.035,5.05+E,.018,k<0?po:S,!0);for(let W=0;W<9;W++)c(O+H,.03+W*(.597+E/8),-.099,.185,.061,.121,_i)}c(O,4.92+E,-.12,2.2,.44,.98,fo),c(O,5.16+E,-.12,2.26,.038,1.02,k<0?po:S,!0)}i(a?"MEMORY":"SOURCE",po,A,4.92+E,.39,1.97,.38),i("Q"+(g+1)+" "+G3(_[g]),S,C,4.92+E,.39,1.97,.38),c(.02,-.228,-.29,4.14,.3,.7,_i);for(let k of[-1,1])u(z0(0,-.27,-.39),z0(1.91*k,.42,-.39),.12,Kf,!1);c(0,-.21,.258,3.63,.555,.413,fo),i("Q"+(g+1)+" \xB7 K"+(p+1)+"    "+nu(v[p]),O0,0,-.21,.47,3.39,.459),c(0,.112,.285,3.44,.041,.153,_i),c(-1.72*(1-v[p]),.119,.291,3.44*v[p],.061,.17,O0,!0);let L=(k,O=x)=>T(k,O,"H"+(O+1)+" \xB7 Q"+(g+1)+" \u2192 K"+(k+1)+" \xB7 "+y[k]+" \xB7 "+nu(v[k])),D=k=>z0(-1.86,P(k),.41),z=k=>z0(1.913,b(k),.34);for(let k=0;k<M;k++){let O=P(k),H=p===k,W=H?O0:po,nt=v[k],ot=H?.44:.307;c(A,O,-.035,2.053,R*.882,.63,_i),c(A,O,ot-.11,2,R*.82,.225,fo);let st=M>9?"K"+(k+1)+" "+nu(nt):G3(y[k],12);i(st,H?O0:"#dcefff",A,M>9?O:O+R*.14,ot+.018,1.908,Math.min(M>9?.353:.389,R*(M>9?.78:.418))),M<=9&&(i(nu(nt),W,A-.5,O-R*.206,ot+.018,.86,Math.min(.253,R*.258)),c(A+.445,O-R*.21,ot,.868,.054,.034,_i),c(A+.011+nt*.434,O-R*.21,ot+.027,Math.max(.012,nt*.868),.059,.037,W,!0)),c(-1.899,O,.26,.29,Math.min(.32,R*.48),.31,_i),c(-1.855,O,.425,.18,Math.min(.16,R*.305),.04,W,!0),l(-3.01,O,2.34,R*.94,L(k),ot,.54)}for(let k=0;k<4;k++){let O=Xi(n,a,t,g,k),H=k===x,W=b(k),nt=eu[k],ot=H?.586:.362;c(C,W,-.06,2.06,1.042,.703,_i),c(C,W,ot-.117,2.048,.973,.25,fo),c(4.039,W,ot,.039,.958,.045,nt,!0),d(2.475,W,ot,.371,.093,_i),h(2.475,W,ot+.056,.338,H?.068:.032,nt,!0),h(2.475,W,ot+.057,.404,.014,Kf,!0),i("H"+(k+1),nt,2.475,W,ot+.063,.448,.263),c(1.933,W,.222,.329,.382,.335,_i),c(1.893,W,.402,.19,.237,.09,nt,!0);for(let[st,J]of O.value.entries()){let B=3.039+st*.234,Y=.393*Math.tanh(J);c(B,W,ot+.02,.183,.848,.051,_i),c(B,W+Y/2,ot+.051,.149,Math.max(.02,Math.abs(Y)),.039,J<0?s7:po,!0),c(B,W,ot+.079,.184,.013,.026,"#c4e4ff",!0)}l(3.01,W,2.25,1.083,T(k===x?p:O.best,k,"Head "+(k+1)+" \xB7 "+_[g]),ot,.59)}for(let k of[0,1,2,3]){let{weights:O,best:H}=Xi(n,a,t,g,k),W=k===x;for(let[nt,ot]of O.entries()){if(!W&&nt!==H)continue;let st=W&&nt===p,J=D(nt),B=z(k),Y=[],at=W?st?O0:Zf(eu[k],.38+.62*Math.sqrt(ot)):Zf(eu[k],.157),ut=W?.023+.115*Math.sqrt(ot):.026;for(let vt=0;vt<=26;vt++){let mt=vt/26,ne=mt*mt*(3-2*mt),V=Math.sin(Math.PI*mt),Pt=z0(J.x+(B.x-J.x)*mt,(1-ne)*J.y+ne*B.y+V*(.68+.46*ot),(1-mt)*J.z+mt*B.z+V*(W?.59+.96*ot:-1.51));if(W&&vt&&vt<26){let Yt=Math.max(.082,ut*1.07);l(Pt.x,Pt.y,Yt+.16,Yt+.2,L(nt),Pt.z,Yt+.145)}Y.push(Pt)}if(f(Y,ut,at,W?.37+.34*ot:.27,nt*.641+k*.273),st)for(let vt of[6,12,18]){let mt=Y[vt];c(mt.x,mt.y,mt.z,.152,.152,.152,"#fff6d8",!0,.785)}}}}var mo=(...n)=>new F(...n),jf="#71beff",iu="#56f5d6",X3="#ff87b2",su="#ffd591",B0="#0a1931",go="#263d5a",ru="#577399",xo="#ecffff",ou=(n,t)=>new it(n).multiplyScalar(t);function q3(n,t,{box:e,hit:i,packet:s,strand:r},o,a,l){let{tokens:c,embeddings:h,offsets:d,input:u}=n,f=c.length,m=Math.min(.94,6/f),x=m*.89,g=Math.min(1,m/.9),p=f*m,_=A=>(A-(f-1)/2)*m,y=Wf,v=l>=0?l:0,M=h[a][v],S=d[a][v],w=u[a][v],E=A=>Array.from(c[A]).slice(0,13).join(""),b=(A,C)=>({l:0,head:0,section:"Input",token:A,key:C,caption:"E"+(A+1)+" \xB7 C"+(C+1)+" \xB7 "+c[A]+" \xB7 "+h[A][C].toFixed(5)}),T=-p*.5;e(0,.02,.06,Math.max(2.85,p+.64),.214,1.78,B0);for(let A=0;A<f;A++){let C=_(A),R=a===A,P=R?iu:jf,L=Xf(R,g),D=R?1:.59;e(C,2.61,L-.24,x,5.07,.41,go),e(C,3.1,L-.012,x*.94,3.71,.083,B0),e(C,1.05,L-.125,x+.02,.325,.66,go),e(C,.35,L-.19,x+.02,.33,.51,go),e(C,1.04,L+.212,x*.77,.047,.043,P,!0),s(mo(C,.05,L+.098),mo(C,1.04,L+.098),P,.58,.22*A,.51);for(let k of[-1,1])e(C+k*x*.464,3.08,L+.024,.026,3.76,.092,ru),e(C+k*x*.464,3.08,L+.084,.015,3.72,.028,ou(P,D*.37),!0);e(C,5.183,L-.02,x+.043,.404,.68,R?ru:go),e(C,5.395,L-.018,x*.87,.02,.55,ou(P,D),!0);let z=m<.61?String(A+1).padStart(2,"0"):E(A);o(z,R?iu:xo,C,5.181,L+.327,x*.99,.267),i(C,5.182,x,.42,b(A,v),L,.674);for(let k=0;k<16;k++){let O=h[A][k],H=Math.abs(O)/Math.sqrt(3),W=v===k&&R,nt=O<0?X3:iu,ot=qf(O,g),st=W?.168:.133,J=L+.029+ot,B=y(k);if(e(C,B,L+.029+ot*.5,x*.786,st,ot,W?ru:go),e(C,B,J+.007,x*.783,st*.85,.028,ou(nt,D*(.058+.42*H)),!0),e(C+x*.185*Math.sign(O),B,J+.023,x*.312,st*.4,.012,W?xo:ou(nt,D*(.38+.58*H)),!0),i(C,B,x*.96,.218,b(A,k),L+.029+ot*.5,ot+.03),W){for(let ut of[-1,1])e(C,B+ut*.098,J,x*.89,.021,.054,su,!0);let Y=mo(C,B,J+.03),at=mo(C+x*.483,B,1.37);r([Y,at,mo(C+x*.483,1.061,1.37),mo(-2.04,.91,1.37),mo(-2.04,.66,1.39)],.02,su,.68)}}}for(let A=0;A<16;A++){let C=T-.201;e(C,y(A),.134,.333,.196,.447,B0),o(String(A+1).padStart(2,"0"),A===v?su:jf,C,y(A),.362,.286,.183),i(C,y(A),.324,.216,b(a,A),.134,.448)}e(0,.416,1.41,6.31,.66,.473,B0),e(0,.07,1.45,6.35,.039,.416,ru);for(let[A,[C,R,P]]of[["E",M,iu],["P",S,jf],["IN",w,su]].entries()){let L=(A-1)*2.064;e(L,.434,1.65,1.82,.56,.18,go),o(C+" "+R.toFixed(4),P,L,.458,1.746,1.71,.339),e(L,.219,1.75,1.76,.048,.03,B0);let D=R*.288;Math.abs(D)>1e-5&&e(L+D*.5,.219,1.782,Math.abs(D),.037,.021,R<0?X3:P,!0),e(L,.219,1.798,.018,.081,.016,xo,!0),i(L,.43,1.85,.53,b(a,v),1.662,.237)}for(let A of[-1,1]){let C=A*1.036;e(C,.435,1.716,.151,.031,.031,xo,!0),A===-1?e(C,.435,1.716,.029,.146,.031,xo,!0):e(C,.357,1.716,.151,.031,.031,xo,!0)}e(0,.91,1.57,2,.26,.169,go),o("C"+(v+1)+" / "+E(a),xo,0,.909,1.667,1.92,.217)}var au=(...n)=>new F(...n),Jf="#233b61",Y3="#0a162c",r7="#69b7ff",o7="#bf90ff",K3="#ffbb61";function Z3(n,t,e,i,s,{box:r,hit:o,strand:a},l,c,h){let{cache:d,rows:u}=n.layers[t],f=d[i],m=!!f.latent,x=m?1:n.groups,g=M=>m?0:u[i].heads[M].group,p=M=>h*((M+.5)/4-.5),_=M=>h*((M+.5)/x-.5),y=-1.553;r(y+.172,-1.548,0,.254,1.516,h+.1,Y3);for(let M of[-1,1])r(y+.08,-1.536,M*(h/2+.021),.146,1.51,.052,Jf),r(y,-1.54,M*(h/2+.021),.027,1.16,.013,"#35516f",!0);for(let M=0;M<4;M++){let S=p(M),w=g(M),E=!s||M===e,b=E?c[M]:"#435472",T=_(w);r(y,-1.035,S,.15,.286,.64,Jf),l("H"+(M+1),b,y-.077,-1.035,S,.54,.22,"left"),o(y,-1.032,.21,.29,{section:"Attention",l:t,token:i,head:M,caption:"H"+(M+1)+" \xB7 "+(m?"Latent KV":"KV "+(w+1))},S,.68);let A=T+(S-T)*.225;a([au(y-.044,-1.739,A),au(y-.044,-1.606,A),au(y-.044,-1.321,S),au(y-.044,-1.156,S)],.02,b,E?.71:0,M*.14),r(y-.045,-1.184,S,.04,.064,.145,b,!0)}let v=h/x;for(let M=0;M<x;M++){let S=_(M),w=v-.083,E=!s||g(e)===M,b=g(e)===M?e:u[i].heads.findIndex(P=>P.group===M),T=m?"LATENT":x===1?"SHARED KV":"KV "+(M+1),A=m?"Latent KV":T;r(y,-1.997,S,.174,.618,w,Jf),r(y-.088,-2.084,S,.016,.336,w-.061,Y3),l(T,E?m?K3:"#ceeffe":"#778ca8",y-.091,-1.843,S,Math.min(w-.038,2.48),.228,"left"),(m?[f.latent]:[f.K[M],f.V[M]]).forEach((P,L)=>P.forEach((D,z)=>{let k=m?K3:L===0?r7:o7,O=new it(k).multiplyScalar((E?1:.26)*(.102+.84*Math.abs(Math.tanh(D)))),H=S+(z-1.5)*.218*w,W=m?-2.102:-2.018-.133*L;r(y-.101,W,H,.024,m?.21:.094,.187*w,O,!0)})),o(y-.014,-2.01,.218,.636,{section:"KV cache",l:t,head:b,token:i,caption:A+" \xB7 "+n.tokens[i]+" \xB7 "+(m?4:8)+" channels"},S,w)}}var yr=(...n)=>new F(...n),cu="#0c1932",ma="#233b61",a7="#4d628b",V0="#ffd18b",H0=["#50f6e3","#66bcff","#c894ff","#ff84bd"],j3=n=>-1.08+.72*n;function J3(n,t,e,i,s){let{box:r,hit:o,beam:a,packet:l}=e,{rows:c,cache:h}=n.layers[t],d=c.length,u=innerWidth/innerHeight<.76,{pitch:f,len:m,span:x,size:g,center:p,panelX:_,mid:y}=_h(d,u),v=Math.floor((s.x-1)/4)===t,M=v?(s.x-1)%4:0,S=v&&s.y>=0&&s.y<d?s.y:d-1,w=v&&s.z>=0?s.z:-1,E=H0[M],b=c[S].heads[M].group;for(let R=0;R<4;R++){let P=j3(R),L=!v||R===M,D=L?H0[R]:a7;r(P,-.29,0,.645,.31,m,ma),r(P,-.135,0,.612,.063,m,cu),r(P-.302,-.118,0,.024,.019,m,D,!0),L&&l(yr(P-.302,-.089,-m/2),yr(P-.302,-.089,m/2),D,.43,.21*R,.42),r(P,-.309,m*.5+.017,.691,.44,.115,cu),r(P,-.31,m*.5+.08,.432,.092,.027,D,!0),o(P,-.31,.66,.51,{section:"Attention",l:t,token:S,head:R,caption:"Inspect H"+(R+1)},m*.5,.28);for(let z=0;z<d;z++){let k=(z-(d-1)/2)*f,O=R===M&&(S===z||w===z),H=Math.min(.355,f*.779);r(P,-.079,k,.426,.079,H,ma),r(P,-.027,k,.312,.036,.67*H,O?V0:D,!0),r(P,0,k,.193,.093,.19,O?"#e4ffff":D,!0),o(P,-.041,.43,.31,{section:"Attention",l:t,token:z,head:R,caption:"H"+(R+1)+" \xB7 "+n.tokens[z]},k,H)}}let T=-1.536;r(T+.049,-.432,0,.168,.862,m+.12,cu);for(let R=0;R<d;R++){let P=(R-(d-1)/2)*f,L=d===1?1.76:f*.969,D=S===R||w===R,z=Array.from(n.tokens[R]),k=d>10?String(R+1):z.length>12?z.slice(0,11).join("")+"\u2026":n.tokens[R];i(k,D?V0:"#d9eaff",T-.044,-.116,P,L,Math.min(.245,L*.55),"left"),[h[R].Q[M],h[R].K[b],h[R].V[b]].forEach((H,W)=>{H.forEach((nt,ot)=>{let st=-.327-W*.193,J=P+L*(ot-1.5)*.213,B=.24+.74*Math.abs(Math.tanh(nt)),Y=new it(H0[W]).multiplyScalar(B);r(T-.052,st,J,.043,.117,.164*L,Y,!0)})}),o(T,-.412,.176,.886,{section:"Attention",l:t,token:R,head:M,caption:"Q"+(R+1)+" \xB7 "+n.tokens[R]+(h[R].latent?" \xB7 Latent \u2192 H"+(M+1):" \xB7 KV "+(b+1))},P,L)}for(let R=0;R<3;R++)i(["Q","K","V"][R],H0[R],T-.066,-.327-R*.193,-m*.5-.188,.261,.191,"left");Z3(n,t,M,w>=0?w:S,v,e,i,H0,x);let A=g/d;for(let R of[-1,1]){let P=p+R*(g*.5+.046);r(_+.09,y,P,.316,g+.176,.075,ma),r(_-.071,y,P,.022,g+.112,.019,E,!0)}r(_+.161,y,p,.214,g+.105,g+.095,cu),r(_,y+g*.5+.214,p,.201,.421,g+.246,ma),o(_,y+g*.5+.214,.21,.45,{section:"Attention",l:t,token:S,head:M,maskSwitch:!0,caption:"Switch to "+(n.cfg.mask==="Causal"?"Window 4":"Causal")},p,g+.246);let C="H"+(M+1)+"   "+n.cfg.mask.toUpperCase()+"  \u21C4";if(i(C,E,_-.111,y+g*.5+.208,p,g+.112,.283,"left"),i(d<=5?"SOFTMAX  %":"P = SOFTMAX",V0,_-.085,y-g*.5-.193,p,g,.25,"left"),u)for(let R of[-1,1]){let P=p+R*g*.395;a(yr(_+.018,y+g*.5,P),yr(-1.4,-2.26,P),.091,ma,!1)}else a(yr(_,y-.77,p-g*.5),yr(j3(1),-.296,m*.5),.047,ma,!1);c.forEach(({heads:R},P)=>R[M].weights.forEach((L,D)=>{let z=y+((d-1)*.5-P)*A,k=p+(D-(d-1)*.5)*A,O=P===S&&D===w,H=.078+.81*L,W=O?V0:L?new it(E).multiplyScalar(H):"#71304e",nt=.04+Math.min(.234,A)*L;if(r(_-nt*.5,z,k,nt,.84*A,.84*A,W,!0),L&&d<=5){let st=L<5e-4?"<.1":(100*L).toFixed(L>.9995?0:1);i(st,O?V0:"#ebffff",_-nt-.006,z,k,Math.min(1.56,A*.755),Math.min(.64,A*.367),"left")}if(!L&&d<=9){let st=A*.21;a(yr(_-nt-.009,z-st,k-st),yr(_-nt-.009,z+st,k+st),A*.049,"#d57c99")}let ot="Q"+(P+1)+" \u2192 K"+(D+1)+" \xB7 "+(L?(L*100).toFixed(2)+"%":"Masked");o(_-nt/2,z,nt+.058,A,{section:"Attention",l:t,token:P,key:D,head:M,caption:ot},k,A)}))}var li=(...n)=>new F(...n),G0="#5cf5ce",lu="#6bd8ff",c7="#ffbb67",l7="#ff7eaf",h7="#bc8aff",W0="#0f213c",yo="#344c70";function $3(n,t,{box:e,beam:i,packet:s,strand:r,hit:o},a,l,c){let h=n.layers[t].rows[l],d=t?n.layers[t-1].rows[l].output:n.input[l],u=Math.max(0,c),f=[[-3.95,"INPUT",d,lu],[h.cross?-1.73:-.93,"SELF",h.selfResidual,c7,h.attention],...h.cross?[[.69,"CROSS",h.residual,l7,h.cross.update]]:[],[3.21,"MLP",h.output,h7,h.down]],m=1.33/Math.max(...f.flatMap(p=>p[2].map(Math.abs)),.01),x=2.39,g=p=>x+m*p;e(0,.25,0,9.09,.39,4.51,W0),e(0,.457,-.032,9.01,.036,4.36,yo);for(let p of[-1,1])e(0,.54,p*2.163,9.12,.181,.115,W0),e(0,.632,p*2.163,9.12,.019,.044,lu,!0),i(li(p*4,.23,-1.9),li(p*2,1.15,-2.97),.157,yo,!1);for(let p=0;p<16;p++){let _=p===u,y=(p-7.5)*.546,v=1.97-p*.262,M=_?G0:lu,S="Channel "+(p+1)+" \xB7 "+d[p].toFixed(3)+" \u2192 "+h.output[p].toFixed(3),w={l:t,token:l,head:0,section:"Residual",key:p,caption:S};e(y,.421,2.394,.504,.562,.42,_?G0:yo,_),a(String(p+1).padStart(2,"0"),M,y,.42,2.612,.475,.32),o(y,.421,.537,.69,w,2.39,.54),e(0,.487,v,8.77,.021,.024,W0);for(let T of[-1,1]){let A=T===1?h.output[p]:d[p],C=T*4.48,R=g(A);e(C,(R+.49)/2,v,.134,R-.45,.219,W0),e(C,R,v,.196,.099,.211,M,!0),e(C-.08,(R+.58)/2,v,.022,R-.58,.035,_?G0:yo,!0),o(C,R-.062,.239,.351,w,v,.237)}for(let T of[-1,1]){let A=T*4.472;e(A,x,v,.138,.022,.19,yo,!0)}let E=[li(-4.47,g(d[p]),v)];f.forEach(([T,A,C,R,P],L)=>{let D=g(C[p]),z=li(T,D,v),k=E.at(-1),O=T-k.x,H=new Cs(k,k.clone().add(li(O*.43,0,0)),z.clone().sub(li(O*.43,0,0)),z);if(E.push(...H.getPoints(Math.max(2,Math.round(O*3.5))).slice(1)),e(T,D,v,_?.159:.094,_?.159:.094,_?.166:.101,_?"#ffffff":new it(R).multiplyScalar(.44),!0),o(T,D,.216,.205,w,v,.19),_&&P){let W=li(T-1.47,g(f[L-1][2][p]),v-.84);i(W,li(W.x,.54,W.z),.057,yo,!1),e(W.x,.62,W.z,.18,.083,.19,R,!0);let nt=new Cs(W,W.clone().add(li(.55,0,.11)),z.clone().sub(li(.45,0,.14)),z);r(nt.getPoints(15),.062,R,.81,p*.371),e(W.x,W.y,W.z,.167,.219,.148,R,!0)}});for(let T=1;T<=4;T++)E.push(li(3.21+T*1.25/4,g(h.output[p]),v));let b=new it(G0).lerp(new it(lu),p/15);r(E,_?.072:.029,_?G0:b.multiplyScalar(.39),.19+p%4*.017,p*.439),_&&E.forEach((T,A)=>{A%2===0&&o(T.x,T.y,.24,.188,w,T.z,.19)})}f.forEach(([p,_,y,v,M],S)=>{let w=f.length===4?(S-1.5)*2.24:(S-1)*2.94,E=g(y[u]),b=1.97-u*.262,T=li(w,4.12,-1.98);e(w,4.461,-2.034,2.149,1.044,.203,W0),e(w,4.968,-1.911,2.1,.035,.088,v,!0),e(w,2.22,-2.227,.091,3.99,.125,yo);let A=M?(M[u]>=0?"+":"")+M[u].toFixed(4):"CH "+(u+1);a(_+" "+A,v,w,4.672,-1.922,2.014,.272),a(y[u].toFixed(4),"#effdff",w,4.262,-1.922,1.86,.382);let C=li(p,E,b);i(T,C,.013,v),s(T,C,v,.42,S*.21,.387)})}var vr=(...n)=>new F(...n),hu="#6ec7ff",uu="#ff86ae",ga="#ffbb6a",du="#49ffd0",fu="#152343",vo="#283a5f";function Q3(n,t,{box:e,hit:i,beam:s,packet:r},o){let a=n.lesson,{current:l,next:c,target:h,steps:d}=a,u=Math.max(...l,...c),f=4.31,m={section:"Training",l:2,token:n.tokens.length-1,head:0},x=p=>(p*100).toFixed(2)+"%";e(0,-.028,.225,9,.11,4.75,fu);for(let p of[-1,1])e(0,.205,p*2.046,8.98,.019,.024,uu,!0),e(p*f,.18,-.12,.37,.28,4.29,vo),e(p*f,2.31,-1.908,.224,4.47,.41,fu),e(p*f,2.31,-1.678,.062,4.38,.037,uu,!0),s(vr(p*f,4.53,-1.89),vr(p*f,.29,1.71),.106,vo,!1),s(vr(p*f,4.58,-1.795),vr(p*f,.28,1.81),.03,hu);e(0,4.56,-1.89,8.94,1.1,.43,fu),e(0,4.09,-1.642,8.86,.03,.021,vo),e(0,4.97,-1.648,8.86,.024,.028,uu,!0),o("STEP "+d+" / "+a.method,uu,-2.74,4.661,-1.654,2.78,.33),o("\u03B7 "+a.rate+"   T 1",ga,-2.74,4.282,-1.654,2.32,.243),o("LOSS  "+a.before.toFixed(4)+" \u2192 "+a.after.toFixed(4),"#fdf0fe",1.48,4.68,-1.645,5.65,.37);let g=n.vocab[h];o(g+"   "+x(l[h])+" \u2192 "+x(c[h]),du,1.48,4.315,-1.644,5.14,.294);for(let p=0;p<19;p++){let _=p===h,y=(p-9)*.426;e(y,.421,-.355,.396,.886,2.65,_?"#364973":vo),e(y,.379,1.66,.398,.092,1.78,_?ga:vo,_,new Cn().setFromAxisAngle(vr(1,0,0),Math.PI/6)),o(n.vocab[p],_?ga:"#c6dcf1",y,.434,1.69,1.718,.338,"ramp"),i(y,.433,.405,.9,{...m,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},1.682,1.45);let v=[];for(let[b,T]of[l[p],c[p]].entries()){let A=b?-1.24:.628,C=2.788*T/u,R=new it(b?du:hu).multiplyScalar(_?1.2:.615),P=_?.361:.311;e(y,.904+C/2,A,P,.105+C,.41,fu),e(y,.904+C/2,A+.215,P*.48,C+.021,.018,R,!0),e(y-P*.5-.01,.904+C/2,A,.018,C+.028,.09,R,!0),e(y,.958+C,A,P+.046,.054,.461,_?"#ffffff":R,!0),(_||T>.6*u)&&r(vr(y,.887,A+.23),vr(y,.992+C,A+.23),R,.69,p*.75,.337),v.push(vr(y,1.007+C,A)),i(y,.904+C/2,.389,C+.323,{...m,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},A,.61)}let[M,S]=v,w=_?ga:c[p]>=l[p]?du:hu,E=new it(w).multiplyScalar(_?.86:.16);s(M,S,_?.043:.016,E),(_||p%2===0)&&r(M,S,w,.423,p*.231,_?.638:.259),e(y,.035,2.436,.38,.065,.125,_?ga:vo,_),i(y,.44,.407,.622,{...m,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},1.982,.35)}e(0,-.089,2.513,6.72,.323,.187,vo),o("NOW",hu,-2.611,-.087,2.619,1.08,.29),o("TARGET   "+g,ga,-.121,-.087,2.619,3.69,.296),o("STEP +1",du,2.453,-.087,2.619,1.648,.282)}var us=(...n)=>new F(...n),$f="#0f1d38",_r="#243653",X0="#435878",ds="#60d5ff",xa="#70f4ca",Y0="#ffbc65",Qf="#ff7395",u7={Sign:Qf,Exponent:Y0,Fraction:ds,Integer:xa},q0=Math.PI*2;function ya(n,t){return t===0?"Sign":n.precision.startsWith("INT")?"Integer":t<=(n.bits===32?8:4)?"Exponent":"Fraction"}function tg(n,t,{box:e,beam:i,hit:s,dial:r,ring:o,packet:a},l,c,h,d){let u=n.layers[t],{store:f}=u,{reference:m,packet:x,errors:g,d:p,binary:_,raw:y,name:v}=Th(u,c,h),M={section:"Quantization",l:t,token:c,head:0},S=-1.95,w=2.68;e(-.04,.1,-.12,8.96,.27,1.94,_r),e(-.04,.173,.864,8.87,.032,.018,ds,!0);for(let D of[-3.78,-.1,1.7,3.86])i(us(D,.08,-.54),us(D*.4,1,-2.58),.21,_r,!1),i(us(D,.08,-.39),us(D*.4,1.13,-2.58),.04,ds);r(S,w,-.54,2.57,.68,_r),r(S,w,-.13,2.47,.31,$f),o(S,w,.039,2.416,.022,ds,!0),o(S,w,.049,2.33,.067,_r),o(S,w,.05,1.63,.064,X0),o(S,w,.055,1.108,.015,ds,!0);let E=f.bits===4?_:"0x"+y.toString(16).toUpperCase().padStart(f.bits/4,"0");l(v+" / "+f.precision,xa,S,w+.543,.084,1.74,.273),l(E,"#f0feff",S,w+.195,.091,1.978,.379),l(m[p].toFixed(5),ds,S,w-.181,.091,1.82,.242),l(x.values[p].toFixed(5),Y0,S,w-.47,.091,1.72,.242),l("\u0394 "+g[p].toExponential(1),Qf,S,w-.751,.091,1.451,.204);for(let D=0;D<64;D++){let z=q0*D/64;e(S+2.324*Math.sin(z),w+2.324*Math.cos(z),.065,.017,D%8?.048:.12,.015,D%8?X0:ds,!0,-z)}for(let D=0;D<f.bits;D++){let z=q0*D/f.bits,k=Math.sin(z),O=Math.cos(z),H=Math.min(.61,10.41/f.bits),W=S+1.93*k,nt=w+1.93*O,ot=Number(_[D]),st=u7[ya(f,D)],J=d===D,B=(ot?.447:.133)+(J?.29:0);e(W,nt,.051+B*.5,H,.624,B,J?X0:_r,!1,-z),e(W,nt,.054+B,H*.81,.486,.034,ot?st:new it(st).multiplyScalar(.075),!0,-z),e(S+2.21*k,w+2.21*O,B+.08,H*.94,.051,.028,J?"#ffffff":st,!0,-z),(J||ot)&&a(us(W,nt,.041),us(W,nt,B+.16),st,.68,D*.646,.34);let Y=q0*(.25-(D+.5)/f.bits);o(S,w,.073,1.55,.104,st,!0,Y+.021,Y+q0/f.bits-.021),J&&(o(S,w,.092,1.413,.05,"#ffffff",!0,Y+.015,Y+q0/f.bits-.015),i(us(S+k*1.06,w+O*1.06,.11),us(W,nt,B+.197),.033,"#ffffff"));let at=Math.min(.66,11.3/f.bits);s(W,nt,at,at,{...M,key:{scalar:p,bit:D},caption:ya(f,D)+" bit "+(f.bits-1-D)+" \xB7 "+ot},.05+B/2,B+.176)}let b=Math.max(.001,...m.map(Math.abs),...x.values.map(Math.abs)),T=n.cfg.attention==="MLA",A=T?1:2,C=f.width/A,R=Math.min(.91,4.21/C),P=D=>1.72+D*1.85+(T?.944:0),L=2.43;e(2.66,2.69,-.336,3.89,4.98,.811,$f);for(let D=0;D<A;D++){let z=P(D);e(z,L,.096,1.78,4.52,.17,_r),e(z,L,.209,1.66,4.38,.11,$f),l(T?"LATENT":D?"VALUE":"KEY",D?Y0:ds,z,4.926,.22,1.73,.31);for(let k=0;k<C;k++){let O=D*C+k,H=O===p,W=L+((C-1)/2-k)*R,nt=H?.735:.422;if(e(z,W,(nt+.2)/2,1.65,R*.95,nt-.2,H?X0:_r),H){e(z,W+R*.432,nt+.034,1.64,.026,.044,xa,!0),e(z,W-R*.432,nt+.034,1.64,.026,.044,xa,!0);let J=us(z-.82,W,nt+.13),B=us(.73,W,nt+.13);i(J,B,.03,xa),a(J,B,xa,.64,0,.37)}[m[O],x.values[O]].forEach((J,B)=>{let Y=.036+1.33*Math.abs(J)/b,at=W+(B?-.185:.185)*R;e(z-.749,at,nt+.057,.077,R*.249,.066,J<0?Qf:X0,J<0),e(z-.642+Y/2,at,nt+.056,Y,R*.28,.091,B?Y0:ds,!0)});let st=(T?"Latent":D?"Value":"Key")+" "+(k+1);s(z,W,1.66,R,{...M,key:{scalar:O,bit:-1},caption:st+" \xB7 "+m[O].toFixed(4)+" \u2192 "+x.values[O].toFixed(4)},(nt+.2)/2,nt+.012)}}for(let D of[.72,4.59])e(D,2.72,.204,.106,4.96,.68,_r),e(D,2.72,.55,.03,4.89,.026,ds,!0);l(f.stride+" B / TOKEN",Y0,2.645,.216,.926,2.93,.231)}var Os=(...n)=>new F(...n),pu="#0d1c39",_o="#243b61",tp="#060e22",mu="#547597",K0="#5ed9ff",d7="#ce8aff",Z0="#6cffd6",eg="#ffbe7a",ng=["#50f6e3","#66bcff","#c894ff","#ff84bd"];function ig(n,t,{box:e,beam:i,packet:s,hit:r},o,a,l){let{cache:c,store:h}=n.layers[t],d=!!c[0].latent,u=d?1:n.groups,f=P=>Math.floor(P*u/4),m=P=>.65+(P-(u-1)*.5)*x,x=u===4?1.56:u===2?2.39:3.07,g=m(0)-x/2,p=m(u-1)+x/2,_=h.pageSize*h.pages.length,y=n.cfg.layout==="Paged",v=.101,M=Math.min(.648,(3.88-v*(h.pages.length-1))/_),S=M*_+(h.pages.length-1)*v,w=.47+(3.88-S)*.5,E=w+S,b=p-g+1.67,T=.65-.72,A=E+.33;e(T,(E+w)/2,-.71,b,S+.44,.35,pu);for(let P of[-1,1]){let L=T+P*b*.5;e(L,E*.5,-.05,.156,E+.35,1.78,_o),e(L,E*.5,.848,.041,E+.33,.027,K0,!0),e(L,.05,-.084,.47,.125,2.06,_o),e(L,.08,.95,.36,.04,.028,K0,!0),i(Os(L,1,-1),Os(L*.31,1,-2.42),.105,_o,!1),s(Os(L,1,-1),Os(L*.31,1,-2.42),K0)}for(let P of[w-.106,E+.14])e(T,P,-.02,b,.22,1.65,_o),e(T,P,.812,b-.14,.024,.026,mu,!0);for(let P=0;P<4;P++){let L=(P-1.5)*1.74+.38,D=ng[P],z=f(P),k=m(z),O=Os(k,A-.04,.23),H=Os(L,5.5,-.26);e(H.x,H.y,H.z,1.25,.55,.57,_o),e(H.x,H.y-.223,H.z+.297,1.14,.036,.026,D,!0),o("HEAD "+(P+1),D,H.x,H.y,H.z+.29,1.17,.32);let W=l<0||P===l,nt=new it(D).multiplyScalar(W?.86:.29);O.x+=((P+.5)%(4/u)-2/u)*.14,i(O,H,.073,tp,!1);let ot=Os(0,0,.046);O.add(ot),H.add(ot),i(O,H,.037,nt),W&&s(O,H,D,.52,.13*P),r(H.x,H.y,1.28,.55,{section:"KV cache",token:a,head:P,l:t,caption:"Head "+(P+1)+" \xB7 "+(d?"latent":"group "+(z+1))},H.z,.57)}let C=l<0?-1:f(l);for(let P=0;P<u;P++){let L=m(P),D=d?"LATENT \xB7 4":"K"+(P+1)+" / V"+(P+1);e(L,A,.24,x-.03,.53,.89,pu),o(D,P===C?Z0:K0,L,A,.699,x-.08,.28),e(L,A+.23,.695,x-.16,.035,.02,P===C?Z0:mu,!0)}for(let P=0;P<h.pages.length;P++){let L=h.pageSize*M,D=E-P*(L+v)-L*.5,z=ng[P];e(T,D,-.458,b-.06,L,.077,tp),y&&(e(T,D+L*.5+.022,.824,b-.14,.035,.032,z,!0),o("P"+(P+1),z,p+.55,D,.959,.47,.282),e(p+.498,D,.81,.73,.38,.27,_o));for(let k=0;k<h.pageSize;k++){let O=P*h.pageSize+k,H=D+((h.pageSize-1)/2-k)*M,W=O<h.count,nt=(O+1).toString().padStart(2,"0")+"  "+(W?Array.from(n.tokens[O]).slice(0,12).join("")+(Array.from(n.tokens[O]).length>12?"\u2026":""):"FREE");o(nt,W?O===a?Z0:"#bccfed":mu,g-.72,H,.86,1.33,Math.min(.31,M*.93));for(let ot=0;ot<u;ot++){let st=m(ot),J=O===a&&(C<0||C===ot),B=h.bits===32?1:h.bits===8?.72:.54,Y=W?.62+(J?.26:0)+B*.076:.12;if(e(st,H,Y-B*.5,x-.052,M*.9,B,W?_o:pu),e(st,H,Y+.022,x-.133,M*.767,.041,tp),!W){e(st,H,Y+.055,x-.32,.026,.022,mu);continue}let at=d?c[O].latent:[...c[O].K[ot],...c[O].V[ot]],ut=(x-.27)/(at.length+(d?0:.53));if(at.forEach((mt,ne)=>{let V=ne-(at.length-1)*.5,Pt=st+(V+(d?0:Math.sign(V)*.265))*ut,Yt=Math.abs(Math.tanh(mt)),Vt=new it(d?eg:ne<4?K0:d7).multiplyScalar((J?1:.73)*(.133+Yt));e(Pt,H,Y+.069,ut*.755,M*.535,.079,Vt,!0)}),J){for(let mt of[-1,1])e(st,H+M*mt*.417,Y+.092,x-.108,.023,.031,Z0,!0);s(Os(st-x/2+.09,H-M*.417,Y+.12),Os(st+x/2-.09,H-M*.417,Y+.12),Z0,.45,0,.44)}let vt="Token "+(O+1)+" \xB7 "+(d?"latent":"KV "+(ot+1))+" \xB7 "+h.stride+" B / token";r(st,H,x-.026,M,{section:"KV cache",l:t,head:ot*(4/u),token:O,caption:vt+" \xB7 "+n.tokens[O]},Y-B*.5,B+.23)}}}let R=n.cfg.attention+"   "+n.cfg.precision+"   "+h.count+"/"+_+"   "+h.bytes+" B";e(T,w-.31,.733,b-.19,.44,.294,pu),o(R,eg,T,w-.306,.887,Math.min(4.4,b-.36),.334)}function sg(n,t,e){if(!n.length)return[];let i=Math.ceil(n.length/3),s=-1/0,r,o,a,l;for(let c=1;c<=i;c++){let h=Math.floor(t/c),d=Math.floor(e/Math.ceil(i/c)),u=Math.max(5,Math.floor(.081*Math.min(h,d))),f=h-2*u,m=d-2*u;if(f<22||m<22)continue;let x=0;for(let g of n)x+=Math.log(Math.min(m/g.height,f/g.width));x>s&&(s=x,r=c,o=h,a=d,l=u)}if(!r)throw new Error("Label atlas is full");return n.map(({width:c,height:h},d)=>{let u=Math.floor(d/3),f=Math.min((o-2*l)/c,(a-2*l)/h);return{x:Math.floor(o*(u%r+.5)),y:Math.floor(a*(Math.floor(u/r)+.5)),width:c*f,height:h*f,channel:d%3,pad:l}})}function gu(n=1024){let t=document.createElement("canvas");t.width=1024,t.height=n;let e=t.getContext("2d"),i=document.createElement("canvas"),s=i.getContext("2d");i.width=i.height=1;let r=new Xr(t);r.anisotropy=4;let o=new de({uniforms:{letters:{value:r},pixelRatio:{value:new Bt},base:{value:new it("#081422")}},vertexShader:`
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
    `}),a=[],l=[],c=[],h=[],d=null,u,f=new Map;function m(){c=[],a=[],l=[],h=[],f.clear()}function x(_,y,v,M,S,w,E,b="front"){_=String(_);let T=JSON.stringify([_,w,E]),A=f.get(T);A===void 0&&(f.set(T,A=c.length),c.push({text:_,width:w,height:E}));let C=new it(y);for(let[R,P]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let L=w*R/2,D=E*P/2;if(b==="up")a.push(v+L,M,S-D);else if(b==="summit"){let z=.515*L-.636*D,k=-.857*L-.382*D;a.push(v+z,M+.671*D,S+k)}else b==="ramp"?a.push(v-D,M+L*.5,S-L*Math.sqrt(.75)):b==="left"?a.push(v,M+D,S+L):a.push(v+L,M+D,S);l.push(C.r,C.g,C.b),h.push(A,R,P)}}function g(){e.globalCompositeOperation="source-over",e.fillStyle="#000",e.fillRect(0,0,t.width,t.height),e.globalCompositeOperation="lighter";let _=M=>2*Math.ceil(M/2),y=Math.max(1,...u.map(M=>_(M.width))),v=Math.max(1,...u.map(M=>_(M.height)));i.width<y&&(i.width=y),i.height<v&&(i.height=v),s.textAlign="center",s.textBaseline="middle";for(let[M,{x:S,y:w,width:E,height:b,channel:T}]of u.entries()){let A=_(E),C=_(b),{text:R}=c[M],P=Math.max(1,Math.floor(b*.76)),L=k=>{s.font="600 "+k+"px monospace";let O=s.measureText(R);return{w:Math.max(O.width,O.actualBoundingBoxLeft+O.actualBoundingBoxRight,1),h:Math.max(O.actualBoundingBoxAscent+O.actualBoundingBoxDescent,1),x:.5*(O.actualBoundingBoxLeft-O.actualBoundingBoxRight),y:.5*(O.actualBoundingBoxAscent-O.actualBoundingBoxDescent)}},D=P,z=L(D);for(;D>1&&(z.w>E*.95||z.h>b*.92);)D=Math.max(1,Math.min(D-1,Math.floor(D*Math.min(E*.95/z.w,b*.92/z.h)))),z=L(D);s.globalCompositeOperation="source-over",s.clearRect(0,0,A,C),s.fillStyle="#fff",s.fillText(R,A*.5+z.x,C*.5+z.y),s.globalCompositeOperation="source-in",s.fillStyle=["#ff0000","#00ff00","#0000ff"][T],s.fillRect(0,0,A,C),e.drawImage(i,0,0,A,C,S-A*.5,w-C*.5,A,C)}r.needsUpdate=!0}function p(){let _=JSON.stringify(c);_!==d&&(u=sg(c,t.width,t.height),g(),d=_);let y=[],v=[],M=[];for(let b=0;b<h.length;b+=3){let{x:T,y:A,width:C,height:R,channel:P,pad:L}=u[h[b]];y.push((T+h[b+1]*C*.5)/t.width,1-(A-h[b+2]*R*.5)/t.height),v.push(h[b+1]*.5,h[b+2]*.5),M.push(+(P===0),+(P===1),+(P===2),L)}let S=new ge;S.setAttribute("position",new se(a,3)),S.setAttribute("uv",new se(y,2)),S.setAttribute("tile",new se(M,4)),S.setAttribute("localFace",new se(v,2)),S.setAttribute("ink",new se(l,3));let w=new xe(S,o),E=new Ye;return w.onBeforeRender=b=>{b.getCurrentViewport(E),o.uniforms.pixelRatio.value.set(E.z/innerWidth,E.w/innerHeight)},w}return{begin:m,plaque:x,finish:p}}function ep(n,t){let e=n.routing[n.expert],i=n.downWeights[t],s=0,r=0,o=0;return{terms:i.map((l,c)=>{let h=l*n.product[c]*e;return h>0?s+=h:r+=h,o=Math.max(o,Math.abs(h)),h}),plus:s,minus:r,route:e,peak:o,net:n.down[t]}}function rg(n,t){let e=n.down.map((r,o)=>ep(n,o)),i=Math.max(1e-12,...e.flatMap(r=>[r.plus,-r.minus])),s=[];for(let[r,{terms:o,plus:a,minus:l}]of e.entries())for(let c of[-1,1]){let h=c>0?a:l;if(!h)continue;let d=c>0?Math.max(...o):Math.min(...o),u=o.indexOf(d),f=Math.abs(h)*2.54/i;s.push({channel:r,neuron:u,x:t+c*.527,y:.564+f*.5,z:(r-7.5)*.35,h:f,side:c,sum:h})}return s}var va=(...n)=>new F(...n),fs="#25345c",np="#101e36",og="#a4bfe3",j0="#46f7d4",Bs=Gi.map(([,,n])=>n);function ag(n,t,{box:e,hit:i,beam:s,packet:r,cylinder:o},a,l,c,h){let d=n.layers[t].rows[l],u=Math.max(0,c),f=h<0?Ih(d,c):h,m=[];Gi.forEach(([,_],y)=>{let v=(y-1.5)*1.71,M=Bs[y],S=y===3?u:f;e(v,.21,0,1.57,.44,6.25,fs),e(v,.38,0,1.47,.22,6.15,np),e(v,.052,0,1.5,.04,6.3,M,!0);for(let w of[-1,1]){let E=v+w*.713;e(E,.45,0,.09,.22,6.08,fs),e(E,.564,0,.024,.014,6.06,M,!0);for(let b=0;b<16;b++)e(E,.565,(b-7.5)*.35,.084,.02,.024,b%4?M:og,!0)}e(v,.39,3.109,1.62,.63,.144,fs),a(_.toUpperCase(),M,v,.41,3.184,1.58,.4);for(let w of u2(d,y,S)){let{x:E,z:b,w:T,d:A,tip:C,base:R,active:P,strength:L,caption:D}=w,z=y===3?32+A:{neuron:A,index:u},k={section:"Feed-forward",l:t,head:0,token:l,key:z,caption:D};if(o(w,k),P){m.push(va(E,C,b)),e(E,C+.07,b,.112,.135,.125,M,!0),i(E,C+.07,.112,.135,k,b,.125);for(let O of[-1,1]){let H=E+O*(T+.017);e(H,R+.035,b,.042,.096,.285,M,!0)}}(P||L>.46)&&r(va(E-T,R,b),va(E-T,C,b),M,.32+.19*L,A*.614,.27)}});for(let _ of rg(d,1.5*1.71)){let{channel:y,neuron:v,x:M,y:S,z:w,h:E,sum:b,side:T}=_,A=T>0?j0:"#ff4777",C={neuron:v,index:y},R=(T>0?"Positive":"Negative")+" \xB7 C"+(y+1)+" \xB7 "+b.toFixed(4)+" \xB7 N"+(v+1);e(M,S,w,.116,E,.177,fs),e(M,S,w,.075,E,.19,new it(A).multiplyScalar(.66),!0),e(M,S+E*.5,w,.142,.045,.211,A,!0),i(M,S,.143,E+.05,{section:"Feed-forward",l:t,head:0,token:l,key:C,caption:R},w,.213)}let x=3.97;for(let _ of[-1,1]){let y=2.56*_;for(let v=0;v<4;v++){let M=(v-1.5)*.676,S=Bs[v];e(M,-1.16,y,.18,2.36,.2,fs),e(M,-1.16,y+_*.102,.033,2.36,.01,S,!0),e(M,-.22,y,.31,.45,.34,np),e(M,-.439,y,.34,.046,.35,S,!0)}e(0,-.016,y,5.8,.14,.46,fs)}let g=m.map((_,y)=>{let v=va(_.x,x,_.z);s(_,v,.029,Bs[y]),y===0||y===1?r(_,v,Bs[y],.65,0):r(v,_,Bs[y],.65,-.65);let M={section:"Feed-forward",l:t,token:l,head:0,key:{neuron:f,index:u},caption:Gi[y][1]+" "+((y===3?u:f)+1)+" \xB7 "+d[Gi[y][0]][y===3?u:f].toFixed(4)};return e(v.x,v.y-.055,v.z,.246,.165,.221,fs),e(v.x,v.y-.027,v.z,.251,.067,.226,Bs[y],!0),e(v.x,v.y+.062,v.z,.117,.11,.12,"#ecfaff",!0),i(v.x,v.y,.264,.274,M,v.z,.24),v}),p=(_,y,v,M)=>{r(_,y,v,.6,-.34,.5,M);let S=new Yr(_,_.clone().lerp(y,.5).add(va(0,M,0)),y),w=_;for(let E=1;E<=20;E++){let b=S.getPoint(E/20);s(w,b,.028,v),w=b}};p(g[0],g[2],Bs[0],1.55),p(g[1],g[2],Bs[1],.47),p(g[2],g[3],Bs[3],1.12),d.routing.length>1&&d.routing.forEach((y,v)=>{let M=(v-1.5)*1.72,S=-3.16,w=d.expert===v,E="E"+(v+1)+" "+(y*100).toFixed(1)+"%",b=w?j0:og;if(e(M,2.36,S,.056,4.04,.07,fs),e(M,4.48,S,1.61,1.25,.34,np),e(M,4.48-.42,S+.18,1.45,.123,.06,fs),e(M-1.45*(1-y)/2,4.48-.42,S+.22,y*1.45,.12,.04,b,!0),e(M,4.48+.573,S,1.61,.044,.41,w?j0:fs,w),a(E,b,M,4.48+.11,S+.178,1.52,.41),w){let T=va(M,4.0200000000000005,S+.17);for(let A of[g[0],g[1]])s(T,A,.021,j0),r(T,A,j0,.62)}i(M,4.48,1.6,1.24,{section:"Feed-forward",l:t,token:l,head:0,caption:"Expert "+(v+1)+(w?" \xB7 routed":"")+" \xB7 "+(y*100).toFixed(2)+"%"},S,.42)})}var _a="#25395b",lg="#101d34",J0="#456180",bo="#57f5cf",xu="#ca9efe",cg="#5edaff",f7="#ff8cba",$0=Math.PI*2,bi=(...n)=>new F(...n);function p7(n){let t=[],e=[[],[]],i=[[],[]],s=[[],[]],r=[[],[]],o=[],a=[],l=new pe,c=new Cn,h=bi(),d=bi(),u=new ue,f=bi(0,0,1),m=new wn;function x(E,b,T,A,C,R,P,L,D=!1,z=0){let k=Number(D);l.compose(bi(b,T,A),z?.isQuaternion?z:c.setFromAxisAngle(f,z),bi(C,R,P)),u.getNormalMatrix(l);let O=new it(L),H=E.attributes,W=E.index?.array,nt=e[k].length/3;for(let ot=0;ot<(W?.length??H.position.count);ot++)i[k].push(nt+(W?W[ot]:ot));for(let ot=0;ot<H.position.count;ot++)h.fromBufferAttribute(H.position,ot).applyMatrix4(l),D||d.fromBufferAttribute(H.normal,ot).applyNormalMatrix(u),e[k].push(h.x,h.y,h.z),D||r[k].push(d.x,d.y,d.z),s[k].push(O.r,O.g,O.b)}let g=(...E)=>x(m,...E),p=(E,b,T,A,C,R,P=!1,L=0,D=$0)=>{let z=Math.max(4,Math.ceil(84*(D-L)/$0)),k=new $a(A-C,A,z,1,L,D-L);x(k,E,b,T,1,1,1,R,P),k.dispose()},_=(E,b,T,A,C,R)=>{let P=new Za(A*.96,A,C,64);P.rotateX(Math.PI*.5),x(P,E,b,T,1,1,1,R),P.dispose()},y=bi(0,1,0);function v(E,b,T,A,C=!0){let R=b.clone().sub(E),P=R.length();P<1e-5||g((E.x+b.x)/2,(E.y+b.y)/2,(E.z+b.z)/2,T,P,T,A,C,c.setFromUnitVectors(y,R.normalize()))}function M(E,b,T,A=.8,C=0,R=.48,P=0){a.push([...E.toArray(),P?8:7,P||R,A,C,...new it(T).toArray(),...b.toArray()])}function S(E,b,T,A=.31,C=0){let R=E.length-1,P=new it(T).toArray();for(let L=0;L<R;L++){let D=E[L],z=E[L+1];v(D,z,b,T),A&&a.push([...D.toArray(),9,R,A,C-L/R,...P,...z.toArray()])}}return{box:g,beam:v,strand:S,packet:M,packets:a,dial:_,ring:p,hit:(E,b,T,A,C,R=0,P=.7)=>o.push({box:new me().setFromCenterAndSize(bi(E,b,R),bi(T,A,P)),data:C}),zones:o,cylinder(E,b){t.push(E),o.push({cell:E,data:b})},finish(E,b){t.length&&E.add(jh(t,n)),m.dispose(),e.forEach((T,A)=>{let C=new ge;C.setAttribute("position",new se(T,3)),C.setAttribute("color",new se(s[A],3)),C.setIndex(i[A]),r[A].length&&C.setAttribute("normal",new se(r[A],3)),E.add(new xe(C,b[A]))})}}}function m7(n,{box:t,dial:e,ring:i,hit:s},r){let o=n.tokens.length;n.tokens.forEach((a,l)=>{let{x:c,y:h,r:d,pitch:u}=C0(o,l),f=n.cfg.position==="RoPE"?bo:n.cfg.position==="None"?J0:cg;t(c,h*.5,-.07,.094,h,.13,_a),t(c+.03,h*.5,.008,.025,h,.022,f,!0),e(c,h,.01,d,.18,lg),i(c,h,.105,d*.96,d*.095,_a),i(c,h,.115,d*.932,.019,f,!0),i(c,h,.119,d*.825,.016,J0,!0);for(let p=0;p<24;p++){let _=p*$0/24,y=d*.777;t(c+y*Math.cos(_),h+y*Math.sin(_),.123,d*(p%6?.043:.128),.012,.012,p%6?J0:cg,!0,_)}if(n.cfg.position!=="Sinusoidal"){let p=n.cfg.position==="RoPE";ri(4,l).forEach((y,v)=>{let M=p?y:0,S=p?v?xu:bo:J0,w=wf(d,v);i(c,h,.133+v*.04,w,.016,J0),M!==0&&i(c,h,.14+v*.04,w,.025,S,!0,0,M%$0);let E=w*Math.cos(M),b=w*Math.sin(M);t(c+E/2,h+b/2,.157+v*.04,w,.021,.018,S,!0,M),i(c+E,h+b,.173+v*.04,.048,.047,S,!0)})}else n.offsets[l].forEach((p,_)=>{let y=_*$0/16,v=Tf(d,p);t(c+Math.cos(y)*v/2,h+Math.sin(y)*v/2,.16,v,.032,.02,p<0?f7:bo,!0,y)});e(c,h,.22,.037,.07,_a);let x=Array.from(a).slice(0,14).join("");r(l+1+" / "+x,f,c,h-d-.123,.129,u*.94,.21);let g=n.cfg.position==="RoPE"?" \xB7 "+ri(4,l).join(" / ")+" rad":" \xB7 "+n.cfg.position;s(c,h-.109,u*.94,d*2+.25,{section:"Position",l:0,token:l,head:0,caption:a+g})})}function g7(n,t,{box:e,hit:i},s,r,o,a){let{input:l,stat:c,site:h}=os(n,t,r,a),u=1.44/Math.max(1,...l.map(Math.abs),...c.output.map(Math.abs));e(0,1.88,-.095,6.9,3.72,.25,lg);for(let m=0;m<9;m++)e(0,1.87+.36*(m-4),.04,6.57,.01,.012,m===4?"#929aba":"#26314d",!0);for(let m=0;m<16;m++){let x=(m-7.5)*.403;m===o&&(e(x,1.87,.061,.39,3.07,.018,"#283148",!0),e(x,.29,.129,.39,.045,.03,"#ffcc80",!0));for(let[g,p]of[l[m],c.output[m]].entries()){let _=u*p,y=x+(g?.077:-.077),v=g?bo:xu;e(y,1.87+_/2,.112,.127,Math.max(.016,Math.abs(_)),.127,_a),e(y,1.87+_/2,.185,.092,Math.max(.015,Math.abs(_)),.013,new it(v).multiplyScalar(.61),!0),e(y,1.87+_,.16,.14,.026,.135,v,!0)}i(x,1.87,.395,3.45,{section:"Normalization",l:t,token:r,head:0,key:{channel:m,site:h},caption:"Channel "+(m+1)+" \xB7 "+l[m].toFixed(3)+" \u2192 "+c.output[m].toFixed(3)},.16,.127)}for(let m of[-1,1])e(m*3.44,1.87,0,.12,3.88,.41,_a),e(m*3.44,1.87,.211,.034,3.84,.022,bo,!0),e(0,1.87+m*1.86,0,6.88,.117,.44,_a);s("INPUT",xu,-2.37,.159,.165,1.46,.17),s(o<0?"16 CHANNELS":"CHANNEL "+(o+1),"#ffd494",0,.159,.165,2.45,.17),s("OUTPUT",bo,2.37,.159,.165,1.46,.17);let f=n.cfg.norm==="LayerNorm";f&&e(0,1.87+c.mean*u,.27,6.4,.023,.03,"#ffbd60",!0),s(["SELF","MLP","CROSS"][h],xu,-2.47,3.52,.17,1.06,.23),s(n.cfg.norm,bo,-.75,3.52,.17,1.76,.23),s("T"+(r+1)+" \xB7 "+(f?"MEAN "+c.mean.toFixed(3):"RMS "+c.rms.toFixed(3)),"#ffcc79",1.85,3.52,.17,2.34,.23)}function hg(n,t,e,i,s,r,o){let a=[new t0({metalness:.56,roughness:.415,vertexColors:!0}),new $i({vertexColors:!0})],l=null,c=null,h={query:-1,h:0,key:-1},d,u,f=[],m,x=0,g=0,p=0,_,y=-1,v=-1,M=-1;function S(){u&&(l=c=null,n.remove(u),t.packets(),u.traverse(C=>C.geometry?.dispose()),u=null,f=[])}function w(C){p=C,u.userData.instrument===4?(u.position.y=.62+s.getComponent(g),u.scale.set(1,Math.max(1e-4,C),1),u.visible=C>.012):u.scale.setScalar(Math.max(1e-4,C)),e.set(u.position.x,C,u.userData.instrument),t.refresh()}function E(){if(S(),![1,2,3,4,5,6,7,9,10,11,12,13,14].includes(x))return;if((x===11||x===12)&&!m.encoder){x=0,_=null,e.set(0,0,0);return}u=new ki,u.userData.instrument=x,u.userData.narrow=innerWidth/innerHeight<.76,u.rotation.y=x>=4?0:-Math.PI/2,x===14?(u.rotation.y=-Math.PI/2,u.position.set(y0(g),x0,0)):x===13?(u.rotation.y=-Math.PI/2,u.position.set(oi,ha,0),u.add(o.build(m,!0))):x>=11?(u.position.set(-7.94+7*g,8.35,x===11?-11:-5.77),u.rotation.y=-Math.PI/2):x===1?u.position.set(-13,tu,0):x===4?u.position.set(-7.97+g*7,3.74,0):x===6?u.position.set(-7.9+7*g,-3.45,7.63):x===9?u.position.set(2.65,-3.75,7.45):x===10?u.position.set(-3.5+7*g,-3.75,7.45):x===5?u.position.set(-8+7*g,-3.75,7.45):u.position.set(x===2?E0:(x===7?-4.7:-9.6)+g*7,x===7?5.86:x===2?A0:io,0);let C=p7(r);if(d??=gu(512),d.begin(),x===14)l=z3(m,g,C,d.plaque,i);else if(x===13)a2(m,C,d.plaque);else if(x>=11)W3(m,g,C,d.plaque,h.query,h.h,h.key,x===12);else if(x===4)J3(m,g,C,d.plaque,i);else if(x===2)m7(m,C,d.plaque);else{let R={1:q3,3:g7,5:ig,6:$3,7:ag,9:Q3,10:tg}[x],P=m.tokens[y]?y:m.tokens.length-1;x===3&&(c=r3(m,g,P,M)),R(m,g,C,d.plaque,P,v,M)}C.finish(u,a),C.packets.length&&t.packets(C.packets,u),u.add(d.finish()),n.add(u),f=C.zones,w(p)}function b(C,R=0,P=!1){[1,2,3,4,5,6,7,9,10,11,12,13,14].includes(C)||(C=0);let L=innerWidth/innerHeight<.76,D=x!==C||g!==R||(C===4||C>=11)&&u?.userData.narrow!==L;if(!C&&!u)return;x=C,C&&(g=R),C&&D&&(p=0,E());let z=C?1:0;P||matchMedia("(prefers-reduced-motion: reduce)").matches?(_=null,w(z),C||S()):_={from:p,to:z,start:performance.now()}}function T(C){if(!_)return;let R=_e.smoothstep(C-_.start,0,u.userData.instrument===4?1100:860);w(_e.lerp(_.from,_.to,R)),R>=1&&(_=null,x||S())}function A(C){if(!x||!u||p<.25)return;u.updateMatrixWorld();let R=C.clone().applyMatrix4(u.matrixWorld.clone().invert()),P=bi(),L=null,D=1/0;for(let z of f){if(z.resolve){let O=z.resolve(R);if(!O)return;let H=new me(bi(-3.645,-3.645,-.47),bi(3.645,3.645,.67));return{...O,dial:!0,box:H.applyMatrix4(u.matrixWorld)}}let k=z.cell?ua(z.cell,R):R.intersectBox(z.box,P)?P.distanceTo(R.origin):1/0;k<D&&(L=x===2?{...z.data,dial:!0,box:z.box.clone().applyMatrix4(u.matrixWorld)}:z.data,D=k)}return L}return{set:b,animate:T,pick:A,subject(){if(!x||!u)return;let C=[];for(let{geometry:R}of u.children){if(!R?.attributes.position.count)continue;R.boundingBox||R.computeBoundingBox();let{min:P,max:L}=R.boundingBox;for(let D of[P.x,L.x])for(let z of[P.y,L.y])for(let k of[P.z,L.z])C.push(bi(D,z,k).applyQuaternion(u.quaternion).add(u.position))}return C},delay(C){_&&(_.start+=C)},source(C,R,P){C===h.query&&R===h.h&&P===h.key||(h={query:C,h:R,key:P},x>=11&&E())},previewScore(C){l&&(l.preview=C)},raisedGate:()=>x===3?c:null,score:()=>x===14?l:null,edge(){(x===4||x===14)&&E()},channel(C=-1,R=-1,P=-1){y===C&&v===R&&M===P||(M=P,y=C,v=R,(x===1||x>=3&&x!==4&&x<11)&&E())},load(C){m=C,x&&E()}}}function ug(n,t,e){let i=n.index.setUsage(ns),s=i.array.slice(),r=i.array;return(o,a)=>{let l=0;for(let c of t){let{bounds:h,offset:d,plane:u}=c;if(!o.intersectsBox(h))continue;let{min:f,max:m}=h;for(let x=0;x<3;x++){if(u>=0&&x!==u)continue;let g=x===0?"x":x===1?"y":"z",p=d+(u<0?x*12:0),_=a[g]>m[g]?p:a[g]<f[g]?p+6:-1;if(Math.min(Math.abs(a[g]-f[g]),Math.abs(a[g]-m[g]))<.085){for(let y=0;y<12;y++)r[l++]=s[p+y];continue}if(!(_<0))for(let y=0;y<6;y++)r[l++]=s[_+y]}}e&&(l=e(o,a,r,l)),n.setDrawRange(0,l),l&&(i.clearUpdateRanges(),i.addUpdateRange(0,l),i.needsUpdate=!0)}}function dg(n,t,e,i,s){let r=n.index.setUsage(ns),o=r.array.slice();r.array=o;let a=new me;return(l,c,h)=>{s.value=h;let d=l.planes[5],u=d.normal,f=0;for(let m of t){if(!i(m.data))continue;if(a.copy(m.bounds),m.bank>=0){let g=e.getComponent(m.bank);a.max.y+=g,m.data?.stem||(a.min.y+=g)}if(!l.intersectsBox(a))continue;let x=m.range;if(m.options.length){let{min:g,max:p}=a,_=d.constant+u.x*(u.x>0?g.x:p.x)+u.y*(u.y>0?g.y:p.y)+u.z*(u.z>0?g.z:p.z);for(let y of m.options){if(y.limit>_*h)break;x=y.indices}}o.set(x,f),f+=x.length}n.setDrawRange(0,f),f&&(r.clearUpdateRanges(),r.addUpdateRange(0,f),r.needsUpdate=!0)}}function fg(n,{V:t,box:e,led:i,base:s,arch:r,glow:o,path:a,plaque:l,seed:c,zone:h,facadeGlass:d}){let u="#ffb44a",f="#ffdb83",m="#191e34",{ranking:x}=n;s(14.04,4.45,u),r(11.98,u);let g=Vh;x.forEach(({token:p,p:_},y)=>{let v=Vi(y,x.length),{height:M,x:S,z:w}=cs(y,x,n.heightScale),E=g+M,b=_/x[0].p,T=new it(f).multiplyScalar(.55+.45*Math.sqrt(b));h("Output",2,S,(E-2.5)/2,w,.85,E+3.24,1.06,0,n.tokens.length-1,p+" \xB7 "+(_>0&&_<5e-5?"<0.01":(_*100).toFixed(2))+"%",y);let A=new it(u).multiplyScalar(.58);e(S,-2.645,w,.83,.43,1.075,m),i(S,-2.46,w,.89,.026,1.085,A),e(S,-2.405,w,.806,.07,.982,"#45516e"),M>1e-4&&e(S,g+M/2,w,.702,M,.89,new it(b,y/19,0),d);for(let C of[-1,1])i(S+.425,-2.63,w+C*.36,.01,.125,.035,T),i(S+C*.35,E+.068,w,.023,.035,.884,T);e(S,E+.038,w,.79,.079,1.01,"#574857"),e(S,E+.092,w,.724,.067,.909,"#141c30"),i(S,E+.087,w,.748,.016,.967,T),l(p,"#fff0d1",S+.037,E+.249,w+.011,.98,.34,"summit"),o(S,E+.16,w,y<3?1.82:.58,u),c(S+.375,g,w,2,M,.28+.11*b,f),a(C=>Hh({x:S,z:w},v,C,t()),8,.013+.033*b,T)})}function pg(n){let t=new Bt(-1,-1),e=new de({side:Yn,uniforms:{selection:{value:n},activeTile:{value:t}},vertexShader:`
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
      }`}),i;function s(o,a=!1){let l=[],c=[],h=[],d=[];i=o.layers.map(f=>f.rows),a||i.forEach((f,m)=>{let x=1.47/f.length;f.forEach(({heads:g},p)=>g[0].weights.forEach((_,y)=>{let v=-9.6+7*m+1.84+x*(y-(f.length-1)/2),M=2.01-x*(p-(f.length-1)/2),S=l.length/3;for(let[w,E]of[[-1,-1],[1,-1],[1,1],[-1,1]])l.push(v+w*.405*x,M+E*.405*x,3.55),c.push(p,y,m),h.push(...g.map(b=>b.weights[y]));d.push(S,S+1,S+2,S,S+2,S+3)}))});for(let{rank:f,d:m,value:x,y:g,z:p,fraction:_,threshold:y}of Uh(o)){let v=l.length/3;for(let[M,S]of[[-1,-1],[1,-1],[1,1],[-1,1]])a?l.push(p+M*.132,g+S*.132,.061):l.push(oi,g+S*.132,p+M*.132),c.push(m,f,-1),h.push(Math.sign(x)*_,y,M,S);d.push(v,v+1,v+2,v,v+2,v+3)}let u=new ge;for(let[f,m,x]of[["position",l,3],["cell",c,3],["weights",h,4]])u.setAttribute(f,new se(m,x));return u.setIndex(d),new xe(u,e)}function r(o,a){let l=i[o],c=Math.floor((n.x-1)/4)===o?(n.x-1)%4:0,h=m=>Math.max(0,Math.min(l.length-1,Math.floor((.5+m/1.47)*l.length))),d=h(a.x-(-9.6+7*o+1.84)),u=h(2.01-a.y),f=l[u].heads[c].weights[d];return{section:"Attention",l:o,head:c,token:u,key:d,caption:"Q"+(u+1)+" \u2192 K"+(d+1)+" \xB7 "+(f?(f*100).toFixed(2)+"%":"Masked")}}return{build:s,cellAt:r,mark:(o,a)=>t.set(o,a)}}var yu=[.0025,.005,.0075,.01,.015,.02,.03,.04,.06,.08],x7=yu.map(n=>n*n);function mg(n,t,e,i,s){if(e-t<2)return[];let r=new Uint8Array(e-t),o=n[t].clone(),a=o.clone(),l=0;function c(u,f,m){a.subVectors(n[u],f);let x=m>0?Math.max(0,Math.min(1,a.dot(o)/m)):0;return a.addScaledVector(o,-x)}function h(u,f,m){if(f-u<=1)return;let x=n[u],g=o.subVectors(n[f],x).lengthSq(),p=-1,_;for(let v=u+1;v<f;v++){let M=c(v,x,g).lengthSq();M>p&&(p=M,_=v)}let y=0;for(;y<m&&p>x7[y];)y++;r[_-t]=y,l|=1<<y,h(u,_,y),h(_,f,y)}h(t,e,yu.length);let d=[];for(let u=0;u<yu.length;u++){if(!(l&1<<u))continue;let f=yu[u],m=[],x=t;for(let g=t+1;g<=e;g++){if(g<e&&r[g-t]<=u)continue;let p=i+2*x,_=i+2*g;if(m.push(p,p+1,_,_,p+1,_+1),g>x+1){let y=n[x],v=o.subVectors(n[g],y).lengthSq();for(let M=x+1;M<g;M++)r[M-t]===u&&s(M,c(M,y,v),f)}x=g}d.push({limit:f,indices:new Uint32Array(m)})}return d}function gg(n,t,e,i){let s={value:0},r=new de({defines:i?{CURVE_DETAIL:1}:{},side:Yn,uniforms:{rowScope:e,tolerance:s,selection:{value:n},rise:{value:t}},vertexShader:`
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
      }`}),o=[],a=[],l=[],c=[],h=[],d=[],u=[];function f(w){if(!w)return!0;let{l:E,head:b,token:T,stem:A}=w,C=Math.floor((n.x-1)/4)===E;if(C&&n.x!==E*4+b+1)return!1;if(A)return!0;let R=C&&n.y>=0?n.y:e.value;return R<0||T===R}let m=[],x=[],g=new F;function p(w,E,b,T,A=null,C=null){let R=Array.from({length:E+1},(H,W)=>w(W/E));if(C){let H=new me().setFromPoints(R).expandByScalar(1.4);a.push({points:R,width:b,bounds:H,bridge:C})}let P=new it(T),L=l.length/3,D=(H,W,nt)=>{let ot=(L+2*H)*4;for(let st of[ot,ot+4])x[st]=W.x,x[st+1]=W.y,x[st+2]=W.z,x[st+3]=nt};if(i)for(let H=0;H<R.length;H++)x.push(0,0,0,0,0,0,0,0);let z=E>=64?12:E>=20?10:E,k=u.length;for(let H=0;H<E;H+=z){let W=Math.min(E,H+z);m.push({options:i?mg(R,H,W,L,D):[],bounds:new me().setFromPoints(R.slice(H,W+1)).expandByScalar(.18),bank:A?.l??-1,data:A,offset:k+H*6,count:(W-H)*6})}let O=A?A.l*4+A.head+1:0;A&&!A.stem&&o.push({data:A,points:R,width:b,id:O});for(let H=0;H<=E;H++){let W=l.length/3,nt=R[H];g.subVectors(R[Math.min(H+1,E)],R[Math.max(0,H-1)]).normalize();for(let ot of[-1,1])l.push(nt.x,nt.y,nt.z),c.push(g.x,g.y,g.z),d.push(b*ot,A?.stem?-O:O,A?.token??-1,A?.stem?H/E:A?.key??-1),h.push(P.r,P.g,P.b);H&&u.push(W-2,W-1,W,W,W-1,W+1)}}function _(w){let E=new ge;for(let[b,T,A]of[["position",l,3],["axis",c,3],["hue",h,3],["edge",d,4]])E.setAttribute(b,new se(T,A));if(E.setIndex(u),w){for(let b of m)b.range=E.index.array.subarray(b.offset,b.offset+b.count);E.setAttribute("chord",new se(x,4)),w.push(dg(E,m,t,f,s))}return m=[],x=[],E.computeBoundingSphere(),E.boundingSphere.radius+=4,l=[],c=[],h=[],d=[],u=[],new xe(E,r)}let y=new F,v=new F;function M(w,E,b,T,A){let C=null;for(let{points:R,width:P,id:L,data:D}of o)if(!(D.l!==A||!f(D)))for(let z=1;z<R.length;z++){let k=w.distanceSqToSegment(R[z-1],R[z],y),O=v.subVectors(y,w.origin).dot(w.direction);O>E&&O<b&&O<T&&k<(P*.55+O*3.2/innerHeight)**2&&(C={...D,d:O},T=O)}return C}function S(w,E,b,T){let A=null,C=1/0,R=null;for(let{points:P,bounds:L,width:D,bridge:z}of a)if(w.intersectsBox(L)){if(z.peak){let k=.025281-w.distanceSqToPoint(z.peak);if(k>=0){let O=v.subVectors(z.peak,w.origin).dot(w.direction)-Math.sqrt(k);O>=E&&O<b&&O<T&&(R=z,T=O)}}if(!R)for(let k=1;k<P.length;k++){let O=w.distanceSqToSegment(P[k-1],P[k],y),H=v.subVectors(y,w.origin).dot(w.direction);if(H<E||H>b||H>T+.05)continue;let W=D*.5+H*2.1/innerHeight;if(O>W*W)continue;let nt=O/(H*H);nt>=C||(A=z.segments?z.segments[k]:z,C=nt)}}return R??A}return{crossHit:S,visible:f,begin(){o=[],a=[]},path:p,finish:_,intersect:M,line(w,E,b,T){p(A=>A===0?w:E,1,b,T)}}}var tc=n=>Math.min(.713,4.05/n),ec=(n,t)=>-11+(n-(t-1)/2)*Math.min(.86,5/t),nc=2.399;function xg({encoder:n,tokens:t}){let e=n.tokens.length,i=kh(n,s=>ec(s,e),nc,tc(e));return i.forEach(({cells:s},r)=>{for(let o of s)o.caption="Source "+(r+1)+" \xB7 "+o.caption,o.section="Source input",o.key={query:r,channel:o.d},o.token=t.length-1}),i}var sp=new it("#ffc066"),y7=new it("#ff507d"),Vs=11.3,Si=7.011,Mi=.857,ba=1.056,rp=.308,ic=n=>6.425-rp*n,Hs=(...n)=>new F(...n),vu=(n,...t)=>new me().setFromCenterAndSize(n,Hs(...t)),ip=[[-1,-1],[1,-1],[1,1],[-1,1]];function yg({encoder:n,tokens:t}){let e=n.tokens.length,i=tc(e),s=Math.max(...n.context.flat().map(Math.abs),1e-10);return n.context.map((r,o)=>{let a=ec(o,e),l=n.tokens[o],c=t.length-1,h="Memory "+(o+1)+" \xB7 "+l,d={section:"Cross-attention",head:0,l:0,token:c,caption:h,key:{query:c,key:o}},u=r.map((p,_)=>{let y=Vs+(Math.floor(_/4)-1.5)*.381,v=(_%4-1.5)*.213*i,M=Hs(y,Si,a+v);return{...d,p:M,value:p,d:_,energy:Math.abs(p)/s,tint:p<0?y7:sp,box:vu(M,.377,.01,.211*i),caption:h+" \xB7 C"+(_+1)+" \xB7 "+p.toFixed(5),key:{...d.key,channel:_}}}),f=[-1,1].map(p=>u.map(_=>({..._,box:vu(Hs(Vs,ic(_.d),a+p*.5*i),1.42,rp,.008)}))),m=vu(Hs(Vs,.5*(ba+Si),a),2*Mi,Si-ba,i);function x(p){let _=p.x-Vs,y=(p.z-a)/i;if(p.y>=Si-1e-5){let v=Math.floor(_/.381+2),M=Math.floor(y/.213+2);if(v>=0&&v<4&&M>=0&&M<4)return u[4*v+M]}if(Math.abs(y)>.4999&&Math.abs(_)<.71){let v=Math.round((ic(0)-p.y)/rp);if(v>=0&&v<16)return f[y>0?1:0][v]}return d}let g={box:vu(Hs(Vs,Si,a),2*Mi,1e-5,Math.min(.86,5/e)),resolve:x,caption:h};return{z:a,depth:i,cells:u,box:m,rim:g,resolve:x,caption:h}})}function vg({cells:n,z:t,depth:e},i){let s=Vs,r=e*.5-.008,o=Math.min(.094,r*.48),a=[[Mi,r-o],[Mi-o,r],[-Mi+o,r],[-Mi,r-o],[-Mi,-r+o],[-Mi+o,-r],[Mi-o,-r],[Mi,-r+o]];for(let l=0;l<8;l++){let c=a[l],h=a[(l+1)%8],d=[[c,ba],[c,Si-.008],[h,Si-.008],[h,ba]],u=Math.hypot(c[0]-h[0],c[1]-h[1]);i(d.map(([[f,m],x])=>Hs(s+f,x,t+m)),d.map(([f,m])=>[f===c?0:u,m,u,9]),sp)}for(let l of[ba,Si-.008]){let c=l===ba?a:a.slice().reverse();i(c.map(([h,d])=>Hs(s+h,l,t+d)),c.map(([h,d])=>[d,h,r,6]),sp)}for(let l of n){let c=ip.map(([h,d])=>[h,d,l.energy,7]);i(ip.map(([h,d])=>Hs(l.p.x+.18*h,Si,l.p.z-.1*e*d)),c,l.tint);for(let h of[-1,1])i(ip.map(([d,u])=>Hs(s+h*.71*d,ic(l.d)+.154*u,t+h*e*.5)),c,l.tint)}}var op=n=>n.reduce((t,e,i)=>Math.abs(e)>Math.abs(n[t])?i:t,0),br=(n,t)=>-9.6+n*7+3.655+t*.424;function _g(n,t,e){let i=[],r=n.downWeights.map(c=>c.map((h,d)=>h*n.product[d]*n.routing[n.expert])),o=r.map(op),a=op(r.map((c,h)=>c[o[h]])),l=o[a];for(let c of[2,3]){let h=c===3,d=h?n.down:n.product,u=Math.max(...d.map(Math.abs),1e-10);d.forEach((f,m)=>{let x=br(t,h?4:m%4),g=-11+(h?m-7.5:Math.floor(m/4)-3.5)*(h?.326:.652),p=1.524,_=Math.abs(f)/u,y=.52+2.25*_,v={query:e,neuron:h?o[m]:m,index:h?m:op(r.map(M=>M[m]))};i.push({l:t,b:c,d:m,x,y:p+y*.5,z:g,base:p,h:y,tip:p+y,side:1,w:.194,depth:h?.151:.284,strength:_,value:f,key:v,tint:h?"#ffae66":"#46efc1",active:m===(h?a:l),caption:"Source "+(e+1)+(h?" \xB7 Down ":" \xB7 SiLU \xD7 Up ")+(m+1)+" \xB7 "+f.toFixed(4)})})}return i}var Mr=(...n)=>new F(...n),bg=n=>Mr(n.x,n.tip,n.z),_u=n=>Mr(n.x,4.58,n.z);function ap(n,t){return ci(_u(n),_u(t),.195)}var cp=n=>.15+1.29*n;function Mg(n,t,e){let i=[],[s,r]=e.filter(l=>l.active),o=n.routing.length>1;if(o){let l=n.expert,c=br(t,l),h=n.routing[l];i.push(Kn({b:4,d:l,active:!0,tint:"#ffc066"},h,ci(Mr(c,1.433+cp(h),-8.12),Mr(c,1.433,-8.12)),0,.12,3))}for(let l of e){let{x:c,z:h,base:d,tip:u,d:f}=l,m=l.b===2,x=h+.974*l.depth,g=Mr(c,d+.28,x);if(m)for(let _ of[0,1]){let y=c+(_?1:-1)*.159,v=Mr(y,d+.025,h+.245),M=Mr(y,d+.188,h+.245),[S,,w]=Gi[_],E=n[S][f],b={b:_,tint:w,d:f,active:l.active};i.push(Kn(b,E,ci(v,M),o?.12:0,.225)),i.push(Kn(b,_?E:E/(1+Math.exp(-E)),ci(M,g,0,.039),.225,.367,4))}let p=(_,y=Mr())=>{let v=(m?_:1-_)*1.25;return y.set(c,g.y+(u-g.y)*Math.min(1,v),h+(x-h)*Math.min(1,5-4*v))};i.push(Kn(l,l.value,p,m?.367:.836,m?.555:1))}let a=s.value*n.downWeights[r.d][s.d]*n.routing[n.expert];return i.push(Kn(s,s.value,ci(bg(s),_u(s)),.555,.613,1)),i.push(Kn(s,a,ap(s,r),.613,.78,2)),i.push(Kn(r,r.value,ci(_u(r),bg(r)),.78,.836,1)),i}var sc="#223958",Mu="#294966",Ma="#0a172c",In="#46f7dd",Sg="#8ccaff",hi="#ffc066",qi=(n,t)=>new it(n).multiplyScalar(t),v7=(n,t)=>qi(t,.12+.78*Math.abs(Math.tanh(n))),lp=n=>n.indexOf(Math.max(...n));function wg(n,{V:t,chambers:e,boxes:i,sourcePipes:s,frames:r,orb:o,glass:a,box:l,led:c,glow:h,line:d,path:u,plaque:f,zone:m,seed:x,register:g,colors:p}){let _=[],{encoder:y}=n,v=y.tokens.length,M=R=>ec(R,v),S=tc(v),w=n.tokens.length-1,E=(R,P,L,D)=>d(t(...R),t(...P),L,D);function b(R,P,L){l(R,.58,-11,P,.51,6.85,Ma),l(R,.91,-11,P-.24,.175,6.656,sc),l(R,.254,-11,P-.48,.168,6.285,Mu);for(let D of[-1,1]){let z=-11+3.44*D;c(R,.423,z,P-.054,.044,.048,qi(L,.54)),c(R,.844,z-.107*D,P-.26,.028,.048,L);for(let k of[-1,1]){let O=R+P*.351*k,H=-11+2.663*D;l(O,-2.04,H,P*.19,4.5,.963,Ma),l(O,-.352,H,P*.233,.854,1.3,sc),l(O,-4.089,H,P*.25,.634,1.4,Mu),c(O,-.716,H,P*.241,.052,1.32,qi(L,.4)),c(O,-3.899,H,P*.253,.062,1.41,qi(L,.4));for(let W of[-1,1])c(O+W*P*.062,-2.372,H+D*.49,.033,2.28,.025,qi(L,.26))}for(let k=0;k<4;k++)c(R+(k-1.5)*P*.2,1.009,z-D*.35,P*.165,.019,.063,qi(L,.42))}}function T(R,P){r.add(R,P,co.y,co.z,co.scale),l(R,3.602,-11,.032,4.96,5.9,P,a);for(let L of[-1,1])h(R,5.93,-11+L*2.78,1.63,P)}b(-12.847,3.64,In),b(11.31,2.405,hi),T(-10.696,In),T(10.18,hi);let A=xg(n),C=yg(n);for(let R=0;R<v;R++){let P=M(R),L=y.tokens[R],D=Array.from(L).slice(0,14).join("");Fh(A[R],r.facet),i.push(A[R]),f(D,In,-13,nc+.728,P,2.2,S-.121,"up"),h(-13,nc+.878,P,1.49,In,M(1)-M(0),v),vg(C[R],r.facet),i.push(C[R].rim,C[R]),l(-13,1.467,P,2.834,.27,S,sc),c(-13,1.63,P,2.722,.035,.65*S,qi(In,.62)),h(11.3,7.022,P,1.091,hi,M(1)-M(0),v);let z=[t(-12.579,3.068,P)];for(let k=0;k<3;k++){let O=-9.6+7*k;z.push(t(O+3.3,3.068,P),t(O+3.397,1.278,P),t(O+5.609,1.278,P),t(O+5.73,3.068,P))}z.push(t(10.421,3.068,P));for(let k=1;k<z.length;k++)d(z[k-1],z[k],.034,In);for(let k=0;k<9;k++)x(0,3.098,P,-4,0,.119+.006*k,k%2?In:Sg);m("Encoder",0,-13,nc,P,2.738,1.458,S,0,w,"Source "+(R+1)+" \xB7 "+L,-1,{query:R,key:lp(y.layers[0].rows[R].heads[0].weights)})}f("SOURCE",In,-12.844,.631,-7.56,2.92,.348),f("MEMORY",hi,11.31,.631,-7.56,2.116,.339);for(let R of[-1,1])for(let P=0;P<3;P++){let L=3.266+P*.126,D=P===1?"#d1fff4":In;u(z=>t(-10.2+21*z,L+.11*Math.sin(12*Math.PI*z),-11+R*(2.67+.81*Math.sin(6*Math.PI*z)**2)),144,P===1?.052:.031,D);for(let z=0;z<11;z++)x(0,L,R,-3,0,.123+P*.011,D)}return y.layers.forEach(({rows:R},P)=>{let L=-9.6+7*P;b(L+2.91,6.7,In),T(L,In),T(L+co.mlp,Sg),_[P]=Kh(n,P,r.facet,i,!0),f("ENCODER 0"+(P+1),In,L+2.91,.63,-7.56,3.8,.358);let D=R.at(-1);l(L+1.58,2.495,-11,2.666,.639,5.92,Ma),l(L+1.58,2.164,-11,2.79,.136,6.026,sc),c(L+1.58,2.064,-11,2.74,.052,5.92,In);for(let st=0;st<4;st++){let J=L+.626+st*.645,B=p[st];l(J,2.935,-11,.61,.267,6,Mu),c(J,3.074,-11,.526,.044,5.94,qi(B,.48));for(let at=0;at<v;at++){let ut=M(at);c(J,3.156,ut,.286,.118,S*.485,B),c(J,3.201,ut,.126,.103,S*.314,"#ceffff")}for(let at=0;at<4;at++)c(J,2.739-at*.136,-8.015,.542,.087,.053,v7(D.heads[st].value[at],B));for(let at of v===1?[0]:[0,v-1])R[at].heads[st].weights.forEach((vt,mt)=>{let ne=M(mt),V=M(at),Pt=.38+Math.sqrt(vt)*.7,Yt=qi(B,Pt),Vt=Lm(J,ne,V);g("encoder",P,st,at,mt,vt,B,Vt),u(Vt,20,.019+.115*vt,Yt,null,{section:"Encoder",l:P,head:st,token:w,key:{query:at,key:mt},caption:"Encoder "+(P+1)+" \xB7 H"+(st+1)+" \xB7 Q"+(at+1)+" \u2192 K"+(mt+1)+" \xB7 "+(vt*100).toFixed(2)+"%"}),x(J,3.226,ne,-1,V,.42+.35*vt,Yt)});h(J,3.55,-11,3.42,B);let Y=st%2?v-1:0;m("Encoder",P,J,2.728,-11,.639,1.04,6.14,st,w,"Encoder "+(P+1)+" \xB7 H"+(st+1),-1,{query:Y,key:lp(R[Y].heads[st].weights)})}let z=_g(D,P,v-1);e.push(...z),s[P]=Mg(D,P,z);let k=br(P,2);l(k,1.213,-11,2.117,.426,5.57,sc),c(k,1.203,-8.206,2.03,.052,.039,In);for(let st=0;st<5;st++){let J=br(P,st);l(J,1.475,-11,.399,.098,5.25,Ma),c(J,1.449,-11,.405,.024,5.28,st===4?hi:In)}for(let st of z){let{x:J,y:B,z:Y,h:at,w:ut,depth:vt,base:mt,active:ne,strength:V,key:Pt,caption:Yt,tint:Vt}=st;m("Encoder MLP",P,J,B,Y,2*ut,at,2*vt,0,w,Yt,-1,Pt,Dt=>ua(st,Dt)),(ne||V>.28)&&x(J-ut,mt,Y,-9,at,.29+V*.16,Vt)}let[O,H]=z.filter(st=>st.active),W=D.product[O.d]*D.downWeights[H.d][O.d]*D.routing[D.expert],nt={section:"Encoder MLP",l:P,head:0,token:w,key:O.key,caption:"N"+(O.d+1)+" \u2192 C"+(H.d+1)+" \xB7 "+W.toFixed(4)};for(let st of[O,H]){let J=4.58-st.tip;c(st.x,st.tip+.5*J,st.z,.048,J,.048,st.tint),c(st.x,4.58,st.z,.149,.125,.135,st.tint),h(st.x,st.tip,st.z,1.74,st.tint)}u(ap(O,H),18,.036,hi,null,nt);for(let st=0;st<4;st++){let J=br(P,st),B=D.routing[st];if(D.routing.length===1){st===1&&f("SiLU \xD7 Up",In,k-.212,1.332,-8.192,1.535,.183);continue}let Y=cp(B),at=1.433+Y*.5,ut=D.expert===st?hi:"#688aa4";l(J,at,-8.24,.36,Y,.173,Ma),c(J,at,-8.143,.274,Y,.027,ut),c(J,at+Y*.5,-8.24,.365,.059,.176,ut),f("E"+(st+1),ut,J,1.333,-8.192,.394,.167),m("Encoder MLP",P,J,at,-8.222,.365,Y+.061,.213,0,w,"Expert "+(st+1)+(D.expert===st?" \xB7 routed":"")+" \xB7 "+(100*B).toFixed(2)+"%",-1,O.key)}f("\u2193",hi,br(P,4),1.334,-8.192,.32,.17),n.layers[P].rows.at(-1).cross.heads.forEach(({weights:st},J)=>{let B=L+.52+J*.77,Y=p[J];l(B,2.731,-7.1,.668,2.51,.62,Ma),l(B,2.92,-7.1,.611,1.684,.67,Mu),c(B,3,-6.749,.316,1.58,.05,Y),c(B,4.011,-7.1,.639,.064,.599,hi),x(11.29,4.069,-7.1,-2,B,.229+.018*J,hi);let at=lp(st),ut=vt=>"Cross "+(P+1)+" \xB7 H"+(J+1)+" \u2192 K"+(vt+1);m("Cross-attention",P,B,2.77,-7.1,.69,2.63,.67,J,w,ut(at),-1,{query:w,key:at}),st.forEach((vt,mt)=>{let ne=(mt-(v-1)/2)*.61/v;x(B,4.09,-7.1,5,vt,.28+.47*vt,Y,0,ne);let V=Dm(B,ne,vt);g("cross",P,J,w,mt,vt,Y,V);let Pt=mt===at?V(15/24):null;Pt&&(o(Pt.x,Pt.y,Pt.z,.159,qi(Y,1.64)),h(Pt.x,Pt.y,Pt.z,1.64,Y)),u(V,24,.021+.094*vt,qi(Y,.48+.69*Math.sqrt(vt)),null,{section:"Cross-attention",peak:Pt,l:P,head:J,token:w,caption:ut(mt)+" \xB7 "+(vt*100).toFixed(2)+"%",key:{query:w,key:mt}})})}),f("CROSS",hi,L+1.638,1.78,-6.706,2.582,.337)}),E([11.3,4.069,-7.93],[11.3,4.069,-7.1],.086,hi),E([11.3,4.069,-7.1],[-9.15,4.069,-7.1],.067,hi),{gauges:_,source:!0,slots:A,selection:{t:-1,d:0},offsets:y.offsets,storage:C}}var Su=new F,Mo=(n,t,e)=>n+(t-n)*e,Tg=Vs-Mi-.031;function _7(n,t,e,i,s=new F){let r=ic(t.d),o=n.depth*.5+.012,a=n.z+e*o,l=Vs-e*.71*.77,c=l+e*.71*1.54*t.energy;if(i<.2){let h=i/.2;return s.set(Tg,Mo(3.068,r,h),Mo(n.z,a,h))}if(i<.34)return s.set(Mo(Tg,l,(i-.2)/.14),r,a);if(i<.56)return s.set(Mo(l,c,(i-.34)/.22),r,a);if(i<.85){let h=(i-.56)/.29;return s.set(Mo(c,t.p.x,h),Mo(r,Si+.025,h),a)}return s.set(t.p.x,Si+.025,Mo(a,t.p.z,(i-.85)/.15))}function Eg({step:n,phase:t},e,i){if(!n.source||!n.memory||t<=0||t>=1)return 0;let s=e.storage,r=0;for(let o=0;o<s.length;o++){let a=s[o];for(let l of a.cells){let c=n.values[o][l.d];if(!c)continue;let h=t*1.063-l.d%4*.021;if(h<=0||h>=1)continue;let d=Math.min(1,h*14,(1-h)*14)*Math.sqrt(l.energy);for(let u=-1;u<=1;u+=2)for(let f=0;f<Ke;f++){let m=f/(Ke-1),x=h-.07*m;if(x<0)break;_7(a,l,u,x,Su);let g=d*(1-.85*m)**2*(x<.2?.42:.85);i[r++]=Su.x,i[r++]=Su.y,i[r++]=Su.z,i[r++]=-8,i[r++]=(.24+.168*Math.sqrt(l.energy))*(1-.5*m),i[r++]=x,i[r++]=c,i[r++]=g*l.tint.r,i[r++]=g*l.tint.g,i[r++]=g*l.tint.b,i[r++]=o,i[r++]=l.d,i[r++]=u<0?15:16}}}if(r>i.length)throw new Error("Source memory pulse capacity exceeded");return r/un}function Ag(n,t){let e=new Float32Array(un*km*Ke),i=new qa(e,un).setUsage(Od),s=new ge;for(let[o,a,l]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])s.setAttribute(o,new Ya(i,a,l));let r=new pi(s,t);return r.frustumCulled=!1,r.visible=!1,n.add(r),(o,a,l)=>{let c=0;if(o){let{section:h,transfer:d}=o.step,u=d==="self"&&l.z===14?a.score():null;u&&u.row.layer===o.step.layer?c=df(o,u,e,l.y):d?c=a.write(o,e):o.step.memory?c=Eg(o,a.source,e):h==="Normalization"?c=o3(o,(o.step.source?a.source:a).gauges,a.raisedGate(),l.z===3?l.y:0,e):h==="Output"?c=u3(o,a.readout,e,l.z===13?l.y:0):h==="Input"||h==="Position"?c=o.step.source?Yf(o,a.source,e):Yf(o,a.entry,e,l.z===1?l.y:0):c=x3(o,a.pipes,e,a.sourcePipes),(h==="KV cache"||h==="Position"&&l.z!==1)&&(c=i2(o,a.entry,e,c,l.z===2?l.y:0))}else if(l.z===14){let h=a.score();h?.preview>0&&(c=df({step:{layer:h.row.layer,transfer:"self",skip:0},phase:h.preview},h,e,l.y))}r.visible=c>0,c&&(s.setDrawRange(0,c),i.clearUpdateRanges(),i.addUpdateRange(0,c*un),i.needsUpdate=!0)}}function Cg(n,t){let e=new Set,i=new Set,s=new Set;for(let r of t){for(let o of r.textures)s.add(o);s.add(r.depthTexture)}for(let r of n)r.traverse(o=>{if(o.isInstancedMesh&&e.add(o),o.geometry&&e.add(o.geometry),!o.material)return;let a=Array.isArray(o.material)?o.material:[o.material];for(let l of a)if(!e.has(l)){e.add(l);for(let c of Object.values(l))c?.isTexture&&i.add(c);for(let c of Object.values(l.uniforms??{}))c.value?.isTexture&&i.add(c.value)}});for(let r of e)r.dispose();for(let r of i)s.has(r)||r.dispose();for(let r of t)r.dispose()}function b7(n,t,e){return e.position.copy(n.position),e.position.y=t*2-n.position.y,e.quaternion.copy(n.quaternion),e.quaternion.x*=-1,e.quaternion.z*=-1,e.projectionMatrix.copy(n.projectionMatrix),e.projectionMatrix.elements[9]*=-1,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld(),e}function Rg(n,t){let e=new _n(1,1),i=new vn,s={horizon:{value:n.background},groundY:{value:t.position.y}},r=new pe,o=new F,a=new Bt;Object.assign(s,{reflected:{value:null},mirrorView:{value:r},mirrorEye:{value:o},mirrorPixel:{value:a},strength:{value:0}});let l=!1;function c(){l=!1,s.reflected.value=null}function h(d,u,f,m,x,g,p,_){let y=t.position.y;s.strength.value=0;let v=g*_e.smoothstep(u.position.y-y,.12,1.5);if(!(v<=1e-4)){if(!p){b7(u,y,i),e.setSize(Math.ceil(m/5),Math.ceil(x/8)),f(e.height,!0,i),t.visible=!1;try{d.setRenderTarget(e),d.render(n,i)}finally{t.visible=!0}_&&d.getContext().flush(),l=!0,r.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o.copy(u.position),a.set(1/m,1/x),s.reflected.value=e.texture}l&&(s.strength.value=v)}}return{uniforms:s,reset:c,render:h,target:e}}var Pg=`
void main(){
 vec3 amount=vec3(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec3 c=texture2D(source,v+vec2(float(i),float(j))*pixel*2.).rgb;
  amount+=c*smoothstep(.155,.86,max(max(c.r,c.g),c.b));
 }
 gl_FragColor=vec4(amount/9.,1.);
}`,Ig=`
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
}`,Lg=`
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
}`;function hp(n,t){return t?4.027+1.249*_e.smoothstep(n,-12.5,-8)+2.33*_e.smoothstep(n,7.5,9.15):.076+1.058*(1-_e.smoothstep(n,-10.93,-9.57))}var rc=new F;function wi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;rc.copy(t),rc[i]=0,rc.normalize();let c=.5*o/(o+a),h=1-rc.angleTo(n)/l;return Math.sign(rc[e])===1?h*c:a/(o+a)+c+c*(1-h)}var wu=class n extends wn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,x=new F,g=.5/o;for(let p=0,_=0;p<d.length;p+=3,_+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[_+0]=wi(x,c,"z","y",r,i),f[_+1]=1-wi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[_+0]=1-wi(x,c,"z","y",r,i),f[_+1]=1-wi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[_+0]=1-wi(x,c,"x","z",r,t),f[_+1]=wi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),f[_+0]=1-wi(x,c,"x","z",r,t),f[_+1]=1-wi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),f[_+0]=1-wi(x,c,"x","y",r,t),f[_+1]=1-wi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[_+0]=wi(x,c,"x","y",r,t),f[_+1]=1-wi(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Dg(n,t){let e=new wu(1.66,.46,.58,1,.045),i=new r0;i.index=e.index;for(let S of["position","normal","uv"])i.setAttribute(S,e.getAttribute(S));let s=["lane","first","second","third","fourth"].map(S=>{let w=new Gr(new Float32Array(64),4);return w.setUsage(ns),i.setAttribute(S,w),w}),r=document.createElement("canvas");r.width=512,r.height=2048;let o=r.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(r.width*r.height),l=new Zo(a,512,2048,ia);l.minFilter=ts,l.magFilter=ei,l.generateMipmaps=!0,l.anisotropy=4;let c=new de({uniforms:{...t,words:{value:l},height:{value:0},launch:{value:new Ye},fade:{value:1},burst:{value:1},follow:{value:0},ghost:{value:1}},depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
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
   }`}),h=new xe(i,c);h.frustumCulled=!1,h.visible=!1,h.renderOrder=2,n.add(h);let d,u,f,m=new me,x=new F,g=new F,p=new F;function _(S){let w=S.source?Math.min(.86,5/S.tokens.length):Math.min(.94,6/S.tokens.length),E=Math.min(.641,.825*w);return{pitch:w,width:E}}function y(S){if(!h.visible||c.uniforms.fade.value<.2||f.guided)return;if(f.sample)return m.setFromCenterAndSize(f.pose,p.set(1.66,.46,.641)),S.intersectBox(m,x)?{receipt:!0,caption:f.step.tokens[0]+" \xB7 Inspect sample"}:void 0;let{step:w,x:E}=f,{pitch:b,width:T}=_(w),A=hp(E,w.source),C=(w.source?-11:0)-b*.5*(w.tokens.length-1),R=1/0,P;p.set(1.66,.46,T);for(let L=w.focus;L<w.focus+w.values.length;L++){if(L<w.skip||(g.set(E,A,C+b*L),m.setFromCenterAndSize(g,p),!S.intersectBox(m,x)))continue;let D=S.origin.distanceTo(x);D>=R||S.origin.distanceTo(g)<.45||(R=D,P={packet:f,token:L,caption:w.tokens[L]+" \xB7 "+w.label})}return P}function v(S){o.fillStyle="black",o.fillRect(0,0,512,2048),o.textAlign="center",o.textBaseline="middle",o.fillStyle="white";for(let[E,b]of S.entries()){let T=Array.from(b).slice(0,14).join(""),A=_(d).width,C=Math.min(448/1.66,124/A),R=Math.floor(.61*A*C);do o.font="600 "+R--+"px monospace";while(o.measureText(T).width>1.442*C&&R>10);o.fillText(T,256,128*E+64)}let w=o.getImageData(0,0,r.width,r.height).data;for(let E=0;E<a.length;E++)a[E]=w[E*4];l.needsUpdate=!0,u=S}function M(S){f=S;let w=S?.step;if(h.visible=!!w?.values.length,!h.visible)return;if(w!==d){d=w,w.tokens!==u&&v(w.tokens);let b=u.length,{pitch:T,width:A}=_(w),C=0;w.values.forEach((R,P)=>{let L=w.focus+P;if(!(L<w.skip)){s[0].setXYZW(C,T*(L-.5*(b-1)),A,L,+(L===b-1));for(let D=0;D<4;D++)s[D+1].setXYZW(C,...R.slice(4*D,4*D+4));C++}}),i.instanceCount=C;for(let R of s)R.needsUpdate=!0}let E=c.uniforms;S.sample||(E.height.value=hp(S.x,S.step.source)),S.sample?E.launch.value.set(S.pose.x,S.pose.y,S.pose.z,1):E.launch.value.setScalar(0),E.fade.value=S.sample?S.fade:1-_e.smoothstep(S.x,12.38,13.42),E.burst.value=1-S.phase,E.ghost.value=S.guided?0:1,E.follow.value=S.follow?1:0}return{carry:M,pick:y}}function kg(n,t,e,i,s,r,o,a,l){let c=new _n(1,1,{depthTexture:new qr(1,1,es)}),h=new _n(1,1,{depthBuffer:!1}),d=new _n(1,1,{depthBuffer:!1}),u=new _n(1,1,{depthBuffer:!1}),f=new _n(1,1,{depthBuffer:!1}),m=Rg(t,l.plane),x={...m.uniforms,twin:{value:0},district:{value:new F},districtSize:{value:new F},reading:{value:new Bt},held:{value:u.texture},blend:{value:1},source:{value:c.texture},rowScope:o,focal:{value:a},rise:{value:r},selection:{value:s},depthMap:{value:c.depthTexture},bloom:{value:h.texture},atmosphere:{value:d.texture},focus:{value:35},pixel:{value:new Bt},clock:{value:0},sweep:{value:-60},inPass:{value:0},fillKV:{value:new F},addressing:{value:new F},projecting:{value:-1},addAt:{value:-100},plane:{value:0},eye:{value:e.matrixWorld},projectInv:{value:e.projectionMatrixInverse},still:{value:u.texture},resolution:{value:new Bt}},g=new gi(2,2);function p(wt){return new xe(g,new de({uniforms:x,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 v;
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
float deck=focal.z==7.?p.y-${5.86}+2.99:focal.z==3.?p.y-${io}+2.99:p.y;
float local=(1.-smoothstep(radius,radius+.31,abs(p.x-focal.x)))*smoothstep(2.84,3.1,deck)*(1.-smoothstep(depth,depth+.2,abs(p.z)));
if(focal.z==1.)local=smoothstep(.62,.83,p.y)*(1.-smoothstep(3.49,3.82,abs(p.z)))*(1.-smoothstep(1.85,2.12,abs(p.x-focal.x)));
if(focal.z==5.||focal.z==6.||focal.z>=9.)local=smoothstep(4.56,5.1,p.z)*(1.-smoothstep(4.8,5.3,abs(p.x-focal.x)))*smoothstep(-4.2,-3.85,p.y);
if(focal.z>=11.)local=smoothstep(7.69,7.97,p.y)*(1.-smoothstep(1.9,2.4,abs(p.x-focal.x)));
if(focal.z==14.)local=smoothstep(7.85,8.08,p.y)*(1.-smoothstep(.75,.93,abs(p.x-focal.x)));
if(focal.z==13.)local=smoothstep(5.17,5.53,p.y)*(1.-smoothstep(.36,.71,abs(p.x-focal.x)))*(1.-smoothstep(3.8,4.,abs(p.z)));
return factor*(1.-focal.y*(1.-local)*.95);}
 ${wt}`}))}let _=p(Pg),y=p(Ig),v=p(Lg);v.frustumCulled=!1;let M=` if(sweep>-40.){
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
 ${M}
 gl_FragColor=vec4(c,1.);
 }`);S.frustumCulled=_.frustumCulled=y.frustumCulled=!1;let w=p(`
 uniform sampler2D held;
 uniform float blend;
 void main(){
 vec3 c=texture2D(still,v).rgb;
 if(blend<1.)c=mix(texture2D(held,v).rgb,c,blend);
 ${M}
 gl_FragColor=vec4(c,1.);
 }`);w.frustumCulled=!1;let E=new Hr,{carry:b,pick:T}=Dg(E,x),A=C2(E,x),C=new ge,R=new de({uniforms:x,transparent:!0,depthWrite:!1,depthTest:!1,blending:ii,vertexShader:`${z2}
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
 }`}),P,L=Ag(E,R),D=new pi(C,R);D.frustumCulled=!1,E.add(D);let z=!0,k=!1,O=0,H=!1,W=1/0,nt=1,ot=!0,st=0,J=T3(),B=new pe,Y=new pe;function at(wt,_t){wt.dispose();for(let[Qt,et,rt]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])wt.setAttribute(Qt,new se(_t.flatMap(N=>N.slice(rt,rt+et)),et))}let ut;function vt(wt,_t){if(ut&&(E.remove(ut),ut.geometry.dispose(),ut=null),!wt?.length)return;let Qt=new ge;at(Qt,wt),ut=new pi(Qt,R),ut.matrixAutoUpdate=!1,ut.frustumCulled=!1,ut.matrix=_t.matrix,E.add(ut)}function mt(wt,_t,Qt,et,rt){P=rt,x.addressing.value.set(Oh(et).pitch,_t,Math.max(1,et.width/8)),m.reset(),x.twin.value=Qt?1:0,W=42e4-Math.max(0,_t-8)*14500,at(C,wt),z=!0}let ne=new Bt,V=!0,Pt=0,Yt=0;function Vt(wt,_t,Qt){if(Qt){let et=x.sweep.value;x.sweep.value=-50,f.setSize(c.width,c.height),n.setRenderTarget(f),n.render(S,e),n.setRenderTarget(null),x.sweep.value=et,x.held.value=f.texture,Pt=210,Yt=wt}Pt>0&&(Pt=_t?0:Math.max(0,Pt-Math.min(34,wt-Yt)),Yt=wt,x.blend.value=1-_e.smoothstep(Pt,0,210),Pt||(x.held.value=u.texture,f.setSize(1,1)))}function Dt(wt,_t,Qt,et,rt,N,I,X,j){b(A(X)??I),x.inPass.value=I?1:0,L(I,P,a);let ft=!Y.equals(e.projectionMatrix);for(let Lt=0;Lt<16&&!ft;Lt++)ft=Math.abs(B.elements[Lt]-e.matrixWorld.elements[Lt])>1e-10;ft&&(Y.copy(e.projectionMatrix),B.copy(e.matrixWorld)),ot&&(nt=J.observe(wt-st,ft&&H&&!j&&!k&&!document.hidden,N)),st=wt,k?(O=0,k=!1):ft&&(O=wt+160);let Q=V&&j&&N&&wt<O&&nt<.8&&!I&&!X;Q&&(O=0),n.getSize(ne);let It=ne.x*ne.y*rt*rt,yt=j&&ot&&N?Math.max(nt,.58):nt,zt=ot&&yt<.62?Math.min(yt,Math.max(.38,Math.sqrt(W/It))):yt;for(let Lt=Q?2:1;Lt>0;Lt--){let pt=Lt===2||wt<O,Ft=pt&&nt<.8,ie=Q&&!pt,At=Ft&&ot&&N&&It>56e4;Vt(wt,!ie&&(ft||z),ie||H&&!pt&&nt<.8&&!ft&&!z);let Rt=At?rt*zt:rt;n.getPixelRatio()!==Rt&&(n.setPixelRatio(Rt),z=!0);let ee=n.getDrawingBufferSize(x.resolution.value),q=_t==null?-50:-14+_t*28;if(x.sweep.value=q,x.plane.value=Qt,I&&x.fillKV.value.set(R0(I,0),R0(I,1),R0(I,2)),x.projecting.value=I?.step.section==="KV cache"?I.step.layer:-1,x.addAt.value=I&&!I.step.source&&I.step.section==="Residual"?I.step.x:-100,ft||z||pt!==H||Ft&&_t!=null){let Mt=pt?At?1:zt:Math.max(1,Math.min(1.55,Math.sqrt(26e5/(ee.x*ee.y)))),Ct=Math.ceil(ee.x*Mt),qt=Math.ceil(ee.y*Mt);c.setSize(Ct,qt),u.setSize(At?1:Math.min(Ct,ee.x),At?1:Math.min(qt,ee.y)),h.setSize(Math.ceil(Ct/6),Math.ceil(qt/6)),x.pixel.value.set(1/Ct,1/qt),x.focus.value=e.position.distanceTo(i.target);let Tt=Math.max(a.y,Math.min(1,r.x+r.y+r.z),x.reading.value.y);m.render(n,e,et,Ct,qt,1-Tt,Ft,N),et(qt,Ft),n.setRenderTarget(c),n.render(t,e),n.setRenderTarget(h),n.render(_,e),d.setSize(h.width,h.height),n.setRenderTarget(d),n.render(v,e),At||(n.setRenderTarget(u),n.render(Ft?S:y,e)),n.setRenderTarget(null),z=!1,H=pt}if(Ft&&!At&&(x.sweep.value=-50),x.clock.value=(I?.elapsed??wt)*.001,N&&!pt&&q<=-40&&x.blend.value===1&&u.width===ee.x&&u.height===ee.y){let Mt=n.getContext();n.clear(!0,!1,!1),n.setRenderTarget(u),Mt.bindFramebuffer(Mt.DRAW_FRAMEBUFFER,null),Mt.blitFramebuffer(0,0,ee.x,ee.y,0,0,ee.x,ee.y,Mt.COLOR_BUFFER_BIT,Mt.NEAREST),n.setRenderTarget(null)}else n.render(At?S:w,e);x.sweep.value=q,n.autoClear=!1,n.render(E,e),n.autoClear=!0,ie&&Vt(wt,!0,!1),Ft&&N&&V&&(V=!1,n.getContext().flush())}}return{pick:T,load:mt,packets:vt,render:Dt,release(){Cg([t,E,_,v,y,S,w],[c,h,d,u,f,m.target])},restore(){V=!0,m.reset(),x.held.value=u.texture,x.blend.value=1,Pt=O=st=0,H=!1,z=!0,f.setSize(1,1)},refresh(wt=!1){wt&&(k=!0),z=!0},locate(wt){wt?(x.district.value.set(wt.x,wt.y,wt.z),x.districtSize.value.set(...wt.size)):x.districtSize.value.setScalar(0),z=!0},reading(wt,_t){x.reading.value.set(wt,_t)},quality(wt,_t=!0){ot=_t,nt=J.reset(wt),z=!0}}}var Fg={type:"change"},dp={type:"start"},Ug={type:"end"},Tu=new Es,Ng=new On,M7=Math.cos(70*_e.DEG2RAD),gn=new F,Zn=2*Math.PI,Xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},up=1e-6,Eu=class extends a0{constructor(t,e=null){super(t,e),this.state=Xe.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cr.ROTATE,MIDDLE:cr.DOLLY,RIGHT:cr.PAN},this.touches={ONE:lr.ROTATE,TWO:lr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Cn,this._lastTargetPosition=new F,this._quat=new Cn().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ni,this._sphericalDelta=new Ni,this._scale=1,this._panOffset=new F,this._rotateStart=new Bt,this._rotateEnd=new Bt,this._rotateDelta=new Bt,this._panStart=new Bt,this._panEnd=new Bt,this._panDelta=new Bt,this._dollyStart=new Bt,this._dollyEnd=new Bt,this._dollyDelta=new Bt,this._dollyDirection=new F,this._mouse=new Bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=w7.bind(this),this._onPointerDown=S7.bind(this),this._onPointerUp=T7.bind(this),this._onContextMenu=L7.bind(this),this._onMouseWheel=C7.bind(this),this._onKeyDown=R7.bind(this),this._onTouchStart=P7.bind(this),this._onTouchMove=I7.bind(this),this._onMouseDown=E7.bind(this),this._onMouseMove=A7.bind(this),this._interceptControlDown=D7.bind(this),this._interceptControlUp=k7.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Fg),this.update(),this.state=Xe.NONE}update(t=null){let e=this.object.position;gn.copy(e).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Zn:i>Math.PI&&(i-=Zn),s<-Math.PI?s+=Zn:s>Math.PI&&(s-=Zn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),e.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=gn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Tu.origin.copy(this.object.position),Tu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Tu.direction))<M7?this.object.lookAt(this.target):(Ng.setFromNormalAndCoplanarPoint(this.object.up,this.target),Tu.intersectPlane(Ng,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>up||8*(1-this._lastQuaternion.dot(this.object.quaternion))>up||this._lastTargetPosition.distanceToSquared(this.target)>up?(this.dispatchEvent(Fg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Zn/60*this.autoRotateSpeed*t:Zn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){gn.setFromMatrixColumn(e,0),gn.multiplyScalar(-t),this._panOffset.add(gn)}_panUp(t,e){this.screenSpacePanning===!0?gn.setFromMatrixColumn(e,1):(gn.setFromMatrixColumn(e,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(t),this._panOffset.add(gn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;gn.copy(s).sub(this.target);let r=gn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function S7(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function w7(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function T7(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ug),this.state=Xe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function E7(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case cr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Xe.DOLLY;break;case cr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Xe.ROTATE}break;case cr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Xe.PAN}break;default:this.state=Xe.NONE}this.state!==Xe.NONE&&this.dispatchEvent(dp)}function A7(n){switch(this.state){case Xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function C7(n){this.enabled===!1||this.enableZoom===!1||this.state!==Xe.NONE||(n.preventDefault(),this.dispatchEvent(dp),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ug))}function R7(n){this.enabled!==!1&&this._handleKeyDown(n)}function P7(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case lr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Xe.TOUCH_ROTATE;break;case lr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Xe.TOUCH_PAN;break;default:this.state=Xe.NONE}break;case 2:switch(this.touches.TWO){case lr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Xe.TOUCH_DOLLY_PAN;break;case lr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Xe.TOUCH_DOLLY_ROTATE;break;default:this.state=Xe.NONE}break;default:this.state=Xe.NONE}this.state!==Xe.NONE&&this.dispatchEvent(dp)}function I7(n){switch(this._trackPointer(n),this.state){case Xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Xe.NONE}}function L7(n){this.enabled!==!1&&n.preventDefault()}function D7(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function k7(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xt=(...n)=>new F(...n),Ti=["#50f6e3","#66bcff","#c894ff","#ff84bd"],{sin:fp,cos:UA,PI:F7}=Math;function zg(n){let t=new yh({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"}),e=f3(t.getContext()),i=e!=="hardware",s=e==="software",r=p3(),o=new pe,a=0,l=new Hr,c=new vn(42,1,.09,180);l.background=new it("#040813"),l.fog=new Xa("#061024",.013);let h=new Eu(c,n);h.enableDamping=!0,h.dampingFactor=.13,h.minDistance=.65,h.maxDistance=139,h.zoomToCursor=!0;let d=new $o(13036287,2.15);d.position.set(-6,14,5);let u=new $o(9796351,2.6);u.position.set(4,2,-7),l.add(d,u,new i0(10141695,4531830,1.65));let f=new ge,m=[];for(let ht=0;ht<5400;ht++)m.push(...Xt(Math.random()-.5,Math.random()-.5,Math.random()-.5).setLength(24+Math.random()*56).toArray());f.setAttribute("position",new se(m,3)),l.add(new pi(f,I3()));let x=L3(l),g,p=!1,_="Auto",y=0,v=0,M=0,S=0,w;function E(){let ht=innerWidth,$t=innerHeight;if(y===0&&v===0){c.clearViewOffset();return}let re=ht<=760,ye=ht>=1210?172:0,Ce=400+ht*.02,Ge=ht-Ce-ye,we=re?.82:Math.max(.4,Math.min(.92,Ge/(ht*.63))),Re=$t<=528&&ht>=450,Qe=Re?Math.min(10,.02*$t):Math.min(54,.075*$t),cn=Re?.044:$t<760?.095:.071,ce=_e.lerp(1,we,y)-cn*v,Se=re?0:(Ce-ye)*.5,fn=re?.25*$t:0;c.setViewOffset(ht*ce,$t*ce,(ce-1)*ht/2+Se*y,(ce-1)*$t/2+fn*y+Qe*v,ht,$t)}function b(ht,$t,re=!1,ye=!1){let Ce=Number(ye&&!ht);if((+ht!==S||Ce!==M)&&(S=+ht,M=Ce,w={from:y,play:v,start:$t}),!w)return;let Ge=re||matchMedia("(prefers-reduced-motion: reduce)").matches,we=Ge?1:_e.smoothstep($t-w.start,0,550);Ge&&!p&&!Ce&&!w.play&&ut.refresh(!0),y=_e.lerp(w.from,S,we),v=_e.lerp(w.play,M,we),E(),we>=1&&(w=null)}function T(){return w3(innerWidth,innerHeight,devicePixelRatio,_,s,t.capabilities.maxTextureSize)}function A(){let ht=innerWidth,$t=innerHeight;c.aspect=ht/$t,E(),t.setPixelRatio(T()),t.setSize(ht,$t,!1)}A();function C(ht=Xt(),$t,re=!1){$t??=Xt(...D0(innerWidth,innerHeight).offset);let ye=c.position.clone(),Ce=h.target.clone();h.enableDamping=!1,h.update(),h.enableDamping=!0,c.position.copy(ye),h.target.copy(Ce),c.lookAt(Ce),g={start:performance.now(),sample:i3(ye,Ce,ht,$t,h.maxDistance)},(re||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(c.position.copy(ht).add($t),h.target.copy(ht),p=!0,g=null,h.update())}h.addEventListener("start",()=>g=null),C(Xt(...D0(innerWidth,innerHeight).target),null,!0);let R=new wn,P=new gi(2,2),L=R3(),D=S3(),z=A3(),k=v3(),O=P3(),H=new $i,W=new de({uniforms:{haze:{value:l.fog.color},density:{value:l.fog.density}},vertexColors:!0,vertexShader:`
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
     void main(){gl_FragColor=vec4(mix(haze,radiance,exp(-distanceFog*distanceFog)),1.);}`}),nt=a3(l.fog),ot=new gi,st=new de({transparent:!0,depthWrite:!1,blending:ii,vertexShader:`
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
    `,fragmentShader:"varying vec2 v;varying vec3 tint;void main(){float a=max(0.,1.-2.*length(v));gl_FragColor=vec4(tint,a*a*a*.36);}"}),J=new F,B=new F(0,-1,-1),Y={value:-1},at=new F,ut=kg(t,l,c,h,B,J,Y,at,x),vt=pg(B),mt=hg(l,ut,at,B,J,k,vt);ut.quality(s?.58:1);let ne,V=gg(B,J,Y,i),{path:Pt,line:Yt}=V,Vt=gu(),Dt=Vt.plaque,wt=[],_t=[],Qt,et=-1,rt=new sr,N=new pe,I=[];function X(ht,$t,re=c){if(I.length){rt.setFromProjectionMatrix(N.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse));for(let ye of I)ye(rt,re.position,$t?.32*2/(ht*re.projectionMatrix.elements[5]):0)}}let j=new Wr(new ja(new wn(1,1,1)),new As({color:"#fffdee"}));j.visible=!1;let ft=new jo(new ge().setAttribute("position",new Sn(new Float32Array(102),3)),new As({color:"#fff1ae"}));ft.frustumCulled=!1,ft.visible=!1;let Q=new Wr(j.geometry,new As({color:"#6dffe0"}));Q.visible=!1,Q.scale.set(.086,.245,.268);let It=-1;l.add(j,ft,Q);function yt(ht=-1,$t=-1){let re=!!_t[ht];if(ht=re?ht:-1,re||($t=-1),!(ht===et&&It===$t)){if(It=$t,vt.mark(ht,$t),Q.visible=$t>=0,et=ht,re){let{x:ye,z:Ce,height:Ge}=cs(ht,_t,Qt),we=Vi(ht,_t.length);Q.visible&&Q.position.set(oi,as($t),we);let Re=ft.geometry.getAttribute("position"),Qe=12.057;Re.setXYZ(0,Qe,2.35,we),Re.setXYZ(1,Qe,2.35,we-.145),Re.setXYZ(2,Qe,-2.35,we-.145),Re.setXYZ(3,Qe,-2.35,we+.145),Re.setXYZ(4,Qe,2.35,we+.145);let cn=Xt(Qe,2.35,we),ce=Xt(ye,Ge-2.37+.45,Ce),Se=Math.max(cn.y,ce.y)+1,fn=new Cs(cn,Xt(Qe+.2,Se,we),Xt(ye,Se,Ce),ce);for(let $n=0;$n<=28;$n++){let on=fn.getPoint($n/28);Re.setXYZ($n+5,on.x,on.y,on.z)}Re.needsUpdate=!0,j.position.set(ye,-2.16+Ge*.5,Ce),j.scale.set(.93,Ge+.6,1.13)}(re||j.visible)&&ut.refresh(),j.visible=ft.visible=re}}let zt=new Wr(j.geometry,new As({color:"#fff5aa"}));zt.visible=!1,l.add(zt);let Lt=[],pt={t:-1,d:-1};function Ft(ht=-1,$t=-1){let re=Lt[ht],ye=re?.cells[$t];!ye&&!zt.visible||(zt.visible=!!ye,ye&&(zt.position.copy(ye.p),zt.scale.set(.009,.132,re.pitch)),ut.refresh())}function ie(ht){x(ht),wt=[],I=[],_t=ht.ranking,Qt=ht.heightScale,yt(),Vt.begin(),z.begin(),V.begin();let $t=[],re=Fm(V.visible,B,J);re.gauges=[],re.raisedGate=mt.raisedGate;let ye=3299394;function Ce(){return ye=Math.imul(ye,1664525)+1013904223>>>0,ye/4294967296}function Ge(dt,lt,Ot,St,xt,jt,Zt,le=0,Ut=-1,Nt=-1){$t.push([dt,lt,Ot,St,xt,jt,Ce(),...new it(Zt).toArray(),le,Ut,Nt])}for(let dt=0;dt<580;dt++)Ge(Ce()*38-19,Ce()*10-5,Ce()*12-6,3,0,.08,Ti[dt%4]);let we=(dt,lt,Ot,St,xt,jt,Zt,le,Ut=0,Nt=ht.tokens.length-1,kt="",Kt=-1,oe=-1,Pe=null)=>{wt.push({contact:Pe,box:new me().setFromCenterAndSize(Xt(Ot,St,xt),Xt(jt,Zt,le)),section:dt,l:lt,head:Ut,token:Nt,caption:kt,rank:Kt,key:oe})};ne&&(l.remove(ne),ne.traverse(dt=>{dt.isInstancedMesh?dt.dispose():dt.isMesh&&dt.geometry.dispose()})),ne=new ki,l.add(ne);let Re=new Map,Qe=new hn;function cn(dt,lt,Ot,St,xt,jt,Zt,le,Ut,Nt){Qe.position.set(Ot,St,xt),Qe.scale.set(jt,Zt,le),Qe.rotation.set(0,0,0),Nt&&Qe.quaternion.copy(Nt),Qe.updateMatrix();let kt=dt.uuid+lt.uuid;Re.has(kt)||Re.set(kt,{geo:dt,mat:lt,items:[]}),Re.get(kt).items.push([Qe.matrix.clone(),new it(Ut)])}let ce=(dt,lt,Ot,St,xt,jt,Zt,le=L)=>cn(R,le,dt,lt,Ot,St,xt,jt,Zt),Se=(...dt)=>ce(...dt,H),fn=(dt,lt,Ot,St,xt,jt=St,Zt=1)=>cn(ot,st,dt,lt,Ot,St,jt,1/Zt,xt),$n=(dt,lt,Ot,St,xt)=>cn(P,O,dt,lt,Ot,St,St,St,xt),on="#233653",Le="#0d192f",qe=Ti[0],Nn=Ti[1],U=Ti[2],K="#ffbd62",tt=ht.tokens.length,$=dt=>la(dt,tt);for(let dt=0;dt<200;dt++)Ge(0,.29*fp(dt),$(dt%tt),0,0,.11+.006*(dt%9),dt%3?qe:"#ffffff");C3(Ct,ce,Se);function Z(dt,lt){z.add(dt,lt);for(let Ot of[-1,1])fn(dt,2.51,Ot*3.26,1.94,lt);ce(dt,0,0,.03,5.6,6.8,lt,nt)}function Et(dt,lt,Ot){ce(dt,-3.12,0,lt,.42,7.65,Le),ce(dt,-3.39,0,lt*.93,.19,7.35,on);for(let xt of[-1,1])Se(dt,-3.09,3.84*xt,lt,.042,.04,Ot),Se(dt+xt*lt/2,-3.1,0,.046,.056,7.6,Ot);let St=new it(Ot).multiplyScalar(.47);for(let xt=0;xt<7;xt++){let jt=(xt-3)*1.035;ce(dt,-2.89,jt,lt*.95,.072,.997,on);for(let Zt of[-1,1])ce(dt+lt*.435*Zt,-2.851,jt,.065,.026,.794,Le),Se(dt+lt*.435*Zt,-2.832,jt,.034,.013,.44,St)}for(let xt of[-1,1]){ce(dt+lt*.5*xt,-3.11,0,.11,.34,7.3,on),Se(dt+lt*.5*xt+.061*xt,-3.12,0,.014,.04,7.24,Ot);for(let jt of[-1,1]){let Zt=dt+xt*lt*.343,le=jt*2.92;ce(Zt,-3.88,le,lt*.22,1,1.1,Le),ce(Zt,-4.28,le,lt*.26,.29,1.41,on),ce(Zt,-3.72,le,lt*.247,.145,1.26,on),Se(Zt,-4.12,le,lt*.249,.05,1.33,St);for(let Ut=0;Ut<4;Ut++)Se(Zt+(Ut-1.5)*lt*.034,-3.949,le+jt*.56,.064,.179,.021,St)}}}M3(ht,{box:ce,led:Se,path:Pt,seed:Ge,zone:we}),Et(-12.6,4.4,qe),Z(-10.75,qe),ce(-12.99,-2.62,0,3.08,.43,6.65,Le),ce(-12.99,-2.41,0,2.96,.16,6.4,on),ce(-12.99,-.934,0,2.93,.16,6.48,on),Se(-12.99,-1.03,0,2.92,.037,6.44,qe);for(let dt of[-1,1]){ce(-12.99,-1.68,dt*3.04,2.8,1.46,.31,Le);for(let lt=0;lt<7;lt++)Se(-14.4,-2.11+lt*.132,dt*3.04,.02,.046,.265,qe)}Lt=kh(ht,$),re.entry={slots:Lt,selection:pt,position:ht.cfg.position,offsets:ht.offsets},Lt.forEach((dt,lt)=>{ce(-12.98,-1.72,$(lt),2.57,1.17,Math.min(.68,4.81/tt),Le),Se(-14.28,-1.72,$(lt),.05,.89,Math.min(.072,1/tt),qe),Se(-12.99,-.77,$(lt),2.54,.08,Math.min(.49,4.21/tt),qe);let Ot=dt.span;Fh(dt,z.facet),wt.push(dt),we("Input",0,-13,0,$(lt),2.738,1.526,Ot,0,lt,ht.tokens[lt]),Dt(Array.from(ht.tokens[lt]).slice(0,14).join(""),qe,-13,.726,$(lt),2.174,Ot-.134,"up"),fn(-13,.85,$(lt),1.85,qe,$(1)-$(0),tt);for(let St=0;St<5;St++){let xt=(St-2)*.12;Se(-.7,xt,$(lt)+.06*fp(St),25,.018,.018,[qe,Nn,"#ffffff",U,Nn][St])}}),e2(ht,{path:Pt,box:ce,led:Se,orb:$n,zone:we,glow:fn}),ht.layers.forEach(({rows:dt,cache:lt,store:Ot},St)=>{let xt=-9.6+St*7;if(Et(xt+2.9,6.62,Nn),Dt("0"+(St+1)+" / "+ht.cfg.attention,Nn,xt+1.4,-3.11,3.88,2.43,.34),Dt(ht.cfg.norm,qe,xt-.24,2.92,0,2.2,.24,"left"),Dt("KV \xB7 "+ht.cfg.precision,Nn,xt+1.74,-1.685,4.49,1.92,.25),Dt("MASK",qe,xt+1.84,2.99,3.57,1.5,.3),Dt(ht.cfg.mlp,U,xt+4.88,-3.11,3.88,2.4,.34),Z(xt,ht.cfg.norm==="RMSNorm"?Nn:qe),re.gauges[St]=Kh(ht,St,z.facet,wt),ht.encoder){let{x:Ut,y:Nt,z:kt,scale:Kt}=Bf(St),oe=z.add(Ut,K,Nt,kt,Kt,!0);ce(Ut,Nt,kt,6.8*Kt,5.6*Kt,.03,K,nt),Dt("PRE \xB7 CROSS",K,Ut,Nt+2.92*Kt,kt+.227*Kt,2.14*Kt,.25*Kt);for(let Pe of[-1,1]){let Ue=Ut+Pe*2.07*Kt,he=Nt-3.025*Kt,We=-3.11;ce(Ue,he,-4.715,.231,.195,1.922,on),ce(Ue,(he+We)/2,-3.744,.235,he-We+.16,.216,on),ce(Ue,We,-3.772,.315,.284,.321,Le),Se(Ue,We,-3.943,.193,.085,.026,K),Se(Ue,Nt-2.923*Kt,-4.685,.112,.063,1.408,K)}we("Normalization",St,Ut,Nt,kt,7.3*Kt,6.24*Kt,.39*Kt,0,tt-1,ht.cfg.norm+" \xB7 "+ss[2],-1,{site:2,channel:0},oe)}for(let Ut of[0,1])we("Normalization",St,rs(St,Ut),0,0,.382,6.2,7.1,0,tt-1,ht.cfg.norm+" \xB7 "+ss[Ut],-1,{site:Ut,channel:0});we("Residual",St,xt+1.7,0,0,2.94,.82,6.3),we("Attention",St,xt+1.7,-2.38,0,2.94,.88,6.3,0,tt-1,"KV cache"),we("Attention",St,xt+1.87,1.98,3.55,1.55,1.55,.14,0,tt-1,"Mask");for(let Ut=0;Ut<4;Ut++){let Nt=xt+.55+Ut*.72;we("Attention",St,Nt,3.43,0,.7,5.92,6.3,Ut,tt-1,"Head "+(Ut+1))}Z(xt+3.42,U);for(let Ut=0;Ut<3;Ut++){let Nt=[lt.at(-1).Q,lt.at(-1).K,lt.at(-1).V][Ut],kt=-.57-Ut*.36;Nt.forEach((Kt,oe)=>{let Pe=xt+.8+oe*.64;ce(Pe,kt,0,.55,.28,6.4,on),Kt.forEach((Ue,he)=>Se(Pe-.18+he*.12,kt,3.22,.095,.2,.04,new it(Ti[oe]).multiplyScalar(.5+.4*Math.tanh(Ue))))})}let jt=lt[0].latent?1:ht.groups,{depth:Zt,pitch:le}=Oh(Ot);for(let Ut=0;Ut<jt;Ut++){let Nt=xt+1.7+.64*(Ut-(jt-1)/2),kt=3.67+Zt+(Ot.pages.length>1?.15:0);for(let Kt of[-1,1])ce(Nt+Kt*.283,-2.47,3.67+Zt*.5,.038,1.31,Zt+.06,on),Ge(Nt+Kt*.237,-2.97,kt+.062,-7,le,St,qe)}ce(xt+1.7,-2.3,3.57,2.88,1.58,.11,Le);for(let Ut of[-1,1])Se(xt+1.7+Ut*1.42,-2.32,4.12,.04,1.6,.05,Nn);for(let Ut=0;Ut<3;Ut++)Dt(["Q","K","V"][Ut],Ti[Ut],xt+.29,-.57-Ut*.36,3.36,.32,.28);dt.forEach((Ut,Nt)=>{Ut.heads.forEach(({weights:kt},Kt)=>{let oe=xt+.55+Kt*.72,Pe=Ti[Kt];$n(oe,.62,$(Nt),.087,Pe),Pt(Ue=>Xt(oe,.62+.005*Ue,$(Nt)),1,.032,new it(Pe).multiplyScalar(.43),{l:St,head:Kt,stem:!0}),Ge(oe,.62,$(Nt),6,0,.33,Pe,1+St*4+Kt,Nt),kt.forEach((Ue,he)=>{if(!Ue)return;let We=Im(oe,$(he),$(Nt));re.register("self",St,Kt,Nt,he,Ue,Pe,We);let Ie=new it(Pe).multiplyScalar(.13+1.37*Ue);Nt!==he&&Ge(oe,.62,$(he),1,$(Nt),.4+Ue*.52,Pe,1+St*4+Kt,Nt,he);let Ee=Nt===he?16:tt>9?14:28;Pt(Nt===he?We:Ne=>We(Ne+.075*fp(2*F7*Ne)),Ee,.019+.074*Ue,Ie,{section:"Attention",l:St,head:Kt,token:Nt,key:he,caption:"Head "+(Kt+1)+" \xB7 "+ht.tokens[Nt]+" \u2192 "+ht.tokens[he]+" \xB7 "+(Ue*100).toFixed(2)+"%"})})});for(let kt=0;kt<(ht.cfg.attention==="MLA"?1:ht.groups);kt++){let Kt=lt[Nt].latent||lt[Nt].K[kt],oe=xt+1.7+.64*(kt-(jt-1)/2),Pe=Math.floor(Nt/Ot.pageSize),Ue=3.67+Zt/2+Pe%2*.15,he=-2.97+Nt*le,We=Ue+Zt/2+.012;ce(oe,he,Ue,.51,le*.82,Zt,on);let Ie=(Ee,Je,Ne,ze)=>Se(oe+Ee,he,We,Je,le*.593,.023,new it(ze).multiplyScalar(.178+.87*Math.tanh(Math.hypot(...Ne)/2)));lt[Nt].latent?Ie(0,.411,Kt,K):(Ie(-.109,.19,Kt,"#50d3ff"),Ie(.109,.19,lt[Nt].V[kt],"#c787ff")),Nt<ht.reuse&&Se(oe,he,We+.017,.023,le*.706,.018,qe),we("KV cache",St,oe,he,We,.507,le*.994,.053,lt[Nt].latent?0:kt*4/ht.groups,Nt,(lt[Nt].latent?"Latent":"KV "+(kt+1))+" \xB7 T"+(Nt+1)+" \xB7 P"+(Pe+1)+(Nt<ht.reuse?" \xB7 Reused":"")),ht.cfg.layout==="Paged"&&Nt%4===0&&Se(oe,he-le*.51,Ue,.56,.028,Zt+.04,Ti[Pe]),ce(oe,-2.38,$(Nt),.53,Zt,Math.min(.78,4.9/tt),Le),Kt.forEach((Ee,Je)=>Se(oe-.27,-2.38+(Je-1.5)*Zt*.22,$(Nt),.03,.055,Math.min(.65,4.2/tt),new it(Nn).multiplyScalar(.6+.35*Math.tanh(Ee))))}});for(let Ut=0;Ut<4;Ut++)fn(xt+.55+Ut*.72,1,0,5,Ti[Ut])});let Ht=[];ht.encoder&&(re.source=wg(ht,{register:re.register,sourcePipes:re.sourcePipes=[],boxes:wt,chambers:Ht,V:Xt,frames:z,orb:$n,glass:nt,box:ce,led:Se,glow:fn,line:Yt,path:Pt,plaque:Dt,zone:we,seed:Ge,colors:Ti})),ne.add(_3(ht,k,i?I:null,{pipes:re.pipes,all:Ht,V:Xt,box:ce,led:Se,plaque:Dt,zone:we,glow:fn,path:Pt,seed:Ge})),re.score=mt.score,re.readout=h3(ht),wt.push(r2(ht)),fg(ht,{V:Xt,box:ce,led:Se,base:Et,arch:Z,glow:fn,path:Pt,plaque:Dt,seed:Ge,zone:we,facadeGlass:D}),c3(ce,nt);for(let{geo:dt,mat:lt,items:Ot}of Re.values()){if(i&&(lt===L||lt===H)){let xt=new ge,jt=[],Zt=[],le=[],Ut=[],Nt=[],kt=[],Kt=Xt(),oe=Xt(),Pe=new ue;for(let[he,We]of Ot){let Ie=Zt.length/3;if(Pe.getNormalMatrix(he),dt===R){let Ee=he.elements,Je=new me().setFromCenterAndSize(Xt(Ee[12],Ee[13],Ee[14]),Xt(Ee[0],Ee[5],Ee[10]));jt.push({bounds:Je,offset:kt.length,plane:-1})}if(lt===H&&dt===R){let Ee=[he.elements[0],he.elements[5],he.elements[10]],Je=Math.min(...Ee);if(Je<=.06){let Ne=Ee.indexOf(Je)*8;jt.at(-1).plane=Ne/8;for(let ze=Ne;ze<Ne+8;ze++)Zt.push(...Kt.fromBufferAttribute(dt.attributes.position,ze).applyMatrix4(he).toArray()),Nt.push(We.r,We.g,We.b);for(let ze=0;ze<12;ze++)kt.push(dt.index.array[Ne*1.5+ze]-Ne+Ie);continue}}for(let Ee=0;Ee<dt.attributes.position.count;Ee++){if(Kt.fromBufferAttribute(dt.attributes.position,Ee),lt===L){let Je=he.elements,Ne=Je[0],ze=Je[5],Ks=Je[10];Ee<8?Ut.push(Kt.z*Ks,Kt.y*ze,Ks*.5,ze*.5):Ee<16?Ut.push(Kt.x*Ne,Kt.z*Ks,Ne*.5,Ks*.5):Ut.push(Kt.x*Ne,Kt.y*ze,Ne*.5,ze*.5)}Zt.push(...Kt.applyMatrix4(he).toArray()),Nt.push(We.r,We.g,We.b),lt===L&&le.push(...oe.fromBufferAttribute(dt.attributes.normal,Ee).applyNormalMatrix(Pe).toArray())}if(dt.index)for(let Ee of dt.index.array)kt.push(Ee+Ie)}let Ue=lt===H?Mt.append(Zt,Nt,kt):null;kt.length&&xt.setIndex(kt);for(let[he,We,Ie]of[["position",Zt,3],["normal",Ue?.normalData??le,3],["section",Ut,4],["color",Nt,3]])We.length&&xt.setAttribute(he,new se(We,Ie));jt.length&&I.push(ug(xt,jt,Ue?.clip)),ne.add(new xe(xt,lt===H?W:L));continue}let St=new ir(dt,lt,Ot.length);Ot.forEach(([xt,jt],Zt)=>{St.setMatrixAt(Zt,xt),St.setColorAt(Zt,jt)}),lt===nt&&(St.renderOrder=3),ne.add(St)}ne.add(Vt.finish(),z.finish(i?I:null),V.finish(i?I:null),vt.build(ht)),ut.load($t,ht.tokens.length,ht.encoder,ht.layers[0].store,re),mt.load(ht)}let At=new o0,Rt=new ir(new Jo(.122),new Kr({emissive:528937,shininess:16,specular:1316642}),256),ee=new xe(new Jo(.235),new $i({color:16777215,wireframe:!0}));ee.visible=!1;let q,Mt,Ct=[];function qt(ht,$t){q=N3(ht,$t,l,ut);let re=new Set;ht.forEach(({point:ye,stage:Ce,bank:Ge,rack:we},Re)=>{let[Qe,cn,ce]=ye,Se=$t[Ce][2];Rt.setMatrixAt(Re,new pe().makeTranslation(Qe,cn,ce)),Rt.setColorAt(Re,new it(Se).multiplyScalar(.58));let fn=Ce+"/"+Ge;re.has(fn)||(Ct.push({rack:we,stage:Ce,color:Se}),re.add(fn))}),i?Mt=b3(Rt,ht.length):l.add(Rt),l.add(ee)}function Tt(ht,$t){c.updateMatrixWorld(),At.setFromCamera({x:ht/innerWidth*2-1,y:1-$t/innerHeight*2},c);let re=ut.pick(At.ray);if(re)return re;let ye=mt.pick(At.ray);if(ye)return ye;let Ce=q.pick(At.ray);if(Ce)return Ce;let Ge=At.ray.direction.dot(c.getWorldDirection(Xt()));At.near=c.near/Ge,At.far=c.far/Ge;let we=At.intersectObject(Rt,!1)[0];if(we)return{entry:we.instanceId};let Re=1/0,Qe=null,cn=Xt(),ce=[0,1,2].map(Le=>{let qe=At.ray.clone();return qe.origin.y-=J.getComponent(Le),qe}),Se=new Set,fn,$n=1/0;for(let Le of wt){let qe=Le.caption.startsWith("Head "),Nn=qe?ce[Le.l]:At.ray;if(!Nn.intersectBox(Le.box,cn))continue;let U=Le.contact?Le.contact(Nn):cn.distanceTo(Nn.origin);if(!(U<At.near||U>At.far)){if(qe){if(Math.floor((B.x-1)/4)===Le.l&&B.x!==Le.l*4+Le.head+1)continue;Se.add(Le.l),U<$n&&!Le.box.containsPoint(Nn.origin)&&($n=U,fn=Le);continue}if(U<Re){let K=Le.resolve?Le.resolve(cn):Le.caption==="Mask"?vt.cellAt(Le.l,cn):Le;if(!K)continue;Re=U,Qe=K}}}let on=Re;for(let Le of Se){let qe=V.intersect(ce[Le],At.near,At.far,on,Le);qe&&(Qe=qe,on=qe.d)}return V.crossHit(At.ray,At.near,At.far,on)??Qe??fn}let gt;function te(ht){ht!==gt&&ut.refresh(),gt=ht,q.mark(ht),ht&&ee.position.set(...ht.point)}let ae;function He(ht=-1,$t=!1){let re=Xt();ht>=0&&re.setComponent(ht,m0(innerWidth/innerHeight<.76)),$t||matchMedia("(prefers-reduced-motion: reduce)").matches?(ae=null,J.copy(re),ut.refresh()):re.equals(ae?.destination||J)||(ae={start:performance.now(),from:J.clone(),destination:re})}function ke(ht,$t,re,ye,Ce){if(ae){let Re=_e.smoothstep(ht-ae.start,0,1100);J.lerpVectors(ae.from,ae.destination,Re),ut.refresh(),Re>=1&&(ae=null)}if(g){let Re=(ht-g.start)/1200;g.sample(Re,c.position,h.target),Re>=1&&(g=null)}if(h.update(),c.updateMatrixWorld(),i&&!s){o.equals(c.matrixWorld)||(a=ht+160);let Re=ht<a&&_==="Auto"&&!document.hidden;o.copy(c.matrixWorld),r(ht,Re&&!p)&&(s=!0,ut.quality(.58))}let Ge=Math.hypot(c.position.y,c.position.z);nt.uniforms.brightness.value=.019+.054*_e.smoothstep(Ge,1,9),mt.animate(ht);let we=q.tick(c,ht);ee.visible=!!gt&&!we,ut.render(ht,$t,re,X,T(),s,ye,Ce,p),p=!1}return{interrupt(){g=null},scope(ht){Y.value!==ht&&(Y.value=ht,ut.refresh())},locate:L2(l,ut),gates:mt.set,subject:mt.subject,selectSource:mt.source,previewScore:mt.previewScore,selectChannel(ht=-1,$t=-1,re=-1){pt.t=ht,pt.d=$t,mt.channel(ht,$t,re)},cell:Ft,expand:He,selectEdge(ht=-1,$t=-1,re=-1,ye=-1){let Ce=ht<0||$t<0?0:ht*4+$t+1;B.x===Ce&&B.y===re&&B.z===ye||(B.set(Ce,re,ye),mt.edge(),ut.refresh())},compose:b,outline:yt,install:qt,dock(ht,$t){q.show(ht,$t)},pick:Tt,highlight:te,frame:ke,build:ie,fly:C,resize(){A(),ut.refresh(matchMedia("(prefers-reduced-motion: reduce)").matches)},camera:c,controls:h,renderer:t,release:ut.release,delayView(ht){for(let $t of[g,ae,w])$t&&($t.start+=ht);mt.delay(ht),q.delay(ht)},recover(){ut.restore(),A()},quality(ht){_=ht,ut.quality(ht==="Cinematic"?1:ht==="Performance"?.54:s?.58:1,ht==="Auto"),A()}}}function Og(n,t){let e=new Set,i=0,s=[],r=0,o=(p,_,y)=>Math.min(y,Math.max(_,p)),a=p=>p.target.matches("input,select,textarea");function l(p,_){let y=h.querySelector("#packetLane");if(!y||h.hidden)return!1;_&&y.options.length>1&&(y.selectedIndex=o(y.selectedIndex+_,0,y.options.length-1),y.dispatchEvent(new Event("change")));let v=[...h.querySelectorAll("#flowCells button")],M=v.findIndex(w=>w.getAttribute("aria-pressed")==="true"),S=v[o(M+p,0,v.length-1)];if(S){p&&S.click(),S.focus({preventScroll:!0});let w=S.getBoundingClientRect();(w.top<h.querySelector(".row").getBoundingClientRect().bottom||w.bottom>h.getBoundingClientRect().bottom)&&S.scrollIntoView({block:"center",behavior:"instant"})}return!0}addEventListener("keydown",p=>{if(p.target.closest("dialog")||a(p)||p.metaKey||p.altKey||p.ctrlKey||p.defaultPrevented)return;let _=p.key.toLowerCase();if(_==="m"&&!p.repeat){p.preventDefault(),t.map();return}if(t.board()?.key(p.key)){p.preventDefault();return}if(_.startsWith("arrow")&&p.target.closest("#signal")&&l(+(_==="arrowright")-+(_==="arrowleft"),+(_==="arrowdown")-+(_==="arrowup"))){p.preventDefault();return}(_.startsWith("arrow")||"wasdqe".split("").includes(_))&&(p.preventDefault(),e.add(_)),!p.repeat&&(_==="home"&&t.home(),_==="i"&&t.inspect(),_==="t"&&t.tour(),(_==="["||_==="]")&&t.step(_==="["?-1:1))}),addEventListener("keyup",p=>e.delete(p.key.toLowerCase())),addEventListener("blur",()=>e.clear());let c=document.querySelector("#mini"),h=document.querySelector("aside"),d=document.querySelector("#cursor");c.onclick=p=>{if(!p.detail)return t.map();let _=c.querySelector("svg").getBoundingClientRect(),y=o((p.clientX-_.left)/_.width,0,1),v=o((p.clientY-_.top)/_.height,0,1),M=c.classList.contains("pair"),S=M?v<.37?"encoder":v<.6?"cross":null:null;t.jump(y*32-16,(M?v*2-1:v)*10-5,S)};let{camera:u,controls:f}=n,m=new Ni,x=document.getElementById("snapshot");function g(p){if(x.open){e.clear();let P=navigator.getGamepads?.()?.find(Boolean)?.buttons.map(D=>D.pressed)??[];P[1]&&!s[1]&&x.close(),P[0]&&!s[0]&&document.activeElement?.click();let L=Number(P[13]&&!s[13])-Number(P[12]&&!s[12]);if(L){let D=[...x.querySelectorAll("button,input:not(:disabled)")];D[(D.indexOf(document.activeElement)+D.length+L)%D.length]?.focus()}s=P,i=p;return}let _=Math.min(.05,(p-i)/1e3);i=p;let y=navigator.getGamepads?.()?.find(Boolean),v=P=>Math.abs(y?.axes[P])>.18?y.axes[P]:0,M=P=>Number(e.has(P)),S=M("d")-M("a")+v(0),w=M("w")-M("s")-v(1),E=M("e")-M("q")+(y?.buttons[7]?.value||0)-(y?.buttons[6]?.value||0),b=M("arrowright")-M("arrowleft")+v(2),T=M("arrowdown")-M("arrowup")+v(3);if(y){let P=y.buttons.map(D=>D.pressed),L=D=>P[D]&&!s[D];if(L(8))t.focus();else if(L(2))t.map();else if(L(9))t.home();else if(t.board())t.board().pad(L);else if(!h.hidden&&h.querySelector("#matches")){if(L(1)&&t.close(),L(12)||L(13)||L(0)){let D=Array.from(h.querySelectorAll(".result")),z=D.indexOf(document.activeElement),k=L(0)?Math.max(z,0):z<0?0:o(z+(L(12)?-1:1),0,D.length-1);L(0)?D[k]?.click():D[k]?.focus()}}else{if(h.hidden){let D=Number(L(15))-Number(L(14)),z=Number(L(12))-Number(L(13));(D||z||L(11))&&t.tile(D,z,L(11))}if(!h.hidden){if(h.querySelector("#packetLane")){let D=Number(L(15))-Number(L(14)),z=Number(L(13))-Number(L(12));(D||z)&&l(D,z)}else h.scrollTop+=((P[13]?1:0)-(P[12]?1:0))*_*415;h.querySelector(".neighbors")&&(L(14)||L(15))&&t.step(L(14)?-1:1)}if(L(0)){let D=h.hidden?null:h.querySelector("#source-record");D?(D.open=!D.open,D.open&&D.scrollIntoView({block:"center"})):!h.hidden&&h.querySelector("#resumeSignal")?h.querySelector("#resumeSignal").click():t.inspect()}L(1)&&t.close(),L(3)&&t.tour(),(L(4)||L(5))&&t.step(L(4)?-1:1)}s=P}else s=[];if(S||w||E||b||T){n.interrupt();let P=Xt(S,E,-w).applyQuaternion(u.quaternion).multiplyScalar(_*7);f.target.add(P),u.position.add(P),(b||T)&&(m.setFromVector3(u.position.clone().sub(f.target)),m.theta-=b*_*1.55,m.phi=o(m.phi+T*_*1.55,.025,Math.PI-.025),u.position.setFromSpherical(m).add(f.target)),f.update()}let A=!!(S||w||E||b||T);if(document.body.classList.contains("riding")||!h.hidden)return A;let C=f.target;r=Math.atan2(u.position.x-C.x,u.position.z-C.z)*180/Math.PI;let R="translate("+o(80+C.x*5,3,157)+" "+o(c.classList.contains("pair")?37.5+C.z*(25/11):25+C.z*5,3,47)+") rotate("+-r+")";return d.getAttribute("transform")!==R&&d.setAttribute("transform",R),A}return g}function Bg(n,t="Forward pass"){let{cfg:e,tokens:i,ranking:s,layers:r,encoder:o}=n,a=o?L0(n,!0):[],l=L0(n),c=[...a,...l],h=[],d=0;function u(m,x,g,p,_,y,v){let M=c.slice(d,d+p);d+=p;let S=c[d];h.push({stage:m,title:x,caption:g,block:_,view:y,key:v,operations:M,next:S?.source===M.at(-1).source?S:null})}let f=m=>(100*m).toFixed(2)+"%";if(o){u(0,"Encode the source",o.tokens.length+" source tokens enter a bidirectional stack. Each token gets a 16-channel embedding. The decoder will read the encoded sequence after its own self-attention.",2,void 0,"source");for(let m=0;m<3;m++){let x=o.tokens.length-1,g=Xi(n,!1,m,0,0,x),p=x===0?"There is only one source token, so it gets all the weight.":"The first query can read later tokens. In H1, source key "+(x+1)+" receives "+f(g.weights[x])+" of its attention.";u(0,"Encoder block "+(m+1),p+(m===2?" The final norm prepares the source memory.":" The weighted values feed the residual path and the gated MLP."),m===2?9:8,m+1,"encoder",x)}}u(1,"From words to vectors",(i.length===1?"One token enters.":i.length+" tokens enter in parallel.")+" Each lane carries a 16-channel embedding. "+(e.checkpoint==="Trained"?"This decoder learned from 76 short sentences.":"The decoder starts from seeded weights."),1),u(2,e.position,e.position==="RoPE"?"The input stays unchanged. Each attention block rotates query and key pairs so their dot products can depend on relative position.":e.position==="None"?"No position signal is added. The causal mask still limits each query to its prefix.":"Each channel adds a sinusoid to its embedding. Pairs of channels share a frequency, with a quarter turn between them.",1);for(let m=0;m<3;m++){let x=m+1,g=r[m].rows.at(-1),p=r[m].cache.at(-1).pre,_=g.heads[0],y=_.weights.indexOf(Math.max(..._.weights));if(u(3,e.norm+" gate",e.norm==="LayerNorm"?"The last token has mean "+p.mean.toFixed(3)+" and variance "+p.variance.toFixed(3)+". Center its channels and divide by \u221A(variance + \u03B5).":"The last token has RMS "+p.rms.toFixed(3)+". Scale each token by 1 / \u221A(mean square + \u03B5). The skip path keeps the original vector.",1,x),u(5,"Inside the KV vault",(e.attention==="MLA"?"A four-channel latent reconstructs each head\u2019s key and value.":e.attention+" stores "+n.groups+" key\u2013value "+(n.groups===1?"pair":"pairs")+" per token.")+" This block allocates "+r[m].store.bytes+" bytes in "+e.precision+". The next token can reuse these records.",1,x),u(4,"Four attention heads","Divide the dot products by \u221A4, mask "+(e.mask==="Causal"?"future positions":"future positions and keys outside the last four positions")+", then apply softmax. H1\u2019s strongest weight for the last query is "+f(_.weights[y])+" at K"+(y+1)+".",2,x,void 0,y),u(6,"Add the attention update","Project the four concatenated head outputs and add the result to the incoming stream. For the final token, channel 1 becomes "+g.selfResidual[0].toFixed(3)+".",1,x),o){let v=Xi(n,!0,m,-1,0);u(4,"Cross-attention","The decoder reads the source memory. In H1 the final query gives source key "+(v.k+1)+" a weight of "+f(v.weights[v.k])+". Add the projected value mixture to the stream.",3,x,"cross",v.k)}u(7,e.mlp==="MoE"?"Route to expert "+(g.expert+1):"Expand and gate","Normalize again. Expand 16 channels to 32. Multiply SiLU(gate) by up, project down to 16"+(e.mlp==="MoE"?", scale by the selected router probability":"")+" and add the residual.",3,x)}if(u(8,"Predict the next token","Normalize the last state and project to logits. Softmax at temperature "+e.temperature.toFixed(2)+" gives \u201C"+s[0].token+"\u201D "+f(s[0].p)+". Finish to sample from all 19 words.",3),d!==c.length)throw new Error("Forward pass and tour disagree");return t==="Attention"?h.filter(m=>[2,3,4,5,6].includes(m.stage)&&(!m.block||m.block===1)):t==="Generation"?h.filter(m=>[1,5,7,8].includes(m.stage)&&(!m.block||m.block===3)):h}function Sa(n,t){let e=n.operations,i=Math.min(.999999,Math.max(0,t))*e.length,s=Math.floor(i),r=e[s],o=e[s+1]||n.next||r,a=i-s;return{step:r,phase:a,guided:!0,x:r.x+a*(o.x-r.x)}}function Vg({model:n,fly:t,reset:e,release:i,complete:s,openTensor:r,closeTensor:o}){let a=P=>document.getElementById(P),l=typeof SpeechSynthesisUtterance=="function"&&window.speechSynthesis,c=[],h=0,d=0,u=0,f=!1,m=!1,x,g,p,_=0;function y(){!m||!l||(l.cancel(),l.paused&&l.resume())}function v(){if(!m||!l)return;l.cancel();let P=new SpeechSynthesisUtterance(c[h].title+". "+c[h].caption);P.lang="en-US",l.speak(P)}function M(){if(!c.length)return;let P=performance.now();if(g)return R(!0);f?(d=P-_,f=!1,m&&l.paused?l.resume():v()):(f=!0,m&&l.speaking&&l.pause()),a("pause").textContent=f?"Play":"Pause"}function S(P){if(P>=c.length){let D=c.at(-1).stage===8;w(),D&&s();return}y(),h=Math.max(0,P);let L=c[h];a("story").textContent=L.caption,a("storytitle").textContent=L.title,a("counter").textContent=h+1+" / "+c.length+(L.block?" \xB7 Block "+L.block:""),a("back").disabled=!h,a("next").textContent=h===c.length-1?"Finish":"Next \u2192",u=Math.max(6800,L.caption.split(" ").length*375),d=performance.now(),_=0,b(Sa(L,0).step),t(L),f||v()}function w(){c.length&&(y(),g&&C(),c=[],p=null,x=null,a("narrator").hidden=!0,a("tour").textContent="Start tour",i())}function E(){e(),c=Bg(n(),a("route").value),p=c.flatMap(P=>P.operations),f=matchMedia("(prefers-reduced-motion: reduce)").matches,a("pause").textContent=f?"Play":"Pause",a("narrator").hidden=!1,a("tour").textContent="End tour",S(0)}function b(P){if(x===P)return;x=P;let D=P.values.at(-1)||(P.label==="Logits"?n().logits:n().probabilities);a("operation").textContent=P.label.split(" \xB7 ").slice(P.source?1:0).join(" \xB7 ").replace(/^Block \d · /,""),a("operation").title=P.label;let z=a("traceValues");z.replaceChildren();for(let k of D){let O=document.createElement("i");O.style.backgroundColor=k<0?"#ff558e":"#50f9d7",O.style.opacity=.26+.74*Math.abs(Math.tanh(k)),O.style.height=(.38+.62*Math.abs(Math.tanh(k)))*100+"%",z.append(O)}}function T(){if(c.length){if(g)return R(!0);f||M(),a("narrator").inert=!0,g=r(A,()=>R(!0)),t(c[h]),g(Sa(c[h],_/u),p,n())}}function A(P){let L=Sa(c[h],_/u).step,D=p[p.indexOf(L)+P];if(!D)return;let z=c.findIndex(H=>H.operations.includes(D));z!==h&&S(z);let k=c[h].operations;_=(k.indexOf(D)+.35)*u/k.length;let O=Sa(c[h],_/u);b(O.step),g(O,p,n())}function C(){g=null,o(),a("narrator").inert=!1}function R(P=!1){g&&(C(),t(c[h]),P&&M(),a("pause").focus({preventScroll:!0}))}return a("tourActivity").onclick=T,a("route").onchange=E,a("tour").hidden=!1,a("tour").onclick=()=>c.length?w():E(),a("back").onclick=()=>S(h-1),a("next").onclick=()=>S(h+1),a("pause").onclick=M,a("voice").hidden=!l,a("voice").onclick=()=>{m&&y(),m=!m,a("voice").setAttribute("aria-pressed",m),m&&v()},{end:w,pause:M,paused:()=>f,active:()=>c.length>0,reading:()=>!!g,inspect:T,back:R,step:P=>g?A(P):S(h+P),refocus(){t(c[h]),g?.highlight?.()},delay(P){c.length&&!f&&(d+=P)},tick(P){if(!c.length||(P-d>=u&&!f&&(!m||!l?.speaking)&&S(h+1),!c.length))return null;f||(_=Math.max(0,Math.min(u,P-d)));let L=_/u,D=Sa(c[h],L);b(D.step);let z="scaleX("+L+")";return a("stopProgress").style.transform!==z&&(a("stopProgress").style.transform=z),D}}}var N7=n=>n===-1/0?"\u2212\u221E":n===0?"0":Math.abs(n)<1e-4?n.toExponential(2):n.toFixed(5),Sr=n=>'<span data-n="'+n+'" title="'+n+'">'+N7(n)+"</span>";function pp(n,t,e,i,s,r){let o=ca(n,t,e,i,r),a=o.terms[s]||o.terms[o.best],l="Q"+(o.q+1)+" \xD7 K"+(a.k+1),c=(d,u)=>'<div class="score-strip"><b>'+d+"</b>"+u.map(Sr).join("")+"</div>",h=o.terms.map(d=>{let u="K"+(d.k+1),f=u+" \xB7 "+(d.mask||"exp = "+d.exp+" \xB7 weight = "+d.weight);return'<button type="button" data-key="'+d.k+'" aria-pressed="'+(d===a)+'" aria-label="'+f+'" title="'+f+'" style="--strength:'+100*d.exp+'%" class="'+(d.mask?"disabled-key":"")+'">'+u+"</button>"}).join("");return'<dt id="weightLabel">Softmax \xB7 H'+(e+1)+" \xB7 "+l+'</dt><dd id="scoreNote">'+c("Q\xB7K",a.products)+'<div class="scale-step">Sum '+Sr(a.dot)+" \xF7 \u221A"+o.Q.length+" = "+Sr(a.raw)+"</div>"+(a.mask?'<div class="mask-step">'+a.mask+" \xB7 score becomes \u2212\u221E</div>":"")+'<div class="scale-step">Subtract max '+Sr(o.max)+" \u2192 "+Sr(a.shift)+'</div><div class="exp-keys">'+h+'</div><div class="exp-caption">Select a key. Fill shows exp(score \u2212 max). Rose marks the mask.</div><div class="scale-step">exp '+Sr(a.exp)+" \xF7 sum "+Sr(o.sum)+"<br>Weight "+Sr(a.weight)+" \xB7 "+(a.weight*100).toFixed(3)+"%</div>"+c("V",a.V)+c("wV",a.contribution)+c("\u03A3 wV",o.value)+"</dd>"}function Hg(n,t,e,i,s){let r=T0(n.cfg.position);if(!r)return"";let{theta:o,sin:a,cos:l}=Sf(r*2,e,s),c=M=>M.toFixed(6),h=Array.from({length:r},(M,S)=>"<option"+(S===s?" selected":"")+">Pair "+(S+1)+" \xB7 Channels "+(S*2+1)+" and "+(S*2+2)+"</option>").join(""),d=(M,S,w)=>'<dd title="'+w.join(" ")+'"><b>'+M+"</b> "+S+"</dd>",u=s*2,f=M=>M.slice(u,u+2),m=M=>M.map(c).join("  \xB7  "),x='<dd><select id="pairPlane" aria-label="Position pair">'+h+'</select></dd><dd id="phaseValue" title="'+o+'">\u03B8 = '+e+" / 10000<sup>"+u+"/"+r*2+"</sup> = "+c(o)+" rad</dd>"+d("cos \u03B8 / sin \u03B8",m([l,a]),[l,a]);if(r===8){let M=f(n.embeddings[e]),S=f(n.offsets[e]),w=f(n.input[e]);return x+d("Input pair",m(M),M)+d("Add sin \u03B8 and cos \u03B8",m(S),S)+d("Block input",m(w),w)}let g=n.layers[t],p=g.rows[e].heads[i],_=p.group,y=g.cache[e];x+="<dd>Each pair rotates from (a, b) to (a cos \u03B8 \u2212 b sin \u03B8, a sin \u03B8 + b cos \u03B8). Values stay unchanged by RoPE.</dd>";let v=(M,S,w)=>{let[E,b]=f(S),T=[E*l-b*a,E*a+b*l],A=f(w).map((C,R)=>C-T[R]);return d(M,m([E,b])+" \u2192 "+m(T),[E,b,...T])+(M[0]==="K"&&!y.latent?d("Cache error",m(A),A):"")};return x+=v("Query H"+(i+1),y.q0[i],y.Q[i])+v("Key G"+(_+1),y.k0[_],y.K[_]),y.latent&&(x+="<dd>In this MLA example the cache stores the latent vector. Key reconstruction and rotation happen after the read.</dd>"),x}var Gg=n=>n.toFixed(4),mp=n=>(n>0?"+":"")+Gg(n);function Wg(n,t,e,i=!1){let{plus:s,minus:r,net:o,peak:a,terms:l}=ep(n,t),c=50/Math.max(1e-12,s,-r),h=l.map((d,u)=>{let f="Neuron "+(u+1)+" \xB7 "+d,m=Math.abs(d)/Math.max(a,1e-12);return'<button type="button" title="'+f+'" aria-label="'+f+'" aria-pressed="'+(e===u)+'" class="'+(d<0?"negative":"positive")+'" style="--column:'+m+'"><i></i><span>'+(u+1)+"</span></button>"}).join("");return"<dt>32 contributions to C"+(t+1)+'</dt><dd id="summation"><div class="balance"><i style="width:'+-r*c+'%"></i><i style="width:'+s*c+'%"></i></div><div class="balanceValues"><span title="'+r+'">'+mp(r)+'</span><strong title="'+o+'">Net '+Gg(o)+'</strong><span title="'+s+'">'+mp(s)+'</span></div><div class="weights32" role="group" aria-label="Select a routed term">'+h+'</div><output title="'+l[e]+'">N'+(e+1)+" \u2192 C"+(t+1)+" &nbsp; "+mp(l[e])+"</output><p>"+(i?"Select a neuron to trace its routed term. The rose and mint bars show the negative and positive totals. The cylinders show the last source token.":"Rose rails sum negative terms. Mint rails sum positive ones. Tap either rail to trace its largest term by magnitude.")+"</p></dd>"}var Me=n=>n===-1/0?"\u2212\u221E":n.toFixed(4);function Wt(n,t,e=-1){return"<dt>"+n+'</dt><dd class="tensor">'+t.map((i,s)=>"<span "+(e===s?'class="term" ':"")+'title="['+s+"] "+i+'" style="background:rgba('+(i>=0?"52,220,194":"229,112,168")+","+(.08+.36*Math.abs(Math.tanh(i)))+')">'+Me(i)+"</span>").join("")+"</dd>"}function oc(n,t){return"<dt>"+n+"</dt><dd>\u03BC "+Me(t.mean)+" \xB7 \u03C3\xB2 "+Me(t.variance)+" \xB7 RMS "+Me(t.rms)+"</dd>"+Wt("Normalized",t.output)}function Xg(n,t,e=0,i=n.tokens.length-1,s=0,r="Attention",o=-1,a=()=>{},l=()=>{},c=()=>{},h=()=>{},d=()=>{}){let u="Encoder MLP",f="Encoder norm",m="Source input",x=B=>B===u||B===m||B===f,g=B=>B==="Normalization"||B===f;r===f&&!n.encoder&&(r="Normalization"),r===m&&!n.encoder&&(r="Input",o=o?.channel??0),r===u&&!n.encoder&&(r="Feed-forward");let p=B=>B==="Feed-forward"||B===u,_=["Input","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Quantization","Training",...n.encoder?[m,f,"Encoder",u,"Cross-attention"]:[]];t("Tensor inspector",'<div class="pickers"><select id="layer" aria-label="Block"></select><select id="token" aria-label="Token"></select><select id="head" aria-label="Head"></select></div><select id="section" aria-label="Operation"></select><select id="sourceToken" aria-label="Source token" hidden></select><select id="originKey" aria-label="Source key" hidden></select><select id="candidate" aria-label="Predicted token" hidden></select><select id="scalar" hidden aria-label="Stored scalar"></select><select id="normSite" aria-label="Normalization input" hidden></select><select id="neuron" hidden aria-label="Hidden neuron"></select><select id="channel" hidden aria-label="Residual channel"></select><dl id="data"></dl><small>'+n.cfg.checkpoint+" decoder \xB7 \u03B5 = 0.00001 \xB7 hover a value for full precision.</small>");let y=(B,Y,at)=>{let ut=document.getElementById(B);return Y.forEach(vt=>ut.add(new Option(vt))),ut.selectedIndex=at,ut.onchange=()=>{o=-1,J()},ut},v=y("layer",["Block 1","Block 2","Block 3"],e),M=y("token",n.tokens.map((B,Y)=>Y+1+" \xB7 "+B),i),S=y("head",["Head 1","Head 2","Head 3","Head 4"],s),w=y("section",_,Math.max(0,_.indexOf(r))),E=n.encoder?.tokens||[],b=E.length-1,T=B=>E[B]!==void 0?B:b,A=y("originKey",E.map((B,Y)=>"Key "+(Y+1)+" \xB7 "+B),T(o?.key)),C=y("sourceToken",(n.encoder?.tokens||[]).map((B,Y)=>"Source "+(Y+1)+" \xB7 "+B),T(r==="Encoder"||x(r)?o?.query:o?.key)),R=r==="Cross-attention"?o?.channel??0:0;["Encoder","Cross-attention"].includes(r)&&(o=-1);let P=y("candidate",n.ranking.map(B=>B.token+" \xB7 "+(100*B.p).toFixed(3)+"%"),r==="Output"?Math.max(0,o?.rank??o):0),L=n.layers[0].store.width,D=r==="Quantization"?o:null,z=y("scalar",["Largest absolute error",...Array.from({length:L},(B,Y)=>n.cfg.attention==="MLA"?"Latent "+(Y+1):(Y<L/2?"Key ":"Value ")+(Y%(L/2)+1))],Math.min(L,(D?.scalar??-1)+1)),k=D?.bit??-1;r==="Quantization"&&(o=-1);let O=p(r),H=O?o?.index??(o>=32?o-32:0):0,W=y("neuron",Array.from({length:32},(B,Y)=>"Neuron "+(Y+1)),O?o?.neuron??(o>=0&&o<32?o:Ih(r===u?n.encoder.layers[e].rows[C.selectedIndex]:n.layers[e].rows[i],o>=32?H:-1)):0),nt=y("normSite",ss.slice(0,n.encoder?3:2),g(r)&&(o?.site===2&&n.encoder||o?.site===1)?o.site:0);g(r)&&typeof o=="object"&&(o=o?.channel??0);let ot=y("channel",Array.from({length:16},(B,Y)=>"Channel "+(Y+1)),["Input","Normalization",f,"Residual"].includes(r)?Math.max(0,o):r==="Output"||r===m?o?.channel??0:r==="Cross-attention"?R:H);(["Output","Input","Normalization","Residual",m,f].includes(r)||O)&&(o=-1);let st=o?.rotor??0;function J(){P.hidden=w.value!=="Output",l(w.value==="Output"?P.selectedIndex:-1,ot.selectedIndex),v.disabled=["Output","Training"].includes(w.value),v.disabled&&(v.selectedIndex=2,M.selectedIndex=n.tokens.length-1),A.hidden=w.value!=="Encoder",C.setAttribute("aria-label",w.value==="Encoder"?"Encoder query":x(w.value)?"Source token":"Source key"),C.hidden=![m,f,"Encoder",u,"Cross-attention"].includes(w.value),M.hidden=S.hidden=x(w.value),M.disabled=w.value==="Encoder"||x(w.value)||v.disabled,S.disabled=!["Attention","Position","KV cache","Cross-attention","Encoder"].includes(w.value);let B=M.selectedIndex,Y=S.selectedIndex,at=v.selectedIndex;z.hidden=w.value!=="Quantization",nt.hidden=!g(w.value),nt.options[2]&&(nt.options[2].hidden=nt.options[2].disabled=w.value===f,w.value===f&&nt.selectedIndex===2&&(nt.selectedIndex=0)),W.hidden=!p(w.value),ot.hidden=W.hidden&&!["Input","Normalization","Residual","Output",m,f,"Cross-attention"].includes(w.value),w.value==="Quantization"?(k>=n.layers[at].store.bits&&(k=-1),c(at,B,z.selectedIndex-1,k,w.value)):w.value==="KV cache"?c(at,B,Y,-1,w.value):ot.hidden?c():c(at,B,ot.selectedIndex,nt.hidden?W.hidden?-1:W.selectedIndex:nt.selectedIndex,w.value);let{cache:ut,rows:vt}=n.layers[at],mt=vt[B],{pre:ne,Q:V}=ut[B],Pt=mt.heads[Y],Yt=at?n.layers[at-1].rows[B].output:n.input[B],Vt=n.cfg.norm,Dt=()=>{if(ut[B].latent)return"One latent vector is shared by H1, H2, H3 and H4. Each head reconstructs its own key and value.";let et=mt.heads.flatMap((rt,N)=>rt.group===Pt.group?["H"+(N+1)]:[]);return"Head "+(Y+1)+" reads KV group "+(Pt.group+1)+(et.length===1?" exclusively":", shared by "+et.join(" + "))+"."},wt="";switch(w.value){case"Encoder":case"Cross-attention":{let et=w.value==="Cross-attention",rt=et?B:C.selectedIndex,N=et?C.selectedIndex:A.selectedIndex,I=Xi(n,et,at,rt,Y,N),X=I.weights[N],j=I.scores[N],ft=I.weights.reduce((Q,It)=>Q+It,0);if(d(et,at,rt,Y,N),wt='<dt id="sourceRead">H'+(Y+1)+" \xB7 Q"+(rt+1)+" \u2192 K"+(N+1)+" \xB7 "+(100*X).toFixed(3)+"%</dt><dd>"+(et?"A target query reads every source position. This projection uses four KV heads.":n.cfg.attention==="MLA"?"Each source query can read earlier and later positions. All four heads reconstruct keys and values from the shared latent.":"Each source query can read earlier and later positions. KV group "+(I.group+1)+" of "+n.encoder.groups+".")+" The highlighted beam carries the chosen key\u2019s weight. Faint lines mark the strongest key at each other head. The four bars show the signed value mixture, with mint above zero and pink below.</dd>"+Wt(et?"Decoder Q":"Source query",I.Q)+Wt("Encoder K",I.K)+Wt("Encoder V",I.V)+Wt("Products / \u221A4",I.scaled)+Wt("QK\u1D40 / \u221A4",I.scores,N)+"<dt>Score = "+Me(j)+" \xB7 softmax sum = "+Me(ft)+"</dt>"+Wt(et?"Weights over source":"Bidirectional weights",I.weights,N)+Wt("Weighted V from K"+(N+1),I.contribution)+Wt("Value mixture",I.value)+pp(n,at,Y,rt,N,w.value),et){let Q=ot.selectedIndex,It=n.encoder.layers.at(-1).rows[N].output,yt=ro(It,Vt),zt=Vt==="LayerNorm",Lt=zt?yt.mean:0,pt=Math.sqrt((zt?yt.variance:yt.rms**2)+1e-5);wt="<dt>Memory K"+(N+1)+" \xB7 "+Vt+" \xB7 C"+(Q+1)+'</dt><dd id="memoryEquation">('+Me(It[Q])+" \u2212 "+Me(Lt)+") / "+Me(pt)+" = "+Me(yt.output[Q])+"</dd><dd>Each gold or rose strip stores one signed channel after the last encoder block. The roof repeats the 16 channels in a grid. The decoder projects this vector into keys and values.</dd>"+wt,wt+=Wt("Source memory at K"+(N+1),n.encoder.context[N],Q)+Wt("Last encoder output",It,Q)+oc("Final source "+Vt,yt)+oc(Vt+" before cross-attention",mt.cross.pre)+Wt("Cross update",mt.cross.update)+Wt("Residual",mt.residual)}else{let Q=n.encoder.layers[at],It=Q.rows[rt];wt+=Wt("Source embedding",n.encoder.embeddings[rt])+Wt("Position offset",n.encoder.offsets[rt])+Wt("Encoder input",n.encoder.input[rt])+oc(Vt+" before source attention",Q.cache[rt].pre)+Wt("After attention",It.residual)+oc(Vt+" before source MLP",It.post)+Wt("SiLU(gate) \u2299 up",It.product)+Wt("MLP update",It.down)+Wt("Block output",It.output)+Wt("Final source memory",n.encoder.context[rt])}break}case"Position":{wt="<dt>"+n.cfg.position+" \xB7 position "+B+"</dt>",wt+=Hg(n,at,B,Y,st),n.cfg.position==="RoPE"?wt+="<dd>Each hand shows the angle of one query and key pair. Mint is the first pair, violet the second. Values use zero-based positions and radians. During Q \xB7 KV cache the moving lights sweep out those angles. The fixed hands show the endpoints.</dd>"+Wt("Pair angles \xB7 radians",ri(4,B))+Wt("Q before rotation",ut[B].q0[Y])+Wt("Q after rotation",V[Y])+Wt("K before rotation",ut[B].k0[Pt.group])+Wt(ut[B].latent?"K after reconstruction and rotation":"K after storage",ut[B].K[Pt.group]):wt+="<dd>"+(n.cfg.position==="None"?"No sinusoidal offsets or rotations are applied.":"Each spoke shows one of sixteen sine and cosine offsets. Mint is positive and rose is negative. Follow the lights during the Position step.")+"</dd>"+Wt("Token embedding",n.embeddings[B])+Wt("Position offset",n.offsets[B])+Wt("Embedding + offset",n.input[B]);break}case m:case"Input":{let et=w.value===m,rt=et?n.encoder:n,N=et?C.selectedIndex:M.selectedIndex,I=at?rt.layers[at-1].rows[N].output:rt.input[N],X=ot.selectedIndex,j=Math.max(0,rt.tokenCount-rt.tokens.length),ft=rt.embeddings[N][X],Q=rt.offsets[N][X];wt="<dt>"+(rt.tokenCount?(et?"Source ":"Token ")+(j+N+1)+" of "+rt.tokenCount+(j?" \xB7 "+j+" earlier tokens omitted":""):"Empty prompt \xB7 \u2205 placeholder")+"</dt><dd>Position "+N+" \xB7 Channel "+(X+1)+'</dd><dd id="lookup">E '+ft.toFixed(6)+" + P ("+Q.toFixed(6)+") = "+rt.input[N][X].toFixed(6)+"</dd><dd>"+(rt.cfg.position==="Sinusoidal"?"The sinusoidal position vector is added before the first block.":rt.cfg.position==="RoPE"?"RoPE rotates queries and keys inside attention. The input offset is zero.":"Position is disabled. The input offset is zero.")+"</dd>"+Wt("Token embedding E",rt.embeddings[N],X)+Wt("Position offset P",rt.offsets[N],X)+Wt("Embedding input \xB7 "+rt.cfg.position,rt.input[N],X)+Wt("Block input",I,X)+"<dt>Reading the columns</dt><dd>One column per token. Longer bars show larger embedding magnitudes. Mint is positive and rose is negative. The first channel is at the top.</dd><dd>This demo groups consecutive letters and digits, splits punctuation into separate tokens and ignores spaces. It keeps the last 16 tokens. Known inputs ignore case. "+(rt.cfg.checkpoint==="Trained"?"The decoder learned 20 word vectors. Unseen tokens keep a fixed initial vector for each spelling.":"The demo uses a fixed initial vector for each spelling.")+"</dd>";break}case f:case"Normalization":{let et=ot.selectedIndex,rt=w.value===f,N=os(rt?n.encoder:n,at,rt?C.selectedIndex:B,nt.selectedIndex),{input:I,stat:X,center:j,ms:ft,divisor:Q}=N,It=Vt==="LayerNorm",yt=It?X.variance:ft,zt=I.map(pt=>pt-j),Lt=pt=>'<span title="'+pt+'">'+Me(pt)+"</span>";wt="<dt>"+(rt?"Encoder \xB7 ":"")+N.name+" \xB7 "+Vt+" \xB7 channel "+(et+1)+'</dt><dd id="normEquation">('+Lt(I[et])+" \u2212 "+Lt(j)+") / "+Lt(Q)+" = "+Lt(X.output[et])+'</dd><dt>Divisor</dt><dd id="normScale">\u221A('+(It?"variance":"mean square")+" + \u03B5) = \u221A("+Lt(yt)+" + 0.00001)</dd><dd>"+(It?"LayerNorm subtracts the input mean from every channel.":"RMSNorm keeps the input uncentered.")+" Values are rounded for display.</dd>"+Wt(N.name+" \xB7 input",I,et)+(It?Wt("Subtract the mean",zt,et):"")+Wt("Normalized output",X.output,et)+Wt("Squares \xB7 before averaging",zt.map(pt=>pt*pt),et)+"<dt>Input statistics</dt><dd>\u03BC "+Lt(X.mean)+" \xB7 \u03C3\xB2 "+Lt(X.variance)+" \xB7 RMS "+Lt(X.rms)+"</dd>";break}case"Training":wt=j2(n,Wt);break;case"Quantization":{let et=n.layers[at],{store:rt}=et,{d:N,binary:I,raw:X,packet:j,pageByte:ft,name:Q,maximum:It,rmse:yt,errors:zt,reference:Lt}=Th(et,B,z.selectedIndex-1),pt=At=>At.toPrecision(7),Ft=k<0?"Choose a bit to trace it.":ya(rt,k)+" \xB7 bit "+(rt.bits-1-k)+" = "+I[k],ie=N%2?"upper":"lower";wt="<dt>"+(rt.precision==="FP8"?"FP8 \xB7 E4M3FN":rt.precision)+" \xB7 "+Q+'</dt><dd id="quantEquation">Before storage '+pt(Lt[N])+"<br>"+(rt.header?(rt.precision==="FP8"?wh(j.codes[N]):j.codes[N])+" \xD7 "+pt(j.scale)+" = ":"Stored ")+pt(j.values[N])+"<br>Signed error "+pt(zt[N])+'</dd><dd id="bits" data-bit="'+k+'">'+[...I].map((At,Rt)=>'<button data-kind="'+ya(rt,Rt)+'" aria-pressed="'+(k===Rt)+'" aria-label="'+ya(rt,Rt)+" bit "+(rt.bits-1-Rt)+" equals "+At+'">'+At+"</button>").join("")+'</dd><dd id="bitDetail">'+Ft+"<br>Page "+(1+Math.floor(B/rt.pageSize))+" \xB7 byte offset "+ft+(rt.bits===4?" \xB7 "+ie+" half of 0x"+X.toString(16).padStart(2,"0"):rt.bits===32?" \xB7 little-endian storage":"")+"</dd><dd>Largest error "+pt(It)+" \xB7 RMS error "+pt(yt)+" over "+Lt.length+" stored values.</dd><dd>Blue shows the original magnitude and amber the stored magnitude. Rose lamps mark negative values. Read the dial clockwise from the top. Rose is the sign, gold the exponent, blue the fraction and mint the remaining integer bits. A raised light is a one.</dd>"+Wt("Before storage",Lt,N)+Wt("After storage",j.values,N)+Wt("Signed errors",zt,N);break}case"KV cache":{let et=n.layers[at].store,rt=_0(et,B);wt="<dt>"+n.cfg.layout+" \xB7 "+n.cfg.precision+"</dt><dd>Page "+(1+Math.floor(B/et.pageSize))+" of "+et.pages.length+" \xB7 slot "+(B%et.pageSize+1)+" of "+et.pageSize+"<br>"+et.bytes+" bytes in this block \xB7 "+n.reuse+" prefix tokens reused</dd><dd id='occupancy'>"+et.count+" / "+et.pageSize*et.pages.length+" slots \xB7 "+et.count*et.stride+" B used \xB7 "+(et.bytes-et.count*et.stride)+" B padding</dd><dd>"+Dt()+(ut[B].latent?" Amber lamps show the latent channels.":" Blue lamps show keys and violet lamps show values.")+" Each lamp gets brighter with magnitude.</dd>",et.header&&(wt+="<dt>Per-token scale</dt><dd>"+rt.scale+"</dd>"+Wt(et.precision==="FP8"?"E4M3FN \xB7 unsigned bytes":"Signed codes",rt.codes)),wt+=Wt(ut[B].latent?"Latent KV":"All keys, then values",rt.values)+Wt("Head key",ut[B].K[Pt.group])+Wt("Head value",ut[B].V[Pt.group]);break}case"Attention":{let et=Pt.group;wt="<dt>"+n.cfg.attention+" \xB7 "+n.cfg.mask+(ut[B].latent?" \xB7 H"+(Y+1)+" reconstruction":" \xB7 KV group "+(et+1))+"</dt><dd>"+Dt()+"</dd><dd>"+n.reuse+" cached prefix tokens reused</dd>"+(n.cfg.position==="RoPE"?Wt("Q before RoPE",ut[B].q0[Y])+Wt("K before RoPE",ut[B].k0[et])+Wt("Rotation angles \xB7 radians",ri(4,B)):"")+Wt("Q \xB7 query",V[Y])+Wt("K \xB7 this token",ut[B].K[et])+Wt("V \xB7 this token",ut[B].V[et])+(ut[B].latent?Wt("Latent KV",ut[B].latent):"")+Wt("QK\u1D40 / \u221A4",ut.map(rt=>Pn(V[Y],rt.K[et])/2))+Wt("After mask",Pt.scores)+Wt("Softmax weights",Pt.weights)+Wt("\u03A3 weight \xD7 V",Pt.value)+Wt("Concatenate heads \xB7 project",mt.attention)+pp(n,at,Y,B,o,w.value);break}case"Residual":{let et=ot.selectedIndex,rt=(N,I,X)=>Me(N[et])+" + ("+Me(I[et])+") = "+Me(X[et]);wt="<dt>Channel "+(et+1)+' \xB7 residual additions</dt><dd id="residualEquation">Self \xB7 '+rt(Yt,mt.attention,mt.selfResidual)+(mt.cross?"<br>Cross \xB7 "+rt(mt.selfResidual,mt.cross.update,mt.residual):"")+"<br>MLP \xB7 "+rt(mt.residual,mt.down,mt.output)+"</dd><dd>Each strand carries one channel. Height at a junction gives its value on a shared scale. Amber, rose and violet show the attention, cross-attention and feed-forward updates.</dd>"+Wt("x",Yt,et)+Wt("Attention",mt.attention,et)+Wt("x + self-attention",mt.selfResidual,et)+(mt.cross?Wt("Cross update",mt.cross.update,et)+Wt("r after cross-attention",mt.residual,et):"")+Wt("MLP",mt.down,et)+Wt("y = r + MLP",mt.output,et);break}case u:case"Feed-forward":{let et=w.value===u?n.encoder.layers[at].rows[C.selectedIndex]:vt[B],rt=W.selectedIndex,N=ot.selectedIndex,I=et.downWeights[N],X=I.map((Q,It)=>Q*et.product[It]),j=et.gate[rt],ft=j/(1+Math.exp(-j));wt="<dt>"+n.cfg.mlp+" \xB7 neuron "+(rt+1)+" \u2192 channel "+(N+1)+'</dt><dd id="mlpEquation">SiLU('+Me(j)+") = "+Me(ft)+"<br>"+Me(ft)+" \xD7 "+Me(et.up[rt])+" = "+Me(et.product[rt])+"<br>\xD7 W\u2193 = "+Me(et.product[rt])+" \xD7 "+Me(I[rt])+" = "+Me(X[rt])+'<br><span id="routedTerm" title="'+X[rt]*et.routing[et.expert]+'">N'+(rt+1)+" \u2192 C"+(N+1)+" \xB7 "+Me(X[rt])+" \xD7 "+Me(et.routing[et.expert])+" = "+Me(X[rt]*et.routing[et.expert])+"</span><br>\u03A3\u2083\u2082 \xD7 route = "+Me(Pn(I,et.product))+" \xD7 "+Me(et.routing[et.expert])+" = "+Me(et.down[N])+"</dd><dd>One routed term feeds the selected channel. The last line sums all 32 terms with the same route weight. Height scales by the peak magnitude of each bank. A rose ring at the base and cap marks a negative value.</dd>"+Wg(et,N,rt,w.value===u)+(et.routing.length>1?Wt("Router \xB7 expert "+(et.expert+1),et.routing,et.expert):"")+Wt("Gate",et.gate,rt)+Wt("Up",et.up,rt)+Wt("SiLU(gate) \u2299 up",et.product,rt)+Wt("Down row \xB7 weights",I,rt)+Wt("Terms before routing",X,rt)+Wt("Down \xB7 weighted output",et.down,N);break}case"Output":{let et=ot.selectedIndex,{item:rt,weights:N,products:I,state:X,shifted:j,total:ft,numerator:Q,max:It}=Fs(n,P.selectedIndex);wt="<dt>Unembedding \xB7 "+rt.token+"</dt><dd id='logit'>Logit "+Me(rt.logit)+" \xB7 T "+n.cfg.temperature.toFixed(2)+" \xB7 softmax(logits / T) \u2192 "+(100*rt.p).toFixed(3)+"%</dd><dt>Channel "+(et+1)+' \xB7 weight \xD7 state</dt><dd id="projectionFactor" title="'+N[et]+" \xD7 "+X[et]+" = "+I[et]+'">'+Me(N[et])+" \xD7 "+Me(X[et])+" = "+Me(I[et])+"</dd>"+Wt("W \xD7 final state \xB7 16 terms",I,et)+'<dd>Sum the 16 terms to get this logit. On the projection wall, each column is a word. Channel one is at the bottom. Gold adds and violet subtracts. Ring length shows magnitude relative to the largest of all 304 products.</dd><dt>Stable softmax</dt><dd id="posterior" title="'+Q+" / "+ft+" = "+rt.p+'">Logit / T \u2212 max = '+Me(rt.logit/n.cfg.temperature)+" \u2212 ("+Me(It)+") = "+Me(j)+"<br>exp("+Me(j)+") / \u03A3 exp = "+Me(Q)+" / "+Me(ft)+"<br>p = "+rt.p.toPrecision(7)+"</dd><dt>Probability tower \xB7 rank "+(P.selectedIndex+1)+"</dt><dd>The line connects this word to its projection column. Above the plinth, height is proportional to "+(n.heightScale==="Linear"?"p, the sampling probability.":"\u221Ap, the square root of the sampling probability. This makes small values easier to see.")+" The tallest word sets the scale. The sampler always uses p.</dd>"+oc("Final token \xB7 "+Vt,n.final)+Wt("Unembedding row",N,et)+"<dt>Vocabulary \xB7 logit \xB7 probability</dt>"+n.ranking.map((yt,zt)=>'<button class="prob" aria-pressed="'+(zt===P.selectedIndex)+'" style="--p:'+yt.p*100/n.ranking[0].p+'%"><b>'+yt.token+"</b><span>"+Me(yt.logit)+"</span><span>"+(100*yt.p).toFixed(3)+"%</span></button>").join("");break}}w.value==="Attention"?a(at,Y,B,o):a();let _t=document.getElementById("data");_t.innerHTML=wt,_t.querySelectorAll("#scoreNote button").forEach((et,rt)=>{et.onclick=()=>{w.value==="Encoder"?A.selectedIndex=rt:w.value==="Cross-attention"?C.selectedIndex=rt:o=rt;let N=_t.closest("aside"),I=et.getBoundingClientRect().top;J();let X=_t.querySelectorAll("#scoreNote button")[rt];N.scrollTop+=X.getBoundingClientRect().top-I,X.focus({preventScroll:!0})}});let Qt=_t.querySelector("#pairPlane");if(Qt&&(Qt.onchange=()=>{st=Qt.selectedIndex,J(),document.getElementById("pairPlane").focus({preventScroll:!0})}),w.value==="Output"){let et=_t.querySelector(".tensor");et.id="logitTerms",Array.from(et.children).forEach((rt,N)=>{let I=document.createElement("button");I.type="button",I.setAttribute("aria-label","Channel "+(N+1)+" \xB7 "+rt.title.split(" ")[1]),I.setAttribute("aria-pressed",String(N===ot.selectedIndex)),rt.replaceWith(I),I.append(rt),I.onclick=()=>{let X=I.getBoundingClientRect().top;ot.selectedIndex=N,J();let j=_t.querySelector("#logitTerms").children[N];_t.closest("aside").scrollTop+=j.getBoundingClientRect().top-X,j.focus({preventScroll:!0})}})}if(p(w.value)){let et=()=>_t.querySelectorAll(".weights32 button");et().forEach((rt,N)=>rt.onclick=()=>{let I=_t.closest("aside"),X=rt.getBoundingClientRect().top;W.selectedIndex=N,J();let j=et()[N];I.scrollTop+=j.getBoundingClientRect().top-X,j.focus({preventScroll:!0})})}if(w.value==="Training"&&Wh(document.getElementById("trainingControls"),n,et=>{let rt=document.activeElement?.id;h(et),J(),rt&&document.getElementById(rt)?.focus({preventScroll:!0})},!0),w.value==="Quantization"&&_t.querySelectorAll("#bits button").forEach((et,rt)=>et.onclick=()=>{k=rt,J(),_t.querySelectorAll("#bits button")[rt].focus({preventScroll:!0})}),w.value==="Output"&&_t.querySelectorAll(".prob").forEach((et,rt)=>et.onclick=()=>{P.selectedIndex=rt,J(),P.closest("aside").scrollTop=0}),w.value==="Attention"){let et=document.createElement("div");if(et.className="heat",et.style.setProperty("--n",vt.length),vt.forEach((rt,N)=>rt.heads[Y].weights.forEach((I,X)=>{let j=document.createElement("button");j.style.background=I?"rgba(83,242,216,"+(.12+I*.88)+")":"#472838",j.title="Query "+(N+1)+" \u2192 key "+(X+1)+" \xB7 "+I,j.setAttribute("aria-label",j.title),j.onclick=()=>{M.selectedIndex=N,o=X,J()},N===B&&(j.style.outline="1px solid white"),N===B&&X===o&&j.classList.add("chosen"),et.append(j)})),_t.insertAdjacentHTML("afterbegin",'<dt>Queries \u2193 \xB7 keys \u2192</dt><dd id="edge">Select a square. Rose means masked.</dd>'),_t.firstChild.after(et),o>=0){let rt=document.getElementById("edge"),N=ut[o],I=Pn(V[Y],N.K[Pt.group])/2;rt.textContent="Q"+(B+1)+" \u201C"+n.tokens[B]+"\u201D \u2192 K"+(o+1)+" \u201C"+n.tokens[o]+"\u201D \xB7 "+Me(I)+(Pt.weights[o]===0?" \xB7 masked to \u2212\u221E":"")+" \xB7 "+(100*Pt.weights[o]).toFixed(3)+"%",rt.insertAdjacentHTML("afterend",Wt("Selected key",N.K[Pt.group])+Wt("V \xD7 attention weight",N.V[Pt.group].map(X=>X*Pt.weights[o])))}}}J()}var G=n=>document.querySelector(n),U7={search:"M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",settings:"M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M7 4h4v4H7zM13 10h4v4h-4zM9 16h4v4H9z",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",home:"M3 10 12 2l9 8v11h-6v-7H9v7H3Z",terminal:"M4 6l6 6-6 6m9 0h7",loop:"M4 11V6h16l-4-4m4 11v5H4l4 4",play:"M6 3v18l14-9Z"};function e4(){document.querySelectorAll("i[data-icon]").forEach(n=>n.outerHTML='<svg viewBox="0 0 24 24"><path d="'+U7[n.dataset.icon]+'"/></svg>')}e4();var jn=[["Overview",-1.6,"#64f7dc"],["Embedding",-13,"#62efd6"],["Position",-10.8,"#54d6f7"],["Normalization",-9.6,"#66bcff"],["Attention",-8,"#82a0ff"],["KV cache",-8,"#6699ee"],["Residual",-.9,"#a89bff"],["Feed-forward",2.2,"#ce91ff"],["Output",13.5,"#ffc778"],["Training",2.65,"#ff94ab"],["Quantization",10.5,"#ffb986"]],Ci=await W2(n=>{G("#boot").firstChild.textContent="Loading stations \xB7 "+n+" of 256\u2026 "}).catch(n=>{throw G("#boot").firstChild.textContent="The station library is incomplete. ",G("#retryScene").hidden=!1,n});G("#boot").firstChild.textContent="Starting WebGL\u2026 ";function z7(){try{return zg(G("#world"))}catch(n){throw G("#boot").firstChild.textContent="WebGL 2 is unavailable. Enable acceleration or ",n}}var Ae,Sp=Z2(),Ve={...Ch},bt=z7(),qs=G("#prompt"),wp=M2(qs),Ln=t3(bt),Er=d2({flight:Tp,pause:()=>sn.review.active()?sn.review.toggle():Te.active()?Te.pause():fe!==null&&Xs()}),Cr=8e3,bn=null,qg="Auto",Gs="Auto";function Ei(){Ln.end(),document.body.classList.remove("riding"),G("#ride").setAttribute("aria-pressed","false")}function Tp(){if(G("#tip").hidden=!0,Ln.active()){Ei(),Fe(0);return}an(),bt.dock(null),Vu(),Cr=16500,dn=-1,G("#headbar").hidden=!0,Ze=!1,sn.load(null),bt.gates(0),G("#gatebar").hidden=!0,bt.expand(),bt.selectEdge(),bt.cell(),Ln.begin(),document.body.classList.add("riding"),G("#ride").setAttribute("aria-pressed","true")}G("#ride").onclick=Tp;G("#rowScope").onchange=h4;for(let n of["mask","attention"]){let t=G("#deck-"+n);t.onchange=()=>{Ve[n]=t.value,Mn(),G("#phase").textContent=t.value+" active"}}var ct,fe=null,Jt=0,en=!1,Ze=!1,Tn=null,xn=-1,wa=!1,wo="",Dn,Yg,Kg,Yi,Jn;function ku(){ct===Yg&&Kg===ct.ranking&&Dn.duration===Cr||(Yg=ct,Kg=ct.ranking,Dn=V2(ct,Cr))}function xp(n){return Jt===3&&!Ae&&n.section==="Normalization"&&!n.source&&$e===n.layer}function n4(n){if(xp(n)){let{row:t,key:e}=Xn.inspect();if(n.site===e.site&&t>=n.skip)return t}return n.tokens.length-1}function i4(n,t=Yi){if(fe===null||!t||!Dn.steps.includes(t.step))return;bn===null&&Xs(),Gu(t.elapsed),Ae&&an();let e=xp(t.step),i=e?Xn.inspect().key.channel:0;e&&(n??=n4(t.step)),Jn=Df(Fn,Ep,Xs,n,(s,r,o)=>{xp(s)&&Xn.match(r,o,s.site)},i),Jn(t,Dn.steps,ct)}var Fu=1;function yp(n){return fe===null?0:Math.max(0,((bn??n)-fe)*Fu)}function O7(n){if(!Number.isFinite(n)||n<.1||n>2)return;let t=bn??To??performance.now();fe!==null&&(fe=t-yp(t)/n),Fu=n}function Ep(n){if(fe===null||Wn)return;bn===null&&Xs(),ku();let t=Dn.steps.indexOf(Yi?.step);Gu(Dn.seek(Math.max(0,t)+n)),Jn&&Jn(Yi,Dn.steps,ct)}var s4=f2(O7,Ep);G("#readout").onclick=()=>i4();var nn=null,Wn=!1;function Ys(){nn=null,Wn=!1,G("#phase").disabled=!0,G("#phase").title=""}function r4(){nn&&(Wn&&bn===null&&Xs(),R2(nn,Fn,Wn?()=>{an(),bn!==null&&Xs()}:null))}G("#phase").onclick=r4;function o4(n=performance.now(),t=!1){let e=Ph(ct),i=e.token;nn={...e,started:n,elapsed:0,count:ct.tokenCount,loop:t,heightScale:ct.heightScale,temperature:ct.cfg.temperature,cfg:{...ct.cfg}},G("#phase").disabled=!1,G("#phase").title="Inspect the random draw",qs.value=(wo?wo+" ":"")+i,wp.settle();let s=e.p;G("#phase").textContent="Sampled \u201C"+i+"\u201D \xB7 "+(100*s).toFixed(2)+"%",G("#readout").textContent=ct.ranking.slice(0,3).map(r=>r.token+" "+(100*r.p).toFixed(1)+"%").join("   \xB7   "),G("#readout").hidden=!1}var vp;qs.addEventListener("input",a4);qs.addEventListener("compositionend",a4);function a4(n){Ys(),fe!==null&&Zi(),Te.active()&&Te.end(),clearTimeout(vp),n.isComposing||(vp=setTimeout(()=>Mn(ct),220)),G("#readout").hidden=!0,G("#phase").textContent="\u25CF  Ready for input"}bt.install(Ci,jn);function c4(){if(!G("#bytes"))return;let n=ct.layers[0].store;G("#bytes").textContent=n.bytes*3+" bytes allocated across 3 decoder self-attention KV stores \xB7 "+n.pages.length+" "+(n.pages.length===1?"page":"pages")+" per block \xB7 "+n.stride+" bytes per token per block. Includes padding and scales. Inspector copies excluded."}function Ap(){let n=G("#leaders");n.replaceChildren(),ct.ranking.slice(0,3).forEach(({token:t,p:e},i)=>{let s=document.createElement("button");s.textContent=t+" "+(100*e).toFixed(1)+"%",s.onmouseenter=()=>bt.outline(i),s.onmouseleave=()=>{G("aside").hidden&&bt.outline()},s.onclick=()=>Rr(ct,Fn,2,ct.tokens.length-1,0,"Output",i),n.append(s)}),G("#degree").textContent=Ve.temperature.toFixed(2)}G("#heightScale").onchange=n=>{ct.heightScale=n.target.value,nn&&(nn={...nn,heightScale:ct.heightScale}),bt.build(ct)};var lc=0;G("#temperature").oninput=n=>{nn&&(Wn&&Zi(),Ys(),G("#phase").textContent="Temperature changed",G("#readout").hidden=!0),Ve.temperature=Number(n.target.value),ct.cfg.temperature=Ve.temperature,Object.assign(ct,S0(ct,Ve.temperature)),Ap(),cancelAnimationFrame(lc),lc=requestAnimationFrame(()=>{lc=0,bt.build(ct)})};function Mn(n,t=!1){clearTimeout(vp);let e=qs.value.trim();if(!ct||t&&ct.reuse||e!==wo||JSON.stringify(Ve)!==JSON.stringify(ct.cfg)){Ys(),wo=e,cancelAnimationFrame(lc),lc=0;let s=ct?.tokens.length;if(ct=Sp.attach(Rh(wo,Ve,n)),ct.heightScale=G("#heightScale").value,bt.build(ct),en&&Ki.load(ct),Ze&&sn.load(ct,$e),xn>=0&&s!==ct.tokens.length&&(xn=Math.min(xn,ct.tokens.length-1),!Ws&&!Ln.active()&&d4(!1)),Tn&&!Ws&&!Ln.active()&&s!==ct.tokens.length&&Uu(!1),dn>=0&&s!==ct.tokens.length&&!Ws){let r=gs;Fe(4,!1,Xt(-8+dn*7,0,0)),Ao(r)}}l4(),Ap(),G("#sourceNav").hidden=!ct.encoder;let i=G("#mini");i.classList.toggle("pair",!!ct.encoder),i.setAttribute("aria-label",ct.encoder?"Minimap. Encoder above, cross-attention between stacks and decoder below. Enter opens the flight map.":"Minimap. Choose a location in the decoder. Enter opens the flight map."),c4(),Ou(),!G("aside").hidden&&G("#compare")&&y4(),!G("aside").hidden&&G("#layer")&&Rr(ct,Fn,G("#layer").selectedIndex,Math.min(ct.tokens.length-1,G("#token").selectedIndex),G("#head").selectedIndex,G("#section").value,["Encoder","Cross-attention"].includes(G("#section").value)&&kn?{query:kn.q,key:kn.k,channel:G("#channel").selectedIndex}:G("#section").value==="Output"?{rank:G("#candidate").selectedIndex,channel:G("#channel").selectedIndex}:["Feed-forward","Encoder MLP","Source input"].includes(G("#section").value)?{query:G("#sourceToken").selectedIndex,channel:G("#channel").selectedIndex,index:G("#channel").selectedIndex,neuron:G("#neuron").selectedIndex}:G("#section").value==="Quantization"?{scalar:G("#scalar").selectedIndex-1,bit:Number(G("#bits")?.dataset.bit??-1)}:["Encoder norm","Normalization"].includes(G("#section").value)?{query:G("#sourceToken").selectedIndex,site:G("#normSite").selectedIndex,channel:G("#channel").selectedIndex}:["Input","Residual"].includes(G("#section").value)?G("#channel").selectedIndex:-1),fc()}function _p(){return Gs==="Last query"||Gs==="Auto"&&ct.tokens.length>8}function l4(){for(let n of["mask","attention"])G("#deck-"+n).value=ct.cfg[n];bt.scope(_p()?ct.tokens.length-1:-1),G("#rowScope").value=_p()?"Last query":"All queries",G("#rowScope").title=Gs==="Auto"?"Auto shows the last query above eight tokens":Gs,G("#beamScope")&&(G("#beamScope").value=Gs),fc()}function h4(n){Gs=n.target.value,l4()}function fc(){if(je&&ct.encoder){G("#meta").textContent="Block "+($e+1)+" / "+ct.encoder.tokens.length+" source \xB7 "+ct.tokens.length+" target";return}let n=ct.tokens.length,t=jn[Jt][0],e=n===1?" token":" tokens";G("#meta").textContent=dn>=0||Ze?"Block "+((Ze?$e:dn)+1)+" / "+ct.cfg.attention+" \xB7 "+n+e:Jt?([3,5,6,7,10].includes(Jt)?"Block "+($e+1):"Decoder")+" / "+t+" \xB7 "+n+e:ct.encoder?"3 + 3 blocks \xB7 "+ct.encoder.tokens.length+" source \xB7 "+n+" target":"3 layers \xB7 4 heads \xB7 "+n+" tokens \xB7 "+Ci.length+" entries",_p()&&(dn>=0||!Jt)&&(G("#meta").textContent+=" \xB7 Q"+n),ct.lesson.steps>0&&(G("#meta").textContent+=" \xB7 "+ct.lesson.steps+" SGD")}var Ws=!1;function ms(n=!0){G("#tip").hidden=!0,n!==Ws&&(Ws=n,document.body.classList.toggle("free-camera",n))}var dn=-1,gs=-1;function Ao(n){gs=n,bt.selectEdge(dn,n),G("#headbar").querySelectorAll("button:not(#scoreEnter)").forEach((t,e)=>t.setAttribute("aria-pressed",String(e-1===n)))}for(let n=-1;n<4;n++){let t=document.createElement("button");t.textContent=n<0?"All":"H"+(n+1),t.style.setProperty("--tone",Ti[n]||"#d4e3fa"),t.setAttribute("aria-label",n<0?"All heads":"Isolate head "+(n+1)),t.onclick=()=>Ao(n===gs?-1:n),G("#headbar").append(t)}var Xn=Pm(bt.selectChannel),Cp=(n,t,e,i)=>{Rr(ct,Fn,n,e,t,"Attention",i),G("#scoreNote")?.scrollIntoView({block:"center",behavior:"instant"})},sn=qm(bt.selectEdge,n=>{let t=$e,e=n?Math.max(0,gs):sn.state().head;Fe(4,!1,Xt(-8+t*7,.5,0),null,n?"scores":null),n?sn.choose(e,-1,-1):Ao(e),history.pushState(null,"","#flight/"+(n?"scores":"4")+"/"+(t+1))},Cp,bt.previewScore);function Rr(n,t,e,i,s,r,o=-1){Xg(n,t,e,i,s,r,o,(a,l,c,h)=>{if(Ze){if(a==null)return;a!==$e&&(Fe(4,!1,Xt(-8+a*7,.5,0),null,"scores"),history.replaceState(null,"","#flight/scores/"+(a+1))),sn.choose(l,c,h)}else a==null?bt.selectEdge(dn,gs):(dn>=0&&dn!==a&&(Fe(4,!1,Xt(-8+a*7,5.43,0)),history.replaceState(null,"","#flight/4/"+(a+1))),bt.selectEdge(a,l,c,h))},(a,l)=>en?Ki.match(a,l):bt.outline(a,l),(a,l,c,h,d)=>{if(d&&d!==(Jt===1?"Input":jn[Jt][0])){bt.selectChannel();return}a!=null&&[3,5,6,7,10].includes(Jt)&&$e!==a&&(Fe(Jt,!1,Xt(-9.6+a*7,0,0)),history.replaceState(null,"","#flight/"+Jt+"/"+(a+1))),Jt===1&&d==="Input"?Ta(l,c):Jt===3&&d==="Normalization"?Xn.match(l,c,h):bt.selectChannel(l,c,h)},zu,(a,l,c,h,d)=>{if(!n.encoder||!je)return;let u=a?"cross":"encoder";(je!==u||l!==$e)&&Ai(u,!1,l,!0),Eo(c,h,d)})}var $e=0,je=null,kn=null,Pr=-1,Ir=0;function Nu(){return ct.tokens[Pr]?Pr:ct.tokens.length-1}function u4(){return s2(innerWidth,innerHeight,ct.tokens.length,xn)}function d4(n){let{position:t,offset:e}=u4();bt.fly(t,e,n)}function Du(n){if(Ae||Te.active()||fe!==null)return;let t=Math.max(-1,Math.min(ct.tokens.length-1,n));Fe(2,!1,null,null,t),history.replaceState(null,"",t<0?"#flight/2":"#flight/2/dial?view=1&q="+(1+t)+"&position="+Ve.position)}function B7(n){let t=document.createElement("select");t.id="dialToken",t.setAttribute("aria-label","Focus position dial"),t.add(new Option("All dials")),ct.tokens.forEach((e,i)=>t.add(new Option(1+i+" \xB7 "+e))),t.selectedIndex=1+xn,t.onchange=()=>Du(t.selectedIndex-1),n.append(t)}function f4(){return $m(innerWidth,innerHeight,ct.tokens.length,Nu(),Tn==="zoom")}function Uu(n){let{position:t,offset:e}=f4();bt.fly(t,e,n)}function p4(n){Ae||Te.active()||(fe!==null&&Zi(),Fe(1,!1,null,null,n),history.pushState(null,"","#flight/1"+(n?"/"+n:"")))}function Ta(n,t){Pr=n<ct.tokens.length?n:-1,Ir=t;let e=Nu();if(bt.selectChannel(e,t),Tn&&bt.cell(e,t),G("#lane")){G("#lane").selectedIndex=e,G("#component").selectedIndex=t;let i=s=>s.toFixed(4);G("#sum").textContent="E "+i(ct.embeddings[e][t])+" + P ("+i(ct.offsets[e][t])+") = "+i(ct.input[e][t])}}function V7(n){function t(l,c,h){let d=document.createElement("select");return d.id=l,d.setAttribute("aria-label",c),h.forEach(u=>d.add(new Option(u))),n.append(d),d}let e=t("inputView","Embedding view",["Bars","Tokens","Zoom"]),i=[null,"tokens","zoom"];e.selectedIndex=i.indexOf(Tn),e.onchange=()=>p4(i[e.selectedIndex]);let s=t("lane","Input token",ct.tokens.map((l,c)=>c+1+" \xB7 "+l)),r=t("component","Embedding channel",Array.from({length:16},(l,c)=>"Ch "+(c+1))),o=document.createElement("output");o.id="sum",n.append(o),s.onchange=r.onchange=()=>{Ta(s.selectedIndex,r.selectedIndex),Tn==="zoom"&&(ms(!1),Uu(!1))},Ta(Pr,Ir);let a=t("embeddingMode","Position encoding",["RoPE","Sinusoidal","None"]);a.value=ct.cfg.position,a.onchange=()=>{Ve.position=a.value,Mn(),G("#phase").textContent="Embedding \xB7 "+Ve.position}}function zu(n){fe!==null&&Zi(),qs.value.trim()!==wo&&Mn();let t=ct.lesson;Ys(),Sp.change(ct,n),bt.build(ct),Ap(),fc(),Ou(),G("#readout").hidden=!0,G("#phase").textContent=n==="step"?"Loss "+t.before.toFixed(3)+" \u2192 "+ct.lesson.before.toFixed(3):n==="reset"?Ve.checkpoint+" weights restored":"Target \u201C"+ct.vocab[ct.lesson.target]+"\u201D \xB7 "+ct.lesson.method}function Ou(){let n={1:["position","RoPE","Sinusoidal","None"],2:["position","RoPE","Sinusoidal","None"],3:["norm","RMSNorm","LayerNorm"],5:["layout","Dense","Paged"],7:["mlp","SwiGLU","MoE"],10:["precision","FP32","FP8","INT8","INT4"]},t=G("#gatebar");if(je&&ct.encoder&&!Ae){t.hidden=!1,$7(t);return}let e=n[Jt];if(Jt===9&&!Ae){t.hidden=!1,Wh(t,ct,zu);return}if(t.hidden=!e||!!Ae,t.hidden&&Jt!==3)return;t.replaceChildren(),Jt===1&&V7(t);let[i,...s]=e;if(Jt===5)for(let[r,o,a]of[["attention","KV grouping",["MHA","GQA","MQA","MLA"]],["precision","KV precision",["FP32","FP8","INT8","INT4"]]]){let l=document.createElement("select");l.id="vault-"+r,l.setAttribute("aria-label",o),a.forEach(c=>l.add(new Option(c))),l.value=ct.cfg[r],l.onchange=()=>{Ve[r]=l.value,Mn(),G("#phase").textContent=Ve[r]+" active"},t.append(l)}for(let r of s){let o=document.createElement("button");o.type="button",o.textContent=r,o.setAttribute("aria-pressed",String(ct.cfg[i]===r)),o.onclick=()=>{Ve[i]=r,Mn(),G("#readout").hidden=!0,G("#phase").textContent=r==="None"?"Position disabled":r+" active",t.querySelectorAll("button").forEach(a=>a.setAttribute("aria-pressed",String(a.textContent===r)))},t.append(o)}Jt===2&&B7(t),Jt===3&&Xn.mount(t,ct)}var H7=[null,[-7,8,6],[-7,3,8],[-7,4,10],[-10,3.05,5.65],[-2,1,7],[-3,4,9],[-5,7,9],[13.75,6.2,10.5],[-2,1,8],[-2,1,6]],hc=null,ac,Ki=c2({fly:({target:n,offset:t},e)=>{ms(!1),bt.fly(Xt(...n),Xt(...t),e)},inspect:n=>Rr(ct,Fn,2,ct.tokens.length-1,0,"Output",n),outline:bt.outline});function Fe(n,t=!1,e=null,i=null,s=null){bt.cell(),Tn=n===1&&!Ae&&(s==="zoom"||s==="tokens")?s:null,document.body.classList.toggle("token-view",!!Tn),en=n===8&&s==="logits",Ze=n===4&&!Ae&&s==="scores",xn=n===2&&!Ae&&Number.isInteger(s)?Math.max(-1,Math.min(s,ct.tokens.length-1)):-1,je=en||Tn||Ze||n===2?null:s,G("#projector").hidden=G("#focusTerm").hidden=!en,document.body.classList.toggle("projecting",en);let r=G("#project");r.title=en?"Show probability skyline":"Inspect the projection wall",r.textContent=en?"Skyline":"Logits",je||(kn=null),Ei(),Jt===3&&n!==3&&(Xn.reset(),bt.selectChannel()),hc&&n===3&&Xn.reset(),Jt=n,Ae||bt.dock(null,t),n!==1&&(Pr>=0||Ir!==0)&&(Pr=-1,Ir=0,bt.selectChannel()),ms(!1),bt.outline(),G("#prediction").hidden=n!==8||!!Ae;let o=n===4&&!Ze&&!Ae&&(e?.z??0)>-4,a=Math.max(0,Math.min(2,Math.floor(((e?.x??jn[n][1])+10)/7)));dn=o?a:-1,G("#headbar").hidden=dn<0,Ze||Ao(-1),sn.load(Ze?ct:null,a),bt.expand(dn,t),$e=a;let l=!Tn&&!Ae&&[1,2,3,5,6,7,9,10].includes(n);if(bt.gates(Ze?14:en?13:je?je==="cross"?12:11:l||o?n:0,a,t),l&&n===1){let d=innerWidth/innerHeight;e=Xt(-13.48,2.82,0),i=(d<.76?Xt(-11.8,1.64,.92):Xt(-12.56,2.46,3.76)).multiplyScalar(Math.max(1,1.03/d,Math.min(1.41,720/innerHeight)))}else if(l&&n===6)e=Xt(-7.9+7*a,-1.35,7.63),i=Xt(-4.5,6.9,14.3).multiplyScalar(Math.max(1,1.02*innerHeight/innerWidth,Math.min(1.3,720/innerHeight)));else if(l&&n===9)e=Xt(2.65,-2.15,7.45),i=Xt(-2.62,8.17,15.12).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,732/innerHeight)));else if(l&&n===10)e=Xt(-3.5+a*7,-1.34,7.94),i=Xt(-3.55,4.52,12.44).multiplyScalar(Math.max(1,1.1*innerHeight/innerWidth,Math.min(1.36,720/innerHeight)));else if(l&&n===5)e=Xt(-8+a*7,-1.33,7.54),i=Xt(-3.28,1.68,13.64).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,714/innerHeight)));else if(l&&n===7)e=Xt(-4.7+a*7,5.86+1.37,0),i=Xt(-3.25,9.25,14.05).multiplyScalar(Math.max(1,.94*innerHeight/innerWidth));else if(l&&n===3)({position:e,offset:i}=Rm(a,innerWidth,innerHeight));else if(l){let u=innerWidth/innerHeight;e=Xt(-10.75,ct.tokens.length>6?4.74:4.02,0),i=u<.8?Xt(-10,1.5,.9).multiplyScalar(1.15/u):Xt(-9.65,2.27,3.48).multiplyScalar(Math.max(1,.99/u))}if(Ou(),Ze&&({position:e,offset:i}=Om(a,innerWidth,innerHeight)),o&&({position:e,offset:i}=Cm(ct.tokens.length,a,innerWidth,innerHeight),fe===null&&(G("#readout").hidden=!0)),Ki.load(en?ct:null),Tn&&({position:e,offset:i}=f4()),xn>=0&&({position:e,offset:i}=u4()),n===8&&!e){let d=en?Ki.pose():w2(innerWidth,innerHeight);e=Xt(...d.target),i=Xt(...d.offset)}!n&&ct.encoder&&!e&&({position:e,offset:i}=Bh(innerWidth,innerHeight)),!n&&!e&&(e=Xt(...D0(innerWidth,innerHeight).target)),G("#browse").textContent=yi[n]+" \xB7 "+Ci.filter(d=>d.stage===n).length+" \u2197";let[c,h]=jn[n];if(document.body.classList.toggle("detail-view",!!n),G("#crumb").textContent=Ze?"Softmax":en?"Unembedding":n?c:ct.encoder?"Encoder\u2013decoder":"Decoder stack",fc(),G7.select(n),e??=Xt(h,n===5?-2:n>=9?-3.6:n===4?5.43:n===8?1:-.25,n>=9?4:n===5||n===6?3.55:0),i??=n?Xt(...H7[n]).multiplyScalar(innerWidth<700?1.5:1):null,hc){ac={position:e,offset:i};let d=T2(bt,ct,hc,i,Te.reading());d&&({position:e,offset:i}=d)}bt.fly(e,i,t)}var G7=Pp(G("#map"),G("#hud"),jn,Ci,ji);function m4(n){ms(),Ei(),bt.interrupt();let t=bt.controls.target;bt.camera.position.sub(t).multiplyScalar(n).add(t),bt.controls.update()}var ps=null,bp;function Bu(n=!0){if(ps&&(ps.end(),ps=null,document.body.classList.remove("mapping"),G("#crumb").setAttribute("aria-expanded","false"),n)){let t=je?je==="cross"?12:11:[1,2,3,4,5,6,7,9,10].includes(Jt)?Jt:0;Ze&&sn.load(ct,$e),bt.gates(Tn?0:Ze?14:en?13:t,$e),bt.expand(dn),bt.fly(bp.target,bp.offset),G("#crumb").focus({preventScroll:!0})}}function g4(){if(ps){an();return}Ae&&(an(),Fe(Jt,!0)),Fn("Flight map","");let n=bt.controls.target.clone();bp={target:n,offset:bt.camera.position.clone().sub(n)},document.body.classList.add("mapping"),G("#crumb").setAttribute("aria-expanded","true"),bt.gates(0),bt.expand(-1),bt.selectEdge(),ps=D2({stages:jn,entries:Ci,world:bt,block:$e,current:je??Jt,dual:!!ct.encoder,leave:an,library:Hu,visit(t){Bu(!1),location.hash!==t&&history.pushState(null,"",t),pc()}})}G("#crumb").onclick=g4;function Fn(n,t,e=!1,i=!1){Er.toggle(!1),sn.review.freeze(),Bu(),Jn=null,bt.selectChannel(),bt.outline(),Ze||bt.selectEdge(dn,gs),e||Ei(),i||Te.end(),G("aside").hidden=!1,G("#heading").textContent=n,G("#content").innerHTML=t,G("aside").scrollTop=0}function an(){Bu(),Jn=null,bt.highlight(null),Jt===1&&!Ae?Ta(Pr,Ir):Jt===3&&!Ae?Xn.choose():bt.selectChannel(),bt.outline(),Ze?sn.load(ct,$e):bt.selectEdge(dn,gs),Te.end(),G("aside").hidden=!0,en&&Ki.refresh(),Ae&&(Ae=null,bt.highlight(null),history.replaceState(null,"","#flight/"+Jt))}function x4(){Te.reading()?Te.back():an()}G("#close").onclick=x4;G("#home").onclick=()=>ji(0);G("#sourceNav").onclick=()=>Ai(je==="encoder"?"cross":"encoder",!1,je?$e:1);G("#plus").onclick=()=>m4(.77);G("#minus").onclick=()=>m4(1.3);G("#help").onclick=()=>Fn("Flight controls","Fly through follows a token lane for a full pass. R starts a ride. Pause or drag the colored timeline to inspect a stage. The arrows step by operation. Set a playback speed between 0.1\xD7 and 2\xD7. Select a moving token or Values to freeze the current vector. Use brackets to step through the math. Drag the scene to take control and orbit. Right-drag or use two fingers to pan. Click a diamond for its full record, or the machinery to inspect tensors.<p>M opens the flight map. Use arrows to choose a destination or its records. Brackets select the block. Gamepad X opens the map. Select with the D-pad and A.</p><p>WASD flies. Q and E move down and up. Arrow keys orbit. Brackets switch stages. Home resets. Press / to search, T for a tour, I to inspect or Esc to close. At Embedding, switch between Bars, Tokens and Zoom. Use Z to toggle between the token row and a single token. At Position, select a token for a close-up of its dial or press Z. Gamepad left and right switch tokens. Up or down returns to all dials. At Normalization, choose Self, Cross or MLP to see the input to that operation. Z or a right stick click cycles gates. The D-pad moves between channels horizontally and tokens vertically. At Attention, choose Scores (\u03A3) to inspect softmax. The outer bars show the four signed products. The fill shows exp(score \u2212 max). The inner ring divides one turn by probability. Press P to replay or pause the selected row. Drag the slider to examine a stage. Use the D-pad to select the query and key. At Output, Logits opens the projection wall. Choose a word and channel or use the D-pad. Press Z to zoom on the term or fit the wall.</p><p>H hides the controls. Press H again or use the corner button to bring them back. In this view F toggles fullscreen on supported browsers. On a gamepad use View or Select.</p><p>Gamepad sticks fly and orbit. Triggers change elevation. Bumpers change stages. A inspects, B closes, Y tours and Start resets.</p> Scroll or pinch to zoom. Select a stage to fly there. Run a prompt to sample a token. The loop button enables autoregression.<p>Select Compare weights at Output to switch between initial and trained predictions. Select Sampled to explore the random draw.</p><p>Toy decoder \xB7 16 channels \xB7 16-token context \xB7 word and punctuation tokens.</p>");function y4(){let n=Sp.attach(Rh(wo,{...Ve,checkpoint:Ve.checkpoint==="Trained"?"Initial":"Trained"}));E2(Fn,ct,n,{change(t){Ve.checkpoint=t,Mn(),G("#phase").textContent=t+" weights"},example(t){qs.value=t,wp.settle(),Mn(),G("#phase").textContent=Ve.checkpoint+" weights"},inspect(t){Rr(ct,Fn,2,ct.tokens.length-1,0,"Output",t)},highlight:bt.outline})}function v4(){fe!==null&&Zi(),Ys(),G("#readout").hidden=!0,G("#phase").textContent=Ve.checkpoint+" weights",ji(8),Mn(),y4()}G("#contrast").onclick=v4;G("#project").onclick=()=>{en?ji(8):(an(),Fe(8,!1,null,null,"logits"),history.pushState(null,"","#flight/8/logits"))};G("#settings").onclick=()=>{Fn("Model settings",'<button id="compareLink">Compare initial and trained weights \u2197</button>'+Object.entries(Ns).map(([n,t])=>"<label>"+(n==="layout"?"KV LAYOUT":n==="precision"?"KV PRECISION":n.toUpperCase())+'<select id="'+n+'">'+t.map(e=>"<option "+(e===Ve[n]?"selected":"")+">"+e+"</option>").join("")+"</select></label>").join("")+'<label>ATTENTION BEAMS<select id="beamScope"><option>Auto</option><option>All queries</option><option>Last query</option></select></label><label>RENDERING<select id="quality"><option>Auto</option><option>Performance</option><option>Cinematic</option></select></label><div id="sourceForm" hidden><label>Source<input id="sourceText" maxlength="180" aria-label="Source sequence"></label><button id="applySource">Encode source</button><button id="bridge">Cross-attention</button></div><p id="bytes"></p><button id="vault">View KV cache \u2197</button><p>Trained uses 76 short sentences. Initial uses the starting weights. Extra projections for encoder, cross-attention, MLA and MoE keep their initial values. Training updates the output matrix separately for each checkpoint in this tab. The last 16 tokens are used. MLA demonstrates low-rank KV projection. MoE uses top-1 routing. Auto shows the last query\u2019s beams above eight tokens. The mask and inspector keep every query.</p>'),G("#compareLink").onclick=v4,G("#beamScope").value=Gs,G("#beamScope").onchange=h4,G("#quality").value=qg,G("#quality").onchange=n=>bt.quality(qg=n.target.value),G("#sourceForm").hidden=!ct.encoder,G("#sourceText").value=Ve.source,G("#applySource").onclick=()=>{Ve.source=G("#sourceText").value,Mn(),Ai("encoder")},G("#bridge").onclick=()=>Ai("cross"),G("#vault").onclick=()=>ji(5),c4(),document.querySelectorAll("#content select:not(#quality, #beamScope)").forEach(n=>n.onchange=()=>{if(Ve[n.id]=n.value,n.id==="architecture"){G("#sourceForm").hidden=Ve.architecture==="Decoder",Zi(),Mn(),Fe(0),history.replaceState(null,"",ct.encoder?"#flight/dual":"#flight/0");return}fe!==null?Vu():(Mn(),G("#readout").hidden=!0,G("#phase").textContent="\u25CF  Ready for input")})};G("#loop").onclick=()=>{G("#loop").setAttribute("aria-pressed",String(wa=!wa))};function Vu(n){sn.review.clear(),(Jn||!G("aside").hidden&&(G("#sampleDetail")||G("#compare")))&&an(),Ys(),Yi=null,G("#readout").disabled=!1,G("#readout").title="Pause and inspect the active tensor",Te.end(),Cr=8e3,bn=null,Mn(n||ct),G("#readout").hidden=!1,G("#readout").textContent=ct.tokens.join("  \xB7  "),fe=performance.now(),G("#scrub").hidden=!1,G("#hold").hidden=!1,G("#hold").textContent="\u2161",G("#run").textContent="Stop"}function Zi(){(Jn||!G("aside").hidden&&(G("#sampleDetail")||G("#compare")))&&an(),Wn&&(Wn=!1,nn.elapsed=ao,nn.started=performance.now()-ao,G("#readout").hidden=!0),Yi=null,G("#readout").disabled=!0,G("#readout").title="",Ei(),bn=null,fe=null,G("#scrub").hidden=!0,G("#hold").hidden=!0,G("#run").innerHTML='<i data-icon="play"></i>Run',e4()}G("form").onsubmit=n=>{n.preventDefault(),fe===null?Vu():(Zi(),Ys(),G("#readout").hidden=!0,G("#phase").textContent="Stopped")};function W7(n,t,e){let i=n.label.includes("Weighted values")||n.label.includes("Q \xB7 ")?Math.floor(e/4):0;if(je){let s=je==="encoder"&&!n.source?0:t;Eo(s,i,-1)}else if(Jt===4){let s=ct.layers[n.layer].rows[t].heads[i];bt.selectEdge(n.layer,i,t,s.weights.indexOf(Math.max(...s.weights)))}else Jt===8?bt.outline(n.values.length?-1:ct.ranking.findIndex(s=>s.token===ct.vocab[e])):[1,3,5,6,7].includes(Jt)&&bt.selectChannel(t,Jt===5?i:e,Jt===3?n.site:-1)}var Te=Vg({model:()=>ct,reset(){an(),Zi(),Mn(void 0,!0),Ys(),G("#phase").textContent="\u25CF  Ready for input"},openTensor(n,t){let e=Df((i,s)=>Fn("Tour tensor",s,!0,!0),n,t,void 0,W7);return G("#resumeSignal").textContent="\u25B6 Resume tour",G("#resumeSignal").focus({preventScroll:!0}),e},closeTensor(){bt.selectChannel(),bt.outline(),G("aside").hidden=!0,G("#content").replaceChildren()},fly(n){hc=n;let{stage:t,block:e,view:i,key:s}=n,r=(e??1)-1;if(i==="encoder"||i==="cross")kn=null,Ai(i,!1,r,!0),Eo(i==="encoder"?0:-1,0,s);else{if(i==="source"){let o=innerWidth/innerHeight<.76;Fe(0,!1,Xt(-1,3,-11),o?Xt(-43,29,4):Xt(-21,23,26)),G("#crumb").textContent="Encoder"}else Fe(t,!1,e?Xt(-9.6+7*r,1,0):null);t===4&&(Ao(0),bt.selectEdge(r,0,ct.tokens.length-1,s)),history.replaceState(null,"","#flight/"+(i==="source"?"dual":t)+(e?"/"+e:""))}G("#meta").textContent=(i==="source"||i==="encoder"?"Encoder / ":"Decoder / ")+(e?"Block "+e+" / ":"")+(i==="cross"?"Cross-attention":i==="encoder"?"Self-attention":i==="source"?"Input":jn[t][0]),hc=null},release(){ac&&!Ws&&bt.fly(ac.position,ac.offset),ac=null,fc()},complete(){o4()}});function X7(n){if(Jn||fe!==null&&!Wn){Ep(n);return}if(Ae&&G(".neighbors")){let t=G(".neighbors").querySelectorAll("a");history.pushState(null,"",t[n<0?0:1].hash),pc();return}Te.active()?Te.step(n):ji((Jt+n+jn.length)%jn.length)}function q7(n,t,e){an();let i=Math.min(2,Math.max(0,Math.floor((n+10)/7)));if(ct.encoder&&e){Ai(e,!1,i);return}let s=n<-11?1:n<-10?2:n>11?8:n+9.6-7*i<3.4?t>3?5:4:7;Fe(s,!1,Xt(n,s===5?-1.8:.3,t),Xt(-4,5,11)),history.pushState(null,"","#flight/"+s+"/"+(i+1))}var Y7=Og(bt,{home:()=>ji(0),inspect:()=>G("#inspect").click(),close:()=>Er.active()?Er.toggle(!1):x4(),focus:()=>Er.toggle(),tour:()=>G("#tour").click(),step:X7,map:g4,board:()=>ps,tile:(n,t,e)=>{if(!(e&&Jt!==3)){if(Ze)sn.step(n,t);else if(en)Ki.step(n,t);else if(Jt===3&&!Ae&&!Te.active()&&fe===null)Xn.step(n,t,e);else if(Jt===2&&!Ae&&!Te.active()&&fe===null){let i=ct.tokens.length;n?Du(xn<0?n>0?0:i-1:(xn+n+i)%i):t&&Du(xn<0?i-1:-1)}else if(Jt===1&&!Ae&&!Te.active()&&fe===null){let i=Math.max(0,Math.min(ct.tokens.length-1,Nu()+n));Ta(i,(Ir-t+16)%16),Tn==="zoom"&&n&&(ms(!1),Uu(!1))}}},jump:q7});G("#phase").textContent="\u25CF  Ready for input";window.onresize=()=>{if(bt.resize(),G("#tip").hidden=!0,ps)ps.view();else if(Te.active())Te.refocus();else{if(Ln.active()||Ws)return;if(Ae)M4(Ae);else if(ct.encoder&&je)Ai(je,!1,$e,!0,!1);else if(Ze)Fe(4,!1,Xt(-8+$e*7,.5,0),null,"scores");else if(dn>=0){let n=gs;Fe(4,!1,Xt(-8+dn*7,5.43,0)),Ao(n)}else[3,5,6,7,10].includes(Jt)?Fe(Jt,!1,Xt(-9.6+$e*7,0,0)):en?Fe(8,!1,null,null,"logits"):Tn?Fe(1,!1,null,null,Tn):xn>=0?Fe(2,!1,null,null,xn):Fe(Jt)}};var Au=!1,Cu=!1,Zg=0,So=null,Ru=0;function _4(){So=null,Ru=0,G("#fps").textContent=""}document.addEventListener("visibilitychange",_4);var K7=G("#progress div"),Pu=G("#scrub"),jg=G("#labels"),To=null,Ar=null,gp=0,cc=!1;function Iu(n){n=Math.max(n,Ar);let t=n-Ar;return fe!==null&&bn===null&&(fe+=Math.min(t,Math.max(0,n-fe))),nn&&!Wn&&(nn.started+=Math.min(t,Math.max(0,n-nn.started))),Te.delay(t),sn.review.freeze(),bt.delayView(t),Ar=n,n}var b4=G("#world");b4.addEventListener("webglcontextlost",n=>{n.preventDefault(),To===null&&(To=Ar??performance.now(),Ar=To,bt.release(),G("#boot").firstChild.textContent="Restoring the 3D view\u2026 ",G("#boot").hidden=!1,_4())});b4.addEventListener("webglcontextrestored",()=>{To!==null&&(Iu(performance.now()),bt.recover(),cc=!0,To=null,Au=Cu=!1)});var Z7=S2(bt.camera,n=>{n==="decoder"?ji(4):Ai(n)}),Jg=-1,$g=-1;function Mp(n){if(To!==null){requestAnimationFrame(Mp);return}cc?n=Iu(n):gp>0&&(n=Math.max(n,Ar),n-Ar>100&&Iu(n-100),gp--),Y7(n)&&(ms(),Ei());let t=Te.tick(n),e=t?(t.x+14)/28:null,i=t?.step.source;Wn?(nn.elapsed=yp(n),wa?nn.elapsed>=ao&&Vu(ct):Zi()):nn&&(nn.elapsed=Math.max(0,n-nn.started)),fe!==null&&ku();let s=fe===null?0:Dn.prefill,r=yp(n);if(Ln.active()?Ln.update(r,Cr,s,ct.encoder?.tokens.length):document.body.classList.contains("riding")&&Ei(),fe!==null&&!Wn){t=Dn.trace(r),t.follow=Ln.active(),s4(Dn,t.step),i=t.step.source,e=(t.x+14)/28;let h=t.step.section==="Normalization"?n4(t.step):-1;if((h!==$g||Yi?.step!==t.step||G("#phase").textContent!==t.step.label)&&(G("#phase").textContent=t.step.label,G("#readout").toggleAttribute("data-writing",t.step.section==="KV cache"),$g=h,G("#readout").toggleAttribute("data-norm",h>=0),G("#readout").textContent=h<0?t.step.readout:B2(ct,t.step,h)),t.step.section==="KV cache"){let d=p2(t,ct);G("#readout").textContent!==d&&(G("#readout").textContent=d)}if(Ze&&t.step.transfer==="self"&&t.step.layer===$e){let{head:d,query:u}=sn.state(),f="H"+(d+1)+" \xB7 Q"+(u+1)+" \xB7 "+(u<t.step.skip?"Cached query":Mh(t.phase));G("#readout").textContent!==f&&(G("#readout").textContent=f)}Yi=t,Jn&&Jn(t,Dn.steps,ct),t.done&&(t=null,o4(n,wa),Ln.active()&&(Ei(),ji(wa?0:8)),wa?(Wn=!0,e=null,fe=n,Yi=null,G("#scrub").hidden=!0,G("#readout").disabled=!0,G("#readout").title="",G("#readout").textContent="Returning \u201C"+nn.token+"\u201D to the input"):Zi())}let o=Wn?1-nn.elapsed/ao:fe!==null?Math.max(0,r/(Cr+s)):e,a=Math.min(1,Math.max(0,o??0));if(a!==Jg&&(Jg=a,K7.style.transform="scaleX("+a+")",fe!==null)){let h=Math.min(999,Math.round(a*1e3));(bn!==null||Pu.matches(":hover,:focus")||Math.abs(h-Pu.valueAsNumber)>=10)&&(Pu.value=h)}sn.review.tick(n,Ze&&!Te.active()&&fe===null),Er.status(fe!==null||Te.active()||sn.review.active(),sn.review.active()?sn.review.paused():Te.active()?Te.paused():bn!==null,Ln.active()),bt.compose(!G("aside").hidden&&!Ae&&!Te.reading(),n,!1,fe!==null&&!Er.active()&&!Ln.active()&&!Ws&&!ps&&!Ae),bt.frame(n,e,i?-11:0,t,nn);let l=!Er.active()&&!Ae&&(!nn||nn.elapsed>3700)&&!Te.active()&&fe===null&&G("aside").hidden&&Jt===0&&!je;Z7(l&&!!ct.encoder&&!Ws&&!ps);let c=l&&!ct.encoder;if(jg.hidden===c&&(jg.hidden=!c),c&&e9(),!Ae&&fe===null&&G("aside").hidden&&!Te.active()&&n-Zg>125){Zg=n;let{x:h,y:d,z:u}=bt.camera.position,f=Ci.find(({point:[m,x,g]})=>(h-m)**2+(d-x)**2+(u-g)**2<.055);f&&(location.hash="node/"+f.id)}if(!Au&&Cu?(G("#boot").hidden=!0,cc||(G("#fps").title="First frame \xB7 "+Math.round(performance.now())+" ms after navigation"),cc&&(n=Iu(performance.now()),gp=4),cc=!1,Au=!0):Cu||(Cu=!0),Ar=n,Au&&!document.hidden){let h=performance.now();if(So===null)So=h;else if(h>So&&(Ru++,h-So>=1200)){let d=Ru*1e3/(h-So);G("#fps").textContent=(d<1?"<1":Math.round(d))+" FPS",So=h,Ru=0}}requestAnimationFrame(Mp)}var{open:j7,search:Hu}=q2(Ci,jn,{close:an,panel:Fn,highlight:bt.highlight});function M4(n,t=!1){let e=Y2(n,innerWidth,innerHeight);bt.dock(n,t),bt.fly(Xt(...e.target),Xt(...e.offset),t),bt.highlight(n)}var J7={"encoder-decoder":["architecture","Encoder\u2013decoder"],"decoder-only":["architecture","Decoder"],"cross-attention":["architecture","Encoder\u2013decoder"],"scaled-dot-product-mha":["attention","MHA"],gqa:["attention","GQA"],mqa:["attention","MQA"],mla:["attention","MLA"],"sliding-window":["mask","Window 4"],rope:["position","RoPE"],nope:["position","None"],sinusoidal:["position","Sinusoidal"],"sinusoidal-position":["position","Sinusoidal"],rmsnorm:["norm","RMSNorm"],layernorm:["norm","LayerNorm"],swiglu:["mlp","SwiGLU"],fp8:["precision","FP8"],"grad-clipping":["training","Clip 1.0"],"label-smoothing":["training","Smooth 0.1"],"switch-moe":["mlp","MoE"],pagedattention:["layout","Paged"]};function S4(n,t=!1){bt.compose(!1,performance.now(),t),Ae=n,Fe(n.stage,t),M4(n,t);let{raw:e}=n;j7(n);let i=document.createElement("button");i.type="button",i.className="shareNode",i.textContent="Share view",i.onclick=w4.open,G("#nodeActions").append(i);let s=J7[e.slug||e.id];if(s){let[r,o]=s,a=document.createElement("button");a.className="primary try",a.textContent="Try "+o,a.onclick=()=>{if(r==="training"){ji(9),zu({method:o});return}Ve[r]=o,Mn(),r==="architecture"&&e.id==="cross-attention"?Ai("cross"):(history.pushState(null,"",Uf(n)),pc()),G("#phase").textContent=o+" active"},G("#nodeActions").append(a)}}function ji(n){an(),Fe(n);let t="#flight/"+(!n&&ct.encoder?"dual":n);location.hash!==t&&history.pushState(null,"",t)}function Eo(n,t,e){let s=Xi(ct,je==="cross",$e,n,t,e);kn=s,bt.selectSource(s.q,s.h,s.k),G("#sourceLane")&&(G("#sourceLane").selectedIndex=s.q,G("#sourceHead").selectedIndex=s.h,G("#sourceLayer").selectedIndex=$e,G("#sourceKey").selectedIndex=s.k)}function $7(n){n.replaceChildren();let t=je==="cross";function e(l,c,h){let d=document.createElement("select");return d.id=l,d.setAttribute("aria-label",c),h.forEach(u=>d.add(new Option(u))),n.append(d),d}let i=e("sourceLayer","Attention block",["Block 1","Block 2","Block 3"]),s=e("sourceHead","Attention head",["H1","H2","H3","H4"]),r=l=>(c,h)=>l+(h+1)+" \xB7 "+c,o=e("sourceLane",t?"Target query":"Source query",(t?ct:ct.encoder).tokens.map(r("Q"))),a=e("sourceKey","Source key",ct.encoder.tokens.map(r("K")));i.onchange=()=>Ai(je,!1,i.selectedIndex),s.onchange=o.onchange=()=>Eo(o.selectedIndex,s.selectedIndex,-1),a.onchange=()=>Eo(o.selectedIndex,s.selectedIndex,a.selectedIndex),Eo(kn?.q??-1,kn?.h??0,kn?.k??-1)}function Ai(n,t=!1,e=1,i=!1,s=!0){i||an(),je!==n&&(kn=null);let r=n==="encoder",o=innerWidth/innerHeight<.76,a=Math.max(1,1.219*innerHeight/innerWidth,Math.min(1.36,720/innerHeight));Fe(r?0:4,t,Xt(-7.94+7*e,o?11.97:innerHeight<410?9.48:10.05,r?-11:-5.77),(o?Xt(-11.7,1.68,1.48):Xt(-12.99,2.5,3.28)).multiplyScalar(a),n),document.body.classList.add("detail-view"),G("#crumb").textContent=r?"Encoder":"Cross-attention",s&&history.replaceState(null,"","#flight/"+n+"/"+(e+1))}var w4=b2(()=>{let n=bt.camera.position.clone().sub(bt.controls.target);return{title:Ae?.raw.name??G("#crumb").textContent,cfg:{...Ve},scope:Gs,scale:G("#heightScale").value,record:Ae?.id,stage:Jt,entrance:Tn,projected:en,...en?Ki.link():{},layer:$e,bridge:je,head:kn?.h??gs,query:Jt===2?xn:kn?.q??Pr,key:kn?.k,scoring:Ze,...Ze?sn.state():{},component:Ir,...Jt===3?Xn.link():{},text:qs.value,angle:[...bt.controls.target.toArray(),...n.toArray()]}});function pc(n=!1){let t=location.hash,e=_2(t),[i,s,r]=t.slice(1).split("?")[0].split("/");if(G("#snapshot").open&&w4.close(),Bu(!1),Jn&&an(),Te.end(),Ae=null,bt.highlight(null),G("aside").hidden=!0,e?(fe!==null&&Zi(),je=kn=null,Ys(),G("#readout").hidden=!0,G("#phase").textContent="\u25CF  Ready for input",G("#temperature").value=e.cfg.temperature,G("#heightScale").value=e.scale,Object.assign(Ve,e.cfg),Gs=e.scope,e.text!==null&&(qs.value=e.text,wp.settle()),ct&&ct.heightScale!==e.scale&&(ct=null),Mn(void 0,!0)):ct||Mn(),i==="flight"&&s==="3"&&Xn.reset(),Q7(i,s,r,!!e||n,!!e),!!e&&(Ae||(je?Eo(e.query,Math.max(0,e.head),e.key):Ze?sn.load(ct,$e,e):en?Ki.remember(e):Jt===4?Ao(e.head):Jt===3?Xn.choose(e.query,e.component,e.site):Jt===2&&xn>=0&&e.query>=0&&e.query!==xn?(xn=Math.min(e.query,ct.tokens.length-1),d4(!0),Ou()):Jt===1&&(Ta(e.query,e.component),Tn==="zoom"&&Uu(!0))),e.angle)){let[o,a,l,c,h,d]=e.angle;bt.fly(Xt(o,a,l),Xt(c,h,d),!0),ms()}}function Q7(n,t,e,i,s){if(n==="flight"&&t==="1"&&["tokens","zoom"].includes(e))return Fe(1,i,null,null,e);if(n==="flight"&&t==="2"&&e==="dial")return Fe(2,i,null,null,ct.tokens.length-1);if(n==="flight"&&t==="scores"){let o=[1,2,3].includes(+e)?+e-1:0;return Fe(4,i,Xt(-8+o*7,.5,0),null,"scores")}if(n==="flight"&&t==="8"&&e==="logits")return Fe(8,i,null,null,"logits");if(n==="flight"&&["encoder","cross","dual"].includes(t)){ct.encoder||(Ve.architecture="Encoder\u2013decoder",Mn()),t==="dual"?Fe(0,i):Ai(t,i,[1,2,3].includes(+e)?+e-1:1,!1,!s);return}let r=n==="node"&&Ci.find(o=>o.id===t);if(r)S4(r,i);else if(n==="flight"&&[3,4,5,6,7,10].includes(+t)&&[1,2,3].includes(+e)){let o={3:-9.6,4:-8,5:-8,6:-7.6,7:-4.7,10:-3.5}[+t]+7*(e-1);Fe(+t,i,Xt(o,+t==5?-2:.5,+t==5?3.6:0))}else Fe(n==="flight"&&jn[+t]?+t:0,i)}window.onhashchange=()=>pc();G("#search").hidden=!1;G("#search").onclick=()=>Hu();G("#browse").onclick=()=>Hu(Jt);var wr,uc,Tr,Lu=!1,dc=new Set,Lr=G("#world"),Qg=g2(G("#tip"),bt.camera);Lr.addEventListener("pointerdown",n=>{if(uc=null,dc.add(n.pointerId),Lu=dc.size>1,wr=[n.clientX,n.clientY],Lu||n.button!==0){Lu&&ms(),Ln.active()&&Ei(),Tr=null;return}let t=fe!==null&&bt.pick(n.clientX,n.clientY);Tr=t?.packet?t:null});Lr.addEventListener("wheel",()=>{ms(),Ln.active()&&Ei()},{passive:!0});Lr.addEventListener("pointercancel",n=>{dc.delete(n.pointerId),Tr=null});Lr.addEventListener("pointerup",n=>{dc.delete(n.pointerId),!(Lu||n.button!==0)&&(!wr||Math.hypot(n.clientX-wr[0],n.clientY-wr[1])>6||(uc={x:n.clientX,y:n.clientY}))});Lr.addEventListener("click",()=>{if(!uc)return;let{x:n,y:t}=uc;uc=null;let e=Tr&&Dn?.steps.includes(Tr.packet.step)?Tr:bt.pick(n,t),i=Ci[e?.entry];if(G("#tip").hidden=!0,Tr=null,e?.maskSwitch){an();let s=G("#deck-mask");s.value=Ve.mask==="Causal"?"Window 4":"Causal",s.dispatchEvent(new Event("change"));return}if(e?.receipt){r4();return}if(e?.packet){i4(e.token,e.packet);return}if(e&&!i){if(an(),Ze&&e.section==="Attention")return Cp(e.l,e.head,e.token,e.key);e.section==="Training"&&zu({target:e.key}),["Encoder","Cross-attention"].includes(e.section)&&!je&&Ai(e.section==="Encoder"?"encoder":"cross",!1,e.l),Rr(ct,Fn,e.l,Math.min(ct.tokens.length-1,e.token),e.head,e.caption==="KV cache"?"KV cache":e.section,e.section==="Output"?e.key?.rank!=null?e.key:e.rank:e.key);return}i&&(location.hash==="#node/"+i.id?S4(i):location.hash="node/"+i.id)});Lr.addEventListener("pointermove",n=>{dc.has(n.pointerId)&&wr&&Math.hypot(n.clientX-wr[0],n.clientY-wr[1])>6&&(ms(),wr=null,Tr=null,Ln.active()&&Ei());let t=!n.buttons&&bt.pick(n.clientX,n.clientY),e=Ci[t?.entry];if(bt.highlight(e||Ae),G("aside").hidden&&(en&&(t?.rank??-1)<0?Ki.highlight():bt.outline(t?.rank,t?.key?.channel)),Lr.style.cursor=t?"pointer":"",t){let i=t.receipt||t.maskSwitch?t.caption:t.section==="Output"?t.caption+" \xB7 logit "+ct.ranking[t.rank].logit.toFixed(3):t.packet?t.caption+" \xB7 Freeze":e?e.raw.name:t.section==="Residual"&&t.caption?t.caption+" \xB7 B"+(t.l+1):(t.caption||t.section)+" \xB7 Inspect "+(t.section==="Input"||t.section==="Position"?"token "+(t.token+1):"block "+(t.l+1));Qg(n,i,t.section==="Output"&&Jt===8,t.box,t.dial)}else Qg(n,null)});Lr.onpointerleave=()=>{G("aside").hidden&&(en?Ki.highlight():bt.outline()),G("#tip").hidden=!0,bt.highlight(Ae)};window.addEventListener("keydown",n=>{if(!(G("#snapshot").open||Er.key(n))){if(Ze&&fe===null&&!Te.active()&&G("aside").hidden&&!n.target.matches("input,select,textarea")&&!n.ctrlKey&&!n.altKey&&!n.metaKey&&(n.key.toLowerCase()==="p"||n.key===" "&&sn.review.active()&&!n.target.matches("button,a"))){n.repeat||sn.review.toggle(),n.preventDefault();return}if(n.key.toLowerCase()==="z"&&(en||[1,2,3].includes(Jt)&&!Ae&&fe===null)&&!Te.active()&&G("aside").hidden&&!n.target.matches("input,select,textarea")&&!n.ctrlKey&&!n.metaKey&&!n.altKey){n.repeat||(en?G("#focusTerm").click():Jt===3?Xn.step(0,0,!0):Jt===2?Du(xn<0?ct.tokens.length-1:-1):p4(Tn==="zoom"?"tokens":"zoom"));return}if(n.key==="Escape"){if(Te.reading()){Te.back();return}if(Jn){an();return}Ln.active()&&(Ei(),Fe(0)),an();return}n.target.matches("input,select,textarea")||(n.key.toLowerCase()==="r"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.repeat&&Tp(),n.key===" "&&Te.active()&&!n.target.matches("button,a")&&(n.preventDefault(),Te.pause()),n.key===" "&&fe!==null&&!n.target.matches("button,a")&&(n.preventDefault(),Xs()),n.key==="/"&&(n.preventDefault(),Hu()))}});G("#inspect").onclick=()=>{if(Te.active())return Te.inspect();if(an(),Ze){let{head:n,query:t,key:e}=sn.state();return Cp($e,n,t,e)}if(je&&kn){let{cross:n,q:t,k:e,h:i}=kn;Rr(ct,Fn,$e,n?t:ct.tokens.length-1,i,n?"Cross-attention":"Encoder",{query:t,key:e});return}Rr(ct,Fn,[3,5,6,7,10].includes(Jt)?$e:dn>=0?dn:Math.max(0,Math.min(2,Math.floor((bt.controls.target.x+10)/7))),Jt===1?Nu():Jt===3?Xn.inspect().row:xn>=0?xn:ct.tokens.length-1,Math.max(0,gs),Jt===1?"Input":Jt===5?"KV cache":Jt?jn[Jt][0]:"Attention",Jt===1?Ir:Jt===3?Xn.inspect().key:en?Ki.selected():-1)};var t9=[[1,"Tokens",-13.21,2.5,-1.5],[4,"Attention",-8,6,-3.4],[7,"Feed-forward",2.25,5.3,-2.3],[8,"Logits",13,5.9,-2.6]].map(([n,t,e,i,s])=>{let r=document.createElement("button");return r.textContent=t,r.style.setProperty("--tone",jn[n][2]),r.onclick=()=>ji(n),G("#labels").append(r),{b:r,anchor:Xt(e,i,s)}}),Rp=Ci.filter(n=>n.point[1]>1).map(n=>Xt(...n.point));for(let n=-10.75;n<12;n+=.6)Rp.push(Xt(n,3.24,-3.6));for(let n=12;n<=16;n+=.5)Rp.push(Xt(n,4.98,-2.46));var t4="";function e9(){if(innerWidth<940||innerHeight<660||Jt||Te.active())return;let n=bt.camera.position,t=n.toArray().concat(bt.controls.target.toArray(),innerWidth,innerHeight).join("/");if(t4===t)return;t4=t;let e=0,i=["#map","#hud","#camera","#mini"].map(r=>G(r).getBoundingClientRect()),s=Rp.map(r=>r.clone().project(bt.camera));for(let{b:r,anchor:o}of t9){let a=o.clone().project(bt.camera),l=(1+a.x)*innerWidth*.5,c=(1-a.y)*innerHeight*.5;for(let d of s){let u=Math.abs(l-(1+d.x)*innerWidth*.5),f=Math.max(0,u-72);c=Math.min(c,(1-d.y)*innerHeight*.5+4+.043*f*f)}let h=l;for(let d of i)d.right>h-76&&d.left<h+76&&d.top<c-22&&d.bottom>c-63&&d.right+76-h<64&&(h=d.right+76);r.style.setProperty("--shift",l-h+"px"),r.hidden=i.some(d=>d.right>h-76&&d.left<h+76&&d.top<c-22&&d.bottom>c-63)||h<e+128||h<188||h>innerWidth-115||c<146||c>innerHeight*.62||n.y<6||n.z<16||n.x>1||bt.controls.target.length()>6,r.hidden||(r.style.transform="translate3d("+Math.round(h-58)+"px,"+Math.round(c-57)+"px,0)",e=h)}}pc(!0);G("#boot").firstChild.textContent="Rendering "+Ci.length+" stations\u2026 ";requestAnimationFrame(Mp);function Gu(n){fe=bn-n/Fu,ku(),Yi=Dn.trace(n),s4(Dn,Yi.step);let{prefill:t}=Dn;Pu.value=Math.min(999,Math.round(1e3*n/(Cr+t)))}function Xs(){let n=performance.now();bn===null?(bn=n,Wn?fe=bn-nn.elapsed/Fu:Gu(Yi?.elapsed??0),G("#hold").textContent="\u25B6"):((Jn||!G("aside").hidden&&(G("#sampleDetail")||G("#compare")))&&an(),fe+=n-bn,bn=null,G("#hold").textContent="\u2161")}G("#hold").onclick=Xs;G("#scrub").oninput=n=>{if(fe===null||Wn)return;let t=n.target.valueAsNumber;bn===null&&Xs(),ku();let{prefill:e}=Dn;Gu((Cr+e)*t/1e3)};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
